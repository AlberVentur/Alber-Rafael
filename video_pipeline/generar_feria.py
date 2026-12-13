# -*- coding: utf-8 -*-
"""
generar_feria.py — «La feria de los sábados» (parte 1): video vertical de 50 s,
mismo estilo que generar_leyenda.py (muñecos 3D con cara dibujada, filtro de cine,
voz y subtítulos) con título de entrada y cartel final «PARTE 2».

    python generar_feria.py
"""
from PIL import Image, ImageDraw, ImageFilter

import generar_leyenda as L

GUION = [
    {"plano": "llegada", "texto": "Esta feria solo aparece los sábados a medianoche... y el que gana su premio, nunca vuelve a casa."},
    {"plano": "rueda", "texto": "Nadie la ve llegar. Pero todo el pueblo escucha su música."},
    {"plano": "entrada", "texto": "Aquel sábado, Lupita y su hermanito Beto fueron directo al puesto de tiro al patito."},
    {"plano": "feriante", "texto": "El feriante sonrió: «Si tumban tres patitos, se llevan el premio especial.»",
     "eventos": {"premio": "premio"}},
    {"plano": "tiro", "texto": "Beto tiró una vez... dos veces... y tumbó los tres.",
     "eventos": {"vez": "vez", "veces": "veces", "tumbo": "tumbó"}},
    {"plano": "premio", "texto": "Pero el premio no era un peluche. Era un muñeco... idéntico a Beto.",
     "eventos": {"muneco": "muñeco", "identico": "idéntico"}},
    {"plano": "apagon", "texto": "De pronto, las luces parpadearon, la música se detuvo... y cuando Lupita volteó, su hermano ya no estaba.",
     "eventos": {"parpadearon": "parpadearon", "detuvo": "detuvo", "volteo": "volteó"}},
    {"plano": "muneco", "texto": "Solo quedaba el muñeco. Tenía la cara de Beto... y estaba llorando."},
    {"plano": "final", "texto": "¿Qué le pasó a Beto? Te lo cuento en la parte dos."},
]

NOCHE = L.NOCHE
L.GRADO.update({
    "llegada": NOCHE, "rueda": ((62, 136, 134), (34, 18, 18)), "entrada": NOCHE, "feriante": NOCHE,
    "tiro": NOCHE, "premio": ((55, 134, 136), (31, 16, 17)),
    "apagon": ((56, 133, 134), (32, 16, 17)), "muneco": ((38, 130, 142), (28, 13, 18)),
    "final": ((52, 136, 132), (30, 16, 16)),
})
L.ESCENAS = L.AQUI / "blender3d" / "escenas_feria.py"
L.FPS = 24
L.ENFASIS = {"nunca", "premio", "tres", "muñeco", "idéntico", "detuvo", "llorando", "dos"}


def _texto_borde(d, xy, txt, fuente, relleno, borde=8, ancla="mm"):
    d.text(xy, txt, font=fuente, fill=relleno, anchor=ancla, stroke_width=borde,
           stroke_fill=(10, 5, 10))


def titulo(img, t, dur):
    """Título de entrada (primeros 3 s) en el tercio inferior."""
    if t > 3.0:
        return img
    a = min(1.0, t / 0.25, (3.0 - t) / 0.4)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    f1, f2 = L.M.fuente(70), L.M.fuente(116)
    y = int(L.H * 0.74)
    _texto_borde(d, (L.W // 2, y), "LA FERIA DE LOS", f1, (255, 255, 255, 255))
    _texto_borde(d, (L.W // 2, y + 112), "SÁBADOS", f2, (255, 214, 60, 255), 10)
    _texto_borde(d, (L.W // 2, y + 225), "PARTE 1", L.M.fuente(54), (255, 70, 90, 255), 7)
    capa.putalpha(capa.getchannel("A").point(lambda v: int(v * a)))
    out = img.convert("RGBA")
    out.alpha_composite(capa)
    return out.convert("RGB")


def parte2(img, t, dur):
    """Cartel final «PARTE 2» los últimos 2.6 s."""
    t0 = dur - 2.6
    if t < t0:
        return img
    x = (t - t0)
    a = min(1.0, x / 0.3)
    esc = 1.0 + 0.25 * max(0.0, 1 - x / 0.35) ** 2
    oscuro = Image.new("RGB", img.size, (0, 0, 0))
    img = Image.blend(img, oscuro, 0.45 * a)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    f = L.M.fuente(int(190 * esc))
    _texto_borde(d, (L.W // 2, int(L.H * 0.5)), "PARTE 2", f, (255, 214, 60, 255), 14)
    _texto_borde(d, (L.W // 2, int(L.H * 0.5) + 170), "este sábado", L.M.fuente(70),
                 (255, 255, 255, 255), 8)
    _texto_borde(d, (L.W // 2, int(L.H * 0.5) + 270), "SÍGUEME para no perdértela", L.M.fuente(52),
                 (255, 90, 110, 255), 7)
    brillo = capa.filter(ImageFilter.GaussianBlur(18))
    capa.putalpha(capa.getchannel("A").point(lambda v: int(v * a)))
    brillo.putalpha(brillo.getchannel("A").point(lambda v: int(v * a * 0.6)))
    out = img.convert("RGBA")
    out.alpha_composite(brillo)
    out.alpha_composite(capa)
    return out.convert("RGB")


L.OVERLAYS[:] = [titulo, parte2]

if __name__ == "__main__":
    L.main(GUION, {"salida": str(L.AQUI / "feria_sabados_50s.mp4"), "duracion": 50.0,
                   "ancho": 486, "alto": 864, "muestras": 6, "hueco": 0.3})
