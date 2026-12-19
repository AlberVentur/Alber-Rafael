# -*- coding: utf-8 -*-
"""
componer_silbon.py — arma el corto vertical de 50 s "El Silbón" (leyenda de los llanos de Venezuela):
fundidos, zoom lento, color, grano, lluvia en la tormenta del abuelo, subtítulos palabra por palabra
(Poppins, recuadro azul marino), etiqueta de lugar, título final y sonido:
la narración bien al frente; viento, grillos, el silbido y los truenos muy bajitos.

    python3 componer_silbon.py      -> ../el_silbon_50s.mp4
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
sys.path.insert(0, str(AQUI.parent / "tormenta"))
import sonido as S  # noqa: E402
import componer_tormenta as CT  # noqa: E402
from linea import CORTES, DESFASE, FPS, FUNDIDO, SUSTO, TEMPO, TOTAL_S, planos  # noqa: E402

W, H, SR = CT.W, CT.H, CT.SR
TOTAL = int(round(TOTAL_S * FPS))
RENDER = AQUI / "trabajo" / "render"
VOZ = AQUI / "narracion.mp3"
SALIDA = AQUI.parent / "el_silbon_50s.mp4"
INICIO = dict(CORTES)
TORMENTA = (INICIO["arbol"], INICIO["vaga"])          # lluvia y truenos (el abuelo y la maldición)
RAYOS_EN = {"pelea", "arbol", "maldicion"}

CT.PAL = [dict(text=t, start=DESFASE + a / TEMPO, end=DESFASE + b / TEMPO)
          for t, a, b in json.loads((AQUI / "palabras.json").read_text(encoding="utf-8"))]
CT.FRASES = [
    (range(0, 5), {"llanos", "Venezuela,"}, "Venezuela,"),
    (range(5, 9), {"nadie", "silba", "noche."}, "silba"),
    (range(9, 15), {"Silbón."}, "Silbón."),
    (range(15, 19), {"joven", "llanero,"}, "llanero,"),
    (range(19, 24), {"caprichoso", "rabia."}, "rabia."),
    (range(24, 29), {"noche"}, None),
    (range(29, 32), {"nunca", "perdona:"}, "perdona:"),
    (range(32, 36), {"vida"}, None),
    (range(36, 40), {"padre."}, "padre."),
    (range(40, 44), {"abuelo", "amarró"}, None),
    (range(44, 47), {"árbol,"}, "árbol,"),
    (range(47, 52), {"azotó", "látigo…"}, "látigo…"),
    (range(52, 55), {"maldijo:"}, "maldijo:"),
    (range(55, 60), {"«Cargarás", "huesos"}, "huesos"),
    (range(60, 63), {"siempre»."}, "siempre»."),
    (range(63, 69), {"vaga", "sabana."}, "sabana."),
    (range(69, 71), {"Flaco.", "Altísimo."}, "Altísimo."),
    (range(71, 76), {"saco", "hombro."}, "saco"),
    (range(76, 78), {"silba…"}, "silba…"),
    (range(78, 84), {"cerca,", "lejos."}, "cerca,"),
    (range(84, 89), {"lejos…"}, "lejos…"),
    (range(89, 93), {"lado."}, "lado."),
    (range(93, 98), {"contando"}, None),
    (range(98, 104), {"huesos", "casa…"}, "huesos"),
    (range(104, 108), {"tranquilo,"}, None),
    (range(108, 112), {"malo"}, None),
    (range(112, 115), {"nadie", "escucha."}, "nadie"),
    (range(115, 120), {"llano…"}, None),
    (range(120, 124), {"nadie", "silba", "noche."}, "silba"),
]
PLANOS = planos()
T_TITULO = 48.9


# ---------------------------------------------------------------------------
# imagen
# ---------------------------------------------------------------------------
def cuadro(nombre, fl, n):
    d = RENDER / nombre
    ruta = d / ("f_%04d.png" % min(fl, n - 1))
    if not ruta.exists():
        ruta = sorted(d.glob("f_*.png"))[-1]
    return Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)


def fotograma(f):
    base = None
    for nombre, f0, n in PLANOS:
        if f0 <= f < f0 + n:
            fl = f - f0
            im = CT.zoom(cuadro(nombre, fl, n), 1.0 + 0.05 * fl / n)
            base = im if base is None else Image.blend(base, im, min(1.0, (fl + 1) / FUNDIDO))
    return base


def _centrado(d, y, texto, fuente, color, espacio=0):
    if espacio:
        anchos = [d.textbbox((0, 0), c, font=fuente)[2] for c in texto]
        total = sum(anchos) + espacio * (len(texto) - 1)
        x = (W - total) / 2
        for c, w in zip(texto, anchos):
            d.text((x, y), c, font=fuente, fill=color)
            x += w + espacio
    else:
        w = d.textbbox((0, 0), texto, font=fuente)[2]
        d.text(((W - w) / 2, y), texto, font=fuente, fill=color)


def etiqueta_lugar(capa, t):
    """'Los Llanos, / Venezuela' en una cajita oscura, abajo al centro (primer plano)."""
    if not (0.3 <= t < 3.4):
        return
    a = min(1.0, (t - 0.3) / 0.3, (3.4 - t) / 0.3)
    d = ImageDraw.Draw(capa)
    f1, f2 = ImageFont.truetype(CT.F_MED, 28), ImageFont.truetype(CT.F_BOLD, 60)
    w2 = d.textbbox((0, 0), "Venezuela", font=f2)[2]
    cx, cy = W / 2, H * 0.71
    d.rounded_rectangle([cx - w2 / 2 - 28, cy - 54, cx + w2 / 2 + 28, cy + 64], 14, fill=(20, 22, 26, int(205 * a)))
    _centrado(d, cy - 46, "Los Llanos,", f1, (220, 220, 220, int(255 * a)))
    _centrado(d, cy - 14, "Venezuela", f2, (255, 255, 255, int(255 * a)))


def titulo(capa, t):
    if t < T_TITULO:
        return
    a = min(1.0, (t - T_TITULO) / 0.5)
    d = ImageDraw.Draw(capa)
    f1, f2 = ImageFont.truetype(CT.F_BOLD, 118), ImageFont.truetype(CT.F_MED, 36)
    _centrado(d, H * 0.44 + 4, "EL SILBÓN", f1, (0, 0, 0, int(160 * a)), espacio=10)
    _centrado(d, H * 0.44, "EL SILBÓN", f1, (255, 255, 255, int(255 * a)), espacio=10)
    _centrado(d, H * 0.44 + 150, "Leyenda de los llanos de Venezuela", f2, (215, 220, 235, int(235 * a)))


# ---------------------------------------------------------------------------
# sonido
# ---------------------------------------------------------------------------
def silbido(sr, notas=(523, 587, 659, 698, 784, 880, 988), dur=0.24, semilla=0):
    """El silbido del Silbón: do, re, mi, fa, sol, la, si (subiendo), con vibrato y aire."""
    r = np.random.default_rng(semilla)
    n = int(len(notas) * dur * sr)
    t = np.arange(n) / sr
    f = np.repeat(np.array(notas, np.float32), int(dur * sr))[:n]
    f = np.convolve(f, np.ones(int(0.03 * sr)) / int(0.03 * sr), mode="same")   # se desliza entre notas
    f = f * (1 + 0.008 * np.sin(2 * np.pi * 5.5 * t))
    fase = 2 * np.pi * np.cumsum(f) / sr
    x = np.sin(fase) + 0.12 * np.sin(2 * fase)
    aire = S._bp(r.normal(0, 1, n).astype(np.float32), 1500, 4000, sr) * 0.25
    env = np.minimum(1, t / 0.05) * np.minimum(1, (t[-1] - t) / 0.15)
    return ((x + aire) * env).astype(np.float32)


def grillos(n, sr):
    t = np.arange(n) / sr
    a = np.sin(2 * np.pi * 4200 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * (np.sin(2 * np.pi * 0.8 * t) > -0.1)
    b = np.sin(2 * np.pi * 3700 * t) * (np.sin(2 * np.pi * 24 * t + 1) > 0.3) * (np.sin(2 * np.pi * 0.55 * t + 2) > 0)
    return (a + 0.7 * b).astype(np.float32)


def audio(picos):
    dur = TOTAL_S
    tmp = AQUI / "trabajo" / "voz.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(VOZ), "-af", "atempo=%s" % TEMPO, "-ac", "1", "-ar",
                    str(SR), str(tmp)], check=True)
    with wave.open(str(tmp)) as w:
        voz = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    voz = voz / max(1e-6, np.abs(voz).max())
    n = int(dur * SR)
    t = np.arange(n) / SR
    r = np.random.default_rng(3)
    ruido = r.normal(0, 1, n).astype(np.float32)
    torm = ((t >= TORMENTA[0]) & (t < TORMENTA[1])).astype(np.float32)
    torm = np.convolve(torm, np.ones(SR // 2) / (SR // 2), mode="same").astype(np.float32)
    atard = ((t >= INICIO["joven"]) & (t < INICIO["pelea"])).astype(np.float32)
    # fondo muy bajito: la voz manda
    viento = S.viento(dur, SR)[:n] * (0.035 + 0.03 * torm)
    lluvia = S._bp(ruido, 900, 7000, SR) * 0.03 * torm
    noche = grillos(n, SR) * 0.012 * (1 - torm) * (1 - atard)
    dron = S.dron(dur, SR, 38)[:n] * 0.03
    fondo = viento + lluvia + noche + dron

    def poner(x, t0, g):
        j = int(t0 * SR)
        fondo[j:j + len(x)] += x[: max(0, n - j)] * g

    for i, f in enumerate(picos):
        poner(CT.trueno(SR, semilla=i), f / FPS + 0.12, 0.12)
    for _n, t0 in CORTES[1:]:
        poner(S.whoosh(SR), t0 - 0.15, 0.035)
    # el silbido: lejano al principio, más claro en «Y silba…», un susto y al final
    poner(silbido(SR, semilla=1), 4.7, 0.05)
    poner(silbido(SR, semilla=2), CT.PAL[77]["start"] - 0.1, 0.11)
    poner(silbido(SR, (988, 880, 784), dur=0.3, semilla=3), SUSTO - 0.9, 0.06)
    poner(S.impacto(SR), SUSTO, 0.22)
    poner(silbido(SR, semilla=4), CT.PAL[123]["end"] - 0.2, 0.06)
    mez = fondo.copy()
    a = int(DESFASE * SR)
    mez[a:a + len(voz)] += voz[: n - a] * 0.9
    mez = S.fundido(mez, SR, 0.2, 0.8)
    mez = mez / max(1e-6, np.abs(mez).max()) * 0.95
    ruta = AQUI / "trabajo" / "mezcla.wav"
    with wave.open(str(ruta), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mez * 32767).astype(np.int16).tobytes())
    return ruta


def picos_relampago():
    lum, en = [], []
    for f in range(TOTAL):
        d, nom = None, None
        for nombre, f0, n in PLANOS:
            if f0 <= f < f0 + n:
                d, nom = RENDER / nombre / ("f_%04d.png" % min(f - f0, n - 1)), nombre
        lum.append(np.asarray(Image.open(d).convert("L").resize((45, 80))).mean() if d and d.exists() else 0)
        en.append(nom in RAYOS_EN)
    lum = np.array(lum)
    base = np.convolve(lum, np.ones(15) / 15, mode="same")
    picos = []
    for i in range(1, len(lum) - 1):
        if en[i] and lum[i] - base[i] > 8 and lum[i] >= lum[i - 1] and lum[i] >= lum[i + 1]:
            if not picos or i - picos[-1] > 20:
                picos.append(i)
    return picos


def main():
    picos = picos_relampago()
    print("truenos en:", picos)
    wav = audio(picos)
    llu = CT.Lluvia(n=360)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-preset", "medium",
                          "-crf", "24", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                          "-movflags", "+faststart", str(SALIDA)], stdin=subprocess.PIPE)
    negro = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    for f in range(TOTAL):
        t = f / FPS
        a = CT.grado(np.asarray(fotograma(f)), f)
        if TORMENTA[0] <= t < TORMENTA[1]:
            a = np.clip(a + llu.capa(f) * 0.3, 0, 1)
        img = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")
        if t >= T_TITULO:                       # se oscurece bajo el título
            img = Image.blend(img, negro, min(0.75, (t - T_TITULO) / 0.8 * 0.75))
        if f > TOTAL - 20:
            img = Image.blend(img, negro, (f - (TOTAL - 20)) / 20 * 0.6 + 0.0)
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        etiqueta_lugar(capa, t)
        CT.subtitulo(capa, t)
        titulo(capa, t)
        img.alpha_composite(capa)
        if f < 6:
            img = Image.blend(negro, img, f / 6)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 150 == 0:
            print("frame", f, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", SALIDA)


if __name__ == "__main__":
    main()
