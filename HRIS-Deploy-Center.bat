@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM Cek apakah Deploy Center sudah berjalan di port 3090
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 http://127.0.0.1:3090/api/status; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>&1
if %errorlevel%==0 (
  node -e "const fs=require('fs'), {spawn}=require('child_process'); const url='http://127.0.0.1:3090'; const c=['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe','C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe','C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe']; const exe=c.find(p=>fs.existsSync(p)); if(exe){ spawn(exe,['--app='+url,'--window-size=1060,760'],{detached:true,stdio:'ignore'}).unref(); } else { require('child_process').exec('start \"\" \"'+url+'\"'); }"
  exit /b 0
)

title HRIS YIQUL - Desktop Deploy Center
node deploy-studio.js
