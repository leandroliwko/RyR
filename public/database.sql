-- ============================================================
--  VOLTIX · Esquema MySQL para InfinityFree (ryr.page.gd)
--  Importar desde phpMyAdmin sobre la base: if0_41189018_voltix
--  (Panel InfinityFree → MySQL Databases → crear con ese nombre)
-- ============================================================

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  detalle VARCHAR(160) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS marcas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  pais VARCHAR(60) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  marca_id INT NOT NULL,
  categoria_id INT NOT NULL,
  nombre VARCHAR(160) NOT NULL,
  slug VARCHAR(180) NOT NULL,
  precio DECIMAL(10,2) NOT NULL DEFAULT 0,
  precio_anterior DECIMAL(10,2) DEFAULT NULL,
  stock INT NOT NULL DEFAULT 0,
  rating DECIMAL(2,1) NOT NULL DEFAULT 4.6,
  resenas INT NOT NULL DEFAULT 0,
  imagen VARCHAR(500) NOT NULL,
  descripcion TEXT,
  caracteristicas TEXT,
  ficha TEXT,
  etiquetas TEXT,
  ai TINYINT(1) NOT NULL DEFAULT 1,
  destacado TINYINT(1) NOT NULL DEFAULT 0,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_marca (marca_id),
  INDEX idx_categoria (categoria_id),
  INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS galeria (
  id INT AUTO_INCREMENT PRIMARY KEY,
  producto_id INT NOT NULL,
  url VARCHAR(500) NOT NULL,
  orden TINYINT NOT NULL DEFAULT 1,
  INDEX idx_producto (producto_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------- semillas: mismas categorías que la tienda ----------------
INSERT INTO categorias (nombre, slug, detalle) VALUES
  ('Cocina',           'cocina',        'Freidoras, licuadoras y más'),
  ('Desayuno',         'desayuno',      'Cafeteras y tostadoras'),
  ('Climatización',    'climatizacion', 'Frío y calor inteligente'),
  ('Cuidado Personal', 'cuidado',       'Belleza y bienestar'),
  ('Limpieza',         'limpieza',      'Robots y aspirado'),
  ('Lavandería',       'lavanderia',    'Lavado y planchado');

-- Las marcas se crean solas cuando publicás un producto desde el cPanel.
