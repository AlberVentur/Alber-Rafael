"""Música de fondo sintetizada que sigue el plan: pulso tenso que acelera con la dificultad,
pausa con latidos en la cuenta regresiva y acorde brillante al revelar.  -> audio/musica.mp3"""
import json, subprocess
import numpy as np

SR = 48000
P = json.load(open("salida/plan.json", encoding="utf-8")); M = P["M"]; DUR = P["dur"]
n = int(DUR * SR); out = np.zeros(n, np.float32)
rng = np.random.default_rng(7)

def nota(f, d, tipo="saw", vol=1.0, ataque=.005, caida=8.0):
    t = np.arange(int(d * SR)) / SR
    if tipo == "saw":
        w = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 7))
    elif tipo == "sq":
        w = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9, 2))
    else:
        w = np.sin(2 * np.pi * f * t)
    env = np.minimum(1, t / ataque) * np.exp(-t * caida)
    return (w * env * vol).astype(np.float32)

def poner(x, t):
    i = int(t * SR); x = x[: max(0, n - i)]; out[i:i + len(x)] += x

def bpm(t):  # tempo según la parte del video
    if t < M["ya"]: return 100
    return np.interp(t, [M["ya"], M["color"], M["rapido"], M["parpadees"], M["fin_mezcla"]], [112, 120, 132, 146, 158])

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
BAJO = [45, 45, 48, 43]                    # La - La - Do - Sol (menor, tenso)
ARP = [[57, 60, 64, 69], [57, 60, 64, 67], [60, 64, 67, 72], [55, 59, 62, 67]]
hat = rng.standard_normal(int(.04 * SR)).astype(np.float32); hat = np.diff(np.concatenate([[0], hat])) * np.exp(-np.arange(len(hat)) / SR * 90)

# ---- parte con ritmo: hasta la pregunta ----
t, paso, compas = .2, 0, 0
fin_ritmo = M["pregunta"] + .4
while t < fin_ritmo:
    dt = 60 / bpm(t) / 4                   # semicorchea
    acorde = (paso // 16) % 4
    inten = 0 if t < M["ya"] else np.clip((t - M["ya"]) / (M["fin_mezcla"] - M["ya"]), 0, 1)
    if paso % 4 == 0:                      # bombo
        tt = np.arange(int(.25 * SR)) / SR
        poner((np.sin(2 * np.pi * (55 + 90 * np.exp(-tt * 35)) * tt) * np.exp(-tt * 14) * .55).astype(np.float32), t)
    if paso % 2 == 0:                      # bajo en corcheas
        poner(nota(hz(BAJO[acorde]), dt * 1.9, "saw", .10, caida=9), t)
    if t >= M["ya"] or paso % 2 == 0:      # hi-hat
        poner(hat * (.10 + .08 * inten) * (1.3 if paso % 4 == 2 else .8), t)
    if paso % 8 == 4 and t >= M["ya"]:     # clap
        poner(np.diff(np.concatenate([[0], rng.standard_normal(int(.12 * SR))])).astype(np.float32) * np.exp(-np.arange(int(.12 * SR)) / SR * 30) * .12, t)
    if t >= M["color"] or paso % 2 == 0:   # arpegio
        poner(nota(hz(ARP[acorde][paso % 4] + 12), dt * 1.5, "sq", .035 + .02 * inten, caida=14), t)
    t += dt; paso += 1

# subida de tensión justo antes de la pregunta
tt = np.arange(int(1.6 * SR)) / SR
sube = rng.standard_normal(len(tt)).astype(np.float32); sube = np.convolve(sube, np.ones(6) / 6, "same")
poner(sube * (tt / tt[-1]) ** 2 * .10, M["pregunta"] - 1.6)

# ---- cuenta regresiva: drone grave + latidos ----
t0, t1 = M["pregunta"] + .3, M["revela"]
tt = np.arange(int((t1 - t0) * SR)) / SR
drone = (np.sin(2 * np.pi * hz(33) * tt) + .5 * np.sin(2 * np.pi * hz(45) * tt + np.sin(tt * 2))) * .10
drone *= np.minimum(1, tt / .6) * np.minimum(1, (tt[-1] - tt) / .2 + .01)
poner(drone.astype(np.float32), t0)
lat = t0 + .2
while lat < t1 - .3:
    for d, v in ((0, .5), (.18, .35)):
        k = np.arange(int(.2 * SR)) / SR
        poner((np.sin(2 * np.pi * 50 * k) * np.exp(-k * 25) * v).astype(np.float32), lat + d)
    lat += .8 if lat < M["c3"] else .55

# ---- revelación y cierre: acorde mayor brillante con pulso suave ----
r = M["revela"]
for m in (57, 61, 64, 69, 73):
    poner(nota(hz(m), 3.5, "saw", .045, ataque=.02, caida=.9), r)
t, paso = r + .5, 0
while t < DUR - .2:
    dt = 60 / 118 / 2
    acorde = [57, 61, 64, 69] if (paso // 8) % 2 == 0 else [62, 66, 69, 74]
    poner(nota(hz(acorde[paso % 4] + 12), dt * 1.4, "sq", .03, caida=10), t)
    if paso % 2 == 0: poner(hat * .07, t)
    if paso % 4 == 0: poner(nota(hz(acorde[0] - 12), dt * 3.6, "saw", .08, caida=4), t)
    t += dt; paso += 1

out /= np.abs(out).max() / .9
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "192k", "audio/musica.mp3"],
               input=out.tobytes(), check=True)
print("audio/musica.mp3 listo")
