#!/bin/bash
# Renderiza los 3 videos «¿Qué prefieres?» (A, B, C) y les monta la voz.
cd "$(dirname "$0")/.."
B=/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell
for v in A B C; do
  [ -s out/p2/final_$v.mp4 ] && { echo "ya $v"; continue; }
  echo "video $v $(date +%T)"
  npx remotion render src/index.ts Prefieres2 out/p2/mudo_$v.mp4 --props="{\"v\":\"$v\"}" --codec h264 --crf 16 --concurrency=4 --timeout=120000 --browser-executable=$B --log=error || { echo FALLO $v; exit 1; }
  S=($(python3 -c "import json;print(' '.join(str(int(x*1000)) for x in json.load(open('prefieres2/inicios_$v.json'))))"))
  I=""; F=""; M=""
  for i in $(seq 0 10); do I="$I -i prefieres2/voz_$v/p$i.mp3"; F="$F[$i]adelay=${S[$i]}|${S[$i]}[a$i];"; M="$M[a$i]"; done
  ffmpeg -v error -y $I -filter_complex "${F}${M}amix=inputs=11:normalize=0,highpass=f=70,loudnorm=I=-14:TP=-1.5,apad,volume=2.4dB" -ar 48000 -ac 2 -t 30 prefieres2/voz_final_$v.wav
  ffmpeg -v error -y -i out/p2/mudo_$v.mp4 -i prefieres2/voz_final_$v.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -t 30 -movflags +faststart out/p2/final_$v.mp4
done
echo TERMINADO $(date +%T)
