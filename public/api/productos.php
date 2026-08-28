<?php
/* ============================================================
   VOLTIX · API de productos
   GET    api/productos.php          → listado completo
   POST   api/productos.php          → publica una ficha (cuerpo JSON)
   DELETE api/productos.php?id=12    → elimina producto y su galería
   ============================================================ */
require __DIR__ . '/config.php';

header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

try {
    $c = db();
    $method = $_SERVER['REQUEST_METHOD'];

    /* ---------------- LISTADO ---------------- */
    if ($method === 'GET') {
        $rows = $c->query(
            'SELECT p.*, m.nombre AS marca, cat.slug AS categoria_slug
             FROM productos p
             LEFT JOIN marcas m       ON m.id = p.marca_id
             LEFT JOIN categorias cat ON cat.id = p.categoria_id
             ORDER BY p.creado_en DESC, p.id DESC'
        )->fetch_all(MYSQLI_ASSOC);

        $gal = $c->query('SELECT producto_id, url, orden FROM galeria ORDER BY orden')->fetch_all(MYSQLI_ASSOC);
        $byP = [];
        foreach ($gal as $g) $byP[$g['producto_id']][] = $g['url'];
        foreach ($rows as &$r) $r['galeria'] = $byP[$r['id']] ?? [];

        json_out($rows);
    }

    /* ---------------- PUBLICAR ---------------- */
    if ($method === 'POST') {
        $b = json_in();

        // marca: buscar o crear
        $marca = trim((string)($b['marca'] ?? 'Genérica'));
        $st = $c->prepare('SELECT id FROM marcas WHERE nombre = ?');
        $st->bind_param('s', $marca);
        $st->execute();
        $found = $st->get_result()->fetch_assoc();
        $marcaId = $found['id'] ?? null;
        if (!$marcaId) {
            $st = $c->prepare('INSERT INTO marcas (nombre, pais) VALUES (?, "—")');
            $st->bind_param('s', $marca);
            $st->execute();
            $marcaId = $st->insert_id;
        }

        // categoría por slug (si no existe, la primera)
        $catSlug = trim((string)($b['categoria'] ?? ''));
        $st = $c->prepare('SELECT id FROM categorias WHERE slug = ?');
        $st->bind_param('s', $catSlug);
        $st->execute();
        $found = $st->get_result()->fetch_assoc();
        $catId = $found['id'] ?? 1;

        $nom      = trim((string)($b['nombre'] ?? 'Producto'));
        $slug     = trim((string)($b['slug'] ?? '')) ?: trim(strtolower(preg_replace('/[^a-z0-9]+/i', '-', $nom)), '-');
        $precio   = (float)($b['precio'] ?? 0);
        $anterior = isset($b['precio_anterior']) && $b['precio_anterior'] !== null ? (float)$b['precio_anterior'] : null;
        $stock    = (int)($b['stock'] ?? 0);
        $rating   = (float)($b['rating'] ?? 4.6);
        $resenas  = (int)($b['resenas'] ?? 0);
        $img      = (string)($b['imagen'] ?? '');
        $desc     = json_encode($b['descripcion']      ?? [], JSON_UNESCAPED_UNICODE);
        $feat     = json_encode($b['caracteristicas']  ?? [], JSON_UNESCAPED_UNICODE);
        $ficha    = json_encode($b['ficha']            ?? [], JSON_UNESCAPED_UNICODE);
        $tags     = json_encode($b['etiquetas']        ?? [], JSON_UNESCAPED_UNICODE);
        $ai       = !empty($b['ai']) ? 1 : 0;
        $dest     = !empty($b['destacado']) ? 1 : 0;

        $st = $c->prepare(
            'INSERT INTO productos
             (marca_id, categoria_id, nombre, slug, precio, precio_anterior, stock, rating, resenas, imagen, descripcion, caracteristicas, ficha, etiquetas, ai, destacado)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
        );
        $st->bind_param(
            'iissddidisssssii',
            $marcaId, $catId, $nom, $slug, $precio, $anterior, $stock, $rating, $resenas, $img, $desc, $feat, $ficha, $tags, $ai, $dest
        );
        $st->execute();
        $pid = $st->insert_id;

        // galería: siempre 5 fotos (si llegan menos, se completa con la principal)
        $urls = is_array($b['galeria'] ?? null) ? $b['galeria'] : [];
        if (count($urls) === 0) $urls = [$img];
        $urls = array_slice(array_pad(array_values($urls), 5, $img), 0, 5);
        $st = $c->prepare('INSERT INTO galeria (producto_id, url, orden) VALUES (?,?,?)');
        foreach ($urls as $i => $u) {
            $o = $i + 1;
            $st->bind_param('isi', $pid, $u, $o);
            $st->execute();
        }

        json_out(['ok' => true, 'id' => $pid], 201);
    }

    /* ---------------- ELIMINAR ---------------- */
    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id > 0) {
            $st = $c->prepare('DELETE FROM galeria WHERE producto_id = ?');
            $st->bind_param('i', $id);
            $st->execute();
            $st = $c->prepare('DELETE FROM productos WHERE id = ?');
            $st->bind_param('i', $id);
            $st->execute();
        }
        json_out(['ok' => true]);
    }

    json_out(['ok' => false, 'error' => 'Método no permitido'], 405);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => $e->getMessage()], 500);
}
