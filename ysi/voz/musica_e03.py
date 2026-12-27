"""Música original de fondo para E03, sintetizada aquí (sin muestras ajenas). Cambia con la historia y calla cuando el mundo se detiene."""
import json, re, subprocess, unicodedata
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; SR = 24000; N = 600 * SR
T = json.loads((R / "src/tiempos_e03.json").read_text())["palabras"]
n = lambda x: re.sub("[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()))
W = [n(p["palabra"]) for p in T]
def en(frase, desde=0):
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
marcas = [(0, "tension"), (en("Todo el gimnasio se"), None), (en("Pero no es la"), "misterio"), (en("Todo empieza cuando"), "comico"), (en("Y todos los jueves"), "misterio"), (en("Tu mamá lo ve"), "comico"), (en("Papá no puedes ser"), "triste"),
    (en("Así que el domingo"), "comico"), (en("Pero hay algo que"), "misterio"), (en("Y así llegas"), "comico"), (en("Guarda ese detalle"), "misterio"), (en("Hoy es la final"), "tension"), (en("Ahora ya sabes"), None), (en("Bruno agarra otro"), "heroe"),
    (en("El gimnasio se queda completamente"), None), (en("Cuando vuelve la luz"), "comico"), (en("Tu salón entero"), "final"), (en("Dónde aprendiste"), "tierno"), (en("Y esa mano"), None), (en("Durante diez años atrapaste"), "misterio"), (en("Sueltas los balones"), "heroe"),
    (en("Te falta un metro"), None), (en("Bruno le da la"), "tierno"), (en("Pero tú no Porque"), None), (en("Esa noche te lleva"), "misterio"), (en("Tu papá se sienta"), "triste"), (en("Luego miras el día"), "tierno"), (en("A la mañana siguiente llamas"), "comico"),
    (en("Tres meses después"), "tierno"), (en("Y lo entiende todo"), "final"), (en("Esa tarde vas"), "misterio"), (en("En la primera hoja"), "tierno"), (en("Y a ti Quién"), "heroe"), (599.4, None)]
x = np.zeros(N)
for (a, e), (z, _) in zip(marcas, marcas[1:]):
    assert z > a, (a, z, e)
    if e: y = tramo(a, z, e); i = int(a * SR); x[i:i + len(y)] += y[:N - i]
x *= .5 / np.max(np.abs(x)); st = np.stack([x, np.concatenate([np.zeros(240), x[:-240]])], 1).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "lowpass=f=5000,aresample=48000,loudnorm=I=-32:TP=-8:LRA=9", "-ar", "48000", "-t", "600", str(R / "public/musica_e03.flac")], input=st.tobytes(), check=True)
print("música lista", len(marcas) - 1, "tramos")
