<?php 
require_once("comunes/encabezado.php"); 
?>

<div class="container-fluid">
    <div class="row">
        
        <!-- Sidebar centralizado -->
        <?php require_once("comunes/menu.php"); ?>

        <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4 bg-light">
            <div class="d-flex justify-content-between align-items-center pt-3 pb-2 mb-4 border-bottom bg-white px-3 mt-3 shadow-sm">
                <h5 class="fw-bold text-uppercase m-0 small">Panel / Ejercicios</h5>
            </div>
            
            <div class="bg-white p-4 shadow-sm border">
                
                <!-- Botón de registrar suelto (DataTables inyectará su buscador y selector arriba automáticamente) -->
                <button type="button" class="btn btn-dark btn-sm rounded-0 px-3 fw-bold text-nowrap mb-3" id="btnNuevoEjercicio">
                    REGISTRAR
                </button>

                <div class="table-responsive">
                    <table class="table table-hover align-middle small w-100" id="tablaEjercicios">
                        <thead class="table-light">
                            <tr class="text-muted">
                                <th class="d-none">ID DEL EJERCICIO</th>
                                <th style="width: 80px;"><i class="bi bi-image"></i> FOTO</th>
                                <th><i class="bi bi-card-text"></i> NOMBRE</th>
                                <th><i class="bi bi-file-text"></i> DESCRIPCIÓN</th>
                                <th class="text-center" style="width: 120px;"><i class="bi bi-gear"></i> OPCIONES</th>
                            </tr>
                        </thead>
                        <tbody class="fw-bold"></tbody>
                    </table>
                </div>

            </div>
        </main>
    </div>
</div>

<!-- Modal Ejercicios -->
<div class="modal fade" id="modalUsuario" tabindex="-1" aria-hidden="true" data-bs-backdrop="static">
   <div class="modal-dialog modal-dialog-centered">
     <div class="modal-content rounded-0 border-0 shadow">
       <div class="modal-header bg-dark text-white rounded-0 py-2 px-3">
         <h5 class="modal-title fw-bold small text-uppercase">Gestión de Ejercicios</h5>
         <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
       </div>
       <div class="modal-body px-4 py-3">
            <form id="formEjercicios" enctype="multipart/form-data">
                <input type="hidden" id="id_ejercicio" name="id_ejercicio"> 
                
                <div class="row">
                    <!-- Nombre del Ejercicio -->
                    <div class="col-12 mb-2">
                        <label class="form-label small fw-bold mb-1">NOMBRE</label>
                        <input type="text" class="form-control form-control-sm rounded-0" id="nombre_ejercicio" name="nombre_ejercicio" required autocomplete="off">
                        <span id="snombre_ejercicio" class="text-danger small"></span>
                    </div>

                    <!-- Descripción técnica -->
                    <div class="col-12 mb-2">
                        <label class="form-label small fw-bold mb-1">DESCRIPCIÓN</label>
                        <textarea class="form-control form-control-sm rounded-0" id="descripcion_ejercicio" name="descripcion_ejercicio" rows="2" placeholder=""></textarea>
                        <span id="sdescripcion_ejercicio" class="text-danger small"></span>
                    </div>

                    <!-- Subida de Imagen con Vista Previa -->
                    <div class="col-12 mb-0 text-center">
                        <label class="form-label small fw-bold d-block text-start mb-1">IMAGEN ACTUAL</label>
                        <div class="mb-2 d-inline-block border p-1 bg-white shadow-sm">
                            <img src="img/default.jpg" id="vista_previa" alt="Vista previa" style="width: 95px; height: 95px; object-fit: cover;">
                        </div>

                        <label class="form-label small fw-bold d-block text-start mb-1">SUBIR NUEVA (JPG, PNG, WEBP - MÁX 2MB)</label>
                        <input type="file" class="form-control form-control-sm rounded-0" id="imagen_ejercicio" name="imagen_ejercicio" accept=".jpg,.jpeg,.png,.webp">
                        <span id="simagen_ejercicio" class="text-danger small"></span>
                    </div>
                </div>    
            </form>
       </div>
       <div class="modal-footer d-flex justify-content-between py-2 px-4">
            <div class="ms-auto">
                <button type="button" data-bs-dismiss="modal" class="btn btn-outline-secondary btn-sm rounded-0 small fw-bold me-2">CANCELAR</button>
                <button type="button" class="btn btn-dark btn-sm rounded-0 small fw-bold px-4" id="btnGuardar">INCLUIR</button>
            </div>
       </div>
    </div>
   </div>
</div>

<?php 
require_once("comunes/pie.php"); 
?>
<script src="js/ejercicio.js"></script>