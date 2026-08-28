@echo off
chcp 65001 >nul
title VOLTIX · Subida FTP a ryr.page.gd
cd /d "%~dp0"
echo.
echo  =============================================
echo    VOLTIX  ·  Subida FTP a ryr.page.gd
echo    Servidor: ftpupload.net  (puerto 21)
echo    Origen  : carpeta dist\
echo  =============================================
echo.
echo  Se subiran: index.html, assets\*, api\* y database.sql
echo.
ftp -s:ftp-subir.txt
echo.
echo  ---------------------------------------------
echo  Listo. Verifica en el navegador:
echo     https://ryr.page.gd/api/ping.php   (debe responder "ok": true)
echo     https://ryr.page.gd                (la tienda)
echo  ---------------------------------------------
echo.
pause
