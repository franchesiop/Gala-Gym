<?php 
require_once("comunes/encabezado.php"); 
?>

<div class="container-fluid">
    <div class="row">
        
        <!-- Sidebar centralizado -->
        <?php require_once("comunes/menu.php"); ?>

        <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4 bg-light">
            <div class="d-flex justify-content-between align-items-center pt-3 pb-2 mb-4 border-bottom bg-white px-3 mt-3 shadow-sm">
                <h5 class="fw-bold text-uppercase m-0 small">Panel / Métodos de Pago</h5>
            </div>

            <div class="bg-white p-4 shadow-sm border">
                
                <!-- Botón de registrar suelto (DataTables inyectará su buscador y selector arriba automáticamente) -->
                <button type="button" class="btn btn-dark btn-sm rounded-0 px-3 fw-bold text-nowrap mb-3" id="btnNuevoPago" data-bs-toggle="modal" data-bs-target="#modalPago">
                    REGISTRAR
                </button>

                <div class="table-responsive">
                    <table class="table table-hover align-middle small w-100" id="tablaPagos">
                        <thead class="table-light">
                            <tr class="text-muted">
                                <!-- Columnas ocultas necesarias para que el JS lea los IDs y datos al editar/eliminar -->
                                <th class="d-none">ID MÉTODO</th>
                                <th class="d-none">DATO 1</th>
                                <th class="d-none">DATO 2</th>
                                <th class="d-none">DATO 3</th>

                                <!-- Columnas visibles -->
                                <th><i class="bi bi-currency-euro"></i> TIPO</th>
                                <th><i class="bi bi-coin"></i> BANCO / NOMBRE</th>
                                <th class="text-center"><i class="bi bi-gear"></i> OPCIONES</th>
                            </tr>
                        </thead>
                        <tbody class="fw-bold"></tbody>
                    </table>
                </div>

            </div>
        </main>
    </div>
</div>

<!-- Modal Pagos -->
<div class="modal fade" id="modalPago" tabindex="-1" aria-hidden="true" data-bs-backdrop="static">
   <div class="modal-dialog modal-dialog-centered">
     <div class="modal-content rounded-0 border-0 shadow">
       <div class="modal-header bg-dark text-white rounded-0 py-2 px-3">
         <h5 class="modal-title fw-bold small text-uppercase">Método de Pago - Gala Gym</h5>
         <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
       </div>
       <div class="modal-body px-4 py-3">
            <form id="formPago">
                <input type="hidden" id="accion" name="accion"> 
                <input type="hidden" id="id_metodo" name="id_metodo">
                
                <div class="mb-2">
                    <label class="form-label small fw-bold mb-1">MÉTODO DE PAGO</label>
                    <select class="form-select form-select-sm rounded-0" id="banco" name="banco" required>
                        <option value="Pago Móvil" selected>Pago Móvil</option>
                        <option value="Zelle">Zelle</option>
                    </select>
                </div>

                <!-- Contenedor único dinámico -->
                <div id="contenedor_campos">
                    <div class="mb-2" id="contenedor_dato_1">
                         <label class="form-label small fw-bold mb-1" id="label_dato_1">BANCO</label>
                         <input type="text" class="form-control form-control-sm rounded-0" id="input_dato_1" name="input_dato_1">
                         <span id="sinput_dato_1" class="text-danger small"></span>
                    </div>

                    <div class="mb-2">
                        <label class="form-label small fw-bold mb-1" id="label_dato_2">CÉDULA</label>
                        <input type="text" class="form-control form-control-sm rounded-0" id="input_dato_2" name="input_dato_2">
                        <span id="sinput_dato_2" class="text-danger small"></span>
                    </div>

                    <div class="mb-0">
                        <label class="form-label small fw-bold mb-1" id="label_dato_3">TELÉFONO</label>
                        <input type="text" class="form-control form-control-sm rounded-0" id="input_dato_3" name="input_dato_3">
                        <span id="sinput_dato_3" class="text-danger small"></span>
                    </div>
                </div>
            </form>
       </div>
       <div class="modal-footer d-flex justify-content-between py-2 px-4">
          <div class="ms-auto">
            <button type="button" data-bs-dismiss="modal" class="btn btn-outline-secondary btn-sm rounded-0 small fw-bold me-2">CANCELAR</button>
            <button type="button" class="btn btn-dark btn-sm rounded-0 small fw-bold px-4" id="btnGuardar">GUARDAR</button>
          </div>
       </div>
    </div>
   </div>
</div>

<?php 
require_once("comunes/pie.php"); 
?>
<script src="js/pagos.js"></script>