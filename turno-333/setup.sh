#!/usr/bin/env bash
# Instala lo necesario para generate_video.py
set -e

echo "== Comprobando herramientas =="
command -v python3 >/dev/null || { echo "Falta python3: instálalo desde https://www.python.org/downloads/"; exit 1; }
python3 --version

if ! command -v ffmpeg >/dev/null; then
  echo "Falta ffmpeg. Instálalo con:"
  echo "  macOS:          brew install ffmpeg"
  echo "  Ubuntu/Debian:  sudo apt install ffmpeg"
  echo "  Windows:        winget install Gyan.FFmpeg   (o choco install ffmpeg)"
  exit 1
fi
ffmpeg -version | head -1

echo "== Creando entorno virtual en .venv =="
python3 -m venv .venv
# shellcheck disable=SC1091
source .venv/bin/activate 2>/dev/null || source .venv/Scripts/activate
pip install --upgrade pip >/dev/null
pip install -r requirements.txt

echo
echo "Listo. Para generar el vídeo de prueba:"
echo "  source .venv/bin/activate"
echo "  python generate_video.py guiones/turno_333_demo.json"
