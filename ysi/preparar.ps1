# Instala lo necesario para YSI en Windows. Se puede repetir: no reinstala lo que ya funciona.
#   powershell -ExecutionPolicy Bypass -File .\preparar.ps1            todo (la voz descarga unos 5 GB)
#   powershell -ExecutionPolicy Bypass -File .\preparar.ps1 -SinVoz    solo lo necesario para renderizar
param([switch]$SinVoz)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Actualizar-Path {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
}
function Asegurar($comando, $paquete) {
  if (Get-Command $comando -ErrorAction SilentlyContinue) { Write-Host "[ok] $comando"; return }
  Write-Host "[instalando] $paquete"
  winget install --id $paquete -e --source winget --accept-package-agreements --accept-source-agreements
  Actualizar-Path
  if (-not (Get-Command $comando -ErrorAction SilentlyContinue)) { throw "Abre otra ventana de PowerShell y repite: falta $comando" }
}
function Comprobar($que) { if ($LASTEXITCODE -ne 0) { throw "Fallo: $que" } }

Asegurar 'node' 'OpenJS.NodeJS.LTS'
Asegurar 'ffmpeg' 'Gyan.FFmpeg'
Asegurar 'ffprobe' 'Gyan.FFmpeg'
if (Test-Path 'node_modules\remotion') { Write-Host '[ok] Remotion' } else { npm.cmd ci; Comprobar 'npm ci' }
npx.cmd remotion browser ensure; Comprobar 'navegador de Remotion'

if (-not $SinVoz) {
  $py = '.venv\Scripts\python.exe'
  if (-not (Test-Path $py)) {
    $hay = $false
    if (Get-Command py -ErrorAction SilentlyContinue) { py -3.13 --version 2>$null; $hay = ($LASTEXITCODE -eq 0) }
    if (-not $hay) { winget install --id Python.Python.3.13 -e --source winget --accept-package-agreements --accept-source-agreements; Actualizar-Path }
    py -3.13 -m venv .venv; Comprobar 'entorno virtual'
  }
  & $py -m pip install -r requirements.txt; Comprobar 'dependencias de Python'
  $modelos = [ordered]@{ 'Qwen/Qwen3-TTS-12Hz-1.7B-Base' = 'model.safetensors'; 'Systran/faster-whisper-small' = 'model.bin' }
  foreach ($m in $modelos.Keys) {
    $destino = 'modelos/' + $m.Split('/')[1]
    if (Test-Path "$destino/$($modelos[$m])") { Write-Host "[ok] $m"; continue }
    & '.venv\Scripts\hf.exe' download $m --local-dir $destino; Comprobar $m
  }
}
Write-Host "Listo. Para crear la muestra: npm.cmd run muestra"
