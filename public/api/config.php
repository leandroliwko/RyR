<?php
/* ============================================================
   VOLTIX · Configuración de base de datos
   Este archivo vive SOLO en el servidor (PHP) — sus credenciales
   NUNCA llegan al navegador.
   ============================================================ */

define('DB_HOST', 'sql210.infinityfree.com');
define('DB_NAME', 'if0_41189018_voltix'); // ← nombre exacto de la base creada en InfinityFree
define('DB_USER', 'if0_41189018');
define('DB_PASS', 'carlitosbala86');      // ← IMPORTANTE: cambiá esta contraseña en InfinityFree y actualizala acá

function db(): mysqli {
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    $c = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, 3306);
    $c->set_charset('utf8mb4');
    return $c;
}

function json_out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function json_in(): array {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}
