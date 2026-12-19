"""hoja.py DIR SALIDA [nombres...] — hoja de contactos de las pruebas, con el nombre de cada toma."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
from linea import planos
d = Path(sys.argv[1]); out = sys.argv[2]
noms = sys.argv[3:] or [p[0] for p in planos()]
ims = [(n, d / f"prueba_{n}.png") for n in noms if (d / f"prueba_{n}.png").exists()]
c = 4; w, h = 480, 270
for k in range(0, len(ims), 16):
    lote = ims[k:k + 16]
    filas = (len(lote) + c - 1) // c
    H = Image.new("RGB", (c * w, filas * h), "black")
    dr = ImageDraw.Draw(H)
    for i, (n, p) in enumerate(lote):
        x, y = (i % c) * w, (i // c) * h
        H.paste(Image.open(p).convert("RGB").resize((w, h)), (x, y))
        dr.rectangle([x, y, x + 150, y + 18], fill="black"); dr.text((x + 3, y + 3), n, fill="yellow")
    H.save(f"{out}_{k // 16}.png")
