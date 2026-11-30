@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo ==============================================================
echo   HRIS YIQUL - AUTO GIT PUSH KE GITHUB (BUSdigit Engine)
echo ==============================================================
echo.

REM 1. Pastikan Git tersedia
where git >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Git tidak ditemukan di PATH! Silakan install Git terlebih dahulu.
  pause
  exit /b 1
)

REM 2. Validasi sintaks JavaScript sebelum commit/push (cegah error ter-push)
where node >nul 2>&1
if not errorlevel 1 (
  echo [1/4] Memeriksa validitas sintaks js.html...
  call npm.cmd run verify
  if errorlevel 1 (
    echo.
    echo [GAGAL] Terdeteksi error sintaks pada js.html! Push dibatalkan demi keamanan.
    pause
    exit /b 1
  )
)

REM 3. Cek apakah ada perubahan file
echo.
echo [2/4] Memeriksa perubahan file...
set "HAS_CHANGES="
for /f "delims=" %%i in ('git status --porcelain') do set "HAS_CHANGES=1"

if not defined HAS_CHANGES (
  echo [INFO] Tidak ada perubahan baru untuk di-commit.
  echo        Mencoba sinkronisasi push ke origin/main...
  git push origin main
  echo.
  pause
  exit /b 0
)

git status -s
echo.

REM 4. Input pesan commit (atau Enter untuk pesan otomatis bertanggal)
set "COMMIT_MSG=%~1"
if "%COMMIT_MSG%"=="" (
  set /p "COMMIT_MSG=Masukkan pesan commit (kosongkan lalu Enter untuk otomatis): "
)

if "%COMMIT_MSG%"=="" (
  for /f "tokens=1-3 delims=/ " %%a in ('date /t') do set "CUR_DATE=%%c-%%b-%%a"
  set "COMMIT_MSG=Update HRIS YIQUL (!DATE! !TIME:~0,5!)"
)

echo.
echo [3/4] Menyimpan perubahan (git add & commit)...
git add -A
if errorlevel 1 (
  echo [ERROR] Gagal menjalankan git add.
  pause
  exit /b 1
)

git commit -m "!COMMIT_MSG!"
if errorlevel 1 (
  echo [ERROR] Gagal menjalankan git commit.
  pause
  exit /b 1
)

echo.
echo [4/4] Mengirim ke GitHub (git push origin main)...
git push origin main
if errorlevel 1 (
  echo.
  echo [PERINGATAN] Push gagal. Pastikan koneksi internet aktif atau jalankan 'git pull --rebase origin main' dulu.
  pause
  exit /b 1
)

echo.
echo ==============================================================
echo   SUKSES! Semua perubahan sudah ter-push ke GitHub (main).
echo ==============================================================
echo.
pause
endlocal
