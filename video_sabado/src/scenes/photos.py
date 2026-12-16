"""
Escenas de «Mi crush me manda fotos por las noches».

photo() dibuja el contenido de cada foto dentro de un rectángulo; PhotoChat la muestra
en el móvil, PhotoFull a pantalla completa, BedPhone eres tú en la cama con el móvil
y Shoot eres tú tomando la foto.
"""
import math

from src.character import draw_head
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.bedroom import HEAD_R, HEAD_X, HEAD_Y
from src.scenes.crush import PINK, heart
from src.scenes.day import bubble, tono, you
from src.scenes.night import moon, stars_bg
from src.scenes.see import cat

MASK = "#8fbf7a"


def _clip_frame(p, x0, y0, x1, y1, bg):
    """Marco de la foto: dibuja fondo y devuelve centro/escala (unidad = alto/400)."""
    p.rect(x0, y0, x1, y1, bg, radius=12)
    return (x0 + x1) / 2, (y0 + y1) / 2, (y1 - y0) / 400


def _mask_face(p, cx, cy, r, eyes="closed", mouth="smile", hair="long"):
    draw_head(p, cx, cy, r, hair=hair, eyes=eyes, mouth=mouth)
    p.ellipse(cx, cy + r * 0.15, r * 0.8, r * 0.62, MASK)
    for side in (-1, 1):
        p.circle(cx + side * r * 0.36, cy + r * 0.05, r * 0.22, "#cfe3b0")
        p.circle(cx + side * r * 0.36, cy + r * 0.05, r * 0.13, "#a8c98a")
    p.arc(cx, cy + r * 0.42, r * 0.22, r * 0.12, 20, 160, "#2a2a2a", r * 0.06)


def photo(p, kind, x0, y0, x1, y1, t=0.0):
    """Contenido de una foto dentro del rectángulo (x0, y0, x1, y1)."""
    w, h = x1 - x0, y1 - y0
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    k = h / 400
    if kind == "moon":
        p.vgradient(x0, y0, x1, y1, "#0f1730", "#2c3a66", 12)
        for i in range(24):
            p.circle(x0 + (i * 97) % w, y0 + (i * 61) % (h * 0.7), 1.5 + (i % 3) * 0.8 * k, "#e8e8dc")
        moon(p, cx + w * 0.12, cy - h * 0.12, 70 * k)
        p.rect(x0, y1 - h * 0.18, x1, y1, "#141a28")
        for i in range(6):
            p.rect(x0 + i * w / 6, y1 - h * (0.22 + 0.08 * (i % 3)), x0 + i * w / 6 + w / 8, y1, "#1b2234")
            p.rect(x0 + i * w / 6 + 10 * k, y1 - h * 0.15, x0 + i * w / 6 + 20 * k, y1 - h * 0.11, "#e0c15a")
    elif kind == "my_moon":
        p.rect(x0, y0, x1, y1, "#121620")
        for r_, c in ((95, "#2a2e36"), (70, "#4a4c50"), (52, "#bdb8a8"), (40, "#f2eed8")):
            p.ellipse(cx + 8 * k, cy, r_ * 1.15 * k, r_ * 0.9 * k, c)
        p.ellipse(cx + 18 * k, cy + 6 * k, 18 * k, 16 * k, "#e8c45a")                       # la yema
    elif kind in ("cat", "cat_hat"):
        p.rect(x0, y0, x1, y1, "#c9a9b4")
        p.rect(x0, cy + 40 * k, x1, y1, "#e9e1d6")
        cat(p, cx - 40 * k, cy + 120 * k, 2.2 * k, t)
        hx, hy = cx - 40 * k + 88 * k, cy + 120 * k - 114 * k
        if kind == "cat_hat":
            p.poly([(hx - 24 * k, hy - 34 * k), (hx + 24 * k, hy - 34 * k), (hx, hy - 110 * k)], "#e0c15a")
            for i in range(3):
                p.circle(hx - 10 * k + i * 10 * k, hy - 50 * k - i * 18 * k, 5 * k, PINK)
            p.circle(hx, hy - 112 * k, 9 * k, "#c46a8a")
            for side in (-1, 1):                                                         # cara de fastidio
                p.line([(hx + side * 28 * k, hy - 12 * k), (hx + side * 6 * k, hy - 6 * k)], "#2a2a2a", 4 * k)
    elif kind == "mask":
        p.rect(x0, y0, x1, y1, "#d9c4cf")
        p.rect(x0, y1 - h * 0.25, x1, y1, "#7f93b8")
        _mask_face(p, cx, cy + 20 * k, 120 * k)
        p.rect(cx - 140 * k, cy - 130 * k, cx + 140 * k, cy - 95 * k, "#f2f2ee", radius=16 * k)   # toalla
    elif kind == "pancakes":
        p.rect(x0, y0, x1, y1, "#e8e2d6")
        p.ellipse(cx, cy + 40 * k, 170 * k, 60 * k, "#f6f6f2", outline="#cfc8bc", width=4 * k)
        for i in range(3):
            p.ellipse(cx + (i - 1) * 6 * k, cy + 30 * k - i * 22 * k, 120 * k, 34 * k, "#3a2a22" if i != 1 else "#5a3a26")
        for i in range(4):
            ph = (t * 0.5 + i / 4) % 1
            p.circle(cx - 40 * k + i * 28 * k + math.sin(ph * 6) * 8 * k, cy - 60 * k - ph * 100 * k,
                     (8 + ph * 16) * k, "#6b6b72")
    elif kind == "rain":
        p.vgradient(x0, y0, x1, y1, "#3a4560", "#5a6a88", 10)
        p.rect(cx - 6 * k, y0, cx + 6 * k, y1, "#e9e1d6")
        p.rect(x0, cy - 6 * k, x1, cy + 6 * k, "#e9e1d6")
        for i in range(30):
            dx = x0 + (i * 53) % w
            dy = y0 + ((i * 37) + t * 120 * (1 + i % 3)) % h
            p.ellipse(dx, dy, 4 * k, 7 * k, "#b8c6dc")
        if (t * 0.7) % 1 < 0.06:
            p.rect(x0, y0, x1, y1, "#d8dcef")
    elif kind == "drawing":
        p.rect(x0, y0, x1, y1, "#f4f1e6")
        for i in range(1, 9):
            p.line([(x0, y0 + i * h / 9), (x1, y0 + i * h / 9)], "#b9c8de", 2 * k, rounded=False)
        p.line([(x0 + 50 * k, y0), (x0 + 50 * k, y1)], "#d89a9a", 2 * k, rounded=False)
        p.text(x0 + 110 * k, y0 + 40 * k, "2x + 3 = ?", 20 * k, fill="#6b7ea3")
        ink = "#3a4f7a"
        p.arc(cx, cy - 40 * k, 55 * k, 55 * k, 0, 360, ink, 4 * k)
        for i in range(7):                                                                 # rizos
            p.arc(cx - 54 * k + i * 18 * k, cy - 92 * k, 14 * k, 14 * k, 180, 360, ink, 4 * k)
        for side in (-1, 1):
            p.circle(cx + side * 20 * k, cy - 40 * k, 9 * k, ink)
        p.arc(cx, cy - 25 * k, 20 * k, 12 * k, 20, 160, ink, 4 * k)
        p.line([(cx, cy + 15 * k), (cx, cy + 110 * k)], ink, 4 * k)
        p.line([(cx - 50 * k, cy + 50 * k), (cx + 50 * k, cy + 50 * k)], ink, 4 * k)
        for side in (-1, 1):
            p.line([(cx, cy + 110 * k), (cx + side * 35 * k, cy + 160 * k)], ink, 4 * k)
        heart(p, cx + 110 * k, cy - 80 * k, 20 * k, "#c46a8a")
    elif kind == "noodles":
        p.rect(x0, y0, x1, y1, "#4a4e58")
        p.rect(x0, cy + 60 * k, x1, y1, "#8a7a6a")
        p.poly([(cx - 80 * k, cy - 70 * k), (cx + 80 * k, cy - 70 * k), (cx + 60 * k, cy + 110 * k),
                (cx - 60 * k, cy + 110 * k)], "#e8e4dc")
        p.rect(cx - 70 * k, cy - 20 * k, cx + 70 * k, cy + 30 * k, "#c0504a")
        p.text(cx, cy + 5 * k, "SOPA", 26 * k, fill="#f2f2ee")
        p.ellipse(cx, cy - 70 * k, 80 * k, 18 * k, "#d8b878")
        p.line([(cx + 30 * k, cy - 70 * k), (cx + 110 * k, cy - 180 * k)], "#b08a5a", 6 * k)
        p.line([(cx + 45 * k, cy - 70 * k), (cx + 130 * k, cy - 170 * k)], "#b08a5a", 6 * k)
    elif kind in ("selfie", "tono_bomb"):
        p.rect(x0, y0, x1, y1, "#cfd7e2")
        p.rect(x1 - w * 0.32, y0 + h * 0.1, x1 - w * 0.06, y1, "#f6f6f4")                   # puerta
        if kind == "tono_bomb":
            tx, ty = x1 - w * 0.19, cy - 10 * k
            draw_head(p, tx, ty, 60 * k, hair="short", eyes="closed", mouth="smile")
            p.ellipse(tx, ty + 10 * k, 48 * k, 38 * k, MASK)
            for side in (-1, 1):
                p.circle(tx + side * 22 * k, ty + 4 * k, 13 * k, "#cfe3b0")
            p.rect(tx - 64 * k, ty - 80 * k, tx + 64 * k, ty - 40 * k, "#f2f2ee", radius=20 * k)  # toalla
            p.rect(tx - 50 * k, ty + 60 * k, tx + 50 * k, y1, "#e0a062", radius=20 * k)
        p.rect(cx - 150 * k, cy + 120 * k, cx + 90 * k, y1, "#a7acb3", radius=40 * k)
        draw_head(p, cx - 30 * k, cy + 10 * k, 120 * k, eyes="happy", mouth="smile")
    elif kind == "abuela":
        p.rect(x0, y0, x1, y1, "#b8a89a")
        draw_head(p, cx + 40 * k, cy + 10 * k, 90 * k, hair="long", eyes="happy", mouth="smile", look=(0, -0.3))
        p.ellipse(x0 + 40 * k, y0 + 60 * k, 170 * k, 150 * k, "#d9a08a")                      # el dedo
        p.ellipse(x0 + 70 * k, y0 + 90 * k, 120 * k, 100 * k, "#e4b09a")
    elif kind == "sign":
        p.rect(x0, y0, x1, y1, "#c9a9b4")
        draw_head(p, cx, cy - 70 * k, 90 * k, hair="long", eyes="happy", mouth="smile")
        p.rect(cx - 170 * k, cy + 10 * k, cx + 170 * k, cy + 190 * k, "#f6f6f2", radius=6 * k)
        for i, ln in enumerate(("¿Mañana vemos", "la luna juntos,", "en persona?")):
            p.text(cx, cy + 50 * k + i * 50 * k, ln, 29 * k, fill="#2f3b52")
        for side in (-1, 1):
            p.circle(cx + side * 178 * k, cy + 100 * k, 18 * k, "#0d0d0d")
    elif kind == "both":
        p.vgradient(x0, y0, x1, y1, "#0f1730", "#2c3a66", 12)
        for i in range(20):
            p.circle(x0 + (i * 97) % w, y0 + (i * 61) % (h * 0.6), 1.6 * k + (i % 2), "#e8e8dc")
        moon(p, x1 - w * 0.2, y0 + h * 0.22, 50 * k)
        draw_head(p, cx - 70 * k, cy + 70 * k, 100 * k, hair="curly", eyes="happy", mouth="smile")
        draw_head(p, cx + 70 * k, cy + 80 * k, 95 * k, hair="long", eyes="happy", mouth="smile")
        for side, x in ((1, cx - 70 * k), (-1, cx + 70 * k)):
            p.circle(x + side * 50 * k, cy + 110 * k, 10 * k, "#c46a8a")
    elif kind == "tono_mask":
        p.rect(x0, y0, x1, y1, "#cfd7e2")
        p.rect(cx - 150 * k, cy + 120 * k, cx + 150 * k, y1, "#e0a062", radius=40 * k)
        draw_head(p, cx, cy + 10 * k, 120 * k, hair="short", eyes="closed", mouth="smile")
        p.ellipse(cx, cy + 25 * k, 96 * k, 74 * k, MASK)
        for side in (-1, 1):
            p.circle(cx + side * 44 * k, cy + 15 * k, 26 * k, "#cfe3b0")
            p.circle(cx + side * 44 * k, cy + 15 * k, 16 * k, "#a8c98a")
        p.rect(cx - 125 * k, cy - 120 * k, cx + 125 * k, cy - 60 * k, "#f2f2ee", radius=26 * k)
    else:
        p.rect(x0, y0, x1, y1, "#202430")


class PhotoChat(Scene):
    """
    El móvil de noche con fotos. opts:
      kind    -> foto que llega (o None)      who -> her | me | tono
      caption -> texto debajo de la foto       msgs -> [(who, text)] mensajes de texto debajo
      time    -> hora                          mode -> lock | none (pantalla sin nada) | chat
      name    -> nombre del contacto (por defecto «Ella ❤»)
    """
    bg_color = "#0e1220"

    def draw(self, p, t, u):
        m = self.mode or "chat"
        sh = math.sin(t * 60) * 5 if m == "lock" and u < 0.15 else 0
        x0, y0, x1, y1 = 470 + sh, 40, 810 + sh, 760
        p.line([(900, 760), (760, 560)], "#0d0d0d", 40)
        p.rect(x0, y0, x1, y1, "#1a1a1a", radius=40)
        p.vgradient(x0 + 14, y0 + 14, x1 - 14, y1, "#252d42", "#1a2032", 20)
        time = self.opts.get("time", "11:00")
        name = self.opts.get("name", "Ella ❤")
        who = self.opts.get("who", "her")
        if m in ("lock", "none"):
            p.text((x0 + x1) / 2, y0 + 150, time, 84, fill="#e8e8e4")
            p.text((x0 + x1) / 2, y0 + 215, self.opts.get("day", "jueves" if m == "none" else "lunes"), 22, fill="#9aa3b2")
            if m == "lock":
                k = ease(seg(u, 0.12, 0.24))
                if k:
                    p.rect(x0 + 30, y0 + 290 - 20 * (1 - k), x1 - 30, y0 + 380 - 20 * (1 - k), "#e8e8e4", radius=18)
                    if k > 0.9:
                        draw_head(p, x0 + 70, y0 + 335, 20, hair="short" if who == "tono" else "long", eyes="happy")
                        p.text(x0 + 102, y0 + 318, name, 18, fill="#2a2a2a", anchor="lm")
                        p.text(x0 + 102, y0 + 350, self.opts.get("preview", "Te envió una foto"), 18,
                               fill="#4a4a4a", anchor="lm")
            else:
                p.text((x0 + x1) / 2, y0 + 340, "Sin notificaciones", 18, fill="#6b7280")
            p.circle(x1 - 10, 600, 26, "#0d0d0d")
            return
        p.rect(x0 + 14, y0 + 14, x1 - 14, y0 + 90, "#4a4f6a", radius=30)
        draw_head(p, x0 + 70, y0 + 55, 20, hair="short" if who == "tono" else "long", eyes="happy")
        p.text(x0 + 105, y0 + 52, name, 22, fill="#ffffff", anchor="lm")
        p.text(x0 + 105, y0 + 75, time, 14, fill="#c9cbd6", anchor="lm")
        y = y0 + 115
        kind = self.opts.get("kind")
        if kind:
            k = ease(seg(u, 0.06, 0.18))
            mine = who == "me"
            bx1 = x1 - 28 if mine else x0 + 28 + 260
            bx0 = bx1 - 260
            p.rect(bx0 - 6, y - 6, bx0 + 266, y + 266 + (34 if self.opts.get("caption") else 0),
                   "#5a7ab0" if mine else "#e8e8e4", radius=16)
            if k > 0.95:
                photo(p, kind, bx0, y, bx0 + 260, y + 260, t)
            else:
                p.rect(bx0, y, bx0 + 260, y + 260, "#3a4058", radius=12)
                p.arc(bx0 + 130, y + 130, 24, 24, 360 * k * 3, 360 * k * 3 + 270, "#c9cbd6", 5)
            if self.opts.get("caption") and k > 0.9:
                p.text(bx0 + 6, y + 280, self.opts["caption"], 15, fill="#ffffff" if mine else "#2a2a2a", anchor="lm")
            y += 320 if self.opts.get("caption") else 285
        msgs = self.opts.get("msgs", [])
        for i, (mw, text) in enumerate(msgs):
            last = i == len(msgs) - 1
            kk = ease(seg(u, 0.2 if kind else 0.08, 0.32 if kind else 0.2)) if last else 1
            if kk <= 0.02:
                continue
            tw = min(270, 30 + len(text) * 9.2)
            if mw == "me":
                p.rect(x1 - 28 - tw * kk, y, x1 - 28, y + 50, "#5a7ab0", radius=18)
                if kk > 0.9:
                    p.text(x1 - 28 - tw + 14, y + 25, text, 16, fill="#ffffff", anchor="lm")
            else:
                p.rect(x0 + 28, y, x0 + 28 + tw * kk, y + 50, "#e8e8e4", radius=18)
                if kk > 0.9:
                    p.text(x0 + 42, y + 25, text, 16, fill="#2a2a2a", anchor="lm")
            y += 62
        if self.opts.get("seen") and u > 0.4:
            p.text(x1 - 30, y + 4, "Visto", 14, fill="#9aa3b2", anchor="rm")
        if self.opts.get("unread") and u > 0.3:
            p.text(x1 - 30, y + 4, "Enviado", 14, fill="#9aa3b2", anchor="rm")
        p.circle(x1 - 10, 600, 26, "#0d0d0d")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=380)

    def cues(self):
        m = self.mode or "chat"
        if m == "lock":
            return [("buzz", 0.0), ("buzz", 0.12 * self.dur)]
        if m == "none":
            return [("crickets", 0.0)]
        return [("pop", 0.1 * self.dur)]


class PhotoFull(Scene):
    """Una foto a pantalla completa (opts kind), con un leve zoom."""
    bg_color = "#0e1220"

    def draw(self, p, t, u):
        kind = self.opts.get("kind", "moon")
        p.rect(0, 0, 1280, 720, "#0e1220")
        k = ease(seg(u, 0.0, 0.08))
        x0, y0 = lerp(440, 290, k), lerp(200, 40, k)
        photo(p, kind, x0, y0, 1280 - x0, 720 - y0, t)
        if self.opts.get("caption") and u > 0.15:
            bubble(p, 640, 640, self.opts["caption"], 22, tail=(0, 0))

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.08, u), cx=640, cy=360)

    def cues(self):
        return [("sparkle", 0.05)] if self.opts.get("kind") not in ("tono_bomb", "my_moon") else [("ding", 0.1)]


class BedPhone(Scene):
    """Tú en la cama de noche con el móvil iluminándote. mode: wait, smile, laugh, worried, sleep, check."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        m = self.mode or "wait"
        y = HEAD_Y + self.breathe(t)
        eyes, mouth, look = "open", None, (0.6, -0.8)
        if m == "smile":
            eyes, mouth = "happy", "smile"
        elif m == "laugh":
            eyes, mouth = "happy", "o" if (t * 4) % 1 < 0.5 else "smile"
        elif m == "worried":
            eyes = "sleepy" if u > 0.6 else "open"
        elif m == "sleep":
            eyes, mouth = ("happy", "smile") if u < 0.35 else ("closed", "smile")
        draw_head(p, HEAD_X, y, HEAD_R, eyes=eyes, mouth=mouth, look=look,
                  brows=m == "worried", blink=self.blink_at(t, 2.6) if m in ("wait", "worried") else 0)
        props.bed_blanket(p, 448)
        # brazo y móvil
        phx, phy = HEAD_X + 70, HEAD_Y - 70 + (25 if m == "sleep" and u > 0.35 else 0)
        if m == "check":
            phy += -12 * abs(math.sin(t * 3))
        p.line([(HEAD_X + 40, HEAD_Y + 60), (phx, phy + 20)], "#0d0d0d", 9)
        p.poly([(phx - 6, phy + 6), (HEAD_X + 18, HEAD_Y + 20), (HEAD_X + 60, HEAD_Y - 10)], "#3a4462")
        p.rect(phx - 16, phy - 28, phx + 16, phy + 28, "#1a1a1a", radius=6)
        p.rect(phx - 12, phy - 23, phx + 12, phy + 23, "#c9d6f2" if m != "sleep" or u < 0.35 else "#3a4462", radius=4)
        if m in ("smile", "laugh"):
            for j in range(3):
                ph = (t * 0.5 + j / 3) % 1
                heart(p, HEAD_X - 30 + j * 30, HEAD_Y - 70 - ph * 70, 9 * (1 - ph) + 3)
        if m == "sleep" and u > 0.4:
            for j in range(3):
                ph = (t * 0.5 + j / 3) % 1
                p.text(HEAD_X - 40 - ph * 30, y - 40 - ph * 80, "z", 14 + ph * 16, fill="#e8e8e4")
        if m in ("wait", "check", "worried"):
            # reloj digital en la mesita
            p.rect(HEAD_X - 190, HEAD_Y + 10, HEAD_X - 100, HEAD_Y + 50, "#1a1a1a", radius=6)
            p.text(HEAD_X - 145, HEAD_Y + 30, self.opts.get("clock", "10:59"), 22, fill="#e05a4a")

    def camera(self, t, u):
        return dict(zoom=lerp(2.0, 2.15, u), cx=HEAD_X + 10, cy=HEAD_Y - 20)

    def cues(self):
        m = self.mode or "wait"
        if m == "laugh":
            return [("crickets", 0.0), ("pop", 0.2)]
        return [("crickets", 0.0)]


class Shoot(Scene):
    """
    Tú tomando una foto. mode: window (a la luna por la ventana), noodles (la sopa en la cocina),
    selfie (en tu cuarto), retakes (muchas selfies con flash).
    """

    def background(self, p):
        if self.mode == "noodles":
            props.kitchen(p)
        else:
            props.bedroom(p)
            if self.mode == "window":
                p.circle(330, 160, 34, "#f4f1e0")

    def draw(self, p, t, u):
        m = self.mode
        if m == "window":
            x = lerp(700, 420, ease(seg(u, 0.0, 0.35)))
            h = you(p, x, 640, 1.2, phase=t * 6 if u < 0.35 else None, eyes="open", look=(-0.6, -1),
                    arms="up" if u > 0.35 else None)
            if u > 0.35:
                p.rect(x - 20, 330, x + 20, 380, "#1a1a1a", radius=6)
                if (t * 1.3) % 1 < 0.08 and u > 0.5:
                    p.circle(x, 355, 40, "#fffbe8")
        elif m == "noodles":
            p.rect(420, 540, 860, 560, "#9b6a3f", radius=6)
            p.poly([(600, 470), (680, 470), (670, 540), (610, 540)], "#e8e4dc")
            p.rect(605, 490, 675, 515, "#c0504a")
            from src.scenes.day import steam
            steam(p, 640, 460, t, n=3, spread=15, height=90)
            h = you(p, 820, 680, 1.1, eyes="smirk", look=(-1, 0.3), arms="hold")
            p.rect(h["L"][0] - 22, h["L"][1] - 40, h["L"][0] + 22, h["L"][1] + 10, "#1a1a1a", radius=6)
            if (t * 1.1) % 1 < 0.07:
                p.circle(h["L"][0], h["L"][1] - 15, 30, "#fffbe8")
        else:
            arm = (t * 2.3) % 1
            h = you(p, 640, 680, 1.25, eyes="happy" if m == "selfie" else ("wide" if arm < 0.5 else "smirk"),
                    mouth="smile" if m == "selfie" or arm >= 0.5 else "o", arms="up", look=(0.5, -0.6))
            p.rect(h["R"][0] - 20, h["R"][1] - 50, h["R"][0] + 20, h["R"][1], "#1a1a1a", radius=6)
            if m == "retakes":
                n = int(t * 2.3) + 1
                if arm < 0.08:
                    p.rect(0, 0, 1280, 720, (255, 255, 255))
                p.text(1080, 120, f"{min(24, n * 3)}", 60, fill="#2f3b52")
            if m == "selfie" and u > 0.7:
                p.text(1080, 120, "¡Esta!", 50, fill="#2f6b4a")

    def camera(self, t, u):
        if self.mode == "window":
            return dict(zoom=1.15, cx=520, cy=360)
        return dict(zoom=lerp(1.1, 1.18, u), cx=640, cy=400)

    def cues(self):
        m = self.mode
        if m == "retakes":
            return [("tick", k / 2.3) for k in range(int(self.dur * 2.3))]
        return [("tick", 0.5 * self.dur), ("sparkle", 0.55 * self.dur)]
