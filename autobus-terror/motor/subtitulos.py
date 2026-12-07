"""Subtítulos por frases cortas (como en los vídeos de historias), grandes y abajo.

Se trocea cada bloque en grupos de hasta MAX_PALABRAS, cortando en la puntuación,
y cada trozo aparece exactamente cuando la voz dice su primera palabra.
"""
import os
import re

from PIL import ImageDraw, ImageFont

MAX_PALABRAS = 6
FUENTES = ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
           "/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf",
           "C:/Windows/Fonts/arialbd.ttf"]
_f = {}


def fuente(size):
    if size not in _f:
        ruta = next((f for f in FUENTES if os.path.exists(f)), None)
        _f[size] = ImageFont.truetype(ruta, size) if ruta else ImageFont.load_default(size)
    return _f[size]


def _n(s):
    return re.sub(r"[^\wáéíóúñü]", "", s.lower())


def trozos(bloques):
    out = []
    for b in bloques:
        pal = b["palabras"]
        if not pal:
            continue
        tokens = b["texto"].split()
        # empareja cada palabra de la voz con su token del texto original (con su puntuación)
        j, pares = 0, []
        for p in pal:
            while j < len(tokens) and not _n(tokens[j]):
                j += 1
            tok = tokens[j] if j < len(tokens) and _n(tokens[j]) == _n(p["texto"]) else p["texto"]
            if j < len(tokens) and _n(tokens[j]) == _n(p["texto"]):
                j += 1
            pares.append((p, tok))
        grupo = []
        for k, (p, tok) in enumerate(pares):
            grupo.append((p, tok))
            corta = re.search(r"[.?!…]$", tok) or (re.search(r"[,:;]$", tok) and len(grupo) >= 3)
            if corta or len(grupo) >= MAX_PALABRAS or k == len(pares) - 1:
                trozo = [grupo[0][0]["inicio"], grupo[-1][0]["fin"], " ".join(t for _, t in grupo), b.get("color"), b.get("cursiva", False)]
                # un trozo de 1-2 palabras se une al anterior del mismo bloque (evita "mijo." solo en pantalla)
                if len(grupo) <= 2 and out and out[-1][5] == id(b) and len(out[-1][2].split()) + len(grupo) <= MAX_PALABRAS + 1:
                    out[-1][1], out[-1][2] = trozo[1], out[-1][2] + " " + trozo[2]
                else:
                    out.append(trozo + [id(b)])
                grupo = []
    for k in range(len(out) - 1):
        out[k][1] = min(out[k + 1][0], out[k][1] + .5)
    if out:
        out[-1][1] += .8
    return [o[:5] for o in out]


def dibujar(img, lista, t, y_rel=.80, size=66):
    for ini, fin, txt, col, *_ in lista:
        if ini <= t < fin:
            d = ImageDraw.Draw(img)
            f = fuente(size)
            # parte en dos líneas si no cabe
            lineas, actual = [], ""
            for w in txt.split():
                prueba = (actual + " " + w).strip()
                if d.textlength(prueba, font=f) > img.width * .86 and actual:
                    lineas.append(actual); actual = w
                else:
                    actual = prueba
            lineas.append(actual)
            alto = size * 1.18
            y0 = img.height * y_rel - alto * (len(lineas) - 1) / 2
            a = min(1.0, (t - ini) / .08)
            for i, ln in enumerate(lineas):
                c = tuple(int(v * a + 0 * (1 - a)) for v in (col or (255, 255, 255)))
                d.text((img.width / 2, y0 + i * alto), ln, font=f, fill=c, anchor="mm",
                       stroke_width=7, stroke_fill=(0, 0, 0))
            return
