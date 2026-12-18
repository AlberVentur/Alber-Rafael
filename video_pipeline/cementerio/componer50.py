# -*- coding: utf-8 -*-
"""
componer50.py — arma el corto vertical de ~50 s (gancho de 10 s + la historia de la cruz robada).
Reutiliza el estilo de componer.py: fundidos, color, grano, subtítulos palabra por palabra con
recuadro azul, etiqueta de lugar y sonido.

    python3 componer50.py      -> ../cementerio_moca_50s.mp4
"""
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
sys.path.insert(0, str(AQUI))
import componer as C  # noqa: E402
import linea50 as L  # noqa: E402
import sonido as S  # noqa: E402

W, H, FPS, SR = C.W, C.H, L.FPS, C.SR
TOTAL = round(L.TOTAL_S * FPS)
SALIDA = AQUI.parent / "cementerio_moca_50s.mp4"
PLANOS = L.planos()
PAL = L.palabras()

NEGRITA = {"cementerio", "Moca,", "nadie", "seis.", "niña", "todavía", "camina", "tumbas…", "buscando", "cruz.",
           "mamá", "tierra…", "nombre,", "tarde,", "cruz", "hierro", "olvidada.", "todos", "lados…", "arrancó,",
           "llevó.", "clavó", "mamá.", "regalo.", "noche,", "puerta", "Tres", "golpes…", "ronca", "«Devuélveme…",
           "cruz»", "amanecer,", "tumba…", "tampoco", "cama.", "Moca", "tumba", "nada.", "flor.", "menos…"}
RECUADRO = {"cementerio", "seis.", "niña", "cruz.", "olvidada.", "arrancó,", "regalo.", "golpes…",
            "«Devuélveme…", "cama.", "nada.", "menos…"}
ROJO = {"«Devuélveme…", "mi", "cruz»"}


def frases():
    """Agrupa las palabras en frases cortas (corta en puntuación o a 5 palabras)."""
    res, act = [], []
    for i, p in enumerate(PAL):
        act.append(i)
        pronto = any(q["text"][-1] in ".…:»," for q in PAL[i + 1:i + 3])
        fin = (p["text"][-1] in ".…:»" or (len(act) >= 6 and not pronto) or len(act) >= 9
               or (p["text"][-1] == "," and len(act) >= 3))
        sig = PAL[i + 1] if i + 1 < len(PAL) else None
        if fin or sig is None or sig["start"] - p["end"] > 0.6:
            res.append(act)
            act = []
    return res


FRASES = frases()


def fotograma(f):
    capas = []
    for nombre, f0, n in PLANOS:
        if f0 <= f < f0 + n:
            fl = f - f0
            ruta = C.RENDER / nombre / ("f_%04d.png" % min(fl, n - 1))
            if not ruta.exists():   # el gancho se renderizó con 1 frame menos en 'cruz'
                ruta = sorted((C.RENDER / nombre).glob("f_*.png"))[-1]
            img = Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)
            img = C.zoom_digital(img, 1.0 + 0.05 * fl / n)
            a = min(1.0, (fl + 1) / L.FUNDIDO) if f0 > 0 else 1.0
            capas.append((img, a))
    base = capas[0][0]
    for img, a in capas[1:]:
        base = Image.blend(base, img, a)
    return base


def subtitulo(capa, t):
    actual = None
    for fr in FRASES:
        p0, p1 = PAL[fr[0]], PAL[fr[-1]]
        if p0["start"] - 0.05 <= t < p1["end"] + 0.35:
            actual = fr
    if actual is None:
        return
    d0 = ImageDraw.Draw(capa)
    pal = [PAL[i] for i in actual]
    tam = 50
    while True:
        fb, fm = ImageFont.truetype(C.F_BOLD, tam), ImageFont.truetype(C.F_MED, tam)
        anchos = [C._tam(d0, p["text"], fb if p["text"] in NEGRITA else fm)[0] for p in pal]
        if sum(anchos) + 16 * (len(pal) - 1) < W * 0.9 or tam <= 34:
            break
        tam -= 2
    esp = 16
    anchos = [C._tam(d0, p["text"], fb if p["text"] in NEGRITA else fm)[0] for p in pal]
    total = sum(anchos) + esp * (len(pal) - 1)
    x = (W - total) / 2
    y = int(H * 0.2)
    sombra = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    ds = ImageDraw.Draw(sombra)
    txt = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt)
    for p, w in zip(pal, anchos):
        ini = p["start"]
        if t < ini - 0.03:
            break
        clave = p["text"] in NEGRITA
        f = fb if clave else fm
        a = min(1.0, (t - ini + 0.03) / 0.1)
        if p["text"] in ROJO:
            col = (255, 70, 60, int(255 * a))
        else:
            col = (255, 255, 255, int(255 * a)) if clave else (215, 218, 222, int(225 * a))
        if p["text"] in RECUADRO and t >= ini:
            pad = 10
            r = [x - pad, y - 8, x + w + pad, y + int(tam * 1.28)]
            d.rectangle(r, outline=C.AZUL, width=4)
            for cx, cy in ((r[0], r[1]), (r[2], r[1]), (r[0], r[3]), (r[2], r[3])):
                d.rectangle([cx - 6, cy - 6, cx + 6, cy + 6], fill=(255, 255, 255, 255), outline=C.AZUL, width=3)
        ds.text((x + 2, y + 4), p["text"], font=f, fill=(0, 0, 0, int(170 * a)))
        d.text((x, y), p["text"], font=f, fill=col)
        x += w + esp
    capa.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(5)))
    capa.alpha_composite(txt)


def leer(ruta, desde=0.0, hasta=None, tempo=1.0):
    tmp = AQUI / "trabajo" / "tmp_voz.wav"
    filtro = f"atrim={desde}" + (f":{hasta}" if hasta else "") + ",asetpts=PTS-STARTPTS"
    if tempo != 1.0:
        filtro += f",atempo={tempo}"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(AQUI / ruta), "-af", filtro, "-ac", "1", "-ar",
                    str(SR), str(tmp)], check=True)
    with wave.open(str(tmp)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768


def golpe(sr):
    t = np.arange(int(0.35 * sr)) / sr
    x = np.sin(2 * np.pi * 90 * t) * np.exp(-t * 28) + 0.5 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 40)
    ruido = np.random.default_rng(3).normal(0, 1, len(t)) * np.exp(-t * 60) * 0.4
    return ((x + ruido) * 0.9).astype(np.float32)


def audio():
    dur = TOTAL / FPS
    mez = np.zeros(int(dur * SR) + SR, np.float32)

    def poner(x, t, g=1.0):
        a = int(t * SR)
        mez[a:a + len(x)] += x[: len(mez) - a] * g

    for ruta, t0, desde, hasta, tempo in L.VOCES:
        g = 1.15 if "devuelveme" in ruta else 1.0
        x = leer(ruta, desde, hasta, tempo)
        poner(x, t0, g)
        if "devuelveme" in ruta:      # eco grave para la voz ronca
            poner(x, t0 + 0.12, 0.35)
            poner(x, t0 + 0.25, 0.18)
    mez = mez[: int(dur * SR)]
    t = np.arange(len(mez)) / SR
    viento = S.viento(dur, SR) * 0.15
    dron = S.dron(dur, SR, 44)[: len(mez)] * 0.12
    # dentro de la casa (planos casa/puerta) el viento baja y el dron sube
    casa = ((t > 27.4) & (t < 38.2)).astype(np.float32)
    k = np.convolve(casa, np.ones(SR // 2) / (SR // 2), mode="same")
    mez += viento * (1 - 0.6 * k) + dron * (1 + 1.2 * k)
    chirr = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.3) * (np.sin(2 * np.pi * 0.9 * t) > -0.2)
    noche = ((t > 4.8) & (t < 10.4)) | ((t > 23.0) & (t < 30.8))
    mez += (chirr * noche * 0.02).astype(np.float32)
    for tg in L.GOLPES:
        poner_x = golpe(SR)
        a = int(tg * SR)
        mez[a:a + len(poner_x)] += poner_x[: len(mez) - a] * 0.8
    for _nom, f0, _n in PLANOS[1:]:
        w = S.whoosh(SR) * 0.2
        i = int(f0 / FPS * SR)
        mez[i:i + len(w)] += w[: len(mez[i:i + len(w)])]
    imp = S.impacto(SR) * 0.4               # golpe grave al «Devuélveme»
    a = int((L.T_D + 0.2) * SR)
    mez[a:a + len(imp)] += imp[: len(mez) - a]
    mez = S.fundido(mez, SR, 0.1, 0.8)
    mez = mez / max(1e-6, np.abs(mez).max()) * 0.92
    ruta = AQUI / "trabajo" / "mezcla50.wav"
    with wave.open(str(ruta), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mez * 32767).astype(np.int16).tobytes())
    return ruta


def main():
    wav = audio()
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-preset", "medium",
                          "-b:v", "9000k", "-maxrate", "12000k", "-bufsize", "24000k", "-pix_fmt", "yuv420p",
                          "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(SALIDA)],
                         stdin=subprocess.PIPE)
    for f in range(TOTAL):
        t = f / FPS
        img = C.grado(fotograma(f), f).convert("RGBA")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        C.etiqueta_lugar(capa, t)
        subtitulo(capa, t)
        img.alpha_composite(capa)
        if f < 6:
            img = Image.blend(Image.new("RGBA", (W, H), (0, 0, 0, 255)), img, f / 6)
        if f > TOTAL - 20:                    # fundido a negro al final
            img = Image.blend(img, Image.new("RGBA", (W, H), (0, 0, 0, 255)), (f - (TOTAL - 20)) / 20)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 150 == 0:
            print("frame", f, "/", TOTAL, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", SALIDA)


if __name__ == "__main__":
    main()
