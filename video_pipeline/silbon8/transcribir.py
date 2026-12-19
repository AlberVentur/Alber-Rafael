# -*- coding: utf-8 -*-
"""Tiempos de cada palabra de la narración (faster-whisper, modelo small) -> trabajo/whisper.json"""
import json
import subprocess

import numpy as np
import sys
from pathlib import Path

from faster_whisper import WhisperModel

AQUI = Path(__file__).resolve().parent
m = WhisperModel(sys.argv[1] if len(sys.argv) > 1 else "small", device="cpu", compute_type="int8")
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(AQUI / "narracion.mp3"), "-ac", "1", "-ar", "16000", "-f",
                      "s16le", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
segs, info = m.transcribe(audio, language="es", word_timestamps=True, beam_size=5,
                          initial_prompt="El Silbón, leyenda de los llanos de Venezuela. Ramón, morichal, chaparrales.")
out = []
for s in segs:
    for w in s.words:
        out.append([w.word.strip(), round(w.start, 3), round(w.end, 3)])
    print(round(s.end, 1), s.text, flush=True)
(AQUI / "trabajo").mkdir(exist_ok=True)
(AQUI / "trabajo" / "whisper.json").write_text(json.dumps(out, ensure_ascii=False))
print("palabras:", len(out))
