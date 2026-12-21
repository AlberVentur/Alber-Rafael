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
from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring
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


LIGHT_COLS = ("#ffd27a", "#ff8fa3", "#8fd0ff", "#b9f59a", "#ffb36b")


def fairy_lights(p, t):
    """Luces de colores que parpadean suavemente (se dibujan en cada fotograma)."""
    for i in range(34):
        x, y = 520 + i * 22, 70 + 28 * math.sin(i * 0.38)
        k = 0.55 + 0.45 * math.sin(t * 3.1 + i * 1.7) * math.sin(t * 1.3 + i * 0.6)
        c = LIGHT_COLS[i % len(LIGHT_COLS)]
        p.circle(x, y + 6, 8 * k + 2, mix(WALL0, c, 0.35 * k))
        p.circle(x, y + 6, 4, mix("#55586f", c, 0.4 + 0.6 * k))


def phone(p, h, t, glow_k=0.0):
    px, py = (h["L"][0] + h["R"][0]) / 2, (h["L"][1] + h["R"][1]) / 2 - 8
    p.rect(px - 14, py - 22, px + 14, py + 18, "#1a1a1a", radius=4)
    p.rect(px - 11, py - 19, px + 11, py + 15, mix("#c9d6f2", "#ffffff", glow_k), radius=3)
    for j in range(4):                                     # contenido que se desliza (scroll)
        yy = py - 17 + ((j * 9 + t * 22) % 32)
        if yy < py + 13:
            p.rect(px - 8, yy, px + 6 - 6 * (j % 2), yy + 3, "#8b98bd", radius=1)
    return px, py


def cat(p, t, alert=0.0):
    sw = math.sin(t * 2.2) * 18                            # cola que se mueve
    tail = [(762 - i * 5, 478 - i * 1.5 + math.sin(t * 2.2 + i * 0.35) * i * 1.3) for i in range(12)]
    p.line(tail, "#d08f52", 9)
    p.ellipse(800, 470, 46, 22 + math.sin(t * 2.4) * 1.2, "#e0a062")
    hy = 462 - 10 * alert
    p.circle(838, hy, 18, "#e0a062")
    for side in (-1, 1):
        p.poly([(838 + side * 6, hy - 10), (838 + side * 16, hy - 24 - 4 * alert), (838 + side * 18, hy - 6)], "#e0a062")
    if alert > 0.5:
        p.circle(832, hy + 3, 4, "#1d1d1d"); p.circle(846, hy + 3, 4, "#1d1d1d")
    else:
        p.arc(832, hy + 4, 5, 3, 20, 160, "#6a4a2a", 2)
        p.arc(846, hy + 4, 5, 3, 20, 160, "#6a4a2a", 2)
        for j in range(2):
            ph = (t * 0.5 + j / 2) % 1
            p.text(860 + ph * 20, 440 - ph * 40, "z", 12 + ph * 10, fill=mix("#e8e8f0", "#2b2d4c", ph ** 2))


class CozyRoom(Scene):
    """Plano general del cuarto: sentado en la cama mirando el móvil. Al final vibra y das un brinco."""
    bg_color = WALL1
    BUZZ = 0.8

    def background(self, p):
        cozy_room(p)

    def draw(self, p, t, u):
        fairy_lights(p, t)
        # nube que cruza la ventana
        cx = 150 + (t * 14) % 300
        for dx, r in ((0, 16), (16, 20), (34, 14)):
            p.circle(cx + dx, 150 + (r - 16) * -0.3, r, "#4a5278")
        tb = self.BUZZ * self.dur
        d = t - tb
        dip = 8 * math.sin(clamp(d / 0.12) * math.pi / 2) if 0 <= d < 0.12 else 0
        jump = -26 * math.exp(-5 * (d - 0.12)) * abs(math.cos(9 * (d - 0.12))) if d >= 0.12 else 0
        startled = d >= 0.1
        breath = math.sin(t * 2 * math.pi * 0.42) * 2.6
        nod = math.sin(t * 2 * math.pi * 0.42 - 0.6) * 1.8
        h = you(p, 640, 560 + dip + jump, 1.15, sit=True, arms="hold", breath=breath,
                head_off=(math.sin(t * 0.9) * 2, nod - (6 if startled else 0)),
                eyes="wide" if startled else "open", look=(0, 0.2) if startled else (0.3, 0.7),
                eye_scale=1 + 0.25 * spring(d - 0.1) if startled else 1.0,
                hair_dy=jump * -0.25, blink=0 if startled else self.blink_at(t, 2.6))
        g = clamp(1 - abs(d) / 0.6) if d > -0.05 else 0
        px, py = phone(p, h, t, glow_k=g)
        if d > 0:                                          # el móvil vibra
            for i in range(2):
                a = (d * 6 + i * 0.5) % 1
                for sd in (-1, 1):
                    p.arc(px + sd * (20 + a * 18), py, 8 + a * 10, 14 + a * 12,
                          -60 if sd > 0 else 120, 60 if sd > 0 else 240, mix("#ffffff", WALL1, a), 3)
            if d > 0.12:
                p.text(px + 40, py - 70 - 10 * spring(d - 0.12), "!", 44, fill="#ffe27a", stroke=4, stroke_fill="#1a1a24")
        cat(p, t, alert=clamp((d - 0.15) * 6))

    def camera(self, t, u):
        k = ease(clamp(u / self.BUZZ))
        d = t - self.BUZZ * self.dur
        z = lerp(1.0, 1.42, k)
        sh = (0, 0)
        if d > 0:
            z *= 1 + 0.1 * ease(clamp(d / 0.15))
            a = max(0, 1 - d / 0.3)
            sh = (math.sin(t * 90) * 6 * a, math.cos(t * 77) * 4 * a)
        return dict(zoom=z, cx=lerp(640, 645, k), cy=lerp(360, 430, k), shake=sh)

    def cues(self):
        return [("crickets", 0.0), ("buzz", self.BUZZ * self.dur)]


class CozyPhone(Scene):
    """Primer plano del móvil, fondo desenfocado. Entra deslizando con rebote."""
    bg_color = WALL1

    def background(self, p):
        cozy_room(p)
        blurred(p, 9)

    def punch(self):
        return True

    def punch_time(self):
        return 0.26 * self.dur

    def focus(self):
        return (640, 330)

    def draw(self, p, t, u):
        # sube desde abajo con pase de largo, luego flota y respira
        k_in = back_out(clamp(t / 0.38), 1.4)
        dy = (1 - k_in) * 620 + math.sin(t * 2.4) * 4
        rot_sh = math.sin(t * 70) * 3 * max(0, 1 - t / 0.5)
        x0, y0, x1, y1 = 500 + rot_sh, 60 + dy, 780 + rot_sh, 720 + dy
        p.ellipse(x0 + 10, 560 + dy, 46, 60, "#0d0d0d")    # manos
        p.ellipse(x1 - 10, 560 + dy, 46, 60, "#0d0d0d")
        p.circle(x0 - 6, 520 + dy, 14, "#1f1f22")          # pulgares
        p.circle(x1 + 6, 520 + dy, 14, "#1f1f22")
        p.rect(x0, y0, x1, y1, "#151515", radius=36)
        p.vgradient(x0 + 12, y0 + 12, x1 - 12, y1, "#26304c", "#1a2036", 16)
        p.rect(x0 + 12, y0 + 12, x1 - 12, y0 + 84, "#3a4466", radius=28)
        draw_head(p, x0 + 62, y0 + 48, 20, hair="long", eyes="happy", blink=self.blink_at(t, 2.2))
        p.text(x0 + 94, y0 + 40, "Ella ❤", 22, fill="#ffffff", anchor="lm")
        on = 0.6 + 0.4 * math.sin(t * 5)
        p.circle(x0 + 99, y0 + 64, 4, mix("#2e5a3a", "#7ee08a", on))
        p.text(x0 + 108, y0 + 64, "en línea", 14, fill="#9fd4a0", anchor="lm")
        tm = 0.26 * self.dur                               # instante del mensaje
        if 0.25 < t < tm:                                  # escribiendo…
            p.rect(x0 + 26, y0 + 130, x0 + 116, y0 + 172, "#e8e8e4", radius=18)
            for i in range(3):
                p.circle(x0 + 48 + i * 22, y0 + 151 - 6 * max(0, math.sin(t * 10 - i * 0.9)), 5, "#6b7280")
        if t >= tm:
            sc = spring(t - tm, 13, 7)                     # la burbuja aparece con efecto resorte
            bx, by = x0 + 26, y0 + 155
            w, hh = 210 * sc, 50 * sc
            p.rect(bx, by - hh / 2, bx + w, by + hh / 2, "#e8e8e4", radius=max(2, 20 * sc))
            if sc > 0.85:
                p.text(bx + 16, by, "Estoy sola en casa…", 17 * min(1.05, sc), fill="#2a2a2a", anchor="lm")
            if t > tm + 0.5:
                p.text(x0 + 236, y0 + 196, "visto ✓✓", 12, fill="#7fb6ff", anchor="rm")
            for i in range(3):                             # corazoncitos que suben
                a = clamp((t - tm - 0.2 - i * 0.18) / 1.4)
                if 0 < a < 1:
                    heart(p, x1 - 60 + math.sin(a * 6 + i) * 14, y0 + 360 - a * 130, 9 + 4 * (1 - a))

    def camera(self, t, u):
        return dict(zoom=lerp(1.05, 1.14, ease(u)), cx=640, cy=lerp(360, 330, ease(clamp(t / 0.5))))

    def cues(self):
        return [("whoosh", 0.0), ("pop", 0.26 * self.dur)]


class CozyFace(Scene):
    """Primer plano: miras, te congelas, los ojos explotan… y el cerebro se apaga."""
    bg_color = WALL1
    SHOCK = 0.42

    def background(self, p):
        cozy_room(p)
        blurred(p, 10)

    def punch(self):
        return True

    def punch_time(self):
        return self.SHOCK

    def focus(self):
        return (640, 420)

    def flashes(self):
        return [self.SHOCK]

    def draw(self, p, t, u):
        d = t - self.SHOCK
        breath = math.sin(t * 2 * math.pi * 0.5) * 3
        if d < 0:                                          # anticipación: se queda mirando y se encoge
            a = ease(clamp(t / self.SHOCK))
            you(p, 640, 1060 + 10 * a, 2.6, eyes="open", look=(0, 0.6), breath=breath,
                eye_scale=1 - 0.15 * a, mouth=None)
            return
        sp = spring(d, 12, 5)
        shake = math.sin(t * 50) * 3 * max(0.3, 1 - d)
        boing = -30 * math.exp(-6 * d) * math.cos(14 * d)
        you(p, 640 + shake, 1060 + boing, 2.6, eyes="wide", brows=True, mouth="o", look=(0, 0.2),
            breath=breath, eye_scale=1 + 0.3 * sp, hair_dy=boing * 0.6 - 8 * math.exp(-4 * d) * math.sin(18 * d))
        # texto que entra con resorte
        sm = clamp((u - 0.62) / 0.1)
        k = spring(d - 0.03, 13, 6) * (1 - ease(clamp((u - 0.6) / 0.06)))
        if k > 0.02:
            size = (64 + 10 * k) * max(0.2, k)
            p.text(640, 235 + 8 * math.sin(t * 6), "¿¡QUÉ!?", size, fill="#ffffff", stroke=5, stroke_fill="#1a1a24")
        # líneas de impacto que giran
        ki = ease(clamp(d / 0.12))
        for i in range(12):
            a = i / 12 * 2 * math.pi + t * 0.8
            r0 = 200 + 10 * math.sin(t * 20 + i)
            r1 = r0 + (50 + 30 * (i % 2)) * ki
            p.line([(640 + math.cos(a) * r0, 490 + math.sin(a) * r0),
                    (640 + math.cos(a) * r1, 490 + math.sin(a) * r1)], "#f3e6c8", 5)
        for side in (-1, 1):                               # gotas de sudor
            ph = (t * 1.2 + (side + 1) * 0.25) % 1
            p.ellipse(640 + side * 150, 400 + ph * 60, 8, 12, mix("#8fd0f0", "#3a3d5e", ph ** 3))
        # el cerebro se apaga: humo y «cargando…»
        if sm > 0:
            for i in range(5):
                a = (t * 0.7 + i / 5) % 1
                x = 640 + (i - 2) * 40 + math.sin(a * 7 + i) * 18
                p.circle(x + (i - 2) * 25 * a, 340 - a * 60, (14 + a * 26) * sm, mix("#8a8da0", WALL1, a ** 1.5))
            cy = 235 - 20 * (1 - spring(u - 0.62, 12, 6))
            p.rect(540, cy - 26 * sm, 740, cy + 26 * sm, "#111318", radius=14)
            for i in range(8):
                ang = i / 8 * 2 * math.pi + t * 7
                br = (i / 8)
                p.circle(575 + math.cos(ang) * 12, cy + math.sin(ang) * 12, 3, mix("#30333d", "#ffffff", br))
            dots = "." * (1 + int(t * 3) % 3)
            p.text(600, cy, "cargando" + dots, 22, fill="#e8e8f0", anchor="lm")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=400)

    def cues(self):
        return [("whoosh", self.SHOCK - 0.12), ("ding", self.SHOCK)]
