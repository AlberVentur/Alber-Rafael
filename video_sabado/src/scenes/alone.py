"""
Escenas de «¿Y si tu crush te dice que está sola en casa?».

DarkHouse: su sala sin luz, con la linterna (y la sartén de Toño).
CookMess: cocinan espagueti y todo sale volando. BoardGame: juego de mesa en el piso.
DadDoor: llegan sus papás y su papá te ve con la sartén en la mano.
"""
import math

from src.character import draw_character, draw_head
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import crush, heart
from src.scenes.day import bubble, steam, you
from src.scenes.see import cat

PAN = "#2a2a30"


def pan(p, x, y, ang=-1.2, s=1.0):
    """Sartén sostenida en (x, y); ang = dirección del mango hacia la olla."""
    ex, ey = x + math.cos(ang) * 60 * s, y + math.sin(ang) * 60 * s
    p.line([(x, y), (ex, ey)], "#5a3f36", 9 * s)
    p.ellipse(ex + math.cos(ang) * 34 * s, ey + math.sin(ang) * 34 * s, 38 * s, 30 * s, PAN)
    p.ellipse(ex + math.cos(ang) * 34 * s, ey + math.sin(ang) * 34 * s, 28 * s, 21 * s, "#3e3e46")


def dark_room(p):
    """Su sala a oscuras (colores ya apagados)."""
    p.rect(0, 0, 1280, 720, "#1c2030")
    p.rect(0, 520, 1280, 720, "#151824")
    p.rect(120, 380, 520, 520, "#252a3a", radius=20)                      # sofá
    p.rect(140, 330, 500, 400, "#2a3042", radius=20)
    p.rect(900, 160, 1080, 330, "#2a3456")                                 # ventana con luna
    p.circle(1000, 220, 26, "#8a92a8")
    p.rect(985, 160, 995, 330, "#1c2030")
    p.rect(700, 300, 820, 520, "#22263a", radius=6)                        # puerta a la cocina
    p.rect(620, 250, 680, 290, "#252a3a")                                  # cuadro


class DarkHouse(Scene):
    """mode: enter, noise, search, cabinet, reveal, lights."""
    PUNCH_MODES = ("noise", "reveal")

    def focus(self):
        return (680, 430)
    bg_color = "#1c2030"

    def background(self, p):
        if self.mode == "lights":
            props.living_room(p)
        else:
            dark_room(p)

    def beam(self, p, x, y, tx, ty, w=110):
        dx, dy = tx - x, ty - y
        d = math.hypot(dx, dy) or 1
        nx, ny = -dy / d, dx / d
        p.poly([(x, y), (tx + nx * w, ty + ny * w), (tx - nx * w, ty - ny * w)], "#5a5a50")
        p.ellipse(tx, ty, w * 0.9, w * 0.6, "#7a7660")

    def draw(self, p, t, u):
        m = self.mode
        if m == "lights":
            k = ease(seg(u, 0.0, 0.15))
            you(p, 560, 680, 1.0, eyes="wide" if u < 0.3 else "happy", mouth="smile" if u > 0.3 else None,
                look=(1, 0), arms="up")
            crush(p, 760, 680, 0.95, eyes="happy", mouth="smile", look=(-1, 0), arms="up" if (t * 2) % 1 < 0.5 else None)
            cat(p, 900, 690, 1.0, t, bowl=False)
            if k < 1:
                p.rect(0, 0, 1280, 720 * (1 - k), "#1c2030")
            return
        sx = math.sin(t * 1.3)
        if m in ("enter", "search"):
            tx, ty = 640 + 300 * sx, 420 + 40 * math.cos(t * 0.9)
        elif m in ("noise", "cabinet"):
            tx, ty = 760, 410
        else:
            tx, ty = 760, 430
        x = lerp(1180, 520, ease(seg(u, 0.0, 0.4))) if m == "enter" else 520
        walking = m == "enter" and u < 0.4
        # el haz va primero (detrás de los personajes)
        self.beam(p, x + 30, 520, tx, ty)
        if m in ("cabinet", "reveal"):
            op = ease(seg(u, 0.3, 0.45)) if m == "reveal" else 0
            shake = math.sin(t * 50) * 4 if m == "cabinet" else 0
            p.rect(700 + shake, 300, 820 + shake, 520, "#4a4a42", radius=6)
            if op:
                p.rect(700, 300, 700 + 120 * (1 - op), 520, "#3a3a34")
                cat(p, 760 + 120 * ease(seg(u, 0.45, 0.8)), 520, 1.3, t)
                p.rect(800 + 120 * ease(seg(u, 0.45, 0.8)), 440, 850 + 120 * ease(seg(u, 0.45, 0.8)), 480, "#e0c15a", radius=4)
            if m == "cabinet" and (t * 2) % 1 < 0.4:
                p.text(760, 270, "CRAC", 30, fill="#c9c4a0")
        if m == "noise" and u > 0.15:
            p.text(760 + math.sin(t * 40) * 3, 300, "¡CRAC!", 44, fill="#c9c4a0")
        scared = m in ("noise", "cabinet")
        h = you(p, x, 680, 1.0, phase=t * 4 if walking else None, eyes="wide" if scared or m == "enter" else "open",
                brows=True, mouth="o" if scared else None, look=(1 if tx > x else -1, -0.2), arms="hold",
                jitter=t if scared else 0)
        p.circle(h["L"][0], h["L"][1], 6, "#c9c4a0")                       # linterna
        pan(p, h["R"][0], h["R"][1], ang=-0.7)
        bx = x - 110
        crush(p, bx, 680, 0.9, phase=t * 4 if walking else None, eyes="wide" if scared else "open",
              brows=scared, look=(1, -0.2), arms="hold")
        if m == "reveal" and u > 0.55:
            p.text(640, 300, "¿¡MICHI!?", 40, fill="#e8e8e4")

    def camera(self, t, u):
        if self.mode in ("noise", "cabinet", "reveal"):
            return dict(zoom=lerp(1.2, 1.3, u), cx=640, cy=440,
                        shake=(math.sin(t * 40) * 3, 0) if self.mode == "noise" and u < 0.3 else (0, 0))
        return dict(zoom=lerp(1.05, 1.12, u), cx=640, cy=420)

    def cues(self):
        m = self.mode
        if m == "enter":
            return [("lock", 0.0)] + [("step", k * 0.5) for k in range(int(0.4 * self.dur / 0.5))]
        if m == "noise":
            return [("pop", 0.15 * self.dur), ("whoosh", 0.18 * self.dur)]
        if m == "cabinet":
            return [("pop", k * 0.5) for k in range(int(self.dur / 0.5))]
        if m == "reveal":
            return [("whoosh", 0.4 * self.dur), ("pop", 0.55 * self.dur)]
        if m == "lights":
            return [("ding", 0.0)]
        return [("crickets", 0.0)]


class CookMess(Scene):
    """Su cocina. mode: cook (la olla hierve), fly (el espagueti sale volando), sauce (salsa en tu cara), eat."""
    PUNCH_MODES = ("fly",)

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        m = self.mode
        if m == "eat":
            p.rect(380, 520, 900, 545, "#9b6a3f", radius=6)
            for x in (420, 860):
                p.line([(x, 545), (x, 700)], "#7e5636", 10)
            you(p, 520, 700, 1.0, sit=True, eyes="happy", mouth="smile", look=(1, 0), arms="hold")
            crush(p, 760, 700, 0.95, sit=True, eyes="happy", mouth="o" if (t * 3) % 1 < 0.4 else "smile",
                  look=(-1, 0), arms="hold")
            for x in (560, 720):
                p.ellipse(x, 512, 50, 12, "#f2f2ee")
                for k in range(5):
                    p.arc(x - 20 + k * 10, 505, 12, 6, 180, 360, "#e0c15a", 3)
                p.circle(x, 500, 10, "#c0504a")
            for i in range(4):                                               # salsa en la pared
                p.circle(300 + i * 220, 180 + (i % 2) * 60, 18 + i * 4, "#b05a4f")
            return
        # estufa
        p.rect(560, 470, 720, 530, "#3a3a40", radius=6)
        p.rect(580, 400, 700, 470, "#9aa3a8", radius=10)                    # olla
        steam(p, 640, 390, t, n=4, spread=20, height=120)
        if m in ("fly", "sauce"):
            for i in range(9):
                ph = (t * 0.9 + i / 9) % 1
                fx = 640 + math.cos(i * 0.7) * 380 * ph
                fy = 400 - math.sin(math.pi * ph) * 260 + ph * 120
                p.arc(fx, fy, 20, 10, 0, 300, "#e0c15a", 4)
            for i in range(5):
                p.circle(200 + i * 230, 140 + (i % 2) * 70, 16 + i * 3, "#b05a4f")
        her_kw = dict(eyes="happy", mouth="smile", look=(-1, 0))
        me_kw = dict(eyes="happy", mouth="smile", look=(1, 0))
        if m == "fly":
            her_kw = dict(eyes="wide", mouth="o", brows=True, look=(-0.5, -1), arms="up")
            me_kw = dict(eyes="wide", mouth="o", brows=True, look=(0.5, -1), arms="up")
        elif m == "sauce":
            her_kw = dict(eyes="happy", mouth="o" if (t * 4) % 1 < 0.5 else "smile", look=(-1, 0), arms="hold")
            me_kw = dict(eyes="closed", mouth="smile", look=(1, 0))
        h = you(p, 420, 690, 1.05, **me_kw)
        crush(p, 860, 690, 1.0, **her_kw)
        if m == "sauce":
            hx, hy = 420, 690 - (180 + 46 * 0.85) * 1.05
            for dx, dy, r in ((-14, -8, 12), (12, 10, 9), (20, -16, 7), (-4, 18, 8)):
                p.circle(hx + dx, hy + dy, r, "#b05a4f")
            p.arc(hx, hy - 40, 30, 14, 180, 360, "#e0c15a", 4)

    def camera(self, t, u):
        if self.mode == "sauce":
            return dict(zoom=lerp(1.5, 1.6, u), cx=560, cy=430)
        return dict(zoom=lerp(1.05, 1.12, u), cx=640, cy=420)

    def cues(self):
        m = self.mode
        if m == "fly":
            return [("whoosh", 0.05), ("pop", 0.3 * self.dur), ("pop", 0.5 * self.dur)]
        if m == "sauce":
            return [("pop", 0.1)]
        return [("sizzle", 0.0)]


class BoardGame(Scene):
    """En el piso de la sala con un juego de mesa. mode: play, win (ella gana otra vez)."""

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        p.ellipse(640, 660, 160, 40, "#e8e4dc")
        p.rect(560, 630, 720, 680, "#c9a27a", radius=4)
        for i in range(4):
            for j in range(2):
                p.rect(570 + i * 38, 636 + j * 22, 600 + i * 38, 654 + j * 22, ["#c0504a", "#4f6382"][(i + j) % 2])
        win = self.mode == "win" and u > 0.3
        you(p, 420, 680, 1.0, sit=True, eyes="closed" if win else "smirk", mouth="o" if win else None,
            brows=win, look=(1, 0.4), arms="up" if win else "hold")
        crush(p, 860, 680, 0.95, sit=True, eyes="happy", mouth="smile", look=(-1, 0.3),
              arms="up" if win and (t * 3) % 1 < 0.5 else "hold")
        if not win:
            dz = (t * 2) % 1
            p.rect(630 + dz * 30, 560 - math.sin(dz * math.pi) * 60, 650 + dz * 30, 580 - math.sin(dz * math.pi) * 60,
                   "#f6f6f2", radius=3)
        else:
            bubble(p, 900, 300, "¡Gané otra vez!", 24, tail=(-20, 40))

    def camera(self, t, u):
        return dict(zoom=lerp(1.25, 1.32, u), cx=640, cy=500)

    def cues(self):
        if self.mode == "win":
            return [("pop", 0.3 * self.dur), ("sparkle", 0.32 * self.dur)]
        return [("tick", k * 0.5) for k in range(int(self.dur / 0.5))]


def dad(p, x, y, s=1.35, **kw):
    kw.setdefault("hair", "short")
    h = draw_character(p, x, y, s, shirt="#5a6a7a", pants="#3a4252", **kw)
    r = 46 * s
    cy = y - 180 * s - r * 0.85
    p.rect(x - r * 0.5, cy + r * 0.38, x + r * 0.5, cy + r * 0.55, "#2a2420", radius=r * 0.1)   # bigote
    return h


class DadDoor(Scene):
    """La puerta se abre: sus papás. mode: arrive (te ve con la sartén), laugh, invite."""
    PUNCH_MODES = ("arrive",)

    def focus(self):
        return (1000, 330)

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        m = self.mode
        op = ease(seg(u, 0.0, 0.15)) if m == "arrive" else 1
        p.rect(980, 230, 1180, 620, "#f0c878")
        dad_kw = dict(eyes="smirk", look=(-1, 0.1), brows=True)
        if m == "laugh":
            dad_kw = dict(eyes="happy", mouth="o" if (t * 4) % 1 < 0.5 else "smile")
        elif m == "invite":
            dad_kw = dict(eyes="happy", mouth="smile", look=(-1, 0), arms="hold")
        if op > 0.5:
            dad(p, 1080, 680, 1.35, **dad_kw)
            draw_character(p, 1200, 680, 0.95, shirt="#b07ab0", pants="#5a5f66", hair="long",
                           eyes="happy", mouth="smile", look=(-1, 0))
        p.poly([(980, 230), (980 + 200 * (1 - op * 0.85), 240), (980 + 200 * (1 - op * 0.85), 610), (980, 620)], "#7a4a3a")
        scared = m == "arrive"
        h = you(p, 560, 690, 1.0, eyes="wide" if scared else "happy", brows=scared, mouth=None if scared else "smile",
                look=(1, -0.2), arms="hold" if scared else None)
        if scared:
            pan(p, h["R"][0], h["R"][1], ang=-0.6)
        crush(p, 760, 690, 0.95, eyes="happy", mouth="smile", look=(1, -0.2))
        if m == "arrive" and u > 0.5:
            bubble(p, 1000, 140, "¿Y tú quién eres?", 24, tail=(40, 40))
        if m == "invite" and u > 0.15:
            bubble(p, 1000, 140, "¿Vienes a cenar el domingo?", 22, tail=(40, 40))

    def camera(self, t, u):
        return dict(zoom=lerp(1.1, 1.18, u), cx=820, cy=420)

    def cues(self):
        if self.mode == "arrive":
            return [("lock", 0.0), ("ding", 0.5 * self.dur)]
        if self.mode == "laugh":
            return [("pop", k * 0.4) for k in range(int(self.dur / 0.4))]
        return [("pop", 0.15 * self.dur)]
