<?php
require_once('modelo/datos.php');

class clientes_pagos extends datos {
    private $idPago, $fecha, $monto, $idCliente, $idMembresia, $referencia, $idMetodo, $cantidadPeriodos;

    function set_idPago($v) { $this->idPago = $v; }
    function set_fecha($v) { $this->fecha = $v; }
    function set_monto($v) { $this->monto = $v; }
    function set_idCliente($v) { $this->idCliente = $v; }
    function set_idMembresia($v) { $this->idMembresia = $v; }
    function set_referencia($v) { $this->referencia = $v; }
    function set_idMetodo($v) { $this->idMetodo = $v; }
    function set_cantidadPeriodos($v) { $this->cantidadPeriodos = $v; }

    function consultar(){
        $co = $this->conecta();
        $co->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $r = array();
        try{
            $sql = "SELECT p.id_pago, p.fecha, p.monto, p.referencia, p.estado_pago, p.cantidad_periodos,
                           c.id_cliente, c.cedula, c.nombre, c.apellido, 
                           m.tipo AS membresia, 
                           mp.banco AS metodo, mp.cedula AS metodo_cedula, mp.telefono AS metodo_telefono 
                    FROM pago p
                    INNER JOIN cliente c ON p.id_cliente = c.id_cliente
                    INNER JOIN membresia m ON p.id_membresia = m.id_membresia
                    INNER JOIN metodos_pago mp ON p.id_metodo = mp.id_metodo
                    ORDER BY p.id_pago DESC"; 

            $resultado = $co->query($sql);
            if($resultado){
                // Extraemos todos los registros puros en un array asociativo
                $datos = $resultado->fetchAll(PDO::FETCH_ASSOC);
                
                $r['resultado'] = 'consultar';
                $r['mensaje'] = $datos; 
            } else {
                $r['resultado'] = 'consultar';
                $r['mensaje'] = [];
            }
        } catch(Exception $e){
            $r['resultado'] = 'error';
            $r['mensaje'] = $e->getMessage();
        }
        return $r;
    }

    function aprobar(){
        $co = $this->conecta();
        $co->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $r = array();
        try{
            // Obtener cliente y membresía asociados al pago antes de aprobar
            $buscar = $co->prepare("SELECT id_cliente, id_membresia FROM pago WHERE id_pago = :idPago");
            $buscar->bindParam(':idPago', $this->idPago);
            $buscar->execute();
            $pago = $buscar->fetch(PDO::FETCH_ASSOC);

            if (!$pago) {
                $r['resultado'] = 'error';
                $r['mensaje'] = 'No se encontró el registro de pago.';
                return $r;
            }

            $eli = $co->prepare("UPDATE pago SET estado_pago = 1 WHERE id_pago = :idPago");
            $eli->bindParam(':idPago', $this->idPago);
            $eli->execute();

            // Actualizar la membresía activa del cliente
            $actCliente = $co->prepare("UPDATE cliente SET id_membresia = :idMembresia WHERE id_cliente = :idCliente");
            $actCliente->bindParam(':idMembresia', $pago['id_membresia']);
            $actCliente->bindParam(':idCliente', $pago['id_cliente']);
            $actCliente->execute();

            $r['resultado'] = 'aprobar';
            $r['mensaje'] = 'Pago Aprobado y Membresía Actualizada';
        } catch(Exception $e) {
            $r['resultado'] = 'error';
            $r['mensaje'] = $e->getMessage();
        }
        return $r;
    }

    function rechazar(){
        $co = $this->conecta();
        $co->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $r = array();
        try{
            $eli = $co->prepare("UPDATE pago SET estado_pago = 2 WHERE id_pago = :idPago");
            $eli->bindParam(':idPago', $this->idPago);
            $eli->execute();

            $r['resultado'] = 'rechazar';
            $r['mensaje'] = 'Pago Rechazado';
        } catch(Exception $e) {
            $r['resultado'] = 'error';
            $r['mensaje'] = $e->getMessage();
        }
        return $r;
    }

    function incluir(){
        $co = $this->conecta();
        $co->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $r = array();
        try{
            $referenciaLimpia = trim((string)$this->referencia);
            $periodos = (int)$this->cantidadPeriodos;
            $fechaPago = trim((string)$this->fecha);
            $hoy = date('Y-m-d');

            if (empty($this->idCliente) || empty($this->idMembresia) || empty($this->idMetodo) || $periodos <= 0 || strlen($referenciaLimpia) < 4) {
                $r['resultado'] = 'error';
                $r['mensaje'] = 'Datos del pago incompletos o inválidos.';
                return $r;
            }

            // Validar formato y coherencia de la fecha
            $d = DateTime::createFromFormat('Y-m-d', $fechaPago);
            if (!$d || $d->format('Y-m-d') !== $fechaPago || $fechaPago > $hoy) {
                $r['resultado'] = 'error';
                $r['mensaje'] = 'La fecha del pago no es válida o es futura.';
                return $r;
            }

            // Verificar que la referencia no esté duplicada en pagos pendientes o aprobados
            $verificarRef = $co->prepare("SELECT id_pago FROM pago WHERE referencia = :referencia AND estado_pago != 2");
            $verificarRef->bindParam(':referencia', $referenciaLimpia);
            $verificarRef->execute();

            if ($verificarRef->fetch(PDO::FETCH_ASSOC)) {
                $r['resultado'] = 'error';
                $r['mensaje'] = 'Este número de referencia ya fue registrado anteriormente.';
                return $r;
            }

            // Obtener precio real de la membresía desde la BD
            $consultaPlan = $co->prepare("SELECT monto FROM membresia WHERE id_membresia = :idMembresia");
            $consultaPlan->bindParam(':idMembresia', $this->idMembresia);
            $consultaPlan->execute();
            $plan = $consultaPlan->fetch(PDO::FETCH_ASSOC);

            if (!$plan) {
                $r['resultado'] = 'error';
                $r['mensaje'] = 'La membresía seleccionada no es válida.';
                return $r;
            }

            $montoReal = $plan['monto'] * $periodos;
            
            $inc = $co->prepare("INSERT INTO pago(fecha, monto, id_cliente, id_membresia, referencia, id_metodo, cantidad_periodos, estado_pago)
            VALUES (:fecha, :monto, :idCliente, :idMembresia, :referencia, :idMetodo, :cantidadPeriodos, 1)");

            $inc->bindParam(':fecha', $fechaPago);
            $inc->bindParam(':monto', $montoReal);
            $inc->bindParam(':idCliente', $this->idCliente);
            $inc->bindParam(':idMembresia', $this->idMembresia);
            $inc->bindParam(':referencia', $referenciaLimpia);
            $inc->bindParam(':idMetodo', $this->idMetodo);
            $inc->bindParam(':cantidadPeriodos', $periodos);
            $inc->execute();

            // Actualizar la membresía activa del cliente
            $actCliente = $co->prepare("UPDATE cliente SET id_membresia = :idMembresia WHERE id_cliente = :idCliente");
            $actCliente->bindParam(':idMembresia', $this->idMembresia);
            $actCliente->bindParam(':idCliente', $this->idCliente);
            $actCliente->execute();

            $r['resultado'] = 'incluir';
            $r['mensaje'] = 'Pago Manual Registrado y Aprobado';
        } catch(Exception $e){
            $r['resultado'] = 'error';
            $r['mensaje'] = $e->getMessage();
        }
        return $r;
    }

    function listar_clientes(){
        $co = $this->conecta(); 
        try {
            $resultado = $co->query("SELECT id_cliente, cedula, nombre, apellido, telefono FROM cliente WHERE estado = 1");
            return $resultado->fetchAll(PDO::FETCH_ASSOC); 
        } catch(Exception $e) { return []; }
    }

    function listar_membresias(){
        $co = $this->conecta(); 
        try {
            $resultado = $co->query("SELECT id_membresia, tipo, monto FROM membresia");
            return $resultado->fetchAll(PDO::FETCH_ASSOC); 
        } catch(Exception $e) { return []; }
    }

    function listar_metodos(){
        $co = $this->conecta(); 
        try {
            $resultado = $co->query("SELECT id_metodo, banco FROM metodos_pago WHERE status = 1");
            return $resultado->fetchAll(PDO::FETCH_ASSOC); 
        } catch(Exception $e) { return []; }
    }
}
?>