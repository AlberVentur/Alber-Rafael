"""Escenarios y utilería reutilizables (habitación, suelo, ventana...)."""
import math

WOOD, WOOD_D, WOOD_L = "#b98352", "#9b6a3f", "#c8956a"
WALL_BLUE = "#dce6f2"
BED_BLUE, BED_BLUE_D = "#2f5ea6", "#244b86"
NAVY = "#1f3566"


def wood_floor(p, y0, y1=720, x0=0, x1=1280):
    p.rect(x0, y0, x1, y1, WOOD)
    for i, y in enumerate(range(int(y0), int(y1), 28)):
        p.line([(x0, y), (x1, y)], WOOD_D, 1.5, rounded=False)
        off = (i * 173) % 240
        for x in range(int(x0) - off, int(x1), 240):
            p.line([(x, y), (x, y + 28)], WOOD_D, 1.2, rounded=False)
    p.rect(x0, y0 - 10, x1, y0 + 2, "#f4f4f4")


def window_blinds(p, x0, y0, x1, y1, open_=0.6):
    p.rect(x0 - 10, y0 - 10, x1 + 10, y1 + 14, "#ffffff", outline="#c9d2de", width=2)
    p.vgradient(x0, y0, x1, y1, "#a9d4f5", "#e6f3ff", 12)
    n = 13
    h = (y1 - y0) / n
    for i in range(n):
        y = y0 + i * h
        p.rect(x0, y, x1, y + h * (1 - open_ * 0.55), "#f6f2ea", outline="#ddd6c8", width=1)
    p.line([(x1 - 18, y0), (x1 - 18, y1 + 40)], "#cfc6b5", 2)


def rug(p, x0, y0, x1, y1, inset=80, c1="#2d4f8c", c2="#eef2f8", stripes=9):
    for i in range(stripes):
        a, b = i / stripes, (i + 1) / stripes
        pts = [(x0 + inset + (x1 - x0 - 2 * inset) * a, y0), (x0 + inset + (x1 - x0 - 2 * inset) * b, y0),
               (x0 + (x1 - x0) * b, y1), (x0 + (x1 - x0) * a, y1)]
        p.poly(pts, c1 if i % 2 == 0 else c2)


def plant(p, x, y, s=1.0):
    for i in range(7):
        a = math.radians(-160 + i * 23)
        p.ellipse(x + math.cos(a) * 30 * s, y - 40 * s + math.sin(a) * 35 * s, 18 * s, 10 * s,
                  "#3f8f4e" if i % 2 else "#4fa35d")
    p.rect(x - 22 * s, y - 30 * s, x + 22 * s, y + 10 * s, "#e8e3da", radius=6 * s)


def bookshelf(p, x0, y0, x1, y1, shelves=4):
    p.rect(x0, y0, x1, y1, "#8c5f3a")
    colors = ["#c94f4f", "#3c6fb3", "#e0b84a", "#5e9e6e", "#8257a6", "#e07a3f", "#2f4f7a"]
    h = (y1 - y0) / shelves
    k = 0
    for s in range(shelves):
        sy = y0 + s * h
        p.rect(x0 + 8, sy + 8, x1 - 8, sy + h - 4, "#6d4527")
        x = x0 + 12
        while x < x1 - 24:
            w = 10 + (k * 7) % 9
            bh = h - 18 - (k * 5) % 14
            p.rect(x, sy + h - 4 - bh, x + w, sy + h - 4, colors[k % len(colors)])
            x += w + 2
            k += 1


def bedroom(p):
    """Habitación: pared azul clara, ventana con persianas, cama azul, mesita, lámpara."""
    p.rect(0, 0, 1280, 470, WALL_BLUE)
    p.rect(0, 0, 1280, 18, "#eef3f9")
    window_blinds(p, 120, 80, 420, 320)
    # banderín y cuadro
    p.poly([(470, 70), (470, 130), (600, 100)], NAVY)
    p.circle(500, 100, 10, "#f2c14e")
    p.rect(880, 70, 1000, 200, "#1b2340", radius=4)
    p.rect(892, 82, 988, 188, "#3d6fc4")
    for i in range(4):
        p.line([(892 + i * 24, 82), (892 + i * 24, 188)], "#7aa6e8", 1, rounded=False)
    p.rect(640, 120, 720, 190, "#d9c49a", outline="#8c6b3c", width=3)
    wood_floor(p, 470)
    rug(p, 280, 590, 980, 715)
    # cama
    p.rect(420, 285, 780, 470, "#7a4f2e", radius=18)
    p.rect(436, 300, 764, 470, "#8e5c36", radius=12)
    p.ellipse(520, 440, 80, 30, "#f7f7f7")              # almohada
    p.rect(400, 600, 800, 618, "#6b4428")                 # base
    # mesita y lámpara
    p.rect(810, 430, 940, 590, "#9b6a3f", radius=6)
    p.rect(822, 448, 928, 515, "#b07a4b", radius=4)
    p.circle(875, 482, 5, "#e5c27a")
    p.rect(816, 520, 934, 585, "#a87247", radius=4)
    p.circle(875, 552, 5, "#e5c27a")
    p.ellipse(850, 400, 24, 30, "#2d4f8c")
    p.rect(846, 360, 854, 380, "#c9a46a")
    p.poly([(818, 370), (882, 370), (870, 320), (830, 320)], "#efe6d2")
    bookshelf(p, 1050, 210, 1200, 560)
    plant(p, 1000, 585, 0.9)
    # cesto de ropa y silla de escritorio
    p.rect(950, 470, 1030, 560, "#d9b27a", radius=8)
    for x in range(958, 1030, 12):
        p.line([(x, 474), (x, 556)], "#b98f57", 2, rounded=False)
    p.ellipse(975, 468, 22, 12, "#f4f4f4")
    p.ellipse(1005, 466, 18, 10, "#e07a3f")
    p.rect(230, 470, 330, 520, "#2a2a2a", radius=10)
    p.rect(240, 380, 320, 470, "#333333", radius=14)
    p.line([(280, 520), (280, 575)], "#555555", 8)
    p.line([(240, 580), (320, 580)], "#555555", 6)


def bed_blanket(p, fold_y=448):
    """Manta: se dibuja DESPUÉS de la cabeza para 'arropar' al personaje."""
    p.rect(400, fold_y, 800, 600, BED_BLUE, radius=14)
    p.rect(400, fold_y, 800, fold_y + 26, "#f2f4f8", radius=10)
    p.rect(400, 540, 800, 600, BED_BLUE_D, radius=10)
    for x in range(430, 800, 60):
        p.line([(x, fold_y + 40), (x + 18, 590)], "#3a6bb5", 2)


def tiles(p, x0, y0, x1, y1, band_y=None):
    """Azulejos blancos tipo metro con franja azul (baño)."""
    p.rect(x0, y0, x1, y1, "#f7f8fb")
    h, w = 26, 64
    for i, y in enumerate(range(int(y0), int(y1), h)):
        p.line([(x0, y), (x1, y)], "#cfd5df", 1.5, rounded=False)
        off = (w // 2) * (i % 2)
        for x in range(int(x0) - off, int(x1), w):
            p.line([(x, y), (x, y + h)], "#cfd5df", 1.5, rounded=False)
    if band_y is not None:
        p.rect(x0, band_y, x1, band_y + 12, "#1f3a7a")
        for x in range(int(x0), int(x1), 140):
            p.rect(x + 20, band_y + 30, x + 84, band_y + 56, "#2a4b94")
            p.rect(x + 90, band_y + 86, x + 154, band_y + 112, "#2a4b94")


def door(p, x0, y0, x1, y1, color="#f6f6f4", knob="#d9b04a", open_=False):
    p.rect(x0 - 10, y0 - 10, x1 + 10, y1, "#e2e2de")
    if open_:
        p.rect(x0, y0, x1, y1, "#eef1f5")
        tiles(p, x0 + 10, y0 + 120, x1, y1, None)
        p.poly([(x0, y0), (x0 + 40, y0 + 20), (x0 + 40, y1 - 10), (x0, y1)], color)
        return
    p.rect(x0, y0, x1, y1, color)
    m = (x1 - x0) * 0.14
    p.rect(x0 + m, y0 + 30, x1 - m, (y0 + y1) / 2 - 20, None, outline="#dcdcd6", width=3)
    p.rect(x0 + m, (y0 + y1) / 2 + 20, x1 - m, y1 - 30, None, outline="#dcdcd6", width=3)
    p.circle(x1 - m * 0.6, (y0 + y1) / 2, (x1 - x0) * 0.045, knob)


def sofa(p, x0, y0, x1, y1):
    p.rect(x0, y0, x1, y1, "#7f868f", radius=18)
    p.rect(x0 + 20, y0 - 50, x1 - 20, y0 + 30, "#8e959e", radius=18)
    w = (x1 - x0 - 60) / 3
    for i in range(3):
        p.rect(x0 + 30 + i * w, y0 + 5, x0 + 30 + (i + 1) * w - 6, y0 + 45, "#99a0a8", radius=10)
    p.rect(x0 - 20, y0 - 15, x0 + 30, y1, "#737a83", radius=14)
    p.rect(x1 - 30, y0 - 15, x1 + 20, y1, "#737a83", radius=14)


def wall_clock(p, x, y, r, t=0.0, speed=1.0):
    p.circle(x, y, r + 4, "#333333")
    p.circle(x, y, r, "#ffffff")
    for k in range(12):
        a = k * math.pi / 6
        p.line([(x + math.cos(a) * r * 0.8, y + math.sin(a) * r * 0.8),
                (x + math.cos(a) * r * 0.92, y + math.sin(a) * r * 0.92)], "#333333", 2)
    am = t * speed * 2 * math.pi - math.pi / 2
    ah = am / 12 + 1.2
    p.line([(x, y), (x + math.cos(ah) * r * 0.5, y + math.sin(ah) * r * 0.5)], "#222222", 4)
    p.line([(x, y), (x + math.cos(am) * r * 0.78, y + math.sin(am) * r * 0.78)], "#222222", 3)
    p.circle(x, y, 4, "#c0392b")


def living_room(p, door_open=False):
    """Sala/pasillo: pared clara, sofá gris, librero, mueble de TV, puerta del baño."""
    p.rect(0, 0, 1280, 460, "#eef2f7")
    for x in range(0, 1280, 46):
        p.line([(x, 0), (x, 460)], "#e3e9f1", 2, rounded=False)
    p.rect(0, 0, 1280, 14, "#ffffff")
    wood_floor(p, 460)
    rug(p, 330, 560, 980, 700, inset=60)
    p.rect(40, 360, 330, 470, "#2b2b2b", radius=4)            # mueble TV
    for i in range(3):
        p.rect(52 + i * 94, 400, 132 + i * 94, 460, "#1d1d1d")
    p.rect(70, 230, 300, 355, "#121212", radius=4)             # tele
    p.rect(176, 355, 194, 362, "#121212")
    plant(p, 40, 470, 0.8)
    p.rect(380, 150, 560, 160, "#6d4527")                      # estante
    p.rect(400, 118, 420, 150, "#c94f4f")
    p.rect(500, 126, 540, 150, "#3c6fb3")
    sofa(p, 420, 380, 800, 470)
    p.rect(520, 520, 720, 545, "#8c5f3a", radius=6)            # mesa de centro
    p.line([(535, 545), (535, 585)], "#6d4527", 6)
    p.line([(705, 545), (705, 585)], "#6d4527", 6)
    bookshelf(p, 860, 200, 1000, 470)
    p.rect(1010, 150, 1080, 160, "#6d4527")                    # perchero
    p.rect(1015, 160, 1040, 250, "#2f3a4a", radius=6)
    p.rect(1045, 160, 1072, 240, "#5c6b7d", radius=6)
    door(p, 1110, 150, 1240, 460, open_=door_open)


def kitchen(p):
    """Cocina: azulejo, muebles altos y bajos, fogón, ventana y refrigerador."""
    p.rect(0, 0, 1280, 470, "#e8e3d8")
    wood_floor(p, 470)
    tiles(p, 0, 250, 860, 430, None)
    p.rect(0, 60, 500, 220, "#7e8f7c", radius=6)                     # muebles altos
    for x in range(0, 500, 125):
        p.rect(x + 6, 66, x + 119, 214, "#8fa08c", radius=4)
        p.rect(x + 56, 190, x + 70, 196, "#d9cfa8", radius=2)
    p.rect(520, 90, 760, 250, "#ffffff", outline="#cfd5df", width=4)  # ventana
    p.vgradient(530, 100, 750, 240, "#b9d6ea", "#e6f0f6", 10)
    p.line([(640, 100), (640, 240)], "#ffffff", 5)
    p.rect(0, 430, 860, 600, "#7e8f7c")                              # muebles bajos
    p.rect(0, 420, 860, 440, "#d7d2c6")                              # encimera
    for x in range(0, 860, 143):
        p.rect(x + 6, 448, x + 137, 592, "#8fa08c", radius=4)
        p.rect(x + 60, 462, x + 82, 468, "#d9cfa8", radius=2)
    p.rect(300, 405, 470, 422, "#3a3a3a", radius=4)                  # fogón
    for cx in (345, 425):
        p.ellipse(cx, 412, 28, 6, "#1d1d1d")
    p.rect(560, 410, 720, 424, "#c2c7cc", radius=6)                  # fregadero
    p.rect(630, 360, 640, 412, "#b0b5ba")
    p.rect(630, 360, 670, 368, "#b0b5ba")
    p.rect(120, 360, 180, 420, "#2c2c2c", radius=6)                  # cafetera
    p.rect(128, 395, 172, 418, "#8a5a3a", radius=4)


def fridge(p, x0=900, y0=140, x1=1080, y1=600, open_=0.0):
    p.rect(x0, y0, x1, y1, "#e6e8ea", outline="#c4c8cc", width=3, radius=10)
    p.line([(x0, y0 + 150), (x1, y0 + 150)], "#c4c8cc", 3)
    if open_ <= 0:
        p.rect(x0 + 14, y0 + 40, x0 + 22, y0 + 120, "#b8bcc0", radius=3)
        p.rect(x0 + 14, y0 + 180, x0 + 22, y0 + 300, "#b8bcc0", radius=3)
        return
    # interior iluminado y puerta abierta en perspectiva
    p.rect(x0 + 8, y0 + 158, x1 - 8, y1 - 8, "#eaf4fb")
    for yy in (y0 + 250, y0 + 340):
        p.line([(x0 + 8, yy), (x1 - 8, yy)], "#c9dbe8", 3)
    w = (x1 - x0) * open_
    p.poly([(x0, y0 + 150), (x0 - w * 0.9, y0 + 130), (x0 - w * 0.9, y1 + 20), (x0, y1)], "#dcdfe2")
    p.poly([(x0 - 6, y0 + 160), (x0 - w * 0.85, y0 + 145), (x0 - w * 0.85, y1 + 5), (x0 - 6, y1 - 8)],
           "#d0d4d8")
    # luz fría en el suelo
    p.poly([(x0, y1), (x1, y1), (x1 + 60, 720), (x0 - 140, 720)], "#d6e6f0")


def store_aisle(p):
    """Pasillo de supermercado con estanterías llenas."""
    p.rect(0, 0, 1280, 720, "#e6e6e1")
    p.rect(0, 0, 1280, 40, "#f2f2ee")
    for x in range(80, 1280, 300):
        p.rect(x, 18, x + 160, 26, "#fbfbf6")
    p.rect(0, 560, 1280, 720, "#cfcfc8")
    for x in range(0, 1280, 120):
        p.line([(x, 560), (x - 60, 720)], "#bdbdb6", 2, rounded=False)
    cols = ["#b05a4f", "#d1a24a", "#5f8a6a", "#4f6f9a", "#c9784a", "#8a6aa0", "#e0d28a", "#6aa0a0"]
    k = 0
    for sy in (110, 230, 350, 470):
        p.rect(0, sy + 80, 1280, sy + 92, "#9aa0a6")
        x = 10
        while x < 1270:
            w = 34 + (k * 13) % 30
            h = 50 + (k * 7) % 28
            p.rect(x, sy + 80 - h, x + w, sy + 80, cols[k % len(cols)], radius=3)
            p.rect(x + 6, sy + 80 - h + 10, x + w - 6, sy + 80 - h + 22, "#f4f1e8", radius=2)
            x += w + 4
            k += 1
    p.rect(0, 0, 1280, 6, "#c9c9c2")
    p.rect(470, 60, 810, 100, "#4f6f9a", radius=8)
    p.text(640, 80, "CEREALES  ·  SNACKS", 22, fill="#f4f1e8")


def cart(p, x, y, s=1.0, items=()):
    p.poly([(x - 90 * s, y - 120 * s), (x + 90 * s, y - 120 * s), (x + 70 * s, y - 30 * s),
            (x - 70 * s, y - 30 * s)], "#c9cdd2")
    for i in range(1, 8):
        xx = x - 90 * s + i * 180 * s / 8
        p.line([(xx, y - 120 * s), (xx - (xx - x) * 0.22, y - 30 * s)], "#9aa0a6", 2.5 * s)
    for c, dx, dy, r in items:
        p.circle(x + dx * s, y - 120 * s + dy * s, r * s, c)
    p.line([(x - 70 * s, y - 30 * s), (x - 80 * s, y)], "#7d8187", 5 * s)
    p.line([(x + 70 * s, y - 30 * s), (x + 80 * s, y)], "#7d8187", 5 * s)
    p.line([(x + 90 * s, y - 120 * s), (x + 120 * s, y - 150 * s)], "#7d8187", 6 * s)
    for wx in (x - 80 * s, x + 80 * s):
        p.circle(wx, y + 6 * s, 9 * s, "#2a2a2a")


def entrance(p):
    """Recibidor con la puerta de entrada al centro."""
    p.rect(0, 0, 1280, 470, "#e3e6ea")
    for x in range(0, 1280, 46):
        p.line([(x, 0), (x, 470)], "#d9dee4", 2, rounded=False)
    wood_floor(p, 470)
    p.rect(470, 90, 810, 480, "#d0d0cc")
    p.rect(160, 200, 300, 212, "#6d4527")
    p.rect(170, 212, 200, 320, "#3c4352", radius=6)
    p.rect(215, 212, 245, 300, "#8a6a52", radius=6)
    p.rect(900, 380, 1100, 470, "#9b6a3f", radius=6)
    plant(p, 1150, 470, 0.9)
    p.rect(560, 500, 720, 540, "#5a6b7d", radius=8)                 # felpudo
