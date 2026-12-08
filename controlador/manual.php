<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

if (!isset($_SESSION['id_usuario']) || empty($_SESSION['id_usuario'])) {
    header("Location: ?pagina=login");
    exit();
}

$ruta_pdf = "docs/manual_usuario.pdf";

if (!is_file($ruta_pdf)) {
    echo "El manual de usuario aún no está disponible.";
    exit();
}

if (ob_get_level()) {
    ob_end_clean();
}

header("Content-Type: application/pdf");
header("Content-Disposition: inline; filename=\"manual_usuario.pdf\"");
header("Content-Length: " . filesize($ruta_pdf));
readfile($ruta_pdf);
exit();
?>