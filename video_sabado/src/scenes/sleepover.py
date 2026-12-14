"""
Escenas de «¿Y si tu crush te invitara a una pijamada en su casa?».

La pijama de dinosaurio, la sala con el fuerte de cobijas (primas, mejor
amiga, abuela) y el interior del fuerte.
"""
import math

from src.character import draw_character, draw_head, draw_lying
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import BGS, PINK, heart, think
from src.scenes.day import bubble, music_notes, tono, you
from src.scenes.night import PJ, PJ_PANTS, abuela, her_pj

DINO, DINO_DARK, SPIKE = "#6f9a6a", "#557a52", "#d1a24a"
# (x, escala, camiseta/pijama, pelo, nombre)
GUESTS = [(200, 0.9, "#c98a9a", "long", "prima"), (330, 0.72, "#e0c15a", "short", "chiquita"),
          (1010, 0.9, "#8fae83", "curly", "amiga")]


def dino(p, x, y, s=1.0, **kw):
    """Tú, en tu pijama de dinosaurio (capucha con picos)."""
    kw.setdefault("hair", "curly")
    h = draw_character(p, x, y, s, shirt=DINO, pants=DINO, **kw)
    r = 46 * s
    cy = (y - (137 if kw.get("sit") else 180) * s) - r * 0.85
    p.arc(x, cy, r * 1.12, r * 1.12, 180, 360, DINO, r * 0.22)
    for side in (-1, 1):
        p.line([(x + side * r * 1.12, cy), (x + side * r * 1.0, cy + r * 0.85)], DINO, r * 0.22)
    for a in (215, 245, 275, 305, 335):
        ar = math.radians(a)
        bx, by = x + math.cos(ar) * r * 1.22, cy + math.sin(ar) * r * 1.22
        nx, ny = math.cos(ar), math.sin(ar)
        p.poly([(bx - ny * r * 0.14, by + nx * r * 0.14), (bx + ny * r * 0.14, by - nx * r * 0.14),
                (bx + nx * r * 0.3, by + ny * r * 0.3)], SPIKE)
    return h


def guest(p, g, y=640, sit=True, **kw):
    x, s, col, hair, _ = g
    kw.setdefault("hair", hair)
    return draw_character(p, x, y, s, shirt=col, pants=col, sit=sit, **kw)


def sleepover_bg(p):
    props.living_room(p)
    # fuerte de cobijas
    p.poly([(500, 560), (560, 300), (760, 300), (830, 560)], "#8a6a94")
    p.poly([(560, 300), (760, 300), (720, 330), (600, 330)], "#9e7ea8")
    for i in range(5):
        p.line([(540 + i * 65, 560), (575 + i * 45, 300)], "#7a5a84", 4, rounded=False)
    p.poly([(625, 560), (665, 400), (705, 560)], "#3a2e44")                      # entrada
    for i in range(14):                                                           # foquitos
        x = 545 + i * 20
        p.circle(x, 302 + 8 * math.sin(i), 4.5, ["#e0c15a", PINK, "#8fb3d9"][i % 3])
    # sacos de dormir
    for x0, c in ((60, "#4f6382"), (900, "#b05a4f"), (1100, "#5f8a6a")):
        p.rect(x0, 610, x0 + 180, 670, c, radius=26)
        p.rect(x0 + 130, 612, x0 + 178, 668, "#e8e4dc", radius=20)
    p.ellipse(420, 690, 46, 14, "#d8d2c8")                                        # palomitas
    for i in range(9):
        p.circle(395 + (i * 13) % 50, 676 - (i % 3) * 6, 7, "#f2ecd0")


BGS.setdefault("sleepover", sleepover_bg)


class Pajama(Scene):
    """La pijama de dinosaurio. mode: reveal (en el gancho), mirror (te la pones)."""

    def background(self, p):
        if self.mode == "mirror":
            props.tiles(p, 0, 0, 1280, 720, band_y=380)
            p.rect(560, 40, 1000, 400, "#1a1a1a", radius=6)
            p.vgradient(572, 52, 988, 388, "#eef4f9", "#d7e3ee", 16)
        else:
            props.bedroom(p)

    def draw(self, p, t, u):
        if self.mode == "mirror":
            dino(p, 780, 540, 0.95, eyes="open" if u < 0.5 else "smirk", look=(-0.3, 0),
                 mouth=None if u < 0.5 else "smile")
            return
        # la pijama colgada en un gancho, tú la miras
        sw = math.sin(t * 2) * 4
        p.line([(820, 160), (820 + sw, 190)], "#6b6b72", 4)
        p.poly([(760 + sw, 200), (820 + sw, 185), (880 + sw, 200)], "#6b6b72")
        p.rect(740 + sw, 200, 900 + sw, 360, DINO, radius=20)
        p.rect(770 + sw, 360, 815 + sw, 520, DINO, radius=10)
        p.rect(825 + sw, 360, 870 + sw, 520, DINO, radius=10)
        for i in range(4):
            p.poly([(890 + sw, 220 + i * 35), (918 + sw, 235 + i * 35), (890 + sw, 250 + i * 35)], SPIKE)
        p.text(820 + sw, 290, "RAWR", 22, fill="#e8e4dc")
        you(p, 430, 640, 1.2,
                       eyes="wide", brows=True, mouth="o", look=(1, -0.2))

    def camera(self, t, u):
        if self.mode == "mirror":
            return dict(zoom=lerp(1.5, 1.6, u), cx=780, cy=360)
        return dict(zoom=lerp(1.15, 1.25, u), cx=650, cy=360)

    def cues(self):
        return [("sparkle", 0.2 * self.dur)] if self.mode == "mirror" else [("pop", 0.1)]


class Sleepover(Scene):
    """
    La sala de la pijamada. mode: arrive, judge, pasa, giggle, dino_enter, dino_love, movie,
    scream, pillow, feathers, truth, truth_ask, sing, clap, flashlight, shadows, snore,
    morning, breakfast, tease.
    """
    NIGHT = {"flashlight", "shadows", "snore"}

    def background(self, p):
        sleepover_bg(p)

    def her_at(self, p, x, y=640, sit=True, **kw):
        return her_pj(p, x, y, 0.9, sit=sit, **kw)

    def draw(self, p, t, u):
        m = self.mode
        if m in self.NIGHT:
            self.night(p, t, u)
            return
        if m in ("breakfast",):
            self.breakfast(p, t, u)
            return
        # TV encendida
        if m in ("movie", "scream"):
            flick = (t * 3) % 1
            p.rect(80, 240, 290, 345, "#d8dce8" if flick < 0.5 else "#b8c0d4")
            if m == "scream":
                p.circle(185, 300, 30, "#2a2a30")
                for side in (-1, 1):
                    p.circle(185 + side * 12, 292, 6, "#e8e4dc")
        g_e = dict(eyes="open", look=(1, 0), blink=self.blink_at(t, 2.4))
        if m in ("arrive", "judge", "pasa", "dino_enter"):
            g_e = dict(eyes="smirk" if m in ("judge",) else ("wide" if m == "dino_enter" else "open"),
                       look=(1, -0.2), brows=m == "dino_enter")
        elif m in ("giggle", "clap", "tease", "dino_love", "feathers"):
            g_e = dict(eyes="happy", mouth="smile")
        elif m in ("movie",):
            g_e = dict(eyes="open", look=(-1, -0.3), blink=self.blink_at(t, 2.4))
        elif m == "scream":
            g_e = dict(eyes="wide", mouth="o", brows=True, look=(-1, -0.3))
        elif m in ("truth", "truth_ask", "sing"):
            g_e = dict(eyes="smirk" if m != "sing" else "happy", mouth="smile", look=(1, 0) if m != "sing" else (0.3, -0.3))
        elif m == "pillow":
            g_e = dict(eyes="happy", mouth="o", arms="up")
        elif m == "morning":
            g_e = dict(eyes="sleepy", look=(0.5, -0.3))
        for i, g in enumerate(GUESTS):
            e = dict(g_e)
            if m == "scream" or m == "pillow":
                e.setdefault("arms", "up" if (t * 3 + i) % 1 < 0.5 else "hold")
            if m == "clap":
                e["arms"] = "hold"
                e["jitter"] = t
                e["arms"] = "shake"
            if m in ("truth", "truth_ask") and g[4] != "amiga":
                e = dict(eyes="open", look=(1, 0))
            guest(p, g, **e)
        # ella
        her_kw = dict(eyes="happy", mouth="smile", look=(1, 0))
        her_x, her_sit = 860, True
        if m == "arrive":
            her_x, her_sit = 1000, False
            her_kw = dict(eyes="happy", mouth="smile", look=(1, 0), arms="up" if (t * 1.5) % 1 < 0.4 else None)
        elif m in ("judge", "pasa"):
            her_kw = dict(eyes="open", look=(1, 0), blink=self.blink_at(t, 2.0))
        elif m == "dino_enter":
            her_kw = dict(eyes="wide", look=(1, 0), brows=True)
        elif m == "dino_love":
            her_sit = False
            her_kw = dict(eyes="happy", mouth="smile", arms="up")
        elif m == "movie":
            her_x, her_kw = 700, dict(eyes="open", look=(-1, -0.3), blink=self.blink_at(t, 2.8))
        elif m == "scream":
            her_x, her_kw = 700, dict(eyes="closed", mouth="o", brows=True, arms="hold")
        elif m == "sing":
            her_kw = dict(eyes="happy", mouth="smile", look=(-1, -0.3))
        elif m == "clap":
            her_kw = dict(eyes="happy", mouth="smile", look=(-1, 0))
        elif m == "morning":
            her_kw = dict(eyes="sleepy", look=(-0.5, -0.3))
        elif m == "pillow":
            her_kw = dict(eyes="happy", mouth="o", arms="up")
        elif m in ("truth", "truth_ask"):
            her_kw = dict(eyes="open", look=(-1, 0), blink=self.blink_at(t, 2.0))
        h = self.her_at(p, her_x, 640 if her_sit else 650, sit=her_sit, **her_kw)
        if m in ("giggle", "tease"):
            hy = 640 - (137 + 46 * 0.85) * 0.9
            p.rect(her_x - 48, hy - 34, her_x + 48, hy + 40, "#c9784a", radius=16)        # cojín en la cara
        if m == "dino_love":
            for side in (-1, 1):
                p.ellipse(her_x + side * 11 * 0.9 + 6, 650, 16, 8, DINO)                    # calcetines dino
            if u > 0.12:
                bubble(p, her_x - 40, 230, "¡Qué bonita!", 24, tail=(30, 40))
        if m in ("clap", "tease"):
            hy = 640 - (137 + 46 * 0.85) * 0.9
            for side in (-1, 1):
                p.circle(her_x + side * 26, hy + 18, 7, "#c46a8a")
        # tú
        if m == "arrive":
            x = lerp(1300, 1130, ease(seg(u, 0.0, 0.4)))
            you(p, x, 660, 1.0, phase=t * 5 if u < 0.4 else None, eyes="wide", look=(-1, 0), arms="hold")
            p.rect(x - 60, 520, x - 10, 580, "#e8e4dc", radius=14)                           # almohada
        elif m in ("judge", "pasa"):
            you(p, 640, 680, 1.0,
                           eyes="wide", brows=True, look=(-1, 0), arms="hold")
            if m == "judge":
                for i, g in enumerate(GUESTS):
                    if u > 0.15 + i * 0.15:
                        bubble(p, g[0], 300 - i * 10, "Mmm…", 20, tail=(0, 40))
            elif u > 0.2:
                bubble(p, GUESTS[1][0] + 20, 330, "Pasa.", 24, tail=(-10, 40))
        elif m in ("dino_enter", "dino_love"):
            x = lerp(1290, 640, ease(seg(u, 0.0, 0.4))) if m == "dino_enter" else 640
            dino(p, x, 680, 1.0, phase=t * 4 if m == "dino_enter" and u < 0.4 else None,
                 eyes="happy" if m == "dino_love" else "open", mouth="smile" if m == "dino_love" else None,
                 look=(-1, 0))
            if m == "dino_enter" and u > 0.5:
                p.text(1000 + math.sin(t * 20) * 2, 330, "…", 40, fill="#2f3b52")
        elif m in ("movie", "scream"):
            dino(p, 600, 640, 0.9, sit=True, arms="hold", eyes="wide" if m == "scream" else "open",
                 look=(1, 0) if m == "scream" else (-1, -0.3), brows=m == "scream")
            p.ellipse(560, 600, 30, 12, "#d8d2c8")
            if m == "scream":
                p.line([(h["L"][0], h["L"][1]), (630, 560)], "#0d0d0d", 8)
                heart(p, 650, 340, 14 + 6 * abs(math.sin(t * 8)))
        elif m == "pillow":
            jx = math.sin(t * 40) * 4
            dino(p, 640 + jx, 680, 1.0, eyes="wide", brows=True, mouth="o", look=(-1, 0))
            for i in range(6):
                ph = (t * 1.1 + i / 6) % 1
                sx = lerp(200 if i % 2 else 1080, 640, ph)
                sy = 450 - math.sin(ph * math.pi) * 150
                p.rect(sx - 30, sy - 18, sx + 30, sy + 18, "#e8e4dc", radius=10)
        elif m == "feathers":
            draw_lying(p, 560, 640, 0.9, shirt=DINO, flip=False, hair="curly", eyes="happy", mouth="smile")
        elif m in ("truth", "truth_ask"):
            dino(p, 600, 640, 0.9, sit=True, arms="hold", eyes="wide" if m == "truth_ask" else "open",
                 brows=m == "truth_ask", look=(1, 0))
            if m == "truth_ask" and u > 0.12:
                bubble(p, 1010, 330, "¿Verdad o reto?", 22, tail=(0, 40))
        elif m == "sing":
            sway = math.sin(t * 3) * 8
            hh = dino(p, 560 + sway, 680, 1.0, arms="hold", eyes="happy", mouth="o" if (t * 3) % 1 < 0.5 else "smile",
                      look=(1, 0))
            p.rect(hh["R"][0] - 5, hh["R"][1] - 40, hh["R"][0] + 5, hh["R"][1], "#b05a4f", radius=3)   # cepillo
            p.ellipse(hh["R"][0], hh["R"][1] - 46, 12, 16, "#6b4a3a")
            music_notes(p, 560, 360, t, n=3)
        elif m == "clap":
            dino(p, 560, 680, 1.0, eyes="happy", mouth="smile", arms="up", look=(1, 0))
            if u > 0.55:
                bubble(p, 150, 180, "¡Bravo!", 26, tail=(0, 40))
        elif m == "morning":
            dino(p, 600, 640, 0.9, sit=True, eyes="sleepy", look=(-0.5, -0.3))
            k = clamp(1 - abs(u - 0.3) / 0.06)
            if k > 0:
                p.rect(0, 0, 1280, 720, (255, 255, 255))
        elif m == "tease":
            dino(p, 600, 640, 0.9, sit=True, eyes="happy", mouth="smile", look=(1, 0))
            hy = 640 - (137 + 46 * 0.85) * 0.9
            for side in (-1, 1):
                p.circle(600 + side * 26, hy + 18, 7, "#c46a8a")
            for i, g in enumerate(GUESTS[:2]):
                if (t * 2 + i) % 1 < 0.7:
                    bubble(p, g[0] + 10, 300 + i * 30, "¡Son novios!", 18, tail=(0, 40))
        elif m == "giggle":
            you(p, 640, 680, 1.0,
                           eyes="open", look=(1, 0), arms="hold")
            for i in range(4):
                ph = (t * 0.7 + i / 4) % 1
                p.text(220 + (i % 2) * 120, 400 - ph * 100, "jiji", 16 + 6 * (1 - ph), fill="#5a4a5e")

    def night(self, p, t, u):
        m = self.mode
        if m == "shadows":
            p.circle(640, 250, 170, "#c9c4b0")
            k = int(u * 3.2)
            sh = "#2a2a30"
            if k == 0:                                                  # perro
                p.ellipse(620, 260, 70, 45, sh)
                p.ellipse(700, 285, 40, 22, sh)
                p.poly([(580, 220), (600, 170), (620, 222)], sh)
            elif k == 1:                                                # pájaro
                fl = math.sin(t * 8) * 30
                p.poly([(640, 260), (520, 220 - fl), (600, 270)], sh)
                p.poly([(640, 260), (760, 220 - fl), (680, 270)], sh)
                p.circle(640, 262, 18, sh)
            else:                                                       # ¿?
                for i in range(5):
                    p.circle(600 + (i * 37) % 90, 220 + (i * 53) % 90, 30 + (i % 2) * 14, sh)
                p.text(640, 440, "¿?", 30, fill="#2a2a30")
        for g in GUESTS:                                                # cabezas en sus sacos
            x, s, col, hair, name = g
            p.rect(x - 70, 600, x + 70, 680, col, radius=30)
            sleep = m == "snore" or (m != "flashlight" and name == "chiquita")
            draw_head(p, x, 590, 36 * (s / 0.9), hair=hair, eyes="closed" if sleep else "open",
                      mouth="o" if sleep and name == "amiga" else None, look=(0.4, -0.3))
            if m == "snore" and name == "amiga":
                p.text(x + 40 + math.sin(t * 15) * 3, 520, "ZZZRRR", 26, fill="#e8e8e4")
            elif sleep:
                ph = (t * 0.5) % 1
                p.text(x + 30 + ph * 20, 540 - ph * 40, "z", 16 + ph * 10, fill="#e8e8e4")
        p.rect(790, 600, 930, 680, PJ, radius=30)
        draw_head(p, 860, 590, 36, hair="long", eyes="open" if m != "snore" else "open", look=(-0.6, -0.3))
        p.rect(530, 600, 670, 680, DINO, radius=30)
        draw_head(p, 600, 590, 36, hair="curly", eyes="open", look=(0.4, -0.3))
        if m == "flashlight":
            x = GUESTS[2][0]
            p.poly([(x - 10, 560), (x - 90, 400), (x + 70, 400)], "#c9c4a0")
            draw_head(p, x, 590, 36, hair="curly", eyes="smirk", mouth="o")
            bubble(p, x - 60, 300, "Y entonces…", 20, tail=(20, 40))

    def breakfast(self, p, t, u):
        props.kitchen(p)
        abuela(p, 1100, 640, 1.0, eyes="happy", mouth="smile", arms="hold")
        p.rect(200, 520, 1000, 545, "#9b6a3f", radius=6)
        for x in (260, 940):
            p.line([(x, 545), (x, 700)], "#7e5636", 10)
        seats = [(GUESTS[0], 1), (GUESTS[1], 1), ("me", 3), ("her", 1)]
        xs = [280, 420, 600, 790]
        for (who, n), x in zip(seats, xs):
            if who == "me":
                dino(p, x, 700, 0.9, sit=True, eyes="happy", mouth="smile", arms="hold")
            elif who == "her":
                her_pj(p, x, 700, 0.9, sit=True, eyes="happy", mouth="smile", arms="hold", look=(-1, 0))
            else:
                guest(p, (x,) + who[1:], y=700, eyes="smirk", look=(1, 0))
            p.ellipse(x, 515, 46, 10, "#f2f2ee")
            for k in range(n):
                heart(p, x - (n - 1) * 14 + k * 28, 500 - k * 3, 13, "#c9944a")
        steam(p, 600, 480, t)

    def camera(self, t, u):
        m = self.mode
        if m in ("judge", "pasa"):
            return dict(zoom=1.15, cx=560, cy=400)
        if m in ("sing", "clap", "dino_love"):
            return dict(zoom=1.1, cx=620, cy=380)
        if m in ("scream", "movie"):
            return dict(zoom=lerp(1.25, 1.35, u), cx=640, cy=430)
        if m == "pillow":
            return dict(zoom=1.1, cx=640, cy=400, shake=(math.sin(t * 40) * 3, 0))
        if m == "shadows":
            return dict(zoom=1.1, cx=640, cy=330)
        if m in ("flashlight", "snore"):
            return dict(zoom=lerp(1.2, 1.28, u), cx=640, cy=500)
        if m == "feathers":
            return dict(zoom=1.4, cx=640, cy=540)
        if m == "breakfast":
            return dict(zoom=lerp(1.25, 1.32, u), cx=560, cy=470)
        return dict(zoom=lerp(1.03, 1.1, u), cx=640, cy=390)

    def cues(self):
        m = self.mode
        if m == "arrive":
            return [("lock", 0.0)] + [("step", k * 0.45) for k in range(int(0.4 * self.dur / 0.45))]
        if m == "judge":
            return [("pop", (0.15 + i * 0.15) * self.dur) for i in range(3)]
        if m in ("pasa", "truth_ask", "dino_love"):
            return [("pop", 0.15 * self.dur)]
        if m == "dino_enter":
            return [("crickets", 0.5 * self.dur)]
        if m == "scream":
            return [("whoosh", 0.1), ("pop", 0.3 * self.dur)]
        if m == "pillow":
            return [("whoosh", k / 1.1 / 6 * 6) for k in range(int(self.dur * 1.1))]
        if m == "feathers":
            return [("sparkle", 0.1)]
        if m == "clap":
            return [("pop", k * 0.2) for k in range(int(self.dur / 0.2 * 0.5))]
        if m == "snore":
            return [("crickets", 0.0)]
        if m == "morning":
            return [("birds", 0.0), ("ding", 0.3 * self.dur)]
        if m == "tease":
            return [("pop", k * 0.5) for k in range(int(self.dur / 0.5))]
        return []


def steam(p, x, y, t):
    for i in range(4):
        ph = (t * 0.6 + i / 4) % 1
        p.circle(x + math.sin(ph * 5 + i) * 20 * ph, y - ph * 90, 8 + ph * 12, "#f1efe9")


class FortInside(Scene):
    """Dentro del fuerte de cobijas, con la linterna. mode: talk, trice, near, lean, sleep."""
    bg_color = "#3a2e44"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#5a466a", "#3a2e44", 20)
        for i in range(9):
            p.line([(i * 160, 0), (640, 720)], "#4e3c5e", 6, rounded=False)
        for i in range(20):
            x = 40 + i * 64
            p.circle(x, 60 + 20 * math.sin(i * 0.8), 6, ["#e0c15a", PINK, "#8fb3d9"][i % 3])
        p.ellipse(640, 690, 420, 70, "#6a5878")

    def draw(self, p, t, u):
        m = self.mode
        p.ellipse(640, 640, 220 + 10 * math.sin(t * 2), 40, "#8a7690")
        lean = ease(seg(u, 0.2, 0.6)) if m in ("lean", "sleep") else (1 if m == "sleep" else 0)
        if m == "sleep":
            lean = 1
        closed = m == "sleep" or (m == "lean" and u > 0.7)
        dino(p, 500, 860, 1.6, sit=True, arms="hold",
             eyes="closed" if m == "sleep" else ("happy" if m in ("lean", "near") else "open"),
             mouth="smile" if m != "talk" else None, look=(1, 0))
        her_pj(p, lerp(790, 690, lean), 860 + 30 * lean, 1.6, sit=True, arms="hold",
               eyes="closed" if closed else ("happy" if m in ("trice",) else "open"),
               mouth="smile", look=(-1, 0))
        if m == "talk":
            i = int(t / 1.6) % 3
            k = ease(((t / 1.6) % 1) / 0.2)
            think(p, 640, 180, 300, 180, (640, 380), k)
            if k > 0.6:
                if i == 0:
                    p.text(640, 180, "miedos", 24, fill="#5a4a5e")
                elif i == 1:
                    heart(p, 640, 170, 26)
                else:
                    p.text(640, 180, "¿dinosaurio?", 22, fill="#5a4a5e")
        if m == "trice" and u > 0.12:
            bubble(p, 860, 160, "Un triceratops.", 24, tail=(-30, 40))
        if m == "near" and u > 0.12:
            bubble(p, 420, 160, "Cualquiera, cerca de ti.", 22, tail=(30, 40))
        if m in ("lean", "sleep"):
            for j in range(3 if m == "lean" else 2):
                ph = (t * 0.4 + j / 3) % 1
                heart(p, 600 + j * 40, 300 - ph * 120, 10 * (1 - ph) + 3)
        if m == "sleep":
            for j in range(3):
                ph = (t * 0.5 + j / 3) % 1
                p.text(780 + ph * 40, 260 - ph * 70, "z", 18 + ph * 16, fill="#e8e8e4")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, u), cx=640, cy=380)

    def cues(self):
        m = self.mode
        if m == "talk":
            return [("pop", k * 1.6) for k in range(int(self.dur / 1.6))]
        if m in ("trice", "near"):
            return [("pop", 0.12 * self.dur)]
        if m == "lean":
            return [("sparkle", 0.4 * self.dur)]
        return [("crickets", 0.0)]
