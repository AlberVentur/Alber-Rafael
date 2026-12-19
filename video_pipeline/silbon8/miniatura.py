#!/usr/bin/env python3
"""Miniatura 1280x720 del video horizontal de El Silbón.

Usa el cuadro en alta calidad de la toma «lejos» (Ramón asustado y el Silbón detrás):
    KIT3D_RAPIDO=1 blender -b --python escena_8min.py -- lejos 105 trabajo/mini 1920 1080 48 2 0.654
"""
import os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(AQUI, "trabajo", "mini", "l_0.654.png")
SAL = os.path.join(AQUI, "..", "miniatura_silbon")
F_BLACK = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
W, H = 1920, 1080


def texto(img, xy, txt, size, fill, stroke, rot=0, glow=None):
    f = ImageFont.truetype(F_BLACK, size)
    tmp = Image.new("RGBA", (W * 2, size * 3), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    c = (tmp.width // 2, tmp.height // 2)
    d.text((c[0] + 10, c[1] + 12), txt, font=f, anchor="mm", fill=(0, 0, 0, 200),
           stroke_width=stroke, stroke_fill=(0, 0, 0, 200))
    d.text(c, txt, font=f, anchor="mm", fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
    bb = tmp.getbbox()
    tmp = tmp.crop((bb[0] - 60, bb[1] - 60, bb[2] + 60, bb[3] + 60))
    if rot:
        tmp = tmp.rotate(rot, expand=True, resample=Image.BICUBIC)
    x, y = xy[0] - tmp.width // 2, xy[1] - tmp.height // 2
    if glow:
        g = Image.new("RGBA", tmp.size, glow + (0,))
        g.putalpha(tmp.getchannel("A").filter(ImageFilter.GaussianBlur(28)))
        for _ in range(2):
            img.alpha_composite(g, (x, y))
    img.alpha_composite(tmp, (x, y))


def main():
    src = Image.open(BASE).convert("RGB")
    DX = 300   # corre la escena a la derecha para dejar sitio al texto
    img = src.crop((0, 0, W - DX, H)).resize((W - DX, H))
    fondo = src.crop((0, 0, 60, H)).resize((DX + 40, H)).filter(ImageFilter.GaussianBlur(30))
    lienzo = Image.new("RGB", (W, H))
    lienzo.paste(fondo, (0, 0))
    lienzo.paste(img, (DX, 0))
    img = lienzo
    img = ImageEnhance.Brightness(img).enhance(1.25)
    img = ImageEnhance.Contrast(img).enhance(1.15)
    img = ImageEnhance.Color(img).enhance(1.2).convert("RGBA")

    # ojos rojos del Silbón (ojos medidos en el cuadro de 1920x1080)
    ojos = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ojos)
    for ex, ey in ((1178 + DX, 225), (1306 + DX, 228)):
        d.ellipse([ex - 16, ey - 13, ex + 16, ey + 13], fill=(255, 30, 20, 255))
    halo = ojos.filter(ImageFilter.GaussianBlur(18))
    img.alpha_composite(halo)
    img.alpha_composite(halo)
    img.alpha_composite(ojos.filter(ImageFilter.GaussianBlur(2)))

    # viñeta oscura, más fuerte a la izquierda para el texto
    vin = Image.new("L", img.size, 0)
    dv = ImageDraw.Draw(vin)
    for i in range(60):
        dv.rectangle([0, 0, int(W * 0.55) - i * 12, H], fill=int(150 - i * 2.5))
    vin = vin.filter(ImageFilter.GaussianBlur(60))
    borde = Image.new("L", img.size, 0)
    db = ImageDraw.Draw(borde)
    for i in range(40):
        e = i * 6
        db.rectangle([e, e, W - e, H - e], outline=int(140 - i * 3.5))
    borde = borde.filter(ImageFilter.GaussianBlur(40))
    vin = Image.fromarray(__import__("numpy").maximum(
        __import__("numpy").array(vin), __import__("numpy").array(borde)))
    osc = Image.new("RGBA", img.size, (5, 5, 20, 255))
    osc.putalpha(vin)
    img.alpha_composite(osc)

    texto(img, (330, 250), "EL", 150, (255, 255, 255), 14, rot=4)
    texto(img, (390, 440), "SILBÓN", 210, (255, 220, 40), 18, rot=4, glow=(255, 120, 0))
    texto(img, (380, 720), "SI LO OYES", 96, (255, 255, 255), 12, rot=3)
    texto(img, (380, 830), "CERCA...", 96, (255, 255, 255), 12, rot=3)
    texto(img, (390, 960), "ESTÁ LEJOS", 112, (255, 50, 40), 14, rot=3, glow=(200, 0, 0))

    rgb = img.convert("RGB").resize((1280, 720), Image.LANCZOS)
    rgb.save(SAL + ".png")
    rgb.save(SAL + ".jpg", quality=92)
    print("miniatura:", SAL + ".jpg")


if __name__ == "__main__":
    main()
