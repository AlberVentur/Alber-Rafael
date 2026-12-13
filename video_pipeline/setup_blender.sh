#!/usr/bin/env bash
# Instala Blender (render 3D de los videos estilo "leyenda") + librerías para render sin pantalla.
set -euo pipefail
if command -v blender >/dev/null; then echo "blender ya instalado: $(blender -v | head -1)"; exit 0; fi
if command -v apt-get >/dev/null; then
  SUDO=""; [ "$(id -u)" -ne 0 ] && SUDO="sudo"
  $SUDO apt-get update
  $SUDO apt-get install -y blender libegl1 libgl1-mesa-dri libegl-mesa0 xvfb
elif command -v brew >/dev/null; then
  brew install --cask blender
  echo "Añade Blender al PATH: ln -s /Applications/Blender.app/Contents/MacOS/Blender /usr/local/bin/blender"
else
  echo "Descarga Blender 4.x desde https://www.blender.org/download/ y ponlo en el PATH como 'blender'"
  exit 1
fi
blender -v | head -1
