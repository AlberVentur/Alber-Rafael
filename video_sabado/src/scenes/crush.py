"""
Escenas de «¿Y si tu crush pudiera leer tus pensamientos?».

Los pensamientos se dibujan como nubes (burbujas de pensamiento) sobre la
cabeza; los diálogos, como globos de texto.
"""
import math

from src.character import draw_character, draw_head, draw_lying
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.bedroom import HEAD_R, HEAD_X, HEAD_Y
from src.scenes.day import bubble, music_notes, tono, you

CRUSH_TOP, CRUSH_PANTS = "#b98a9a", "#5d6a80"
PINK = "#c98a9a"
CHALK = "#e8e8dc"


def crush(p, x, y, s=1.0, **kw):
    kw.setdefault("hair", "long")
    return draw_character(p, x, y, s, shirt=CRUSH_TOP, pants=CRUSH_PANTS, **kw)


# ------------------------------------------------------------------ utilidades gráficas
def think(p, x, y, w, h, head, k=1.0, fill="#fbfbf7", shade="#c4c7cb"):
    """Nube de pensamiento centrada en (x, y) con burbujitas hacia `head`."""
    if k <= 0.01:
        return
    w, h = w * k, h * k
    n = 11
    for off, col in ((5, shade), (0, fill)):
        for i in range(n):
            a = 2 * math.pi * i / n
            p.circle(x + math.cos(a) * w * 0.42 + off, y + math.sin(a) * h * 0.38 + off,
                     min(w, h) * 0.24, col)
        p.ellipse(x + off, y + off, w * 0.46, h * 0.42, col)
        hx, hy = head
        for j, r in enumerate((16, 11, 7)):
            f = 0.45 + j * 0.2
            bx, by = lerp(x, hx, f), lerp(y + h * 0.35, hy, f)
            p.circle(bx + off, by + off, r * k, col)


def heart(p, x, y, r, color=PINK):
    if r <= 0.5:
        return
    p.circle(x - r * 0.5, y - r * 0.2, r * 0.58, color)
    p.circle(x + r * 0.5, y - r * 0.2, r * 0.58, color)
    p.poly([(x - r * 1.05, y + r * 0.05), (x + r * 1.05, y + r * 0.05), (x, y + r * 1.15)], color)


def elephant(p, x, y, s, t, hat=False, dance=False):
    bob = math.sin(t * 8) * 8 * s if dance else 0
    tilt = math.sin(t * 8) * 10 * s if dance else 0
    g, gd = "#9aa1aa", "#7f8690"
    for dx in (-38, -14, 14, 38):                                   # patas
        lift = (12 * s if (dx > 0) == (math.sin(t * 8) > 0) else 0) if dance else 0
        p.rect(x + dx * s - 9 * s, y + 10 * s, x + dx * s + 9 * s, y + 52 * s - lift, gd, radius=5 * s)
    p.ellipse(x, y + bob, 62 * s, 42 * s, g)                         # cuerpo
    hx, hy = x + 56 * s + tilt, y - 22 * s + bob
    p.ellipse(hx - 16 * s, hy + 2 * s, 24 * s, 30 * s, gd)           # oreja
    p.circle(hx, hy, 30 * s, g)
    p.line([(hx + 22 * s, hy + 6 * s), (hx + 40 * s, hy + 30 * s), (hx + 52 * s, hy + 20 * s)], g, 14 * s)
    p.circle(hx + 8 * s, hy - 6 * s, 5 * s, "#2a2a2a")
    p.line([(x - 60 * s, y - 4 * s + bob), (x - 76 * s, y + 10 * s + bob)], gd, 5 * s)
    if hat:
        p.rect(hx - 22 * s, hy - 34 * s, hx + 22 * s, hy - 28 * s, "#2a2a2a")
        p.rect(hx - 14 * s, hy - 74 * s, hx + 14 * s, hy - 30 * s, "#2a2a2a")
        p.rect(hx - 14 * s, hy - 42 * s, hx + 14 * s, hy - 34 * s, "#b05a4f")


def fireworks(p, x, y, t, s=1.0):
    cols = ["#e0c15a", PINK, "#8fb3d9", "#9cc29a"]
    for i in range(4):
        ph = (t * 0.9 + i / 4) % 1
        cx, cy = x + (i - 1.5) * 60 * s, y + ((i * 37) % 3 - 1) * 25 * s
        rr = (12 + ph * 46) * s
        for a in range(10):
            ang = 2 * math.pi * a / 10
            p.line([(cx + math.cos(ang) * rr * 0.55, cy + math.sin(ang) * rr * 0.55),
                    (cx + math.cos(ang) * rr, cy + math.sin(ang) * rr)], cols[i], 4 * s)


def chalk_text(p, x, y, s, size, k=1.0):
    """Texto de tiza que se escribe letra a letra (k = progreso)."""
    n = int(len(s) * clamp(k))
    if n:
        p.text(x, y, s[:n], size, fill=CHALK, anchor="lm")


def classroom(p):
    p.rect(0, 0, 1280, 720, "#e6e0d4")
    p.rect(0, 0, 1280, 40, "#d9d2c4")
    props.wood_floor(p, 520)
    p.rect(0, 500, 1280, 522, "#cfc6b5")
    p.rect(70, 90, 700, 340, "#8a6a4a", radius=6)                    # pizarrón
    p.rect(84, 104, 686, 326, "#3e5446")
    chalk_text(p, 120, 160, "x² + 3x = 10", 28)
    chalk_text(p, 120, 220, "y = 2x - 1", 28)
    p.rect(110, 330, 300, 342, "#b9b1a2")
    p.rect(900, 70, 1220, 390, "#d0c8b8", radius=6)                  # ventana
    p.vgradient(914, 84, 1206, 376, "#a9c9de", "#e7eef0", 12)
    p.circle(1010, 330, 60, "#9cb98e")
    p.circle(1090, 320, 75, "#8fae83")
    p.rect(1054, 84, 1066, 376, "#d0c8b8")
    p.rect(914, 225, 1206, 235, "#d0c8b8")
    props.wall_clock(p, 790, 120, 34)


def desk(p, x, y, s=1.0):
    p.line([(x - 70 * s, y), (x - 70 * s, y + 110 * s)], "#6b5a48", 8 * s)
    p.line([(x + 70 * s, y), (x + 70 * s, y + 110 * s)], "#6b5a48", 8 * s)
    p.rect(x - 95 * s, y - 12 * s, x + 95 * s, y + 8 * s, "#b08a5e", radius=4 * s)
    p.rect(x - 90 * s, y + 8 * s, x + 90 * s, y + 40 * s, "#9b7a52", radius=3 * s)


def yard(p):
    p.vgradient(0, 0, 1280, 420, "#a9c9de", "#e4eef2", 16)
    p.rect(0, 300, 1280, 330, "#c9bfae")                              # barda
    for x in range(0, 1280, 64):
        p.rect(x, 250, x + 10, 330, "#b5ab9a")
    p.rect(0, 330, 1280, 720, "#c7bda8")                              # patio
    for x in range(-200, 1400, 160):
        p.line([(x, 330), (x - 120, 720)], "#bcb29c", 3, rounded=False)
    p.rect(1060, 120, 1090, 340, "#7d6247")                           # árbol
    for dx, dy, r in ((-60, 0, 80), (40, -30, 90), (0, -90, 80), (90, 40, 60)):
        p.circle(1075 + dx, 130 + dy, r, "#8fae83")
    p.rect(330, 470, 950, 486, "#8a6a4a", radius=4)                   # respaldo de la banca


def bench_front(p):
    p.rect(330, 560, 950, 580, "#9b7a52", radius=4)
    for x in (360, 920):
        p.line([(x, 580), (x, 660)], "#6b5a48", 10)


def street_bg(p):
    from src.scenes.street import Street
    Street.background(None, p)


BGS = {"bedroom": props.bedroom, "kitchen": props.kitchen, "class": classroom, "yard": yard,
       "living": props.living_room, "street": street_bg}


def thought_content(p, kind, x, y, t, k, text=None):
    """Dibuja el contenido dentro de una nube centrada en (x, y)."""
    if k < 0.6:
        return
    if kind == "elephant":
        elephant(p, x - 20, y - 5, 0.8, t)
    elif kind == "hat":
        elephant(p, x - 20, y + 5, 0.75, t, hat=True, dance=True)
        music_notes(p, x + 70, y + 60, t, n=2)
    elif kind == "heart":
        heart(p, x, y - 10, 34 + 4 * math.sin(t * 6))
    elif kind == "crush":
        draw_head(p, x - 30, y, 42, hair="long", eyes="happy", mouth="smile")
        heart(p, x + 60, y - 25, 20 + 3 * math.sin(t * 6))
    elif kind == "notes":
        for i in range(4):
            nx = x - 90 + i * 55
            ny = y + 15 + math.sin(t * 9 + i) * 18
            p.ellipse(nx, ny, 12, 9, "#4f6382")
            p.line([(nx + 11, ny), (nx + 11, ny - 42)], "#4f6382", 4)
            p.line([(nx + 11, ny - 42), (nx + 28, ny - 32)], "#4f6382", 4)
    elif kind == "fireworks":
        fireworks(p, x, y, t, 0.8)
    elif kind == "rehearse":
        p.rect(x - 110, y - 60, x - 10, y + 60, "#cfe0ec", outline="#8a6a4a", width=4, radius=8)
        draw_head(p, x - 60, y, 30, eyes="happy", mouth="smile")
        p.text(x + 55, y - 5, "¡Hola!", 26, fill="#2a2a2a")
        p.text(x + 55, y + 30, "x 8", 20, fill="#8a8f96")
    elif kind == "bang":
        p.text(x, y, "!!", 64, fill="#b05a4f")
    if text:
        p.text(x, y + (0 if kind in (None, "text") else 60), text, 24, fill="#2a2a2a")


# ------------------------------------------------------------------ mañana
class News(Scene):
    """El móvil con la noticia: todos pueden oír los pensamientos."""
    bg_color = "#c9cdd2"

    def draw(self, p, t, u):
        sh = math.sin(t * 60) * 5 if u < 0.1 else 0
        x0, y0, x1, y1 = 470 + sh, 40, 810 + sh, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.rect(x0 + 14, y0 + 14, x1 - 14, y1, "#f2f0ea", radius=30)
        p.rect(x0 + 14, y0 + 14, x1 - 14, y0 + 90, "#4f6382", radius=30)
        p.text((x0 + x1) / 2, y0 + 60, "Noticias", 26, fill="#ffffff")
        k = ease(seg(u, 0.08, 0.2))
        if k:
            p.rect(x0 + 34, y0 + 120, x0 + 34 + 200 * k, y0 + 160, "#b05a4f", radius=8)
            if k > 0.9:
                p.text(x0 + 134, y0 + 140, "ÚLTIMA HORA", 18, fill="#ffffff")
        lines = ["Desde hoy, todos", "pueden escuchar", "los pensamientos", "de los demás."]
        for i, ln in enumerate(lines):
            if u > 0.3 + i * 0.08:
                p.text(x0 + 40, y0 + 200 + i * 44, ln, 26, fill="#2a2a2a", anchor="lm")
        if u > 0.65:
            for i in range(3):
                head = (x0 + 110 + i * 60, y0 + 520)
                draw_head(p, head[0], head[1], 22, hair="curly" if i != 1 else "long", eyes="wide")
                think(p, head[0] + 10, head[1] - 70, 60, 46, head, ease(seg(u, 0.65 + i * 0.05, 0.75 + i * 0.05)))
        p.circle(x1 - 10, 600, 26, "#0d0d0d")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, u), cx=640, cy=380)

    def cues(self):
        return [("buzz", 0.0), ("pop", 0.1 * self.dur)] + [("pop", (0.65 + i * 0.05) * self.dur) for i in range(3)]


class Think(Scene):
    """
    Primer plano de un personaje con nube de pensamiento o globo de diálogo.
    opts: who (you/crush/tono), bg, expr, content, bubble (texto), speech (texto).
    """

    def focus(self):
        return (660, 340)

    EXPR = {
        "laugh": dict(eyes="happy", mouth="smile"),
        "wide": dict(eyes="wide", brows=True, mouth="o"),
        "worried": dict(eyes="open", brows=True, look=(0, 0.7)),
        "dreamy": dict(eyes="happy", mouth="smile"),
        "panic": dict(eyes="wide", brows=True, mouth="o", look=(0.3, -0.3)),
        "envy": dict(eyes="smirk", look=(-1, 0)),
        "smile": dict(eyes="happy", mouth="smile"),
        "plain": dict(eyes="open"),
    }

    def background(self, p):
        BGS[self.opts.get("bg", "bedroom")](p)

    def draw(self, p, t, u):
        who = self.opts.get("who", "you")
        e = dict(self.EXPR[self.opts.get("expr", "plain")])
        if self.opts.get("expr") in ("plain", "worried", "envy"):
            e["blink"] = self.blink_at(t, 2.3)
        f = {"you": you, "crush": crush, "tono": lambda *a, **k: tono(*a, headband=None, **k)}[who]
        if self.opts.get("bg") == "party" and who in ("you", "crush"):
            from src.scenes.party import her, me
            f = (lambda *a, **k: me(*a, stained=True, **k)) if who == "you" else her
        if self.opts.get("outfit") == "dino" and who == "you":
            from src.scenes.sleepover import dino
            f = dino
        elif self.opts.get("outfit") == "pj" and who == "crush":
            from src.scenes.night import her_pj
            f = her_pj
        x = 430
        if self.opts.get("expr") == "panic":
            x += math.sin(t * 45) * 4
        f(p, x, 900, 1.9, **e)
        head = (x + 60, 900 - (180 + 46 * 0.85) * 1.9 - 60)
        k = ease(seg(u, 0.12, 0.25))
        if self.opts.get("speech"):
            if k > 0.5:
                bubble(p, 880, 170, self.opts["speech"], 26, tail=(-60, 40))
            return
        content = self.opts.get("content")
        if content or self.opts.get("bubble"):
            think(p, 900, 220, 520, 300, head, k)
            thought_content(p, content, 900, 220 - (25 if self.opts.get("bubble") and content else 0),
                            t, k, self.opts.get("bubble"))

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        c = [("pop", 0.12 * self.dur)]
        if self.opts.get("expr") == "panic":
            c.append(("whoosh", 0.0))
        return c


class KitchenTono(Scene):
    """Cocina: piensas en tu cereal; mode=reply: Toño te contesta."""

    def background(self, p):
        props.kitchen(p)
        props.fridge(p)

    def draw(self, p, t, u):
        reply = self.mode == "reply"
        h = tono(p, 420, 640, 1.2, arms="hold", headband=None,
                 eyes="smirk" if reply else "open", look=(1 if reply else 0, 0.6 if not reply else 0),
                 mouth="smile" if reply else None)
        bx, by = (h["L"][0] + h["R"][0]) / 2, h["L"][1] + 8
        p.ellipse(bx, by, 44, 14, "#e8e8e4")
        p.rect(bx - 44, by, bx + 44, by + 26, "#4f6382", radius=12)
        p.line([(bx + 10, by - 4), (bx + 30, by - 50 - 10 * abs(math.sin(t * 4)))], "#8a8f96", 4)
        you(p, 860, 640, 1.2, eyes="wide" if reply and u > 0.4 else "open", look=(-1, 0),
            brows=reply and u > 0.4, mouth="o" if reply and u > 0.4 else None,
            blink=0 if reply else self.blink_at(t, 2.0))
        head = (860, 640 - (180 + 46 * 0.85) * 1.2 - 50)
        if not reply:
            k = ease(seg(u, 0.15, 0.3))
            think(p, 900, 160, 380, 200, head, k)
            if k > 0.6:
                p.ellipse(840, 160, 50, 16, "#e8e8e4")
                p.rect(790, 160, 890, 190, "#4f6382", radius=12)
                for i in range(5):
                    p.circle(810 + i * 15, 154, 6, "#d1a24a")
                p.text(980, 165, "¿Y mi cereal?", 22, fill="#2a2a2a")
        elif u > 0.15:
            bubble(p, 430, 150, "Sí, me lo comí.", 26, tail=(-10, 40))

    def camera(self, t, u):
        return dict(zoom=lerp(1.12, 1.2, u), cx=640, cy=350)

    def cues(self):
        return [("pop", 0.15 * self.dur)] + ([("tick", 0.4 * self.dur)] if self.mode == "reply" else [])


def dog(p, x, y, s, t):
    c, cd = "#a07a55", "#7d5c3e"
    ph = t * 10
    for i, dx in enumerate((-28, -12, 18, 32)):
        sw = math.sin(ph + i * 1.6) * 8 * s
        p.line([(x + dx * s, y - 22 * s), (x + dx * s + sw, y)], cd, 7 * s)
    p.ellipse(x, y - 34 * s, 45 * s, 22 * s, c)
    p.circle(x + 46 * s, y - 52 * s, 20 * s, c)
    p.ellipse(x + 64 * s, y - 46 * s, 12 * s, 8 * s, c)
    p.ellipse(x + 38 * s, y - 50 * s, 8 * s, 15 * s, cd)
    p.circle(x + 52 * s, y - 58 * s, 3.5 * s, "#2a2a2a")
    wag = math.sin(t * 14) * 12 * s
    p.line([(x - 42 * s, y - 40 * s), (x - 60 * s, y - 60 * s + wag)], c, 6 * s)


class StreetThoughts(Scene):
    """En la calle todos piensan en voz alta; mode=dog: el perro solo piensa en ardillas."""

    def background(self, p):
        street_bg(p)

    def draw(self, p, t, u):
        if self.mode == "dog":
            dog(p, 560, 640, 2.4, t)
            head = (560 + 46 * 2.4, 640 - 52 * 2.4 - 40)
            k = ease(seg(u, 0.1, 0.22))
            think(p, 880, 190, 460, 260, head, k)
            if k > 0.6:
                for i, w in enumerate(("¡ardilla!", "¡ardilla!", "¡ARDILLA!")):
                    if u > 0.2 + i * 0.12:
                        p.text(880 + (i - 1) * 20, 130 + i * 55, w, 24 + i * 6, fill="#2a2a2a")
            return
        mx = lerp(120, 560, u)
        draw_character(p, mx, 590, 0.85, phase=t * 2 * math.pi, shirt="#7d8c6a", pants="#5a5f66",
                       hair="short", eyes="open", look=(1, 0))
        p.line([(mx + 40, 490), (mx + 110, 560)], "#b05a4f", 3)
        dog(p, mx + 140, 590, 0.9, t)
        nx = lerp(1250, 760, u)
        draw_character(p, nx, 590, 0.85, phase=t * 2 * math.pi * 1.6, run=True, shirt="#c9a27a",
                       pants="#6b7280", hair="long", eyes="wide", look=(-1, 0))
        k1, k2 = ease(seg(u, 0.25, 0.35)), ease(seg(u, 0.55, 0.65))
        think(p, mx + 20, 230, 280, 150, (mx, 400), k1)
        if k1 > 0.6:
            p.text(mx + 20, 230, "¿Qué almuerzo?", 20, fill="#2a2a2a")
        think(p, nx, 200, 250, 140, (nx, 400), k2)
        if k2 > 0.6:
            p.text(nx, 200, "¡Voy tarde!", 22, fill="#2a2a2a")

    def camera(self, t, u):
        if self.mode == "dog":
            return dict(zoom=1.0)
        return dict(zoom=1.05, cx=lerp(600, 680, u))

    def cues(self):
        if self.mode == "dog":
            return [("pop", 0.1 * self.dur)] + [("tick", (0.2 + i * 0.12) * self.dur) for i in range(3)]
        return [("pop", 0.25 * self.dur), ("pop", 0.55 * self.dur)] + \
            [("step", k * 0.5) for k in range(int(self.dur / 0.5))]


class HeartCard(Scene):
    """Rótulo con corazón que late (p. ej. «Hoy vas a ver a tu crush.»)."""
    bg_color = "#2f3b52"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#34425c", "#232d40", 30)

    def draw(self, p, t, u):
        beat = 1 + 0.12 * max(0, math.sin(t * 2 * math.pi * 1.3)) ** 8
        heart(p, 640, 250, 70 * beat * ease(seg(u, 0.0, 0.15)) + 1, PINK)
        k = ease(seg(t, self.vt - 0.1, self.vt + 0.3))
        if k > 0:
            p.text(640, 480, self.beat.text or "", 30 + 14 * k, fill="#f2f0ea")

    def cues(self):
        return [("tick", k / 1.3) for k in range(int(self.dur * 1.3))]


# ------------------------------------------------------------------ salón de clase
class ClassWide(Scene):
    """Llegas al salón; ella está sentada junto a la ventana."""

    def background(self, p):
        classroom(p)

    def draw(self, p, t, u):
        for x in (300, 620):
            desk(p, x, 560, 1.0)
        crush(p, 1040, 640, 1.0, sit=True, arms="hold", look=(1, -0.2), blink=self.blink_at(t, 2.8))
        desk(p, 1040, 560, 1.0)
        x = lerp(-80, 470, ease(seg(u, 0.05, 0.55)))
        walking = 0.05 < u < 0.55
        you(p, x, 660, 1.05, phase=t * 2 * math.pi * 1.2 if walking else None,
            eyes="open" if u < 0.6 else "wide", look=(1, 0), brows=u > 0.6)
        if u > 0.6:
            heart(p, x + 50, 360 - 20 * math.sin(t * 3), 14 + 4 * math.sin(t * 8))

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.1, u), cx=lerp(560, 760, ease(u)), cy=380)

    def cues(self):
        return [("step", 0.05 * self.dur + k * 0.42) for k in range(int(0.5 * self.dur / 0.42))]


class CrushClose(Scene):
    """Primer plano de ella junto a la ventana; mode=smile: sonríe sin mirarte."""

    def background(self, p):
        classroom(p)
        p.poly([(900, 70), (1220, 70), (700, 720), (360, 720)], "#ece6d6")   # rayo de luz

    def draw(self, p, t, u):
        smile = self.mode == "smile" and u > 0.3
        crush(p, 640, 900, 1.9, look=(1, -0.2), blink=0 if smile else self.blink_at(t, 2.6),
              eyes="happy" if smile else "open", mouth="smile" if smile else None)
        for i in range(5):                                             # brillitos en el pelo
            ph = (t * 0.7 + i / 5) % 1
            r = 6 * math.sin(ph * math.pi)
            sx, sy = 560 + i * 45, 210 + (i % 2) * 40
            p.poly([(sx, sy - r * 2), (sx + r * 0.5, sy), (sx, sy + r * 2), (sx - r * 0.5, sy)], "#f3e3a8")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.1, u), cx=640, cy=360)

    def cues(self):
        return [("sparkle", 0.2 * self.dur)]


class CrushTurn(Scene):
    """Ella voltea despacio: lo escuchó. Y luego todo el salón."""

    def background(self, p):
        classroom(p)

    def draw(self, p, t, u):
        k = ease(seg(u, 0.1, 0.3))
        crush(p, 640, 900, 1.9, look=(lerp(1, -1, k), 0), eyes="wide" if k > 0.9 else "open",
              brows=k > 0.9)
        if u > 0.55:
            for x, side in ((150, 1), (1130, -1)):
                kk = ease(seg(u, 0.55, 0.65))
                draw_head(p, x, 720 - 60 * kk, 110, hair="short" if side > 0 else "curly",
                          eyes="wide", look=(side * 0.6, -0.4))

    def camera(self, t, u):
        z = lerp(1.0, 1.25, ease(seg(u, 0.1, 0.35)))
        if u > 0.55:
            z = 1.0
        return dict(zoom=z, cx=640, cy=330 if u <= 0.55 else 360)

    def cues(self):
        return [("whoosh", 0.1 * self.dur), ("tick", 0.3 * self.dur), ("pop", 0.55 * self.dur)]


class ClassSit(Scene):
    """Sentado en tu pupitre con la nube de pensamiento (mode = contenido)."""

    def background(self, p):
        classroom(p)

    def draw(self, p, t, u):
        hat = self.mode == "hat"
        crush(p, 1010, 700, 1.15, sit=True, arms="hold",
              eyes="happy" if hat else ("open" if self.mode != "elephant" else "wide"),
              look=(-1, -0.6), mouth="smile" if hat else None, blink=0 if hat else self.blink_at(t, 2.4))
        desk(p, 1010, 600, 1.15)
        e = dict(eyes="wide", brows=True) if self.mode in ("nothing", "hat") else \
            dict(eyes="open", look=(0.3, -1)) if self.mode == "elephant" else dict(eyes="happy", mouth="smile")
        you(p, 380, 700, 1.15, sit=True, arms="hold", **e)
        desk(p, 380, 600, 1.15)
        head = (400, 700 - (137 + 46 * 0.85) * 1.15 - 60)
        k = ease(seg(u, 0.1, 0.22))
        think(p, 640, 210, 470, 280, head, k)
        if k > 0.6:
            if self.mode == "nothing":
                for i in range(3):
                    if u > 0.25 + i * 0.15:
                        p.text(640, 150 + i * 55, "no pienses nada", 22 + i * 3, fill="#2a2a2a")
            else:
                thought_content(p, {"elephant": "elephant", "hat": "hat", "rehearse": "rehearse"}[self.mode],
                                640, 220, t, k)

    def camera(self, t, u):
        return dict(zoom=lerp(1.08, 1.15, u), cx=640, cy=340)

    def cues(self):
        c = [("pop", 0.1 * self.dur)]
        if self.mode == "nothing":
            c += [("tick", (0.25 + i * 0.15) * self.dur) for i in range(3)]
        if self.mode == "hat":
            c.append(("sparkle", 0.15 * self.dur))
        return c


class CrushLaugh(Scene):
    """Ella se tapa la boca; los hombros le tiemblan de risa."""

    def background(self, p):
        classroom(p)

    def draw(self, p, t, u):
        jx = math.sin(t * 30) * 3 if u > 0.3 else 0
        crush(p, 600 + jx, 900, 1.9, arms="mouth", eyes="happy" if u > 0.2 else "open", look=(-1, 0))
        think(p, 1060, 170, 300, 200, (1280, 300), 1.0)
        elephant(p, 1040, 175, 0.55, t, hat=True, dance=True)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.05, u))

    def cues(self):
        return [("tick", 0.3 * self.dur + k * 0.15) for k in range(5)]


class Board(Scene):
    """Pizarrón: dos más dos, cuatro; cuatro más cuatro, ocho."""
    bg_color = "#3e5446"

    def background(self, p):
        p.rect(0, 0, 1280, 720, "#8a6a4a")
        p.rect(30, 30, 1250, 690, "#3e5446")
        p.rect(80, 660, 400, 690, "#b9b1a2")

    def draw(self, p, t, u):
        chalk_text(p, 160, 220, "2 + 2 = 4", 90, seg(u, 0.3, 0.45))
        chalk_text(p, 160, 420, "4 + 4 = 8", 90, seg(u, 0.62, 0.77))
        if u > 0.8:
            p.ellipse(800, 420, 60, 70, None, outline=CHALK, width=5)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, u))

    def cues(self):
        return [("tick", (0.3 + 0.03 * i) * self.dur) for i in range(5)] + \
               [("tick", (0.62 + 0.03 * i) * self.dur) for i in range(5)]


# ------------------------------------------------------------------ recreo
class Yard(Scene):
    """Recreo en la banca. mode: None (Toño no piensa nada), approach, ask, talk, same."""

    def background(self, p):
        yard(p)

    def draw(self, p, t, u):
        m = self.mode
        if m in ("talk", "same"):
            you(p, 520, 660, 1.1, sit=True, arms="hold", eyes="happy", mouth="smile", look=(1, 0))
            crush(p, 760, 660, 1.1, sit=True, arms="hold", eyes="happy" if (t % 2.4) > 1.2 else "open",
                  mouth="smile", look=(-1, 0))
            bench_front(p)
            if m == "talk":
                icons = ["notes", "tv", "heart", "star"]
                for j, (x, side) in enumerate(((430, -1), (850, 1))):
                    i = int(t / 1.6 + j * 0.5) % 4
                    k = ease(((t / 1.6 + j * 0.5) % 1) / 0.25)
                    bubble(p, x, 170, " " * 6, 24, tail=(-side * 30, 40)) if k > 0.5 else None
                    if k > 0.5:
                        ic = icons[i]
                        if ic == "notes":
                            p.ellipse(x - 10, 178, 10, 8, "#4f6382")
                            p.line([(x, 178), (x, 148)], "#4f6382", 4)
                        elif ic == "tv":
                            p.rect(x - 24, 152, x + 24, 186, "#4f6382", radius=4)
                        elif ic == "heart":
                            heart(p, x, 165, 16)
                        else:
                            p.text(x, 170, "★", 34, fill="#d1a24a")
            else:
                k = ease(seg(u, 0.1, 0.25))
                bubble(p, 640, 120, "Me caes bien.", 24) if k > 0.5 else None
                for x, side in ((430, -1), (850, 1)):
                    think(p, x, 290, 300, 150, (x - side * 10 + (90 if side < 0 else -90), 460), k)
                    if k > 0.6:
                        p.text(x, 290, "Me caes bien.", 22, fill="#2a2a2a")
            return
        tono(p, 400, 660, 1.1, sit=True, arms="hold", headband=None, eyes="open", look=(0, -0.2),
             blink=self.blink_at(t, 1.6))
        e = dict(eyes="smirk", look=(-1, 0)) if m is None else \
            dict(eyes="wide", brows=True, look=(1, 0)) if m == "approach" else \
            dict(eyes="wide", brows=True, mouth="o", look=(1, -0.3))
        you(p, 640, 660, 1.1, sit=True, arms="hold", **e)
        bench_front(p)
        if m is None:
            k = ease(seg(u, 0.15, 0.3))
            think(p, 340, 200, 260, 170, (400, 380), k)
            if k > 0.9 and u > 0.55:
                p.text(340, 200, ". . .", 26, fill="#9aa1aa")
        if m in ("approach", "ask"):
            x = lerp(1350, 900, ease(seg(u, 0.0, 0.7))) if m == "approach" else 900
            walking = m == "approach" and u < 0.7
            crush(p, x, 690, 1.15, phase=t * 2 * math.pi * 1.1 if walking else None, look=(-1, 0),
                  eyes="open" if m == "approach" else "happy", mouth="smile" if m == "ask" else None,
                  blink=self.blink_at(t, 2.4) if m == "approach" else 0)
            if m == "approach" and u > 0.3:
                heart(p, 640 + 70, 330, 14 + 8 * abs(math.sin(t * 9)))
            if m == "ask":
                think(p, 640, 230, 300, 150, (650, 400), 1 - ease(seg(u, 0.0, 0.25)))
                if u < 0.15:
                    thought_content(p, "notes", 640, 230, t, 1)
                if u > 0.2:
                    bubble(p, 960, 130, "¿Esa canción también te gusta?", 22, tail=(-40, 40))

    def camera(self, t, u):
        if self.mode == "approach":
            return dict(zoom=lerp(1.05, 1.12, u), cx=lerp(700, 760, u), cy=380)
        return dict(zoom=lerp(1.08, 1.14, u), cx=640, cy=370)

    def cues(self):
        if self.mode is None:
            return [("pop", 0.15 * self.dur), ("crickets", 0.45 * self.dur)]
        if self.mode == "approach":
            return [("step", k * 0.45) for k in range(int(0.7 * self.dur / 0.45))]
        if self.mode == "ask":
            return [("pop", 0.2 * self.dur)]
        if self.mode == "same":
            return [("sparkle", 0.1 * self.dur)]
        return [("pop", k * 1.6) for k in range(int(self.dur / 1.6))]


# ------------------------------------------------------------------ salida
class WalkTogether(Scene):
    """Caminan juntos; mode=hand: en la esquina piensas en tomarle la mano."""

    def background(self, p):
        street_bg(p)

    def draw(self, p, t, u):
        if self.mode == "hand":
            heard = u > 0.5
            you(p, 520, 620, 1.2, eyes="wide" if heard else "open", brows=heard, look=(1, 0),
                mouth="o" if heard else None)
            crush(p, 760, 620, 1.2, look=(-0.6, -1) if u < 0.7 else (-1, 0),
                  eyes="open" if u < 0.7 else "happy", mouth="smile" if u > 0.7 else None)
            k = ease(seg(u, 0.08, 0.2))
            think(p, 470, 170, 420, 180, (520, 330), k)
            if k > 0.6:
                p.text(470, 170, "¿Y si le tomo la mano?", 22, fill="#2a2a2a")
            return
        x0 = lerp(-60, 1100, u)
        ph = t * 2 * math.pi * 1.1
        you(p, x0, 590, 0.85, phase=ph, eyes="happy" if (t % 3) < 1.5 else "open", look=(1, 0),
            mouth="smile")
        crush(p, x0 + 110, 590, 0.85, phase=ph + 1.3, look=(-1, 0), eyes="happy", mouth="smile")

    def camera(self, t, u):
        if self.mode == "hand":
            return dict(zoom=lerp(1.1, 1.2, u), cx=640, cy=340)
        return dict(zoom=1.05, cx=lerp(560, 720, u))

    def cues(self):
        if self.mode == "hand":
            return [("pop", 0.08 * self.dur), ("tick", 0.5 * self.dur)]
        return [("ding", 0.0), ("ding", 0.25)] + [("step", 0.4 + k * 0.45) for k in range(int(self.dur / 0.45) - 1)]


class Hands(Scene):
    """Primer plano: su mano toma la tuya primero."""
    bg_color = "#e9b48a"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#e9b48a", "#f4d8b4", 30)
        p.circle(640, 640, 220, "#f3cf8f")

    def draw(self, p, t, u):
        k = ease(seg(u, 0.2, 0.6))
        hx_c = lerp(1300, 700, k)                                       # su mano (derecha)
        p.line([(1400, 520), (hx_c + 60, 430), (hx_c, 380)], "#0d0d0d", 34)
        p.line([(1400, 520), (hx_c + 160, 470)], CRUSH_TOP, 70)
        hx_y = lerp(-20, 600, ease(seg(u, 0.1, 0.5)))                   # tu mano (izquierda)
        p.line([(-120, 520), (hx_y - 60, 430), (hx_y, 390)], "#0d0d0d", 34)
        p.line([(-120, 520), (hx_y - 160, 470)], "#a7acb3", 70)
        p.ellipse(hx_y, 390, 40, 30, "#0d0d0d")
        p.ellipse(hx_c, 380, 40, 30, "#0d0d0d")
        if u > 0.6:
            for i in range(5):
                ph = (t * 0.6 + i / 5) % 1
                heart(p, 560 + i * 45, 300 - ph * 220, 12 * (1 - ph) + 3)

    def cues(self):
        return [("sparkle", 0.6 * self.dur)]


class SunsetDuo(Scene):
    """Los dos de espaldas frente al atardecer; mode=fireworks: fuegos en la cabeza."""
    bg_color = "#e9a46a"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#e9a46a", "#f4d3a8", 30)
        p.circle(640, 430, 100, "#f7d37a")
        x = 0
        for i in range(12):
            w = 90 + (i * 37) % 60
            h = 160 + (i * 53) % 160
            p.rect(x, 720 - h, x + w, 720, "#6d4a54" if i % 2 else "#5e3f4a")
            for wy in range(720 - h + 20, 700, 45):
                for wx in range(int(x) + 12, int(x + w) - 20, 30):
                    if (wx + wy + i) % 3 == 0:
                        p.rect(wx, wy, wx + 14, wy + 20, "#f2c46e")
            x += w
        p.rect(0, 600, 1280, 720, "#4a3540")

    def draw(self, p, t, u):
        for i in range(3):
            bx = (t * 40 + i * 300) % 1400 - 60
            p.arc(bx, 150 + i * 30, 12, 8, 200, 340, "#5e3f4a", 3)
            p.arc(bx + 22, 150 + i * 30, 12, 8, 200, 340, "#5e3f4a", 3)
        for x, top, hair in ((520, "#7d7f84", "curly"), (760, "#8a6a74", "long")):
            p.rect(x - 95, 620, x + 95, 780, top, radius=50)
            draw_head(p, x, 540, 95, back=True, hair=hair)
        p.line([(610, 700), (670, 700)], "#0d0d0d", 22)
        if self.mode == "fireworks":
            k = ease(seg(u, 0.15, 0.3))
            think(p, 640, 200, 520, 260, (560, 420), k)
            if k > 0.6:
                fireworks(p, 640, 200, t, 0.9)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        if self.mode == "fireworks":
            return [("pop", 0.15 * self.dur), ("sparkle", 0.3 * self.dur), ("sparkle", 0.6 * self.dur)]
        return [("birds", 0.3)]


# ------------------------------------------------------------------ casa / noche
class HomeTono(Scene):
    """Llegas flotando; Toño te mira desde el sofá (mode=think: lo sabe)."""

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        think_ = self.mode == "think"
        tono(p, 520, 500, 1.0, sit=True, arms="hold", headband=None,
             eyes="smirk" if think_ else "open", look=(1, 0), mouth="smile" if think_ else None,
             blink=0 if think_ else self.blink_at(t, 2.0))
        p.rect(440, 465, 620, 520, "#8e959e", radius=14)
        x = lerp(1100, 840, ease(seg(u, 0.0, 0.5))) if not think_ else 840
        fl = math.sin(t * 3) * 10
        you(p, x, 600 - 25 - fl, 1.0, phase=t * 2 * math.pi * 0.8 if not think_ and u < 0.5 else None,
            eyes="happy", mouth="smile", look=(-1, 0))
        for i in range(3):
            ph = (t * 0.5 + i / 3) % 1
            heart(p, x - 30 + i * 30, 360 - ph * 120, 10 * (1 - ph) + 2)
        if think_:
            k = ease(seg(u, 0.15, 0.3))
            think(p, 380, 190, 280, 170, (520, 330), k)
            if k > 0.6:
                heart(p, 340, 185, 22)
                p.text(420, 190, "uy…", 26, fill="#2a2a2a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.3, 1.38, u), cx=660, cy=350)

    def cues(self):
        return [("pop", 0.15 * self.dur)] if self.mode == "think" else [("sparkle", 0.1 * self.dur)]


class BedThink(Scene):
    """De noche en la cama, pensando en ella."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        y = HEAD_Y + self.breathe(t)
        draw_head(p, HEAD_X, y, HEAD_R, eyes="open" if u < 0.4 else "happy", look=(0.3, -1),
                  mouth="smile" if u >= 0.4 else None)
        props.bed_blanket(p, 448)
        k = ease(seg(u, 0.2, 0.35))
        think(p, HEAD_X + 120, HEAD_Y - 95, 170, 110, (HEAD_X + 20, HEAD_Y - 40), k)
        if k > 0.6:
            draw_head(p, HEAD_X + 105, HEAD_Y - 95, 22, hair="long", eyes="happy", mouth="smile")
            heart(p, HEAD_X + 150, HEAD_Y - 105, 10)

    def camera(self, t, u):
        return dict(zoom=lerp(2.0, 2.15, u), cx=HEAD_X + 60, cy=HEAD_Y - 20)

    def cues(self):
        return [("crickets", 0.0), ("pop", 0.2 * self.dur)]


class ChatCrush(Scene):
    """El móvil de noche: mensaje de ella (mode=read: el texto completo)."""
    bg_color = "#141a26"

    def draw(self, p, t, u):
        sh = math.sin(t * 60) * 5 if self.mode != "read" and u < 0.15 else 0
        x0, y0, x1, y1 = 470 + sh, 40, 810 + sh, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.vgradient(x0 + 14, y0 + 14, x1 - 14, y1, "#2a3347", "#1d2433", 20)
        p.rect(x0 + 14, y0 + 14, x1 - 14, y0 + 90, "#4a4f6a", radius=30)
        draw_head(p, x0 + 70, y0 + 55, 20, hair="long", eyes="happy")
        p.text(x0 + 105, y0 + 58, "Ella ❤", 24, fill="#ffffff", anchor="lm")
        if self.mode != "read":
            if u > 0.25:
                p.rect(x0 + 30, y0 + 130, x0 + 130, y0 + 180, "#e8e8e4", radius=20)
                for i in range(3):
                    p.circle(x0 + 55 + i * 25, y0 + 155 - 6 * max(0, math.sin(t * 8 - i)), 6, "#6b7280")
        else:
            k = ease(seg(u, 0.05, 0.15))
            if k:
                p.rect(x0 + 30, y0 + 130, x0 + 30 + 280 * k, y0 + 250, "#e8e8e4", radius=20)
                if k > 0.9:
                    lines = self.opts.get("lines", ("Ya deja de pensar en mí,", "que no me dejas", "dormir ❤"))
                    for i, ln in enumerate(lines):
                        p.text(x0 + 48, y0 + 162 + i * 34, ln, 19, fill="#2a2a2a", anchor="lm")
        p.circle(x1 - 10, 600, 26, "#0d0d0d")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=380)

    def cues(self):
        return [("pop", 0.05 * self.dur)] if self.mode == "read" else [("buzz", 0.0)]


class TonoBed(Scene):
    """Desde el otro cuarto, Toño grita: ¡Yo tampoco!"""

    def background(self, p):
        props.bedroom(p)
        p.rect(140, 120, 260, 280, "#c9784a")                         # póster de Toño
        p.text(200, 200, "10K", 34, fill="#f2f0ea")

    def draw(self, p, t, u):
        y = HEAD_Y + (math.sin(t * 40) * 2 if u > 0.15 else 0)
        draw_head(p, HEAD_X, y, HEAD_R, hair="short", eyes="wide" if u > 0.1 else "open", brows=u > 0.1,
                  mouth="o" if u > 0.1 else None, look=(0.4, -0.4))
        p.rect(HEAD_X - 160, 448, HEAD_X + 330, 560, "#c9784a", radius=14)   # cobija naranja
        if u > 0.15:
            bubble(p, HEAD_X + 210, HEAD_Y - 120, self.opts.get("say", "¡YO TAMPOCO!"),
                   self.opts.get("size", 30), tail=(-60, 40))

    def camera(self, t, u):
        sh = (math.sin(t * 50) * 4, 0) if 0.15 < u < 0.4 else (0, 0)
        return dict(zoom=lerp(1.9, 2.0, u), cx=HEAD_X + 90, cy=HEAD_Y - 20, shake=sh)

    def cues(self):
        return [("pop", 0.15 * self.dur), ("whoosh", 0.15 * self.dur)]
