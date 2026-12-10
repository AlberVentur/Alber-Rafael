"""
Envoltorio de PIL.ImageDraw que trabaja en coordenadas de salida (1280x720)
pero dibuja en un lienzo supermuestreado (x SUPERSAMPLE) para suavizar bordes.
"""
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

import config

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


@lru_cache(maxsize=32)
def font(size):
    for f in FONT_CANDIDATES:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default(size)


def hexc(c):
    if isinstance(c, tuple):
        return c
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


class Painter:
    def __init__(self, img=None, k=config.SUPERSAMPLE):
        self.k = k
        self.img = img or Image.new("RGB", (config.WIDTH * k, config.HEIGHT * k), "white")
        self.d = ImageDraw.Draw(self.img)

    @classmethod
    def blank(cls, color="#ffffff"):
        k = config.SUPERSAMPLE
        return cls(Image.new("RGB", (config.WIDTH * k, config.HEIGHT * k), hexc(color)))

    def copy(self):
        return Painter(self.img.copy(), self.k)

    def _s(self, *v):
        return [x * self.k for x in v]

    # ---- primitivas -------------------------------------------------------
    def rect(self, x0, y0, x1, y1, fill=None, outline=None, width=0, radius=0):
        x0, x1 = min(x0, x1), max(x0, x1)
        y0, y1 = min(y0, y1), max(y0, y1)
        radius = min(radius, (x1 - x0) / 2, (y1 - y0) / 2)
        box = self._s(x0, y0, x1, y1)
        f = hexc(fill) if fill else None
        o = hexc(outline) if outline else None
        if radius:
            self.d.rounded_rectangle(box, radius * self.k, fill=f, outline=o, width=int(width * self.k))
        else:
            self.d.rectangle(box, fill=f, outline=o, width=int(width * self.k))

    def ellipse(self, cx, cy, rx, ry, fill=None, outline=None, width=0):
        rx, ry = abs(rx), abs(ry)
        self.d.ellipse(self._s(cx - rx, cy - ry, cx + rx, cy + ry),
                       fill=hexc(fill) if fill else None,
                       outline=hexc(outline) if outline else None, width=int(width * self.k))

    def circle(self, cx, cy, r, fill):
        self.ellipse(cx, cy, r, r, fill)

    def poly(self, pts, fill=None, outline=None):
        self.d.polygon([(x * self.k, y * self.k) for x, y in pts],
                       fill=hexc(fill) if fill else None, outline=hexc(outline) if outline else None)

    def line(self, pts, fill, width, rounded=True):
        sp = [(x * self.k, y * self.k) for x, y in pts]
        self.d.line(sp, fill=hexc(fill), width=max(1, int(width * self.k)), joint="curve")
        if rounded:
            for x, y in pts:
                self.circle(x, y, width / 2, fill)

    def arc(self, cx, cy, rx, ry, start, end, fill, width):
        self.d.arc(self._s(cx - rx, cy - ry, cx + rx, cy + ry), start, end,
                   fill=hexc(fill), width=max(1, int(width * self.k)))

    def text(self, x, y, s, size, fill="#ffffff", anchor="mm", stroke=0, stroke_fill="#000000"):
        self.d.text((x * self.k, y * self.k), s, font=font(int(size * self.k)), fill=hexc(fill),
                    anchor=anchor, stroke_width=int(stroke * self.k), stroke_fill=hexc(stroke_fill))

    def vgradient(self, x0, y0, x1, y1, c0, c1, steps=40):
        c0, c1 = hexc(c0), hexc(c1)
        h = (y1 - y0) / steps
        for i in range(steps):
            a = i / (steps - 1)
            c = tuple(int(c0[j] + (c1[j] - c0[j]) * a) for j in range(3))
            self.rect(x0, y0 + i * h, x1, y0 + (i + 1) * h + 0.6, fill=c)

    # ---- cámara -----------------------------------------------------------
    def camera(self, zoom=1.0, cx=None, cy=None, shake=(0, 0)):
        """Recorta (zoom) alrededor de (cx, cy) y devuelve la imagen final WxH."""
        W, H = config.WIDTH, config.HEIGHT
        cx = W / 2 if cx is None else cx
        cy = H / 2 if cy is None else cy
        w, h = W / zoom, H / zoom
        x0 = min(max(cx - w / 2 + shake[0], 0), W - w)
        y0 = min(max(cy - h / 2 + shake[1], 0), H - h)
        box = tuple(int(v * self.k) for v in (x0, y0, x0 + w, y0 + h))
        return self.img.resize((W, H), Image.LANCZOS, box=box)
