"""
Personaje: cabeza y cuerpo negros con brillo sutil, ojos blancos expresivos,
pelo rizado castaño claro y extremidades finas.

Expresiones de ojos (`eyes`):
  open, closed (durmiendo), happy (^ ^), sleepy (párpado a media asta),
  wide (sorpresa), smirk (pícaro), wink (guiño)
`look` = (dx, dy) en [-1, 1] mueve las pupilas; `blink` en [0, 1].
"""
import math

HEAD = "#111111"
HAIR = "#b07f52"
HAIR_DARK = "#7d5534"
WHITE = "#ffffff"
RIM = "#3a3d44"
BLUSH = "#5e2f3a"
SOLE = "#e9e6df"
SHOE = "#2b2b30"


def shade(c, f):
    """Oscurece (f<1) o aclara (f>1) un color hex."""
    c = c.lstrip("#")
    rgb = [int(c[i:i + 2], 16) for i in (0, 2, 4)]
    if f <= 1:
        rgb = [int(v * f) for v in rgb]
    else:
        rgb = [int(v + (255 - v) * (f - 1)) for v in rgb]
    return "#" + "".join(f"{max(0, min(255, v)):02x}" for v in rgb)


def _sheen(p, cx, cy, r):
    """Brillo sutil: elipses concéntricas cada vez más claras arriba-izquierda."""
    for i, c in enumerate(["#1b1b1b", "#232323", "#2c2c2c", "#363636"]):
        f = 1 - i * 0.2
        p.ellipse(cx - r * 0.28, cy - r * 0.35, r * 0.42 * f, r * 0.3 * f, c)


def draw_hair_curly(p, cx, cy, r, color=HAIR, dark=HAIR_DARK, back=False):
    """Pelo rizado tipo 'gorro': casquete castaño con rizos en el borde y textura."""
    edge = cy - r * (0.02 if back else 0.22)          # línea del flequillo
    # casquete
    pts = []
    for i in range(41):
        a = math.radians(180 + 180 * i / 40)
        pts.append((cx + math.cos(a) * r * 1.06, cy + math.sin(a) * r * 1.08))
    pts += [(cx + r * 1.0, edge), (cx - r * 1.0, edge)]
    p.poly(pts, dark)
    inner = [(x + (cx - x) * 0.05, y + (cy - y) * 0.05 + r * 0.02) for x, y in pts[:-2]]
    inner += [(cx + r * 0.95, edge - r * 0.04), (cx - r * 0.95, edge - r * 0.04)]
    p.poly(inner, color)
    # rizos del borde (flequillo) y de la silueta
    n = 9
    for i in range(n):
        x = cx - r * 0.92 + i * (r * 1.84) / (n - 1)
        p.circle(x, edge - r * 0.02, r * 0.14, dark)
        p.circle(x, edge - r * 0.06, r * 0.12, color)
    for i in range(13):
        a = math.radians(185 + 170 * i / 12)
        x, y = cx + math.cos(a) * r * 0.98, cy + math.sin(a) * r * 1.0
        p.circle(x, y, r * 0.15, color)
    # textura de rizos (pequeños arcos más oscuros)
    for row in range(4):
        yy = cy - r * (0.95 - row * 0.2)
        if yy > edge - r * 0.12:
            break
        half = math.sqrt(max(0.0, 1 - ((yy - cy) / (r * 1.08)) ** 2)) * r * 0.92
        k = int(half * 2 / (r * 0.22))
        for j in range(k):
            x = cx - half + (j + 0.5 + 0.5 * (row % 2)) * (half * 2 / max(k, 1))
            if abs(x - cx) < half:
                p.arc(x, yy, r * 0.09, r * 0.07, 200, 340, "#8d6440", max(1, r * 0.035))
                p.circle(x - r * 0.03, yy - r * 0.05, r * 0.025, "#d1a476")


def draw_hair_short(p, cx, cy, r, color="#1e1a17"):
    p.ellipse(cx, cy - r * 0.45, r * 1.0, r * 0.6, color)
    p.rect(cx - r * 1.0, cy - r * 0.45, cx + r * 1.0, cy - r * 0.3, color)


def draw_eyes(p, cx, cy, r, eyes="open", look=(0, 0), blink=0.0, brows=False, mouth=None, eye_scale=1.0):
    ex, ey = r * 0.36, cy + r * 0.08
    rx, ry = r * 0.2 * eye_scale, r * 0.27 * eye_scale
    lw = r * 0.07
    for side in (-1, 1):
        x = cx + side * ex
        kind = eyes
        if kind == "wink":
            kind = "happy" if side == 1 else "open"
        if blink > 0.85 and kind not in ("closed", "happy"):
            kind = "closed"
        if kind == "closed":
            p.arc(x, ey - ry * 0.2, rx, ry * 0.6, 20, 160, WHITE, lw)
        elif kind == "happy":
            p.arc(x, ey + ry * 0.35, rx, ry * 0.8, 200, 340, WHITE, lw * 1.2)
        else:
            sc = 1.2 if kind == "wide" else 1.0
            h = ry * sc * (1 - blink)
            p.ellipse(x, ey, rx * sc, max(h, r * 0.02), WHITE)
            if h > ry * 0.5:
                p.ellipse(x, ey + h * 0.55, rx * sc * 0.8, h * 0.35, "#e3e6ec")       # sombra inferior
                p.ellipse(x, ey + h * 0.2, rx * sc * 0.95, h * 0.6, WHITE)
            pr = r * (0.08 if kind == "wide" else 0.11)
            px, py = x + look[0] * rx * 0.45, ey + look[1] * h * 0.45
            p.circle(px, py, pr, "#000000")
            p.circle(px - pr * 0.38, py - pr * 0.38, pr * 0.38, WHITE)
            p.circle(px + pr * 0.4, py + pr * 0.35, pr * 0.16, WHITE)
            if kind in ("sleepy", "smirk"):
                p.rect(x - rx * 1.2, ey - ry * 1.3, x + rx * 1.2, ey - ry * 0.05, HEAD)
                p.line([(x - rx * 1.05, ey - ry * 0.05), (x + rx * 1.05, ey - ry * 0.05)], WHITE, lw * 0.6)
        if brows:
            p.arc(x, ey - ry * 1.7, rx * 0.9, ry * 0.5, 200, 340, WHITE, lw * 0.8)
    if mouth == "smile":
        p.arc(cx, cy + r * 0.38, r * 0.25, r * 0.18, 20, 160, WHITE, lw)
    elif mouth == "o":
        p.ellipse(cx, cy + r * 0.5, r * 0.08, r * 0.1, WHITE)


LONG = "#4a3226"
LONG_HI = "#6e4d38"


def draw_hair_long_back(p, cx, cy, r):
    """Melena larga por detrás de la cabeza (hasta los hombros)."""
    p.rect(cx - r * 1.12, cy - r * 0.4, cx + r * 1.12, cy + r * 1.35, LONG, radius=r * 0.45)


def draw_hair_long_front(p, cx, cy, r, back=False):
    """Casquete liso con flequillo de lado y mechones a los lados de la cara."""
    if back:
        p.circle(cx, cy, r * 1.06, LONG)
        p.arc(cx - r * 0.2, cy - r * 0.2, r * 0.6, r * 0.7, 200, 300, LONG_HI, r * 0.06)
        return
    pts = []
    for i in range(41):
        a = math.radians(180 + 180 * i / 40)
        pts.append((cx + math.cos(a) * r * 1.07, cy + math.sin(a) * r * 1.09))
    pts += [(cx + r * 1.0, cy - r * 0.1), (cx + r * 0.2, cy - r * 0.32), (cx - r * 0.55, cy - r * 0.12),
            (cx - r * 1.0, cy - r * 0.02)]
    p.poly(pts, LONG)
    for side in (-1, 1):                       # mechones laterales
        p.rect(cx + side * r * 0.98 - r * 0.16, cy - r * 0.3, cx + side * r * 0.98 + r * 0.16,
               cy + r * 0.95, LONG, radius=r * 0.15)
    p.arc(cx - r * 0.25, cy - r * 0.45, r * 0.55, r * 0.4, 200, 320, LONG_HI, r * 0.06)
    p.circle(cx + r * 0.62, cy - r * 0.62, r * 0.1, "#c98a9a")   # pinza


def draw_head(p, cx, cy, r, eyes="open", look=(0, 0), blink=0.0, hair="curly",
              brows=False, mouth=None, back=False, headband=None, eye_scale=1.0, hair_dy=0.0):
    if hair == "long":
        draw_hair_long_back(p, cx, cy, r)
    p.circle(cx, cy, r * 1.0, RIM)
    p.circle(cx - r * 0.035, cy - r * 0.035, r * 0.975, HEAD)
    if not back:
        _sheen(p, cx, cy, r)
        for side in (-1, 1):                                     # rubor sutil
            p.ellipse(cx + side * r * 0.56, cy + r * 0.36, r * 0.15, r * 0.08, BLUSH)
    if hair == "curly":
        draw_hair_curly(p, cx, cy + hair_dy, r, back=back)
    elif hair == "short":
        draw_hair_short(p, cx, cy, r)
    elif hair == "long":
        draw_hair_long_front(p, cx, cy, r, back=back)
    if headband:
        p.rect(cx - r * 0.98, cy - r * 0.5, cx + r * 0.98, cy - r * 0.32, headband, radius=r * 0.05)
    if not back:
        draw_eyes(p, cx, cy, r, eyes, look, blink, brows, mouth, eye_scale)
        if hair == "long" and eyes not in ("closed", "happy") and blink < 0.85:
            ex, ey, rx, ry = r * 0.36, cy + r * 0.08, r * 0.2, r * 0.27
            for side in (-1, 1):
                x = cx + side * ex
                p.line([(x + side * rx * 0.75, ey - ry * 0.75), (x + side * rx * 1.3, ey - ry * 1.1)],
                       WHITE, r * 0.045)


def draw_character(p, x, y, s=1.0, phase=None, run=False, shirt=None, shorts=None,
                   pants=None, sit=False, arms=None, jitter=0.0, breath=0.0, head_off=(0.0, 0.0),
                   **head_kw):
    """
    Dibuja el personaje completo con los pies en (x, y).
    phase: fase del ciclo de caminar/correr (radianes) o None si está quieto.
    sit:   sentado (caderas más bajas, rodillas dobladas).
    arms:  None (balanceo), "hold" (manos al frente), "up" (brazos arriba), "shake".
    Devuelve la posición de las manos {"L": (x, y), "R": (x, y)}.
    """
    limb = 9 * s
    hip_y, sh_y = y - 105 * s, y - 180 * s
    if sit:
        hip_y, sh_y = y - 62 * s, y - 137 * s
    swing = math.sin(phase) if phase is not None else 0.0
    amp = (0.75 if run else 0.45)
    bob = abs(math.sin(phase)) * (8 if run else 3) * s if phase is not None else 0
    hip_y -= bob
    sh_y -= bob + breath * s
    leg_c = pants or "#0d0d0d"
    leg_w = limb * (1.7 if pants else 1)
    # piernas
    for side, sw in ((-1, swing), (1, -swing)):
        hx = x + side * 11 * s
        if sit:
            kx, ky = hx + side * 16 * s, hip_y + 14 * s
            fx, fy = hx + side * 18 * s, y
        else:
            ang = sw * amp
            kx = hx + math.sin(ang) * 52 * s
            ky = hip_y + math.cos(ang) * 52 * s
            bend = (0.6 if run else 0.2) * max(0, -sw)
            fx = kx + math.sin(ang - bend) * 52 * s
            fy = min(y, ky + math.cos(ang - bend) * 52 * s)
        p.line([(hx, hip_y), (kx, ky), (fx, fy)], leg_c, leg_w)
        if pants:                                                   # costura
            p.line([(hx + side * 3 * s, hip_y + 6 * s), (kx + side * 3 * s, ky)], shade(leg_c, 0.82), 1.6 * s)
        sx_ = fx + 7 * s * (1 if not sit else side)
        p.ellipse(sx_, fy + 1.5 * s, 14.5 * s, 6.5 * s, SOLE)
        p.ellipse(sx_, fy - 1.5 * s, 13 * s, 6.5 * s, "#f2f2f2" if run else SHOE)
        p.ellipse(sx_ - 3 * s, fy - 4 * s, 5 * s, 2 * s, "#4a4a52" if not run else "#ffffff")
    # torso
    p.rect(x - 9 * s, sh_y - 24 * s, x + 9 * s, sh_y, HEAD)                       # cuello
    p.rect(x - 28 * s, sh_y - 8 * s, x + 28 * s, hip_y + 8 * s, HEAD, radius=20 * s)
    p.rect(x - 18 * s, sh_y, x - 8 * s, hip_y - 12 * s, "#262626", radius=5 * s)
    if pants:
        p.rect(x - 28 * s, hip_y - 14 * s, x + 28 * s, hip_y + 14 * s, pants, radius=8 * s)
        p.rect(x - 28 * s, hip_y - 14 * s, x + 28 * s, hip_y - 8 * s, shade(pants, 0.75), radius=3 * s)  # cinturón
    if shirt:
        p.rect(x - 30 * s, sh_y - 10 * s, x + 30 * s, hip_y - 8 * s, shirt, radius=18 * s)
        p.rect(x + 12 * s, sh_y - 4 * s, x + 30 * s, hip_y - 8 * s, shade(shirt, 0.84), radius=14 * s)   # sombra
        p.rect(x - 24 * s, sh_y - 2 * s, x - 14 * s, hip_y - 20 * s, shade(shirt, 1.12), radius=5 * s)   # brillo
        p.rect(x - 30 * s, hip_y - 14 * s, x + 30 * s, hip_y - 8 * s, shade(shirt, 0.8), radius=4 * s)   # dobladillo
        p.ellipse(x, sh_y - 9 * s, 13 * s, 7 * s, shade(shirt, 0.72))                                   # cuello de la camiseta
        p.ellipse(x, sh_y - 10 * s, 9.5 * s, 4.8 * s, HEAD)
    if shorts:
        p.rect(x - 29 * s, hip_y - 14 * s, x + 29 * s, hip_y + 18 * s, shorts, radius=8 * s)
    # brazos
    hands = {}
    for side, sw in ((-1, -swing), (1, swing)):
        sx = x + side * 34 * s
        if arms == "mouth" and side == 1:
            ex, ey = sx + 16 * s, sh_y + 36 * s
            hx_, hy_ = x + 6 * s, sh_y - 18 * s
        elif arms in ("hold", "shake"):
            jx = math.sin(jitter * 40 + side) * 5 * s if arms == "shake" else 0
            ex, ey = sx + side * 8 * s, sh_y + 48 * s
            hx_, hy_ = x + side * 16 * s + jx, sh_y + 52 * s + jx * 0.5
        elif arms == "up":
            ex, ey = sx + side * 22 * s, sh_y - 30 * s
            hx_, hy_ = sx + side * 26 * s, sh_y - 76 * s
        else:
            ang = sw * amp
            ex = sx + math.sin(ang) * 40 * s + side * 8 * s
            ey = sh_y + math.cos(ang) * 40 * s
            if run:
                hx_, hy_ = ex + math.sin(ang + 1.6) * 34 * s, ey - 12 * s
            else:
                hx_, hy_ = ex + math.sin(ang) * 38 * s, ey + 36 * s
        p.line([(sx, sh_y + 6 * s), (ex, ey), (hx_, hy_)], "#0d0d0d", limb * 0.95)
        p.circle(hx_, hy_, 8 * s, "#0d0d0d")
        p.circle(hx_ - side * 6 * s, hy_ - 4 * s, 3.6 * s, "#0d0d0d")                # pulgar
        p.circle(hx_ - 2 * s, hy_ - 3 * s, 2.2 * s, "#2c2c2c")                         # brillo
        if shirt:  # manga corta
            mx, my = sx + (ex - sx) * 0.35, sh_y + 6 * s + (ey - sh_y - 6 * s) * 0.35
            p.line([(sx - side * 4 * s, sh_y + 2 * s), (mx, my)], shirt, 20 * s)
            p.circle(mx, my, 10 * s, shade(shirt, 0.8))
            p.circle(mx - (mx - sx) * 0.12, my - (my - sh_y) * 0.12, 9.5 * s, shirt)
        hands["L" if side < 0 else "R"] = (hx_, hy_)
    # cabeza
    r = 46 * s
    draw_head(p, x + head_off[0] * s, sh_y - r * 0.85 + head_off[1] * s, r, **head_kw)
    if arms == "mouth":
        hx_, hy_ = hands["R"]
        p.line([(x + 50 * s, sh_y + 36 * s), (hx_, hy_)], "#0d0d0d", limb * 0.9)
        p.ellipse(hx_, hy_, 17 * s, 13 * s, "#3a3a3a")
        p.ellipse(hx_, hy_, 15 * s, 11 * s, "#1c1c1c")
        for k in (-1, 0, 1):
            p.line([(hx_ - 10 * s, hy_ + k * 4 * s), (hx_ + 8 * s, hy_ + k * 4 * s)], "#3a3a3a", 1.5 * s)
    return hands


def draw_lying(p, x, y, s=1.0, shirt=None, shorts=None, flip=False, **head_kw):
    """Personaje acostado de lado (cabeza en x, cuerpo hacia +x o -x)."""
    d = -1 if flip else 1
    p.rect(min(x + d * 30 * s, x + d * 120 * s), y - 24 * s, max(x + d * 30 * s, x + d * 120 * s),
           y + 22 * s, shirt or HEAD, radius=18 * s)
    if shorts:
        p.rect(min(x + d * 110 * s, x + d * 150 * s), y - 20 * s, max(x + d * 110 * s, x + d * 150 * s),
               y + 20 * s, shorts, radius=8 * s)
    for k in (-1, 1):
        p.line([(x + d * 140 * s, y + k * 8 * s), (x + d * 230 * s, y + k * 10 * s + 6 * s)],
               "#0d0d0d", 9 * s)
    draw_head(p, x, y - 6 * s, 44 * s, **head_kw)
