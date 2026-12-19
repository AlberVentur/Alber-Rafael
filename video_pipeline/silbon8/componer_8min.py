# -*- coding: utf-8 -*-
"""
componer_8min.py — arma El Silbón horizontal (1920x1080) con la narración del usuario:
fundidos, zoom lento, color, grano, lluvia en la tormenta, subtítulos palabra por palabra
(Inter, recuadro azul con esquinas, como el corto del cementerio), etiqueta de lugar, título final
y sonido de fondo muy bajito (viento, grillos, silbido, truenos, perros, clac de huesos...).

    python3 componer_8min.py      -> ../el_silbon_horizontal.mp4
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
sys.path.insert(0, str(AQUI.parent / "tormenta"))
import sonido as S  # noqa: E402
import componer_tormenta as CT  # noqa: E402
from linea import FPS, PASO, SUSTOS, TOMAS, TORMENTA, TOTAL_S, planos  # noqa: E402

W, H = 1920, 1080
CT.W, CT.H = W, H
SR = CT.SR
TOTAL = int(round(TOTAL_S * FPS))
FUNDIDO = 8
RENDER = AQUI / "trabajo" / "render"
VOZ = AQUI / "narracion.mp3"
SALIDA = AQUI.parent / "el_silbon_horizontal.mp4"
INICIO = dict(TOMAS)
PLANOS = planos()
RAYOS_EN = {"pelea", "casa_lejos", "tormenta", "arrastra", "arbol", "perros", "oido", "maldicion", "maldicion2",
            "maldicion3"}
DIA = [(INICIO["rancho_tarde"], INICIO["vacio"]), (INICIO["amanecer_casa"], INICIO["fiesta"]),
       (INICIO["amanecer_ramon"], INICIO["sigue"])]
T_TITULO = 361.7
F_BOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
F_MED = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
AZUL = (70, 110, 235, 255)

# ---------------------------------------------------------------------------
# subtítulos
# ---------------------------------------------------------------------------
PAL = [dict(text=t, start=a, end=b) for t, a, b in json.loads((AQUI / "palabras.json").read_text("utf-8"))]
CLAVES = {"llanos", "llano", "venezuela", "noche", "silba", "silbar", "silbido", "silbón", "historia", "familia",
          "padre", "madre", "abuelo", "hijo", "muchacho", "caprichoso", "fuerte", "gritaba", "desgracia", "venado",
          "escopeta", "nada", "vacía", "rabia", "fuego", "perdona", "farol", "apagó", "grito", "piedra", "tormenta",
          "árbol", "soga", "látigo", "ají", "perros", "maldito", "huesos", "saco", "siempre", "descanso", "huir",
          "altísimo", "flaquísimo", "palmas", "jirones", "sombrero", "clac", "do", "re", "mi", "fa", "sol", "la",
          "si", "engaño", "cerca", "lejos", "lado", "rezan", "casas", "cuenta", "cuenta", "contar", "amanecer",
          "despierta", "ramón", "fiesta", "solo", "contento", "respondió", "horizonte", "abuela", "frío", "nuca",
          "sombra", "larga", "ojos", "ladrar", "furia", "nadie", "hueso", "blanco", "viejo", "silencio",
          "vuelta", "uno", "todos", "pelo", "callado", "sabana", "luna"}


def limpia(w):
    return "".join(c for c in w.lower() if c.isalnum() or c in "áéíóúñü")


CORTAS = {"a", "al", "de", "del", "la", "las", "el", "los", "que", "y", "o", "en", "un", "una", "con", "por", "se",
          "lo", "le", "su", "sus", "muy", "tan", "no", "si", "cuando", "como", "para", "mientras"}


def frases():
    """Agrupa las palabras en frases cortas: corta en puntos, en comas largas, en pausas y a las 7 palabras."""
    out, cur = [], []
    for i, p in enumerate(PAL):
        if cur and (p["start"] - PAL[cur[-1]]["end"] > 0.45):
            out.append(cur)
            cur = []
        cur.append(i)
        w = p["text"]
        fin = w[-1] in ".?!:…»" or w.endswith("».")
        coma = w[-1] in ",;—" and len(cur) >= 3
        largo = (len(cur) >= 7 and limpia(w) not in CORTAS) or len(cur) >= 10
        if fin or coma or largo:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    res = []
    for k, idx in enumerate(out):
        cl = {PAL[i]["text"] for i in idx if limpia(PAL[i]["text"]) in CLAVES}
        caja = None
        if cl and k % 2 == 0:
            for i in idx:
                if PAL[i]["text"] in cl:
                    caja = PAL[i]["text"]
        res.append((idx, cl, caja))
    return res


FRASES = frases()


def subtitulo(capa, t):
    actual = None
    for k, (idx, claves, caja) in enumerate(FRASES):
        fin = PAL[idx[-1]]["end"] + 0.35
        if k + 1 < len(FRASES):
            fin = min(fin, PAL[FRASES[k + 1][0][0]]["start"] - 0.05)
        if PAL[idx[0]]["start"] - 0.05 <= t < fin:
            actual = (idx, claves, caja)
    if actual is None:
        return
    idx, claves, caja = actual
    pal = [PAL[i] for i in idx]
    d0 = ImageDraw.Draw(capa)
    tam, esp = 58, 18
    while True:
        fb, fm = ImageFont.truetype(F_BOLD, tam), ImageFont.truetype(F_MED, tam)
        anchos = [d0.textbbox((0, 0), p["text"], font=fb if p["text"] in claves else fm)[2] for p in pal]
        if sum(anchos) + esp * (len(pal) - 1) < W * 0.8 or tam <= 38:
            break
        tam -= 2
    x = (W - sum(anchos) - esp * (len(pal) - 1)) / 2
    y = int(H * 0.8)
    sombra = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    ds = ImageDraw.Draw(sombra)
    txt = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt)
    for p, w in zip(pal, anchos):
        ini = p["start"]
        if t < ini - 0.03:
            break
        clave = p["text"] in claves
        f = fb if clave else fm
        a = min(1.0, (t - ini + 0.03) / 0.1)
        col = (255, 255, 255, int(255 * a)) if clave else (215, 218, 222, int(225 * a))
        if p["text"] == caja and t >= ini:
            r = [x - 12, y - 9, x + w + 12, y + int(tam * 1.28)]
            d.rectangle(r, outline=AZUL, width=4)
            for cx, cy in ((r[0], r[1]), (r[2], r[1]), (r[0], r[3]), (r[2], r[3])):
                d.rectangle([cx - 6, cy - 6, cx + 6, cy + 6], fill=(255, 255, 255, 255), outline=AZUL, width=3)
        ds.text((x + 2, y + 4), p["text"], font=f, fill=(0, 0, 0, int(190 * a)))
        d.text((x, y), p["text"], font=f, fill=col)
        x += w + esp
    capa.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(5)))
    capa.alpha_composite(txt)


# ---------------------------------------------------------------------------
# imagen
# ---------------------------------------------------------------------------
_CACHE = {}


def cuadro(nombre, fl, n):
    fl = max(0, min(fl, n - 1))
    fl -= fl % PASO
    clave = (nombre, fl)
    if clave in _CACHE:
        return _CACHE[clave]
    d = RENDER / nombre
    ruta = d / ("f_%04d.png" % fl)
    if not ruta.exists():
        ruta = sorted(d.glob("f_*.png"))[-1]
    im = Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)
    if len(_CACHE) > 6:
        _CACHE.clear()
    _CACHE[clave] = im
    return im


def fotograma(f):
    for k, (nombre, f0, n) in enumerate(PLANOS):
        if f0 <= f < f0 + n:
            fl = f - f0
            im = CT.zoom(cuadro(nombre, fl, n), 1.0 + 0.04 * fl / n)
            if fl < FUNDIDO and k > 0:
                pn, pf0, pnn = PLANOS[k - 1]
                prev = CT.zoom(cuadro(pn, pnn - 1, pnn), 1.04)
                im = Image.blend(prev, im, (fl + 1) / (FUNDIDO + 1))
            return im
    nombre, f0, n = PLANOS[-1]
    return CT.zoom(cuadro(nombre, n - 1, n), 1.04)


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


def etiqueta(capa, t, t0, t1, arriba, abajo):
    """Cajita oscura con el lugar (o el tiempo), abajo a la izquierda."""
    if not (t0 <= t < t1):
        return
    a = min(1.0, (t - t0) / 0.3, (t1 - t) / 0.3)
    d = ImageDraw.Draw(capa)
    f1, f2 = ImageFont.truetype(F_MED, 26), ImageFont.truetype(F_BOLD, 56)
    w2 = max(d.textbbox((0, 0), abajo, font=f2)[2], d.textbbox((0, 0), arriba, font=f1)[2])
    x, y = 90, H * 0.12
    d.rounded_rectangle([x, y, x + w2 + 56, y + 118], 14, fill=(20, 22, 26, int(205 * a)))
    d.text((x + 28, y + 10), arriba, font=f1, fill=(220, 220, 220, int(255 * a)))
    d.text((x + 28, y + 40), abajo, font=f2, fill=(255, 255, 255, int(255 * a)))


def titulo(capa, t):
    if t < T_TITULO:
        return
    a = min(1.0, (t - T_TITULO) / 0.6)
    d = ImageDraw.Draw(capa)
    f1, f2 = ImageFont.truetype(F_BOLD, 150), ImageFont.truetype(F_MED, 40)
    _centrado(d, H * 0.36 + 5, "EL SILBÓN", f1, (0, 0, 0, int(160 * a)), espacio=14)
    _centrado(d, H * 0.36, "EL SILBÓN", f1, (255, 255, 255, int(255 * a)), espacio=14)
    _centrado(d, H * 0.36 + 200, "Leyenda de los llanos de Venezuela", f2, (215, 220, 235, int(235 * a)))


# ---------------------------------------------------------------------------
# sonido
# ---------------------------------------------------------------------------
def silbido(sr, notas=(523, 587, 659, 698, 784, 880, 988), dur=0.24, semilla=0):
    """Do, re, mi, fa, sol, la, si (subiendo), con vibrato y aire."""
    r = np.random.default_rng(semilla)
    n = int(len(notas) * dur * sr)
    t = np.arange(n) / sr
    f = np.repeat(np.array(notas, np.float32), int(dur * sr))[:n]
    f = np.convolve(f, np.ones(int(0.03 * sr)) / int(0.03 * sr), mode="same")
    f = f * (1 + 0.008 * np.sin(2 * np.pi * 5.5 * t))
    fase = 2 * np.pi * np.cumsum(f) / sr
    x = np.sin(fase) + 0.12 * np.sin(2 * fase)
    aire = S._bp(r.normal(0, 1, n).astype(np.float32), 1500, 4000, sr) * 0.25
    env = np.minimum(1, t / 0.05) * np.minimum(1, (t[-1] - t) / 0.15)
    return ((x + aire) * env).astype(np.float32)


def cancion(sr):
    """La cancioncita alegre que silba Ramón."""
    notas = (659, 784, 880, 784, 659, 587, 659, 0, 659, 784, 988, 880, 784, 0)
    durs = (0.22, 0.22, 0.35, 0.2, 0.2, 0.2, 0.45, 0.15, 0.2, 0.22, 0.35, 0.22, 0.5, 0.2)
    trozos = []
    for i, (nota, du) in enumerate(zip(notas, durs)):
        if nota:
            trozos.append(silbido(sr, (nota,), dur=du, semilla=20 + i) * 0.9)
        else:
            trozos.append(np.zeros(int(du * sr), np.float32))
    return np.concatenate(trozos)


def grillos(n, sr):
    t = np.arange(n) / sr
    a = np.sin(2 * np.pi * 4200 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * (np.sin(2 * np.pi * 0.8 * t) > -0.1)
    b = np.sin(2 * np.pi * 3700 * t) * (np.sin(2 * np.pi * 24 * t + 1) > 0.3) * (np.sin(2 * np.pi * 0.55 * t + 2) > 0)
    return (a + 0.7 * b).astype(np.float32)


def ladrido(sr, semilla=0, tono=1.0):
    r = np.random.default_rng(semilla)
    d = 0.16
    n = int(d * sr)
    t = np.arange(n) / sr
    f0 = (420 + r.uniform(-60, 60)) * tono * (1 + 0.6 * np.exp(-t * 25))
    fase = 2 * np.pi * np.cumsum(f0) / sr
    x = np.sign(np.sin(fase)) * 0.4 + np.sin(fase) + 0.5 * np.sin(2 * fase)
    x = x + r.normal(0, 0.6, n)
    x = S._bp(x.astype(np.float32), 300, 2500, sr)
    env = np.minimum(1, t / 0.008) * np.exp(-t * 14)
    return (x * env / max(1e-6, np.abs(x).max())).astype(np.float32)


def clac(sr, semilla=0):
    r = np.random.default_rng(semilla)
    n = int(0.12 * sr)
    t = np.arange(n) / sr
    x = r.normal(0, 1, n) * np.exp(-t * 60)
    x = S._bp(x.astype(np.float32), 900, 4000, sr) + 0.6 * np.sin(2 * np.pi * 1300 * t) * np.exp(-t * 45)
    y = np.zeros(int(0.2 * sr), np.float32)
    y[:n] += x
    j = int(0.035 * sr)
    y[j:j + n] += x * 0.6
    return (y / max(1e-6, np.abs(y).max())).astype(np.float32)


def latigazo(sr, semilla=0):
    r = np.random.default_rng(semilla)
    n = int(0.25 * sr)
    t = np.arange(n) / sr
    x = r.normal(0, 1, n) * np.exp(-t * 35)
    x[: int(0.004 * sr)] *= 4
    return S._bp(x.astype(np.float32), 1200, 7000, sr)


def chispas(n, sr, semilla=5):
    """Crepitar de leña: chasquidos sueltos."""
    r = np.random.default_rng(semilla)
    x = np.zeros(n, np.float32)
    for j in r.integers(0, n - 2000, size=int(n / sr * 9)):
        k = r.integers(200, 900)
        x[j:j + k] += r.normal(0, 1, k) * np.exp(-np.arange(k) / (k / 5)) * r.uniform(0.2, 1)
    return S._bp(x, 1500, 7000, sr) + S._lp(r.normal(0, 1, n).astype(np.float32), 400, sr) * 0.3


def punteo(sr, notas, dur=0.18, semilla=0):
    """Cuerdas pulsadas (Karplus-Strong): una musiquita de fiesta lejana."""
    r = np.random.default_rng(semilla)
    out = []
    for f in notas:
        n = int(dur * sr)
        p = int(sr / f)
        buf = r.uniform(-1, 1, p).astype(np.float32)
        y = np.zeros(n, np.float32)
        for i in range(n):
            y[i] = buf[i % p]
            buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
        out.append(y)
    return np.concatenate(out)


def suave(m, k):
    """Media móvil centrada (rápida, con suma acumulada)."""
    c = np.concatenate([[0.0], np.cumsum(m, dtype=np.float64)])
    i = np.arange(len(m))
    lo = np.clip(i - k // 2, 0, len(m))
    hi = np.clip(i + k - k // 2, 0, len(m))
    return ((c[hi] - c[lo]) / k).astype(np.float32)


def tramo(t, a, b, sube=0.5):
    return suave(((t >= a) & (t < b)).astype(np.float32), int(sube * SR))


def audio(picos):
    dur = TOTAL_S
    tmp = AQUI / "trabajo" / "voz.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(VOZ), "-ac", "1", "-ar", str(SR), str(tmp)], check=True)
    with wave.open(str(tmp)) as w:
        voz = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    voz = voz / max(1e-6, np.abs(voz).max())
    n = int(dur * SR)
    t = np.arange(n) / SR
    r = np.random.default_rng(3)
    ruido = r.normal(0, 1, n).astype(np.float32)
    torm = tramo(t, *TORMENTA)
    dia = sum(tramo(t, a, b) for a, b in DIA)
    viento_fuerte = tramo(t, INICIO["viejo"], INICIO["sigue"], 1.0)
    calma = tramo(t, INICIO["calma"], INICIO["se_va"], 0.5)
    fuego = tramo(t, INICIO["fogon"], INICIO["abuelo_banco"], 0.3) + tramo(t, INICIO["llaneros"], INICIO["vaga2"], 0.3)
    fiesta = tramo(t, INICIO["fiesta"], INICIO["ramon_camino"] + 2.0, 0.8)
    # fondo muy bajito: la voz manda
    viento = S.viento(dur, SR)[:n] * (0.03 + 0.03 * torm + 0.03 * viento_fuerte) * (1 - 0.8 * calma)
    lluvia = S._bp(ruido, 900, 7000, SR) * 0.028 * torm
    noche = grillos(n, SR) * 0.010 * (1 - torm) * np.clip(1 - dia, 0, 1)
    dron = S.dron(dur, SR, 38)[:n] * 0.028 * np.clip(1 - dia, 0.3, 1)
    fondo = viento + lluvia + noche + dron + chispas(n, SR) * 0.03 * fuego

    def poner(x, t0, g):
        j = int(t0 * SR)
        if j >= n:
            return
        fondo[j:j + len(x)] += x[: max(0, n - j)] * g

    # musiquita de la fiesta (punteo lejano)
    frase = (392, 494, 587, 494, 440, 523, 659, 523, 392, 494, 587, 784, 740, 587, 494, 392)
    m = punteo(SR, frase * 2, dur=0.19, semilla=1)
    poner(m * fiesta[int(INICIO["fiesta"] * SR):int(INICIO["fiesta"] * SR) + len(m)], INICIO["fiesta"], 0.05)
    for i, f in enumerate(picos):
        poner(CT.trueno(SR, semilla=i), f / FPS + 0.12, 0.11)
    for nom in ("silueta", "vaga", "calma", "vaga2", "silueta2", "llega_casa", "respuesta", "sombra", "detras",
                "sigue", "final"):
        poner(S.whoosh(SR), INICIO[nom] - 0.15, 0.03)
    # el silbido del Silbón
    poner(silbido(SR, semilla=1), 14.0, 0.04)
    poner(silbido(SR, semilla=2), 179.6, 0.06)
    poner(silbido(SR, semilla=3), 214.0, 0.09)
    poner(silbido(SR, (988, 880, 784), dur=0.3, semilla=4), 220.4, 0.05)
    for nom, ts in SUSTOS.items():
        poner(S.impacto(SR), ts, 0.2)
    poner(silbido(SR, semilla=5), 226.0, 0.025)
    poner(cancion(SR), 266.6, 0.07)
    poner(silbido(SR, semilla=6), 273.4, 0.035)
    poner(silbido(SR, semilla=7), 278.6, 0.025)
    poner(silbido(SR, semilla=8), 354.6, 0.03)
    # huesos en el saco
    for i, ts in enumerate((202.76, 203.36, 204.24, 301.18, 301.94, 302.9)):
        poner(clac(SR, i), ts, 0.13 if ts < 300 else 0.09)
    # látigo
    for i, ts in enumerate((144.1, 145.25, 146.6, 147.6)):
        poner(latigazo(SR, i), ts, 0.09)
    # perros
    for i in range(10):
        poner(ladrido(SR, i, 1.0 + 0.1 * (i % 3)), 151.4 + i * 0.3, 0.06)
    poner(ladrido(SR, 30), 309.9, 0.07)
    poner(ladrido(SR, 31), 310.5, 0.07)
    rr = np.random.default_rng(8)
    ts = 311.0
    while ts < 318.0:
        poner(ladrido(SR, int(ts * 10), rr.uniform(0.85, 1.3)), ts, 0.075 * min(1, (318.5 - ts) / 2))
        ts += rr.uniform(0.12, 0.35)
    mez = fondo.copy()
    mez[:min(n, len(voz))] += voz[:n] * 0.9
    mez = S.fundido(mez, SR, 0.2, 1.5)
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
    for f in range(0, TOTAL, PASO):
        d, nom = None, None
        for nombre, f0, n in PLANOS:
            if f0 <= f < f0 + n:
                fl = min(f - f0, n - 1)
                d, nom = RENDER / nombre / ("f_%04d.png" % (fl - fl % PASO)), nombre
        lum.append(np.asarray(Image.open(d).convert("L").resize((80, 45))).mean() if d and d.exists() else 0)
        en.append(nom in RAYOS_EN)
    lum = np.array(lum)
    base = np.convolve(lum, np.ones(9) / 9, mode="same")
    picos = []
    for i in range(1, len(lum) - 1):
        if en[i] and lum[i] - base[i] > 8 and lum[i] >= lum[i - 1] and lum[i] >= lum[i + 1]:
            if not picos or i * PASO - picos[-1] > 40:
                picos.append(i * PASO)
    return picos


def main(desde=0, hasta=TOTAL, salida=SALIDA):
    picos = picos_relampago()
    print("truenos en:", [round(p / FPS, 1) for p in picos])
    wav = audio(picos)
    llu = CT.Lluvia(n=420)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-ss", "%.3f" % (desde / FPS), "-i", str(wav), "-c:v",
                          "libx264", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac",
                          "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(salida)], stdin=subprocess.PIPE)
    negro = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    for f in range(desde, hasta):
        t = f / FPS
        a = CT.grado(np.asarray(fotograma(f)), f)
        if TORMENTA[0] <= t < TORMENTA[1]:
            a = np.clip(a + llu.capa(f) * 0.3, 0, 1)
        img = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")
        if t >= T_TITULO - 0.5:
            img = Image.blend(img, negro, min(0.75, (t - T_TITULO + 0.5) / 1.0 * 0.75))
        if f > TOTAL - 30:
            img = Image.blend(img, negro, (f - (TOTAL - 30)) / 30)
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        etiqueta(capa, t, 0.5, 4.5, "Los Llanos,", "Venezuela")
        etiqueta(capa, t, INICIO["ramon_camino"] - 5.6, INICIO["ramon_camino"] - 1.6, "Hace unos años,", "Ramón")
        subtitulo(capa, t)
        titulo(capa, t)
        img.alpha_composite(capa)
        if f < 8:
            img = Image.blend(negro, img, f / 8)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 300 == 0:
            print("frame", f, "/", TOTAL, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", salida)


if __name__ == "__main__":
    if len(sys.argv) > 2:
        main(int(float(sys.argv[1]) * FPS), int(float(sys.argv[2]) * FPS), AQUI / "trabajo" / "prueba.mp4")
    else:
        main()
