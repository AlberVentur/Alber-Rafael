# -*- coding: utf-8 -*-
"""Texturas 2D del corto del cementerio: caras de la niña, hojas de palma y árboles de fondo."""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

DIR = Path(__file__).resolve().parent / "tex"
TINTA = (22, 14, 12, 255)


def cara(nombre, ojos="normal", boca="ondita", cejas="tristes", mira=0.0):
    """Cara dibujada sobre fondo transparente (se pega delante de la cabeza esférica)."""
    S = 1024
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    w = 22
    k = 1.55
    cx, cy = S // 2 + int(mira * 70), S // 2 + 20
    for sx in (-1, 1):
        ex = cx + sx * int(120 * k)
        ey = cy - int(30 * k)
        if ojos == "cerrados":
            d.arc([ex - 34, ey - 20, ex + 34, ey + 30], 200, 340, fill=TINTA, width=w)
        elif ojos == "grandes":
            d.ellipse([ex - 50, ey - 58, ex + 50, ey + 58], fill=(245, 240, 230, 255), outline=TINTA, width=14)
            d.ellipse([ex - 24, ey - 24, ex + 24, ey + 24], fill=TINTA)
        else:
            d.ellipse([ex - 27, ey - 36, ex + 27, ey + 36], fill=TINTA)
        # cejas
        if cejas == "tristes":
            d.line([(ex - sx * 80, ey - 135), (ex + sx * 45, ey - 100)], fill=TINTA, width=w)
        elif cejas == "serias":
            d.line([(ex - 65, ey - 115), (ex + 65, ey - 115)], fill=TINTA, width=w)
        elif cejas == "arriba":
            d.arc([ex - 50, ey - 125, ex + 50, ey - 55], 200, 340, fill=TINTA, width=w)
    my = cy + int(120 * k)
    if boca == "ondita":
        pts = [(cx - 85 + i * 6, my + 20 * math.sin(i / 30 * 2 * math.pi)) for i in range(31)]
        d.line(pts, fill=TINTA, width=w, joint="curve")
    elif boca == "recta":
        d.line([(cx - 60, my), (cx + 60, my)], fill=TINTA, width=w)
    elif boca == "o":
        d.ellipse([cx - 30, my - 38, cx + 30, my + 38], fill=TINTA)
    elif boca == "abierta":
        d.ellipse([cx - 34, my - 22, cx + 34, my + 30], fill=TINTA)
    im.save(DIR / f"cara_{nombre}.png")


def fronda(nombre, color=(58, 82, 40), seca=False, semilla=1):
    """Hoja de palma: raquis curvo con foliolos, alfa transparente (vista desde arriba)."""
    random.seed(semilla)
    W, H = 512, 2048
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for i in range(140):
        t = i / 140
        y = int(40 + t * (H - 80))
        largo = (W * 0.48) * math.sin(math.pi * (0.15 + 0.85 * t)) ** 0.7
        for sx in (-1, 1):
            caida = random.uniform(0.25, 0.55)
            x1 = W // 2 + sx * largo
            y1 = y + largo * caida + random.uniform(-8, 8)
            var = random.uniform(-18, 18)
            c = tuple(max(0, min(255, int(v + var + (25 if seca and random.random() < 0.3 else 0)))) for v in color)
            if seca and random.random() < 0.25:
                c = (120 + random.randint(-15, 15), 98, 52)
            d.line([(W // 2, y), (x1, y1)], fill=c + (255,), width=random.randint(7, 11))
    d.line([(W // 2, 0), (W // 2, H)], fill=(70, 62, 38, 255), width=14)
    im = im.filter(ImageFilter.GaussianBlur(0.6))
    im.save(DIR / f"{nombre}.png")


def arboleda(nombre, semilla=3, color=(48, 62, 40)):
    """Silueta de arboleda tropical (fondo, se ve borrosa por la niebla)."""
    random.seed(semilla)
    W, H = 2048, 1024
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for _ in range(90):
        x = random.uniform(0, W)
        y = random.uniform(H * 0.25, H * 0.7)
        r = random.uniform(60, 170)
        v = random.uniform(-14, 14)
        c = tuple(int(max(0, k + v)) for k in color) + (255,)
        d.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], fill=c)
    # troncos y palmas que sobresalen
    for _ in range(14):
        x = random.uniform(50, W - 50)
        top = random.uniform(40, H * 0.35)
        d.line([(x, H * 0.7), (x + random.uniform(-40, 40), top)], fill=(60, 55, 45, 255), width=10)
        for k in range(9):
            a = math.pi * (0.05 + 0.9 * k / 8) + random.uniform(-0.1, 0.1)
            L = random.uniform(90, 160)
            x2 = x + math.cos(a) * L * (1 if k > 4 else -1) * 1.0
            d.line([(x, top), (x - math.cos(a) * L, top + abs(math.sin(a)) * L * 0.4 + 30)],
                   fill=(52, 70, 42, 255), width=16)
    d.rectangle([0, H * 0.68, W, H], fill=(40, 50, 34, 255))
    im = im.filter(ImageFilter.GaussianBlur(2.5))
    im.save(DIR / f"{nombre}.png")


def hoja_suelta(nombre, color=(70, 92, 48), semilla=5):
    """Hoja ancha (planta del suelo, tipo malanga)."""
    W = 512
    im = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pts = []
    for i in range(60):
        a = 2 * math.pi * i / 60
        r = W * 0.45 * (0.55 + 0.45 * abs(math.sin(a / 2)))
        pts.append((W / 2 + math.sin(a) * r * 0.6, W / 2 - math.cos(a) * r))
    d.polygon(pts, fill=color + (255,))
    d.line([(W / 2, W * 0.05), (W / 2, W * 0.95)], fill=(110, 130, 80, 255), width=6)
    for k in range(1, 7):
        y = W * (0.1 + k * 0.12)
        d.line([(W / 2, y), (W / 2 - W * 0.22, y + 40)], fill=(100, 122, 72, 255), width=3)
        d.line([(W / 2, y), (W / 2 + W * 0.22, y + 40)], fill=(100, 122, 72, 255), width=3)
    im.save(DIR / f"{nombre}.png")


def main():
    DIR.mkdir(exist_ok=True)
    cara("normal", "normal", "ondita", "tristes")
    cara("parpadeo", "cerrados", "ondita", "tristes")
    cara("seria", "normal", "recta", "serias")
    cara("seria_parpadeo", "cerrados", "recta", "serias")
    cara("mira", "grandes", "recta", "serias")
    cara("susurro", "normal", "o", "serias")
    cara("miedo", "grandes", "o", "arriba")
    cara("triste", "normal", "recta", "tristes")
    cara("triste_parpadeo", "cerrados", "recta", "tristes")
    fronda("fronda_verde", (58, 84, 40), semilla=1)
    fronda("fronda_seca", (78, 90, 46), seca=True, semilla=2)
    arboleda("arboleda", 3)
    arboleda("arboleda2", 7, (44, 56, 40))
    hoja_suelta("hoja", semilla=5)


if __name__ == "__main__":
    main()
