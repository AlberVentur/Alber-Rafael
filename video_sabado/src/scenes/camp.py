"""
«¿Y si te quedaras atrapado en la tienda de tu crush?» con los personajes altos.

TentIn: dentro de su tienda de campaña (noche, linterna, tormenta).
CampNight: el campamento de noche (fogata, lluvia, patrulla del profesor).
CampDay: el campamento de día (llegada, armar tiendas, la mañana siguiente).
BusIn: el autobús escolar.
TallTalk: primer plano de un personaje con globo de diálogo o nube de pensamiento.
"""
import math

from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring
from src.scenes.crush import think
from src.scenes.day import bubble
from src.scenes.tall import GIRLS, draw_tall, shade
from src.scenes.tall import you_uni as you_tall

HER = dict(top="#c98aa8", pants="#8a6a9a", hair="long", hair_col="#2a1e1a", earrings=True)
TONO = dict(top="#d08a3a", pants="#4f5f7a", hair="short", hair_col="#5a3a26")
PROFE = dict(top="#5f7f6a", pants="#4a4a52", hair="short", hair_col="#8a8a8a", glasses=True, mustache=True)
FRIEND1, FRIEND2 = GIRLS[0], GIRLS[3]


def her(p, x, y, s=1.0, **kw):
    return draw_tall(p, x, y, s, **HER, **kw)


def tono(p, x, y, s=1.0, **kw):
    return draw_tall(p, x, y, s, **TONO, **kw)


def profe(p, x, y, s=1.0, **kw):
    return draw_tall(p, x, y, s * 1.08, **PROFE, **kw)


WHO = {"you": you_tall, "her": her, "tono": tono, "profe": profe}


def mix(a, b, k):
    from src.scenes.cozy import mix as _m
    return _m(a, b, k)


def flashlight(p, x, y, ang, on=True, length=300, w=90, col="#e8d890"):
    p.rect(x - 8, y - 6, x + 22, y + 6, "#2a2a30", radius=3)
    if on:
        ex, ey = x + math.cos(ang) * length, y + math.sin(ang) * length
        nx, ny = -math.sin(ang), math.cos(ang)
        p.poly([(x + 20, y), (ex + nx * w, ey + ny * w), (ex - nx * w, ey - ny * w)], shade(col, 0.8))
        p.ellipse(ex, ey, w * 0.8, w * 0.8, shade(col, 1.1))


def stars(p, n=70, y1=330, seed=7):
    r = seed
    for i in range(n):
        r = (r * 1103515245 + 12345) % 2 ** 31
        p.circle(r % 1280, (r // 1280) % y1, 1.5 + (r % 3) * 0.5, "#e8e6f0")


def pine(p, x, y, h, col):
    for k in range(3):
        w = h * (0.42 - k * 0.09)
        top = y - h + k * h * 0.22
        p.poly([(x, top), (x - w, y - k * h * 0.26), (x + w, y - k * h * 0.26)], col)
    p.rect(x - h * 0.03, y - 6, x + h * 0.03, y + h * 0.08, shade(col, 0.6))


def tent(p, x, y, w, h, col, door="closed", lights=False, t=0.0):
    """Tienda tipo A. door: closed / open."""
    p.poly([(x, y - h), (x - w / 2, y), (x + w / 2, y)], col)
    p.poly([(x, y - h), (x + w / 2, y), (x + w / 2 + w * 0.18, y - h * 0.1), (x + w * 0.16, y - h * 1.02)], shade(col, 0.75))
    if door == "open":
        p.poly([(x, y - h * 0.85), (x - w * 0.22, y), (x + w * 0.22, y)], "#1c1a22")
    else:
        p.line([(x, y - h * 0.85), (x, y)], shade(col, 0.6), 3)
    if lights:
        for i in range(6):
            k = 0.6 + 0.4 * math.sin(t * 3 + i * 1.7)
            p.circle(x - w * 0.4 + i * w * 0.16, y - h * 0.25 - math.sin(i * 0.9) * 6, 4 * k + 1,
                     ("#ffd27a", "#ff8fa3", "#8fd0ff")[i % 3])


# ------------------------------------------------------------------ fondos
def camp_night_bg(p):
    p.vgradient(0, 0, 1280, 520, "#243066", "#5a4a8a", 24)
    stars(p)
    for i in range(6):
        p.circle(1080, 110, 120 - i * 14, shade("#3a3a76", 1 + 0.07 * (i + 1)))
    p.circle(1080, 110, 40, "#f2ecd0")
    p.circle(1094, 100, 40, "#4a4888")
    for i, x in enumerate(range(-40, 1320, 90)):
        pine(p, x, 470, 260 + (i * 47) % 90, "#22404a")
    for i, x in enumerate(range(0, 1320, 130)):
        pine(p, x + 40, 520, 200 + (i * 31) % 60, "#2a5050")
    p.vgradient(0, 500, 1280, 720, "#3a5a48", "#2a4436", 10)
    for i in range(14):
        x = (i * 211) % 1280
        p.ellipse(x, 560 + (i * 37) % 140, 22, 8, "#4a6e56")


def camp_day_bg(p):
    p.vgradient(0, 0, 1280, 480, "#7a9cc8", "#cfdde8", 24)
    for cx, cy in ((220, 100), (900, 70)):
        for dx, r in ((0, 26), (30, 34), (64, 24)):
            p.circle(cx + dx, cy, r, "#eef1f4")
    for i, x in enumerate(range(-40, 1320, 90)):
        pine(p, x, 430, 240 + (i * 47) % 90, "#3f6a4e")
    p.rect(0, 400, 1280, 470, "#5a8aa8")                                      # lago
    for i in range(8):
        p.line([(80 + i * 160, 430 + (i % 2) * 14), (140 + i * 160, 430 + (i % 2) * 14)], "#9cc0d6", 3)
    p.vgradient(0, 460, 1280, 720, "#6a8a52", "#4f6e40", 10)


def tent_in_bg(p, morning=False):
    base = "#a8607a" if not morning else "#e0a890"
    p.rect(0, 0, 1280, 720, shade(base, 0.7))
    p.poly([(640, -40), (-200, 720), (1480, 720)], base)                        # paredes de la tienda
    p.line([(640, -40), (160, 720)], shade(base, 0.8), 4)
    p.line([(640, -40), (1120, 720)], shade(base, 0.8), 4)
    p.line([(640, -40), (640, 560)], shade(base, 0.85), 3)
    p.vgradient(0, 560, 1280, 720, "#6a4a7a" if not morning else "#b08a9a", "#56386a" if not morning else "#9a7488", 10)
    p.poly([(300, 650), (640, 590), (980, 650), (640, 712)], "#8a6ab8")
    p.poly([(440, 650), (640, 616), (840, 650), (640, 688)], "#c9a0d8")
    for i in range(23):                                                     # foquitos de colores
        x = 120 + i * 47
        y = 150 + abs(x - 640) * 0.55 - 40 * math.sin((x - 120) / 1040 * math.pi)
        if i:
            p.line([(x - 47, prev), (x, y)], "#3a2a3a", 2)
        prev = y
        c = ("#ffd27a", "#ff8fa3", "#8fd0ff", "#b9f59a", "#ffb36b")[i % 5]
        p.circle(x, y + 7, 10, shade(c, 0.75))
        p.circle(x, y + 7, 5, c)
    # sus cosas: peluche, mochila, bolsa de dormir
    p.rect(860, 560, 1180, 640, "#7a6ab0", radius=30)
    p.rect(860, 560, 940, 640, "#9a8ad0", radius=30)
    p.rect(120, 470, 240, 620, "#3f6a86", radius=22)
    p.rect(140, 500, 220, 540, "#4a7898", radius=10)
    for bx, by in ((1080, 520),):
        p.circle(bx, by, 40, "#e0b4c8")
        p.circle(bx, by - 54, 32, "#e0b4c8")
        for sd in (-1, 1):
            p.circle(bx + sd * 24, by - 80, 11, "#e0b4c8")
        p.circle(bx - 10, by - 58, 4, "#2a2a2a")
        p.circle(bx + 10, by - 58, 4, "#2a2a2a")


def bus_bg(p):
    p.rect(0, 0, 1280, 720, "#3a3e4a")
    p.rect(0, 90, 1280, 330, "#2a2e38")
    for wx in range(40, 1280, 300):
        p.rect(wx, 110, wx + 260, 310, "#9cc0d6", radius=16)
    p.rect(0, 330, 1280, 360, "#4a4e5a")
    p.vgradient(0, 600, 1280, 720, "#2a2a30", "#202024", 6)


BGS_TALL = {"night": camp_night_bg, "day": camp_day_bg, "tent": tent_in_bg, "bus": bus_bg,
            "morning": lambda p: tent_in_bg(p, morning=True)}


def lantern(p, x, y, t, strength=1.0):
    k = 0.92 + 0.08 * math.sin(t * 9) * math.sin(t * 3.3)
    for i in range(8):
        r = 260 * (1 - i / 8) * k
        p.circle(x, y, r, shade("#a8607a", 1 + 0.045 * (i + 1) * strength))
    p.rect(x - 14, y - 26, x + 14, y + 20, "#2a2a30", radius=5)
    p.rect(x - 10, y - 18, x + 10, y + 14, "#ffe2a0", radius=4)


def rain(p, t, n=90, col="#8a9ab8"):
    for i in range(n):
        x = (i * 137 + t * 300) % 1400 - 60
        y = (i * 71 + t * 1400) % 760 - 40
        p.line([(x, y), (x - 10, y + 30)], col, 2)


def bolt(p, t, at, x=900):
    d = t - at
    if 0 <= d < 0.25:
        pts = [(x, 0), (x - 40, 120), (x + 10, 140), (x - 50, 300), (x, 320), (x - 70, 480)]
        p.line(pts, "#f4f0d0", 6)


# ------------------------------------------------------------------ escenas
class TentIn(Scene):
    """
    Dentro de su tienda. mode: hook, flash, talk, hide, voice, reveal, zip, thunder, hand,
    sleep, morning, boys (tu tienda con Toño).
    """
    PUNCH_MODES = ("hook", "flash", "reveal", "voice")

    def focus(self):
        return {"flash": (900, 300), "voice": (900, 300)}.get(self.mode, (640, 330))

    def flashes(self):
        if self.mode in ("thunder", "hand"):
            return [0.35 * self.dur]
        if self.mode == "hook":
            return [0.6]
        return []

    def background(self, p):
        if self.mode == "boys":
            tent_in_bg(p)
            p.rect(0, 0, 1280, 720, "#2c3a34")
            p.poly([(640, -40), (-200, 720), (1480, 720)], "#3a4c44")
            p.vgradient(0, 560, 1280, 720, "#2a2a30", "#1e1e24", 6)
        else:
            tent_in_bg(p, morning=self.mode == "morning")

    def draw(self, p, t, u):
        m = self.mode
        if m == "boys":
            p.rect(140, 560, 640, 650, "#4a6a5a", radius=30)                   # bolsas de dormir
            p.rect(660, 560, 1160, 650, "#6a5a4a", radius=30)
            tono(p, 900, 600, 0.9, sit=True, legs=False, eyes="happy", mouth="o", head_off=(0, 20))
            for j in range(3):
                ph = (t * 0.6 + j / 3) % 1
                p.text(980 + ph * 40, 300 - ph * 90, "Z", 22 + ph * 20, fill="#e8e8f0")
            k = ease(seg(u, 0.1, 0.3))
            you_tall(p, 380, 640, 1.0, sit=True, eyes="open" if k > 0.5 else "happy", look=(0, 0.3),
                     arms=("nervous", "nervous") if u > 0.4 else ("down", "down"), t=t,
                     breath=math.sin(t * 3) * 2, lean=math.sin(t * 18) * 2 if u > 0.4 else 0)
            return
        morning = m == "morning"
        if not morning:
            lantern(p, 640, 420, t, 1.0)
        # tormenta: la tienda se mueve
        sway = math.sin(t * 2.3) * 6 if m in ("thunder", "zip", "hook", "flash") else 0
        if m in ("flash", "voice"):                                             # linterna del profesor afuera
            bx = lerp(1250, 900, ease(seg(u, 0.0, 0.4))) + math.sin(t * 1.7) * 30
            if m == "voice":
                bx = 900 + math.sin(t * 1.2) * 20
            for i in range(6):
                p.circle(bx, 300, 170 - i * 24, shade("#a8607a", 1.15 + i * 0.1))
            p.ellipse(bx - 20, 470, 70, 160, "#2a1a22")                         # sombra del profe
            p.circle(bx - 20, 280, 48, "#2a1a22")
        hide = m in ("hide", "voice")
        if m in ("sleep",):
            draw_tall(p, 700, 900, 1.0, **HER, eyes="happy", mouth="smile", legs=False, head_off=(-30, 20))
            p.rect(540, 560, 1020, 740, "#a86a8a", radius=50)                   # ella en su bolsa de dormir
            p.rect(540, 560, 1020, 590, "#c98aa8", radius=20)
            for j in range(3):
                ph = (t * 0.5 + j / 3) % 1
                p.text(700 + ph * 30, 330 - ph * 80, "z", 18 + ph * 14, fill="#e8e8f0")
            you_tall(p, 360, 640, 1.0, sit=True, eyes="open", look=(1, 0.4), t=t, breath=math.sin(t * 2.3) * 2,
                     blink=self.blink_at(t, 3.4), mouth="smile", arms=("down", "down"))
            p.line([(470, 520), (560, 560)], "#121214", 9)                     # manos agarradas
            p.circle(560, 560, 12, "#121214")
            return
        # posiciones: tú a la izquierda, ella a la derecha
        close = m in ("hook", "flash", "hand")
        yx = 520 if close else 420
        hx_ = 760 if close else 860
        if m == "talk":
            p.rect(600, 540, 680, 640, "#3f6a86", radius=14)                    # mochila «frontera»
        if m == "hand":
            yx, hx_ = 560, 730
        # tú
        if not hide:
            ye = {"hook": "wide", "flash": "wide", "reveal": "wide", "zip": "wide", "thunder": "wide",
                  "talk": "open", "hand": "open", "morning": "happy"}.get(m, "open")
            you_tall(p, yx, 650, 1.05, sit=True, eyes=ye, look=(1, 0) if m != "flash" else (1, -0.2),
                     t=t, breath=math.sin(t * 3) * 2, mouth="o" if ye == "wide" else "smile",
                     arms=("nervous", "nervous") if m in ("hook", "flash") else ("down", "up") if m == "zip" else ("down", "down"),
                     eye_scale=1 + 0.2 * spring(t - 0.3) if m in ("reveal", "hook") else 1.0,
                     lean=math.sin(t * 22) * 2 if m in ("hook", "flash") else 0,
                     blink=0 if ye == "wide" else self.blink_at(t, 2.9))
        # ella
        he = {"hook": "open", "flash": "wide", "reveal": "wide", "zip": "open", "thunder": "wide",
              "talk": "happy", "hand": "happy", "morning": "happy", "hide": "wink", "voice": "open"}.get(m, "open")
        her(p, hx_ if not hide else 700, 650, 1.05, sit=True, eyes=he, look=(-1, 0) if not hide else (1, -0.2),
            t=t, breath=math.sin(t * 2.6 + 1) * 2, mouth="o" if he == "wide" else "smile",
            arms=("up", "down") if m == "zip" else ("mouth", "down") if m in ("flash", "voice") else ("down", "down"),
            head_off=(-18 if close else 0, 6 if close else 0), blink=0 if he == "wide" else self.blink_at(t, 3.2, 1))
        if m == "hand":
            k = ease(seg(u, 0.4, 0.6))
            p.line([(640, 560), (lerp(690, 650, k), 560)], "#121214", 9)
            p.circle(645, 562, 13 * k + 1, "#121214")
            if u > 0.6:
                for i in range(3):
                    a = (t * 0.6 + i / 3) % 1
                    from src.scenes.crush import heart
                    heart(p, 620 + i * 30, 470 - a * 150, 12 * (1 - a) + 3)
        if hide:                                                                # montaña de cobijas encima de ti
            jig = math.sin(t * 30) * 2 if m == "hide" and u < 0.5 else 0
            p.ellipse(430 + jig, 580, 190, 90, "#7a6ab0")
            p.ellipse(380, 540, 90, 50, "#e8e2ec")
            p.ellipse(500, 560, 110, 60, "#9a8ad0")
            p.circle(470, 480, 44, "#e0b4c8")                                   # peluche
            for sd in (-1, 1):
                p.circle(470 + sd * 26, 446, 12, "#e0b4c8")
            p.circle(460, 476, 4, "#2a2a2a")
            p.circle(480, 476, 4, "#2a2a2a")
            p.ellipse(330, 610, 24, 12, "#e4e2e8")                              # tu pantufla asoma
            if m == "voice" and u > 0.2:
                bubble(p, 1010, 110, "¡Solo yo y mi peluche!", 22, tail=(-80, 40))
        if m in ("zip",):
            k = math.sin(t * 8)
            p.line([(640, 200), (640, 560)], "#2a1a22", 6)
            p.rect(628, 360 + k * 8, 652, 390 + k * 8, "#c0c0c8", radius=4)
            if u > 0.4:
                p.text(640, 175, "¡ATASCADO!", 42, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
        if m == "hook" and u > 0.3:
            p.text(640, 175, "2:00 AM", 40, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
        if m in ("thunder", "hook", "flash", "zip"):
            rain(p, t, 30, "#8a6070")
        if m == "reveal" and u > 0.4:
            p.text(640, 175, "¿¡¡...!!?", 46, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
        if m in ("hook", "flash"):
            for i in range(2):
                ph = (t * 1.3 + i / 2) % 1
                p.ellipse(yx + 60 + i * 22, 230 + ph * 50, 7, 11, "#8fd0f0")
        if sway:
            pass

    def camera(self, t, u):
        m = self.mode
        sw = math.sin(t * 2.3) * 4 if m in ("thunder", "zip", "hook", "flash") else 0
        if m in ("hook", "hand"):
            return dict(zoom=lerp(1.25, 1.4, ease(u)), cx=640, cy=330, shake=(sw, 0))
        if m == "sleep":
            return dict(zoom=lerp(1.05, 1.2, ease(u)), cx=560, cy=400)
        return dict(zoom=lerp(1.05, 1.14, ease(u)), cx=640, cy=380, shake=(sw, 0))

    def cues(self):
        m, d = self.mode, self.dur
        c = {"hook": [("whoosh", 0.0), ("ding", 0.6)], "flash": [("step", 0.2 * d), ("step", 0.5 * d), ("whoosh", 0.3)],
             "reveal": [("pop", 0.3), ("whoosh", 0.4 * d)], "zip": [("tick", k * 0.3) for k in range(int(d / 0.3))],
             "thunder": [("whoosh", 0.33 * d)], "hand": [("sparkle", 0.45 * d)], "hide": [("whoosh", 0.1)],
             "morning": [("birds", 0.0)], "voice": [("step", 0.1 * d)]}
        return c.get(m, [("crickets", 0.0)])


class CampNight(Scene):
    """Campamento de noche. mode: storm, fire, mallow, story, patrol, walk, rain, wrong."""
    PUNCH_MODES = ("mallow", "wrong")

    def flashes(self):
        return [0.3 * self.dur] if self.mode in ("storm", "rain") else []

    def background(self, p):
        camp_night_bg(p)

    def draw(self, p, t, u):
        m = self.mode
        storm = m in ("storm", "rain", "wrong")
        tent(p, 260, 560, 300, 210, "#4a6a5a")                                  # tu tienda (verde)
        tent(p, 1000, 560, 320, 220, "#b07090", lights=True, t=t)                # la de ella
        tent(p, 640, 520, 220, 150, "#6a6aa0")
        if m in ("fire", "mallow", "story"):
            fx, fy = 640, 640
            for i in range(6):
                r = 220 - i * 30
                p.ellipse(fx, fy - 20, r * 1.6, r * 0.7, mix("#3a5a48", "#f0a050", 0.12 + i * 0.09))
            for i in range(4):
                p.line([(fx - 50 + i * 30, fy + 14), (fx + 40 - i * 26, fy - 6)], "#4a2a1a", 10)
            for i in range(5):
                h = 60 + 30 * math.sin(t * 9 + i * 1.7)
                p.poly([(fx - 40 + i * 20, fy), (fx - 30 + i * 20 + 6 * math.sin(t * 7 + i), fy - h), (fx - 20 + i * 20, fy)],
                       ("#f2a040", "#f2c860", "#e06a30")[i % 3])
            for i in range(6):                                                  # chispas
                a = (t * 0.8 + i / 6) % 1
                p.circle(fx + math.sin(i * 3 + t) * 40, fy - 80 - a * 160, 3 * (1 - a) + 1, "#f6d080")
            tono(p, 330, 680, 0.85, sit=True, eyes="open" if m == "story" else "happy", mouth="o" if m == "story" else "smile",
                 arms=("up", "up") if m == "story" else ("down", "down"), t=t, look=(1, 0))
            draw_tall(p, 1040, 680, 0.8, **FRIEND1, sit=True, eyes="happy", mouth="smile", t=t, look=(-1, 0))
            scared = m == "story"
            you_tall(p, 820, 690, 0.95, sit=True, eyes="wide" if m == "mallow" else "open", look=(1 if m != "story" else -1, 0),
                     t=t, mouth="smile", blink=self.blink_at(t, 2.7),
                     arms=("down", "up") if m == "mallow" else ("down", "down"), breath=math.sin(t * 2.3) * 2)
            her(p, 920 if not scared else 890, 690, 0.95, sit=True, eyes="happy" if not scared else "wide",
                mouth="smile" if not scared else "o", look=(-1, 0), t=t, blink=self.blink_at(t, 3, 1),
                arms=("down", "down") if not scared else ("hip", "down"))
            if m == "mallow":                                                   # bombón en llamas
                sx, sy = 860, 470
                p.line([(820, 560), (sx + 60, sy)], "#8a6a4a", 4)
                k = clamp((u - 0.35) * 4)
                p.circle(sx + 64, sy - 2, 12, "#f2ece0" if k < 0.3 else "#3a2a22")
                if k > 0:
                    for i in range(4):
                        h = 30 * k * (0.7 + 0.3 * math.sin(t * 12 + i))
                        p.poly([(sx + 54 + i * 7, sy - 6), (sx + 57 + i * 7, sy - 6 - h), (sx + 61 + i * 7, sy - 6)], "#f2a040")
            if m == "story" and u > 0.2:
                p.text(330, 300, "…y el oso entró…", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            return
        if m == "patrol":
            x = lerp(-80, 700, ease(seg(u, 0.0, 0.7)))
            h = profe(p, x, 700, 0.95, eyes="open", look=(1, 0), t=t, arms=("down", "up"),
                      bounce=abs(math.sin(t * 5)) * 4 if u < 0.7 else 0)
            flashlight(p, h["R"][0], h["R"][1], -0.2 + 0.3 * math.sin(t * 1.5), length=380)
            if u > 0.3:
                bubble(p, 980, 150, "¡A dormir!", 26, tail=(-80, 40))
            return
        if m in ("walk", "rain", "wrong"):
            if m == "walk":
                x = lerp(260, 1100, u)
            elif m == "rain":
                x = lerp(1250, 1000, ease(u)) + 0
            else:
                x = lerp(1180, 1000, ease(seg(u, 0.0, 0.4)))
            run = m == "rain"
            inside = m == "wrong" and u > 0.45
            if not inside:
                h = you_tall(p, x, 700, 0.95, eyes="wide" if m != "walk" or (t % 2.2) > 1.8 else "open",
                             look=(1 if m == "walk" else -1, 0), t=t, arms=("down", "up"),
                             bounce=abs(math.sin(t * (12 if run else 6))) * (8 if run else 4), mouth="o")
                flashlight(p, h["R"][0], h["R"][1], 0.15 if m == "walk" else math.pi - 0.2, length=220, w=60,
                           col="#e8eef8")
            if m == "walk":
                for i in range(3):
                    tono_z = (t * 0.6 + i / 3) % 1
                    p.text(300 + tono_z * 40, 380 - tono_z * 90, "Z", 26 + tono_z * 20, fill="#e8e8f0")
                if (t % 2.2) > 1.8:
                    p.text(x, 230, "¿un oso?", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            if m == "wrong" and u > 0.45:
                p.text(1000, 250, "¡ZIP!", 40, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
        if storm:
            rain(p, t, 110)
            bolt(p, t, 0.3 * self.dur, 760)

    def camera(self, t, u):
        if self.mode in ("fire", "mallow", "story"):
            return dict(zoom=lerp(1.08, 1.2, ease(u)), cx=760, cy=470)
        return dict(zoom=lerp(1.0, 1.1, ease(u)), cx=640, cy=380)

    def cues(self):
        m, d = self.mode, self.dur
        c = {"storm": [("whoosh", 0.28 * d)], "rain": [("run_step", k * 0.25) for k in range(int(d / 0.25))],
             "wrong": [("whoosh", 0.4 * d), ("lock", 0.45 * d)], "walk": [("step", k * 0.55) for k in range(int(d / 0.55))],
             "mallow": [("sizzle", 0.35 * d)], "patrol": [("step", k * 0.5) for k in range(int(0.7 * d / 0.5))]}
        return c.get(m, [("crickets", 0.0)])


class CampDay(Scene):
    """Campamento de día. mode: arrive, tents, collapse, girls, caught, tono, dishes."""
    PUNCH_MODES = ("collapse", "caught", "tono")

    def focus(self):
        return {"caught": (640, 330), "tono": (300, 330)}.get(self.mode, (640, 360))

    def background(self, p):
        camp_day_bg(p)

    def draw(self, p, t, u):
        m = self.mode
        if m == "arrive":
            for i, g in enumerate((FRIEND1, GIRLS[1], HER, GIRLS[4])):
                x = lerp(-200 - i * 150, 300 + i * 150, ease(seg(u, 0.0, 0.6)))
                draw_tall(p, x, 680, 0.85, **g, eyes="happy", mouth="smile", t=t, phase=i,
                          bounce=abs(math.sin(t * 6 + i)) * 4 if u < 0.6 else 0, look=(1, 0))
            x = lerp(-150, 980, ease(seg(u, 0.05, 0.65)))
            you_tall(p, x, 690, 0.9, eyes="happy", mouth="smile", t=t, look=(-1, 0),
                     arms=("up", "up") if u > 0.65 else ("down", "down"), bounce=abs(math.sin(t * 6)) * 4 if u < 0.65 else 0)
            if u > 0.6:
                p.text(1100, 200, "0 señal", 30, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            return
        if m in ("tents", "collapse"):
            fall = ease(seg(u, 0.3, 0.45)) if m == "collapse" else 0
            k = 0.4 + 0.3 * math.sin(t * 3) if m == "tents" else 1 - fall
            tent(p, 640, 640, 360, 260 * max(0.15, k), "#4a6a5a")
            tono(p, 420, 690, 0.9, eyes="open", look=(1, 0), t=t, arms=("up", "up") if m == "tents" else ("hip", "hip"),
                 mouth="o" if m == "collapse" else None)
            you_tall(p, 880, 690, 0.9, eyes="open" if m == "tents" else "wide", look=(-1, 0.5), t=t,
                     arms=("up", "up"), mouth="smile" if m == "tents" else "o")
            if m == "tents":
                p.rect(830, 380, 930, 450, "#f2efe6", radius=4)                  # instrucciones al revés
                p.text(880, 415, "¿?", 30, fill="#2a3a6a")
            if m == "collapse" and u > 0.45:
                profe(p, 640, 700, 0.9, eyes="wide", mouth="o", legs=False)
                p.ellipse(640, 640, 220, 70, "#4a6a5a")
                p.text(640, 250, "¡¡RAMÍREZ!!", 40, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            return
        if m == "girls":
            tent(p, 900, 640, 380, 280, "#b07090", door="open", lights=True, t=t)
            for i, (x, g) in enumerate(zip((560, 1180), (FRIEND1, FRIEND2))):
                draw_tall(p, x, 690, 0.85, **g, eyes="happy", mouth="smile", t=t, arms=("hip", "wave") if i else ("hip", "hip"))
            her(p, 720, 690, 0.9, eyes="wink", mouth="smile", t=t, arms=("hip", "hip"), look=(-1, 0))
            tent(p, 220, 650, 300, 60, "#4a6a5a")                               # la suya en el piso
            if u > 0.3:
                p.text(900, 220, "10 min", 34, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            return
        # caught / tono / dishes: todos miran
        tent(p, 640, 620, 340, 250, "#b07090", door="open")
        crowd = [(120, FRIEND1), (250, GIRLS[1]), (1030, GIRLS[4]), (1160, FRIEND2)]
        stare = m in ("caught",) or (m == "tono" and u < 0.3)
        for i, (x, g) in enumerate(crowd):
            draw_tall(p, x, 700, 0.8, **g, eyes="wide" if stare else "happy", mouth="o" if stare else "grin",
                      look=(1 if x < 640 else -1, 0), t=t, arms=("mouth", "down") if stare else ("down", "mouth"),
                      bounce=0 if stare else abs(math.sin(t * 8 + i)) * 5)
        if m == "dishes":
            p.rect(520, 560, 900, 620, "#8a8f98", radius=10)
            you_tall(p, 600, 700, 0.9, eyes="happy", mouth="smile", t=t, arms=("down", "up"), look=(1, 0))
            her(p, 800, 700, 0.9, eyes="happy", mouth="smile", t=t, arms=("up", "down"), look=(-1, 0))
            for i in range(5):
                a = (t * 0.7 + i / 5) % 1
                p.circle(700 + math.sin(i * 2 + t) * 60, 540 - a * 120, 8 + 6 * a, "#e8eef4")
            return
        kx = lerp(640, 560, ease(seg(u, 0.0, 0.3))) if m == "caught" else 560
        you_tall(p, kx, 700, 0.9, eyes="wide", mouth="o", look=(1, 0), t=t, arms=("nervous", "nervous"),
                 eye_scale=1 + 0.2 * spring(t - 0.3))
        h = profe(p, 820, 700, 0.9, eyes="smirk" if m == "caught" else "happy", look=(-1, 0), t=t,
                  arms=("down", "up"), mouth=None if m == "caught" else "grin")
        flashlight(p, h["R"][0], h["R"][1], math.pi, on=False)
        if m == "tono":
            x = lerp(380, 340, ease(seg(u, 0.1, 0.3)))
            tent(p, 260, 650, 260, 190, "#4a6a5a", door="open")
            if u > 0.15:
                tono(p, x, 700, 0.85, eyes="wide", mouth="grin", arms=("up", "up"), t=t, head_off=(0, math.sin(t * 6) * 3))
            if u > 0.25:
                bubble(p, 340, 120, "¡El oso se llevó a mi compañero!", 20, tail=(10, 40))

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.1, ease(u)), cx=640, cy=400)

    def cues(self):
        m, d = self.mode, self.dur
        c = {"arrive": [("birds", 0.0)] + [("step", k * 0.5) for k in range(int(0.6 * d / 0.5))],
             "collapse": [("whoosh", 0.3 * d), ("pop", 0.45 * d)], "caught": [("whoosh", 0.1), ("ding", 0.3)],
             "tono": [("pop", 0.15 * d)], "girls": [("sparkle", 0.3 * d)], "dishes": [("birds", 0.0)]}
        return c.get(m, [("birds", 0.0)])


class BusIn(Scene):
    """Autobús escolar. mode: seat (te sientas junto a ella), sleep (ella se duerme en tu hombro)."""

    def background(self, p):
        bus_bg(p)

    def draw(self, p, t, u):
        for wx in range(40, 1280, 300):                                         # árboles que pasan
            for j in range(3):
                x = wx + ((j * 90 - t * 260) % 300)
                if x + 20 < wx + 260:
                    p.poly([(x, 140), (x - 24, 300), (x + 24, 300)], "#3f6a4e")
        sleep = self.mode == "sleep"
        p.rect(300, 380, 980, 600, "#5a4a8a", radius=22)                        # asiento
        you_tall(p, 520, 700, 1.0, sit=True, legs=False, eyes="open", look=(1, 0) if not sleep else (0.6, 0.4),
                 t=t, mouth="smile", breath=0, lean=math.sin(t * 40) * 1.2 if not sleep else 0,
                 blink=0 if not sleep else self.blink_at(t, 3.0))
        her(p, 760 if not sleep else 690, 700, 1.0, sit=True, legs=False, eyes="happy" if not sleep else "happy",
            mouth="smile", look=(-1, 0), t=t, head_off=(-40, 34) if sleep else (0, 0),
            arms=("down", "down"), breath=math.sin(t * 2.4) * 2)
        p.rect(280, 600, 1000, 720, "#4a3a7a")
        if not sleep:
            p.line([(565, 300), (640, 360), (715, 300)], "#f2efe6", 3)            # audífonos compartidos
            for i in range(3):
                a = (t * 0.5 + i / 3) % 1
                p.text(640 + math.sin(a * 6 + i) * 40, 260 - a * 120, "♪", 30, fill="#f2d24a")
        else:
            for j in range(3):
                ph = (t * 0.5 + j / 3) % 1
                p.text(700 + ph * 30, 250 - ph * 70, "z", 18 + ph * 14, fill="#e8e8f0")

    def camera(self, t, u):
        return dict(zoom=lerp(1.05, 1.15, ease(u)), cx=640, cy=400, shake=(0, math.sin(t * 13) * 1.5))

    def cues(self):
        return [("birds", 0.0)]


class TallTalk(Scene):
    """Primer plano. opts: who (you/her/tono/profe), bg (night/day/tent/bus/morning), expr, speech, bubble, content."""
    EXPR = {"laugh": dict(eyes="happy", mouth="grin"), "wide": dict(eyes="wide", mouth="o"),
            "worried": dict(eyes="open", look=(0, 0.6)), "dreamy": dict(eyes="happy", mouth="smile"),
            "panic": dict(eyes="wide", mouth="o", arms=("nervous", "nervous")), "smile": dict(eyes="open", mouth="smile"),
            "smirk": dict(eyes="wink", mouth="smile"), "plain": dict(eyes="open")}

    def focus(self):
        return (560, 330)

    def flashes(self):
        return [0.25 * self.dur] if self.opts.get("flash") else []

    def background(self, p):
        BGS_TALL[self.opts.get("bg", "night")](p)
        if self.opts.get("blur"):
            from src.scenes.cozy import blurred
            blurred(p, 10)

    def draw(self, p, t, u):
        if self.opts.get("bg") == "tent" and not self.opts.get("blur"):
            lantern(p, 900, 420, t, 0.8)
        if self.opts.get("rain"):
            rain(p, t, 60)
        who = self.opts.get("who", "you")
        e = dict(self.EXPR[self.opts.get("expr", "plain")])
        if e.get("eyes") == "open":
            e["blink"] = self.blink_at(t, 2.6)
        solo = not (self.opts.get("speech") or self.opts.get("bubble") or self.opts.get("content"))
        x = (640 if solo else 430) + (math.sin(t * 40) * 3 if self.opts.get("expr") == "panic" else 0)
        if self.opts.get("expr") == "panic":
            e["eye_scale"] = 1 + 0.2 * spring(t - 0.2)
        e.setdefault("look", (1, 0))
        WHO[who](p, x, 1040, 1.9 if who != "profe" else 1.75, t=t, breath=math.sin(t * 2.5) * 2.5,
                 head_off=(math.sin(t * 1.3) * 2, 0), **e)
        head = (x + 70, 1040 - 370 * 1.9 + 40)
        k = ease(seg(u, 0.1, 0.22))
        if self.opts.get("speech"):
            if k > 0.5:
                sk = spring(t - 0.16 * self.dur, 12, 7)
                bubble(p, 900, 170, self.opts["speech"], max(10, int(26 * min(1.05, sk))), tail=(-60, 40))
        elif self.opts.get("bubble") or self.opts.get("content"):
            think(p, 900, 220, 520, 300, head, k)
            if k > 0.6:
                if self.opts.get("content") == "heart":
                    from src.scenes.crush import heart
                    heart(p, 900, 200 + (10 if self.opts.get("bubble") else 0), 40 * (1 + 0.08 * math.sin(t * 6)))
                if self.opts.get("bubble"):
                    p.text(900, 260 if self.opts.get("content") else 220, self.opts["bubble"], 26, fill="#2a2a2a")
        if self.opts.get("expr") == "panic":
            for sd in (-1, 1):
                ph = (t * 1.2 + (sd + 1) * 0.3) % 1
                p.ellipse(x + sd * 120, 250 + ph * 60, 9, 14, "#8fd0f0")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, ease(u)))

    def cues(self):
        c = [("pop", 0.15 * self.dur)]
        if self.opts.get("expr") == "panic":
            c.append(("whoosh", 0.0))
        return c
