"""
Prueba de 10 s con el estilo del ejemplo: cortes rápidos dentro de cada frase,
etiquetas tipo sticker, primeros planos con fondo desenfocado y gráficos.

TentShots: opts shots = [(fracción de inicio, nombre de toma), ...]
"""
import math

from PIL import ImageDraw, ImageFilter

from src.painter import Painter
from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring
from src.scenes.camp import (HER, PROFE, camp_night_bg, flashlight, lantern, rain, bolt, tent,
                             tent_in_bg)
from src.scenes.tall import draw_tall, shade, you_uni

PINK, DARK = "#e2506a", "#2a2236"


def sticker(p, x, y, text, t0, t, size=34, fill=PINK, anchor="l", tilt=0):
    """Etiqueta que entra con rebote. anchor l/r/c = de qué lado se apoya."""
    k = spring(t - t0, 13, 7)
    if t < t0 or k <= 0.02:
        return
    w = len(text) * size * 0.62 + size * 1.1
    h = size * 1.6
    if anchor == "r":
        x -= w
    elif anchor == "c":
        x -= w / 2
    cx, cy = x + w / 2, y + h / 2
    w2, h2 = w * k / 2, h * k / 2
    p.rect(cx - w2 - 5, cy - h2 - 5 + tilt, cx + w2 + 5, cy + h2 + 5 + tilt, "#f6f2f8", radius=(h2 + 5))
    p.rect(cx - w2, cy - h2 + tilt, cx + w2, cy + h2 + tilt, fill, radius=h2)
    if k > 0.6:
        p.text(cx, cy + tilt, text, int(size * min(1.05, k)), fill="#ffffff", stroke=2, stroke_fill=shade(fill, 0.6))


def pill(p, x, y, text, t0, t, size=24, anchor="l"):
    sticker(p, x, y, text, t0, t, size=size, fill=DARK, anchor=anchor)


class TentShots(Scene):
    PUNCH_MODES = ()
    bg_color = "#6a4c78"
    EDIT = True

    def __init__(self, beat):
        super().__init__(beat)
        self._cache = {}

    def punch(self):
        return False

    def shot(self, t):
        shots = self.opts["shots"]
        cur, start, end = shots[0][1], 0.0, 1.0
        for i, (f, name) in enumerate(shots):
            if t / self.dur >= f:
                cur, start = name, f
                end = shots[i + 1][0] if i + 1 < len(shots) else 1.0
        return cur, start * self.dur, end * self.dur

    def bg(self, key, fn, blur=0):
        if key not in self._cache:
            q = Painter.blank("#000000")
            fn(q)
            if blur:
                q.img = q.img.filter(ImageFilter.GaussianBlur(blur * q.k))
                q.d = ImageDraw.Draw(q.img)
            self._cache[key] = q
        return self._cache[key]

    def render(self, t):
        name, t0, t1 = self.shot(t)
        self._shot = (name, t0, t1)
        return super().render(t)

    def draw(self, p, t, u):
        name, t0, t1 = self._shot
        lt = t - t0
        getattr(self, "s_" + name)(p, t, lt, t1 - t0)

    def _paste(self, p, src):
        p.img.paste(src.img)

    # ------------------------------------------------------------ tomas
    def s_camp(self, p, t, lt, d):
        self._paste(p, self.bg("camp", camp_night_bg))
        tent(p, 260, 560, 300, 210, "#4a6a5a")
        tent(p, 1000, 560, 340, 240, "#b07090", lights=True, t=t)
        tent(p, 640, 520, 220, 150, "#6a6aa0")
        rain(p, t, 110, "#a8b4d8")
        bolt(p, lt, 0.15, 820)
        sticker(p, 60, 50, "2:00 AM", 0.1, lt, 40)
        pill(p, 790, 300, "SU TIENDA", 0.35, lt)

    def s_you(self, p, t, lt, d):
        self._paste(p, self.bg("tent_blur", tent_in_bg, blur=9))
        you_uni(p, 560, 1180, 2.2, eyes="wide", mouth="o", look=(1, 0), t=t, arms=("nervous", "nervous"),
                eye_scale=1 + 0.18 * spring(lt - 0.05), breath=math.sin(t * 3) * 2, head_off=(math.sin(t * 30) * 1.5, 0))
        for sd in (-1, 1):
            ph = (t * 1.3 + (sd + 1) * 0.3) % 1
            p.ellipse(560 + sd * 150, 230 + ph * 60, 9, 14, "#8fd0f0")
        sticker(p, 60, 60, "TÚ", 0.05, lt, 40)
        pill(p, 66, 140, "ATRAPADO", 0.2, lt, 26)

    def s_her(self, p, t, lt, d):
        self._paste(p, self.bg("tent_blur2", lambda q: tent_in_bg(q), blur=10))
        eyes = "wink" if lt > 0.45 * d else "open"
        draw_tall(p, 700, 1180, 2.2, **HER, eyes=eyes, mouth="smile", look=(-1, 0), t=t,
                  breath=math.sin(t * 2.4) * 2, blink=self.blink_at(t, 2.6), head_off=(math.sin(t * 1.2) * 2, 0))
        sticker(p, 1220, 60, "TU CRUSH", 0.1, lt, 40, anchor="r")
        pill(p, 1215, 140, "LA DUEÑA DE LA TIENDA", 0.3, lt, 24, anchor="r")

    def s_map(self, p, t, lt, d):
        p.rect(0, 0, 1280, 720, "#d8b48a")
        for i in range(0, 1280, 64):
            p.line([(i, 0), (i, 720)], "#cfa87e", 2)
        p.ellipse(640, 380, 520, 260, "#7a5aa8")
        p.ellipse(640, 380, 470, 220, "#9c80c8")
        pos = [(300, 300, "#4a6a5a", "TÚ"), (520, 200, "#6a6aa0", ""), (760, 200, "#e0a050", ""),
               (980, 300, "#b07090", "ELLA"), (640, 520, "#6a8ac9", "")]
        for x, y, c, lab in pos:
            p.circle(x, y, 62, "#f6f2f8")
            p.circle(x, y, 54, c)
            p.poly([(x, y - 30), (x - 30, y + 22), (x + 30, y + 22)], shade(c, 1.25))
            if lab:
                pill(p, x - 40, y + 66, lab, 0.0, lt, 18)
        k = ease(clamp(lt / (d * 0.9)))                                       # camino de la linterna
        pts = [(160, 600), (400, 440), (640, 380), (980, 300)]
        n = int(k * 30)
        for i in range(n):
            f = i / 30 * 3
            a, b = pts[int(f)], pts[min(3, int(f) + 1)]
            q = f - int(f)
            if i % 2 == 0:
                p.circle(lerp(a[0], b[0], q), lerp(a[1], b[1], q), 6, "#2a2236")
        f = k * 3
        a, b = pts[min(2, int(f))], pts[min(3, int(f) + 1)]
        q = f - min(2, int(f))
        fx, fy = lerp(a[0], b[0], q), lerp(a[1], b[1], q)
        p.circle(fx, fy, 30, "#fff2a8")
        p.circle(fx, fy, 18, "#f2d65a")
        sticker(p, 60, 50, "LA PATRULLA", 0.05, lt, 36)

    def s_shadow(self, p, t, lt, d):
        self._paste(p, self.bg("tent", tent_in_bg))
        lantern(p, 640, 420, t, 0.7)
        bx = lerp(1250, 900, ease(clamp(lt / (d * 0.7))))
        for i in range(6):
            p.circle(bx, 300, 170 - i * 24, shade("#a8607a", 1.15 + i * 0.1))
        p.ellipse(bx - 20, 470, 70, 160, "#3a1a2a")
        p.circle(bx - 20, 280, 48, "#3a1a2a")
        you_uni(p, 420, 650, 1.05, sit=True, eyes="wide", mouth="o", look=(1, -0.2), t=t, arms=("nervous", "nervous"))
        draw_tall(p, 640, 650, 1.05, **HER, sit=True, eyes="wide", mouth="o", look=(1, -0.2), t=t, arms=("mouth", "down"))
        sticker(p, 1220, 50, "EL PROFESOR", 0.15, lt, 36, anchor="r")

    def s_rule(self, p, t, lt, d):
        self._paste(p, self.bg("tent_blur3", tent_in_bg, blur=12))
        k = back_out(clamp(lt / 0.35), 1.3)
        y0 = lerp(760, 70, k)
        p.rect(360, y0, 920, y0 + 590, "#f08a3a", radius=22)
        p.rect(380, y0 + 20, 900, y0 + 570, "#fbf8f0", radius=14)
        for i in range(8):
            p.circle(372, y0 + 60 + i * 64, 9, "#c9c2b0")
        p.text(640, y0 + 80, "REGLA N.º 1", 44, fill="#e2506a")
        for i in range(7):
            p.line([(420, y0 + 150 + i * 56), (860, y0 + 150 + i * 56)], "#c8d4e4", 2)
        p.text(640, y0 + 200, "Los chicos NO entran", 34, fill="#2a3a6a")
        p.text(640, y0 + 256, "a las tiendas", 34, fill="#2a3a6a")
        p.text(640, y0 + 312, "de las chicas.", 34, fill="#2a3a6a")
        if lt > 0.45 * d:                                                      # sello
            sk = spring(lt - 0.45 * d, 14, 6)
            r = 110 * (2 - sk) if sk < 1 else 110
            p.ellipse(760, y0 + 450, r, r * 0.6, outline="#d03a3a", width=8)
            p.text(760, y0 + 450, "EXPULSIÓN", max(6, int(30 * min(1, sk))), fill="#d03a3a")

    def s_panic(self, p, t, lt, d):
        self._paste(p, self.bg("tent_blur", tent_in_bg, blur=9))
        you_uni(p, 640 + math.sin(t * 45) * 4, 1400, 2.7, eyes="wide", mouth="o", look=(0, 0), t=t,
                eye_scale=1 + 0.3 * spring(lt), breath=0)
        for i in range(12):
            a = i / 12 * 2 * math.pi + t
            r0 = 250 + 10 * math.sin(t * 20 + i)
            p.line([(640 + math.cos(a) * r0, 360 + math.sin(a) * r0 * 0.8),
                    (640 + math.cos(a) * (r0 + 70), 360 + math.sin(a) * (r0 + 70) * 0.8)], "#ffffff", 6)
        sticker(p, 640, 610, "¡SE ACABA TODO!", 0.1, lt, 42, anchor="c")

    def camera(self, t, u):
        name, t0, t1 = self._shot
        lt = (t - t0) / max(0.01, t1 - t0)
        z = 1.08 - 0.08 * ease(clamp(lt / 0.25)) + 0.06 * lt                  # cada toma se asienta y empuja
        sh = (0, 0)
        if name == "panic":
            sh = (math.sin(t * 60) * 4, math.cos(t * 51) * 3)
        return dict(zoom=z, cx=640, cy=360, shake=sh)

    def flashes(self):
        out = []
        for f, name in self.opts["shots"]:
            if name in ("panic",):
                out.append(f * self.dur)
        return out

    def cues(self):
        c = []
        for f, name in self.opts["shots"]:
            c.append(("whoosh" if name in ("panic", "rule", "map") else "pop", f * self.dur))
        return c
