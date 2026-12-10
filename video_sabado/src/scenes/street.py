"""Exterior: Toño, el compañero de piso, sale a correr por la acera."""
import math

from src.character import draw_character
from src.scenes.base import Scene, ease, lerp

FACADES = ["#d9826a", "#e6d3b3", "#9fb7c9", "#c9a27a", "#e8e2d6", "#b5735a"]


class Street(Scene):
    bg_color = "#bfe3f7"

    def background(self, p):
        p.vgradient(0, 0, 1280, 300, "#9fd2f2", "#e3f3fc", 20)
        x = -20
        for i, c in enumerate(FACADES * 2):
            w = 170 + (i * 37) % 60
            top = 40 + (i * 53) % 90
            p.rect(x, top, x + w, 470, c)
            for wy in range(top + 30, 400, 70):
                for wx in range(int(x) + 20, int(x + w) - 40, 55):
                    p.rect(wx, wy, wx + 34, wy + 44, "#5b7a99", outline="#ffffff", width=3)
            x += w
        p.rect(300, 360, 520, 470, "#7d8790")                   # persiana de garaje
        for y in range(365, 470, 10):
            p.line([(300, y), (520, y)], "#6a737b", 2, rounded=False)
        p.rect(700, 340, 900, 372, "#3f8f4e")                    # toldo
        p.rect(0, 470, 1280, 590, "#d6d6d2")                     # acera
        for x in range(0, 1280, 80):
            p.line([(x, 470), (x - 30, 590)], "#c2c2be", 2, rounded=False)
        p.rect(0, 588, 1280, 604, "#a9a9a5")                     # bordillo
        p.rect(0, 604, 1280, 720, "#55595e")                     # calzada
        for x in range(40, 1280, 180):
            p.rect(x, 660, x + 90, 668, "#e9e9e9")
        for tx in (180, 760, 1180):                              # árboles
            p.rect(tx - 8, 360, tx + 8, 480, "#7a5230")
            for dx, dy, r in [(0, -40, 55), (-40, -10, 42), (40, -10, 42)]:
                p.circle(tx + dx, 360 + dy, r, "#4f9a52")
            p.ellipse(tx, 482, 30, 6, "#b9b9b4")
        # bicicleta
        for cx in (980, 1080):
            p.ellipse(cx, 540, 34, 34, None, outline="#2d6fc4", width=5)
        p.line([(980, 540), (1020, 500), (1080, 540), (1040, 540), (980, 540)], "#2d6fc4", 5)
        p.line([(1020, 500), (1015, 485), (1065, 488), (1080, 540)], "#2d6fc4", 5)

    def _x(self, t):
        return lerp(-120, 1420, t / self.dur)

    def draw(self, p, t, u):
        for i in range(3):  # nubes
            cx = (200 + i * 450 + t * 15) % 1500 - 100
            for dx, r in ((0, 28), (30, 36), (64, 26)):
                p.circle(cx + dx, 70 + i * 25, r, "#ffffff")
        phase = t * 2 * math.pi * 1.6
        draw_character(p, self._x(t), 560, 0.85, phase=phase, run=True,
                       shirt="#f08a24", shorts="#1f3566", hair="short", headband="#ffffff",
                       eyes="happy")

    def camera(self, t, u):
        return dict(zoom=1.05, cx=lerp(600, 680, ease(u)))

    def cues(self):
        step = 1 / (1.6 * 2)
        return [("run_step", k * step) for k in range(int(self.dur / step))] + [("birds", 0.0)]
