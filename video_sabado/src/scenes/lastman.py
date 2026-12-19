"""
Escenas de «¿Y si fueras el único hombre de la Tierra?».

Crowd: la calle llena de mujeres (te miran, te toman fotos, te persiguen, la fila).
Favors: los favores (frasco, araña, bolsas). TVShow: noticias y entrevista.
Statue: tu estatua en el parque. Park: el banco del parque con tu crush.
"""
import math

from src.character import draw_character, draw_head
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import BGS, crush, heart, street_bg
from src.scenes.day import bubble, tono, you

SHIRTS = ["#c98a9a", "#e0c15a", "#8fae83", "#7f93b8", "#c0504a", "#b07ab0", "#e0a062", "#6fa3a8", "#d9c4cf"]
PANTS = ["#5d6a80", "#3a4252", "#6b5a7a", "#4f6382", "#5a5f66"]
HAIRS = ["long", "short", "long", "curly", "long", "short"]


def woman(p, x, y, i, s=0.85, **kw):
    kw.setdefault("hair", HAIRS[i % len(HAIRS)])
    return draw_character(p, x, y, s, shirt=SHIRTS[i % len(SHIRTS)], pants=PANTS[(i * 3) % len(PANTS)], **kw)


def phone(p, x, y, flash=False):
    p.rect(x - 9, y - 16, x + 9, y + 16, "#1a1a1a", radius=3)
    if flash:
        p.circle(x, y, 22, "#fffbe8")


def park_bg(p):
    p.vgradient(0, 0, 1280, 480, "#e9a46a", "#f2d2a8", 24)
    p.rect(0, 440, 1280, 720, "#5f8a5a")
    for x, s in ((120, 1.2), (1120, 1.0), (300, 0.8)):
        p.rect(x - 14 * s, 300, x + 14 * s, 460, "#6b4a3a")
        for dx, dy, r in ((-40, -10, 60), (40, -20, 64), (0, -70, 70)):
            p.circle(x + dx * s, 300 + dy * s, r * s, "#4f7a4a")
    p.rect(0, 560, 1280, 600, "#c9bfae")


BGS.setdefault("park", park_bg)


class Crowd(Scene):
    """La calle llena de mujeres. mode: stare, silence, photos, chase, hide, line, sad."""

    def background(self, p):
        street_bg(p)

    def crowd(self, p, t, u, look_x=640, rows=2, phones=False, flashk=0.0):
        n = 0
        for row in range(rows):
            y = 600 + row * 70
            s = 0.72 + row * 0.12
            for j in range(9):
                x = 60 + j * 145 + (row * 70)
                if abs(x - 640) < 90 and row == rows - 1:
                    continue
                i = row * 9 + j
                look = (clamp((look_x - x) / 300, -1, 1), -0.1)
                kw = dict(eyes="open", look=look, blink=self.blink_at(t, 2.5 + (i % 5) * 0.3, i * 0.37))
                if phones:
                    kw = dict(eyes="happy", mouth="smile", arms="up")
                h = woman(p, x, y, i, s, **kw)
                if phones:
                    flash = ((t * 1.7 + i * 0.29) % 1) < 0.07
                    phone(p, h["R"][0], h["R"][1] - 10, flash)
                n += 1

    def draw(self, p, t, u):
        m = self.mode
        if m in ("stare", "silence", "photos", "sad"):
            self.crowd(p, t, u, phones=m == "photos")
            if m == "sad":
                you(p, 640, 680, 1.0, eyes="sleepy", look=(0, 0.4))
                return
            jit = math.sin(t * 40) * 2 if m == "stare" else 0
            you(p, 640 + jit, 690, 1.05, eyes="wide", brows=True, mouth="o" if m != "photos" else None,
                look=(0, 0) if m != "photos" else (math.sin(t * 3), 0), arms="hold" if m == "photos" else None)
            if m == "silence":
                p.text(640, 260, "…", 60, fill="#2f3b52")
        elif m == "chase":
            x = 1400 - ((t * 330) % 1900)
            you(p, x, 680, 1.0, phase=t * 9, run=True, eyes="wide", brows=True, mouth="o", look=(-1, 0))
            for i in range(10):
                wx = x + 220 + i * 95
                woman(p, wx, 670 + (i % 2) * 20, i, 0.85, phase=t * 9 + i, run=True, eyes="happy", mouth="smile",
                      arms="up")
                phone(p, wx - 20, 670 + (i % 2) * 20 - 175 * 0.85, ((t * 2 + i * 0.3) % 1) < 0.08)
        elif m == "hide":
            p.rect(560, 500, 700, 690, "#5a6a5e", radius=10)                     # bote de basura
            p.rect(550, 490, 710, 515, "#4a5a4e", radius=8)
            peek = 0.5 + 0.5 * math.sin(t * 1.5)
            draw_head(p, 715 + 10 * peek, 520, 40, eyes="wide", brows=True, look=(1, 0))
            for i in range(6):
                wx = 1300 - ((t * 200 + i * 230) % 1600)
                woman(p, wx, 690, i + 3, 0.85, phase=t * 6 + i, eyes="open", look=(-1, 0))
        elif m == "line":
            props.door(p, 80, 330, 220, 600)
            you(p, 300, 680, 1.0, eyes="wide", brows=True, look=(1, 0))
            for i in range(14):
                x = 420 + i * 70
                s = 0.9 - i * 0.03
                woman(p, x, 680 - i * 6, i, s, eyes="open" if i % 3 else "smirk", look=(-1, 0),
                      blink=self.blink_at(t, 2.2 + (i % 4) * 0.4, i * 0.5),
                      arms="hold" if i % 4 == 0 else None)
            p.rect(980, 360, 1220, 430, "#f6f6f2", radius=6)
            p.text(1100, 395, "FILA: 3 cuadras", 22, fill="#2f3b52")

    def camera(self, t, u):
        m = self.mode
        if m == "stare":
            return dict(zoom=lerp(1.0, 1.25, ease(u)), cx=640, cy=470)
        if m == "silence":
            return dict(zoom=lerp(1.25, 1.35, u), cx=640, cy=460)
        if m == "hide":
            return dict(zoom=1.3, cx=680, cy=520)
        return dict(zoom=lerp(1.03, 1.1, u), cx=640, cy=420)

    def cues(self):
        m = self.mode
        if m == "photos":
            return [("tick", k * 0.21) for k in range(int(self.dur / 0.21))]
        if m == "chase":
            return [("run_step", k * 0.13) for k in range(int(self.dur / 0.13))]
        if m == "stare":
            return [("whoosh", 0.05), ("ding", 0.6 * self.dur)]
        if m == "silence":
            return [("crickets", 0.0)]
        if m == "line":
            return [("pop", 0.1)]
        return []


class Favors(Scene):
    """Los favores. mode: jar (no puedes abrir el frasco; ella sí), spider (la araña), bags (las bolsas)."""

    def background(self, p):
        props.kitchen(p)

    def draw(self, p, t, u):
        m = self.mode
        if m == "jar":
            she_opens = u > 0.6
            shake = math.sin(t * 40) * 4 if not she_opens else 0
            h = you(p, 520 + shake, 680, 1.1, eyes="closed" if not she_opens else "wide",
                    mouth="o" if not she_opens else None, brows=True, arms="hold", look=(1, 0))
            woman(p, 820, 680, 2, 1.0, hair="short", eyes="smirk" if she_opens else "open", mouth="smile" if she_opens else None,
                  look=(-1, 0), arms="hold" if she_opens else None)
            jx = (h["L"][0] + h["R"][0]) / 2 if not she_opens else 780
            jy = h["L"][1] - 20 if not she_opens else 520
            p.rect(jx - 24, jy - 30, jx + 24, jy + 30, "#c9d6b0", radius=8)
            p.rect(jx - 26, jy - 40 - (14 if she_opens else 0), jx + 26, jy - 28 - (14 if she_opens else 0), "#c0504a", radius=4)
            for i in range(3):
                p.ellipse(jx - 10 + i * 10, jy + 5 - i * 8, 6, 12, "#6f8f4a")
            if not she_opens:
                for i in range(3):
                    ph = (t * 1.5 + i / 3) % 1
                    p.ellipse(500 - ph * 20, 430 + ph * 40, 5, 8, "#8fb3d9")
            elif u > 0.65:
                p.text(820, 420, "¡Pop!", 30, fill="#2f3b52")
        elif m == "spider":
            sp_y = 260 + 20 * math.sin(t * 2)
            if u < 0.65:
                p.line([(640, 0), (640, sp_y)], "#e8e8e4", 2)
                p.circle(640, sp_y, 14, "#1a1a1a")
                for k in range(4):
                    for side in (-1, 1):
                        p.line([(640, sp_y), (640 + side * 30, sp_y - 12 + k * 8)], "#1a1a1a", 3)
            jump = abs(math.sin(t * 8)) * 20 if u < 0.65 else 0
            you(p, 480, 690 - jump, 1.1, eyes="wide", brows=True, mouth="o", arms="up", look=(1, -1))
            she = woman(p, 820, 690, 5, 1.0, eyes="smirk" if u > 0.6 else "open", look=(-1, -0.6),
                        arms="up" if 0.55 < u < 0.7 else None, mouth="smile" if u > 0.7 else None)
            if 0.55 < u < 0.75:
                p.rect(she["R"][0] - 10, she["R"][1] - 40, she["R"][0] + 30, she["R"][1], "#5a3f36", radius=6)   # zapato
            if u > 0.65:
                p.text(640, 300, "¡PAF!", 40, fill="#2f3b52")
        else:  # bags
            x = lerp(1200, 300, u)
            ph = t * 4
            you(p, x, 680, 1.0, phase=ph, eyes="closed", brows=True, mouth="o", arms="hold")
            for k in range(2):
                p.rect(x - 40 + k * 50, 520, x + k * 50, 570, "#e8e4dc", radius=6)
            woman(p, x + 200, 680, 7, 0.75, hair="short", phase=ph, eyes="happy", mouth="smile", arms="up")
            for k in range(5):
                p.rect(x + 160 + (k % 3) * 30, 390 - (k // 3) * 50, x + 200 + (k % 3) * 30, 440 - (k // 3) * 50,
                       "#e8e4dc", radius=6)

    def camera(self, t, u):
        if self.mode == "bags":
            return dict(zoom=1.05, cx=640, cy=400)
        return dict(zoom=lerp(1.15, 1.22, u), cx=660, cy=420)

    def cues(self):
        m = self.mode
        if m == "jar":
            return [("pop", 0.62 * self.dur)]
        if m == "spider":
            return [("whoosh", 0.1), ("pop", 0.65 * self.dur)]
        return [("step", k * 0.25) for k in range(int(self.dur / 0.25))]


class TVShow(Scene):
    """mode: news (noticiero con titular, opts headline), interview (en el sofá del programa)."""
    bg_color = "#2a2e44"

    def draw(self, p, t, u):
        if self.mode == "news":
            p.rect(0, 0, 1280, 720, "#3a3e58")
            p.rect(140, 60, 1140, 600, "#1a1a1a", radius=20)
            p.vgradient(160, 80, 1120, 580, "#3e5a8a", "#2a3a5e", 16)
            woman(p, 640, 700, 3, 1.5, hair="short", eyes="open", mouth="o" if (t * 4) % 1 < 0.5 else None,
                  blink=self.blink_at(t, 2.4))
            p.rect(160, 470, 1120, 580, "#b05a4f")
            p.rect(160, 470, 360, 505, "#e8e4dc")
            p.text(260, 488, "ÚLTIMA HORA", 20, fill="#b05a4f")
            p.text(640, 540, self.opts.get("headline", ""), 30, fill="#ffffff")
            p.rect(140, 600, 1140, 720, "#3a3e58")
            p.rect(520, 600, 760, 640, "#2a2a30")
        else:
            p.vgradient(0, 0, 1280, 720, "#4a3a5e", "#2a2e44", 20)
            for i in range(8):
                p.circle(100 + i * 160, 80, 30, "#e0c15a" if (i + int(t * 2)) % 2 else "#b07ab0")
            p.rect(200, 520, 1080, 600, "#c0504a", radius=30)
            woman(p, 400, 640, 4, 1.0, sit=True, eyes="happy", mouth="o" if (t * 3) % 1 < 0.5 else "smile",
                  look=(1, 0), arms="hold")
            p.rect(372, 470, 382, 500, "#2a2a30")
            you(p, 820, 640, 1.0, sit=True, eyes="wide" if u < 0.5 else "happy", mouth="smile", look=(-1, 0))
            qs = ("¿Color favorito?", "¿Comida favorita?", "¿Roncas?")
            i = min(2, int(u * 3))
            bubble(p, 420, 200, qs[i], 24, tail=(0, 40))
            p.rect(0, 640, 1280, 720, "#1a1a24")
            for i in range(12):
                draw_head(p, 60 + i * 110, 700, 34, hair=HAIRS[i % 6], eyes="happy", back=True)

    def camera(self, t, u):
        if self.mode == "interview":
            return dict(zoom=lerp(1.4, 1.48, u), cx=620, cy=430)
        return dict(zoom=lerp(1.0, 1.06, u), cx=640, cy=360)

    def cues(self):
        if self.mode == "news":
            return [("ding", 0.0)]
        return [("pop", self.dur * k / 3) for k in range(3)]


class Statue(Scene):
    """Tu estatua en el parque, con más músculos que tú. mode: reveal, compare."""

    def background(self, p):
        park_bg(p)

    def draw(self, p, t, u):
        g, gd = "#9aa3a8", "#7d868b"
        p.rect(540, 500, 760, 600, gd, radius=6)
        p.text(650, 550, "EL ÚLTIMO HOMBRE", 18, fill="#e8e8e4")
        # cuerpo musculoso
        p.rect(590, 300, 710, 420, g, radius=40)
        for side in (-1, 1):
            p.ellipse(650 + side * 85, 330, 40, 36, g)
            p.line([(650 + side * 85, 330), (650 + side * 120, 250)], g, 30)
            p.circle(650 + side * 120, 240, 22, g)
            p.line([(650 + side * 25, 420), (650 + side * 30, 500)], g, 30)
        p.circle(650, 240, 50, g)
        for i in range(6):
            p.circle(610 + i * 16, 195, 14, gd)
        for side in (-1, 1):
            p.circle(650 + side * 18, 235, 6, gd)
        p.arc(650, 255, 16, 8, 20, 160, gd, 4)
        if self.mode == "compare":
            you(p, 900, 640, 1.0, eyes="smirk", look=(-1, -0.6), arms="hold")
            for i in range(3):
                woman(p, 200 + i * 110, 640, i + 1, 0.85, eyes="happy", mouth="smile", look=(1, -0.5))
        else:
            k = ease(seg(u, 0.1, 0.4))
            if k < 1:
                p.rect(560, 160 - 300 * k, 740, 500 - 300 * k, "#b05a4f", radius=10)

    def camera(self, t, u):
        return dict(zoom=lerp(1.1, 1.2, u), cx=650, cy=380)

    def cues(self):
        return [("whoosh", 0.1 * self.dur), ("sparkle", 0.35 * self.dur)] if self.mode != "compare" else []


class Park(Scene):
    """El banco del parque. mode: alone, sit (ella se sienta), talk, laugh."""

    def background(self, p):
        park_bg(p)

    def draw(self, p, t, u):
        m = self.mode
        p.rect(400, 560, 880, 580, "#8a5a3a", radius=6)
        p.rect(400, 500, 880, 520, "#8a5a3a", radius=6)
        for x in (430, 850):
            p.line([(x, 580), (x, 640)], "#5a3f36", 10)
        you(p, 540, 640, 1.0, sit=True, eyes="sleepy" if m == "alone" else ("happy" if m in ("talk", "laugh") else "wide"),
            mouth="smile" if m in ("talk", "laugh") else None, look=(1, 0) if m != "alone" else (0, 0.4))
        if m == "sit":
            x = lerp(1300, 740, ease(seg(u, 0.0, 0.45)))
            crush(p, x, 640 if u > 0.45 else 650, 1.0, sit=u > 0.45, phase=t * 5 if u < 0.45 else None,
                  eyes="happy", mouth="smile", look=(-1, 0))
        elif m in ("talk", "laugh"):
            crush(p, 740, 640, 1.0, sit=True, eyes="happy", mouth="o" if m == "laugh" and (t * 4) % 1 < 0.5 else "smile",
                  look=(-1, 0))
            for j in range(2):
                ph = (t * 0.5 + j / 2) % 1
                heart(p, 640 + j * 20, 380 - ph * 100, 10 * (1 - ph) + 3)

    def camera(self, t, u):
        return dict(zoom=lerp(1.2, 1.3, u), cx=640, cy=450)

    def cues(self):
        return [("birds", 0.0)]
