@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo ====================================================================
echo   HRIS YIQUL - SETUP KONEKSI GOOGLE APPS SCRIPT (CLASP - 1x SAJA)
echo ====================================================================
echo.
echo Pastikan sebelum lanjut:
echo   1. Buka https://script.google.com/home/usersettings
echo   2. Aktifkan (ON) opsi "Google Apps Script API"
echo   3. Siapkan Script ID dari editor Apps Script Anda:
echo      (Menu Setelan Proyek / Project Settings -^> salin Script ID)
echo.

set "CLASP_BIN=node_modules\@google\clasp\build\src\index.js"

REM 1. Pastikan clasp terpasang
if not exist "%CLASP_BIN%" (
  echo [1/3] Memasang @google/clasp terlebih dahulu...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] Gagal memasang @google/clasp. Pastikan Node.js ^& koneksi internet aktif.
    pause
    exit /b 1
  )
)

REM 2. Login ke Akun Google pemilik proyek Apps Script
echo [2/3] Membuka browser untuk Login Google Clasp...
echo       Silakan pilih akun Google pemilik proyek HRIS YIQUL lalu klik Allow.
echo.
node "%CLASP_BIN%" login
if errorlevel 1 (
  echo [ERROR] Login clasp gagal atau dibatalkan.
  pause
  exit /b 1
)

REM 3. Buat .clasp.json lokal (aman, tidak akan ter-commit karena masuk .gitignore)
echo.
echo [3/3] Menghubungkan folder ini ke Script ID proyek HRIS YIQUL...
set "SCRIPT_ID="
set /p "SCRIPT_ID=Tempel (Paste) Script ID Google Apps Script Anda lalu Enter: "

if "%SCRIPT_ID%"=="" (
  echo [ERROR] Script ID tidak boleh kosong! Ulangi setup-clasp.bat.
  pause
  exit /b 1
)

node -e "const fs=require('fs'); fs.writeFileSync('.clasp.json', JSON.stringify({ scriptId: process.argv[1].trim(), rootDir: '.' }, null, 2) + '\n');" "%SCRIPT_ID%"
if errorlevel 1 (
  echo [ERROR] Gagal membuat file .clasp.json.
  pause
  exit /b 1
)

echo.
echo [CEK] Daftar file yang akan di-upload ke Google Apps Script:
echo --------------------------------------------------------------------
node "%CLASP_BIN%" status
echo --------------------------------------------------------------------
echo.
echo ====================================================================
echo   SETUP SELESAI! (.clasp.json tersimpan lokal ^& aman dari GitHub)
echo   Selanjutnya cukup double-click "push-all.bat" untuk update
echo   GitHub + Google Apps Script sekaligus tanpa copas!
echo ====================================================================
echo.
pause
endlocal
