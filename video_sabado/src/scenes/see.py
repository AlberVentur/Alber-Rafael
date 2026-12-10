"""
Escenas de «¿Qué pasaría si pudieras ver todo lo que hace tu crush?».

El recurso principal es la pantalla dividida (`Split`): a la izquierda tú, con
los ojos cerrados; a la derecha, tu crush «EN VIVO» haciendo algo (mode).
"""
import math

import numpy as np
from PIL import Image

from src.character import draw_head, draw_lying
from src.painter import Painter
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import (BGS, CRUSH_PANTS, CRUSH_TOP, PINK, classroom, crush, desk, heart,
                              street_bg, yard)
from src.scenes.day import bubble, music_notes, you

ROOM_WALL, ROOM_BED = "#cdb6c0", "#8e6a86"


def crush_room(p):
    """Cuarto de ella (ocupa la mitad derecha del cuadro)."""
    p.rect(0, 0, 1280, 720, ROOM_WALL)
    props.wood_floor(p, 560)
    p.rect(0, 545, 1280, 562, "#b79fa9")
    p.rect(1010, 90, 1220, 300, "#e9e1d6", radius=6)                  # ventana
    p.vgradient(1022, 102, 1208, 288, "#a9c9de", "#e7eef0", 10)
    p.rect(1110, 102, 1120, 288, "#e9e1d6")
    for i, c in enumerate(("#e0c15a", "#8fb3d9", PINK)):              # pósters
        p.rect(700 + i * 90, 130 + (i % 2) * 30, 770 + i * 90, 230 + (i % 2) * 30, c, radius=4)
    p.rect(760, 400, 1240, 440, "#6b4f5e", radius=10)                 # cabecera
    p.rect(760, 440, 1240, 560, ROOM_BED, radius=12)                  # cama
    p.rect(680, 450, 745, 560, "#8a6a4a", radius=4)                   # mesita
    props.plant(p, 1235, 560, 0.7)


def crush_mirror_room(p):
    crush_room(p)
    p.rect(1040, 120, 1200, 470, "#7d6247", radius=8)                 # espejo de cuerpo entero
    p.vgradient(1052, 132, 1188, 458, "#e6eef3", "#cfdce6", 10)
    p.line([(1070, 170), (1110, 150)], "#ffffff", 5)


def cat(p, x, y, s, t, bowl=False):
    c, cd = "#e0a062", "#b77c45"
    tail = math.sin(t * 5) * 14 * s
    p.line([(x - 40 * s, y - 20 * s), (x - 70 * s, y - 50 * s + tail)], c, 9 * s)
    p.ellipse(x, y - 24 * s, 42 * s, 24 * s, c)
    for dx in (-25, -8, 12, 28):
        p.line([(x + dx * s, y - 10 * s), (x + dx * s, y)], cd, 7 * s)
    hx, hy = x + 40 * s, y - 52 * s
    p.circle(hx, hy, 22 * s, c)
    for side in (-1, 1):
        p.poly([(hx + side * 6 * s, hy - 16 * s), (hx + side * 22 * s, hy - 34 * s),
                (hx + side * 22 * s, hy - 8 * s)], c)
        p.ellipse(hx + side * 8 * s, hy - 2 * s, 4 * s, 6 * s, "#2a2a2a")
    if bowl:
        p.ellipse(hx + 6 * s, hy + 30 * s, 26 * s, 9 * s, "#e8e8e4")
        p.rect(hx - 20 * s, hy + 30 * s, hx + 32 * s, hy + 46 * s, "#4f6382", radius=6 * s)


def headphones(p, x, y, r):
    p.arc(x, y - r * 0.1, r * 1.08, r * 1.08, 190, 350, "#3a3a3a", r * 0.14)
    for side in (-1, 1):
        p.rect(x + side * r * 1.05 - r * 0.18, y - r * 0.1, x + side * r * 1.05 + r * 0.18, y + r * 0.35,
               "#b05a4f", radius=r * 0.1)


def alarm_clock(p, x, y, t, ringing):
    j = math.sin(t * 60) * 3 if ringing else 0
    p.circle(x + j, y, 22, "#d8d2c8")
    p.circle(x + j, y, 17, "#f2f0ea")
    p.line([(x + j, y), (x + j, y - 11)], "#2a2a2a", 3)
    p.line([(x + j, y), (x + j + 8, y + 4)], "#2a2a2a", 3)
    for side in (-1, 1):
        p.circle(x + j + side * 16, y - 20, 7, "#b05a4f")
    if ringing:
        for k in range(3):
            p.arc(x, y, 34 + k * 10, 34 + k * 10, 300, 340, "#2a2a2a", 3)
            p.arc(x, y, 34 + k * 10, 34 + k * 10, 200, 240, "#2a2a2a", 3)


# ------------------------------------------------------------------ pantalla dividida
class Split(Scene):
    """
    Pantalla dividida. opts:
      bg   -> fondo de tu lado (bedroom/kitchen/street/class/yard)
      me   -> closed | smile | laugh | wide (siempre ojos cerrados salvo 'wide')
      mode -> actividad de ella: sleep, alarm, breakfast, mirror, dance, notebook,
              drawing, phone, photo, rehearse, night
    """

    RIGHT_BG = {"sleep": crush_room, "alarm": crush_room, "breakfast": props.kitchen,
                "mirror": crush_mirror_room, "dance": street_bg, "notebook": classroom,
                "drawing": None, "phone": yard, "photo": None, "rehearse": classroom,
                "night": crush_room}

    def __init__(self, beat):
        super().__init__(beat)
        self._bgs = None

    def _backgrounds(self):
        L = Painter.blank("#ffffff")
        BGS[self.opts.get("bg", "bedroom")](L)
        R = Painter.blank("#f2efe8")
        f = self.RIGHT_BG.get(self.mode)
        if f:
            f(R)
        return L, R

    def render(self, t):
        if self._bgs is None:
            self._bgs = self._backgrounds()
        u = clamp(t / self.dur)
        L, R = self._bgs[0].copy(), self._bgs[1].copy()
        self.draw_me(L, t, u)
        self.draw_her(R, t, u)
        k = R.k
        R.img.paste(L.img.crop((0, 0, 640 * k, 720 * k)), (0, 0))
        R.rect(636, 0, 644, 720, "#f2f0ea")
        R.rect(664, 20, 800, 56, "#b05a4f", radius=8)
        if (t * 1.5) % 1 < 0.6:
            R.circle(682, 38, 7, "#ffffff")
        R.text(742, 38, "EN VIVO", 18, fill="#ffffff")
        img = R.camera(zoom=lerp(1.0, 1.03, u))
        tint = self.opts.get("tint")
        if tint:
            a = np.asarray(img, np.float32) * np.array(self.TINTS[tint], np.float32)
            img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        return img

    def draw_me(self, p, t, u):
        me = self.opts.get("me", "closed")
        e = {"closed": dict(eyes="closed"), "smile": dict(eyes="closed", mouth="smile"),
             "laugh": dict(eyes="happy", mouth="smile"), "wide": dict(eyes="wide", brows=True, mouth="o")}[me]
        x = 320 + (math.sin(t * 20) * 3 if me == "laugh" else 0)
        you(p, x, 900, 1.9, **e)
        if me in ("closed", "smile"):                                  # «visión»: ondas sobre la frente
            hy = 900 - (180 + 46 * 0.85) * 1.9
            for i in range(3):
                ph = (t * 0.8 + i / 3) % 1
                p.arc(x, hy - 40, 40 + ph * 120, 20 + ph * 50, 200, 340, "#8fb3d9", 4 * (1 - ph) + 1)

    def draw_her(self, p, t, u):
        m = self.mode
        if m in ("sleep", "alarm", "night"):
            wake = m == "night" and u > 0.6
            hit = m == "alarm" and (u * 5) % 1 > 0.7
            eyes = "closed"
            if m == "alarm" and hit:
                eyes = "sleepy"
            if wake:
                eyes = "wink"
            draw_lying(p, 830, 470, 0.85, shirt=CRUSH_TOP, hair="long", eyes=eyes,
                       mouth="smile" if m == "night" else None, look=(-0.6, 0.3))
            p.rect(880, 465, 1240, 560, ROOM_BED, radius=12)          # cobija
            p.rect(880, 465, 1240, 480, "#a5809b", radius=8)
            if m == "sleep":
                p.ellipse(830, 520, 60, 28, "#d9a86a")                 # almohada-pan
                p.ellipse(830, 512, 52, 18, "#f0d6a8")
            if m in ("sleep", "night") and not wake:
                for i in range(3):
                    ph = (t * 0.5 + i / 3) % 1
                    p.text(860 + ph * 40, 420 - ph * 80, "z", 16 + ph * 18, fill="#6b4f5e")
            if m == "alarm":
                ring = not hit
                alarm_clock(p, 712, 425, t, ring)
                if hit:
                    p.line([(800, 470), (740, 430), (715, 410)], "#0d0d0d", 9)
                    p.circle(715, 410, 9, "#0d0d0d")
                n = min(5, 1 + int(u * 5))
                p.text(1150, 360, f"x{n}", 40, fill="#6b4f5e")
        elif m == "breakfast":
            stolen = u > 0.45
            crush(p, 900, 640, 1.15, arms="hold", eyes="wide" if stolen else "happy",
                  brows=stolen, mouth="o" if stolen else "smile", look=(1, 0))
            if not stolen:
                hx, hy = 900, 640 - (180 - 52) * 1.15
                p.ellipse(hx, hy, 40, 12, "#e8e8e4")
                p.rect(hx - 40, hy, hx + 40, hy + 24, "#4f6382", radius=10)
            cx = lerp(1300, 1130, ease(seg(u, 0.25, 0.45)))
            if stolen:
                cx = lerp(1130, 1300, ease(seg(u, 0.7, 0.95)))
            cat(p, cx, 398, 1.1, t, bowl=stolen)
        elif m == "mirror":
            n = min(10, 1 + int(u * 11))
            smile = (t * 1.6) % 1 < 0.5
            e = dict(eyes="happy", mouth="smile") if smile else dict(eyes="open", look=(1, 0))
            crush(p, 900, 640, 1.15, **e)
            draw_head(p, 1120, 270, 50, hair="long", **e)
            p.text(780, 150, f"x{n}", 40, fill="#6b4f5e")
        elif m == "dance":
            bob = abs(math.sin(t * 6)) * 14
            arms = "up" if (t * 1.5) % 1 < 0.5 else None
            crush(p, 960, 600 - bob, 0.95, arms=arms, phase=t * 6 if not arms else None,
                  eyes="happy", mouth="smile")
            hr = 46 * 0.95
            headphones(p, 960, 600 - bob - (180 + 46 * 0.85) * 0.95, hr)
            music_notes(p, 1040, 360, t, n=3)
        elif m == "notebook":
            crush(p, 960, 690, 1.15, sit=True, arms="hold", look=(0, 1), eyes="open",
                  blink=self.blink_at(t, 2.6))
            desk(p, 960, 590, 1.15)
            p.rect(900, 560, 1020, 580, "#f2f0ea", radius=3)
            px = 940 + math.sin(t * 9) * 25
            p.line([(px, 565), (px + 20, 530)], "#d1a24a", 5)
        elif m == "drawing":
            p.rect(690, 60, 1240, 700, "#f6f3ea", outline="#cfc6b5", width=4, radius=8)
            for y in range(120, 700, 40):
                p.line([(700, y), (1230, y)], "#d6dfe6", 2, rounded=False)
            p.line([(760, 60), (760, 700)], "#e3b2b2", 2, rounded=False)
            k = ease(seg(u, 0.1, 0.4))
            if k > 0.05:
                draw_head(p, 965, 360, 130 * k, eyes="happy", mouth="smile")
            if u > 0.45:
                for i, (hx, hy) in enumerate(((800, 160), (1150, 180), (1130, 560), (820, 580))):
                    if u > 0.45 + i * 0.08:
                        heart(p, hx, hy, 26)
        elif m == "phone":
            crush(p, 960, 660, 1.15, sit=True, arms="hold", look=(0, 1),
                  eyes="happy" if u > 0.5 else "open", mouth="smile" if u > 0.5 else None)
            hx, hy = 960, 660 - (137 - 52) * 1.15
            p.rect(hx - 22, hy - 36, hx + 22, hy + 6, "#1a1a1a", radius=6)
            p.rect(700, 560, 1240, 580, "#9b7a52", radius=4)
        elif m == "photo":
            p.rect(0, 0, 1280, 720, "#c7bda8")
            p.rect(780, 40, 1140, 720, "#1a1a1a", radius=36)
            p.rect(794, 54, 1126, 720, "#e7eef0", radius=26)
            draw_head(p, 960, 330, 110, eyes="happy", mouth="smile")
            p.rect(860, 460, 1060, 720, "#a7acb3", radius=40)
            k = ease(seg(u, 0.35, 0.5))
            heart(p, 1070, 160, 34 * k + 1 + 4 * math.sin(t * 8) * k)
            p.circle(1150, 640, 30, "#0d0d0d")
        elif m == "rehearse":
            crush(p, 900, 700, 1.15, look=(1, -0.2), eyes="open", mouth="o" if (t * 4) % 1 < 0.5 else None)
            if u > 0.15:
                bubble(p, 1010, 470, "¿Vamos por un helado?", 20, tail=(-40, 40))

    def cues(self):
        m = self.mode
        c = [("whoosh", 0.0)]
        if m == "alarm":
            c += [("alarm", k * self.dur / 5) for k in range(5)]
        elif m == "breakfast":
            c += [("pop", 0.45 * self.dur)]
        elif m in ("mirror",):
            c += [("tick", k / 1.6) for k in range(int(self.dur * 1.6))]
        elif m == "drawing":
            c += [("sparkle", 0.45 * self.dur)]
        elif m == "photo":
            c += [("pop", 0.35 * self.dur)]
        elif m == "night":
            c += [("crickets", 0.1), ("ding", 0.6 * self.dur)]
        elif m == "sleep":
            c += [("birds", 0.2)]
        return c
