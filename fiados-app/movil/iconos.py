"""Dibuja el ícono (cuaderno con $) y lo coloca en los proyectos de iPhone y Android, junto con las pantallas de carga."""
import glob
from PIL import Image, ImageDraw, ImageFont
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
VERDE, FONDO = (15, 118, 110), (241, 245, 244)

def cuaderno(S):
    """Solo el cuaderno, transparente, en un lienzo de S x S (ocupa ~70 % del centro)."""
    k = S / 768
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    B = lambda *v: tuple(round(x * k) for x in v)
    d.rounded_rectangle(B(190, 130, 590, 640), radius=round(40 * k), fill=(255, 255, 255))
    d.rounded_rectangle(B(190, 130, 270, 640), radius=round(40 * k), fill=(204, 251, 241))
    for y in range(190, 620, 70):
        d.ellipse(B(165, y, 215, y + 30), outline=(15, 23, 42), width=round(12 * k))
    d.text(B(440, 385), "$", font=ImageFont.truetype(F, round(330 * k)), fill=(220, 38, 38), anchor="mm")
    return im

def sobre(fondo, S, escala=1.0):
    base = Image.new("RGBA", (S, S), fondo + (255,))
    c = cuaderno(round(S * escala)); o = (S - c.width) // 2
    base.alpha_composite(c, (o, o)); return base

# iPhone: 1024 px, cuadrado y sin transparencia (iOS redondea las esquinas)
sobre(VERDE, 1024).convert("RGB").save("ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")

# Android: ícono clásico, redondo y adaptativo (fondo verde + cuaderno al frente en 108 dp)
dens = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
for n, f in dens.items():
    r = f"android/app/src/main/res/mipmap-{n}/"
    px = round(48 * f)
    ic = sobre(VERDE, px * 4); m = Image.new("L", ic.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, ic.width, ic.height), radius=ic.width // 5, fill=255)
    ic.putalpha(m); ic.resize((px, px), Image.LANCZOS).save(r + "ic_launcher.png")
    ic = sobre(VERDE, px * 4); m = Image.new("L", ic.size, 0); ImageDraw.Draw(m).ellipse((0, 0, ic.width, ic.height), fill=255)
    ic.putalpha(m); ic.resize((px, px), Image.LANCZOS).save(r + "ic_launcher_round.png")
    fg = round(108 * f); lien = Image.new("RGBA", (fg, fg), (0, 0, 0, 0))
    c = cuaderno(round(fg * .78)); lien.alpha_composite(c, ((fg - c.width) // 2, (fg - c.height) // 2)); lien.save(r + "ic_launcher_foreground.png")
open("android/app/src/main/res/values/ic_launcher_background.xml", "w").write(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0F766E</color>\n</resources>\n')

# pantallas de carga: fondo claro con el ícono al centro
icono = sobre(VERDE, 600); m = Image.new("L", icono.size, 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, 600, 600), radius=130, fill=255); icono.putalpha(m)
for f in glob.glob("android/app/src/main/res/*/splash.png") + glob.glob("ios/App/App/Assets.xcassets/Splash.imageset/*.png"):
    w, h = Image.open(f).size
    s = Image.new("RGBA", (w, h), FONDO + (255,)); t = round(min(w, h) * (.22 if w > 2000 else .3))
    i = icono.resize((t, t), Image.LANCZOS); s.alpha_composite(i, ((w - t) // 2, (h - t) // 2)); s.convert("RGB").save(f)
print("listo")
