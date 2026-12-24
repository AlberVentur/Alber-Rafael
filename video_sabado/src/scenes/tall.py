"""
Personajes altos (estilo «pijamada»): cabeza negra grande, pijama de color con volumen,
antebrazos y manos negras, pantuflas blancas y un borde claro alrededor.

draw_tall(p, x, y, s, top, hair, ...)  -> y = suelo (pies)
Escenas de prueba (10 s): TallRoom (las cinco chicas), TallDoor (llegas tú), TallClose.
"""
import math

from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring

OUT = "#efe6f4"          # borde claro
SKIN = "#121214"
BLUSH = "#7a3a4c"


def _rgb(c):
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def shade(c, f):
    r, g, b = _rgb(c)
    if f < 1:
        return "#%02x%02x%02x" % (int(r * f), int(g * f), int(b * f))
    return "#%02x%02x%02x" % tuple(int(v + (255 - v) * (f - 1)) for v in (r, g, b))


GIRLS = [
    dict(top="#d9b23a", hair="afro", hair_col="#8e4a2a"),
    dict(top="#d98a3a", hair="bun", hair_col="#4a3228", glasses=True),
    dict(top="#8fb8dc", hair="long", hair_col="#18161a"),
    dict(top="#6fbfa0", hair="pigtails", hair_col="#e0c060"),
    dict(top="#9b6ac9", hair="bob", hair_col="#d0602e", earrings=True),
]


# ------------------------------------------------------------------ cabello
def hair_back(p, hx, hy, kind, col, k=1.0):
    if kind == "afro":
        for i in range(16):
            a = i / 16 * 2 * math.pi
            p.circle(hx + math.cos(a) * 62 * k, hy - 8 * k + math.sin(a) * 66 * k, 30 * k, col)
        p.circle(hx, hy - 8 * k, 70 * k, col)
    elif kind == "long":
        p.rect(hx - 60 * k, hy - 52 * k, hx + 60 * k, hy + 120 * k, col, radius=26 * k)
    elif kind == "bob":
        p.rect(hx - 64 * k, hy - 58 * k, hx + 64 * k, hy + 52 * k, col, radius=34 * k)
    elif kind == "pigtails":
        for sd in (-1, 1):
            p.circle(hx + sd * 50 * k, hy - 52 * k, 26 * k, col)
            p.circle(hx + sd * 50 * k, hy - 52 * k, 18 * k, shade(col, 1.12))
    elif kind == "bun":
        p.circle(hx, hy - 70 * k, 26 * k, col)
        p.circle(hx - 6 * k, hy - 76 * k, 10 * k, shade(col, 1.2))


def hair_front(p, hx, hy, kind, col, k=1.0):
    if kind == "afro":
        for i in range(9):
            a = math.pi + i / 8 * math.pi
            p.circle(hx + math.cos(a) * 46 * k, hy - 22 * k + math.sin(a) * 40 * k, 18 * k, col)
            p.circle(hx + math.cos(a) * 46 * k - 4 * k, hy - 26 * k + math.sin(a) * 40 * k, 7 * k, shade(col, 1.18))
    elif kind == "long":
        p.ellipse(hx, hy - 38 * k, 54 * k, 30 * k, col)
        for i in range(-3, 4):
            p.line([(hx + i * 13 * k, hy - 60 * k), (hx + i * 14 * k, hy - 22 * k)], shade(col, 1.6), 2 * k)
    elif kind == "bob":
        p.ellipse(hx, hy - 36 * k, 58 * k, 32 * k, col)
        p.rect(hx - 50 * k, hy - 40 * k, hx + 50 * k, hy - 24 * k, col)
        p.rect(hx - 64 * k, hy - 40 * k, hx - 44 * k, hy + 50 * k, col, radius=10 * k)
        p.rect(hx + 44 * k, hy - 40 * k, hx + 64 * k, hy + 50 * k, col, radius=10 * k)
        p.line([(hx - 30 * k, hy - 56 * k), (hx + 20 * k, hy - 60 * k)], shade(col, 1.25), 4 * k)
    elif kind in ("pigtails", "bun"):
        p.ellipse(hx, hy - 36 * k, 52 * k, 28 * k, col)
        p.line([(hx - 26 * k, hy - 52 * k), (hx + 8 * k, hy - 58 * k)], shade(col, 1.25), 4 * k)
    elif kind == "short":
        p.ellipse(hx, hy - 40 * k, 52 * k, 24 * k, col)
        p.rect(hx - 50 * k, hy - 44 * k, hx - 38 * k, hy - 6 * k, col, radius=5 * k)
        p.rect(hx + 38 * k, hy - 44 * k, hx + 50 * k, hy - 6 * k, col, radius=5 * k)
    elif kind == "curly":                                    # el chico (rizos castaños claros)
        for i in range(11):
            a = math.pi * 0.95 + i / 10 * math.pi * 1.1
            p.circle(hx + math.cos(a) * 46 * k, hy - 18 * k + math.sin(a) * 44 * k, 17 * k, col)
            p.circle(hx + math.cos(a) * 46 * k - 3 * k, hy - 22 * k + math.sin(a) * 44 * k, 6 * k, shade(col, 1.2))
        p.ellipse(hx, hy - 44 * k, 44 * k, 22 * k, col)


# ------------------------------------------------------------------ cara
def face(p, hx, hy, k, eyes="happy", look=(0, 0), blink=0.0, mouth=None, glasses=False, eye_scale=1.0, lashes=False):
    ex, ey = 20 * k, hy + 4 * k
    lx, ly = look[0] * 4 * k, look[1] * 3 * k
    for sd in (-1, 1):
        x = hx + sd * ex
        p.ellipse(x - sd * 2 * k, ey + 20 * k, 10 * k, 6 * k, BLUSH)             # rubor
        e = eyes if not (eyes == "wink" and sd == -1) else "open"
        if eyes == "wink" and sd == 1:
            e = "happy"
        if e == "happy" or blink > 0.6:
            p.arc(x, ey + 4 * k, 10 * k, 8 * k, 200, 340, "#ffffff", max(2, 3 * k))
            p.line([(x + sd * 9 * k, ey - 1 * k), (x + sd * 13 * k, ey - 5 * k)], "#ffffff", 2 * k)  # pestaña
        else:
            sc = eye_scale * (1.25 if e == "wide" else 1.0)
            ry = 15 * k * sc * (1 - blink)
            p.ellipse(x, ey, 11 * k * sc, ry, "#ffffff")
            if ry > 4 * k:
                p.ellipse(x + lx, ey + ly + 3 * k * sc, 6 * k * sc, min(ry * 0.6, 8 * k * sc), "#1c1c22")
                p.circle(x + lx + 2.5 * k * sc, ey + ly - 1 * k * sc, 2.4 * k * sc, "#ffffff")
            if lashes:
                for j in range(3):
                    a = math.pi * (1.25 + 0.17 * j) if sd < 0 else math.pi * (1.75 - 0.17 * j)
                    bx, by = x + math.cos(a) * 10 * k * sc, ey + math.sin(a) * 14 * k * sc
                    p.line([(bx, by), (bx + math.cos(a) * 6 * k, by + math.sin(a) * 6 * k - 2 * k)], "#ffffff", 2.2 * k)
        if glasses:
            p.ellipse(x, ey, 16 * k, 16 * k, outline="#e8e8e8", width=max(2, 3 * k))
    if glasses:
        p.line([(hx - 4 * k, ey), (hx + 4 * k, ey)], "#e8e8e8", 3 * k)
    if mouth == "smile":
        p.arc(hx, ey + 24 * k, 9 * k, 6 * k, 20, 160, "#ffffff", max(2, 2.5 * k))
    elif mouth == "o":
        p.ellipse(hx, ey + 30 * k, 6 * k, 8 * k, "#5a2a34")
    elif mouth == "grin":
        p.ellipse(hx, ey + 26 * k, 11 * k, 8 * k, "#5a2a34")
        p.rect(hx - 9 * k, ey + 19 * k, hx + 9 * k, ey + 23 * k, "#ffffff")


# ------------------------------------------------------------------ cuerpo
def _arm(p, sx, sy, sd, pose, s, top, t=0.0, phase=0.0):
    """Hombro en (sx, sy). Devuelve la posición de la mano."""
    if pose == "wave":
        a = -1.9 + 0.35 * math.sin(t * 8 + phase)
        ex, ey = sx + sd * 26 * s, sy - 50 * s
        hx, hy = ex + sd * math.cos(a) * 0 + sd * 10 * s, ey - 62 * s + 6 * s * math.sin(t * 8 + phase)
    elif pose == "hip":
        ex, ey = sx + sd * 42 * s, sy + 58 * s
        hx, hy = sx + sd * 14 * s, sy + 110 * s
    elif pose == "mouth":
        ex, ey = sx + sd * 18 * s, sy + 64 * s
        hx, hy = sx - sd * 34 * s, sy - 22 * s
    elif pose == "up":
        ex, ey = sx + sd * 30 * s, sy - 44 * s
        hx, hy = sx + sd * 40 * s, sy - 104 * s
    elif pose == "nervous":
        ex, ey = sx + sd * 16 * s, sy + 66 * s
        hx, hy = sx - sd * 20 * s, sy + 112 * s + 3 * s * math.sin(t * 20 + phase)
    else:                                                   # down (con leve balanceo)
        sw = math.sin(t * 2 + phase) * 3 * s
        ex, ey = sx + sd * 14 * s, sy + 66 * s
        hx, hy = sx + sd * 18 * s + sw, sy + 130 * s
    return (ex, ey), (hx, hy)


def draw_tall(p, x, y, s=1.0, top="#d9b23a", pants=None, hair="long", hair_col="#18161a",
              eyes="happy", look=(0, 0), blink=0.0, mouth=None, glasses=False, earrings=False,
              arms=("down", "down"), t=0.0, phase=0.0, breath=0.0, bounce=0.0, head_off=(0, 0),
              eye_scale=1.0, hoodie=False, lean=0.0, sit=False, mustache=False, legs=True, onesie=False):
    """Personaje alto (~400 px con s=1). y = suelo. sit=True: sentado con las piernas cruzadas."""
    pants = pants or top
    y = y - bounce
    hip_y = y - (40 if sit else 150) * s
    sh_y = hip_y - 140 * s - breath * s
    cx = x + lean * s
    hx, hy = cx + head_off[0] * s, sh_y - 78 * s + head_off[1] * s
    hk = s * 1.0
    arm_pts = {sd: _arm(p, cx + sd * 40 * s, sh_y + 14 * s, sd, arms[0 if sd < 0 else 1], s, top, t, phase + sd)
               for sd in (-1, 1)}

    def body(pass_out):
        o = 4 * s if pass_out else 0
        fill = (lambda c: OUT) if pass_out else (lambda c: c)
        # piernas y pantuflas
        if sit and legs:
            p.rect(x - 78 * s - o, y - 58 * s - o, x + 78 * s + o, y - 6 * s + o, fill(pants), radius=26 * s)
            for sd in (-1, 1):
                p.ellipse(x + sd * 70 * s, y - 14 * s, 20 * s + o, 12 * s + o, fill("#e4e2e8"))
        for sd in ((-1, 1) if not sit and legs else ()):
            p.line([(x + sd * 20 * s, y - 34 * s), (x + sd * 20 * s, y - 10 * s)], fill(SKIN), 8 * s + o)
            p.ellipse(x + sd * 24 * s, y - 6 * s, 24 * s + o, 11 * s + o, fill("#e4e2e8"))
            p.rect(x + sd * 20 * s - 17 * s - o, hip_y - o, x + sd * 20 * s + 17 * s + o, y - 30 * s + o,
                   fill(pants), radius=12 * s)
        p.rect(cx - 40 * s - o, hip_y - 26 * s - o, cx + 40 * s + o, hip_y + 18 * s + o, fill(pants), radius=14 * s)
        # brazos (detrás del torso: solo el borde)
        for sd in (-1, 1):
            (ex, ey), (hx2, hy2) = arm_pts[sd]
            shx, shy = cx + sd * 40 * s, sh_y + 14 * s
            p.line([(shx, shy), (ex, ey)], fill(top), 26 * s + o)
            p.line([(ex, ey), (hx2, hy2)], fill(SKIN), 9 * s + o)
            p.circle(hx2, hy2, 12 * s + o / 2, fill(SKIN))
        # torso
        p.rect(cx - 46 * s - o, sh_y - o, cx + 46 * s + o, hip_y - 4 * s + o, fill(top), radius=24 * s)
        # cuello y cabeza
        p.rect(hx - 7 * s - o, sh_y - 30 * s, hx + 7 * s + o, sh_y + 4 * s, fill(SKIN))
        if pass_out:
            p.rect(hx - 50 * hk - o, hy - 56 * hk - o, hx + 50 * hk + o, hy + 52 * hk + o, OUT, radius=34 * hk)

    hair_back(p, hx, hy, hair, OUT, hk * 1.06) if hair not in ("curly", "short") else None
    body(True)
    hair_back(p, hx, hy, hair, hair_col, hk)
    body(False)
    # volumen del pijama (sombras y brillos)
    p.rect(cx + 22 * s, sh_y + 10 * s, cx + 42 * s, hip_y - 10 * s, shade(top, 0.86), radius=12 * s)
    p.rect(cx - 36 * s, sh_y + 12 * s, cx - 26 * s, sh_y + 70 * s, shade(top, 1.18), radius=5 * s)
    p.rect(cx - 46 * s, hip_y - 22 * s, cx + 46 * s, hip_y - 6 * s, shade(top, 0.9), radius=8 * s)
    if hoodie:
        p.ellipse(cx, sh_y + 4 * s, 34 * s, 12 * s, shade(top, 0.8))
        for sd in (-1, 1):
            p.line([(cx + sd * 10 * s, sh_y + 8 * s), (cx + sd * 12 * s, sh_y + 48 * s)], "#e8e8e4", 3 * s)
        p.rect(cx - 30 * s, hip_y - 70 * s, cx + 30 * s, hip_y - 30 * s, shade(top, 0.9), radius=10 * s)
    for sd in (-1, 1):
        if not sit and legs:
                p.rect(x + sd * 20 * s - 17 * s, y - 52 * s, x + sd * 20 * s + 17 * s, y - 30 * s, shade(pants, 0.88), radius=8 * s)
        (ex, ey), (hx2, hy2) = arm_pts[sd]
        p.circle(ex, ey, 13 * s, top)                        # puño de la manga
        p.circle(hx2 - 3 * s, hy2 - 4 * s, 4 * s, "#3a3a40")
    # cabeza
    p.rect(hx - 50 * hk, hy - 56 * hk, hx + 50 * hk, hy + 52 * hk, SKIN, radius=34 * hk)
    p.ellipse(hx - 26 * hk, hy - 34 * hk, 12 * hk, 7 * hk, "#2c2c32")         # brillo
    hair_front(p, hx, hy, hair, hair_col, hk)
    if onesie:
        unicorn_hood(p, hx, hy, hk, t)
    face(p, hx, hy, hk, eyes, look, blink, mouth, glasses, eye_scale,
         lashes=hair in ("long", "bob", "afro", "bun", "pigtails"))
    if mustache:
        p.ellipse(hx - 9 * hk, hy + 22 * hk, 12 * hk, 5 * hk, "#9a9a9a")
        p.ellipse(hx + 9 * hk, hy + 22 * hk, 12 * hk, 5 * hk, "#9a9a9a")
    if earrings:
        for sd in (-1, 1):
            p.circle(hx + sd * 52 * hk, hy + 26 * hk, 5 * hk, "#e0b040")
    return {"head": (hx, hy), "L": arm_pts[-1][1], "R": arm_pts[1][1]}


RAINBOW = ("#f26a6a", "#f2a54a", "#f2d65a", "#7ed07a", "#6ab0f0", "#a07ae0")


def unicorn_hood(p, hx, hy, k, t=0.0):
    """Capucha de unicornio alrededor de la cara (orejas, cuerno y melena arcoíris)."""
    for sd in (-1, 1):                                                       # orejas
        p.poly([(hx + sd * 30 * k, hy - 64 * k), (hx + sd * 56 * k, hy - 100 * k), (hx + sd * 62 * k, hy - 52 * k)], OUT)
        p.poly([(hx + sd * 34 * k, hy - 64 * k), (hx + sd * 54 * k, hy - 92 * k), (hx + sd * 58 * k, hy - 56 * k)], "#f2a8c8")
        p.poly([(hx + sd * 40 * k, hy - 66 * k), (hx + sd * 52 * k, hy - 84 * k), (hx + sd * 54 * k, hy - 62 * k)], "#fbe0ec")
    for i, c in enumerate(RAINBOW):                                          # melena por el lado izquierdo
        a = math.pi * (0.55 + i * 0.16)
        p.circle(hx + math.cos(a) * 62 * k, hy - 10 * k + math.sin(a) * 66 * k, 17 * k, c)
    p.rect(hx - 58 * k, hy - 66 * k, hx + 58 * k, hy + 60 * k, outline="#f2a8c8", width=int(16 * k), radius=42 * k)
    p.rect(hx - 50 * k, hy - 58 * k, hx + 50 * k, hy + 52 * k, outline="#f9c8dc", width=int(4 * k), radius=34 * k)
    for i, c in enumerate(RAINBOW[:5]):                                      # flequillo de colores
        p.circle(hx - 34 * k + i * 15 * k, hy - 56 * k, 11 * k, c)
    p.poly([(hx - 12 * k, hy - 68 * k), (hx + 12 * k, hy - 68 * k), (hx + 2 * k, hy - 122 * k)], "#f2c84a")  # cuerno
    for j in range(3):
        yy = hy - 78 * k - j * 13 * k
        p.line([(hx - 8 * k + j * 3 * k, yy), (hx + 8 * k - j * 2 * k, yy - 5 * k)], "#d9a030", 3 * k)


def you_uni(p, x, y, s=1.0, **kw):
    """Tú con pijama de unicornio (como en el ejemplo)."""
    kw.setdefault("hair", "none")
    return draw_tall(p, x, y, s, top="#f2a8c8", pants="#f2a8c8", hair_col="#6a4a3a", onesie=True, **kw)


def you_tall(p, x, y, s=1.0, **kw):
    return draw_tall(p, x, y, s, top="#8a8f98", pants="#5d6f8c", hair="curly", hair_col="#b98a5a",
                     hoodie=True, **kw)


# ------------------------------------------------------------------ fondo
def pj_room(p):
    p.vgradient(0, 0, 1280, 560, "#7a5a86", "#6a4c78", 24)
    for yy in range(30, 560, 46):                            # lunares
        for xx in range((yy // 46 % 2) * 23, 1280, 46):
            p.circle(xx, yy, 2.5, "#86669a")
    p.rect(0, 0, 1280, 26, "#d8d0dc")                        # techo
    # ventanas de noche
    for wx in (330, 900):
        p.rect(wx, 150, wx + 230, 360, "#efe6f4")
        p.vgradient(wx + 10, 160, wx + 220, 350, "#1e2440", "#2c3460", 16)
        p.circle(wx + 170, 200, 16, "#f2eccf")
        for i in range(6):
            bx = wx + 16 + i * 34
            p.rect(bx, 290 - (i * 23) % 50, bx + 26, 350, "#151a30")
            for j in range(3):
                p.rect(bx + 6, 300 - (i * 23) % 50 + j * 14, bx + 11, 305 - (i * 23) % 50 + j * 14, "#e8c870")
        p.rect(wx + 112, 160, wx + 118, 350, "#efe6f4")
        p.rect(wx - 34, 130, wx + 6, 380, "#5a4a9a", radius=6)
        p.rect(wx + 224, 130, wx + 264, 380, "#5a4a9a", radius=6)
    # cartel
    p.rect(560, 110, 760, 140, "#e8e2ec")
    p.rect(568, 140, 752, 210, "#6a4aa8")
    p.text(660, 176, "PIJAMADA", 34, fill="#f2d24a", stroke=2, stroke_fill="#3a2a5a")
    # cuadro y lámpara
    p.rect(120, 200, 190, 290, "#3a2a2a")
    p.vgradient(126, 206, 184, 284, "#e08a4a", "#5a3a5a", 8)
    p.line([(250, 300), (250, 520)], "#7a6aa0", 5)
    p.poly([(220, 300), (280, 300), (270, 260), (230, 260)], "#f4e4b4")
    # sofá
    p.rect(470, 380, 860, 470, "#3f6a86", radius=18)
    p.rect(450, 420, 880, 520, "#4a7898", radius=18)
    p.rect(800, 400, 850, 450, "#e0c15a", radius=8)
    # piso
    p.vgradient(0, 520, 1280, 720, "#8a5a3e", "#6a4430", 12)
    for i in range(0, 1280, 120):
        p.line([(i, 520), (i - 60, 720)], "#7a4e36", 2)
    p.poly([(260, 640), (640, 560), (1020, 640), (640, 720)], "#7a5aa8")
    p.poly([(420, 640), (640, 594), (860, 640), (640, 690)], "#c9a0d0")
    # cojines, osos y pizzas
    for cx, cy, c in ((90, 620, "#6a8ac9"), (1180, 610, "#6ab0a0"), (150, 660, "#7a9ad9")):
        p.ellipse(cx, cy, 70, 26, c)
        p.ellipse(cx, cy - 8, 60, 16, shade(c, 1.15))
    for bx, by, c in ((330, 540, "#8a9ad9"), (1100, 520, "#e0b4c8")):
        p.circle(bx, by, 28, c)
        p.circle(bx, by - 40, 22, c)
        for sd in (-1, 1):
            p.circle(bx + sd * 16, by - 58, 8, c)
        p.circle(bx - 7, by - 42, 3, "#2a2a2a")
        p.circle(bx + 7, by - 42, 3, "#2a2a2a")
    for px, py in ((200, 590), (1080, 670)):
        p.rect(px - 60, py - 70, px + 60, py - 10, "#b84040")
        p.ellipse(px, py, 62, 16, "#e8d8b8")
        p.ellipse(px, py - 2, 52, 11, "#e0a050")
        for i in range(4):
            p.circle(px - 30 + i * 20, py - 3, 4, "#a83a30")


def fairy(p, t):
    cols = ("#ffd27a", "#ff8fa3", "#8fd0ff", "#b9f59a", "#ffb36b")
    for side in (0, 1):
        x0, x1 = (0, 640) if side == 0 else (640, 1280)
        for i in range(17):
            x = x0 + 20 + i * 37
            yy = 60 + 26 * math.sin((x - x0) / (x1 - x0) * math.pi)
            if i:
                p.line([(x - 37, py_prev), (x, yy)], "#3a2a4a", 2)
            py_prev = yy
            k = 0.6 + 0.4 * math.sin(t * 3 + i * 1.9 + side)
            c = cols[i % 5]
            p.circle(x, yy + 7, 9 * k + 2, shade(c, 0.55 + 0.2 * k))
            p.circle(x, yy + 7, 4.5, c)


# ------------------------------------------------------------------ escenas de prueba
XS = (300, 470, 640, 810, 980)


class TallRoom(Scene):
    """Las cinco chicas de pie en la pijamada (saludan y se mueven)."""
    bg_color = "#6a4c78"

    def background(self, p):
        pj_room(p)

    def girls(self, p, t, u, look=(0, 0), react=0.0):
        poses = [("down", "down"), ("down", "down"), ("down", "mouth"), ("down", "wave"), ("hip", "hip")]
        eyes = ["happy", "happy", "happy", "happy", "wink"]
        for i, (x, g) in enumerate(zip(XS, GIRLS)):
            ph = i * 1.3
            b = abs(math.sin(t * 3 + ph)) * 6 if i == 3 else 0
            e = eyes[i]
            if react > 0:
                e = "wide" if i in (1, 4) else "open"
            draw_tall(p, x, 650, 1.0, **g, eyes=e, look=look, t=t, phase=ph,
                      arms=poses[i] if react <= 0 else (("down", "mouth") if i % 2 else ("mouth", "down")),
                      breath=math.sin(t * 2.4 + ph) * 2.2, bounce=b,
                      head_off=(math.sin(t * 1.4 + ph) * 2, 0), blink=self.blink_at(t, 2.8, ph),
                      mouth="smile" if react <= 0 else "o" if i in (1, 4) else "grin")

    def draw(self, p, t, u):
        fairy(p, t)
        self.girls(p, t, u)
        k = spring(t - 0.5, 11, 6)
        if t > 0.5:
            p.rect(90, 70, 330, 140, "#e8eef0", radius=18)
            p.rect(96, 76, 324, 134, "#d6455a", radius=14)
            p.text(210, 106, "5 CHICAS", 38 * max(0.3, min(1.05, k)), fill="#ffffff", stroke=2, stroke_fill="#8a2a3a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, ease(u)), cx=640, cy=380)

    def cues(self):
        return [("pop", 0.5), ("sparkle", 1.0)]


class TallDoor(Scene):
    """Entras tú (el único chico) y todas te miran."""
    PUNCH_MODES = ("door",)
    bg_color = "#6a4c78"

    def focus(self):
        return (900, 330)

    def punch_time(self):
        return 0.35 * self.dur

    def background(self, p):
        pj_room(p)

    def draw(self, p, t, u):
        fairy(p, t)
        tr = 0.35 * self.dur
        react = 1.0 if t > tr else 0.0
        poses = [("down", "mouth"), ("hip", "down"), ("mouth", "down"), ("down", "mouth"), ("hip", "hip")]
        for i, (x, g) in enumerate(zip((180, 330, 480, 630, 780), GIRLS)):
            ph = i * 1.3
            turn = ease(clamp((t - tr - i * 0.05) / 0.15))
            draw_tall(p, x, 650, 0.95, **g, eyes=("wide" if i in (1, 4) else "open") if react else "happy",
                      look=(lerp(0, 1, turn), 0), t=t, phase=ph, arms=poses[i] if react else ("down", "down"),
                      breath=math.sin(t * 2.4 + ph) * 2, blink=0 if react else self.blink_at(t, 2.8, ph),
                      mouth=("o" if i in (1, 4) else "grin") if react else "smile",
                      eye_scale=1 + 0.2 * spring(t - tr) if react else 1.0)
        x = lerp(1360, 1010, back_out(clamp(t / 0.6), 1.2))
        walking = t < 0.6
        you_tall(p, x, 660, 1.0, eyes="wide" if react else "open", look=(-1, 0), t=t,
                 arms=("nervous", "nervous") if react else ("down", "down"),
                 bounce=abs(math.sin(t * 10)) * 6 if walking else 0,
                 breath=math.sin(t * 3) * 2, eye_scale=1 + 0.25 * spring(t - tr) if react else 1.0,
                 mouth="o" if react else "smile", lean=math.sin(t * 25) * 2 if react else 0)
        if react:
            for i in range(2):
                ph = (t * 1.3 + i / 2) % 1
                p.ellipse(1050 + i * 24, 210 + ph * 50, 7, 11, "#8fd0f0")
            k = spring(t - tr - 0.05, 12, 6)
            p.text(1010, 140, "¡!", 52 * max(0.3, k), fill="#ffe27a", stroke=4, stroke_fill="#1a1a24")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, ease(u)), cx=660, cy=380)

    def cues(self):
        return [("step", 0.0), ("step", 0.3), ("whoosh", 0.35 * self.dur - 0.1), ("ding", 0.35 * self.dur)]


class TallClose(Scene):
    """Primer plano: tú sudando; detrás, las chicas se ríen."""
    PUNCH_MODES = ("close",)
    bg_color = "#6a4c78"

    def focus(self):
        return (640, 300)

    def background(self, p):
        pj_room(p)

    def draw(self, p, t, u):
        fairy(p, t)
        for i, (x, g) in enumerate(zip((180, 360, 920, 1100), (GIRLS[0], GIRLS[3], GIRLS[2], GIRLS[4]))):
            ph = i * 1.7
            draw_tall(p, x, 640, 0.9, **g, eyes="happy", t=t, phase=ph, mouth="grin",
                      arms=("mouth", "down") if i % 2 else ("down", "mouth"),
                      bounce=abs(math.sin(t * 7 + ph)) * 5, look=(0, 0))
        sh = math.sin(t * 40) * 3
        you_tall(p, 640 + sh, 1160, 2.1, eyes="wide", look=(math.sin(t * 2.5), 0), t=t,
                 arms=("nervous", "nervous"), mouth="o", eye_scale=1 + 0.1 * math.sin(t * 6),
                 breath=math.sin(t * 4) * 2)
        for sd in (-1, 1):
            ph = (t * 1.2 + (sd + 1) * 0.3) % 1
            p.ellipse(640 + sd * 130, 150 + ph * 70, 9, 14, "#8fd0f0")
        if u > 0.45:
            k = spring(t - 0.45 * self.dur, 12, 6)
            p.text(640, 60, "¿Sueño o trampa?", 40 * max(0.3, min(1.0, k)), fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
        for i, gx in enumerate((180, 360, 920, 1100)):
            a = (t * 0.8 + i / 4) % 1
            p.text(gx + 40, 230 - a * 70, "jiji", 24, fill=shade("#ffffff", 1.0), stroke=3, stroke_fill="#1a1a24")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.05, u), cx=640, cy=360)

    def cues(self):
        return [("whoosh", 0.0), ("pop", 0.45 * self.dur)]
