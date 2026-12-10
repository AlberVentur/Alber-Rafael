"""Plano detalle: el móvil en la mesita suena con la alarma de las 9:12."""
import math

from src.scenes.base import Scene, ease, seg

PHONE = (520, 230, 760, 650)


class Phone(Scene):
    bg_color = "#dce6f2"

    def background(self, p):
        # superficie de la mesita en perspectiva
        p.poly([(80, 300), (1200, 300), (1280, 720), (0, 720)], "#b07a4b")
        for i in range(6):
            y = 330 + i * 70
            p.line([(0, y), (1280, y)], "#9b6a3f", 2, rounded=False)
        p.rect(0, 280, 1280, 300, "#9b6a3f")
        # base de la lámpara (parcial)
        p.ellipse(200, 170, 150, 190, "#2d4f8c")
        p.ellipse(160, 120, 40, 70, "#4870b0")
        p.rect(280, 340, 470, 352, "#3a2a1c", radius=4)   # cable

    def draw(self, p, t, u):
        ring = 0.12 < u < 0.92
        sx = math.sin(t * 70) * 4 if ring else 0
        x0, y0, x1, y1 = PHONE
        x0, x1 = x0 + sx, x1 + sx
        p.rect(x0 + 10, y0 + 12, x1 + 10, y1 + 12, "#8a5c36", radius=34)   # sombra
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=34)
        p.vgradient(x0 + 10, y0 + 12, x1 - 10, y1 - 12, "#f0a8c8", "#8fa6f0", 30)
        p.rect(x0 + 92, y0 + 22, x1 - 92, y0 + 38, "#1a1a1a", radius=8)
        p.text((x0 + x1) / 2, y0 + 90, "sábado", 24, fill="#ffffff")
        p.text((x0 + x1) / 2, y0 + 150, "9:12", 70, fill="#ffffff")
        # notificación
        k = ease(seg(u, 0.15, 0.3))
        if k > 0:
            ny = y0 + 210 + (1 - k) * -40
            p.rect(x0 + 18, ny, x1 - 18, ny + 70, "#ffffff", radius=16)
            p.circle(x0 + 50, ny + 35, 16, "#f2c14e")
            p.text(x0 + 76, ny + 24, "Alarma", 17, fill="#222222", anchor="lm")
            p.text(x0 + 76, ny + 48, "¡Es sábado!", 15, fill="#555555", anchor="lm")
        if ring:  # ondas de vibración
            for i in range(2):
                a = (t * 3 + i * 0.5) % 1
                for side in (-1, 1):
                    cx = (x0 + x1) / 2 + side * (150 + a * 50)
                    p.arc(cx - side * 100, (y0 + y1) / 2, 100, 160,
                          -30 if side > 0 else 150, 30 if side > 0 else 210, "#ffffff", 4 * (1 - a) + 0.5)

    def camera(self, t, u):
        return dict(zoom=1.0 + 0.06 * ease(u))

    def cues(self):
        return [("alarm", 0.12 * self.dur)]
