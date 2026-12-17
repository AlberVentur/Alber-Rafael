"""
Escenas de «¿Y si tu crush se mudara al lado de tu casa?».

Moving: las dos casas (la tuya a la izquierda, la de ella a la derecha) y el camión.
Windows: de noche, tu ventana frente a la suya; hablan con hojas de papel.
Fence: los dos jardines con la cerca; también la fiesta del barrio.
"""
import math

from src.character import draw_head
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import BGS, PINK, crush, dog, heart
from src.scenes.day import bubble, music_notes, tono, you
from src.scenes.night import moon, stars_bg

SIGN = "#f6f6f2"
INK = "#2f3b52"


def houses_bg(p, night=False):
    if night:
        p.vgradient(0, 0, 1280, 560, "#141c34", "#2c3a66", 24)
        stars_bg(p, 260, 40)
        moon(p, 640, 90, 28)
    else:
        p.vgradient(0, 0, 1280, 560, "#a9c9de", "#e4eef2", 24)
        for cx, cy in ((260, 90), (900, 70)):
            for dx, r in ((-30, 26), (0, 36), (34, 28)):
                p.circle(cx + dx, cy, r, "#f4f6f8")
    wall = ("#6a6a7a", "#5a4e5e") if night else ("#c9b49a", "#b79fa9")
    roof = ("#3a3446", "#4a3a48") if night else ("#7a5a4a", "#8a5a62")
    lit = "#f0c878"
    # tu casa
    p.poly([(40, 240), (300, 100), (560, 240)], roof[0])
    p.rect(70, 240, 530, 560, wall[0])
    p.rect(120, 300, 240, 400, lit if night else "#dce6f2", outline="#e9e1d6", width=6)
    p.rect(360, 300, 480, 400, lit if night else "#dce6f2", outline="#e9e1d6", width=6)
    p.rect(250, 420, 330, 560, "#4f6382")
    # su casa
    p.poly([(720, 240), (980, 100), (1240, 240)], roof[1])
    p.rect(750, 240, 1210, 560, wall[1])
    p.rect(800, 300, 920, 400, lit if night else "#dce6f2", outline="#e9e1d6", width=6)
    p.rect(1040, 300, 1160, 400, lit if night else "#dce6f2", outline="#e9e1d6", width=6)
    p.rect(930, 420, 1010, 560, "#7a4a3a")
    # pasto, banqueta y calle
    p.rect(0, 560, 1280, 620, "#5f8a5a" if not night else "#2f4a34")
    p.rect(0, 620, 1280, 640, "#c9c4b8" if not night else "#5a5c62")
    p.rect(0, 640, 1280, 720, "#6a6c72" if not night else "#3a3c42")
    for x in range(40, 1280, 160):
        p.rect(x, 676, x + 80, 684, "#e8e4dc" if not night else "#9a9890")


BGS.setdefault("houses", houses_bg)
BGS.setdefault("houses_night", lambda p: houses_bg(p, night=True))


def truck(p, x, y=640):
    p.rect(x, y - 190, x + 330, y - 40, "#e8e4dc", radius=10)
    p.text(x + 165, y - 120, "MUDANZAS", 30, fill="#4f6382")
    p.rect(x + 330, y - 140, x + 430, y - 40, "#4f6382", radius=14)
    p.rect(x + 360, y - 125, x + 415, y - 85, "#c9d6f2", radius=6)
    for wx in (x + 70, x + 260, x + 370):
        p.circle(wx, y - 36, 26, "#1a1a1a")
        p.circle(wx, y - 36, 11, "#9a9890")


def box(p, x, y, w=70, h=56, label=None, open_=False):
    p.rect(x - w / 2, y - h, x + w / 2, y, "#c49a6a", radius=4)
    p.line([(x - w / 2, y - h + 10), (x + w / 2, y - h + 10)], "#a87e50", 4, rounded=False)
    if label:
        p.text(x, y - h / 2 + 6, label, 13, fill="#5a3f26")
    if open_:
        p.poly([(x - w / 2, y - h), (x - w / 2 - 20, y - h - 24), (x - 4, y - h - 10)], "#b08656")
        p.poly([(x + w / 2, y - h), (x + w / 2 + 20, y - h - 24), (x + 4, y - h - 10)], "#b08656")


def comic(p, x, y, r=0.0, c="#c0504a"):
    p.rect(x - 22, y - 30, x + 22, y + 30, c, radius=3)
    p.rect(x - 16, y - 22, x + 16, y + 2, "#e0c15a", radius=2)
    p.text(x, y + 16, "¡POW!", 10, fill="#ffffff")


def paper(p, x, y, text, w=230, h=150, size=24, tilt=0):
    p.rect(x - w / 2, y - h / 2, x + w / 2, y + h / 2, SIGN, radius=4)
    lines = text.split("|")
    for i, ln in enumerate(lines):
        p.text(x, y + (i - (len(lines) - 1) / 2) * size * 1.3, ln, size, fill=INK)


class Moving(Scene):
    """
    El día de la mudanza. mode: truck, peek, her_out, wave, duck, help, heavy, box_fall,
    dog, doorstep (noche), kiss (noche), run_in (noche).
    """
    NIGHT = {"doorstep", "kiss", "run_in"}

    def background(self, p):
        houses_bg(p, night=self.mode in self.NIGHT)

    def draw(self, p, t, u):
        m = self.mode
        if m in ("truck", "peek", "her_out", "wave", "duck"):
            tx = lerp(1300, 760, ease(seg(u, 0.0, 0.4))) if m == "truck" else 760
            truck(p, tx)
            if m == "truck" and u > 0.45:
                for i, (bx, lab) in enumerate(((700, "COCINA"), (640, "LIBROS"), (690, "ROPA"))):
                    if u > 0.45 + i * 0.12:
                        box(p, bx, 620 if i < 2 else 564, label=lab)
        # tú en la ventana de la derecha de tu casa
        if m in ("peek", "her_out", "wave", "duck"):
            p.rect(360, 300, 480, 400, "#dce6f2")
            if m == "duck":
                y = lerp(370, 450, ease(seg(u, 0.1, 0.25)))
            else:
                y = 370
            if y < 440:
                draw_head(p, 430, y, 34, eyes="wide" if m in ("wave", "duck") else "open", look=(1, 0),
                          brows=m in ("wave", "duck"))
            p.rect(360, 300, 400, 400, "#b05a4f")                                     # cortina
            p.rect(360, 300, 480, 400, None, outline="#e9e1d6", width=6)
            p.rect(350, 400, 490, 412, "#e9e1d6")
        if m in ("her_out", "wave"):
            x = lerp(900, 860, ease(seg(u, 0, 0.3))) if m == "her_out" else 860
            h = crush(p, x, 620, 0.95, phase=t * 5 if m == "her_out" and u < 0.3 else None,
                      eyes="open" if m == "her_out" else "happy", mouth="smile" if m == "wave" else None,
                      look=(-1, -0.6) if m == "wave" else (0, -0.2),
                      arms="up" if m == "wave" and (t * 3) % 1 < 0.5 else None)
            if m == "her_out":
                box(p, x - 70, 620, 60, 46, "PELUCHES")
            if m == "wave" and u > 0.2:
                bubble(p, 760, 230, "¡Hola!", 24, tail=(-20, 40))
        if m in ("help", "heavy", "box_fall"):
            crush(p, 980, 620, 0.95, eyes="happy", mouth="smile", look=(-1, 0), arms="hold" if m == "help" else None)
            if m == "help":
                x = lerp(300, 820, ease(seg(u, 0.0, 0.5)))
                you(p, x, 620, 1.0, phase=t * 5 if u < 0.5 else None, eyes="happy", mouth="smile", look=(1, 0))
                if u > 0.55:
                    box(p, 920, 560, 60, 46, "LIBROS")
            elif m == "heavy":
                x = lerp(900, 640, u)
                wob = math.sin(t * 25) * 4
                h = you(p, x + wob, 620, 1.0, phase=t * 3, eyes="happy", mouth="smile", arms="hold", look=(-1, 0))
                box(p, x + wob, 520, 90, 70, "LIBROS")
                for i in range(3):
                    ph = (t * 1.5 + i / 3) % 1
                    p.ellipse(x - 40 - ph * 10, 440 + ph * 40, 5, 8, "#8fb3d9")
            else:
                k = ease(seg(u, 0.1, 0.3))
                you(p, 640, 620, 1.0, eyes="wide", brows=True, mouth="o", arms="hold", look=(0, 0.6))
                p.rect(595, 600, 685, 620, "#c49a6a", radius=4)
                for i in range(7):
                    ang = -0.9 + i * 0.3
                    d = 30 + 120 * k
                    comic(p, 640 + math.sin(ang) * d, 600 - math.cos(ang) * d * 0.6 * (1 - k) + 0 * k,
                          c=["#c0504a", "#4f6382", "#5f8a6a", "#e0a062"][i % 4])
        if m == "dog":
            x = lerp(1100, -100, ease(seg(u, 0.05, 0.6)))
            dog(p, x, 600, 1.0, t)
            crush(p, 980, 620, 0.95, eyes="wide", brows=True, mouth="o", look=(-1, 0), arms="up")
            you(p, 640, 620, 1.0, eyes="wide", mouth="o", look=(-1 if u > 0.3 else 1, 0))
            if u > 0.25:
                bubble(p, 980, 330, "¡Toby, no!", 24, tail=(0, 40))
        if m in ("doorstep", "kiss", "run_in"):
            if m == "run_in":
                x = lerp(900, 975, ease(seg(u, 0.0, 0.4)))
                if u < 0.45:
                    crush(p, x, 600, 0.9, phase=t * 6, eyes="happy", mouth="smile")
                p.rect(930, 420, 1010, 560, "#f0c878" if u < 0.5 else "#7a4a3a")
                you(p, 820, 620, 1.0, eyes="happy", mouth="smile", look=(1, -0.2))
                heart(p, 820 + 20 * math.sin(t * 3), 380, 16)
            else:
                crush(p, 900, 620, 0.95, eyes="happy" if m == "kiss" else "open", mouth="smile",
                      look=(-1, 0), arms="hold" if m == "kiss" else None)
                you(p, lerp(760, 830, ease(seg(u, 0.2, 0.4))) if m == "kiss" else 780, 620, 1.0,
                    eyes="wide" if m == "kiss" and u > 0.4 else "happy", mouth="smile", look=(1, 0))
                if m == "kiss" and u > 0.4:
                    for j in range(4):
                        ph = (t * 0.6 + j / 4) % 1
                        heart(p, 840 + j * 20, 400 - ph * 120, 12 * (1 - ph) + 4)
                if m == "doorstep":
                    for i in range(11):
                        if u > i / 12:
                            p.text(500 + i * 36, 655, str(i + 1), 18, fill="#e8e8e4")

    def camera(self, t, u):
        m = self.mode
        if m in ("peek", "duck"):
            return dict(zoom=lerp(1.9, 2.05, u), cx=440, cy=360)
        if m in ("her_out", "wave"):
            return dict(zoom=1.2, cx=680, cy=400)
        if m in ("box_fall", "kiss"):
            return dict(zoom=lerp(1.35, 1.45, u), cx=760, cy=470)
        if m in ("doorstep", "run_in"):
            return dict(zoom=1.25, cx=820, cy=430)
        return dict(zoom=lerp(1.03, 1.1, u), cx=640, cy=380)

    def cues(self):
        m = self.mode
        if m == "truck":
            return [("whoosh", 0.0)] + [("pop", (0.45 + i * 0.12) * self.dur) for i in range(3)]
        if m in ("wave",):
            return [("pop", 0.2 * self.dur)]
        if m == "duck":
            return [("whoosh", 0.1 * self.dur)]
        if m == "box_fall":
            return [("pop", 0.1 * self.dur), ("whoosh", 0.12 * self.dur)]
        if m == "dog":
            return [("run_step", k * 0.15) for k in range(int(0.6 * self.dur / 0.15))]
        if m == "kiss":
            return [("sparkle", 0.4 * self.dur)]
        if m in ("doorstep",):
            return [("step", self.dur * i / 12) for i in range(11)]
        if m in ("help", "heavy"):
            return [("step", k * 0.4) for k in range(int(self.dur / 0.4))]
        return [("birds", 0.0)]


class Windows(Scene):
    """
    De noche, tu ventana (izquierda) frente a la suya (derecha).
    mode: discover, close, sign, signs, light_off, cups, cups_talk, tono.
    opts: her (texto de su hoja), me (texto de tu hoja); usar | para saltos de línea.
    """
    bg_color = "#141c34"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#141c34", "#2c3a66", 24)
        stars_bg(p, 720, 50, seed=7)
        moon(p, 640, 120, 30)
        p.rect(0, 0, 470, 720, "#6a6a7a")                                    # tu pared
        p.rect(810, 0, 1280, 720, "#5a4e5e")                                 # su pared
        for x0 in (0, 810):
            for i in range(0, 720, 36):
                p.line([(x0, i), (x0 + 470, i)], "#5e5e6e" if x0 == 0 else "#4e4252", 2, rounded=False)

    def window(self, p, x0, x1, lit=True):
        p.rect(x0, 160, x1, 560, "#f0c878" if lit else "#1d2236")
        if lit:
            p.vgradient(x0 + 8, 168, x1 - 8, 552, "#f3d69a", "#e2b86a", 10)

    def frame(self, p, x0, x1):
        p.rect(x0, 160, x1, 560, None, outline="#e9e1d6", width=12)
        p.rect(x0 - 20, 556, x1 + 20, 580, "#e9e1d6")

    def draw(self, p, t, u):
        m = self.mode
        her_lit = not (m == "light_off" and u > 0.55)
        self.window(p, 60, 420, True)
        self.window(p, 860, 1220, her_lit)
        # tú
        blink = self.blink_at(t, 2.7)
        me_e = dict(eyes="open", look=(1, 0), blink=blink)
        her_e = dict(eyes="open", look=(-1, 0), blink=self.blink_at(t, 3.1, 1.0))
        if m in ("discover",):
            me_e = dict(eyes="wide" if u > 0.35 else "open", brows=u > 0.35, look=(1, 0))
            her_e = dict(eyes="wide" if u > 0.5 else "open", brows=u > 0.5, look=(-1, 0))
        elif m in ("sign", "signs", "cups", "cups_talk", "light_off", "tono"):
            me_e = dict(eyes="happy", mouth="smile", look=(1, 0))
            her_e = dict(eyes="happy", mouth="smile", look=(-1, 0))
        me_f = (lambda *a, **k: tono(*a, headband=None, **k)) if m == "tono" else you
        me_f(p, 240, 760, 1.6, arms="hold" if m in ("sign", "signs", "cups", "cups_talk", "tono") else None, **me_e)
        if her_lit:
            crush(p, 1040, 760, 1.6, arms="hold" if m in ("sign", "signs", "cups", "cups_talk") else None, **her_e)
        # cortinas
        if m == "close":
            k = ease(seg(u, 0.35, 0.55))
            for x0, x1 in ((60, 420), (860, 1220)):
                w = (x1 - x0) / 2 * k
                p.rect(x0, 168, x0 + w, 552, "#b05a4f" if x0 == 60 else "#8a6a94")
                p.rect(x1 - w, 168, x1, 552, "#b05a4f" if x0 == 60 else "#8a6a94")
        if m == "discover":
            k = 1 - ease(seg(u, 0.0, 0.3))
            p.rect(60, 168, 60 + 180 * k, 552, "#b05a4f")
            p.rect(420 - 180 * k, 168, 420, 552, "#b05a4f")
            if u > 0.6:
                p.line([(430, 620), (850, 620)], "#e8e8e4", 3)
                p.text(640, 650, "3 metros", 26, fill="#e8e8e4")
        p.rect(0, 570, 470, 720, "#6a6a7a")
        p.rect(810, 570, 1280, 720, "#5a4e5e")
        self.frame(p, 60, 420)
        self.frame(p, 860, 1220)
        if m in ("sign", "light_off") and self.opts.get("her") and (u > 0.12):
            paper(p, 1040, 245, self.opts["her"], h=130, size=22)
        if m == "sign" and self.opts.get("me") and u > 0.12:
            paper(p, 240, 245, self.opts["me"], h=130, size=self.opts.get("size", 22))
        if m == "signs":
            texts_me = ("¿Spider-Man?", "¡Yo también!", "jajaja")
            texts_her = ("¡Batman!", "¿Tu color?", "Azul :)")
            i = int(t / 1.4) % 3
            paper(p, 240, 245, texts_me[i], h=110)
            paper(p, 1040, 245, texts_her[(i + 1) % 3], h=110)
            for j in range(min(12, int(t / 0.7))):                                    # hojas usadas
                p.rect(100 + (j * 37) % 280, 600 + (j % 3) * 8, 150 + (j * 37) % 280, 630 + (j % 3) * 8,
                       SIGN, radius=3)
        if m in ("cups", "cups_talk"):
            sag = 40 + 6 * math.sin(t * 2)
            pts = [(330 + i * (620 / 20), 330 + sag * math.sin(math.pi * i / 20)) for i in range(21)]
            p.line(pts, "#e8e4dc", 3)
            for x in (320, 960):
                p.poly([(x - 18, 310), (x + 18, 310), (x + 12, 350), (x - 12, 350)], "#c0504a")
            if m == "cups_talk":
                for j in range(3):
                    ph = (t * 0.8 + j / 3) % 1
                    p.text(lerp(360, 920, ph), 280 + sag * math.sin(math.pi * ph) - 30, "?", 22, fill="#e8e8e4")
        if m == "tono" and u > 0.15:
            paper(p, 240, 245, "Yo también|quiero|una vecina", h=130, size=22)

    def camera(self, t, u):
        if self.mode == "tono":
            return dict(zoom=lerp(1.0, 1.8, ease(seg(u, 0.05, 0.4))), cx=lerp(640, 300, ease(seg(u, 0.05, 0.4))), cy=360)
        return dict(zoom=lerp(1.0, 1.05, u), cx=640, cy=360)

    def cues(self):
        m = self.mode
        if m == "close":
            return [("whoosh", 0.4 * self.dur)]
        if m in ("sign", "tono"):
            return [("pop", 0.12 * self.dur)]
        if m == "signs":
            return [("pop", k * 1.4) for k in range(int(self.dur / 1.4))]
        if m == "light_off":
            return [("pop", 0.12 * self.dur), ("tick", 0.55 * self.dur)]
        if m == "discover":
            return [("whoosh", 0.05), ("ding", 0.6 * self.dur)]
        return [("crickets", 0.0)]


class Fence(Scene):
    """
    Los dos jardines con la cerca. mode: talk, dog (el perro te persigue), party, sing, dance.
    """

    def background(self, p):
        party = self.mode in ("party", "sing", "dance")
        if party:
            p.vgradient(0, 0, 1280, 560, "#1e2440", "#4a3a5a", 24)
            stars_bg(p, 260, 30)
        else:
            p.vgradient(0, 0, 1280, 560, "#e9a46a", "#f2d2a8", 24)
        p.rect(0, 380, 1280, 720, "#5f8a5a" if not party else "#2f4a34")
        if not party:
            p.rect(0, 380, 1280, 400, "#4f7a4a")
            # cerca de madera en el centro (vertical en perspectiva: tablones horizontales)
            for x in range(0, 1280, 50):
                p.rect(x + 4, 400, x + 44, 560, "#c9a27a", radius=6)
            p.rect(0, 440, 1280, 456, "#a8805a")
            p.rect(0, 510, 1280, 526, "#a8805a")
        else:
            for i in range(4):
                p.rect(100 + i * 300, 500, 300 + i * 300, 520, "#9b6a3f", radius=4)

    def lights(self, p, t):
        for row in range(2):
            pts = [(x, 80 + row * 70 + 30 * math.sin(math.pi * (x % 320) / 320)) for x in range(0, 1300, 20)]
            p.line(pts, "#2a2a30", 2)
            for i, (x, y) in enumerate(pts[::2]):
                on = (i + int(t * 3)) % 3
                p.circle(x, y + 8, 7, ["#e0c15a", PINK, "#8fb3d9"][on])

    def draw(self, p, t, u):
        m = self.mode
        if m == "talk":
            you(p, 420, 720, 1.4, eyes="happy", mouth="smile", look=(1, 0))
            crush(p, 860, 720, 1.4, eyes="happy", mouth="o" if (t * 3) % 1 < 0.4 else "smile", look=(-1, 0))
            p.rect(0, 560, 1280, 720, "#5f8a5a")
        elif m == "dog":
            x = 300 + ((t * 300) % 900)
            you(p, x, 690, 1.1, phase=t * 8, run=True, eyes="wide", mouth="o", look=(1, 0))
            dog(p, x - 160, 680, 1.2, t)
            crush(p, 1100, 640, 1.1, eyes="happy", mouth="smile", look=(-1, 0), arms="up" if (t * 2) % 1 < 0.5 else None)
        else:
            self.lights(p, t)
            for i, x in enumerate((120, 260, 1100, 1200)):
                hop = abs(math.sin(t * 4 + i)) * 10
                draw_neighbor(p, x, 640 - hop, i, t)
            if m == "party":
                crush(p, 820, 640, 1.0, eyes="happy", mouth="smile", look=(-1, 0))
                you(p, 620, 640, 1.0, eyes="happy", mouth="smile", look=(1, 0))
                music_notes(p, 700, 400, t)
            elif m == "sing":
                tono(p, 640, 640, 1.1, headband=None, eyes="closed", mouth="o", arms="up" if (t * 2) % 1 < 0.5 else None)
                p.rect(668, 470, 680, 520, "#2a2a30", radius=4)
                p.circle(674, 465, 12, "#6b6b72")
                music_notes(p, 680, 380, t, n=5)
                crush(p, 900, 640, 0.9, eyes="happy", mouth="smile", look=(-1, 0))
                you(p, 400, 640, 0.9, eyes="smirk", look=(1, 0))
            elif m == "dance":
                sw = math.sin(t * 4)
                crush(p, 720 + sw * 10, 640, 1.0, eyes="happy", mouth="smile", arms="up" if sw > 0 else "hold",
                      look=(-1, 0))
                you(p, 560 - sw * 14, 640 - abs(sw) * 14, 1.0, eyes="happy" if sw > 0 else "wide",
                    mouth="o" if sw < 0 else "smile", arms="up" if sw < 0 else None, look=(1, 0))
                music_notes(p, 640, 380, t)

    def camera(self, t, u):
        if self.mode == "talk":
            return dict(zoom=lerp(1.0, 1.05, u), cx=640, cy=360)
        if self.mode == "dance":
            return dict(zoom=lerp(1.2, 1.3, u), cx=640, cy=430)
        return dict(zoom=lerp(1.03, 1.08, u), cx=640, cy=380)

    def cues(self):
        m = self.mode
        if m == "dog":
            return [("run_step", k * 0.15) for k in range(int(self.dur / 0.15))]
        if m == "talk":
            return [("birds", 0.0)]
        return [("pop", k * 0.5) for k in range(int(self.dur / 0.5))]


NEIGHBOR_SHIRTS = ["#8fae83", "#e0c15a", "#7f93b8", "#c0504a"]


def draw_neighbor(p, x, y, i, t):
    from src.character import draw_character
    return draw_character(p, x, y, 0.8, shirt=NEIGHBOR_SHIRTS[i], pants="#5a5f66",
                          hair=["short", "long", "curly", "none"][i], eyes="happy", mouth="smile",
                          arms="up" if (t * 2 + i * 0.3) % 1 < 0.5 else None)
