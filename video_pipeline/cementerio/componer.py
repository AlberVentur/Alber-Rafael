# -*- coding: utf-8 -*-
"""
componer.py — arma el corto vertical de 10 s del cementerio:
fundidos entre planos, color, grano, subtítulos palabra por palabra (con recuadro azul en la
palabra clave), etiqueta de lugar y sonido (narración + viento + dron + grillos).

    python3 componer.py            -> cementerio_moca_10s.mp4
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
import sonido as S  # noqa: E402

FPS = 30
W, H = 1080, 1920
TOTAL = 315
RENDER = AQUI / "trabajo" / "render"
VOZ = AQUI / "narracion.mp3"
DESFASE = 0.25                     # la voz empieza a los 0.25 s
SALIDA = AQUI.parent / "cementerio_moca_10s.mp4"
SR = 44100

# plano, frame de inicio en la línea de tiempo, frames
PLANOS = [("reja", 0, 88), ("cruces", 80, 84), ("camina", 156, 104), ("cruz", 252, 66)]
FUNDIDO = 8

# palabras con tiempos de la narración (ElevenLabs)
PALABRAS = json.loads((AQUI / "palabras.json").read_text(encoding="utf-8"))
FRASES = [  # (índices de palabra, claves en negrita, palabra con recuadro)
    (range(0, 7), {"cementerio", "Moca,"}, "cementerio"),
    (range(7, 13), {"nadie", "seis."}, "seis."),
    (range(13, 18), {"niña", "todavía"}, "niña"),
    (range(18, 22), {"camina", "tumbas…"}, None),
    (range(22, 25), {"buscando", "cruz."}, "cruz."),
]

F_BOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
F_MED = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
AZUL = (70, 110, 235, 255)


def cuadro_plano(nombre, f_local):
    ruta = RENDER / nombre / ("f_%04d.png" % f_local)
    return Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)


def zoom_digital(img, k):
    """Zoom extra lento encima del movimiento de cámara (estilo referencia)."""
    if k <= 1.0001:
        return img
    w, h = int(W / k), int(H / k)
    x, y = (W - w) // 2, (H - h) // 2
    return img.crop((x, y, x + w, y + h)).resize((W, H), Image.BICUBIC)


def fotograma(f):
    capas = []
    for nombre, f0, n in PLANOS:
        if f0 <= f < f0 + n:
            fl = f - f0
            img = cuadro_plano(nombre, min(fl, n - 1))
            img = zoom_digital(img, 1.0 + 0.05 * fl / n)
            a = min(1.0, (fl + 1) / FUNDIDO) if f0 > 0 else 1.0
            capas.append((img, a))
    base = capas[0][0]
    for img, a in capas[1:]:
        base = Image.blend(base, img, a)
    return base


_VIN = None


def grado(img, f):
    global _VIN
    a = np.asarray(img).astype(np.float32) / 255.0
    lum = a.mean(axis=2, keepdims=True)
    a = lum + (a - lum) * 0.82                      # algo desaturado
    a = (a - 0.5) * 1.08 + 0.5                      # contraste
    a[..., 2] *= 1.03
    a[..., 0] *= 0.99
    if _VIN is None:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
        _VIN = (1 - 0.38 * np.clip(r - 0.45, 0, 1) ** 1.5)[..., None].astype(np.float32)
    a *= _VIN
    rng = np.random.default_rng(f)
    a += rng.normal(0, 0.018, (H, W, 1)).astype(np.float32)
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


def _tam(d, s, f):
    b = d.textbbox((0, 0), s, font=f)
    return b[2] - b[0], b


def subtitulo(capa, t):
    """Frase actual: las palabras aparecen al decirse; las clave en blanco grueso y una con recuadro."""
    d = ImageDraw.Draw(capa)
    fb, fm = ImageFont.truetype(F_BOLD, 50), ImageFont.truetype(F_MED, 50)
    actual = None
    for idx, claves, caja in FRASES:
        p0, p1 = PALABRAS[idx[0]], PALABRAS[idx[-1]]
        if p0["start"] + DESFASE - 0.05 <= t < p1["end"] + DESFASE + 0.35:
            actual = (idx, claves, caja)
    if actual is None:
        return
    idx, claves, caja = actual
    pal = [PALABRAS[i] for i in idx]
    esp = 16
    anchos = []
    for p in pal:
        f = fb if p["text"] in claves else fm
        anchos.append(_tam(d, p["text"], f)[0])
    total = sum(anchos) + esp * (len(pal) - 1)
    x = (W - total) / 2
    y = int(H * 0.2)
    sombra = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    ds = ImageDraw.Draw(sombra)
    txt = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt)
    for p, w in zip(pal, anchos):
        ini = p["start"] + DESFASE
        if t < ini - 0.03:
            break
        clave = p["text"] in claves
        f = fb if clave else fm
        a = min(1.0, (t - ini + 0.03) / 0.1)
        col = (255, 255, 255, int(255 * a)) if clave else (215, 218, 222, int(225 * a))
        if p["text"] == caja and t >= ini:
            pad = 10
            r = [x - pad, y - 8, x + w + pad, y + 64]
            d.rectangle(r, outline=AZUL, width=4)
            for cx, cy in ((r[0], r[1]), (r[2], r[1]), (r[0], r[3]), (r[2], r[3])):
                d.rectangle([cx - 6, cy - 6, cx + 6, cy + 6], fill=(255, 255, 255, 255), outline=AZUL, width=3)
        ds.text((x + 2, y + 4), p["text"], font=f, fill=(0, 0, 0, int(170 * a)))
        d.text((x, y), p["text"], font=f, fill=col)
        x += w + esp
    capa.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(5)))
    capa.alpha_composite(txt)


def etiqueta_lugar(capa, t):
    """'Moca, / Espaillat' sobre una cajita oscura, abajo al centro (primer plano)."""
    if not (0.25 <= t < 2.9):
        return
    a = min(1.0, (t - 0.25) / 0.3, (2.9 - t) / 0.3)
    d = ImageDraw.Draw(capa)
    f1, f2 = ImageFont.truetype(F_MED, 26), ImageFont.truetype(F_BOLD, 58)
    w2, _ = _tam(d, "Espaillat", f2)
    cx, cy = W / 2, H * 0.71
    box = [cx - w2 / 2 - 26, cy - 52, cx + w2 / 2 + 26, cy + 62]
    d.rounded_rectangle(box, 14, fill=(20, 22, 26, int(205 * a)))
    w1, _ = _tam(d, "Moca,", f1)
    d.text((cx - w1 / 2, cy - 44), "Moca,", font=f1, fill=(220, 220, 220, int(255 * a)))
    d.text((cx - w2 / 2, cy - 14), "Espaillat", font=f2, fill=(255, 255, 255, int(255 * a)))


def audio():
    import wave
    dur = TOTAL / FPS
    tmp = AQUI / "trabajo" / "voz.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(VOZ), "-ac", "1", "-ar", str(SR), str(tmp)],
                   check=True)
    with wave.open(str(tmp)) as w:
        voz = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    mez = np.zeros(int(dur * SR), np.float32)
    a = int(DESFASE * SR)
    mez[a:a + len(voz)] += voz[: len(mez) - a] * 1.0
    mez += S.viento(dur, SR) * 0.16
    mez += S.dron(dur, SR, 44)[: len(mez)] * 0.12
    # grillos al anochecer (desde el plano 3)
    t = np.arange(len(mez)) / SR
    chirr = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.3) * (np.sin(2 * np.pi * 0.9 * t) > -0.2)
    mez += (chirr * np.clip((t - 4.8) / 1.0, 0, 1) * 0.02).astype(np.float32)
    for f0 in (80, 156, 252):
        w = S.whoosh(SR) * 0.25
        i = int(f0 / FPS * SR) - len(w) // 2
        mez[max(0, i):i + len(w)] += w[: len(mez[max(0, i):i + len(w)])]
    mez = S.fundido(mez, SR, 0.1, 0.4)
    mez = mez / max(1e-6, np.abs(mez).max()) * 0.92
    ruta = AQUI / "trabajo" / "mezcla.wav"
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
                          "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                          "-movflags", "+faststart", str(SALIDA)], stdin=subprocess.PIPE)
    for f in range(TOTAL):
        t = f / FPS
        img = grado(fotograma(f), f).convert("RGBA")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        etiqueta_lugar(capa, t)
        subtitulo(capa, t)
        img.alpha_composite(capa)
        if f < 6:                                   # entrada desde negro
            img = Image.blend(Image.new("RGBA", (W, H), (0, 0, 0, 255)), img, f / 6)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 60 == 0:
            print("frame", f, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", SALIDA)


if __name__ == "__main__":
    main()
