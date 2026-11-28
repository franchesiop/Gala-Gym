const formPagos = document.getElementById('form_pagos');

if (formPagos) {
    formPagos.addEventListener('submit', function(e) {
        const inicio = document.getElementById('fecha_inicio').value;
        const fin = document.getElementById('fecha_fin').value;

        const fechaActual = new Date();
        const hoy = fechaActual.getFullYear() + '-' +
            String(fechaActual.getMonth() + 1).padStart(2, '0') + '-' +
            String(fechaActual.getDate()).padStart(2, '0');

        if (!inicio || !fin) {
            e.preventDefault();
            mostrarMensaje('Debe seleccionar ambas fechas para generar el reporte.', 'warning');
            return;
        }

        if (inicio > fin) {
            e.preventDefault();
            mostrarMensaje('La fecha "Desde" no puede ser mayor que la fecha "Hasta".', 'warning');
            return;
        }

        if (inicio > hoy || fin > hoy) {
            e.preventDefault();
            mostrarMensaje('No puede generar reportes con fechas futuras.', 'warning');
            return;
        }
    });
}