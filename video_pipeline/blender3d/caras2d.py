#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
caras2d.py — dibuja (con Pillow) las caras planas tipo caricatura que llevan los
muñecos 3D en la cabeza-disco: ojos grandes con contorno negro grueso, lentes
redondos, bigote, cejas, boca, lágrimas.  Genera PNG con transparencia en
blender3d/caras/<personaje>_<expresion>[_cerrados].png

Uso:  python3 caras2d.py      (lo llama generar_leyenda.py automáticamente)
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

S = 1024                       # tamaño de la textura
C = S // 2
NEGRO = (18, 12, 10, 255)
DIR = Path(__file__).resolve().parent / "caras"

PERSONAJES = {
    # piel, pelo, lentes, bigote, estilo de pelo
    "aldeano": dict(piel=(150, 92, 58), pelo=(28, 20, 16), lentes=True, bigote=True, peinado="corto"),
    "aldeano2": dict(piel=(170, 112, 72), pelo=(40, 28, 20), lentes=False, bigote=True, peinado="corto"),
    "aldeana": dict(piel=(160, 100, 66), pelo=(30, 20, 15), lentes=False, bigote=False, peinado="raya"),
    "lupita": dict(piel=(196, 140, 98), pelo=(30, 20, 15), lentes=False, bigote=False, peinado="raya"),
    "abuela": dict(piel=(140, 88, 58), pelo=(200, 200, 205), lentes=True, bigote=False, peinado="raya"),
    "forastero": dict(piel=(222, 218, 212), pelo=(20, 18, 22), lentes=True, bigote=False, peinado="corto",
                      lente_color=(30, 10, 12, 255)),
    "feriante": dict(piel=(232, 214, 200), pelo=(16, 12, 14), lentes=False, bigote=True,
                     peinado="corto", ojos_rojos=True),
    "paco": dict(piel=(214, 160, 118), pelo=(96, 52, 24), lentes=True, bigote=False, peinado="corto"),
    "viejo": dict(piel=(150, 98, 68), pelo=(228, 228, 232), lentes=False, bigote=True, peinado="corto",
                  bigote_color=(236, 236, 240, 255)),
    "beto": dict(piel=(186, 124, 84), pelo=(26, 18, 14), lentes=False, bigote=False, peinado="corto"),
}
EXPRESIONES = ["normal", "feliz", "miedo", "triste", "diabolico", "habla", "susto",
               "diablo_habla", "vacio", "enojo"]


def _ojo(d, cx, cy, r, expr, cerrado, lentes, lente_color, rojo, piel=(150, 92, 58, 255)):
    if expr == "diablo_habla":
        expr = "diabolico"
    if cerrado:
        d.arc([cx - r, cy - r * 0.6, cx + r, cy + r * 0.9], 200, 340, fill=NEGRO, width=22)
        if lentes:
            d.ellipse([cx - r * 1.32, cy - r * 1.32, cx + r * 1.32, cy + r * 1.32], outline=lente_color,
                      width=34)
        return
    ry = r * (1.15 if expr in ("miedo", "susto", "diabolico") else 1.0)
    d.ellipse([cx - r, cy - ry, cx + r, cy + ry], fill=(250, 248, 242, 255), outline=NEGRO, width=20)
    if expr == "vacio":   # hipnotizado: ojo en blanco, sin pupila, ojeras
        d.arc([cx - r * 1.05, cy - ry * 1.05, cx + r * 1.05, cy + ry * 1.25], 20, 160,
              fill=(90, 60, 80, 255), width=14)
        if lentes:
            d.ellipse([cx - r * 1.32, cy - r * 1.32, cx + r * 1.32, cy + r * 1.32], outline=lente_color,
                      width=34)
        return
    # pupila
    pr = {"miedo": 0.22, "susto": 0.22, "diabolico": 0.3}.get(expr, 0.42) * r
    py = cy + (r * 0.12 if expr == "triste" else 0)
    col = (230, 20, 20, 255) if rojo else NEGRO
    d.ellipse([cx - pr, py - pr, cx + pr, py + pr], fill=col)
    if rojo:
        d.ellipse([cx - pr * 0.45, py - pr * 0.45, cx + pr * 0.45, py + pr * 0.45], fill=(255, 200, 150, 255))
    else:
        d.ellipse([cx + pr * 0.15, py - pr * 0.75, cx + pr * 0.65, py - pr * 0.25],
                  fill=(255, 255, 255, 255))
    if expr == "triste":   # párpado caído
        sx = 1 if cx > C else -1
        alto_int, alto_ext = cy - ry * 0.25, cy - ry * 0.6
        a, b = (alto_ext, alto_int) if sx < 0 else (alto_int, alto_ext)
        d.polygon([(cx - r - 12, a), (cx + r + 12, b), (cx + r + 12, cy - ry - 14),
                   (cx - r - 12, cy - ry - 14)], fill=piel)
        d.line([(cx - r, a), (cx + r, b)], fill=NEGRO, width=16)
    if lentes:
        d.ellipse([cx - r * 1.32, cy - r * 1.32, cx + r * 1.32, cy + r * 1.32], outline=lente_color,
                  width=34)


def cara(nombre, expr="normal", cerrado=False):
    cfg = PERSONAJES[nombre]
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    piel = (*cfg["piel"], 255)
    # disco de piel con contorno negro
    d.ellipse([12, 12, S - 12, S - 12], fill=piel, outline=NEGRO, width=24)
    # pelo (franja superior)
    pelo = (*cfg["pelo"], 255)
    mask = Image.new("L", (S, S), 0)
    dm = ImageDraw.Draw(mask)
    dm.ellipse([24, 24, S - 24, S - 24], fill=255)
    capa = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dc = ImageDraw.Draw(capa)
    if cfg["peinado"] == "corto":
        pts = [(0, 0), (S, 0), (S, 300)] + [(S - i * S / 10, 300 + (25 if i % 2 else -10))
                                            for i in range(11)] + [(0, 300)]
        dc.polygon(pts, fill=pelo)
    else:  # raya en medio, cae a los lados
        dc.polygon([(0, 0), (S, 0), (S, 560), (S - 90, 560), (S - 170, 330), (C + 20, 230), (C, 250),
                    (C - 20, 230), (170, 330), (90, 560), (0, 560)], fill=pelo)
    for i in range(6):  # mechones (brillo)
        x = 220 + i * 110
        dc.line([(x, 120), (x + 30, 230)], fill=tuple(min(255, c + 45) for c in cfg["pelo"]) + (255,),
                width=10)
    img.paste(capa, (0, 0), Image.composite(capa, Image.new("RGBA", (S, S)), mask))
    d = ImageDraw.Draw(img)
    d.ellipse([12, 12, S - 12, S - 12], outline=NEGRO, width=24)
    # rubor
    if expr in ("feliz", "normal", "habla") and nombre != "forastero":
        rub = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        dr = ImageDraw.Draw(rub)
        for sx in (-1, 1):
            dr.ellipse([C + sx * 300 - 55, 650 - 28, C + sx * 300 + 55, 650 + 28],
                       fill=(230, 95, 85, 90))
        img.alpha_composite(rub.filter(ImageFilter.GaussianBlur(10)))
        d = ImageDraw.Draw(img)
    # ojos
    r = 105 if expr not in ("miedo", "susto") else 115
    rojo = nombre == "forastero" or (cfg.get("ojos_rojos") and expr in ("diabolico", "diablo_habla"))
    for sx in (-1, 1):
        _ojo(d, C + sx * 165, 490, r, expr, cerrado, cfg["lentes"],
             cfg.get("lente_color", NEGRO), rojo, piel)
    if cfg["lentes"]:
        d.line([(C - 30, 470), (C + 30, 470)], fill=cfg.get("lente_color", NEGRO), width=26)
    # cejas
    for sx in (-1, 1):
        if expr in ("miedo", "susto", "triste"):
            p = [(C + sx * 90, 330), (C + sx * 250, 360)]
        elif expr in ("diabolico", "diablo_habla", "enojo"):
            p = [(C + sx * 70, 375), (C + sx * 260, 320)]
        else:
            p = [(C + sx * 90, 345), (C + sx * 250, 335)]
        d.line(p, fill=NEGRO, width=30)
    # nariz
    d.ellipse([C - 34, 600, C + 34, 655], fill=tuple(max(0, c - 25) for c in cfg["piel"]) + (255,),
              outline=NEGRO, width=10)
    # bigote
    if cfg["bigote"]:
        d.chord([C - 190, 620, C + 190, 780], 180, 360, fill=cfg.get("bigote_color", NEGRO),
                 outline=NEGRO, width=10)
    # boca
    if expr == "diabolico":
        d.chord([C - 260, 610, C + 260, 900], 0, 180, fill=(70, 5, 10, 255), outline=NEGRO, width=14)
        for i in range(-7, 8):
            x = C + i * 32
            d.polygon([(x - 15, 760), (x + 15, 760), (x, 810)], fill=(245, 240, 225, 255))
            d.polygon([(x - 15, 890 - abs(i) * 4), (x + 15, 890 - abs(i) * 4), (x, 845)],
                      fill=(245, 240, 225, 255))
        d.line([(C - 255, 760), (C + 255, 760)], fill=NEGRO, width=8)
    elif expr == "diablo_habla":   # boca enorme abierta con dientes
        d.ellipse([C - 230, 700, C + 230, 940], fill=(60, 4, 8, 255), outline=NEGRO, width=14)
        for i in range(-6, 7):
            x = C + i * 32
            yt = 712 + abs(i) ** 2 * 1.6
            d.polygon([(x - 15, yt), (x + 15, yt), (x, yt + 46)], fill=(245, 240, 225, 255))
            yb = 928 - abs(i) ** 2 * 1.6
            d.polygon([(x - 15, yb), (x + 15, yb), (x, yb - 40)], fill=(245, 240, 225, 255))
    elif expr == "enojo":
        d.chord([C - 90, 800, C + 90, 900], 180, 360, fill=(90, 15, 20, 255), outline=NEGRO, width=12)
        d.line([(C - 80, 850), (C + 80, 850)], fill=(240, 236, 226, 255), width=14)
    elif expr == "miedo":
        d.ellipse([C - 50, 790, C + 50, 900], fill=(90, 15, 20, 255), outline=NEGRO, width=12)
    elif expr == "triste":
        d.arc([C - 80, 815, C + 80, 920], 200, 340, fill=NEGRO, width=16)
    elif expr == "habla":
        d.ellipse([C - 70, 790, C + 70, 885], fill=(90, 15, 20, 255), outline=NEGRO, width=12)
        d.chord([C - 45, 845, C + 45, 885], 180, 360, fill=(200, 80, 90, 255))
    elif expr == "susto":
        d.arc([C - 60, 835, C + 60, 885], 200, 340, fill=NEGRO, width=14)
    elif expr == "feliz":
        d.chord([C - 100, 760, C + 100, 880], 0, 180, fill=(90, 15, 20, 255), outline=NEGRO, width=12)
    else:
        d.line([(C - 55, 830), (C + 55, 830)], fill=NEGRO, width=14)
    # lágrimas / sudor
    if expr in ("miedo", "susto", "triste"):
        for sx in (-1, 1):
            x, y = C + sx * 300, 560
            d.ellipse([x - 26, y, x + 26, y + 70], fill=(120, 190, 255, 255), outline=NEGRO, width=8)
    img = img.filter(ImageFilter.SMOOTH)
    return img


def generar(force=False):
    DIR.mkdir(exist_ok=True)
    for n in PERSONAJES:
        for e in EXPRESIONES:
            for cerr in (False, True):
                f = DIR / f"{n}_{e}{'_cerrados' if cerr else ''}.png"
                if force or not f.exists():
                    cara(n, e, cerr).save(f)
    return DIR


if __name__ == "__main__":
    generar(force=True)
    print("caras en", DIR)
