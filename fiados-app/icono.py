"""Genera el ícono de la app (cuaderno con signo de pesos) en todas las densidades."""
import os
from PIL import Image, ImageDraw, ImageFont
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
S = 768
im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
d.rounded_rectangle((24, 24, S - 24, S - 24), radius=170, fill=(15, 118, 110))
d.rounded_rectangle((190, 130, 590, 640), radius=40, fill=(255, 255, 255))          # cuaderno
d.rounded_rectangle((190, 130, 270, 640), radius=40, fill=(204, 251, 241))          # lomo
for y in range(190, 620, 70):                                                       # espiral
    d.ellipse((165, y, 215, y + 30), outline=(15, 23, 42), width=12)
d.text((440, 385), "$", font=ImageFont.truetype(F, 330), fill=(220, 38, 38), anchor="mm")
for n, px in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
    os.makedirs(f"res/mipmap-{n}", exist_ok=True)
    im.resize((px, px), Image.LANCZOS).save(f"res/mipmap-{n}/ic_launcher.png")
im.resize((512, 512), Image.LANCZOS).save("icono_512.png")
