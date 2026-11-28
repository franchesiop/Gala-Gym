var catalogoEjercicios = []; 
var filaEjercicioGlobal = null;

function obtenerRutaImagen(imagen) {
    if (!imagen || imagen === "" || imagen === "null") {
        return "img/default.jpg";
    }
    return imagen.indexOf("img/") === 0 ? imagen : "img/ejercicios/" + imagen;
}

$(document).ready(function(){

    consultar();
    cargarCatalogoEjercicios();

    $("#nombre_rutina").on("keypress", function(e){
        validarkeypress(/^[A-Za-z0-9\b\s\u00f1\u00d1\u00E0-\u00FC\-]*$/, e);
    });

    $("#contenedorEjercicios").on("keypress", ".form-serie-validar", function(e){
        validarkeypress(/^[0-9]$/, e);
    });

    $("#contenedorEjercicios").on("keypress", ".form-rep-validar", function(e){
        validarkeypress(/^[0-9-]$/, e);
    });

    $("#btnNuevaRutina").on("click", function(){
        limpiarFormulario();
        $("#tituloModalRutina").text("REGISTRAR RUTINA");
        $("#accionRutina").val("incluir");
        $("#btnGuardarRutina").text("INCLUIR");
        
        agregarFilaEjercicio(); 
        $("#modalRutina").modal("show");
    });

    $("#btnAgregarEjercicio").on("click", function(){
        agregarFilaEjercicio();
    });

    $(document).on("click", ".btn-eliminar-fila", function(){
        $(this).closest(".fila-ejercicio").remove();
    });

    $("#btnGuardarRutina").on("click", function(){
        if(validarEnvioRutina()){
            var form = document.getElementById("formRutina");
            var datos = new FormData(form); 
            enviaAjax(datos);
        }
    });

    // ==========================================
    // LÓGICA DEL MODAL DE EJERCICIOS
    // ==========================================
    $("#contenedorEjercicios").on("click", ".btnBuscarEjercicio", function(){
        filaEjercicioGlobal = $(this).closest('.fila-ejercicio').attr('id');
        $("#filtrarEjerciciosModal").val("");
        
        var html = "";
        if (catalogoEjercicios.length > 0) {
            $.each(catalogoEjercicios, function(index, ejercicio) {
                 var rutaImg = obtenerRutaImagen(ejercicio.imagen);
                 
                 html += `<tr style="cursor:pointer" onclick="colocaejercicio(this);">
                             <td style="display:none">${ejercicio.id_ejercicio}</td>
                             <td class="text-center">
                                <img src="${rutaImg}" alt="img" class="rounded-0 object-fit-cover border" style="width: 45px; height: 45px;">
                             </td>
                             <td class="text-start fw-bold">${ejercicio.nombre}</td>
                         </tr>`;
            });
        } else {
            html = `<tr><td colspan="3" class="text-center text-muted py-3">No hay ejercicios registrados</td></tr>`;
        }
        $("#listaEjerciciosModal").html(html);
        $("#modal_ejercicios").modal("show");
    });

    $("#filtrarEjerciciosModal").on("keyup", function() {
        var valor = $(this).val().toLowerCase();
        $("#listaEjerciciosModal tr").filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(valor) > -1);
        });
    });

    // ==========================================
    // LÓGICA DE ENTRENAMIENTO
    // ==========================================
    $(document).on("click", ".playlist-item", function(){
        $(".playlist-item").removeClass("bg-white border-dark shadow-sm").addClass("bg-light border-transparent opacity-75");
        $(this).removeClass("bg-light border-transparent opacity-75").addClass("bg-white border-dark shadow-sm");

        if($(this).prev(".playlist-item").length === 0) {
            $("#btnPrevEjercicio").hide();
        } else {
            $("#btnPrevEjercicio").show();
        }

        if($(this).next(".playlist-item").length === 0) {
            $("#btnNextEjercicio").hide();
        } else {
            $("#btnNextEjercicio").show();
        }

        var nombre = $(this).data("nombre");
        var descripcion = $(this).data("descripcion");
        var imagen = $(this).data("imagen");
        var series = $(this).data("series");
        var reps = $(this).data("reps");

        actualizarEscenarioEntrenamiento(nombre, descripcion, imagen, series, reps);
    });

    $("#btnNextEjercicio").on("click", function(){
        var activo = $(".playlist-item.bg-white"); 
        var siguiente = activo.next(".playlist-item"); 
        
        if(siguiente.length > 0){
            siguiente.click(); 
            var container = $("#playlistEjerciciosContainer");
            container.animate({
                scrollTop: siguiente.offset().top - container.offset().top + container.scrollTop()
            }, 250);
        }
    });

    $("#btnPrevEjercicio").on("click", function(){
        var activo = $(".playlist-item.bg-white");
        var anterior = activo.prev(".playlist-item");
        
        if(anterior.length > 0){
            anterior.click(); 
            var container = $("#playlistEjerciciosContainer");
            container.animate({
                scrollTop: anterior.offset().top - container.offset().top + container.scrollTop()
            }, 250);
        }
    });

    $("#btnMarcarHecha").on("click", function(e) {
        e.preventDefault();
        
        var id_rutina_actual = $(this).data("id-rutina");
        var btn = $(this);
        
        btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Procesando...');
        $("#mensaje-racha").html('');

        var datos = new FormData();
        datos.append('accionRutina', 'marcar_hecha');
        datos.append('id_rutina', id_rutina_actual);

        $.ajax({
            url: "index.php?pagina=clientes_rutina",
            type: "POST",
            data: datos,
            contentType: false,
            processData: false,
            success: function(respuesta){
                try {
                    var resp = JSON.parse(respuesta);
                    if(resp.estado === 'exito') {
                        $("#mensaje-racha").html('<span class="text-success fs-6">🔥 ¡Racha actual: ' + resp.racha + ' días!</span>');
                        btn.removeClass('btn-success').addClass('btn-secondary').html('<i class="bi bi-check2-all me-2"></i> Registrado');
                        
                        actualizarWidgetRacha(resp.racha, 0); 
                        
                    } else {
                        $("#mensaje-racha").html('<span class="text-danger">' + resp.mensaje + '</span>');
                        btn.prop('disabled', false).html('<i class="bi bi-check-circle-fill me-2"></i> RUTINA COMPLETADA');
                    }
                } catch(e) {
                    console.log("Error JSON racha: ", respuesta);
                    $("#mensaje-racha").html('<span class="text-danger">Error al procesar.</span>');
                    btn.prop('disabled', false).html('<i class="bi bi-check-circle-fill me-2"></i> REINTENTAR');
                }
            },
            error: function(){
                $("#mensaje-racha").html('<span class="text-danger">Error de red.</span>');
                btn.prop('disabled', false).html('<i class="bi bi-check-circle-fill me-2"></i> REINTENTAR');
            }
        });
    });

});

function consultar(){
    var datos = new FormData();
    datos.append('accionRutina', 'consultar');
    enviaAjax(datos);
}

function cargarCatalogoEjercicios() {
    var datos = new FormData();
    datos.append('accionRutina', 'listar_ejercicios');
    
    $.ajax({
        async: true,
        url: "index.php?pagina=clientes_rutina",
        type: "POST",
        contentType: false,
        data: datos,
        processData: false,
        cache: false,
        success: function (respuesta){
            try {
                catalogoEjercicios = JSON.parse(respuesta); 
            } catch(e) {
                console.log("Error al parsear el catalogo de ejercicios", e);
            }
        }
    });
}

function enviaAjax(datos){
    $.ajax({
        async: true,
        url: "index.php?pagina=clientes_rutina",
        type: "POST",
        contentType: false,
        data: datos,
        processData: false,
        cache: false,
        timeout: 10000,
        success: function (respuesta){
            try{
                var lee = JSON.parse(respuesta);
                
                if(lee.resultado == 'consultar'){
                    $("#contenedor_rutinas").html(lee.mensaje);
                    
                    if(lee.racha_actual !== undefined) {
                        actualizarWidgetRacha(lee.racha_actual, lee.dias_diferencia);
                    }
                } 
                else if(lee.resultado == 'incluir' || lee.resultado == 'modificar'){
                    mostrarMensaje(lee.mensaje, "success");
                    $("#modalRutina").modal("hide");
                    consultar();
                }
                else if(lee.resultado == 'eliminar'){
                    mostrarMensaje(lee.mensaje, "success");
                    $("#modalEliminarRutina").modal("hide");
                    consultar();
                } 
                else if(lee.resultado == "error"){
                    mostrarMensaje(lee.mensaje, "error");
                }
            } catch(e){
                alert("Error en JSON: " + e.name);
            }
        },
        error: function(request, status, err){
            if(status == "timeout"){
                mostrarMensaje("Servidor Ocupado, Intente de Nuevo", "error");
            } else {
                mostrarMensaje("ERROR: <br/>" + request + status + err, "error");
            }
        }
    });
}

function actualizarWidgetRacha(rachaTotal, diasDiferencia) {
    $("#contenedor_racha").removeClass('d-none');
    
    $("#badgeRachaGlobal").html("🔥 " + rachaTotal + (rachaTotal == 1 ? " día" : " días") + " seguidos");
    if(rachaTotal > 0) {
        $("#badgeRachaGlobal").removeClass('bg-secondary').addClass('bg-danger');
    } else {
        $("#badgeRachaGlobal").removeClass('bg-danger').addClass('bg-secondary');
    }

    var contenedorCalendario = $("#calendarioRacha");
    contenedorCalendario.empty();

    var nombresDias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    var fechaActual = new Date();

    for (var i = 6; i >= 0; i--) {
        var d = new Date(fechaActual);
        d.setDate(fechaActual.getDate() - i);
        var nombreDiaStr = nombresDias[d.getDay()];
        
        var diaEntrenado = false;
        
        if (diasDiferencia === 0) {
            if (i < rachaTotal) diaEntrenado = true;
        } else if (diasDiferencia === 1) {
            if (i > 0 && i <= rachaTotal) diaEntrenado = true;
        } else {
            diaEntrenado = false;
        }

        var colorCirculo = diaEntrenado ? "bg-success text-white shadow-sm" : "bg-light text-muted border";
        var etiquetaHover = i === 0 ? "Hoy" : (i === 1 ? "Ayer" : nombreDiaStr);
        var resalteHoy = i === 0 ? "fw-bold" : "";
        
        var htmlDia = `
        <div class="d-flex flex-column align-items-center">
            <div class="rounded-circle d-flex justify-content-center align-items-center mb-1 ${colorCirculo} transition-all" 
                 style="width: 36px; height: 36px; font-size: 1rem; transition: all 0.3s ease;">
                ${diaEntrenado ? '<i class="bi bi-check-lg"></i>' : '<i class="bi bi-dash"></i>'}
            </div>
            <span class="small text-uppercase ${resalteHoy}" style="font-size: 0.72rem;">${etiquetaHover}</span>
        </div>`;
        
        contenedorCalendario.append(htmlDia);
    }
}

// ==========================================
// SELECCIÓN DE EJERCICIO DESDE MODAL
// ==========================================
function colocaejercicio(tr) {
    var id = $(tr).find("td:eq(0)").text();
    var nombre = $(tr).find("td:eq(2)").text();

    var filaDestino = $("#" + filaEjercicioGlobal);
    
    filaDestino.find(".input-id-ejercicio").val(id); 
    filaDestino.find(".input-info-ejercicio").val(nombre); 
    
    $("#modal_ejercicios").modal("hide"); 
}

function agregarFilaEjercicio(id_ejercicio = "", nombre_ejercicio = "", series = "", reps = "") {
    var idFilaUnico = 'fila_ej_' + new Date().getTime() + Math.floor(Math.random() * 1000); 

    if(id_ejercicio !== "" && nombre_ejercicio === "") {
        $.each(catalogoEjercicios, function(index, ej){
            if(ej.id_ejercicio == id_ejercicio) {
                nombre_ejercicio = ej.nombre;
            }
        });
    }

    var htmlFila = '' +
    '<div class="row g-2 align-items-center mb-2 fila-ejercicio" id="' + idFilaUnico + '">' +
        '<div class="col-12 col-md-5">' +
            '<div class="input-group input-group-sm">' +
                '<input type="hidden" class="input-id-ejercicio form-ejercicio-validar" name="id_ejercicio[]" value="' + id_ejercicio + '">' +
                '<input type="text" class="form-control rounded-0 border-end-0 bg-white input-info-ejercicio" placeholder="Seleccione..." value="' + nombre_ejercicio + '" readonly required>' +
                '<button class="btn btn-dark rounded-0 px-3 btnBuscarEjercicio" type="button">' +
                    '<i class="bi bi-search"></i>' +
                '</button>' +
            '</div>' +
        '</div>' +
        '<div class="col-5 col-md-3">' +
            '<input type="text" class="form-control form-control-sm rounded-0 text-center form-serie-validar" name="series[]" placeholder="Series (Ej: 4)" value="' + series + '" required>' +
        '</div>' +
        '<div class="col-5 col-md-3">' +
            '<input type="text" class="form-control form-control-sm rounded-0 text-center form-rep-validar" name="reps[]" placeholder="Reps (Ej: 10-12)" value="' + reps + '" required>' +
        '</div>' +
        '<div class="col-2 col-md-1 text-center">' +
            '<button type="button" class="btn btn-danger btn-sm rounded-0 btn-eliminar-fila" title="Eliminar fila">' +
                '<i class="bi bi-x-lg"></i>' +
            '</button>' +
        '</div>' +
    '</div>';
    
    $("#contenedorEjercicios").append(htmlFila);
}

function limpiarFormulario(){
    $("#id_rutina").val("");
    $("#nombre_rutina").val("");
    $("#contenedorEjercicios").empty(); 
}

function validarkeypress(er, e) {
    var key = e.keyCode || e.which;
    var tecla = String.fromCharCode(key);
    var a = er.test(tecla);
    if (!a) { e.preventDefault(); }
}

function validarEnvioRutina() {
    var nombre = $("#nombre_rutina").val().trim();
    var regexNombre = /^[A-Za-z0-9\b\s\u00f1\u00d1\u00E0-\u00FC\-]{3,100}$/;
    
    if (!regexNombre.test(nombre)) {
        mostrarMensaje("El nombre de la rutina es inválido (letras/números, entre 3 y 100 caracteres).", "warning");
        return false;
    }

    var filas = $(".fila-ejercicio").length;
    if (filas === 0) {
        mostrarMensaje("Debes agregar al menos un ejercicio a la rutina.", "warning");
        return false;
    }

    var camposValidos = true;
    var regexSeries = /^[0-9]{1,3}$/;
    var regexReps = /^[0-9]{1,3}(-[0-9]{1,3})?$/;

    $(".fila-ejercicio").each(function() {
        var ej = $(this).find(".input-id-ejercicio").val();
        var ser = $(this).find(".form-serie-validar").val();
        var rep = $(this).find(".form-rep-validar").val();
        
        if (ej === null || ej === "" || !regexSeries.test(ser) || !regexReps.test(rep)) {
            camposValidos = false;
        }
    });

    if (!camposValidos) {
        mostrarMensaje("Revisa los ejercicios. Asegúrate de haber seleccionado un ejercicio y colocado series/reps válidas.", "warning");
        return false;
    }

    return true;
}

function editarRutina(id_rutina) {
    var datos = new FormData();
    datos.append('accionRutina', 'consultar_rutina_id');
    datos.append('id_rutina', id_rutina);
    
    $.ajax({
        url: "index.php?pagina=clientes_rutina",
        type: "POST",
        data: datos,
        contentType: false,
        processData: false,
        success: function(respuesta){
            var data = JSON.parse(respuesta);
            
            limpiarFormulario();
            $("#tituloModalRutina").text("EDITAR RUTINA");
            $("#accionRutina").val("modificar");
            $("#btnGuardarRutina").text("MODIFICAR");
            
            $("#id_rutina").val(data.id_rutina);
            $("#nombre_rutina").val(data.nombre);
            
            $.each(data.ejercicios, function(index, ej){
                agregarFilaEjercicio(ej.id_ejercicio, ej.nombre_ejercicio, ej.series, ej.reps);
            });
            
            $("#modalRutina").modal("show");
        }
    });
}

function modalEliminarRutina(id_rutina) {
    alertaEliminar(function() {
        var datos = new FormData();
        datos.append('accionRutina', 'eliminar');
        datos.append('id_rutina', id_rutina);
        enviaAjax(datos);
    });
}

function abrirEntrenamiento(id_rutina, nombre_rutina) {
    $("#btnMarcarHecha")
        .data("id-rutina", id_rutina)
        .prop('disabled', false)
        .removeClass('btn-secondary')
        .addClass('btn-success')
        .html('<i class="bi bi-check-circle-fill me-2"></i> RUTINA COMPLETADA');
    $("#mensaje-racha").html('');

    var datos = new FormData();
    datos.append('accionRutina', 'consultar_rutina_id');
    datos.append('id_rutina', id_rutina);
    
    $.ajax({
        url: "index.php?pagina=clientes_rutina",
        type: "POST",
        data: datos,
        contentType: false,
        processData: false,
        success: function(respuesta){
            var data = JSON.parse(respuesta);
            
            $("#offcanvasRutinaLabel").text(nombre_rutina); 
            $("#playlistEjerciciosContainer").empty();
            
            if(data.ejercicios && data.ejercicios.length > 0) {
                $("#contadorPlaylist").text(data.ejercicios.length + " ejercicios");
                
                $.each(data.ejercicios, function(index, ej){
                    var itemPlaylist = $('<div>', {
                        'class': 'card border rounded-4 mb-2 playlist-item bg-light border-transparent opacity-75',
                        'style': 'cursor:pointer;'
                    }).data({
                        nombre: ej.nombre_ejercicio,
                        descripcion: ej.descripcion,
                        imagen: ej.imagen,
                        series: ej.series,
                        reps: ej.reps
                    });

                    var cardBody = $('<div>', {
                        'class': 'card-body p-3 d-flex align-items-center gap-3'
                    });

                    var badgeNum = $('<div>', {
                        'class': 'rounded bg-dark text-white d-flex justify-content-center align-items-center fw-bold shadow-sm',
                        'style': 'width: 45px; height: 45px; flex-shrink: 0;',
                        'text': (index + 1)
                    });

                    var infoDiv = $('<div>');
                    infoDiv.append($('<h6>', {
                        'class': 'fw-bold mb-1 text-uppercase small text-dark',
                        'text': ej.nombre_ejercicio
                    }));
                    infoDiv.append($('<span>', {
                        'class': 'text-muted small',
                        'text': ej.series + ' Series x ' + ej.reps + ' Reps'
                    }));

                    cardBody.append(badgeNum, infoDiv);
                    itemPlaylist.append(cardBody);
                    $("#playlistEjerciciosContainer").append(itemPlaylist);
                });
                
                $(".playlist-item").first().click();
                
            } else {
                $("#contadorPlaylist").text("0 ejercicios");
                $("#btnPrevEjercicio, #btnNextEjercicio").hide();
                actualizarEscenarioEntrenamiento("Rutina vacia", "Agrega ejercicios a esta rutina para empezar.", "", "--", "--");
            }
            
            $("#modalEntrenamiento").modal("show");
        }
    });
}

function actualizarEscenarioEntrenamiento(nombre, descripcion, imagen, series, reps) {
    var rutaImagen = obtenerRutaImagen(imagen);
    
    $("#detalleImagen").attr("src", rutaImagen);
    $("#detalleNombreEjercicio").text(nombre);
    $("#detalleDescripcionEjercicio").text(descripcion || "No hay descripcion disponible para este ejercicio.");
    
    if (series !== "--") {
        $("#detalleSeriesRepsBadge").text(series + " Series x " + reps + " Reps");
        $("#detalleSeriesRepsBadge").show();
    } else {
        $("#detalleSeriesRepsBadge").hide();
    }
}