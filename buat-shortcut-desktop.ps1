$ErrorActionPreference = 'Stop'

$ProjectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$TargetBat = Join-Path $ProjectDir 'HRIS-Deploy-Center.bat'
$DesktopDir = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopDir 'HRIS YIQUL Deploy.lnk'

if (-not (Test-Path $TargetBat)) {
  Write-Error "File tidak ditemukan: $TargetBat"
  exit 1
}

$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $TargetBat
$Shortcut.WorkingDirectory = $ProjectDir
$Shortcut.Description = 'HRIS YIQUL Desktop Deploy Center (Push Google Apps Script & GitHub)'
$Shortcut.WindowStyle = 7
$Shortcut.IconLocation = 'shell32.dll,13'
$Shortcut.Save()

Write-Host "OK: Shortcut berhasil dibuat di Desktop -> $ShortcutPath" -ForegroundColor Green
