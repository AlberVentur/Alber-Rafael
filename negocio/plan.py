"""Día 1 creando un negocio: voz de ElevenLabs acelerada a ~20 s -> salida/dia1/plan.json + audio.wav
Uso: python3 plan.py
"""
import json, os, subprocess
import numpy as np

SR, VEL, LEAD = 48000, 1.12, 0.2
OUT = "salida/dia1"; os.makedirs(OUT, exist_ok=True)

def leer(ruta, filtro=None):
    cmd = ["ffmpeg", "-v", "error", "-i", ruta] + (["-af", filtro] if filtro else []) + ["-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()

voz = leer("audio/voz_dia1_original.mp3", f"atempo={VEL}")
W = json.load(open("audio/voz_dia1_original.json", encoding="utf-8"))
RESALTA = {"negocio...": "y", "cero.": "r", "tú.": "g", "página": "b", "web": "b", "app": "b", "administrar": "b",
           "dinero?": "b", "organizar": "b", "clientes?": "b", "comentarios.": "y", "likes...": "g", "construyo.": "r", "dos.": "y"}
palabras = [{"t": w["text"], "a": round(LEAD + w["start"] / VEL, 3), "b": round(LEAD + w["end"] / VEL, 3),
             "e": RESALTA.get(w["text"], "")} for w in W]
# frases en pantalla: se corta en cada fin de oración
frases, ini = [], 0
for i, p in enumerate(palabras):
    if p["t"][-1] in ".?!" or i == len(palabras) - 1:
        frases.append([ini, i]); ini = i + 1
idx = {k: i for i, k in [(0, "dia"), (6, "cero"), (7, "pero"), (15, "tu"), (16, "que"), (22, "web"), (27, "app"),
                         (30, "dinero"), (34, "organizar"), (38, "clientes"), (39, "escribe"), (42, "comentarios"),
                         (43, "idea"), (47, "likes"), (49, "construyo"), (50, "nos"), (54, "dos")]}
M = {k: palabras[i]["a"] for k, i in idx.items()}
DUR = round(palabras[-1]["b"] + 0.9, 2)
json.dump({"dur": DUR, "fps": 30, "M": M, "palabras": palabras, "frases": frases}, open(f"{OUT}/plan.json", "w"), ensure_ascii=False)

# ---------- audio: voz + base suave + efectos
n = int(DUR * SR); mix = np.zeros(n, np.float32)
def poner(x, t, vol):
    i = int(t * SR); x = x[: max(0, n - i)]; mix[i:i + len(x)] += x * vol
poner(voz, LEAD, 1.0)
tt = np.arange(n) / SR
# base: acordes con pulso (I-V-vi-IV en Do), 118 bpm, muy bajita
acordes = [(261.6, 329.6, 392.0), (196.0, 246.9, 392.0), (220.0, 261.6, 329.6), (174.6, 220.0, 349.2)]
beat = 60 / 118; base = np.zeros(n, np.float32)
for k in range(int(DUR / beat) + 1):
    t0 = k * beat; ac = acordes[(k // 4) % 4]; i0 = int(t0 * SR); L = int(beat * SR * 1.6)
    s = np.arange(L) / SR; env = np.exp(-s * 5) * np.minimum(1, s / .005)
    nota = ac[k % 3] * (2 if k % 2 else 1)
    x = (np.sin(2 * np.pi * nota * s) + .25 * np.sin(4 * np.pi * nota * s)) * env
    x += .5 * np.sin(2 * np.pi * ac[0] / 2 * s) * np.exp(-s * 2.5) * (k % 4 == 0)
    seg = x[: max(0, n - i0)]; base[i0:i0 + len(seg)] += seg
env_voz = np.convolve(np.abs(mix) > .02, np.ones(int(.3 * SR)) / int(.3 * SR), "same")
vol = .11 - .06 * np.clip(env_voz * 2, 0, 1)
vol[:int(.4 * SR)] *= np.linspace(0, 1, int(.4 * SR)); vol[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))
mix += base / (np.abs(base).max() + 1e-9) * vol

def pop():
    s = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * (300 + 900 * np.exp(-s * 40)) * s) * np.exp(-s * 35)
def campana():
    s = np.arange(int(1.2 * SR)) / SR; return sum(np.sin(2 * np.pi * f * s) * np.exp(-s * k) for f, k in ((1320, 3), (1980, 4), (2640, 6))) / 3
def whoosh():
    s = np.arange(int(.5 * SR)) / SR; r = np.random.default_rng(1).standard_normal(len(s))
    r = np.convolve(r, np.ones(30) / 30, "same"); return r * np.sin(np.pi * s / .5) ** 2
for k in ("dia", "tu", "web", "app", "organizar", "escribe"): poner(pop(), M[k] - .05, .35)
for k in ("pero", "escribe", "nos"): poner(whoosh(), M[k] - .15, .5)
for i in range(4): poner(pop(), M["comentarios"] + .2 + i * .35, .25)
poner(campana(), M["construyo"], .25); poner(campana(), M["dos"], .2)
mix *= .97 / max(.97, np.abs(mix).max())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5",
                "-ar", str(SR), "-c:a", "pcm_s16le", f"{OUT}/audio.wav"], input=mix.tobytes(), check=True)
print(f"duración {DUR} s", json.dumps(M))
