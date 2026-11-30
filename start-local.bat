@echo off
title HRIS YIQUL - Localhost Server Launcher
color 0A
cls
echo ============================================================
echo   HRIS YIQUL - Yayasan Islam Qudwatul Ummah Lebak
echo   Localhost Server Launcher by BUSdigit
echo ============================================================
echo.

:: Cek apakah Node.js terinstall
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js belum terinstall di komputer Anda!
    echo Silakan install Node.js terlebih dahulu dari: https://nodejs.org/
    echo.
    pause
    exit /b
)

echo [OK] Node.js terdeteksi.
echo [INFO] Menyalakan server lokal di http://localhost:3000 ...
echo [INFO] Browser akan otomatis terbuka. Jika tidak, buka browser ke http://localhost:3000
echo.

:: Jalankan server Node.js
node server.js
pause
