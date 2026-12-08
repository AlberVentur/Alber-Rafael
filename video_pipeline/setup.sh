#!/usr/bin/env bash
# setup.sh - verifica e instala todo lo necesario para generar_muestra_10s.py
# Uso:  bash setup.sh            (crea .venv e instala dependencias)
#       USE_VENV=0 bash setup.sh (instala en el Python del sistema/usuario)
set -euo pipefail
cd "$(dirname "$0")"

ok()   { printf "  \033[32m✔\033[0m %s\n" "$1"; }
warn() { printf "  \033[33m!\033[0m %s\n" "$1"; }
fail() { printf "  \033[31m✘\033[0m %s\n" "$1"; }

echo "== 1. Verificando herramientas =="
if command -v python3 >/dev/null 2>&1; then
  PYV=$(python3 -c 'import sys;print("%d.%d"%sys.version_info[:2])')
  python3 -c 'import sys;sys.exit(0 if sys.version_info>=(3,9) else 1)' \
    && ok "python3 $PYV" || { fail "python3 $PYV (se necesita >= 3.9)"; exit 1; }
else
  fail "python3 no encontrado -> https://www.python.org/downloads/"; exit 1
fi
python3 -m pip --version >/dev/null 2>&1 && ok "pip" || {
  warn "pip no encontrado, intentando ensurepip"; python3 -m ensurepip --upgrade; }

if command -v ffmpeg >/dev/null 2>&1; then
  ok "ffmpeg $(ffmpeg -version | head -1 | awk '{print $3}')"
else
  warn "ffmpeg NO está en el PATH. Instálalo con:"
  echo "      Ubuntu/Debian : sudo apt update && sudo apt install -y ffmpeg"
  echo "      Fedora        : sudo dnf install -y ffmpeg"
  echo "      macOS         : brew install ffmpeg"
  echo "      Windows       : winget install Gyan.FFmpeg   (o choco install ffmpeg)"
  echo "    (Mientras tanto se usará el ffmpeg incluido en imageio-ffmpeg.)"
fi

echo "== 2. Instalando librerías Python =="
PY=python3
if [ "${USE_VENV:-1}" = "1" ]; then
  [ -d .venv ] || python3 -m venv .venv
  PY="$PWD/.venv/bin/python"
  ok "entorno virtual: .venv"
fi
"$PY" -m pip install --upgrade pip -q
"$PY" -m pip install -r requirements.txt -q
"$PY" -c "import edge_tts, PIL, numpy, imageio_ffmpeg; print('  ✔ edge-tts', edge_tts.__version__ if hasattr(edge_tts,'__version__') else '', '| Pillow', PIL.__version__, '| numpy', numpy.__version__)"

echo "== 3. Fuente para subtítulos (opcional, Poppins ExtraBold - OFL) =="
mkdir -p fonts
for f in Poppins-ExtraBold Poppins-Bold; do
  if [ ! -s "fonts/$f.ttf" ]; then
    curl -fsSL -o "fonts/$f.ttf" "https://github.com/google/fonts/raw/main/ofl/poppins/$f.ttf" \
      && ok "fonts/$f.ttf" || { rm -f "fonts/$f.ttf"; warn "no se pudo descargar $f (se usará DejaVu/Arial)"; }
  else ok "fonts/$f.ttf ya existe"; fi
done

echo
echo "Listo. Genera la muestra con:"
if [ "${USE_VENV:-1}" = "1" ]; then
  echo "   source .venv/bin/activate && python generar_muestra_10s.py"
else
  echo "   python3 generar_muestra_10s.py"
fi
