"""
Escenas de «¿Y si tu crush te invitara a su casa a las 3 de la madrugada?».

Chat nocturno, salir a escondidas, la calle de noche, la casa de ella, el
patio con telescopio, la abuela y la lluvia de estrellas.
"""
import math

from src.character import draw_character, draw_head, draw_lying
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import BGS, CRUSH_PANTS, CRUSH_TOP, PINK, crush, dog, heart, think
from src.scenes.day import ORANGE, NAVY, bubble, steam, tono, you

PJ, PJ_PANTS = "#7f93b8", "#6b7ea3"          # pijama de ella
HOODIE = "#4f6382"
SKY0, SKY1 = "#10172b", "#2a3456"


def her_pj(p, x, y, s=1.0, **kw):
    kw.setdefault("hair", "long")
    return draw_character(p, x, y, s, shirt=PJ, pants=PJ_PANTS, **kw)


def stars_bg(p, y1=720, n=90, seed=3):
    for i in range(n):
        x = (i * 137.5 + seed * 51) % 1280
        y = (i * 71.3 + seed * 29) % y1
        r = 1.2 + (i % 3) * 0.7
        p.circle(x, y, r, "#e8e8dc" if i % 4 else "#c9d6f2")


def twinkle(p, t, y1=720, n=14):
    for i in range(n):
        x = (i * 211 + 37) % 1280
        y = (i * 97 + 13) % y1
        k = 0.5 + 0.5 * math.sin(t * 3 + i * 1.7)
        r = 4 * k
        if r > 0.6:
            p.poly([(x, y - r * 2), (x + r * 0.5, y), (x, y + r * 2), (x - r * 0.5, y)], "#f2f0e0")
            p.poly([(x - r * 2, y), (x, y - r * 0.5), (x + r * 2, y), (x, y + r * 0.5)], "#f2f0e0")


def meteors(p, t, n=3, y_max=400, speed=1.0):
    for i in range(n):
        period = 1.6 + (i % 3) * 0.5
        ph = ((t * speed + i * 0.73) % period) / period
        if ph > 0.45:
            continue
        k = ph / 0.45
        x0 = 200 + (i * 331) % 1000
        y0 = 30 + (i * 53) % (y_max // 2)
        hx, hy = x0 - 260 * k, y0 + 140 * k
        cols = ["#ffffff", "#f2ecd0", "#e0d6a8", "#c9bf8a", "#a89f78", "#7d7a6a", "#5a5a5e", "#3a3f52"]
        for j in range(8):
            f0, f1 = j * 0.045, (j + 1) * 0.045
            p.line([(hx + 260 * f0, hy - 140 * f0), (hx + 260 * f1, hy - 140 * f1)], cols[j], max(1, 5 - j * 0.6))


def moon(p, x, y, r):
    p.circle(x, y, r * 1.5, "#252e4a")
    p.circle(x, y, r * 1.2, "#2f3a5a")
    p.circle(x, y, r, "#efe9d2")
    p.circle(x - r * 0.3, y - r * 0.2, r * 0.18, "#ddd5b8")
    p.circle(x + r * 0.35, y + r * 0.3, r * 0.12, "#ddd5b8")


def lamp(p, x, y_ground, on=True):
    p.line([(x, y_ground), (x, y_ground - 300)], "#2b2f38", 8, rounded=False)
    p.line([(x, y_ground - 300), (x + 40, y_ground - 300)], "#2b2f38", 8)
    if on:
        for k, c in enumerate(("#3a3d4a", "#4a4a50", "#5e5a50", "#7a7258")):
            p.circle(x + 40, y_ground - 290, 90 - k * 20, c)
        p.ellipse(x + 40, y_ground - 4, 110, 18, "#4a4a4c")
    p.rect(x + 28, y_ground - 300, x + 52, y_ground - 284, "#f2e3a0" if on else "#8a8a86", radius=4)


def night_street(p, dawn=False):
    if dawn:
        p.vgradient(0, 0, 1280, 470, "#5a6a96", "#e6b8a4", 24)
    else:
        p.vgradient(0, 0, 1280, 470, SKY0, SKY1, 24)
        stars_bg(p, 300, 50)
        moon(p, 1080, 110, 40)
    x = -20
    for i in range(12):
        w = 160 + (i * 37) % 70
        top = 90 + (i * 53) % 110
        p.rect(x, top, x + w, 470, "#2b3046" if not dawn else "#5d5a72")
        for wy in range(top + 30, 430, 64):
            for wx in range(int(x) + 20, int(x + w) - 36, 52):
                lit = (wx * 7 + wy * 3 + i) % 9 == 0
                p.rect(wx, wy, wx + 28, wy + 38, "#e8c977" if lit else ("#383e58" if not dawn else "#7a7890"))
        x += w
    p.rect(0, 470, 1280, 590, "#4a4c52" if not dawn else "#8e8a90")
    for xx in range(0, 1280, 80):
        p.line([(xx, 470), (xx - 30, 590)], "#3f4147" if not dawn else "#7f7b82", 2, rounded=False)
    p.rect(0, 590, 1280, 720, "#25272e" if not dawn else "#5a5860")
    for xx in range(40, 1280, 160):
        p.rect(xx, 650, xx + 80, 658, "#8a8a7a")
    for lx in (160, 620, 1080):
        lamp(p, lx, 470, on=not dawn)


def backyard(p, dawn=False):
    if dawn:
        p.vgradient(0, 0, 1280, 470, "#6a7aa8", "#f0c4a8", 24)
    else:
        p.vgradient(0, 0, 1280, 470, SKY0, SKY1, 24)
        stars_bg(p, 440, 110)
        moon(p, 1120, 90, 34)
    p.rect(0, 360, 1280, 470, "#3a2f2a" if not dawn else "#6e5a50")         # barda de madera
    for x in range(0, 1280, 56):
        p.rect(x, 350, x + 48, 470, "#4a3b33" if not dawn else "#866e60", radius=4)
    p.rect(0, 470, 1280, 720, "#2f4a3a" if not dawn else "#5f7f5e")         # pasto
    for i in range(70):
        gx, gy = (i * 97) % 1280, 490 + (i * 53) % 220
        p.line([(gx, gy), (gx + 4, gy - 12)], "#3b5a47" if not dawn else "#6f9070", 3)
    # pared trasera de la casa con puerta de cocina (izquierda)
    p.rect(0, 120, 230, 520, "#5a4f5e" if not dawn else "#8e7f88")
    p.rect(60, 300, 170, 520, "#f0c878" if not dawn else "#d8b890")
    p.rect(60, 300, 170, 312, "#3a333e")
    # cobijas sobre el pasto
    p.poly([(380, 560), (930, 545), (980, 660), (330, 680)], "#7d5a72")
    p.poly([(400, 575), (910, 562), (950, 650), (360, 665)], "#946c88")
    for i in range(6):
        p.line([(420 + i * 90, 570), (400 + i * 95, 665)], "#7d5a72", 3, rounded=False)
    # telescopio
    tx, ty = 250, 610
    for dx in (-40, 0, 40):
        p.line([(tx, ty - 110), (tx + dx, ty)], "#6b6b72", 6)
    p.poly([(tx - 20, ty - 120), (tx + 90, ty - 190), (tx + 100, ty - 172), (tx - 10, ty - 102)], "#8a8f9a")
    p.circle(tx + 95, ty - 181, 12, "#5a5f6a")
    # silla de la abuela
    p.rect(1060, 470, 1200, 500, "#7d6247", radius=6)
    p.rect(1050, 560, 1210, 580, "#8a6a4a", radius=4)
    for x in (1065, 1195):
        p.line([(x, 580), (x, 660)], "#6b5a48", 8)


def abuela(p, x, y, s=1.0, sit=False, glasses=True, **kw):
    kw.setdefault("eyes", "open")
    h = draw_character(p, x, y, s, shirt="#8a7a9a", pants="#5a5f66", sit=sit, hair="none", **kw)
    r = 46 * s
    cy = (y - (137 if sit else 180) * s) - r * 0.85
    p.ellipse(x, cy - r * 0.5, r * 1.04, r * 0.62, "#cfcfcf")
    p.rect(x - r * 1.0, cy - r * 0.5, x + r * 1.0, cy - r * 0.32, "#cfcfcf")
    p.circle(x, cy - r * 1.05, r * 0.36, "#bdbdbd")
    if glasses and kw.get("eyes") not in ("closed", "happy"):
        for side in (-1, 1):
            p.ellipse(x + side * r * 0.36, cy + r * 0.08, r * 0.3, r * 0.34, None, outline="#c9a64a",
                      width=max(1, r * 0.06))
        p.line([(x - r * 0.08, cy + r * 0.02), (x + r * 0.08, cy + r * 0.02)], "#c9a64a", r * 0.05)
    return h


def mug(p, x, y, t, color="#b05a4f"):
    p.rect(x - 14, y - 22, x + 14, y + 6, color, radius=5)
    p.arc(x + 16, y - 8, 8, 9, 270, 90, color, 4)
    for i in range(3):
        ph = (t * 0.7 + i / 3) % 1
        p.circle(x + math.sin(ph * 6 + i) * 6, y - 28 - ph * 40, 3 + ph * 4, "#d8d4cc")


def _register_bgs():
    BGS.setdefault("street_night", night_street)
    BGS.setdefault("backyard", backyard)


_register_bgs()


# ------------------------------------------------------------------ teléfono
class NightChat(Scene):
    """
    Móvil de madrugada. opts:
      msgs  -> [(who, text)] con who = her | me; el último aparece animado
      time  -> hora en la barra superior
      mode  -> lock (notificación en pantalla bloqueada), typing (borras y escribes),
               photo (te manda una foto), None (chat)
    """
    bg_color = "#0e1220"

    def draw(self, p, t, u):
        sh = math.sin(t * 60) * 5 if self.mode == "lock" and u < 0.15 else 0
        x0, y0, x1, y1 = 470 + sh, 40, 810 + sh, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.vgradient(x0 + 14, y0 + 14, x1 - 14, y1, "#252d42", "#1a2032", 20)
        time = self.opts.get("time", "3:01")
        if self.mode == "lock":
            p.text((x0 + x1) / 2, y0 + 150, time, 84, fill="#e8e8e4")
            p.text((x0 + x1) / 2, y0 + 215, self.opts.get("day", "domingo"), 22, fill="#9aa3b2")
            k = ease(seg(u, 0.12, 0.24))
            if k:
                p.rect(x0 + 30, y0 + 290 - 20 * (1 - k), x1 - 30, y0 + 380 - 20 * (1 - k), "#e8e8e4", radius=18)
                if k > 0.9:
                    draw_head(p, x0 + 70, y0 + 335, 20, hair="long", eyes="happy")
                    p.text(x0 + 102, y0 + 318, "Ella ❤", 18, fill="#2a2a2a", anchor="lm")
                    p.text(x0 + 102, y0 + 350, self.opts.get("preview", "¿Estás despierto?"), 18, fill="#4a4a4a", anchor="lm")
            p.circle(x1 - 10, 600, 26, "#0d0d0d")
            return
        p.rect(x0 + 14, y0 + 14, x1 - 14, y0 + 90, "#4a4f6a", radius=30)
        draw_head(p, x0 + 70, y0 + 55, 20, hair="long", eyes="happy")
        p.text(x0 + 105, y0 + 58, "Ella ❤", 24, fill="#ffffff", anchor="lm")
        p.text(x1 - 40, y0 + 58, time, 16, fill="#c9cfdd", anchor="rm")
        msgs = list(self.opts.get("msgs", []))
        y = y0 + 120
        for i, (who, text) in enumerate(msgs):
            last = i == len(msgs) - 1 and self.mode != "typing"
            k = ease(seg(u, 0.12, 0.22)) if last else 1.0
            if k <= 0.01:
                continue
            lines = _wrap(text, 20)
            h = 26 + 28 * len(lines)
            w = 40 + max(len(ln) for ln in lines) * 11
            if who == "her":
                bx0, bx1, col, tc = x0 + 30, x0 + 30 + w * k, "#e8e8e4", "#2a2a2a"
            else:
                bx0, bx1, col, tc = x1 - 30 - w * k, x1 - 30, "#5f8fb8", "#ffffff"
            p.rect(bx0, y, bx1, y + h, col, radius=18)
            if k > 0.9:
                for j, ln in enumerate(lines):
                    p.text(bx0 + 18, y + 26 + j * 28, ln, 18, fill=tc, anchor="lm")
            y += h + 16
        if self.mode == "typing":
            drafts = list(self.opts.get("drafts", ["Sí", "Un poco", "Sí, ¿qué pasó?"]))
            ph = u * 3
            idx = min(2, int(ph))
            frac = ph - idx
            word = drafts[idx]
            n = len(word) if idx == 2 else int(len(word) * min(1, frac * 2.2) * (1 if frac < 0.6 else max(0, (1 - frac) / 0.4)))
            p.rect(x0 + 30, y1 - 150, x1 - 30, y1 - 96, "#e8e8e4", radius=24)
            p.text(x0 + 50, y1 - 123, word[:n] + ("|" if (t * 2) % 1 < 0.5 else ""), 20, fill="#2a2a2a", anchor="lm")
        if self.mode == "photo":
            k = ease(seg(u, 0.1, 0.22))
            if k:
                bx0, bx1 = x0 + 30, x0 + 30 + 250 * k
                p.rect(bx0, y, bx1, y + 200, "#2a3456", radius=16)
                if k > 0.9:
                    p.poly([(bx0 + 10, y + 150), (bx1 - 10, y + 140), (bx1 - 10, y + 190), (bx0 + 10, y + 190)], "#946c88")
                    draw_head(p, bx0 + 120, y + 120, 40, eyes="closed", mouth="o")
                    for i in range(3):
                        p.text(bx0 + 170 + i * 14, y + 70 - i * 16, "z", 14 + i * 4, fill="#e8e8e4")
                    stars_bg(p, 0, 0)
        p.circle(x1 - 10, 600, 26, "#0d0d0d")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=380)

    def cues(self):
        if self.mode == "lock":
            return [("buzz", 0.0), ("buzz", 0.12 * self.dur)]
        if self.mode == "typing":
            return [("tick", k * 0.18) for k in range(int(self.dur / 0.18))]
        return [("pop", 0.12 * self.dur)]


def _wrap(text, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > width and cur:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur)
    return lines


# ------------------------------------------------------------------ preparativos
class Outfit(Scene):
    """Te pruebas cinco camisas (mode=final: la sudadera de siempre)."""
    COLORS = ["#b05a4f", "#e0c15a", "#5f8a6a", "#c9784a", "#8a6aa8", "#d9d2c4"]

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        if self.mode == "final":
            h = draw_character(p, 640, 640, 1.3, shirt=self.opts.get("shirt", HOODIE),
                               pants=self.opts.get("pants", "#8fb3d9"), hair="curly",
                               eyes="happy" if u > 0.3 else "open", mouth="smile" if u > 0.3 else None,
                               arms="up" if 0.3 < u < 0.6 else None)
            sy = 640 - 180 * 1.3
            if "shirt" not in self.opts:
                p.line([(628, sy + 8), (626, sy + 50)], "#e8e8e4", 3)
                p.line([(652, sy + 8), (654, sy + 50)], "#e8e8e4", 3)
            if u > 0.3:
                k = ease(seg(u, 0.3, 0.4))
                for dx, dy in ((520, 200), (760, 190)):
                    r = 9 * k
                    p.poly([(dx, dy - r * 2), (dx + r * 0.5, dy), (dx, dy + r * 2), (dx - r * 0.5, dy)], "#e0c15a")
            return
        i = int(t / 0.42)
        col = self.COLORS[i % len(self.COLORS)]
        for j in range(min(i, 8)):                                         # ropa en la cama
            p.rect(520 + (j * 47) % 220, 470 - j * 6, 600 + (j * 47) % 220, 495 - j * 6,
                   self.COLORS[j % len(self.COLORS)], radius=6)
        jump = abs(math.sin(t / 0.42 * math.pi)) * 10
        draw_character(p, 640, 640 - jump, 1.3, shirt=col, pants="#8fb3d9", hair="curly",
                       arms="up" if (t / 0.42) % 1 < 0.35 else None,
                       eyes="open" if i % 2 else "smirk", look=(0.4 * (-1) ** i, 0))
        p.text(860, 230, f"{min(5, i + 1)}/5", 34, fill="#2f3b52")

    def camera(self, t, u):
        return dict(zoom=1.15, cx=640, cy=380)

    def cues(self):
        if self.mode == "final":
            return [("sparkle", 0.3 * self.dur)]
        return [("whoosh", k * 0.42) for k in range(int(self.dur / 0.42))]


class Sneak(Scene):
    """Salir sin despertar a Toño. mode: tiptoe, creak, mumble, door, dawn."""

    def background(self, p):
        props.living_room(p)
        p.rect(20, 180, 170, 560, "#b8a48a")                                  # puerta de entrada
        p.circle(150, 380, 8, "#c9a64a")

    def draw(self, p, t, u):
        m = self.mode
        if m != "dawn":
            draw_lying(p, 470, 425, 0.9, shirt=ORANGE, shorts=NAVY, eyes="closed", hair="short",
                       mouth="o" if m == "mumble" and (t * 3) % 1 < 0.5 else None)
            if m != "mumble":
                for i in range(3):
                    ph = (t * 0.5 + i / 3) % 1
                    p.text(470 + ph * 40, 360 - ph * 70, "z", 16 + ph * 18, fill="#e8e8e4")
        if m == "tiptoe":
            x = lerp(1150, 860, u)
            draw_character(p, x, 600, 1.0, phase=t * 2.5, shirt=HOODIE, pants="#8fb3d9", hair="curly",
                           arms="hold", eyes="wide", look=(-1, 0.3))
        elif m == "creak":
            draw_character(p, 820, 600, 1.0, shirt=HOODIE, pants="#8fb3d9", hair="curly", arms="hold",
                           eyes="wide", brows=True, mouth="o", look=(-1, 0.3))
            if u > 0.15:
                k = ease(seg(u, 0.15, 0.25))
                p.text(820 + math.sin(t * 50) * 4, 560, "CRUUUJ", 30 + 20 * k, fill="#e0c15a",
                       stroke=4, stroke_fill="#2a2a2a")
        elif m == "mumble":
            draw_character(p, 800, 600, 1.0, shirt=HOODIE, pants="#8fb3d9", hair="curly", arms="hold",
                           eyes="wide", look=(-1, 0.3))
            if u > 0.15:
                bubble(p, 470, 270, "No, mamá… el cereal es mío", 18, tail=(0, 40))
        elif m == "door":
            op = ease(seg(u, 0.2, 0.45))
            p.rect(20, 180, 170, 560, "#1a2236")
            p.poly([(20, 180), (20 + 150 * (1 - op * 0.8), 190), (20 + 150 * (1 - op * 0.8), 550), (20, 560)], "#b8a48a")
            x = lerp(420, 90, ease(seg(u, 0.35, 0.9)))
            draw_character(p, x, 600, 1.0, phase=t * 2.5 if u > 0.35 else None, shirt=HOODIE,
                           pants="#8fb3d9", hair="curly", eyes="smirk", look=(-1, 0))
        elif m == "dawn":
            x = lerp(80, 600, ease(seg(u, 0.0, 0.7)))
            draw_character(p, x, 600, 1.0, phase=t * 2.5 if u < 0.7 else None, shirt=HOODIE,
                           pants="#8fb3d9", hair="curly", eyes="happy", mouth="smile")

    def camera(self, t, u):
        sh = (math.sin(t * 50) * 4, 0) if self.mode == "creak" and 0.15 < u < 0.4 else (0, 0)
        if self.mode in ("door", "dawn"):
            return dict(zoom=1.25, cx=420, cy=370)
        return dict(zoom=lerp(1.3, 1.36, u), cx=680, cy=380, shake=sh)

    def cues(self):
        m = self.mode
        if m == "creak":
            return [("lock", 0.15 * self.dur)]
        if m == "mumble":
            return [("pop", 0.15 * self.dur)]
        if m == "door":
            return [("lock", 0.2 * self.dur)] + [("step", 0.35 * self.dur + k * 0.4) for k in range(3)]
        return [("step", k * 0.55) for k in range(int(self.dur / 0.55))]


# ------------------------------------------------------------------ la calle
class NightStreet(Scene):
    """Calle de noche. mode: walk, shadow, dog, dawn, dogfriendly."""

    def background(self, p):
        night_street(p, dawn=self.mode in ("dawn", "dogfriendly"))

    def draw(self, p, t, u):
        m = self.mode
        if m in ("dog", "dogfriendly"):
            for x in range(700, 1000, 22):                                    # reja
                p.line([(x, 470), (x, 560)], "#1c1e24" if m == "dog" else "#4a4a50", 5)
            p.line([(700, 480), (1000, 480)], "#1c1e24" if m == "dog" else "#4a4a50", 5)
            jump = abs(math.sin(t * 9)) * 14 if m == "dog" else 0
            dog(p, 840, 560 - jump, 1.3, t)
            if m == "dog":
                if (t * 3) % 1 < 0.6:
                    p.text(940, 400, "¡GUAU!", 34, fill="#e0c15a", stroke=4, stroke_fill="#1a1a1a")
                x = lerp(500, 1400, ease(seg(u, 0.15, 1.0)))
                draw_character(p, x, 640, 0.95, phase=t * 2 * math.pi * 2.2 if u > 0.15 else None, run=u > 0.15,
                               shirt=HOODIE, pants="#8fb3d9", hair="curly", eyes="wide", brows=True,
                               mouth="o", look=(-1, 0))
            else:
                heart(p, 900, 430, 18 + 4 * math.sin(t * 6))
                x = lerp(300, 1300, u)
                draw_character(p, x, 640, 0.95, phase=t * 2 * math.pi * 1.1, shirt=HOODIE, pants="#8fb3d9",
                               hair="curly", eyes="happy", mouth="smile", look=(1, 0))
            return
        x = lerp(-60, 1250, u)
        happy = m == "dawn"
        draw_character(p, x, 640, 0.95, phase=t * 2 * math.pi * (1.5 if not happy else 1.1),
                       shirt=HOODIE, pants="#8fb3d9", hair="curly",
                       eyes="happy" if happy else ("wide" if m == "shadow" else "open"),
                       mouth="smile" if happy else None,
                       look=(1, 0) if m != "shadow" else (1, 0.3), brows=m == "shadow")
        if m == "shadow":
            bx = 980
            p.ellipse(bx, 545, 60, 45, "#16181e")
            p.poly([(bx - 20, 505), (bx, 470), (bx + 18, 505)], "#16181e")
            blink = (t * 1.3) % 1 < 0.9
            if blink and u < 0.65:
                for dx in (-16, 16):
                    p.circle(bx + dx, 535, 6, "#f2e3a0")
            if u > 0.7:
                p.text(bx, 470, "basura", 18, fill="#9aa3b2")
        if happy:
            for i in range(3):
                ph = (t * 0.5 + i / 3) % 1
                heart(p, x - 20 + i * 20, 400 - ph * 100, 9 * (1 - ph) + 2)
            for i in range(3):
                bx_ = (t * 60 + i * 400) % 1400 - 60
                p.arc(bx_, 120 + i * 30, 12, 8, 200, 340, "#4a4058", 3)
                p.arc(bx_ + 22, 120 + i * 30, 12, 8, 200, 340, "#4a4058", 3)

    def camera(self, t, u):
        return dict(zoom=1.05, cx=lerp(560, 720, u))

    def cues(self):
        m = self.mode
        if m == "dog":
            return [("pop", k / 3) for k in range(int(self.dur * 3 * 0.6))] + \
                [("run_step", 0.15 * self.dur + k * 0.25) for k in range(int(0.85 * self.dur / 0.25))]
        c = [("step", k * 0.4) for k in range(int(self.dur / 0.4))]
        if m in ("walk", "shadow"):
            c.append(("crickets", 0.0))
        if m in ("dawn", "dogfriendly"):
            c.append(("birds", 0.2))
        return c


# ------------------------------------------------------------------ la casa de ella
class HouseFront(Scene):
    """Fachadas de noche. mode: wrong, wrong2, arrive, window, door, goodbye."""

    def background(self, p):
        dawn = self.mode == "goodbye"
        if dawn:
            p.vgradient(0, 0, 1280, 560, "#6a7aa8", "#f0c4a8", 24)
        else:
            p.vgradient(0, 0, 1280, 560, SKY0, SKY1, 24)
            stars_bg(p, 200, 40)
            moon(p, 160, 90, 30)
        # casa equivocada (izquierda)
        p.poly([(40, 230), (300, 90), (560, 230)], "#3a3446" if not dawn else "#7a6a80")
        p.rect(70, 230, 530, 560, "#4f4a5e" if not dawn else "#8e8296")
        p.rect(250, 330, 380, 430, "#2a2e40", outline="#d8d2c8", width=6)
        p.rect(120, 400, 200, 560, "#3a3040")
        # casa de ella (derecha)
        p.poly([(640, 200), (920, 60), (1200, 200)], "#4a3a48" if not dawn else "#8a6e80")
        p.rect(670, 200, 1170, 560, "#6a5a6a" if not dawn else "#a0889a")
        p.rect(850, 120, 990, 200, "#6a5a6a" if not dawn else "#a0889a")
        p.rect(870, 130, 970, 190, "#f0c878")                               # ventana de arriba encendida
        p.rect(918, 130, 922, 190, "#d8d2c8")
        p.rect(720, 260, 820, 340, "#2a2e40", outline="#d8d2c8", width=5)
        p.rect(1020, 260, 1120, 340, "#2a2e40", outline="#d8d2c8", width=5)
        p.rect(870, 380, 970, 560, "#5a3f36")                                # puerta
        p.circle(955, 470, 6, "#c9a64a")
        p.rect(0, 560, 1280, 720, "#3a3c42" if not dawn else "#8e8a90")
        p.rect(0, 560, 1280, 574, "#4a4c52" if not dawn else "#9e9aa0")
        lamp(p, 600, 560, on=not dawn)

    def draw(self, p, t, u):
        m = self.mode
        if m == "wrong":
            knock = (t * 4) % 1 < 0.5 and u < 0.45
            draw_character(p, 320, 660, 1.0, shirt=HOODIE, pants="#8fb3d9", hair="curly",
                           arms="up" if knock else None, eyes="happy" if u < 0.45 else "wide",
                           brows=u > 0.45, mouth="o" if u > 0.45 else None, look=(0, -1))
            if u > 0.4:
                k = ease(seg(u, 0.4, 0.5))
                p.rect(250, 330, 380, 430, "#f0c878")
                draw_head(p, 315, 430 - 60 * k, 40, hair="short", eyes="wide", brows=True)
                p.rect(285, 400 - 60 * k + 40, 345, 430, "#d8d2c8") if False else None
                p.rect(250, 330, 380, 430, None, outline="#d8d2c8", width=6)
                if u > 0.5:
                    bubble(p, 470, 270, "¿Eh?", 26, tail=(-60, 40))
        elif m == "wrong2":
            p.rect(250, 330, 380, 430, "#f0c878")
            draw_head(p, 315, 380, 40, hair="short", eyes="smirk", brows=True, look=(0.5, 0.4))
            p.rect(290, 395, 340, 404, "#cfcfcf", radius=4)                  # bigote
            p.rect(250, 330, 380, 430, None, outline="#d8d2c8", width=6)
        elif m == "arrive":
            x = lerp(520, 760, ease(seg(u, 0.0, 0.6)))
            draw_character(p, x, 660, 1.0, phase=t * 2 * math.pi if u < 0.6 else None, shirt=HOODIE,
                           pants="#8fb3d9", hair="curly", eyes="open", look=(1, -1))
            glow = 0.5 + 0.5 * math.sin(t * 2)
            p.circle(920, 160, 6 + 4 * glow, "#fff1c0")
        elif m == "window":
            draw_head(p, 920, 175, 30, hair="long", eyes="happy", mouth="smile")
            wave = math.sin(t * 8) * 10
            p.line([(948, 185), (965 + wave, 150)], "#0d0d0d", 6)
            beam_x = 760 + math.sin(t * 2) * 60
            p.poly([(965, 160), (beam_x - 40, 660), (beam_x + 40, 660)], "#c9b98a")
            draw_character(p, 760, 660, 1.0, shirt=HOODIE, pants="#8fb3d9", hair="curly",
                           arms="up" if (t * 1.5) % 1 < 0.5 else None, eyes="happy", mouth="smile", look=(1, -1))
        elif m in ("door", "goodbye"):
            op = ease(seg(u, 0.05, 0.25)) if m == "door" else 1.0
            p.rect(870, 380, 970, 560, "#f0c878")
            her_pj(p, 920, 560, 0.85, eyes="happy", mouth="smile",
                   arms="up" if m == "goodbye" and (t * 1.5) % 1 < 0.5 else None)
            p.poly([(870, 380), (870 + 100 * (1 - op * 0.85), 388), (870 + 100 * (1 - op * 0.85), 552), (870, 560)], "#5a3f36")
            if m == "door":
                draw_character(p, 720, 660, 1.0, shirt=HOODIE, pants="#8fb3d9", hair="curly",
                               eyes="wide" if u < 0.5 else "happy", mouth="smile" if u > 0.5 else None, look=(1, -0.3))
                if u > 0.5:
                    heart(p, 720, 380, 14 + 4 * math.sin(t * 8))
            else:
                x = lerp(720, 300, ease(seg(u, 0.2, 1.0)))
                draw_character(p, x, 660, 1.0, phase=t * 2 * math.pi if u > 0.2 else None, shirt=HOODIE,
                               pants="#8fb3d9", hair="curly", eyes="happy", mouth="smile", look=(1, 0))

    def camera(self, t, u):
        m = self.mode
        if m == "wrong2":
            return dict(zoom=lerp(2.6, 2.8, u), cx=315, cy=380)
        if m == "wrong":
            return dict(zoom=1.4, cx=380, cy=420)
        if m == "window":
            return dict(zoom=1.2, cx=860, cy=380)
        return dict(zoom=lerp(1.15, 1.22, u), cx=lerp(700, 820, u), cy=390)

    def cues(self):
        m = self.mode
        if m == "wrong":
            return [("tick", k * 0.25) for k in range(int(0.45 * self.dur / 0.25))] + [("pop", 0.5 * self.dur)]
        if m == "door":
            return [("lock", 0.05 * self.dur), ("sparkle", 0.5 * self.dur)]
        if m == "arrive":
            return [("step", k * 0.4) for k in range(int(0.6 * self.dur / 0.4))]
        if m == "goodbye":
            return [("birds", 0.1)]
        return [("crickets", 0.0)]


# ------------------------------------------------------------------ el patio
class Backyard(Scene):
    """
    Patio de noche con cobijas, telescopio y la abuela. mode: reveal, abuela, lying,
    talk, laugh, amazed, wish, closed, peek, hand, dawn.
    """

    def background(self, p):
        backyard(p, dawn=self.mode == "dawn")

    def draw(self, p, t, u):
        m = self.mode
        if m not in ("reveal", "dawn"):
            twinkle(p, t, 430)
        if m in ("amazed", "wish", "closed", "peek", "hand"):
            meteors(p, t, 4 if m == "amazed" else 2, 420)
        # abuela
        if m == "abuela":
            x = lerp(115, 820, ease(seg(u, 0.1, 0.7)))
            h = abuela(p, x, 600, 0.95, phase=t * 2 * math.pi * 0.8 if 0.1 < u < 0.7 else None,
                       arms="hold", eyes="open", look=(1, 0))
            mug(p, h["L"][0] - 8, h["L"][1], t)
            mug(p, h["R"][0] + 8, h["R"][1], t, "#5f8a6a")
        elif m != "reveal":
            asleep = m in ("peek", "hand", "dawn", "closed")
            abuela(p, 1130, 650, 0.85, sit=True, arms="hold",
                   eyes="closed" if asleep else "happy", mouth="smile" if not asleep else "o")
            hx, hy = 1130, 650 - (137 - 52) * 0.85
            p.circle(hx, hy + 5, 14, "#c98a9a")                               # tejido
            p.line([(hx - 18, hy - 10), (hx + 10, hy + 12)], "#d8d2c8", 3)
            if asleep:
                for i in range(3):
                    ph = (t * 0.5 + i / 3) % 1
                    p.text(1150 + ph * 30, 470 - ph * 60, "z", 14 + ph * 14, fill="#e8e8e4")
        # ustedes dos
        if m in ("reveal", "abuela", "dawn"):
            if m == "reveal":
                xk = ease(seg(u, 0.0, 0.4))
                draw_character(p, lerp(150, 520, xk), 640, 1.0, phase=t * 6 if u < 0.4 else None,
                               shirt=HOODIE, pants="#8fb3d9", hair="curly",
                               eyes="wide" if u > 0.4 else "open", brows=u > 0.4, look=(-1, -0.3) if u > 0.4 else (1, 0))
                her_pj(p, lerp(250, 760, xk), 640, 1.0, phase=t * 6 if u < 0.4 else None,
                       arms="up" if u > 0.45 else None, eyes="happy", mouth="smile", look=(-1, 0))
            else:
                sleepy = m == "dawn"
                draw_character(p, 560, 640, 1.0, sit=True, arms="hold", shirt=HOODIE, pants="#8fb3d9",
                               hair="curly", eyes="sleepy" if sleepy else "open", look=(-1, 0) if not sleepy else (0, 0),
                               mouth="smile" if sleepy else None)
                her_pj(p, 720, 640, 1.0, sit=True, arms="hold", eyes="sleepy" if sleepy else "happy",
                       mouth="smile", look=(-1, 0))
                if sleepy:
                    for i in range(3):
                        bx_ = (t * 50 + i * 380) % 1400 - 60
                        p.arc(bx_, 120 + i * 30, 12, 8, 200, 340, "#4a4058", 3)
                        p.arc(bx_ + 22, 120 + i * 30, 12, 8, 200, 340, "#4a4058", 3)
            return
        # acostados en la cobija mirando el cielo
        me_e = dict(eyes="open", look=(0, -1), blink=self.blink_at(t, 2.6))
        her_e = dict(eyes="open", look=(0, -1), blink=self.blink_at(t, 2.9, 1.0))
        if m == "laugh":
            her_e = dict(eyes="happy", mouth="smile")
            me_e = dict(eyes="happy", mouth="smile")
        elif m == "amazed":
            me_e = her_e = dict(eyes="wide", mouth="o", look=(0, -1))
        elif m == "wish":
            her_e = dict(eyes="open", look=(-1, 0), mouth="smile")
        elif m == "closed":
            me_e = dict(eyes="closed", mouth="smile")
            her_e = dict(eyes="closed", mouth="smile")
        elif m == "peek":
            me_e = dict(eyes="open", look=(1, 0))
            her_e = dict(eyes="open", look=(-1, 0)) if u < 0.5 else dict(eyes="open", look=(0.3, -1))
        elif m == "hand":
            me_e = dict(eyes="happy", mouth="smile")
            her_e = dict(eyes="happy", mouth="smile")
        draw_lying(p, 600, 600, 0.8, shirt=HOODIE, flip=True, hair="curly", **me_e)
        draw_lying(p, 700, 600, 0.8, shirt=PJ, hair="long", **her_e)
        mug(p, 470, 660, t)
        mug(p, 830, 660, t, "#5f8a6a")
        if m == "hand":
            p.poly([(400, 610), (900, 605), (910, 660), (390, 668)], "#5f6f9a")
            k = ease(seg(u, 0.3, 0.45))
            heart(p, 650, 560, 22 * k + 0.1)
        if m == "talk":
            i = int(t / 1.8) % 3
            k = ease(((t / 1.8) % 1) / 0.2)
            think(p, 650, 300, 260, 170, (650, 560), k)
            if k > 0.6:
                if i == 0:
                    p.circle(650, 300, 34, "#8fb3d9")
                    p.ellipse(650, 300, 60, 12, None, outline="#e0c15a", width=4)
                elif i == 1:
                    p.circle(630, 305, 28, "#e0a062")
                    for side in (-1, 1):
                        p.poly([(630 + side * 8, 285), (630 + side * 26, 265), (630 + side * 26, 292)], "#e0a062")
                    p.text(690, 280, "z", 22, fill="#4f6382")
                else:
                    p.text(650, 300, "?", 60, fill="#9aa1aa")
        if m == "laugh":
            for i in range(3):
                ph = (t * 0.6 + i / 3) % 1
                p.text(720 + i * 30, 520 - ph * 120, "ja", 18 + 6 * (1 - ph), fill="#e8e8e4")
        if m == "wish" and u > 0.12:
            bubble(p, 760, 420, "Pide un deseo.", 22, tail=(-40, 40))
        if m == "closed":
            for i in range(4):
                ph = (t * 0.5 + i / 4) % 1
                r = 6 * math.sin(ph * math.pi)
                sx, sy = 560 + i * 50, 520 - ph * 80
                p.poly([(sx, sy - r * 2), (sx + r * 0.5, sy), (sx, sy + r * 2), (sx - r * 0.5, sy)], "#f2e3a0")

    def camera(self, t, u):
        m = self.mode
        if m in ("reveal", "abuela", "dawn"):
            return dict(zoom=lerp(1.05, 1.12, u), cx=640, cy=380)
        if m in ("amazed",):
            return dict(zoom=lerp(1.3, 1.1, ease(u)), cx=650, cy=420)
        return dict(zoom=lerp(1.6, 1.7, u), cx=650, cy=520)

    def cues(self):
        m = self.mode
        if m == "abuela":
            return [("lock", 0.05 * self.dur)] + [("step", 0.1 * self.dur + k * 0.5) for k in range(int(0.6 * self.dur / 0.5))]
        if m == "talk":
            return [("pop", k * 1.8) for k in range(int(self.dur / 1.8))]
        if m == "wish":
            return [("pop", 0.12 * self.dur)]
        if m in ("closed", "hand"):
            return [("sparkle", 0.3 * self.dur)]
        if m == "dawn":
            return [("birds", 0.1)]
        if m == "reveal":
            return [("step", k * 0.45) for k in range(int(0.4 * self.dur / 0.45))] + [("sparkle", 0.45 * self.dur)]
        return [("crickets", 0.0)]


class Sky(Scene):
    """Cielo estrellado: la primera estrella fugaz (mode=first) o la lluvia (mode=many)."""
    bg_color = SKY0

    def background(self, p):
        p.vgradient(0, 0, 1280, 720, "#0c1224", "#283358", 30)
        stars_bg(p, 720, 180, 7)
        p.rect(0, 640, 1280, 720, "#1a2620")
        for x in range(0, 1280, 56):
            p.rect(x, 610, x + 48, 660, "#211c1a", radius=4)

    def draw(self, p, t, u):
        twinkle(p, t, 600, 20)
        if self.mode == "first":
            k = ease(seg(u, 0.3, 0.6))
            if 0 < k < 1:
                hx, hy = lerp(1000, 300, k), lerp(80, 360, k)
                for j in range(10):
                    f = j * 0.035
                    p.line([(hx + 700 * f, hy - 280 * f), (hx + 700 * (f + 0.035), hy - 280 * (f + 0.035))],
                           ["#ffffff", "#f6f0d8", "#ece2b8", "#dcd0a0", "#c8bc8c", "#aaa07a", "#8a846c",
                            "#6a6860", "#4c4e58", "#343a50"][j], max(1, 6 - j * 0.55))
        else:
            meteors(p, t, 9, 600, speed=1.4)

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        if self.mode == "first":
            return [("whoosh", 0.3 * self.dur), ("sparkle", 0.55 * self.dur)]
        return [("whoosh", k * 0.6) for k in range(int(self.dur / 0.6))] + [("sparkle", 0.2 * self.dur)]


class AbuelaClose(Scene):
    """Primer plano de la abuela. mode: ask, wink."""

    def background(self, p):
        if self.opts.get("bg"):
            from src.scenes.crush import BGS
            BGS[self.opts["bg"]](p)
        else:
            backyard(p)

    def draw(self, p, t, u):
        if not self.opts.get("bg"):
            twinkle(p, t, 430)
        if self.mode == "wink":
            abuela(p, 600, 900, 1.9, eyes="wink" if u > 0.25 else "open", mouth="smile",
                   glasses=u <= 0.25 or u > 0.6)
        else:
            abuela(p, 600, 900, 1.9, eyes="smirk", look=(0.6, 0.2), mouth=None)
            if u > 0.12:
                bubble(p, 900, 160, self.opts.get("say", "¿Tú eres el del pelo rizado?"),
                       self.opts.get("size", 24), tail=(-60, 40))

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        return [("pop", 0.12 * self.dur)] if self.mode != "wink" else [("tick", 0.25 * self.dur), ("sparkle", 0.3 * self.dur)]
