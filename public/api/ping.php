<?php
/* VOLTIX · Prueba de conexión — el panel la usa para mostrar el estado MySQL */
require __DIR__ . '/config.php';

try {
    $c = db();
    $n = 0;
    $r = $c->query('SELECT COUNT(*) AS c FROM productos');
    if ($r) $n = (int) $r->fetch_assoc()['c'];
    json_out([
        'ok'        => true,
        'host'      => DB_HOST,
        'db'        => DB_NAME,
        'productos' => $n,
        'motor'     => $c->server_info,
    ]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => $e->getMessage()], 500);
}
