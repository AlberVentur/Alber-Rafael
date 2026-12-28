"""Música original de fondo para E04, sintetizada aquí (sin muestras ajenas). Cambia con la historia y calla cuando el mundo se detiene."""
import json, re, subprocess, unicodedata
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; SR = 24000; N = 900 * SR
T = json.loads((R / "src/tiempos_e04.json").read_text())["palabras"]
n = lambda x: re.sub("[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()))
W = [n(p["palabra"]) for p in T]
def en(frase, desde=0):  # primera aparición en el guion
    q = [n(x) for x in frase.split()]
    for i in range(desde, len(W)):
        if W[i:i + len(q)] == q: return T[i]["inicio"]
    raise SystemExit("no está: " + frase)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def nota(m, d, tipo):
    t = np.arange(int(d * SR)) / SR; w = 2 * np.pi * f(m) * t
    if tipo == "marimba": return (np.sin(w) + .35 * np.sin(4 * w) * np.exp(-t * 22)) * np.exp(-t * 7) * np.minimum(1, t / .003)
    if tipo == "bajo": return (np.sin(w) + .3 * np.sin(2 * w)) * np.exp(-t * 4) * np.minimum(1, t / .006)
    if tipo == "campana": return (np.sin(w) + .4 * np.sin(2.76 * w) * np.exp(-t * 5)) * np.exp(-t * 2.2) * np.minimum(1, t / .004)
    e = np.minimum(1, np.minimum(t / (d * .3), (d - t) / (d * .3))); return (np.sin(w) + np.sin(w * 1.004) + .25 * np.sin(2 * w)) * .5 * e  # colchón
rng = np.random.default_rng(8); r = np.arange(int(.05 * SR)) / SR; CHAS = rng.normal(0, 1, len(r)) * np.exp(-r * 90)
b = np.arange(int(.22 * SR)) / SR; BOMBO = np.sin(2 * np.pi * (48 * b + 9 * (1 - np.exp(-b * 30)))) * np.exp(-b * 16)
AC = {"M": [0, 4, 7], "m": [0, 3, 7]}; cache = {}
def pon(x, t, m, d, tipo, g):
    k = (m, round(d, 3), tipo)
    if k not in cache: cache[k] = nota(*k)
    v = cache[k]; i = int(t * SR); j = min(len(x), i + len(v))
    if 0 <= i < len(x): x[i:j] += v[:j - i] * g
ESTILO = {  # tempo, acordes, si lleva ritmo
    "comico": (116, [(43, "M"), (48, "M"), (45, "m"), (50, "M")], 1), "tierno": (74, [(43, "M"), (47, "m"), (48, "M"), (50, "M")], 0),
    "triste": (62, [(45, "m"), (41, "M"), (48, "M"), (43, "M")], 0), "tension": (128, [(45, "m"), (45, "m"), (41, "M"), (40, "M")], 2),
    "heroe": (140, [(40, "m"), (48, "M"), (43, "M"), (50, "M")], 3), "final": (92, [(41, "M"), (43, "M"), (45, "m"), (48, "M")], 1), "misterio": (66, [(45, "m"), (44, "M"), (45, "m"), (40, "M")], 0)}
def tramo(a, z, est):
    bpm, ac, rit = ESTILO[est]; q = 60 / bpm; L = int((z - a) * SR); x = np.zeros(L); k = 0; t = 0.0
    while t < z - a:
        base, tp = ac[(k // 8) % 4]; c = k % 8; tri = [base + 12 + i for i in AC[tp]]
        if c == 0:
            for m in tri: pon(x, t, m, q * 4.6, "colchon", .10 if rit else .17)
        if rit:
            if c in (0, 3, 4, 6): pon(x, t, base - (12 if base > 47 else 0), .5, "bajo", .3)
            if rit == 1 and c in (0, 2, 3, 5, 6): pon(x, t, tri[[0, 1, 2, 1, 2, 0, 1, 2][c]] + 12, .6, "marimba", .2)
            if rit >= 2: pon(x, t, tri[[0, 2, 1, 2, 0, 2, 1, 2][c]] + (12 if rit == 3 else 0), .4, "marimba", .2)
            for v, s, g in ((BOMBO, c in (0, 4) or (rit > 1 and c % 2 == 0), .4), (CHAS, c % 2 == 1 or rit == 3, .045)):
                i = int(t * SR); j = min(L, i + len(v))
                if s: x[i:j] += v[:j - i] * g
        elif c in (0, 3, 5): pon(x, t, tri[(c + k // 8) % 3] + 12, 2, "campana", .12)
        t += q / 2; k += 1
    e = np.ones(L); m = min(int(.35 * SR), L // 3); e[:m] = np.linspace(0, 1, m); e[-m:] = np.linspace(1, 0, m); return x * e
marcas = [(0, "tension"), (en("Donde estaba el refrigerador"), None), (en("Rápido antes"), "comico"), (en("Muy pronto todo"), "triste"), (en("Pero todo empieza"), "misterio"), (en("Pero él te mira"), "tierno"), (en("Ni hablar"), "comico"),
    (en("Pero es el mejor"), "tierno"), (en("Todos menos los"), "comico"), (en("También está doña"), "misterio"), (en("En el segundo mes"), "comico"), (en("Hay un silencio"), None), (en("Tú piensas que se"), "misterio"), (en("Y le da el"), "comico"), (en("Esa noche no puedes"), "misterio"),
    (en("Al día siguiente"), "comico"), (en("Una gota resbala"), None), (en("Y tú te acuerdas"), "tension"), (en("Y aquí es donde"), None), (en("Una llama de tres"), "heroe"), (en("Cuando se va el"), "comico"), (en("Alguien toca"), "misterio"), (en("Hace mil años"), "tierno"), (en("Pero un día la"), "triste"), (en("Un dragón te dice"), "misterio"),
    (en("Durante unas semanas"), "comico"), (en("Por las noches"), "final"), (en("Pero los secretos"), "comico"), (en("Solo se asusta"), "tension"), (en("Al principio nadie"), None), (en("Y una mamá"), "triste"), (en("Esa misma tarde"), "tension"), (en("Entonces tomas la"), "triste"), (en("No te quiero"), None), (en("Chispa deja el palo"), "triste"),
    (en("A las ocho llega"), "misterio"), (en("Y entonces suena el"), "tension"), (en("Todos se miran"), "misterio"), (en("Tomas una linterna"), "tension"), (en("No hay huellas"), None), (en("Hasta que piensas"), "tierno"), (en("Y ahí está Pequeñito"), "triste"), (en("No pasa nada Solo"), None), (en("Una luz naranja"), "tierno"), (en("Y empieza a crecer"), "final"),
    (en("Saltas sobre"), "heroe"), (en("Dentro Bruno"), "tierno"), (en("Entonces la montaña"), "tension"), (en("Está agotado"), None), (en("Y tú sacas de"), "heroe"), (en("Tú te tapas"), None), (en("La montaña entera"), "final"), (en("Y espera a ver"), "tierno"),
    (en("A las ocho en"), "misterio"), (en("Y el pueblo entero se"), "heroe"), (en("El inspector mira"), "comico"), (en("Todos se quedan helados"), None), (en("Tiemblan"), "comico"), (en("Luego saca un"), "tierno"), (en("El pueblo hace"), "comico"), (en("Pero en su pared"), "misterio"), (en("La miras Y"), "tierno"),
    (en("La caja nunca"), "final"), (en("Y no lo extraña"), "tierno"), (en("Hoy toca paseo"), "heroe"), (en("Ah y una"), "comico"), (en("Arrugó la nariz"), None), (en("Y tu mascota"), "comico"), (899.4, None)]
x = np.zeros(N)
for (a, e), (z, _) in zip(marcas, marcas[1:]):
    assert z > a, (a, z, e)
    if e: y = tramo(a, z, e); i = int(a * SR); x[i:i + len(y)] += y[:N - i]
x *= .5 / np.max(np.abs(x)); st = np.stack([x, np.concatenate([np.zeros(240), x[:-240]])], 1).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "lowpass=f=5000,aresample=48000,loudnorm=I=-32:TP=-8:LRA=9", "-ar", "48000", "-t", "900", str(R / "public/musica_e04.flac")], input=st.tobytes(), check=True)
print("música lista", len(marcas) - 1, "tramos")
