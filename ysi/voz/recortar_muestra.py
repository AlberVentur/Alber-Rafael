"""Convierte tomas en muestras de unos 10 s con ritmo rápido: python voz/recortar_muestra.py toma.wav salida.wav"""
import re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from voz import tono, transcribir
f, out = sys.argv[1:3]; o, s = sf.read(f); w = transcribir(o, s); p = tono(o, s); n = int(.01 * s)
v = np.array([np.sqrt(np.mean(o[i:i + n] ** 2)) for i in range(0, len(o) - n, n)]) > np.abs(o).max() * .01
keep, q = [], 0
for i, a in enumerate(v):
    q = 0 if a else q + 1
    if q <= 30: keep.append(o[i * n:(i + 1) * n])
x = np.concatenate(keep); k = max(1, min(1.28, 205 / (len(w) / (len(x) / s) * 60)))
with tempfile.TemporaryDirectory() as d:
    sf.write(d + "/a.wav", x, s); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", d + "/a.wav", "-af", f"atempo={k}", d + "/b.wav"], check=True)
    y, _ = sf.read(d + "/b.wav"); w = transcribir(y, s); fin = max(a["fin"] for a in w if a["palabra"][-1] in '.?!…"”' and a["fin"] <= 10.8)
    y = y[:int((fin + .12) * s)]; m = int(.05 * s); y[-m:] *= np.linspace(1, 0, m); sf.write(d + "/c.wav", y, s)
    l = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", "-i", d + "/c.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr)[-1])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", d + "/c.wav", "-af", f"aresample=48000,volume={-16 - l}dB,alimiter=limit=0.84:level=false", "-c:a", "pcm_s16le", out], check=True)
print(out, round(float(np.median(p))), "Hz var", round(float(np.std(12 * np.log2(p / np.median(p)))), 1), "tempo", round(k, 2), round(len(y) / s, 1), "s:", " ".join(a["palabra"] for a in w if a["fin"] <= fin))
