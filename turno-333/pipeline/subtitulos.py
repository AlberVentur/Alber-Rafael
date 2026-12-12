"""Subtítulos palabra a palabra, grandes y centrados (estilo vídeo corto)."""
import os
import re

from PIL import ImageDraw, ImageFont

FUENTES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]
_cache = {}


def fuente(size):
    if size not in _cache:
        for f in FUENTES:
            if os.path.exists(f):
                _cache[size] = ImageFont.truetype(f, size)
                break
        else:
            _cache[size] = ImageFont.load_default(size)
    return _cache[size]


def _norm(s):
    return re.sub(r"[^\wáéíóúñü:]", "", s.lower())


def fichas(escenas, reemplazos=()):
    """Lista de (inicio, fin, texto) a mostrar, una ficha por palabra.
    Los reemplazos juntan varias palabras en una ficha ('tres treinta y tres' -> '3:33')."""
    palabras = [p for e in escenas for p in e["palabras"]]
    out, i = [], 0
    while i < len(palabras):
        hecho = False
        for frase, txt in reemplazos:
            n = len(frase.split())
            trozo = palabras[i:i + n]
            if len(trozo) == n and [_norm(p["texto"]) for p in trozo] == [_norm(w) for w in frase.split()]:
                out.append([trozo[0]["inicio"], trozo[-1]["fin"], txt, trozo[0].get("color")]); i += n; hecho = True; break
        if not hecho:
            p = palabras[i]
            out.append([p["inicio"], p["fin"], p["texto"].strip("«»\"“”¿?¡!"), p.get("color")]); i += 1
    for k in range(len(out) - 1):  # cada palabra se queda hasta que empieza la siguiente (máx. 0,6 s extra)
        out[k][1] = min(out[k + 1][0], out[k][1] + 0.6)
    if out:
        out[-1][1] += 0.8
    return out


def dibujar(img, fichas_, t, y_rel=0.70, size=112):
    """Dibuja sobre img (PIL RGB) la palabra activa en el instante t."""
    for ini, fin, txt, col in fichas_:
        if ini <= t < fin:
            k = min(1.0, (t - ini) / 0.12)
            escala = 0.8 + 0.25 * k - 0.05 * max(0.0, k - 0.8) / 0.2  # pequeño "pop"
            f = fuente(int(size * escala))
            d = ImageDraw.Draw(img)
            x, y = img.width / 2, img.height * y_rel
            d.text((x + 6, y + 8), txt, font=f, fill=(0, 0, 0), anchor="mm")  # sombra
            d.text((x, y), txt, font=f, fill=tuple(col or (255, 255, 255)), anchor="mm",
                   stroke_width=max(3, int(size * .07)), stroke_fill=(10, 10, 10))
            return
