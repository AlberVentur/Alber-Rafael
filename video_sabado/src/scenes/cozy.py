"""
Cuarto de noche «bonito»: más detalle, luz cálida con halos, luz de luna, sombras
y desenfoque de fondo en los primeros planos. Para el video de prueba de 10 s.

CozyRoom (mode wide): plano general, estás sentado en la cama con el móvil.
CozyPhone: el móvil en primer plano con el fondo desenfocado (mensaje con snap zoom).
CozyFace (mode panic): primer plano de tu cara, fondo desenfocado.
"""
import math

from PIL import ImageDraw, ImageFilter

from src.character import draw_head
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import heart
from src.scenes.day import you
from src.scenes.night import moon


def _rgb(c):
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def mix(a, b, k):
    a, b = _rgb(a), _rgb(b)
    return "#" + "".join(f"{int(x + (y - x) * k):02x}" for x, y in zip(a, b))


def glow(p, x, y, r, col, bg, steps=10, strength=0.85, ry=None):
    """Halo de luz: círculos concéntricos que van del fondo al color de la luz."""
    for i in range(steps):
        k = (i + 1) / steps
        rr = r * (1 - k * 0.85)
        p.ellipse(x, y, rr, (ry or r) * (1 - k * 0.85), mix(bg, col, strength * k ** 1.6))


WALL0, WALL1 = "#3c3f66", "#2b2d4c"
WARM = "#f3c27a"


def cozy_room(p):
    # pared con degradado y papel tapiz de rombos tenues
    p.vgradient(0, 0, 1280, 500, WALL0, WALL1, 30)
    for row in range(0, 500, 46):
        for col in range(-40, 1320, 64):
            x = col + (32 if (row // 46) % 2 else 0)
            p.poly([(x, row + 10), (x + 6, row + 16), (x, row + 22), (x - 6, row + 16)], "#43477a")
    # halo de la lámpara sobre la pared
    glow(p, 905, 330, 330, WARM, WALL1, steps=30, strength=0.38, ry=260)
    # ventana: ciudad de noche, luna, estrellas
    wx0, wy0, wx1, wy1 = 110, 70, 430, 330
    p.rect(wx0 - 14, wy0 - 14, wx1 + 14, wy1 + 20, "#d9d2c4", radius=6)
    p.vgradient(wx0, wy0, wx1, wy1, "#0e1530", "#36457a", 16)
    for i in range(26):
        p.circle(wx0 + (i * 97) % (wx1 - wx0), wy0 + (i * 53) % 150, 1.2 + (i % 3) * 0.6, "#e8e8dc")
    moon(p, 350, 125, 24)
    for i, (bx, bh) in enumerate(((110, 90), (160, 130), (215, 70), (255, 150), (320, 100), (370, 120))):
        p.rect(bx, wy1 - bh, bx + 52, wy1, "#1c2240")
        for wy in range(wy1 - bh + 12, wy1 - 6, 18):
            for wx in range(bx + 6, bx + 46, 14):
                if (wx * 7 + wy * 3 + i) % 5 < 2:
                    p.rect(wx, wy, wx + 6, wy + 8, "#f0c878")
    p.rect(wx0 + (wx1 - wx0) / 2 - 4, wy0, wx0 + (wx1 - wx0) / 2 + 4, wy1, "#d9d2c4")
    p.rect(wx0, wy0 + 120, wx1, wy0 + 128, "#d9d2c4")
    p.rect(wx0 - 30, wy1 + 14, wx1 + 30, wy1 + 30, "#c9c0b0", radius=4)            # repisa
    # cortinas con pliegues
    for x0, x1 in ((60, 150), (390, 480)):
        p.rect(x0, 40, x1, 400, "#7a4a6a", radius=10)
        for k in range(4):
            xx = x0 + 12 + k * (x1 - x0 - 24) / 3
            p.line([(xx, 50), (xx + 4, 395)], "#663c5a", 6)
    p.rect(40, 30, 500, 44, "#3a2a30", radius=6)                                     # barra
    # luces de colores en la pared
    pts = [(520 + i * 22, 70 + 28 * math.sin(i * 0.38)) for i in range(34)]
    p.line(pts, "#1e1e2a", 2)
    for i, (x, y) in enumerate(pts[::2]):
        c = ["#f3c27a", "#f08aa0", "#8fd0f0", "#b4e08a"][i % 4]
        glow(p, x, y + 10, 26, c, WALL0, steps=10, strength=0.5)
        p.circle(x, y + 10, 5, c)
    # cuadros
    for x, y, w, h, c in ((560, 150, 110, 140, "#c46a8a"), (690, 170, 90, 110, "#6fa3a8")):
        p.rect(x - 6, y - 6, x + w + 6, y + h + 6, "#1a1a24", radius=3)
        p.rect(x, y, x + w, y + h, c)
        p.circle(x + w * 0.35, y + h * 0.4, w * 0.18, mix(c, "#ffffff", 0.4))
        p.poly([(x, y + h), (x + w * 0.5, y + h * 0.55), (x + w, y + h)], mix(c, "#000000", 0.3))
    # repisa con plantas y libros
    p.rect(1010, 190, 1240, 204, "#6b4a3a", radius=3)
    for i, c in enumerate(("#c0504a", "#4f6382", "#e0c15a", "#5f8a6a", "#8a6a94")):
        p.rect(1020 + i * 16, 140 + (i % 2) * 8, 1034 + i * 16, 190, c, radius=2)
    props.plant(p, 1190, 190, 0.7)
    # piso de madera con degradado y reflejo
    p.vgradient(0, 500, 1280, 720, "#6a4a36", "#3e2c22", 20)
    for i, y in enumerate(range(500, 720, 30)):
        p.line([(0, y), (1280, y)], "#35261d", 2, rounded=False)
        off = (i * 173) % 260
        for x in range(-off, 1280, 260):
            p.line([(x, y), (x, y + 30)], "#35261d", 1.5, rounded=False)
    p.rect(0, 494, 1280, 506, "#4a3a3a")                                              # zócalo
    # luz de luna en el piso
    p.poly([(170, 520), (470, 520), (560, 700), (230, 700)], "#5a5468")
    p.poly([(200, 540), (440, 540), (520, 690), (260, 690)], "#625c74")
    # alfombra redonda
    p.ellipse(660, 650, 330, 60, "#2a2440")
    p.ellipse(660, 645, 320, 56, "#7a5a8a")
    p.ellipse(660, 645, 250, 42, "#8e6e9e")
    p.ellipse(660, 645, 170, 28, "#7a5a8a")
    # cama
    p.ellipse(650, 600, 300, 30, "#2a1e1a")                                           # sombra
    p.rect(430, 260, 870, 470, "#4a3428", radius=26)                                  # cabecera
    p.rect(446, 276, 854, 470, "#5a4032", radius=20)
    for k in range(4):
        p.circle(500 + k * 100, 320, 6, "#3e2c22")
    p.rect(410, 440, 890, 590, "#e6e1d8", radius=18)                                  # colchón
    p.rect(410, 470, 890, 595, "#5f6fa8", radius=22)                                  # edredón
    p.rect(410, 470, 890, 500, "#7484be", radius=16)
    for k in range(6):
        p.arc(470 + k * 75, 540, 40, 16, 200, 340, "#4f5f98", 3)
    for x in (520, 640):                                                              # almohadas
        p.ellipse(x, 445, 62, 26, "#c9c2d6")
        p.ellipse(x, 440, 58, 22, "#ece8f2")
    # mesita y lámpara encendida
    p.ellipse(905, 600, 80, 14, "#2a1e1a")
    p.rect(850, 470, 960, 595, "#7a5236", radius=8)
    p.rect(862, 486, 948, 535, "#8e623f", radius=5)
    p.circle(905, 510, 5, "#e5c27a")
    p.rect(862, 545, 948, 588, "#8e623f", radius=5)
    p.circle(905, 566, 5, "#e5c27a")
    p.rect(898, 420, 912, 470, "#c9a46a")
    glow(p, 905, 395, 120, "#fff1c8", mix(WALL1, WARM, 0.3), steps=22, strength=0.8)
    p.poly([(868, 425), (942, 425), (928, 365), (882, 365)], "#f6e2b4")
    p.poly([(876, 425), (934, 425), (926, 400), (884, 400)], "#fff1c8")
    # pufs y peluche
    p.ellipse(1080, 610, 70, 40, "#c46a8a")
    p.ellipse(1080, 598, 64, 30, "#d47e9c")
    p.circle(330, 600, 26, "#a07a55")
    p.circle(330, 566, 20, "#a07a55")
    for side in (-1, 1):
        p.circle(330 + side * 14, 550, 8, "#a07a55")


def blurred(p, radius=7):
    """Desenfoca lo ya dibujado (fondo fuera de foco)."""
    p.img = p.img.filter(ImageFilter.GaussianBlur(radius * p.k))
    p.d = ImageDraw.Draw(p.img)


def phone_glow_face(p, x, y, r):
    """Luz azul del móvil en la cara (media luna clara en la parte de abajo)."""
    p.arc(x, y + r * 0.1, r * 0.9, r * 0.85, 30, 150, "#3a4466", r * 0.12)


class CozyRoom(Scene):
    """Plano general del cuarto: sentado en la cama mirando el móvil."""
    bg_color = WALL1

    def background(self, p):
        cozy_room(p)

    def draw(self, p, t, u):
        # tú sentado en la cama
        h = you(p, 640, 560, 1.15, sit=True, eyes="open", look=(0.3, 0.7), arms="hold",
                blink=self.blink_at(t, 2.6))
        px, py = (h["L"][0] + h["R"][0]) / 2, (h["L"][1] + h["R"][1]) / 2 - 8
        p.rect(px - 14, py - 22, px + 14, py + 18, "#1a1a1a", radius=4)
        p.rect(px - 11, py - 19, px + 11, py + 15, "#c9d6f2", radius=3)
        bounce = abs(math.sin(t * 3)) * 3
        # gato dormido a los pies de la cama
        p.ellipse(800, 470 + bounce * 0.2, 46, 22, "#e0a062")
        p.circle(838, 462, 18, "#e0a062")
        for side in (-1, 1):
            p.poly([(838 + side * 6, 452), (838 + side * 16, 438), (838 + side * 18, 456)], "#e0a062")
        p.arc(832, 466, 5, 3, 20, 160, "#6a4a2a", 2)
        p.arc(846, 466, 5, 3, 20, 160, "#6a4a2a", 2)
        for j in range(2):
            ph = (t * 0.5 + j / 2) % 1
            p.text(860 + ph * 20, 440 - ph * 40, "z", 12 + ph * 10, fill="#e8e8f0")

    def camera(self, t, u):
        k = ease(u)
        return dict(zoom=lerp(1.0, 1.55, k), cx=lerp(640, 650, k), cy=lerp(360, 400, k))

    def cues(self):
        return [("crickets", 0.0)]


class CozyPhone(Scene):
    """Primer plano del móvil, fondo desenfocado. El mensaje entra con snap zoom."""
    bg_color = WALL1

    def background(self, p):
        cozy_room(p)
        blurred(p, 9)

    def punch(self):
        return True

    def focus(self):
        return (640, 330)

    def draw(self, p, t, u):
        sh = math.sin(t * 70) * 4 if u < 0.12 else 0
        x0, y0, x1, y1 = 500 + sh, 60, 780 + sh, 720
        # manos
        p.ellipse(x0 + 10, 560, 46, 60, "#0d0d0d")
        p.ellipse(x1 - 10, 560, 46, 60, "#0d0d0d")
        p.rect(x0, y0, x1, y1, "#151515", radius=36)
        p.vgradient(x0 + 12, y0 + 12, x1 - 12, y1, "#26304c", "#1a2036", 16)
        p.rect(x0 + 12, y0 + 12, x1 - 12, y0 + 84, "#3a4466", radius=28)
        draw_head(p, x0 + 62, y0 + 48, 20, hair="long", eyes="happy")
        p.text(x0 + 94, y0 + 40, "Ella ❤", 22, fill="#ffffff", anchor="lm")
        p.text(x0 + 94, y0 + 64, "en línea", 14, fill="#9fd4a0", anchor="lm")
        k = ease(seg(u, 0.12, 0.24))
        if 0.02 < u < 0.14:                                                  # escribiendo…
            p.rect(x0 + 26, y0 + 130, x0 + 116, y0 + 172, "#e8e8e4", radius=18)
            for i in range(3):
                p.circle(x0 + 48 + i * 22, y0 + 151 - 5 * max(0, math.sin(t * 9 - i)), 5, "#6b7280")
        if k:
            p.rect(x0 + 26, y0 + 130, x0 + 26 + 210 * k, y0 + 180, "#e8e8e4", radius=20)
            if k > 0.9:
                p.text(x0 + 42, y0 + 155, "Estoy sola en casa…", 17, fill="#2a2a2a", anchor="lm")
                p.text(x0 + 226, y0 + 196, "visto", 12, fill="#9aa3b2", anchor="rm")

    def camera(self, t, u):
        return dict(zoom=lerp(1.05, 1.15, u), cx=640, cy=330)

    def cues(self):
        return [("buzz", 0.0), ("pop", 0.14 * self.dur)]


class CozyFace(Scene):
    """Primer plano: tu cara en pánico, con el cuarto desenfocado detrás."""
    bg_color = WALL1

    def background(self, p):
        cozy_room(p)
        blurred(p, 10)

    def punch(self):
        return True

    def focus(self):
        return (640, 420)

    def draw(self, p, t, u):
        shake = math.sin(t * 50) * 3 if u > 0.15 else 0
        you(p, 640 + shake, 1060, 2.6, eyes="wide", brows=True, mouth="o", look=(0, 0.2))
        # la luz del móvil desde abajo
        if u > 0.15:
            k = ease(seg(u, 0.15, 0.3))
            p.text(640, 235 - 30 * (1 - k), "¿¡QUÉ!?", 64 + 10 * k, fill="#ffffff", stroke=5, stroke_fill="#1a1a24")
            for i in range(8):                                                  # líneas de impacto
                a = i / 8 * 2 * math.pi + 0.2
                r0, r1 = 190, 190 + 70 * k
                p.line([(640 + math.cos(a) * r0, 490 + math.sin(a) * r0),
                        (640 + math.cos(a) * r1, 490 + math.sin(a) * r1)], "#f3e6c8", 5)
        for side in (-1, 1):                                                    # gotas de sudor
            ph = (t * 1.2 + (side + 1) * 0.25) % 1
            p.ellipse(640 + side * 150, 400 + ph * 60, 8, 12, "#8fd0f0")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.05, u), cx=640, cy=400)

    def cues(self):
        return [("whoosh", 0.12 * self.dur), ("ding", 0.16 * self.dur)]
