"""Miniatura de YouTube (1280x720) para "Turno de noche" a partir de fotogramas de prueba 3D.
Uso: python miniatura.py  (necesita salida_mini/prueba3d_70.png y prueba3d_48.3.png;
generarlos con: node motor/render3d.js salida_mini/plan.json salida_mini - --prueba 70 48.3, con "sin_hud": true en el plan)"""
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
W, H = 1280, 720
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
rosa = Image.open("salida_mini/prueba3d_70.png").convert("RGB").crop((380, 0, 1420, 1080)).resize((693, 720), Image.LANCZOS)
man = Image.open("salida_mini/prueba3d_48.3.png").convert("RGB").crop((740, 60, 1780, 1080)).resize((734, 720), Image.LANCZOS)
man = ImageEnhance.Brightness(man).enhance(.75)
man = Image.blend(man, Image.new("RGB", man.size, (170, 20, 20)), .28)
rosa = ImageEnhance.Color(ImageEnhance.Contrast(rosa).enhance(1.15)).enhance(1.2)
img = Image.new("RGB", (W, H)); img.paste(man, (W - 734, 0))
mask = Image.new("L", (693, 720), 0); ImageDraw.Draw(mask).polygon([(0, 0), (693, 0), (560, 720), (0, 720)], fill=255)
img.paste(rosa, (0, 0), mask)
d = ImageDraw.Draw(img)
d.line([(693, 0), (560, 720)], fill=(10, 10, 10), width=14); d.line([(693, 0), (560, 720)], fill=(255, 210, 40), width=5)
v = Image.new("L", (W, H), 0); ImageDraw.Draw(v).ellipse((-260, -200, W + 260, H + 200), fill=255); v = v.filter(ImageFilter.GaussianBlur(120))
img = Image.composite(img, Image.new("RGB", (W, H)), v)
d = ImageDraw.Draw(img)
def texto(xy, t, size, fill, stroke=10):
    d.text(xy, t, font=ImageFont.truetype(F, size), fill=fill, anchor="mm", stroke_width=stroke, stroke_fill=(0, 0, 0))
texto((935, 105), "6 REGLAS", 118, (255, 214, 40), 13)
texto((935, 205), "para sobrevivir", 46, (255, 255, 255), 7)
d.ellipse((900, 260, 1110, 480), outline=(0, 0, 0), width=16); d.ellipse((900, 260, 1110, 480), outline=(255, 40, 40), width=9)
d.rectangle((0, 590, W, 690), fill=(200, 20, 20)); d.rectangle((0, 590, W, 598), fill=(0, 0, 0)); d.rectangle((0, 682, W, 690), fill=(0, 0, 0))
texto((W // 2, 640), "MI PRIMER TURNO DE NOCHE", 62, (255, 255, 255), 6)
d.rounded_rectangle((24, 22, 250, 82), radius=12, fill=(0, 0, 0)); d.ellipse((40, 40, 64, 64), fill=(255, 40, 40))
d.text((78, 52), "3:00 AM", font=ImageFont.truetype(F, 36), fill=(255, 255, 255), anchor="lm")
img.save("ejemplo/miniatura_turno_noche.png"); img.save("ejemplo/miniatura_turno_noche.jpg", quality=92)
print("ejemplo/miniatura_turno_noche.png")
