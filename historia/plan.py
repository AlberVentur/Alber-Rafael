"""Escena de 10 s: la princesa y el chico del arriendo 402. Uso: python3 plan.py arriendo"""
import json, os, subprocess, sys
import numpy as np
SR, N = 48000, sys.argv[1]
OUT = f"salida/{N}"; os.makedirs(OUT, exist_ok=True)
# (quién, archivo, inicio en el video, recorte inicial, fin de la voz en el archivo)
L = [("princesa", "audio/l1.mp3", .30, .07, 3.76), ("chico", "audio/l2.mp3", 4.15, .20, 3.36), ("princesa", "audio/l3.mp3", 7.45, .20, 2.96)]
DUR = 10.6
lineas = [{"quien": q, "a": round(t0, 3), "b": round(t0 + fin - ini, 3)} for q, _, t0, ini, fin in L]
l2 = lineas[1]; pag = l2["a"] + 2.16 - .20      # "¡ya está pagado!"
planos = [
  {"a": 0, "b": 4.05, "desde": [1010, 1160, 1.45], "hasta": [1010, 1080, 1.75]},
  {"a": 4.05, "b": pag - .1, "desde": [500, 1220, 1.2], "hasta": [480, 1170, 1.32]},
  {"a": pag - .1, "b": 7.45, "desde": [480, 1170, 1.32], "hasta": [525, 1110, 1.85], "curva": "golpe", "za": 0},
  {"a": 7.45, "b": 8.45, "desde": [740, 1260, .86], "hasta": [760, 1250, .9]},
  {"a": 8.45, "b": DUR + 1, "desde": [760, 1250, .9], "hasta": [1010, 1020, 2.3], "curva": "golpe", "za": 0},
]
json.dump({"dur": DUR, "fps": 30, "lineas": lineas, "planos": planos}, open(f"{OUT}/plan.json", "w"))
mix = np.zeros(int(DUR * SR), np.float32)
def leer(r):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", r, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)
for q, f, t0, ini, fin in L:
    v = leer(f)[int(ini * SR):int((fin + .12) * SR)]; i = int(t0 * SR); mix[i:i + len(v)] += v[:len(mix) - i]
# "whoosh" en los zooms de golpe
rng = np.random.default_rng(1)
for p in planos:
    if p.get("curva") == "golpe":
        n = int(.45 * SR); tt = np.arange(n) / SR; ruido = rng.standard_normal(n)
        k = np.exp(-((tt - .12) / .09) ** 2); ruido = np.convolve(ruido, np.ones(30) / 30, "same") * k * .5
        i = int((p["a"] - .08) * SR); mix[i:i + n] += ruido[:len(mix) - i].astype(np.float32)
# fondo suave (acorde cálido)
tt = np.arange(len(mix)) / SR
pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) * .012 * np.minimum(1, tt / 1.5) * np.minimum(1, (DUR - tt) / .6)
mix += pad.astype(np.float32)
mix /= max(1, np.abs(mix).max() / .95)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", f"{OUT}/audio.wav"], input=mix.tobytes(), check=True)
print(json.dumps(lineas))
