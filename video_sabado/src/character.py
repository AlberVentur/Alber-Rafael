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


def _sheen(p, cx, cy, r):
    """Brillo sutil: elipses concéntricas cada vez más claras arriba-izquierda."""
    for i, c in enumerate(["#1b1b1b", "#232323", "#2c2c2c", "#363636"]):
        f = 1 - i * 0.2
        p.ellipse(cx - r * 0.28, cy - r * 0.35, r * 0.42 * f, r * 0.3 * f, c)


def draw_hair_curly(p, cx, cy, r, color=HAIR, dark=HAIR_DARK, back=False):
    rows = [(0.98, 0.26, 12), (0.80, 0.22, 9)]
    span = (200, 340) if not back else (180, 360)
    for rr, cr, n in rows:
        for i in range(n):
            a = math.radians(span[0] + (span[1] - span[0]) * i / (n - 1))
            x, y = cx + math.cos(a) * r * rr, cy + math.sin(a) * r * rr
            p.circle(x, y, r * cr * 1.08, dark)
    for rr, cr, n in rows:
        for i in range(n):
            a = math.radians(span[0] + (span[1] - span[0]) * i / (n - 1))
            x, y = cx + math.cos(a) * r * rr, cy + math.sin(a) * r * rr
            p.circle(x, y, r * cr, color)
            p.circle(x - r * cr * 0.3, y - r * cr * 0.3, r * cr * 0.35, "#c99a6c")
    if back:
        p.ellipse(cx, cy - r * 0.15, r * 0.9, r * 0.75, color)


def draw_hair_short(p, cx, cy, r, color="#1e1a17"):
    p.ellipse(cx, cy - r * 0.45, r * 1.0, r * 0.6, color)
    p.rect(cx - r * 1.0, cy - r * 0.45, cx + r * 1.0, cy - r * 0.3, color)


def draw_eyes(p, cx, cy, r, eyes="open", look=(0, 0), blink=0.0, brows=False, mouth=None):
    ex, ey = r * 0.36, cy + r * 0.08
    rx, ry = r * 0.2, r * 0.27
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
            pr = r * (0.08 if kind == "wide" else 0.11)
            px, py = x + look[0] * rx * 0.45, ey + look[1] * h * 0.45
            p.circle(px, py, pr, "#000000")
            p.circle(px - pr * 0.35, py - pr * 0.35, pr * 0.35, WHITE)
            if kind in ("sleepy", "smirk"):
                p.rect(x - rx * 1.2, ey - ry * 1.3, x + rx * 1.2, ey - ry * 0.05, HEAD)
                p.line([(x - rx * 1.05, ey - ry * 0.05), (x + rx * 1.05, ey - ry * 0.05)], WHITE, lw * 0.6)
        if brows:
            p.arc(x, ey - ry * 1.7, rx * 0.9, ry * 0.5, 200, 340, WHITE, lw * 0.8)
    if mouth == "smile":
        p.arc(cx, cy + r * 0.38, r * 0.25, r * 0.18, 20, 160, WHITE, lw)
    elif mouth == "o":
        p.ellipse(cx, cy + r * 0.5, r * 0.08, r * 0.1, WHITE)


def draw_head(p, cx, cy, r, eyes="open", look=(0, 0), blink=0.0, hair="curly",
              brows=False, mouth=None, back=False, headband=None):
    p.circle(cx, cy, r, HEAD)
    if not back:
        _sheen(p, cx, cy, r)
    if hair == "curly":
        draw_hair_curly(p, cx, cy, r, back=back)
    elif hair == "short":
        draw_hair_short(p, cx, cy, r)
    if headband:
        p.rect(cx - r * 0.98, cy - r * 0.5, cx + r * 0.98, cy - r * 0.32, headband, radius=r * 0.05)
    if not back:
        draw_eyes(p, cx, cy, r, eyes, look, blink, brows, mouth)


def draw_character(p, x, y, s=1.0, phase=None, run=False, shirt=None, shorts=None,
                   **head_kw):
    """
    Dibuja el personaje completo con los pies en (x, y).
    phase: fase del ciclo de caminar/correr (radianes) o None si está quieto.
    """
    limb = 9 * s
    hip_y, sh_y = y - 105 * s, y - 180 * s
    swing = math.sin(phase) if phase is not None else 0.0
    amp = (0.75 if run else 0.45)
    bob = abs(math.sin(phase)) * (8 if run else 3) * s if phase is not None else 0
    hip_y -= bob
    sh_y -= bob
    # piernas
    for side, sw in ((-1, swing), (1, -swing)):
        hx = x + side * 11 * s
        ang = sw * amp
        kx = hx + math.sin(ang) * 52 * s
        ky = hip_y + math.cos(ang) * 52 * s
        bend = (0.6 if run else 0.2) * max(0, -sw)
        fx = kx + math.sin(ang - bend) * 52 * s
        fy = min(y, ky + math.cos(ang - bend) * 52 * s)
        p.line([(hx, hip_y), (kx, ky), (fx, fy)], "#0d0d0d", limb)
        p.ellipse(fx + 7 * s, fy, 13 * s, 6 * s, "#f2f2f2" if run else "#0d0d0d")
    # torso
    p.rect(x - 28 * s, sh_y - 8 * s, x + 28 * s, hip_y + 8 * s, HEAD, radius=20 * s)
    p.rect(x - 18 * s, sh_y, x - 8 * s, hip_y - 12 * s, "#262626", radius=5 * s)
    if shirt:
        p.rect(x - 30 * s, sh_y - 10 * s, x + 30 * s, hip_y - 8 * s, shirt, radius=18 * s)
    if shorts:
        p.rect(x - 29 * s, hip_y - 14 * s, x + 29 * s, hip_y + 18 * s, shorts, radius=8 * s)
    # brazos
    for side, sw in ((-1, -swing), (1, swing)):
        sx = x + side * 26 * s
        ang = sw * amp
        ex = sx + math.sin(ang) * 40 * s + side * 6 * s
        ey = sh_y + math.cos(ang) * 40 * s
        if run:
            hx_, hy_ = ex + math.sin(ang + 1.6) * 34 * s, ey - 12 * s
        else:
            hx_, hy_ = ex + math.sin(ang) * 38 * s, ey + 36 * s
        p.line([(sx, sh_y + 6 * s), (ex, ey), (hx_, hy_)], "#0d0d0d", limb * 0.9)
        p.circle(hx_, hy_, 7 * s, "#0d0d0d")
    # cabeza
    r = 46 * s
    draw_head(p, x, sh_y - r * 0.85, r, **head_kw)
