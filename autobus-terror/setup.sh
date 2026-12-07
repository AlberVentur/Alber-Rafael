#!/usr/bin/env bash
# Comprueba herramientas e instala lo necesario para generar_video.py
set -e
ok()   { printf "  \033[32m✔\033[0m %s\n" "$1"; }
fail() { printf "  \033[31m✘\033[0m %s\n" "$1"; }

echo "== 1. Herramientas del sistema =="
if command -v python3 >/dev/null; then ok "python3 $(python3 -c 'import sys;print(".".join(map(str,sys.version_info[:3])))')"
else fail "python3 no está instalado → https://www.python.org/downloads/"; exit 1; fi
python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)' || { fail "Se necesita Python 3.9 o superior"; exit 1; }
if python3 -m pip --version >/dev/null 2>&1; then ok "pip"; else fail "pip no está disponible → python3 -m ensurepip --upgrade"; exit 1; fi
if command -v ffmpeg >/dev/null; then ok "$(ffmpeg -version | head -1 | cut -d' ' -f1-3)"
else
  fail "ffmpeg no está instalado. Instálalo con uno de estos comandos y vuelve a ejecutar ./setup.sh:"
  echo "      macOS:          brew install ffmpeg"
  echo "      Ubuntu/Debian:  sudo apt update && sudo apt install -y ffmpeg"
  echo "      Fedora:         sudo dnf install -y ffmpeg"
  echo "      Windows:        winget install Gyan.FFmpeg"
  exit 1
fi

echo "== 2. Entorno virtual (.venv) y librerías =="
python3 -m venv .venv
# shellcheck disable=SC1091
source .venv/bin/activate 2>/dev/null || source .venv/Scripts/activate
python -m pip install --upgrade pip >/dev/null
python -m pip install -r requirements.txt
python -c "import edge_tts, PIL, numpy; print('  ✔ edge-tts', edge_tts.__version__ if hasattr(edge_tts,'__version__') else '', '| Pillow', PIL.__version__, '| numpy', numpy.__version__)"

echo
echo "Listo. Siguiente paso:"
echo "  source .venv/bin/activate"
echo "  python generar_video.py --verificar        # prueba cada parte por separado"
echo "  python generar_video.py                    # crea salida/video_autobus_terror.mp4"
