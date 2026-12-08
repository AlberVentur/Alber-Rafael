#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
generar_miniatura.py — miniatura 16:9 (1280x720, formato YouTube) con el mismo
estilo 3D brilloso del video.

Uso:
    python3 generar_miniatura.py                       # → miniatura_5min.png / .jpg
    python3 generar_miniatura.py --arriba "¡ACEPTADO!" --abajo "CHEQUE FALSO DE $1.000.000"
"""
from __future__ import annotations

import argparse
import math

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

import generar_muestra_10s as M
from generar_muestra_10s import E_, TINTA, Pintor, dibujar_cheque, dibujar_personaje, fuente

TW, TH = 1280, 720          # coordenadas lógicas (la imagen final sale a 1920x1080)


def texto_grande(img, xy, txt, size, color, stroke=14, rot=0, anchor="lm", sombra=True):
    """Texto con contorno grueso, sombra y rotación, pegado sobre `img`."""
    f = fuente(E_(size))
    tmp = Image.new("RGBA", (E_(TW * 1.6), E_(size * 2.4)))
    d = ImageDraw.Draw(tmp)
    cx, cy = tmp.width // 2, tmp.height // 2
    if sombra:
        d.text((cx + E_(7), cy + E_(9)), txt, font=f, anchor="mm", fill=(20, 10, 30, 200),
               stroke_width=E_(stroke), stroke_fill=(20, 10, 30, 200))
    d.text((cx, cy), txt, font=f, anchor="mm", fill=color, stroke_width=E_(stroke),
           stroke_fill=TINTA)
    tmp = tmp.crop(tmp.getbbox())
    if rot:
        tmp = tmp.rotate(rot, expand=True, resample=Image.BICUBIC)
    x, y = E_(xy[0]), E_(xy[1])
    if anchor == "lm":
        y -= tmp.height // 2
    elif anchor == "mm":
        x -= tmp.width // 2
        y -= tmp.height // 2
    img.alpha_composite(tmp, (x, y))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--arriba", default="¡ACEPTADO!")
    ap.add_argument("--abajo", default="CHEQUE DE BROMA")
    ap.add_argument("--monto", default="", help="texto amarillo extra arriba a la derecha (opcional)")
    ap.add_argument("--salida", default=str(M.BASE / "miniatura_5min"))
    a = ap.parse_args()

    # 1) fondo: degradado radial + rayos tipo cómic
    p = Pintor(TW, TH)
    p.forma([("rect", (-5, -5, TW + 5, TH + 5))], (255, 70, 60), 0, sombra=0, brillo=0,
            grad=(170, 20, 60))
    cx, cy = 900, 330
    for i in range(28):
        a0 = i * 2 * math.pi / 28
        a1 = a0 + math.pi / 28
        p.plano([("poly", [(cx, cy), (cx + math.cos(a0) * 1600, cy + math.sin(a0) * 1600),
                           (cx + math.cos(a1) * 1600, cy + math.sin(a1) * 1600)])],
                (255, 200, 60), 120)
    p.resplandor(cx, cy, 520, (255, 240, 160), 230)
    img = p.final()

    # 2) cheque gigante inclinado con sello verde "DEPÓSITO ACEPTADO"
    q = Pintor(700, 300)
    dibujar_cheque(q, 10, 10, 690, 290, 1.3)
    cheque = q.final().rotate(6, expand=True, resample=Image.BICUBIC)
    sombra = Image.new("RGBA", cheque.size, (20, 10, 30, 0))
    sombra.putalpha(cheque.getchannel("A").point(lambda v: int(v * 0.55)))
    sombra = sombra.filter(ImageFilter.GaussianBlur(E_(8)))
    img.alpha_composite(sombra, (E_(30 + 14), E_(250 + 18)))
    img.alpha_composite(cheque, (E_(30), E_(250)))

    # 3) Tito sorprendido, grande, a la derecha (cortado abajo)
    tito, ax, ay = dibujar_personaje("sorpresa", False, "sorpresa", k=1.55)
    halo = Image.new("RGBA", tito.size, (255, 255, 255, 0))
    halo.putalpha(tito.getchannel("A").filter(ImageFilter.MaxFilter(E_(13) | 1))
                  .point(lambda v: int(v * 0.95)))
    pos = (E_(1010) - ax, E_(1075) - ay)
    img.alpha_composite(halo, pos)
    img.alpha_composite(tito, pos)

    # 4) flecha roja hacia el cheque
    f = Pintor(TW, TH)
    f.forma([("line", [(770, 215), (720, 250), (690, 268)], 30)], (255, 40, 50), 8, desp=8)
    f.forma([("poly", [(630, 300), (672, 232), (712, 300)])], (255, 40, 50), 8, desp=8)
    img.alpha_composite(f.final())

    # 5) textos grandes
    texto_grande(img, (30, 95), a.arriba, 112, (120, 255, 120), stroke=12, rot=4)
    texto_grande(img, (40, 640), a.abajo, 74, (255, 255, 255), stroke=10, rot=3)
    if a.monto:
        texto_grande(img, (1050, 60), a.monto, 60, (255, 230, 60), stroke=10, rot=-6, anchor="mm")

    # 6) acabado: viñeta + saturación
    vin = Image.new("L", img.size, 0)
    dv = ImageDraw.Draw(vin)
    for i in range(40):
        e = i * img.width // 160
        dv.rectangle([e, e * 9 // 16, img.width - e, img.height - e * 9 // 16], outline=int(110 - i * 2.7))
    vin = vin.filter(ImageFilter.GaussianBlur(40))
    oscuro = Image.new("RGBA", img.size, (30, 0, 30, 255))
    oscuro.putalpha(vin)
    img.alpha_composite(oscuro)
    rgb = ImageEnhance.Color(img.convert("RGB")).enhance(1.15).resize((1280, 720), Image.LANCZOS)
    rgb.save(a.salida + ".png")
    rgb.save(a.salida + ".jpg", quality=92)
    print("miniatura:", a.salida + ".png / .jpg")


if __name__ == "__main__":
    main()
