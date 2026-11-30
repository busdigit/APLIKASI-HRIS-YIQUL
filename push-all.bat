@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo ====================================================================
echo   HRIS YIQUL - 1-KLIK PUSH GITHUB + GOOGLE APPS SCRIPT (CLASP)
echo ====================================================================
echo.

REM --------------------------------------------------------------------
REM TAHAP 1: VALIDASI SINTAKS JAVASCRIPT
REM --------------------------------------------------------------------
echo [1/4] Memeriksa validitas sintaks js.html...
call npm.cmd run verify
if errorlevel 1 (
  echo.
  echo [BATAL] Ada error sintaks di js.html! Push dibatalkan demi keamanan.
  pause
  exit /b 1
)

REM --------------------------------------------------------------------
REM TAHAP 2: GIT COMMIT & PUSH KE GITHUB
REM --------------------------------------------------------------------
echo.
echo [2/4] Sinkronisasi ke GitHub (origin/main)...
set "HAS_CHANGES="
for /f "delims=" %%i in ('git status --porcelain') do set "HAS_CHANGES=1"

if defined HAS_CHANGES (
  git status -s
  echo.
  set "COMMIT_MSG=%~1"
  if "!COMMIT_MSG!"=="" (
    set /p "COMMIT_MSG=Masukkan pesan commit (kosongkan lalu Enter untuk otomatis): "
  )
  if "!COMMIT_MSG!"=="" (
    set "COMMIT_MSG=Update HRIS YIQUL (!DATE! !TIME:~0,5!)"
  )
  git add -A
  git commit -m "!COMMIT_MSG!"
  if errorlevel 1 (
    echo [ERROR] Gagal git commit.
    pause
    exit /b 1
  )
) else (
  echo [INFO] Working tree Git sudah bersih (tidak ada perubahan baru untuk di-commit).
)

git push origin main
if errorlevel 1 (
  echo.
  echo [PERINGATAN] Git push gagal. Cek koneksi internet atau autentikasi GitHub Anda.
  pause
  exit /b 1
)
echo [OK] GitHub (main) berhasil diperbarui!

REM --------------------------------------------------------------------
REM TAHAP 3: PUSH KE GOOGLE APPS SCRIPT VIA CLASP
REM --------------------------------------------------------------------
echo.
echo [3/4] Sinkronisasi ke Google Apps Script (clasp push)...

set "CLASP_BIN=node_modules\@google\clasp\build\src\index.js"

if not exist "%CLASP_BIN%" (
  echo [ERROR] @google/clasp belum terpasang. Jalankan "setup-clasp.bat" dulu.
  pause
  exit /b 1
)

if not exist ".clasp.json" (
  echo [INFO] File .clasp.json belum ada (belum terhubung ke Script ID).
  echo        Silakan double-click "setup-clasp.bat" SEKALI saja dulu!
  pause
  exit /b 1
)

echo File target yang akan di-push ke Apps Script:
node "%CLASP_BIN%" status
echo.

node "%CLASP_BIN%" push
if errorlevel 1 (
  echo.
  echo [PERINGATAN] clasp push gagal.
  echo   - Pastikan Google Apps Script API sudah ON di https://script.google.com/home/usersettings
  echo   - Jika token login kedaluwarsa, jalankan ulang "setup-clasp.bat"
  pause
  exit /b 1
)
echo [OK] Kode Google Apps Script berhasil diperbarui tanpa copas!

REM --------------------------------------------------------------------
REM TAHAP 4: PENGINGAT UPDATE DEPLOYMENT PRODUKSI (/exec)
REM --------------------------------------------------------------------
echo.
echo [4/4] Ringkasan Deployment:
echo   - GitHub (main)      : TERUPDATE (otomatis memicu Vercel jika terhubung)
echo   - Google Apps Script : TERUPDATE (kode editor ^& link test /dev langsung baru)
echo.
echo   CATATAN PENTING UNTUK LINK PRODUKSI (/exec):
echo   Agar perubahan tampil di link Web App publik (/exec) yang dipakai di Vercel:
echo   Buka editor Apps Script -^> Deploy -^> Manage deployments -^> klik ikon Pensil
echo   -^> pilih "New version" -^> klik "Deploy" (URL /exec tetap sama, tidak berubah!).
echo.
echo ====================================================================
echo   SELESAI! Semua perubahan sukses dikirim ke GitHub + Apps Script.
echo ====================================================================
echo.
pause
endlocal
