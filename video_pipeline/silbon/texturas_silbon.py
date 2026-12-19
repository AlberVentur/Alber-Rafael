# -*- coding: utf-8 -*-
"""
texturas_silbon.py — caras 2D (mismo trazo que la niña del cementerio) para los personajes de El Silbón:
joven, padre (bigote), abuelo (barba blanca), viajero y el Silbón (ojos hundidos).

    python3 texturas_silbon.py      -> tex/cara_*.png
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw

DIR = Path(__file__).resolve().parent / "tex"
TINTA = (22, 14, 12, 255)
S = 1024


def cara(nombre, ojos="normal", boca="recta", cejas="serias", bigote=False, barba=None, tinta=TINTA, mira=0.0,
         pestanas=False):
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    w = 22
    k = 1.55
    cx, cy = S // 2 + int(mira * 70), S // 2 + 20
    my = cy + int(120 * k)
    if barba:     # barba (debajo de la boca y por las mejillas)
        d.chord([cx - 300, my - 190, cx + 300, my + 330], 0, 180, fill=barba)
        d.ellipse([cx - 150, my - 60, cx + 150, my + 120], fill=barba)
    for sx in (-1, 1):
        ex = cx + sx * int(120 * k)
        ey = cy - int(30 * k)
        if ojos == "cerrados":
            d.arc([ex - 34, ey - 20, ex + 34, ey + 30], 200, 340, fill=tinta, width=w)
        elif ojos == "grandes":
            d.ellipse([ex - 50, ey - 58, ex + 50, ey + 58], fill=(245, 240, 230, 255), outline=tinta, width=14)
            d.ellipse([ex - 24, ey - 24, ex + 24, ey + 24], fill=tinta)
        elif ojos == "huecos":   # cuencas negras con un puntito de luz
            d.ellipse([ex - 62, ey - 70, ex + 62, ey + 62], fill=(5, 4, 4, 255))
            d.ellipse([ex - 16 + sx * 6, ey - 18, ex + 16 + sx * 6, ey + 12], fill=(245, 240, 215, 255))
        else:
            d.ellipse([ex - 27, ey - 36, ex + 27, ey + 36], fill=tinta)
        if pestanas and ojos not in ("cerrados", "huecos"):
            for k in (-1, 0, 1):
                d.line([(ex + sx * 20 + k * 14, ey - 34), (ex + sx * 34 + k * 20, ey - 62)], fill=tinta, width=8)
        if cejas == "tristes":
            d.line([(ex - sx * 80, ey - 135), (ex + sx * 45, ey - 100)], fill=tinta, width=w)
        elif cejas == "serias":
            d.line([(ex - 65, ey - 115), (ex + 65, ey - 115)], fill=tinta, width=w)
        elif cejas == "enojadas":
            d.line([(ex - sx * 75, ey - 88), (ex + sx * 55, ey - 140)], fill=tinta, width=w + 4)
        elif cejas == "arriba":
            d.arc([ex - 50, ey - 125, ex + 50, ey - 55], 200, 340, fill=tinta, width=w)
    if bigote:
        d.chord([cx - 130, my - 95, cx + 130, my + 25], 180, 360, fill=bigote if isinstance(bigote, tuple) else tinta)
    if boca == "ondita":
        pts = [(cx - 85 + i * 6, my + 20 * math.sin(i / 30 * 2 * math.pi)) for i in range(31)]
        d.line(pts, fill=tinta, width=w, joint="curve")
    elif boca == "recta":
        d.line([(cx - 60, my), (cx + 60, my)], fill=tinta, width=w)
    elif boca == "enojada":
        d.arc([cx - 70, my - 5, cx + 70, my + 70], 200, 340, fill=tinta, width=w)
    elif boca == "sonrisa":
        d.arc([cx - 75, my - 60, cx + 75, my + 40], 20, 160, fill=tinta, width=w)
    elif boca == "triste":
        d.arc([cx - 60, my - 5, cx + 60, my + 60], 210, 330, fill=tinta, width=w)
    elif boca == "o":
        d.ellipse([cx - 30, my - 38, cx + 30, my + 38], fill=tinta)
    elif boca == "grito":
        d.ellipse([cx - 55, my - 40, cx + 55, my + 70], fill=tinta)
    im.save(DIR / f"cara_{nombre}.png")


def main():
    DIR.mkdir(exist_ok=True)
    blanca = (232, 230, 224, 255)
    for pre, extra in (("joven", {}), ("padre", {"bigote": True}), ("abuelo", {"barba": blanca}),
                       ("viajero", {"bigote": True}), ("madre", {"pestanas": True}),
                       ("viejo", {"bigote": blanca})):
        cara(pre + "_normal", "normal", "recta", "serias", **extra)
        cara(pre + "_parpadeo", "cerrados", "recta", "serias", **extra)
        cara(pre + "_enojado", "normal", "enojada", "enojadas", **extra)
        cara(pre + "_miedo", "grandes", "o", "arriba", **extra)
        cara(pre + "_grito", "grandes", "grito", "enojadas", **extra)
        cara(pre + "_triste", "normal", "triste", "tristes", **extra)
        cara(pre + "_feliz", "normal", "sonrisa", "arriba", **extra)
    cara("silbon_normal", "huecos", "nada", "nada")
    cara("silbon_parpadeo", "huecos", "nada", "nada")


if __name__ == "__main__":
    main()
