"""
Edición estilo «shorts»: una frase = varias tomas rápidas + etiquetas tipo sticker.

Multi: opts shots = [(fracción, escena, opts), ...], tags = [(texto, estilo, posición, fracción), ...]
  estilo: "p" (rosada), "d" (oscura), "y" (amarilla); posición: tl, tr, bl, br, tc, bc.
Gráficos: GClock, GMap, GRule, GCard, GTruth.
"""
import math

from src.painter import Painter
from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring
from src.scenes.camp import HER, PROFE, TONO, camp_day_bg, tent_in_bg, BGS_TALL
from src.scenes.tall import GIRLS, draw_tall, shade, you_uni
from src.timeline import Beat


def make_beat(name, d, vs, o):
    return Beat(scene=name, start=0.0, duration=d, text="x", voice_start=vs, voice_duration=d, opts=dict(o))

STY = {"p": "#e2506a", "d": "#2a2236", "y": "#e8a530", "b": "#4a7ac8"}


def sticker(p, x, y, text, k, size=34, fill="#e2506a", anchor="l"):
    if k <= 0.03:
        return
    w = len(text) * size * 0.6 + size * 1.2
    h = size * 1.6
    if anchor == "r":
        x -= w
    elif anchor == "c":
        x -= w / 2
    cx, cy = x + w / 2, y + h / 2
    w2, h2 = w * k / 2, h * k / 2
    p.rect(cx - w2 - 5, cy - h2 - 5, cx + w2 + 5, cy + h2 + 5, "#f6f2f8", radius=h2 + 5)
    p.rect(cx - w2, cy - h2, cx + w2, cy + h2, fill, radius=h2)
    if k > 0.55:
        p.text(cx, cy, text, max(6, int(size * min(1.05, k))), fill="#ffffff", stroke=2, stroke_fill=shade(fill, 0.6))


POS = {"tl": (50, 40, "l"), "tr": (1230, 40, "r"), "bl": (50, 610, "l"), "br": (1230, 610, "r"),
       "tc": (640, 40, "c"), "bc": (640, 610, "c"), "ml": (50, 130, "l"), "mr": (1230, 130, "r")}


class Multi(Scene):
    EDIT = False          # cada toma hace su propia edición

    def __init__(self, beat):
        super().__init__(beat)
        from src.scenes import make_scene
        self.subs = []
        shots = self.opts["shots"]
        for i, (f, name, o) in enumerate(shots):
            f1 = shots[i + 1][0] if i + 1 < len(shots) else 1.0
            d = (f1 - f) * self.dur
            vs = max(0.0, self.vt - f * self.dur)
            sb = make_beat(name, d, vs, o)
            self.subs.append((f * self.dur, d, make_scene(sb)))

    def _sub(self, t):
        cur = self.subs[0]
        for s in self.subs:
            if t >= s[0]:
                cur = s
        return cur

    def render(self, t):
        t0, d, sc = self._sub(t)
        img = sc.render(min(d - 1e-3, max(0.0, t - t0)))
        p = Painter(img, k=1)
        for i, tag in enumerate(self.opts.get("tags", [])):
            text, sty, pos, f = (list(tag) + [0.0])[:4]
            ta = f * self.dur
            # la etiqueta vive hasta el siguiente corte posterior a su aparición
            nxt = [s[0] for s in self.subs if s[0] > ta + 0.05]
            te = nxt[0] if nxt else self.dur
            if not (ta <= t < te):
                continue
            x, y, anc = POS[pos]
            size = 36 if sty in ("p", "y", "b") else 26
            if sty == "d" and pos in ("tl", "tr"):
                y += 0
            sticker(p, x, y, text, spring(t - ta, 13, 7), size, STY[sty], anc)
        return img

    def cues(self):
        out = []
        for t0, d, sc in self.subs:
            out += [(n, t0 + tt) for n, tt in sc.cues() if tt < d]
            if t0 > 0:
                out.append(("pop", t0))
        return out


# ------------------------------------------------------------------ gráficos
class GClock(Scene):
    """Reloj digital gigante. opts: time, sub."""
    bg_color = "#2a2050"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#3a2a70", "#20183e", 24)
        for i in range(40):
            p.circle((i * 211) % 1280, (i * 97) % 720, 2, "#6a5aa0")

    def draw(self, p, t, u):
        k = back_out(clamp(t / 0.35), 1.6)
        p.rect(640 - 330 * k, 360 - 140 * k, 640 + 330 * k, 360 + 140 * k, "#141020", radius=40 * k)
        p.rect(640 - 316 * k, 360 - 126 * k, 640 + 316 * k, 360 + 126 * k, "#1e1830", radius=32 * k)
        if k > 0.7:
            col = "#ff6a8a" if (t * 2) % 1 < 0.7 else "#c84a6a"
            p.text(640, 360, self.opts.get("time", "2:00"), int(150 * min(1, k)), fill=col)
        if self.opts.get("sub") and t > 0.3:
            p.text(640, 560, self.opts["sub"], 36, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, ease(u)))

    def cues(self):
        return [("tick", 0.1), ("tick", 0.6)]


class GMap(Scene):
    """Mapa del campamento visto desde arriba. opts: path (patrol / you / none), label."""

    def background(self, p):
        p.rect(0, 0, 1280, 720, "#d8b48a")
        for i in range(0, 1280, 64):
            p.line([(i, 0), (i, 720)], "#cfa87e", 2)
        p.ellipse(640, 380, 540, 270, "#5a9a6a")
        p.ellipse(640, 380, 490, 230, "#7ab884")
        p.ellipse(1080, 140, 160, 70, "#6aa0c8")                           # lago
        p.text(1080, 140, "LAGO", 26, fill="#ffffff")
        for x, y in ((180, 160), (240, 600), (1120, 600), (980, 640)):
            p.circle(x, y, 34, "#3f6a4e")
            p.circle(x - 10, y - 8, 14, "#5a8a64")

    TENTS = {"tu": (310, 300, "#4a6a5a"), "a": (520, 210, "#6a6aa0"), "b": (760, 210, "#e0a050"),
             "ella": (980, 300, "#b07090"), "c": (640, 520, "#6a8ac9"), "bano": (160, 520, "#8a8a8a")}

    def draw(self, p, t, u):
        lab = {"tu": "TU TIENDA", "ella": "SU TIENDA", "bano": "BAÑOS"}
        for key, (x, y, c) in self.TENTS.items():
            p.circle(x, y, 60, "#f6f2f8")
            p.circle(x, y, 52, c)
            if key == "bano":
                p.rect(x - 22, y - 26, x + 22, y + 22, "#d8d8dc", radius=6)
            else:
                p.poly([(x, y - 30), (x - 30, y + 22), (x + 30, y + 22)], shade(c, 1.25))
            if key in lab:
                sticker(p, x, y + 66, lab[key], 1.0, 18, "#2a2236", "c")
        path = self.opts.get("path", "patrol")
        if path == "none":
            return
        pts = {"patrol": [(60, 680), (400, 440), (640, 380), (980, 300)],
               "you": [(310, 300), (160, 520), (600, 470), (980, 300)]}[path]
        k = ease(clamp(t / (self.dur * 0.85)))
        n = int(k * 40)
        for i in range(n):
            f = i / 40 * 3
            a, b = pts[int(f)], pts[min(3, int(f) + 1)]
            q = f - int(f)
            if i % 2 == 0:
                p.circle(lerp(a[0], b[0], q), lerp(a[1], b[1], q), 6, "#2a2236")
        f = k * 3
        j = min(2, int(f))
        a, b = pts[j], pts[j + 1]
        fx, fy = lerp(a[0], b[0], f - j), lerp(a[1], b[1], f - j)
        if path == "patrol":
            p.circle(fx, fy, 30, "#fff2a8")
            p.circle(fx, fy, 18, "#f2d65a")
        else:
            p.circle(fx, fy, 26, "#f2a8c8")
            p.poly([(fx - 8, fy - 18), (fx + 8, fy - 18), (fx, fy - 46)], "#f2c84a")
        if path == "you" and k > 0.9:
            p.text(980, 210, "¡¡ERROR!!", 40, fill="#e2506a", stroke=4, stroke_fill="#ffffff")

    def camera(self, t, u):
        return dict(zoom=lerp(1.04, 1.12, ease(u)))

    def cues(self):
        return [("whoosh", 0.0)]


class GRule(Scene):
    """Hoja de libreta con un título y líneas de texto. opts: title, lines, stamp, bg."""

    def background(self, p):
        BGS_TALL[self.opts.get("bg", "day")](p)
        from src.scenes.cozy import blurred
        blurred(p, 12)

    def draw(self, p, t, u):
        k = back_out(clamp(t / 0.35), 1.3)
        y0 = lerp(760, 70, k)
        p.rect(360, y0, 920, y0 + 590, "#f08a3a", radius=22)
        p.rect(380, y0 + 20, 900, y0 + 570, "#fbf8f0", radius=14)
        for i in range(8):
            p.circle(372, y0 + 60 + i * 64, 9, "#c9c2b0")
        p.text(640, y0 + 80, self.opts.get("title", "LA REGLA"), 44, fill="#e2506a")
        for i in range(7):
            p.line([(420, y0 + 150 + i * 56), (860, y0 + 150 + i * 56)], "#c8d4e4", 2)
        lines = self.opts.get("lines", [])
        n = sum(len(s) for s in lines) or 1
        shown = int(n * clamp((t - 0.3) / max(0.3, self.dur * 0.5)))
        for i, s in enumerate(lines):
            c = min(len(s), shown)
            shown -= c
            if c > 0:
                p.text(640, y0 + 200 + i * 56, s[:c], 32, fill="#2a3a6a")
        st = self.opts.get("stamp")
        if st and t > 0.62 * self.dur:
            sk = spring(t - 0.62 * self.dur, 14, 6)
            r = 120 * (2 - sk) if sk < 1 else 120
            p.ellipse(740, y0 + 470, r, r * 0.55, outline="#d03a3a", width=8)
            p.text(740, y0 + 470, st, max(6, int(30 * min(1, sk))), fill="#d03a3a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, ease(u)))

    def cues(self):
        c = [("whoosh", 0.0)]
        if self.opts.get("stamp"):
            c.append(("pop", 0.62 * self.dur))
        return c


class GCard(Scene):
    """Tarjeta de color con texto grande que rebota. opts: text, sub, color."""

    def background(self, p):
        c = self.opts.get("color", "#7a4ab8")
        p.vgradient(0, 0, 1280, 720, shade(c, 1.15), shade(c, 0.8), 24)
        for i in range(0, 1400, 80):
            p.line([(i, 0), (i - 300, 720)], shade(c, 1.05), 30)

    def draw(self, p, t, u):
        k = spring(t - 0.05, 11, 6)
        txt = self.opts.get("text", "")
        lines = [txt]
        if len(txt) > 16:                                   # en dos líneas si es largo
            mid = len(txt) // 2
            cut = min((i for i, c in enumerate(txt) if c == " "), key=lambda i: abs(i - mid), default=None)
            if cut:
                lines = [txt[:cut], txt[cut + 1:]]
        base = min(96, int(1150 / max(1, max(len(x) for x in lines) * 0.75)))
        for i, ln in enumerate(lines):
            y = 340 + (i - (len(lines) - 1) / 2) * base * 1.15
            p.text(640, y, ln, max(6, int(base * min(1.05, k))), fill="#ffffff", stroke=6, stroke_fill="#2a2236")
        if self.opts.get("sub") and t > 0.35:
            sticker(p, 640, 440, self.opts["sub"], spring(t - 0.35, 13, 7), 30, "#2a2236", "c")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.05, ease(u)))

    def cues(self):
        return [("whoosh", 0.0), ("pop", 0.1)]


class GTruth(Scene):
    """Verdad o reto: dos caras en círculos y la linterna girando en medio."""

    def background(self, p):
        tent_in_bg(p)
        from src.scenes.cozy import blurred
        blurred(p, 10)

    def draw(self, p, t, u):
        p.ellipse(640, 380, 440, 250, "#7a5aa8")
        p.ellipse(640, 380, 380, 200, "#c9a8e0")
        for x, who in ((330, "you"), (950, "her")):
            p.circle(x, 380, 120, "#f6f2f8")
            p.circle(x, 380, 108, "#f2a8c8" if who == "you" else "#e8b8d0")
            if who == "you":
                you_uni(p, x, 380 + 370 * 0.55, 0.55, eyes="open", mouth="smile", legs=False, look=(1, 0))
            else:
                draw_tall(p, x, 380 + 370 * 0.55, 0.55, **HER, eyes="wink", mouth="smile", legs=False, look=(-1, 0))
        a = t * (9 * max(0.0, 1 - t / (self.dur * 0.8))) + (0.0 if self.opts.get("to") == "her" else math.pi)
        ex, ey = 640 + math.cos(a) * 110, 380 + math.sin(a) * 60
        p.line([(640 - math.cos(a) * 60, 380 - math.sin(a) * 30), (ex, ey)], "#2a2a30", 26)
        p.circle(ex, ey, 18, "#fff2a8")
        p.circle(640, 380, 10, "#e2506a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, ease(u)))

    def cues(self):
        return [("whoosh", 0.0), ("tick", 0.4), ("tick", 0.8), ("pop", 0.8 * self.dur)]
