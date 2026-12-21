"""Escenas de la historia larga: cocina, Toño, videojuegos, súper, cena y noche."""
import math

from src.character import draw_character, draw_head, draw_lying
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg

TEE, JEANS = "#a7acb3", "#8fb3d9"
ORANGE, NAVY = "#d0843d", "#2f3b52"


def you(p, x, y, s=1.0, **kw):
    kw.setdefault("hair", "curly")
    return draw_character(p, x, y, s, shirt=TEE, pants=JEANS, **kw)


def tono(p, x, y, s=1.0, sweaty=False, t=0.0, **kw):
    kw.setdefault("hair", "short")
    h = draw_character(p, x, y, s, shirt=ORANGE, shorts=NAVY, **kw)
    if sweaty:
        hy = y - (180 + 46 * 0.85) * s
        for i in range(4):
            ph = (t * 1.3 + i / 4) % 1
            dx = (-1) ** i * (40 + 8 * i) * s
            dy = hy - 20 * s + ph * 70 * s
            r = 5 * s * (1 - ph * 0.5)
            p.poly([(x + dx, dy - r * 2.2), (x + dx + r, dy), (x + dx, dy + r), (x + dx - r, dy)], "#8ec5e8")
    return h


def bubble(p, x, y, text, size=26, tail=(0, 40)):
    w = max(70, len(text) * size * 0.55 + 40)
    p.rect(x - w / 2 + 3, y - 32 + 4, x + w / 2 + 3, y + 32 + 4, "#bfc3c7", radius=24)
    p.rect(x - w / 2, y - 32, x + w / 2, y + 32, "#fbfbf7", radius=24)
    p.poly([(x - 12, y + 28), (x + 12, y + 28), (x + tail[0], y + tail[1] + 30)], "#fbfbf7")
    p.text(x, y, text, size, fill="#2a2a2a")


def stars(p, pts, k, color="#e0c15a"):
    for cx, cy in pts:
        r = 9 * k
        p.poly([(cx, cy - r * 2), (cx + r * 0.5, cy), (cx, cy + r * 2), (cx - r * 0.5, cy)], color)
        p.poly([(cx - r * 2, cy), (cx, cy - r * 0.5), (cx + r * 2, cy), (cx, cy + r * 0.5)], color)


def music_notes(p, x, y, t, n=4):
    for i in range(n):
        ph = (t * 0.5 + i / n) % 1
        nx, ny = x + math.sin(ph * 6 + i) * 30 + i * 20, y - ph * 160
        p.ellipse(nx, ny, 9, 7, "#4f6382")
        p.line([(nx + 8, ny), (nx + 8, ny - 30)], "#4f6382", 3)
        if i % 2:
            p.line([(nx + 8, ny - 30), (nx + 22, ny - 22)], "#4f6382", 3)


def steam(p, x, y, t, color="#ffffff", n=5, spread=40, height=180):
    for i in range(n):
        ph = (t * 0.6 + i / n) % 1
        r = 12 + ph * 28
        p.circle(x + math.sin(ph * 5 + i * 2) * spread * ph, y - ph * height, r, color)


# ------------------------------------------------------------------ cocina / baño
class BathExit(Scene):
    """Sale del baño con vapor y el pelo mojado (gotitas)."""

    def background(self, p):
        props.living_room(p, door_open=True)

    def draw(self, p, t, u):
        for i in range(6):
            ph = (t * 0.45 + i / 6) % 1
            p.circle(1170 + math.sin(i * 3 + ph * 4) * 30, 330 - ph * 200, 18 + ph * 40,
                     "#f4f6f8" if ph < 0.7 else "#eef1f4")
        x = lerp(1170, 760, ease(seg(u, 0.05, 0.6)))
        walking = 0.05 < u < 0.6
        you(p, x, 570, 1.15, phase=t * 2 * math.pi * 1.2 if walking else None,
            eyes="happy" if u > 0.55 else "open", look=(-0.6, 0), mouth="smile" if u > 0.55 else None)
        hy = 570 - (180 + 46 * 0.85) * 1.15
        for i in range(3):
            ph = (t * 1.5 + i / 3) % 1
            dx = (i - 1) * 30
            p.poly([(x + dx, hy - 40 + ph * 60), (x + dx + 4, hy - 30 + ph * 60),
                    (x + dx - 4, hy - 30 + ph * 60)], "#8ec5e8")

    def camera(self, t, u):
        return dict(zoom=1.25, cx=lerp(980, 820, ease(u)), cy=340)

    def cues(self):
        return [("whoosh", 0.0)] + [("step", 0.05 * self.dur + k * 0.42) for k in range(int(0.55 * self.dur / 0.42))]


class Kitchen(Scene):
    """Cocina: abre el refrigerador (mode=fridge) o presume los huevos (mode=eggs)."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        if self.mode == "eggs":
            props.fridge(p)
            you(p, 640, 600, 1.3, arms="up", eyes="happy", mouth="smile")
            hy = 600 - (137 + 76) * 1.3 - 70
            for dx in (-75, 75):
                p.ellipse(640 + dx, hy + 30, 14, 18, "#f3eee2")
            stars(p, [(520, 210), (760, 200), (640, 140)], ease(seg(u, 0.3, 0.45)))
            return
        op = ease(seg(u, 0.35, 0.5))
        props.fridge(p, open_=op)
        x = lerp(200, 760, ease(seg(u, 0.0, 0.35)))
        you(p, x, 610, 1.25, phase=t * 2 * math.pi * 1.2 if u < 0.35 else None,
            eyes="wide" if u > 0.55 else "open", look=(1, 0), brows=u > 0.55)

    def camera(self, t, u):
        if self.mode == "eggs":
            return dict(zoom=lerp(1.2, 1.3, u), cx=640, cy=330)
        return dict(zoom=1.1, cx=lerp(560, 760, ease(u)), cy=360)

    def cues(self):
        if self.mode == "eggs":
            return [("sparkle", 0.3 * self.dur)]
        return [("step", k * 0.42) for k in range(int(0.35 * self.dur / 0.42))] + [("whoosh", 0.35 * self.dur)]


class FridgeInside(Scene):
    """Interior del refrigerador: medio cartón de leche, dos huevos y un limón triste."""
    bg_color = "#eaf3f8"

    def background(self, p):
        p.rect(0, 0, 1280, 720, "#e3eef5")
        p.rect(120, 40, 1160, 700, "#f1f7fb", outline="#c8d8e4", width=6, radius=20)
        for y in (260, 480):
            p.rect(140, y, 1140, y + 14, "#cfe0ec", radius=4)
        p.rect(560, 50, 720, 70, "#ffffff", radius=8)                  # luz

    def draw(self, p, t, u):
        k1, k2, k3 = (ease(seg(u, a, a + 0.08)) for a in (0.12, 0.35, 0.6))
        # leche (medio cartón)
        if k1:
            p.rect(250, 260 - 190 * k1, 380, 260, "#f4f4f0", outline="#c9cdd2", width=3)
            p.poly([(250, 260 - 190 * k1), (315, 230 - 190 * k1), (380, 260 - 190 * k1)], "#e6e6e0")
            p.rect(265, 160, 365, 200, "#6f8fb8") if k1 > 0.9 else None
            p.text(315, 180, "LECHE", 18, fill="#ffffff") if k1 > 0.9 else None
        # dos huevos
        if k2:
            for dx in (-35, 35):
                p.ellipse(640 + dx, 455 - 10 * (1 - k2), 26 * k2, 34 * k2, "#f3eee2")
        # limón arrugado
        if k3:
            p.ellipse(930, 660, 46 * k3, 36 * k3, "#b8ad5a")
            for i in range(4):
                p.arc(915 + i * 9, 655, 10, 14, 200, 340, "#8f8640", 2)
            p.line([(965, 640), (985, 625)], "#5e6b3a", 4)
            if k3 > 0.9:
                p.text(1010, 590, "?", 30, fill="#8f8640")
        for i in range(10):  # frío
            ph = (t * 0.2 + i / 10) % 1
            p.circle(200 + i * 95, 100 + ph * 560, 2.5, "#ffffff")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, u))

    def cues(self):
        return [("pop", a * self.dur) for a in (0.12, 0.35, 0.6)]


class Stove(Scene):
    """Fríe los huevos como chef; mode=burnt: humo negro y sorpresa."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        burnt = self.mode == "burnt"
        # sartén y huevos
        p.ellipse(385, 402, 70, 14, "#2a2a2a")
        p.line([(455, 400), (540, 392)], "#2a2a2a", 10)
        for dx in (-22, 22):
            p.ellipse(385 + dx, 398, 22, 8, "#5a4a3a" if burnt else "#f6f4ee")
            p.circle(385 + dx, 396, 6, "#6b4a2a" if burnt else "#e7b43a")
        if not burnt:
            for i in range(8):  # chisporroteo
                ph = (t * 3 + i / 8) % 1
                p.circle(330 + i * 15, 390 - ph * 40, 2.5, "#f4e7b0")
            # café goteando
            ph = (t * 2) % 1
            p.circle(150, 360 + ph * 30, 3, "#6b4a2a")
            steam(p, 150, 350, t, "#f1efe9", 3, 15, 90)
        else:
            steam(p, 385, 380, t, "#555555", 7, 60, 300)
        expr = dict(eyes="happy", mouth="smile")
        if burnt and u > 0.25:
            expr = dict(eyes="wide", brows=True, mouth="o", look=(-0.6, -0.3))
        you(p, 600, 640, 1.25, arms="hold", **expr)
        hy = 640 - (180 + 46 * 0.85) * 1.25
        if not burnt and u > 0.55:  # gorro de chef imaginario
            k = ease(seg(u, 0.55, 0.65))
            p.rect(560, hy - 70 - 30 * k, 640, hy - 40, "#ffffff", radius=10)
            for dx in (-30, 0, 30):
                p.circle(600 + dx, hy - 90 - 30 * k, 26 * k + 1, "#ffffff")
            stars(p, [(520, hy - 120), (700, hy - 110)], k)
        if burnt and u > 0.25:
            p.text(680, hy - 80, "!", 54, fill="#ffffff", stroke=4, stroke_fill="#2f3b52")

    def camera(self, t, u):
        if self.mode == "burnt":
            return dict(zoom=lerp(1.35, 1.6, ease(u)), cx=500, cy=330,
                        shake=(math.sin(t * 40) * 3, 0) if 0.25 < u < 0.35 else (0, 0))
        return dict(zoom=lerp(1.2, 1.35, u), cx=480, cy=360)

    def cues(self):
        if self.mode == "burnt":
            return [("pop", 0.25 * self.dur)]
        return [("sizzle", 0.0), ("sizzle", 2.0), ("sparkle", 0.55 * self.dur)]


class Eating(Scene):
    """Desayuno en la mesa: huevos tostados y mirada cómplice a cámara."""

    def background(self, p):
        props.kitchen(p)
        p.rect(0, 520, 1280, 720, "#9b6a3f")
        p.rect(0, 510, 1280, 530, "#8a5c36")

    def draw(self, p, t, u):
        you(p, 640, 690, 1.5, sit=True, arms="hold",
            eyes="smirk" if u > 0.55 else "open", look=(0, 0.8) if u < 0.55 else (0.2, 0),
            mouth="smile" if u > 0.55 else None)
        p.rect(0, 540, 1280, 720, "#9b6a3f")
        p.rect(0, 530, 1280, 548, "#8a5c36")
        p.ellipse(640, 560, 130, 26, "#f2f2ee")
        for dx in (-30, 30):
            p.ellipse(640 + dx, 556, 34, 11, "#8a6a4a")
            p.circle(640 + dx, 553, 8, "#a8742a")
        p.rect(860, 500, 920, 560, "#4f6382", radius=8)              # taza
        steam(p, 890, 495, t, "#f1efe9", 3, 12, 70)
        fy = 540 - 40 * abs(math.sin(t * 3)) if u < 0.55 else 540
        p.line([(560, fy), (600, fy - 40)], "#8a8f96", 4)

    def camera(self, t, u):
        if u > 0.55:
            return dict(zoom=1.6, cx=640, cy=330)
        return dict(zoom=1.2, cx=640, cy=380)

    def cues(self):
        return [("tick", 0.55 * self.dur)]


# ------------------------------------------------------------------ Toño vuelve
class FrontDoor(Scene):
    """Se abre la puerta: Toño entra sudado y orgulloso."""

    def background(self, p):
        props.entrance(p)

    def draw(self, p, t, u):
        op = ease(seg(u, 0.05, 0.25))
        p.rect(480, 100, 800, 480, "#3f4b5a")                          # exterior oscuro
        p.vgradient(480, 100, 800, 480, "#cfdbe5", "#eef3f6", 10)
        if u > 0.12:
            x = lerp(640, 640, u)
            tono(p, x, 560, 1.2, sweaty=True, t=t, arms="up" if u > 0.5 else None,
                 eyes="happy", mouth="smile", headband="#e8e8e4")
        w = 320 * (1 - op * 0.85)
        p.poly([(480, 100), (480 + w, 100 + 20 * op), (480 + w, 480 - 20 * op), (480, 480)], "#b8a48a")
        p.circle(480 + w - 25, 300, 8, "#c9a64a")
        if u > 0.55:
            p.text(840, 200, "10 km", 40 * ease(seg(u, 0.55, 0.65)) + 1, fill="#2f3b52",
                   stroke=3, stroke_fill="#ffffff")

    def camera(self, t, u):
        return dict(zoom=lerp(1.15, 1.3, u), cx=640, cy=330)

    def cues(self):
        return [("lock", 0.03 * self.dur), ("whoosh", 0.1 * self.dur), ("sparkle", 0.55 * self.dur)]


class TwoShot(Scene):
    """Toño y tú en la cocina; Toño pregunta."""

    def background(self, p):
        props.kitchen(p)
        props.fridge(p)

    def draw(self, p, t, u):
        tono(p, 430, 640, 1.2, sweaty=True, t=t, eyes="open", look=(1, 0), headband="#e8e8e4",
             mouth="o" if (t * 4) % 1 < 0.5 and u < 0.7 else None)
        you(p, 850, 640, 1.2, eyes="open", look=(-1, 0), blink=self.blink_at(t, 2.0))
        if u > 0.15:
            bubble(p, 470, 170, "¿Y tú qué hiciste?", 24, tail=(-20, 40))

    def camera(self, t, u):
        return dict(zoom=1.15, cx=640, cy=360)

    def cues(self):
        return [("pop", 0.15 * self.dur)]


class Face(Scene):
    """Primer plano: tú (sonrisa + 'nada, descansar') o Toño (sospecha / enojo)."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        who = self.opts.get("who", "you")
        mood = self.opts.get("mood")
        if who == "you":
            e = dict(eyes="open", look=(-0.5, 0)) if u < 0.3 else dict(eyes="happy", mouth="smile")
            you(p, 640, 900, 1.9, **e)
            if u > 0.45:
                bubble(p, 640, 140, "Nada, descansar.", 26)
        elif mood == "mad":
            tono(p, 640, 900, 1.9, arms="shake", jitter=t, eyes="wide", brows=True, mouth="o",
                 headband="#e8e8e4")
            hx, hy = 640, 900 - (180 - 52) * 1.9
            p.rect(hx - 50, hy - 18, hx + 50, hy + 18, "#2a2a2a", radius=14)
            if u > 0.35:
                bubble(p, 640, 120, "¡Está roto!", 28)
        else:
            e = dict(eyes="smirk", look=(0.5, 0)) if u < 0.75 else dict(eyes="open", look=(0, 0))
            tono(p, 640, 900, 1.9, sweaty=True, t=t, headband="#e8e8e4", **e)

    def camera(self, t, u):
        sh = (math.sin(t * 50) * 4, 0) if self.opts.get("mood") == "mad" else (0, 0)
        return dict(zoom=lerp(1.0, 1.08, u), shake=sh)

    def cues(self):
        if self.opts.get("mood") == "mad":
            return [("pop", 0.35 * self.dur)]
        return [("pop", 0.45 * self.dur)] if self.opts.get("who", "you") == "you" else []


class Card(Scene):
    EDIT = False
    """Rótulo de transición (p. ej. «Una hora después.»)."""
    bg_color = "#2f3b52"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#34425c", "#232d40", 30)

    def draw(self, p, t, u):
        if self.opts.get("clock"):
            props.wall_clock(p, 640, 270, 100, t, speed=2.0)
        k = ease(seg(t, self.vt - 0.1, self.vt + 0.3))
        if k > 0:
            txt = self.beat.text or ""
            full = min(52, 1900 / max(len(txt), 1))
            p.text(640, 480, txt, full * (0.58 + 0.42 * k), fill="#f2f0ea")

    def cues(self):
        return [("tick", k * 0.25) for k in range(int(self.dur * 4 * 0.8))] if self.opts.get("clock") else []


# ------------------------------------------------------------------ videojuegos
def tv_screen(p, x0, y0, x1, y1, t, score=None):
    p.rect(x0, y0, x1, y1, "#1d2433")
    p.rect(x0, (y0 + y1) / 2 - 40, x1, (y0 + y1) / 2 + 40, "#3a4a5e")
    for i in range(6):
        xx = x0 + ((t * 300 + i * 120) % (x1 - x0))
        p.rect(xx, (y0 + y1) / 2 - 3, xx + 40, (y0 + y1) / 2 + 3, "#d9d9d0")
    cx = (x0 + x1) / 2
    p.rect(cx - 120 + math.sin(t * 3) * 20, (y0 + y1) / 2 - 32, cx - 60 + math.sin(t * 3) * 20,
           (y0 + y1) / 2 - 8, "#c9784a", radius=6)
    p.rect(cx + 40, (y0 + y1) / 2 + 8, cx + 100, (y0 + y1) / 2 + 32, "#4f8fb8", radius=6)
    if score:
        p.text(cx, y0 + 30, score, 26, fill="#f2f0ea")


class Gaming(Scene):
    """En el sofá con los controles; mode=faces: primer plano de las caras."""

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        tv_screen(p, 70, 230, 300, 355, t)
        for name, x in (("tono", 520), ("you", 700)):
            f = tono if name == "tono" else you
            kw = dict(sit=True, arms="hold", jitter=t)
            if self.mode == "faces":
                kw.update(eyes="wide", look=(-0.8, 0), brows=True) if name == "tono" else \
                    kw.update(eyes="smirk", look=(-1 if u < 0.6 else 0.6, 0), mouth="smile")
            else:
                kw.update(eyes="open", look=(-1, 0), blink=self.blink_at(t, 2.2 + (name == "you")))
            if name == "tono":
                kw["headband"] = "#e8e8e4"
            h = f(p, x, 500, 1.0, **kw)
            p.rect(x - 30, h["L"][1] - 10, x + 30, h["L"][1] + 10, "#2a2a2a", radius=8)
        p.rect(440, 465, 800, 520, "#8e959e", radius=14)               # cojines delante de piernas

    def camera(self, t, u):
        if self.mode == "faces":
            return dict(zoom=lerp(2.2, 2.35, u), cx=610, cy=330)
        return dict(zoom=lerp(1.3, 1.4, u), cx=520, cy=360)


class TVGame(Scene):
    """Pantalla del juego: ganas tres veces seguidas."""
    bg_color = "#111111"

    def draw(self, p, t, u):
        wins = 1 + int(clamp(u / 0.28, 0, 2.99))
        tv_screen(p, 60, 50, 1220, 670, t, score=f"TÚ {wins} - 0 TOÑO")
        ph = (u / 0.28) % 1
        if ph < 0.45:
            p.text(640, 560, "¡GANASTE!", 60 + 10 * math.sin(t * 12), fill="#e0c15a",
                   stroke=5, stroke_fill="#2a2a2a")
        p.rect(0, 0, 1280, 50, "#111111")
        p.rect(0, 670, 1280, 720, "#111111")

    def cues(self):
        return [("ding", k * 0.28 * self.dur) for k in range(3)]


# ------------------------------------------------------------------ teléfono
class PhoneMsg(Scene):
    """El móvil en tu mano con el chat de mamá (mode=photo: envías la foto)."""

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        p.rect(0, 0, 1280, 720, "#c9cdd2")  # fondo desenfocado
        sh = math.sin(t * 60) * 5 if self.mode != "photo" and u < 0.15 else 0
        x0, y0, x1, y1 = 470 + sh, 40, 810 + sh, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)                # brazo
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.rect(x0 + 14, y0 + 14, x1 - 14, y1, "#f2f0ea", radius=30)
        p.rect(x0 + 14, y0 + 14, x1 - 14, y0 + 90, "#4f6382", radius=30)
        p.text((x0 + x1) / 2, y0 + 60, "Mamá", 26, fill="#ffffff")
        p.circle(x1 - 10, 600, 26, "#0d0d0d")                           # pulgar
        k = ease(seg(u, 0.2, 0.3))
        if k:
            p.rect(x0 + 30, y0 + 120, x0 + 30 + 270 * k, y0 + 190, "#ffffff", outline="#d0d0cc", width=2, radius=18)
            if k > 0.9:
                p.text(x0 + 45, y0 + 155, "¿Ya comiste bien, mijo?", 19, fill="#2a2a2a", anchor="lm")
        if self.mode == "photo":
            k2 = ease(seg(u, 0.15, 0.3))
            if k2:
                bx = x1 - 30 - 220 * k2
                p.rect(bx, y0 + 220, x1 - 30, y0 + 420, "#cfe0c8", radius=16)
                p.ellipse((bx + x1 - 30) / 2, y0 + 330, 80 * k2, 30 * k2, "#ffffff")
                for dx in (-25, 25):
                    p.ellipse((bx + x1 - 30) / 2 + dx, y0 + 325, 25 * k2, 10 * k2, "#f6f4ee")
                    p.circle((bx + x1 - 30) / 2 + dx, y0 + 323, 7 * k2, "#e7b43a")
                if k2 > 0.9:
                    p.text(x1 - 40, y0 + 440, "✓✓", 18, fill="#4f8fb8", anchor="rm")
            if u > 0.55:
                p.rect(x0 + 30, y0 + 480, x0 + 260, y0 + 540, "#ffffff", outline="#d0d0cc", width=2, radius=18)
                p.text(x0 + 45, y0 + 510, "¡Qué rico, mijo! ❤", 19, fill="#2a2a2a", anchor="lm")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=380)

    def cues(self):
        if self.mode == "photo":
            return [("whoosh", 0.15 * self.dur), ("pop", 0.55 * self.dur)]
        return [("buzz", 0.0), ("pop", 0.2 * self.dur)]


class PhoneNight(Scene):
    """Alarma: la activas y luego la quitas."""
    bg_color = "#141a26"

    def draw(self, p, t, u):
        x0, y0, x1, y1 = 470, 40, 810, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.vgradient(x0 + 14, y0 + 14, x1 - 14, y1, "#2a3347", "#1d2433", 20)
        p.text((x0 + x1) / 2, y0 + 120, "Alarma", 30, fill="#e8e8e4")
        p.text((x0 + x1) / 2, y0 + 230, "8:00", 90, fill="#e8e8e4")
        on = seg(u, 0.25, 0.32) - seg(u, 0.62, 0.69)
        tx, ty = (x0 + x1) / 2, y0 + 370
        p.rect(tx - 60, ty - 30, tx + 60, ty + 30, "#5f9a6a" if on > 0.5 else "#6b7280", radius=30)
        p.circle(tx - 30 + 60 * on, ty, 24, "#ffffff")
        p.text((x0 + x1) / 2, y0 + 460, "domingo", 22, fill="#9aa3b2")
        p.circle(tx + 40, ty + 60, 26, "#0d0d0d") if 0.2 < u < 0.35 or 0.57 < u < 0.72 else None

    def cues(self):
        return [("tick", 0.28 * self.dur), ("tick", 0.65 * self.dur)]


# ------------------------------------------------------------------ calle / súper
class StreetWalk(Scene):
    """Los dos caminan por la acera (bags=True: regresan con bolsas)."""

    def __init__(self, beat):
        super().__init__(beat)
        from src.scenes.street import Street
        self._street = Street(beat)

    def background(self, p):
        self._street.background(p)

    def draw(self, p, t, u):
        back = self.opts.get("back")
        x0 = lerp(-100, 1250, u) if not back else lerp(1350, 0, u)
        ph = t * 2 * math.pi * 1.2
        for i, f in enumerate((tono, you)):
            kw = dict(phase=ph + i * 1.3, eyes="happy" if (t + i) % 3 < 1.2 else "open",
                      look=(1 if not back else -1, 0))
            if f is tono:
                kw["mouth"] = "smile"
            h = f(p, x0 + (i * 90 if not back else -i * 90), 560, 0.8, **kw)
            if self.opts.get("bags"):
                for hx, hy in h.values():
                    p.rect(hx - 16, hy, hx + 16, hy + 40, "#e6dcc8", radius=4)
                    p.arc(hx, hy + 2, 10, 10, 180, 360, "#bfb29a", 3)

    def camera(self, t, u):
        return dict(zoom=1.05, cx=lerp(560, 720, u))

    def cues(self):
        return [("step", k * 0.42) for k in range(int(self.dur / 0.42))]


class Store(Scene):
    """Supermercado: el carrito (verduras vs. papas) o la discusión de cereales."""

    def background(self, p):
        props.store_aisle(p)

    def draw(self, p, t, u):
        if self.mode == "cereal":
            tono(p, 420, 700, 1.3, arms="hold", eyes="open", look=(1, 0), brows=True, mouth="o",
                 headband="#e8e8e4")
            you(p, 860, 700, 1.3, arms="hold", eyes="smirk", look=(-1, 0), mouth="smile")
            p.rect(450, 380, 520, 470, "#5f8a6a", radius=4)
            p.text(485, 425, "FIBRA", 13, fill="#ffffff")
            p.rect(760, 380, 830, 470, "#d1a24a", radius=4)
            p.text(795, 425, "CHOCO", 13, fill="#ffffff")
            k = int(t * 1.2) % 2
            bubble(p, 430 if k == 0 else 850, 150, "¡Este!" if k == 0 else "¡No, este!", 26)
            return
        n = int(clamp(u * 10, 0, 8))
        items = [("#5f8a6a", -50, 30, 18), ("#c9784a", 20, 35, 15), ("#e0c15a", 60, 25, 16),
                 ("#5f8a6a", -10, 20, 16), ("#b05a4f", 40, 15, 14), ("#e0c15a", -40, 10, 15),
                 ("#c9784a", 0, 5, 14), ("#e0c15a", 55, 0, 15)][:n]
        props.cart(p, 640, 650, 1.5, items)
        tono(p, 320, 650, 1.1, arms="hold", eyes="open", look=(1, 0.3), headband="#e8e8e4")
        you(p, 980, 650, 1.1, arms="hold", eyes="happy", mouth="smile")
        p.ellipse(340, 520, 22, 14, "#5f8a6a")
        p.rect(950, 500, 990, 545, "#e0c15a", radius=6)

    def camera(self, t, u):
        return dict(zoom=lerp(1.05, 1.15, u), cx=640, cy=380)

    def cues(self):
        if self.mode == "cereal":
            return [("pop", k / 1.2) for k in range(int(self.dur * 1.2))]
        return [("tick", a * self.dur / 10) for a in range(1, 9)]


class Cook2(Scene):
    """Toño cocina y tú pones música; mode=smell: vapor y aroma."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        p.ellipse(385, 402, 70, 14, "#2a2a2a")
        for i in range(5):
            p.circle(355 + i * 14, 398, 6, ["#f2f0e0", "#c9b26a", "#8fa86a"][i % 3])
        steam(p, 385, 390, t, "#f6f3ec", 6 if self.mode == "smell" else 3, 40, 220)
        h = tono(p, 400, 640, 1.2, arms="hold", eyes="happy" if self.mode == "smell" else "open",
                 look=(-0.3, 0.6), mouth="smile", headband=None)
        p.line([h["R"], (h["R"][0] + 40, h["R"][1] - 70)], "#8a5c36", 6)  # cuchara
        hy = you(p, 860, 640, 1.2, arms="hold", eyes="happy", mouth="smile")["R"]
        p.rect(hy[0] - 18, hy[1] - 30, hy[0] + 18, hy[1] + 10, "#2a2a2a", radius=6)
        music_notes(p, 880, 300, t)
        if self.mode == "smell":
            for i, w in enumerate(("ajo", "cebolla", "sábado")):
                ph = (t * 0.3 + i / 3) % 1
                p.text(300 + i * 140, 300 - ph * 160, w, 22, fill="#8a6a4a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.15, 1.25, u), cx=620, cy=360)

    def cues(self):
        return [("sizzle", 0.0), ("sizzle", 2.0)]


class Dinner(Scene):
    """Cena en la mesa pequeña que se tambalea."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        wob = math.sin(t * 18) * 3 * (1 if 0.45 < u < 0.6 else 0)
        tono(p, 400, 700, 1.25, sit=True, arms="hold", eyes="happy", mouth="smile")
        you(p, 880, 700, 1.25, sit=True, arms="hold", eyes="happy" if u < 0.45 else "wide",
            mouth="smile" if u < 0.45 else "o")
        p.poly([(380, 520 + wob), (900, 520 - wob), (900, 540 - wob), (380, 540 + wob)], "#9b6a3f")
        p.line([(420, 540), (400, 720)], "#7e5636", 10)
        p.line([(860, 540), (890, 720)], "#7e5636", 10)
        for x in (520, 760):
            p.ellipse(x, 512 + (wob if x < 640 else -wob), 60, 12, "#f2f2ee")
            p.ellipse(x, 508 + (wob if x < 640 else -wob), 34, 8, "#c9784a")
        p.rect(630, 470 - wob * 0.2, 650, 515, "#b9d6ea", radius=4)
        p.rect(600, 380, 680, 420, "#e0c15a", radius=20) if False else None

    def camera(self, t, u):
        return dict(zoom=1.2, cx=640, cy=400)

    def cues(self):
        return [("tick", 0.45 * self.dur + k * 0.12) for k in range(4)]


class SunsetWindow(Scene):
    """Atardecer naranja; mode=you: tú de espaldas en la ventana."""
    bg_color = "#e9a46a"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#e9a46a", "#f4d3a8", 30)
        p.circle(840, 430, 90, "#f7d37a")
        x = 0
        for i in range(12):
            w = 90 + (i * 37) % 60
            h = 180 + (i * 53) % 180
            p.rect(x, 720 - h, x + w, 720, "#6d4a54" if i % 2 else "#5e3f4a")
            for wy in range(720 - h + 20, 700, 45):
                for wx in range(int(x) + 12, int(x + w) - 20, 30):
                    if (wx + wy + i) % 3 == 0:
                        p.rect(wx, wy, wx + 14, wy + 20, "#f2c46e")
            x += w
        # marco de ventana
        p.rect(0, 0, 1280, 50, "#d8d2c8")
        p.rect(0, 670, 1280, 720, "#d8d2c8")
        p.rect(0, 0, 60, 720, "#d8d2c8")
        p.rect(1220, 0, 1280, 720, "#d8d2c8")
        p.rect(630, 0, 650, 720, "#d8d2c8")

    def draw(self, p, t, u):
        for i in range(3):  # pájaros
            bx = (t * 40 + i * 300) % 1400 - 60
            p.arc(bx, 150 + i * 30, 12, 8, 200, 340, "#5e3f4a", 3)
            p.arc(bx + 22, 150 + i * 30, 12, 8, 200, 340, "#5e3f4a", 3)
        if self.mode == "you":
            draw_head(p, 420, 650, 150, back=True)
            p.rect(250, 760, 590, 900, "#7d7f84", radius=60)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        return [("birds", 0.3)]


# ------------------------------------------------------------------ noche
class LivingNight(Scene):
    """Toño dormido en el sofá con la tele encendida; mode=blanket: lo arropas."""

    def background(self, p):
        props.living_room(p)

    def draw(self, p, t, u):
        flick = 0.85 + 0.15 * math.sin(t * 9) * math.sin(t * 3.7)

        for k in range(4):  # resplandor suave de la tele
            p.circle(185, 292, 150 - k * 30, (int(70 + 20 * k * flick), int(80 + 20 * k), int(110 + 25 * k)))
        tv_screen(p, 70, 230, 300, 355, t)
        draw_lying(p, 470, 425, 0.9, shirt=ORANGE, shorts=NAVY, eyes="closed", hair="short")
        for i in range(3):
            ph = (t * 0.5 + i / 3) % 1
            p.text(470 + ph * 40, 360 - ph * 70, "z", 16 + ph * 18, fill="#e8e8e4")
        if self.mode == "blanket":
            k = ease(seg(u, 0.15, 0.4))
            if u > 0.05:
                you(p, lerp(900, 820, ease(seg(u, 0.0, 0.15))), 600, 1.0, arms="hold",
                    eyes="happy" if u > 0.45 else "open", look=(-1, 0.4), mouth="smile" if u > 0.45 else None)
            by = lerp(300, 400, k)
            p.rect(520, by, 760, by + 50 * k + 10, "#4a5f7e", radius=16)
            if u > 0.5:
                p.circle(820, 330, 16, "#d77a8a") if False else None

    def camera(self, t, u):
        return dict(zoom=lerp(1.4, 1.5, u), cx=560, cy=380)

    def cues(self):
        return [("crickets", 0.0)]


class BedroomNight(Scene):
    """De vuelta en el cuarto: la cama deshecha bajo la luz de la luna."""

    def background(self, p):
        props.bedroom(p)
        p.circle(330, 160, 34, "#f4f1e0")

    def draw(self, p, t, u):
        from src.scenes.props import bed_blanket
        bed_blanket(p, 448)
        for i in range(5):  # arrugas de cama deshecha
            p.arc(480 + i * 60, 500 + (i % 2) * 30, 40, 14, 180, 360, "#3a6bb5", 4)
        x = lerp(1150, 860, ease(seg(u, 0.05, 0.6)))
        you(p, x, 640, 1.0, phase=t * 2 * math.pi * 1.2 if 0.05 < u < 0.6 else None,
            eyes="sleepy", look=(-0.6, 0.3))

    def camera(self, t, u):
        return dict(zoom=lerp(1.05, 1.12, u), cx=700, cy=380)

    def cues(self):
        return [("crickets", 0.0)]


class BedNight(Scene):
    """Acostado mirando el techo; mode=smile / sleep."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        from src.scenes.bedroom import HEAD_X, HEAD_Y, HEAD_R
        from src.scenes.props import bed_blanket
        y = HEAD_Y + self.breathe(t)
        if self.mode == "sleep":
            eyes = "sleepy" if u < 0.3 else "closed"
            draw_head(p, HEAD_X, y, HEAD_R, eyes=eyes, look=(0, -0.3))
        elif self.mode == "smile":
            draw_head(p, HEAD_X, y, HEAD_R, eyes="happy", mouth="smile")
        else:
            draw_head(p, HEAD_X, y, HEAD_R, eyes="open", look=(0, -1), blink=self.blink_at(t, 2.5))
        bed_blanket(p, 448)
        if self.mode == "sleep" and u > 0.3:
            for i in range(3):
                ph = (t * 0.5 + i / 3) % 1
                p.text(HEAD_X + 40 + ph * 50, y - 40 - ph * 90, "z", 16 + ph * 20, fill="#e8e8e4")

    def camera(self, t, u):
        from src.scenes.bedroom import HEAD_X, HEAD_Y
        if self.mode == "sleep":
            return dict(zoom=lerp(2.2, 1.5, ease(u)), cx=HEAD_X + 30, cy=HEAD_Y + 15)
        return dict(zoom=lerp(2.1, 2.3, u), cx=HEAD_X + 30, cy=HEAD_Y + 15)

    def cues(self):
        return [("crickets", 0.0)]
