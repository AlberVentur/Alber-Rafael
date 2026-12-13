"""
Escenas de «¿Y si le pidieras a tu crush que fuera tu novia en medio de una fiesta?».

La sala de la fiesta (luces de colores, bola disco, gente bailando, mesa del DJ),
el cartel y su preparación.
"""
import math

from src.character import draw_character, draw_head
from src.scenes import props
from src.scenes.base import Scene, clamp, ease, lerp, seg
from src.scenes.crush import BGS, PINK, heart
from src.scenes.day import ORANGE, NAVY, bubble, music_notes, tono
from src.scenes.see import headphones

PARTY_SHIRT, STAINED, MY_PANTS = "#4f6f9a", "#6e5a80", "#3a4252"
DRESS, DRESS_LEGS = "#a8505f", "#2f2f3a"
CROWD = [  # (x, fila, camiseta, pelo)
    (90, 0, "#7d8c6a", "short"), (200, 0, "#c9a27a", "long"), (330, 0, "#8a6aa8", "curly"),
    (460, 0, "#b5735a", "short"), (820, 0, "#5f8a6a", "long"), (940, 0, "#d1a24a", "short"),
    (1060, 0, "#6b7280", "curly"), (1190, 0, "#b05a4f", "long"),
    (60, 1, "#9fb7c9", "long"), (190, 1, "#e0c15a", "curly"), (1080, 1, "#c98a9a", "short"),
    (1220, 1, "#8fae83", "long"),
]
AFTER_SPILL = {"spill", "wrong_song", "dj_sorry", "lights_off", "mic", "stare", "speech", "ask",
               "silence", "her_walk", "cheer", "dj_cry", "slow", "tono_mic", "tono_silence"}


def me(p, x, y, s=1.0, stained=False, **kw):
    kw.setdefault("hair", "curly")
    h = draw_character(p, x, y, s, shirt=STAINED if stained else PARTY_SHIRT, pants=MY_PANTS, **kw)
    if stained:
        sh_y = y - (137 if kw.get("sit") else 180) * s
        for dx, dy, r in ((-8, 30, 14), (10, 52, 10), (-14, 66, 8)):
            p.circle(x + dx * s, sh_y + dy * s, r * s, "#8a4a6a")
    return h


def her(p, x, y, s=1.0, **kw):
    kw.setdefault("hair", "long")
    h = draw_character(p, x, y, s, shirt=DRESS, pants=DRESS_LEGS, **kw)
    hip = y - 105 * s
    p.poly([(x - 30 * s, hip - 14 * s), (x + 30 * s, hip - 14 * s), (x + 44 * s, hip + 34 * s),
            (x - 44 * s, hip + 34 * s)], DRESS)                              # falda
    for side in (-1, 1):                                                  # tenis blancos
        p.ellipse(x + side * 11 * s + 7 * s, y, 13 * s, 6 * s, "#f2f2f2")
    return h


def party_bg(p):
    p.vgradient(0, 0, 1280, 520, "#2a2440", "#3a2e4a", 20)
    p.rect(0, 520, 1280, 720, "#3a2e2a")
    for x in range(0, 1280, 140):
        p.line([(x, 520), (x - 60, 720)], "#33282a", 3, rounded=False)
    p.rect(0, 505, 1280, 522, "#2e2536")
    for i in range(26):                                                  # guirnalda de focos
        x = i * 52 + 10
        y = 40 + 18 * math.sin(i * 0.9)
        p.circle(x, y, 7, ["#e0c15a", PINK, "#8fb3d9", "#9cc29a"][i % 4])
    p.line([(640, 0), (640, 50)], "#6b6b72", 3)
    p.circle(640, 72, 24, "#9aa1aa")                                      # bola disco
    for k in range(-2, 3):
        p.line([(620, 72 + k * 8), (660, 72 + k * 8)], "#6b7280", 2, rounded=False)
    # mesa de bocadillos con ponche (izquierda)
    p.rect(30, 470, 320, 490, "#e8e4dc", radius=4)
    p.rect(40, 490, 310, 560, "#d8d2c8")
    p.ellipse(110, 458, 48, 16, "#b0506a")
    p.rect(62, 458, 158, 472, "#b0506a", radius=8)
    for i in range(5):
        p.circle(210 + i * 18, 462, 8, "#d1a24a")
    # pancarta de cumpleaños
    p.rect(820, 120, 1220, 170, "#4a3a58", radius=6)
    p.text(1020, 145, "¡FELIZ CUMPLE, VALE!", 22, fill="#e0c15a")


def _register():
    BGS.setdefault("party", party_bg)


_register()


def beams(p, t, speed=1.0, dim=False):
    cols = ["#3a3358", "#33405a", "#46344e", "#3a4a48"] if not dim else ["#302a46", "#2d3348", "#36303f", "#2f3a3c"]
    for i, c in enumerate(cols):
        a = math.sin(t * 0.7 * speed + i * 1.6) * 0.9
        bx = 640 + math.tan(a) * 380
        p.poly([(640, 80), (bx - 90, 520), (bx + 90, 520)], c)


def dj_table(p, t, mode):
    dancing = mode not in ("dj_sorry", "tono_mic", "tono_silence", "lights_off")
    if mode not in ("tono_mic", "tono_silence"):
        bob = abs(math.sin(t * 5)) * 6 if dancing else 0
        e = dict(eyes="happy", mouth="smile")
        if mode == "dj_sorry":
            e = dict(eyes="wide", brows=True, mouth="o", look=(-1, 0))
        elif mode == "dj":
            e = dict(eyes="smirk", mouth="smile", look=(-1, 0))
        tono(p, 1110, 600 - bob, 0.85, headband=None, arms="up" if mode == "dj" else "hold", **e)
        headphones(p, 1110, 600 - bob - (180 + 46 * 0.85) * 0.85, 46 * 0.85)
        if mode == "dj_cry":
            hy = 600 - (180 + 46 * 0.85) * 0.85
            for i in range(2):
                ph = (t * 1.4 + i / 2) % 1
                for side in (-1, 1):
                    p.circle(1110 + side * 16, hy + 10 + ph * 40, 4, "#8ec5e8")
    p.rect(990, 470, 1240, 490, "#2a2a30", radius=4)
    p.rect(1000, 490, 1230, 560, "#1f1f24")
    for x in (1030, 1200):
        p.rect(x - 28, 400, x + 28, 470, "#1a1a1e", radius=6)
        pulse = 1 + 0.12 * abs(math.sin(t * 6)) if dancing else 1
        p.circle(x, 445, 18 * pulse, "#3a3a42")
        p.circle(x, 445, 7, "#5a5a62")
    p.rect(1080, 452, 1140, 470, "#9aa1aa", radius=3)


class PartyRoom(Scene):
    """
    La fiesta. mode: arrive, dj, search, find, her_close, wave, spill, wrong_song,
    dj_sorry, lights_off, mic, stare, speech, ask, silence, her_walk, cheer, dj_cry,
    slow, tono_mic, tono_silence.
    """

    def background(self, p):
        party_bg(p)

    # -- multitud --------------------------------------------------------------
    def crowd(self, p, t, row, target=None):
        m = self.mode
        for i, (x, r, shirt, hair) in enumerate(CROWD):
            if r != row:
                continue
            y, s = (600, 0.72) if row == 0 else (760, 1.0)
            kw = dict(shirt=shirt, pants="#3a3a44", hair=hair)
            if target is not None:
                kw.update(eyes="wide" if m in ("silence", "stare", "tono_silence") else "open",
                          look=(clamp((target - x) / 300, -1, 1), -0.2))
                if m == "cheer":
                    kw.update(eyes="happy", mouth="smile", arms="up")
                draw_character(p, x, y - (abs(math.sin(t * 7 + i)) * 8 if m == "cheer" else 0), s, **kw)
                continue
            if m == "wrong_song":
                kw.update(arms="up" if (t * 4 + i * 0.5) % 1 < 0.5 else "hold", eyes="happy", mouth="o")
                draw_character(p, x, y - abs(math.sin(t * 8 + i)) * 6, s, **kw)
                continue
            if m == "slow":
                kw.update(eyes="closed", mouth="smile")
                draw_character(p, x + math.sin(t * 1.5 + i) * 6, y, s, **kw)
                continue
            bob = abs(math.sin(t * 5 + i * 0.8)) * 8
            kw.update(eyes="happy" if (t + i) % 3 < 1.5 else "open", mouth="smile",
                      arms="up" if (t * 1.2 + i * 0.37) % 1 < 0.3 else None)
            draw_character(p, x, y - bob, s, **kw)

    def draw(self, p, t, u):
        m = self.mode
        if m == "lights_off":
            p.rect(0, 0, 1280, 720, "#0b0a12")
            for i, (x, r, _, _) in enumerate(CROWD + [(640, 0, None, None), (1110, 0, None, None)]):
                y, s = (600, 0.72) if r == 0 else (760, 1.0)
                hy = y - (180 + 46 * 0.85) * s + 46 * s * 0.08
                if (t * 0.9 + i * 0.13) % 1 < 0.93:
                    for side in (-1, 1):
                        p.ellipse(x + side * 46 * s * 0.36, hy, 46 * s * 0.2, 46 * s * 0.27, "#ffffff")
                        p.circle(x + side * 46 * s * 0.36 + math.sin(t + i) * 3, hy, 46 * s * 0.1, "#000000")
            if u > 0.4:
                p.text(1110, 330, "¡Ups!", 28, fill="#e8e8e4")
            return
        spot = m in ("mic", "stare", "speech", "ask", "silence", "her_walk", "tono_mic", "tono_silence")
        beams(p, t, speed=0.4 if m == "slow" else 1.0, dim=spot or m == "slow")
        if spot:
            p.poly([(600, 0), (680, 0), (760, 690), (520, 690)], "#4e4562")
            p.ellipse(640, 690, 140, 26, "#5a5070")
        target = 640 if spot or m == "cheer" else None
        self.crowd(p, t, 0, target)
        stained = m in AFTER_SPILL
        # mesa del DJ (Toño)
        if m not in ("her_close",):
            dj_table(p, t, m)
        # ---- protagonistas
        if m == "arrive":
            x = lerp(-40, 560, ease(seg(u, 0.0, 0.6)))
            me(p, x, 680, 1.0, phase=t * 6 if u < 0.6 else None, eyes="wide" if u > 0.6 else "open",
               look=(1, 0), brows=u > 0.6)
        elif m == "dj":
            me(p, 600, 680, 1.0, eyes="smirk", mouth="smile", look=(1, 0))
        elif m == "search":
            x = lerp(760, 520, ease(u))
            look = (math.sin(t * 2.5), -0.1)
            me(p, x, 680, 1.0, phase=t * 4, eyes="open", look=look)
            if u > 0.3:
                bubble(p, x + 20, 300, "¿Dónde está?", 20, tail=(0, 40))
        elif m in ("find", "wave"):
            her(p, 250, 650, 0.95, eyes="happy", mouth="smile",
                arms="up" if m == "wave" and u < 0.5 and (t * 2) % 1 < 0.5 else "hold", look=(1, 0))
            up = m == "wave" and u >= 0.45
            me(p, 760, 680, 1.0, eyes="happy" if up else "wide", mouth="smile" if up else None,
               arms="up" if up and (t * 3) % 1 < 0.5 else None, look=(-1, 0), brows=not up)
            if m == "find":
                heart(p, 760, 360, 14 + 8 * abs(math.sin(t * 9)))
        elif m == "her_close":
            her(p, 640, 900, 1.9, eyes="happy" if (t % 2.5) < 1.6 else "open", mouth="smile",
                look=(0.6, 0))
            for i in range(6):
                ph = (t * 0.7 + i / 6) % 1
                r = 6 * math.sin(ph * math.pi)
                sx, sy = 520 + i * 48, 220 + (i % 2) * 50
                p.poly([(sx, sy - r * 2), (sx + r * 0.5, sy), (sx, sy + r * 2), (sx - r * 0.5, sy)], "#f3e3a8")
        elif m == "spill":
            hit = u > 0.25
            me(p, 560, 680, 1.0, stained=hit, eyes="wide" if hit else "happy", brows=hit,
               mouth="o" if hit else "smile", look=(0, 0.6) if hit else (-1, 0))
            k = ease(seg(u, 0.15, 0.3))
            draw_character(p, lerp(820, 650, k), 680, 0.95, shirt="#b5735a", pants="#3a3a44", hair="short",
                           phase=t * 6, eyes="wide", look=(-1, 0))
            if 0.2 < u < 0.45:
                for i in range(10):
                    a = i * 0.6
                    rr = 40 + (u - 0.2) * 300
                    p.circle(560 + math.cos(a) * rr * 0.6, 520 + math.sin(a) * rr * 0.3 - 40, 7, "#8a4a6a")
            if hit:
                p.rect(640, 560, 700, 640, "#d8c8a8", radius=4)
                p.circle(665, 590, 14, "#c46a8a")
        elif m == "wrong_song":
            me(p, 560, 680, 1.0, stained=True, eyes="wide", brows=True, mouth="o", look=(1, -0.3))
            if (t * 2) % 1 < 0.6:
                p.text(640, 240, "♪ pío, pío, pío ♪", 34, fill="#e0c15a", stroke=4, stroke_fill="#2a2440")
        elif m == "dj_sorry":
            me(p, 560, 680, 1.0, stained=True, eyes="wide", look=(1, -0.3))
            if u > 0.15:
                bubble(p, 1030, 290, "¡Perdón!", 24, tail=(40, 40))
        elif m in ("mic", "stare", "speech", "ask", "silence", "her_walk"):
            p.rect(605, 600, 675, 620, "#7d6247", radius=4)                   # silla
            for x in (612, 668):
                p.line([(x, 620), (x, 690)], "#6b5a48", 7)
            talking = m in ("speech", "ask") and (t * 4) % 1 < 0.5
            e = dict(eyes="wide", brows=True)
            if m == "speech":
                e = dict(eyes="open", look=(-0.5, 0), mouth="o" if talking else None)
            elif m == "ask":
                e = dict(eyes="happy" if u > 0.5 else "open", mouth="o" if talking else "smile")
            elif m == "her_walk":
                e = dict(eyes="wide", look=(-1, 0))
            h = me(p, 640, 600, 0.95, stained=True, arms="hold", **e)
            p.rect(h["R"][0] - 4, h["R"][1] - 30, h["R"][0] + 4, h["R"][1], "#2a2a30")   # micrófono
            p.circle(h["R"][0], h["R"][1] - 32, 8, "#5a5a62")
            if m in ("speech", "ask", "her_walk"):
                p.rect(560, 470, 700, 540, "#d8c8a8", radius=4)               # cartel manchado
                p.text(615, 495, "¿QUIERES SER", 11, fill="#2a3456")
                p.text(605, 518, "MI NOV", 12, fill="#2a3456")
                p.circle(665, 518, 18, "#c46a8a")
            if m == "mic" and u > 0.2 and (t * 10) % 1 < 0.6:
                p.text(760, 300, "¡IIIIIIIIII!", 30, fill="#e8e8e4", stroke=3, stroke_fill="#2a2440")
            if m == "speech":
                hy = 600 - (180 + 46 * 0.85) * 0.95
                for i in range(2):
                    ph = (t * 1.2 + i / 2) % 1
                    p.poly([(690, hy - 20 + ph * 50), (694, hy - 10 + ph * 50), (686, hy - 10 + ph * 50)], "#8ec5e8")
            if m == "ask" and u > 0.15:
                bubble(p, 860, 250, "¿Quieres ser mi novia?", 22, tail=(-80, 40))
            if m == "silence" and u > 0.3:
                p.text(1000 + math.sin(t * 20) * 3, 650, "cri, cri", 24, fill="#9cc29a")
            if m == "her_walk":
                her(p, lerp(240, 520, ease(seg(u, 0.05, 0.85))), 680, 0.95,
                    phase=t * 5 if u < 0.85 else None, eyes="open", look=(1, -0.3), mouth="smile" if u > 0.8 else None)
        elif m == "cheer":
            me(p, 590, 680, 1.0, stained=True, arms="up", eyes="happy", mouth="smile")
            her(p, 700, 680, 0.95, arms="up", eyes="happy", mouth="smile")
            cols = ["#e0c15a", PINK, "#8fb3d9", "#9cc29a", "#e8e8e4"]
            for i in range(70):
                ph = (t * 0.35 + (i * 0.137) % 1) % 1
                cx = (i * 97 + math.sin(t * 2 + i) * 20) % 1280
                cy = ph * 760 - 30
                a = t * 3 + i
                p.poly([(cx + math.cos(a) * 7, cy + math.sin(a) * 4), (cx - math.sin(a) * 4, cy + math.cos(a) * 7),
                        (cx - math.cos(a) * 7, cy - math.sin(a) * 4), (cx + math.sin(a) * 4, cy - math.cos(a) * 7)],
                       cols[i % 5])
        elif m == "dj_cry":
            me(p, 590, 680, 1.0, stained=True, eyes="happy", mouth="smile", look=(1, 0))
            her(p, 700, 680, 0.95, eyes="happy", mouth="smile", look=(1, 0))
            music_notes(p, 1100, 360, t, n=3)
        elif m == "slow":
            sway = math.sin(t * 1.5) * 10
            me(p, 600 + sway, 680, 1.0, stained=True, arms="hold", eyes="happy", mouth="smile", look=(1, 0))
            her(p, 680 + sway, 680, 0.95, arms="hold", eyes="closed" if u > 0.5 else "happy", mouth="smile")
            for i in range(4):
                ph = (t * 0.4 + i / 4) % 1
                heart(p, 600 + i * 30, 380 - ph * 150, 10 * (1 - ph) + 3)
        elif m in ("tono_mic", "tono_silence"):
            p.rect(605, 600, 675, 620, "#7d6247", radius=4)
            for x in (612, 668):
                p.line([(x, 620), (x, 690)], "#6b5a48", 7)
            sad = m == "tono_silence"
            h = tono(p, 640, 600, 0.95, headband=None, arms="hold",
                     eyes="sleepy" if sad else "happy", mouth=None if sad else "smile")
            p.rect(h["R"][0] - 4, h["R"][1] - 30, h["R"][0] + 4, h["R"][1], "#2a2a30")
            p.circle(h["R"][0], h["R"][1] - 32, 8, "#5a5a62")
            if not sad and u > 0.15:
                bubble(p, 860, 250, "¿Alguien quiere ser MI novia?", 20, tail=(-80, 40))
            if sad and u > 0.25:
                p.text(1000 + math.sin(t * 20) * 3, 650, "cri, cri", 26, fill="#9cc29a")
        self.crowd(p, t, 1, target)

    def camera(self, t, u):
        m = self.mode
        if m == "her_close":
            return dict(zoom=lerp(1.0, 1.06, u))
        if m in ("find", "wave"):
            return dict(zoom=1.15, cx=520, cy=390)
        if m in ("dj", "dj_sorry", "dj_cry"):
            return dict(zoom=lerp(1.25, 1.32, u), cx=900, cy=380)
        if m in ("mic", "speech", "ask"):
            return dict(zoom=lerp(1.3, 1.5, ease(u)), cx=640, cy=420)
        if m in ("stare", "silence", "tono_silence"):
            return dict(zoom=lerp(1.0, 1.08, u), cx=640, cy=380)
        if m == "spill":
            sh = (math.sin(t * 50) * 4, 0) if 0.25 < u < 0.4 else (0, 0)
            return dict(zoom=1.35, cx=600, cy=420, shake=sh)
        if m == "slow":
            return dict(zoom=lerp(1.25, 1.45, u), cx=640, cy=420)
        return dict(zoom=lerp(1.03, 1.1, u), cx=640, cy=380)

    def cues(self):
        m = self.mode
        if m == "arrive":
            return [("whoosh", 0.0)] + [("step", k * 0.42) for k in range(int(0.6 * self.dur / 0.42))]
        if m == "spill":
            return [("whoosh", 0.15 * self.dur), ("pop", 0.25 * self.dur)]
        if m == "wrong_song":
            return [("ding", k * 0.5) for k in range(int(self.dur / 0.5))]
        if m == "lights_off":
            return [("lock", 0.0)]
        if m == "mic":
            return [("buzz", 0.2 * self.dur), ("buzz", 0.35 * self.dur)]
        if m in ("silence", "tono_silence"):
            return [("crickets", 0.25 * self.dur)]
        if m in ("ask", "dj_sorry", "search"):
            return [("pop", 0.15 * self.dur)]
        if m == "cheer":
            return [("sparkle", 0.0), ("sparkle", 0.4 * self.dur), ("pop", 0.1), ("pop", 0.5)]
        if m == "her_walk":
            return [("step", 0.05 * self.dur + k * 0.5) for k in range(int(0.8 * self.dur / 0.5))]
        if m == "find":
            return [("sparkle", 0.2 * self.dur)]
        return []


class Sign(Scene):
    """El cartel en primer plano. mode: clean, wet (manchado de ponche), her (la hoja de ella)."""
    bg_color = "#3a2e2a"

    def background(self, p):
        p.rect(0, 0, 1280, 720, "#5a4636")
        for y in range(0, 720, 90):
            p.line([(0, y), (1280, y + 20)], "#4e3c2e", 4, rounded=False)

    def draw(self, p, t, u):
        if self.mode == "her":
            p.rect(250, 60, 1030, 680, "#f6f3ea", radius=6)
            for y in range(130, 680, 46):
                p.line([(260, y), (1020, y)], "#d6dfe6", 2, rounded=False)
            p.line([(330, 60), (330, 680)], "#e3b2b2", 2, rounded=False)
            for x, y in ((300, 60), (300, 680), (1000, 60), (1000, 680)):
                p.line([(x - 20, y), (x + 20, y)], "#d8d2c8", 2)
            k = ease(seg(u, 0.1, 0.5))
            txt = "¿Quieres ser mi novio?"
            n = int(len(txt) * k)
            p.text(660, 330, txt[:n], 50, fill="#8a3a5a")
            if u > 0.55:
                heart(p, 660, 470, 40 + 4 * math.sin(t * 6))
            return
        p.rect(140, 90, 1140, 640, "#d8c8a8", radius=8)
        p.rect(160, 110, 1120, 620, "#e2d4b6", radius=6)
        p.text(640, 260, "¿QUIERES SER", 86, fill="#2a3456")
        if self.mode == "wet":
            p.text(520, 420, "MI NOV", 86, fill="#2a3456")
            p.circle(860, 430, 110, "#c46a8a")
            p.circle(800, 470, 70, "#b85f80")
            for i in range(6):
                x = 700 + i * 50
                L = 80 + (i * 37) % 90 + 40 * ease(u)
                p.line([(x, 480), (x, 480 + L)], "#c46a8a", 12)
                p.circle(x, 480 + L, 10, "#c46a8a")
        else:
            p.text(640, 420, "MI NOVIA?", 86, fill="#2a3456")
            heart(p, 640, 540, 34)
            for i in range(12):
                k = 0.5 + 0.5 * math.sin(t * 4 + i * 1.3)
                sx, sy = 200 + (i * 173) % 880, 140 + (i * 97) % 460
                r = 6 * k
                p.poly([(sx, sy - r * 2), (sx + r * 0.5, sy), (sx, sy + r * 2), (sx - r * 0.5, sy)], "#e0c15a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.06, u))

    def cues(self):
        if self.mode == "wet":
            return [("pop", 0.1)]
        return [("sparkle", 0.2 * self.dur)]


class SignMaking(Scene):
    """Haces el cartel en el piso del cuarto; mode=glitter: brillantina por todos lados."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        glitter = self.mode == "glitter"
        p.poly([(380, 640), (900, 640), (960, 720), (320, 720)], "#d8c8a8")      # cartulina en el piso
        n = int(clamp(u * 1.3) * 12) if not glitter else 12
        p.text(640, 680, "¿QUIERES SER MI NOVIA?"[: n * 2], 26, fill="#2a3456")
        h = me(p, 640, 660, 1.1, sit=True, arms="hold",
               eyes="happy" if glitter else "open", mouth="smile" if glitter else None,
               look=(0, 1) if not glitter else (0, 0), blink=0 if glitter else self.blink_at(t, 2.2))
        if not glitter:
            px = h["R"][0] + math.sin(t * 8) * 10
            p.line([(px, h["R"][1]), (px + 10, h["R"][1] + 40)], "#b05a4f", 6)
        cols = ["#e0c15a", PINK, "#8fb3d9", "#9cc29a"]
        count = 50 if glitter else int(u * 25)
        for i in range(count):
            gx = (i * 131 + math.sin(t + i) * 6) % 1280
            gy = (i * 59) % 720
            if glitter or gy > 560:
                r = 2.5 + 2 * abs(math.sin(t * 5 + i))
                p.circle(gx, gy, r, cols[i % 4])
        if glitter:
            hy = 660 - (137 + 46 * 0.85) * 1.1
            for i in range(14):
                a = i * 0.45
                p.circle(640 + math.cos(a) * 40, hy - 30 + math.sin(a) * 18, 3, cols[i % 4])

    def camera(self, t, u):
        return dict(zoom=lerp(1.15, 1.25, u), cx=640, cy=430)

    def cues(self):
        if self.mode == "glitter":
            return [("sparkle", 0.1), ("sparkle", 0.5 * self.dur)]
        return [("tick", k * 0.6) for k in range(int(self.dur / 0.6))]
