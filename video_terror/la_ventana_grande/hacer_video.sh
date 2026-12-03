#!/bin/bash
# LA VENTANA GRANDE (5 min). Requisitos: kokoro-onnx, soundfile, scipy, pillow, numpy, ffmpeg, node + playwright, three@0.160.0
# Modelos Kokoro en ../kokoro ; texturas: ver ../clip2_de_dia/bajar_texturas.sh (carpeta tex/)
set -e; cd "$(dirname "$0")"
python3 guion.py ../kokoro            # voces + timeline.json
python3 amp5.py                       # movimiento de boca
python3 -m http.server 8766 --bind 127.0.0.1 >/dev/null 2>&1 & SRV=$!
for r in "0 2370" "2370 4740" "4740 7110"; do set -- $r; node cap5.js $1 $2 & done; wait -n; wait -n; wait -n; kill $SRV
python3 mix5.py                       # sonido (sin música)
python3 post5.py | ffmpeg -y -f rawvideo -pix_fmt rgb24 -s 1280x720 -r 24 -i - -i mix5.wav -c:v libx264 -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest la_ventana_grande.mp4
