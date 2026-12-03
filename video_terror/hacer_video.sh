#!/bin/bash
# Genera el video completo: voz (Kokoro, local) -> efectos de voz -> sonido -> imagen -> MP4
# Requisitos: pip install kokoro-onnx soundfile scipy pillow numpy ; ffmpeg
# Modelos: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 -> carpeta ./kokoro
set -e; cd "$(dirname "$0")"; mkdir -p v
python3 tts.py kokoro v
ffmpeg -v error -y -i v/narr_alex.wav -af "asetrate=24000*0.95,aresample=48000,atempo=1.0526,highpass=f=70,lowpass=f=9000,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,aecho=0.8:0.5:45|90:0.18|0.10,volume=1.6" -ar 48000 -ac 1 v/narr_fx.wav
ffmpeg -v error -y -i v/kid_dora.wav -af "asetrate=24000*1.13,aresample=48000,atempo=0.92,highpass=f=250,lowpass=f=7500,aecho=0.8:0.7:60|130|210:0.35|0.25|0.15,volume=1.3" -ar 48000 -ac 1 v/kid_fx.wav
python3 mix.py v v/mix.wav
python3 render.py | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1280x720 -r 30 -i - -i v/mix.wav \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart video_terror.mp4
