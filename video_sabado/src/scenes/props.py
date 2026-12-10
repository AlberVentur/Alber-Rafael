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


def bed_blanket(p, fold_y=448):
    """Manta: se dibuja DESPUÉS de la cabeza para 'arropar' al personaje."""
    p.rect(400, fold_y, 800, 600, BED_BLUE, radius=14)
    p.rect(400, fold_y, 800, fold_y + 26, "#f2f4f8", radius=10)
    p.rect(400, 540, 800, 600, BED_BLUE_D, radius=10)
    for x in range(430, 800, 60):
        p.line([(x, fold_y + 40), (x + 18, 590)], "#3a6bb5", 2)
