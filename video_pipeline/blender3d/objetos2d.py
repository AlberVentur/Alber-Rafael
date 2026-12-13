#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
objetos2d.py — texturas planas para «El túnel de la feria»: fotos viejas de niños
(retratos en sepia con la fecha de un sábado), los boletos del túnel y carteles
de feria viejos.  Genera PNG en blender3d/objetos/.

Uso:  python3 objetos2d.py
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

AQUI = Path(__file__).resolve().parent
CARAS = AQUI / "caras"
DIR = AQUI / "objetos"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF_C = "/usr/share/fonts/truetype/dejavu/DejaVuSerifCondensed.ttf"
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
         "octubre", "noviembre", "diciembre"]
ROSTROS = ["aldeano", "aldeano2", "aldeana", "lupita", "paco", "beto", "abuela", "viejo"]


def f(tam, cond=False):
    return ImageFont.truetype(SERIF_C if cond else SERIF, tam)


def sepia(img, fuerza=1.0):
    g = ImageOps.grayscale(img.convert("RGB"))
    s = ImageOps.colorize(g, (40, 26, 14), (236, 214, 170))
    return Image.blend(img.convert("RGB"), s, fuerza)


def foto(rostro, fecha, nueva=False, semilla=0):
    rnd = random.Random(semilla)
    W, H = 400, 520
    img = Image.new("RGB", (W, H), (226, 214, 190))
    d = ImageDraw.Draw(img)
    # fondo del retrato
    fondo = Image.new("RGB", (W - 60, H - 150), (120, 110, 100))
    df = ImageDraw.Draw(fondo)
    for i in range(0, fondo.height, 6):
        c = 95 + int(35 * (i / fondo.height))
        df.line([(0, i), (fondo.width, i)], fill=(c, c - 8, c - 18))
    # hombros y cabeza
    df.ellipse([40, fondo.height - 110, fondo.width - 40, fondo.height + 140],
               fill=tuple(rnd.randint(40, 110) for _ in range(3)))
    cara = Image.open(CARAS / f"{rostro}_{'vacio' if not nueva else 'vacio'}.png").convert("RGBA")
    cara = cara.resize((250, 250), Image.LANCZOS)
    fondo.paste(cara, ((fondo.width - 250) // 2, 40), cara)
    if not nueva:
        fondo = sepia(fondo)
        fondo = ImageEnhance.Contrast(fondo).enhance(0.8)
    fondo = fondo.filter(ImageFilter.GaussianBlur(1.2))
    img.paste(fondo, (30, 30))
    # fecha escrita a mano (abajo)
    d.text((W // 2, H - 72), fecha, font=f(26, True), fill=(40, 25, 20), anchor="mm")
    # manchas y desgaste
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dc = ImageDraw.Draw(capa)
    for _ in range(0 if nueva else 14):
        x, y, r = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(8, 40)
        dc.ellipse([x - r, y - r, x + r, y + r], fill=(90, 60, 30, rnd.randint(20, 60)))
    img = img.convert("RGBA")
    img.alpha_composite(capa.filter(ImageFilter.GaussianBlur(6)))
    if not nueva:
        img = Image.blend(img, Image.new("RGBA", (W, H), (150, 110, 60, 255)), 0.12)
    return img.convert("RGB")


def boleto(linea2, numero, nombre):
    W, H = 900, 400
    img = Image.new("RGB", (W, H), (196, 30, 36))
    d = ImageDraw.Draw(img)
    d.rectangle([18, 18, W - 18, H - 18], outline=(250, 220, 150), width=8)
    d.rectangle([36, 36, W - 36, H - 36], outline=(250, 220, 150), width=3)
    # muescas
    for y in range(40, H - 30, 40):
        d.ellipse([W - 230 - 8, y - 8, W - 230 + 8, y + 8], fill=(120, 15, 20))
    d.text((360, 120), "EL TÚNEL", font=f(96), fill=(255, 236, 170), anchor="mm",
           stroke_width=3, stroke_fill=(60, 5, 8))
    d.text((360, 230), linea2, font=f(50), fill=(255, 255, 255), anchor="mm")
    d.text((360, 312), "FERIA DE DON SABÁS", font=f(30, True), fill=(255, 220, 150), anchor="mm")
    d.text((W - 112, H // 2), numero, font=f(44), fill=(255, 236, 170), anchor="mm")
    img = img.filter(ImageFilter.SMOOTH)
    img.save(DIR / nombre)


def cartel(texto, sub, color, nombre, semilla):
    rnd = random.Random(semilla)
    W, H = 600, 840
    img = Image.new("RGB", (W, H), color)
    d = ImageDraw.Draw(img)
    for i in range(12):
        a = i * 30
        d.pieslice([-400, -200, W + 400, H + 600], a, a + 15, fill=tuple(min(255, c + 40) for c in color))
    d.text((W // 2, 190), "GRAN", font=f(70), fill=(255, 240, 200), anchor="mm", stroke_width=3,
           stroke_fill=(30, 10, 10))
    d.text((W // 2, 300), texto, font=f(96), fill=(255, 230, 120), anchor="mm", stroke_width=4,
           stroke_fill=(30, 10, 10))
    d.text((W // 2, 640), sub, font=f(48, True), fill=(255, 255, 255), anchor="mm", stroke_width=2,
           stroke_fill=(30, 10, 10))
    img = sepia(img, 0.55)
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dc = ImageDraw.Draw(capa)
    for _ in range(25):
        x, y, r = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(10, 60)
        dc.ellipse([x - r, y - r, x + r, y + r], fill=(60, 40, 20, rnd.randint(20, 70)))
    img = img.convert("RGBA")
    img.alpha_composite(capa.filter(ImageFilter.GaussianBlur(8)))
    img.convert("RGB").save(DIR / nombre)


def generar():
    DIR.mkdir(exist_ok=True)
    rnd = random.Random(5)
    for i in range(40):
        anio = 1900 + rnd.randint(8, 95)
        fecha = f"Sábado {rnd.randint(1, 28)} de {MESES[rnd.randint(0, 11)]} de {anio}"
        foto(ROSTROS[i % len(ROSTROS)], fecha, semilla=i).save(DIR / f"foto_{i:02d}.png")
    hoy = "Sábado 12 de diciembre"
    foto("paco", hoy, nueva=True, semilla=100).save(DIR / "foto_paco.png")
    foto("lupita", hoy, nueva=True, semilla=101).save(DIR / "foto_lupita.png")
    boleto("ADMITE UNO", "Nº 666", "boleto_uno.png")
    boleto("PRÓXIMO SÁBADO", "Nº 667", "boleto_sabado.png")
    cartel("FERIA", "¡Todos los sábados!", (150, 40, 40), "cartel_1.png", 1)
    cartel("TÚNEL", "Entra si te atreves", (40, 60, 120), "cartel_2.png", 2)
    return DIR


if __name__ == "__main__":
    generar()
    print("objetos en", DIR)
