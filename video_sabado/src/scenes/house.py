"""Escenas en el resto de la casa: pasillo, espejo del baño, sala vacía, pestillo y cierre."""
import math

from src.character import draw_character, draw_head
from src.scenes import props
from src.scenes.base import Scene, ease, lerp, seg

TEE, JEANS = "#a7acb3", "#8fb3d9"


class Hallway(Scene):
    """Camina por la sala hacia la puerta abierta del baño."""

    def background(self, p):
        props.living_room(p, door_open=True)
        props.wall_clock(p, 640, 90, 30)

    def _x(self, t):
        return lerp(520, 1150, ease(seg(t / self.dur, 0.0, 0.95)))

    def draw(self, p, t, u):
        walking = u < 0.95
        draw_character(p, self._x(t), 560, 1.15, phase=t * 2 * math.pi * 1.3 if walking else None,
                       shirt=TEE, pants=JEANS, eyes="open", look=(0.6, 0),
                       blink=self.blink_at(t, 1.7))

    def camera(self, t, u):
        return dict(zoom=lerp(1.25, 1.32, u), cx=lerp(800, 900, ease(u)), cy=330)

    def cues(self):
        step = 1 / (1.3 * 2)
        return [("step", 0.1 + k * step) for k in range(int(self.dur * 0.95 / step))]


class Mirror(Scene):
    """Baño: de espaldas en primer plano, el reflejo sonríe en el espejo."""

    def background(self, p):
        props.tiles(p, 0, 0, 1280, 720, band_y=380)
        p.rect(560, 40, 1000, 400, "#1a1a1a", radius=6)          # espejo
        p.vgradient(572, 52, 988, 388, "#eef4f9", "#d7e3ee", 16)
        props.tiles(p, 572, 250, 988, 388, None)
        p.line([(620, 80), (700, 60)], "#ffffff", 6)
        p.line([(640, 110), (760, 70)], "#ffffff", 4)
        p.rect(500, 560, 1280, 720, "#f2f2f2")                    # lavabo
        p.rect(500, 556, 1280, 572, "#e1e1e1")
        p.rect(1010, 480, 1060, 560, "#3c6fb3", radius=6)         # vaso con cepillos
        for i, c in enumerate(["#e04f4f", "#f2c14e", "#4fa35d", "#8257a6"]):
            p.line([(1018 + i * 11, 480), (1012 + i * 14, 430)], c, 5)
        p.rect(1120, 400, 1160, 450, "#ffffff", outline="#cccccc", width=2)  # enchufe

    def _expr(self, u):
        if u < 0.3:
            return dict(eyes="open", look=(-0.2, 0))
        if u < 0.7:
            return dict(eyes="happy", mouth="smile")
        return dict(eyes="smirk", mouth="smile", look=(-0.3, 0.1))

    def draw(self, p, t, u):
        e = self._expr(u)
        # reflejo
        p.rect(700, 300, 860, 400, TEE, radius=30)
        draw_head(p, 780, 230, 72, blink=self.blink_at(t, 2.0), **e)
        # personaje en primer plano (de 3/4, cara visible como en la referencia)
        p.rect(170, 560, 530, 760, TEE, radius=60)
        p.rect(320, 500, 380, 570, "#0d0d0d")
        draw_head(p, 350, 400, 150, blink=self.blink_at(t, 2.0), look=(0.6, 0),
                  **{k: v for k, v in e.items() if k != "look"})
        if 0.3 <= u < 0.7:
            k = ease(seg(u, 0.3, 0.4))
            for dx, dy in ((560, 160), (930, 90), (520, 300)):
                r = 10 * k
                p.poly([(dx, dy - r * 2), (dx + r * 0.5, dy), (dx, dy + r * 2), (dx - r * 0.5, dy)], "#f2c14e")
                p.poly([(dx - r * 2, dy), (dx, dy - r * 0.5), (dx + r * 2, dy), (dx, dy + r * 0.5)], "#f2c14e")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=600, cy=380)

    def cues(self):
        return [("sparkle", 0.3 * self.dur)]


class Living(Scene):
    """Plano general de la sala vacía: no hay nadie en casa."""

    def background(self, p):
        props.living_room(p)
        p.line([(640, 0), (640, 40)], "#555555", 3)               # lámpara de techo
        p.ellipse(640, 52, 40, 16, "#f4f1e6")

    def draw(self, p, t, u):
        props.wall_clock(p, 640, 100, 30, t, speed=0.05)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.05, u), cx=640, cy=380)

    def cues(self):
        return [("tick", k * 1.0) for k in range(int(self.dur))]


class DoorLock(Scene):
    """Plano detalle de la puerta del baño: la mano corre el pestillo (clic)."""

    def background(self, p):
        props.tiles(p, 0, 0, 1280, 720, band_y=300)
        p.rect(330, 0, 790, 720, "#e2e2de")
        p.rect(350, 0, 780, 720, "#f6f6f4")
        p.rect(420, 60, 710, 300, None, outline="#dcdcd6", width=4)
        p.rect(420, 380, 710, 720, None, outline="#dcdcd6", width=4)
        p.circle(740, 470, 22, "#d9b04a")                            # pomo
        p.circle(735, 465, 8, "#f0d27f")
        p.rect(560, 318, 700, 352, "#c99a32", radius=6)               # placa del pestillo
        p.rect(800, 312, 860, 358, "#c99a32", radius=6)               # cerradero en el marco

    def _bolt(self, u):
        return ease(seg(u, 0.45, 0.6))

    def draw(self, p, t, u):
        k = self._bolt(u)
        bx = lerp(600, 770, k)
        p.rect(570, 326, bx + 30, 344, "#e8c25a", radius=8)
        p.rect(bx - 6, 304, bx + 10, 336, "#e8c25a", radius=5)          # palanca
        # mano (estilo minimalista): entra, empuja y se retira
        reach = ease(seg(u, 0.25, 0.45)) * (1 - ease(seg(u, 0.72, 0.9)))
        if reach > 0.01:
            hx = lerp(1350, bx + 2, reach) if k == 0 else bx + 2 + (1 - reach) * 400
            hy = 300
            p.line([(hx + 60, hy + 20), (1400, hy + 120)], "#0d0d0d", 16)
            p.circle(hx + 40, hy + 10, 24, "#0d0d0d")
            p.ellipse(hx + 12, hy + 4, 16, 9, "#0d0d0d")

    def camera(self, t, u):
        punch = 0.04 if 0.55 < u < 0.62 else 0.0
        return dict(zoom=lerp(1.05, 1.18, u) + punch, cx=700, cy=360)

    def cues(self):
        return [("lock", 0.47 * self.dur)]


class Outro(Scene):
    """Remate: la puerta cerrada, el reloj vuela y aparece «40 minutos.»"""
    bg_color = "#1f3566"

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#22396d", "#16264a", 30)

    def draw(self, p, t, u):
        vt = (self.beat.voice_start or self.beat.start) - self.beat.start
        props.wall_clock(p, 640, 250, 110, t, speed=2.5)
        k = ease(seg(t, vt - 0.05, vt + 0.25))
        if k > 0:
            size = 30 + 46 * k + 6 * math.sin(min(1.0, k) * math.pi)
            p.text(640, 480, "40 minutos.", size, fill="#ffffff", stroke=3, stroke_fill="#0c1730")

    def cues(self):
        vt = (self.beat.voice_start or self.beat.start) - self.beat.start
        return [("tick", k * 0.25) for k in range(int(self.dur * 4 * 0.7))] + [("ding", vt + 0.9)]
