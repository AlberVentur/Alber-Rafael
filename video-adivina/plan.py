"""Arma el plan del Short "Sigue la pelota": reparte la voz en el tiempo, calcula los cambios
de los vasos (y dónde termina la pelota), los subtítulos palabra por palabra y la mezcla de audio.

Uso:  python plan.py   ->  salida/plan.json y salida/audio.wav
"""
import json, random, subprocess, os
import numpy as np

SR = 48000
DUR = 50.0
os.makedirs("salida", exist_ok=True)
W = json.load(open("audio/palabras.json", encoding="utf-8"))

# trozos de voz (índices de palabras) y el silencio que va antes de cada uno: en esos huecos se mezclan los vasos
TROZOS = [(0, 27, .30), (28, 33, 3.0), (34, 35, 2.5), (36, 39, 2.5), (40, 41, 2.6), (42, 43, 2.2), (44, 66, 1.8), (67, 87, .5)]
# frases que se muestran arriba (índices de palabras)
FRASES = [(0, 6), (7, 12), (13, 19), (20, 26), (27, 27), (28, 33), (34, 35), (36, 39), (40, 41), (42, 43),
          (44, 47), (48, 56), (57, 63), (64, 66), (67, 70), (71, 79), (80, 87)]
# estilo de palabras: b = negrita blanca, y/g/r = recuadro amarillo/verde/rojo
ESTILO = {3: "b", 12: "b", 15: "r", 24: "y", 27: "g", 33: "y", 35: "y", 39: "y", 41: "y", 43: "y",
          47: "r", 51: "b", 53: "b", 56: "b", 60: "y", 70: "g", 79: "y", 80: "y"}

# ---- tiempos globales de cada palabra ----
t = 0.0
clips = []
for a, b, hueco in TROZOS:
    t += hueco
    ini, fin = W[a]["a"], W[b]["b"]
    off = t - ini
    for i in range(a, b + 1):
        W[i]["ga"], W[i]["gb"] = round(W[i]["a"] + off, 3), round(W[i]["b"] + off, 3)
    clips.append((ini, fin, t))
    t += fin - ini
print(f"voz termina en {t:.2f} s")
g = lambda i: W[i]["ga"]

# ---- momentos clave ----
M = {
    "tapa": g(20) - .15,            # el vaso baja sobre la pelota justo antes de "No le quites..."
    "ya": g(27),
    "color": g(28), "rapido": g(34), "luces": g(36), "parpadees": g(40), "ultimo": g(42),
    "fin_mezcla": g(44) - .35,
    "pregunta": g(44),
    "n1": g(51), "n2": g(53), "n3": g(56),
    "c3": g(64), "c2": g(65), "c1": g(66),
    "revela": g(67), "cta": g(80),
}

# ---- cambios de vasos: cada nivel más rápido ----
NIVELES = [("ya", .72, .14), ("color", .56, .10), ("rapido", .44, .07), ("luces", .42, .07),
           ("parpadees", .34, .05), ("ultimo", .27, .04)]

def mezclar(semilla):
    rnd = random.Random(semilla)
    cambios, t = [], M["ya"] + .25
    while True:
        nivel = max(k for k, (n, _, _) in enumerate(NIVELES) if M[n] <= t)
        d, pausa = NIVELES[nivel][1:]
        if t + d > M["fin_mezcla"]:
            break
        i, j = rnd.sample([0, 1, 2], 2)
        cambios.append({"t": round(t, 3), "d": d, "a": i, "b": j, "nivel": nivel})
        t += d + pausa
    pos = 1                                   # la pelota empieza en el vaso del medio
    for c in cambios:
        pos = c["b"] if pos == c["a"] else c["a"] if pos == c["b"] else pos
    return cambios, pos

semilla = next(s for s in range(1000) if mezclar(s)[1] == 0)   # debe terminar en el vaso UNO
cambios, final = mezclar(semilla)
print(f"{len(cambios)} cambios, la pelota termina en el vaso {final + 1} (semilla {semilla})")

plan = {"dur": DUR, "fps": 30, "M": M, "cambios": cambios, "final": final,
        "palabras": [{"t": w["t"], "a": w["ga"], "b": w["gb"], "e": ESTILO.get(i, "")} for i, w in enumerate(W)],
        "frases": FRASES}
json.dump(plan, open("salida/plan.json", "w", encoding="utf-8"), ensure_ascii=False)

# ---- mezcla de audio ----
def leer(ruta):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", ruta, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

mix = np.zeros(int(DUR * SR), np.float32)
def poner(x, t, vol=1.0):
    i = int(t * SR); x = x[: max(0, len(mix) - i)]
    mix[i:i + len(x)] += x * vol

voz = leer("audio/voz.mp3")
for ini, fin, t0 in clips:
    poner(voz[int((ini - .02) * SR):int((fin + .12) * SR)], t0 - .02)
voz_env = np.abs(mix.copy())

if os.path.exists("audio/musica.mp3"):
    mus = leer("audio/musica.mp3")[: len(mix)]
    # baja la música mientras habla la voz (ducking suave)
    k = int(.25 * SR); env = np.convolve(voz_env, np.ones(k) / k, mode="same")
    duck = 1 - .45 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
    vol = np.full(len(mus), .32, np.float32) * duck[: len(mus)]
    fade = int(1.5 * SR); vol[-fade:] *= np.linspace(1, 0, fade)
    vol[: int(.3 * SR)] *= np.linspace(0, 1, int(.3 * SR))
    mix[: len(mus)] += mus * vol
sfx = {n: leer(f"audio/{n}.mp3") for n in ("whoosh", "golpe", "tic", "acierto") if os.path.exists(f"audio/{n}.mp3")}
if "whoosh" in sfx:
    for c in cambios:
        poner(sfx["whoosh"], c["t"], .35 + .07 * c["nivel"])
if "golpe" in sfx: poner(sfx["golpe"], M["tapa"] + .22, .9)
if "tic" in sfx:
    for n in ("c3", "c2", "c1"): poner(sfx["tic"], M[n], .6)
if "acierto" in sfx: poner(sfx["acierto"], M["revela"] + .15, .8)

pico = np.abs(mix).max(); mix = mix / max(pico, 1e-9) * .95 if pico > .95 else mix
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                "-c:a", "pcm_s16le", "salida/audio.wav"], input=mix.astype(np.float32).tobytes(), check=True)
print("plan.json y audio.wav listos")
