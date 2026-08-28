# ⚡ VOLTIX → ryr.page.gd (InfinityFree) — Guía de publicación

## 0. ⚠️ Seguridad primero
Compartiste la contraseña FTP/MySQL en un chat: **cambiala en el panel de InfinityFree**
(FTP Accounts y MySQL) y actualizala en `dist/api/config.php` (constante `DB_PASS`).
Las credenciales viven solo en PHP (servidor), nunca en el código que ve el navegador.

## 1. Crear la base de datos
1. Panel InfinityFree → **MySQL Databases** → crear una base llamada exactamente:
   `if0_41189018_voltix`
2. Abrir **phpMyAdmin** (botón al lado de la base) → pestaña **Importar** →
   subir `dist/database.sql` → continuar.
   Esto crea las tablas `categorias`, `marcas`, `productos` y `galeria` (+ semillas).

## 2. Subir el sitio por FTP
- Cliente: FileZilla (o el File Manager del panel).
- Servidor `ftpupload.net` · usuario `if0_41189018` · puerto 21.
- Subir **todo el contenido de la carpeta `dist/`** dentro de `htdocs/`:
  ```
  htdocs/
  ├─ index.html        ← la tienda
  ├─ assets/           ← JS y CSS compilados
  ├─ api/              ← puente PHP → MySQL (config, ping, productos)
  └─ database.sql      ← (opcional dejarlo, no se ejecuta)
  ```
- Si ya hay un `index2.html` de ejemplo de InfinityFree, borralo.

## 3. Verificar
1. Abrir `https://ryr.page.gd/api/ping.php` → debe devolver JSON con `"ok": true`.
2. Abrir la tienda → entrar al **cPanel → Ajustes**: la tarjeta "Conexión MySQL"
   muestra la base conectada y la cantidad de productos.
3. Cargar un producto con IA y publicar → queda guardado en MySQL;
   al recargar la página sigue ahí (antes solo vivía en el navegador).

## 4. Notas
- Si la API no responde, la tienda sigue funcionando en **modo local**
  (localStorage) y te avisa con un toast: nada se pierde.
- Logotipo: se guarda en el navegador del admin (cPanel → Ajustes → Logotipo).
  Para un logo global, subí `logo.png` a `htdocs/` y poné esa URL en config.
- Imágenes de productos: hoy usan URLs públicas generadas; para producción
  conviene subirlas a `htdocs/uploads/` y guardar la ruta relativa en `galeria.url`.
