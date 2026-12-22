"""
Escenas de «¿Y si tu crush te dice que vayas a su casa a estudiar?».

StudyDoor: la fachada de su casa de día (su mamá abre, ella te jala adentro, despedida).
StudyRoom: su cuarto con el escritorio; los dos estudian (y pasan muchas cosas).
Notebook: primer plano del cuaderno (ejercicios, química y la nota final).
"""
import math

from src.character import draw_character, draw_head
from src.scenes import props
from src.scenes.base import Scene, back_out, clamp, ease, lerp, seg, spring
from src.scenes.crush import crush, heart
from src.scenes.day import bubble, you

MOM_TOP, MOM_PANTS = "#5f7f74", "#4a4f63"
KID_TOP = "#c9874e"
WALL, WALL_D = "#5a5470", "#47425c"
DESK, DESK_D = "#8a6248", "#6c4a36"
SEAT_Y = 575
BOOK_COLS = ("#b05a4f", "#5f8a6a", "#4f6382", "#c9a04a", "#8a6aa8", "#c9784a", "#6a8a9a")


def mom(p, x, y, s=1.0, **kw):
    """Su mamá: pelo largo con chongo arriba."""
    kw.setdefault("hair", "long")
    h = draw_character(p, x, y, s * 1.08, shirt=MOM_TOP, pants=MOM_PANTS, **kw)
    sh_y = y - 180 * s * 1.08
    r = 46 * s * 1.08
    p.circle(x, sh_y - r * 0.85 - r * 1.05, r * 0.42, "#2b2320")          # chongo
    return h


def kid(p, x, y, s=1.0, **kw):
    """Su hermanito (Mateo)."""
    kw.setdefault("hair", "short")
    return draw_character(p, x, y, s * 0.72, shirt=KID_TOP, pants="#4f6382", **kw)


def cookies(p, x, y, s=1.0):
    p.ellipse(x, y, 70 * s, 16 * s, "#d9d2c4")
    for i in range(5):
        p.circle(x - 44 * s + i * 22 * s, y - 8 * s, 13 * s, "#c9935a")
        p.circle(x - 46 * s + i * 22 * s, y - 11 * s, 2.5 * s, "#4a2f22")


def tablet(p, x, y, t, rec=True, s=1.0):
    p.rect(x - 34 * s, y - 24 * s, x + 34 * s, y + 24 * s, "#1b1b1f", radius=6)
    p.rect(x - 28 * s, y - 18 * s, x + 28 * s, y + 18 * s, "#3c4a66", radius=3)
    if rec and (t * 2) % 1 < 0.6:
        p.circle(x + 18 * s, y - 9 * s, 5 * s, "#e04a4a")


def books_pile(p, x, y, n, k=1.0):
    """Montaña de libros que crece (k = 0..1)."""
    shown = int(n * k + 0.999) if k > 0 else 0
    for i in range(shown):
        w = 150 - (i * 17) % 40
        off = ((i * 37) % 30) - 15
        yy = y - i * 22
        p.rect(x - w / 2 + off, yy - 22, x + w / 2 + off, yy, BOOK_COLS[i % len(BOOK_COLS)], radius=3)
        p.rect(x - w / 2 + off + 6, yy - 16, x + w / 2 + off - 6, yy - 12, "#e8e2d4")


def heartbeat(p, x, y, t, s=1.0):
    k = 1 + 0.25 * abs(math.sin(t * 7))
    heart(p, x, y, 14 * s * k)


def sweat(p, x, y, t, n=2, spread=60):
    for i in range(n):
        ph = (t * 1.3 + i / n) % 1
        p.ellipse(x + (i - (n - 1) / 2) * spread, y + ph * 50, 7, 11, "#8fd0f0")


def her_room(p, sunset=False):
    p.vgradient(0, 0, 1280, 560, WALL, WALL_D, 24)
    for i in range(0, 1280, 64):                                            # papel tapiz de rayas
        p.rect(i, 0, i + 6, 560, "#57516c")
    # ventana
    sky0, sky1 = ("#e08a5a", "#f2c290") if sunset else ("#8fb0d0", "#d8e2e8")
    p.rect(380, 70, 700, 300, "#3a3448")
    p.vgradient(392, 82, 688, 288, sky0, sky1, 20)
    if sunset:
        p.circle(560, 250, 40, "#f6d6a0")
    else:
        for cx, cy in ((470, 140), (600, 180)):
            for dx, r in ((0, 18), (20, 24), (44, 16)):
                p.circle(cx + dx, cy, r, "#eef1f4")
    p.rect(536, 70, 544, 300, "#3a3448")
    p.rect(380, 182, 700, 190, "#3a3448")
    p.rect(360, 60, 400, 330, "#b98a9a", radius=8)                          # cortinas
    p.rect(680, 60, 720, 330, "#b98a9a", radius=8)
    # pósters y repisa
    p.rect(110, 90, 230, 250, "#c9a04a", radius=4)
    p.circle(170, 150, 34, "#e8d6a8")
    p.rect(250, 120, 330, 220, "#8a6aa8", radius=4)
    p.rect(780, 140, 960, 152, "#6c4a36")
    for i in range(7):
        p.rect(790 + i * 22, 92 + (i % 3) * 6, 808 + i * 22, 140, BOOK_COLS[i % len(BOOK_COLS)], radius=2)
    p.circle(940, 118, 18, "#5f8a6a")
    # puerta
    p.rect(1060, 150, 1230, 560, "#3a3448")
    p.rect(1070, 160, 1220, 560, "#d9cfc2")
    p.circle(1090, 370, 8, "#c9a04a")
    # piso y cama
    props.wood_floor(p, 560)
    p.rect(20, 360, 330, 560, "#6a5a7a", radius=14)                          # cama
    p.rect(20, 330, 60, 560, "#4a3a58", radius=8)
    p.rect(60, 390, 330, 470, "#c9a8b8", radius=14)
    p.ellipse(120, 385, 50, 22, "#eee8ee")
    p.rect(30, 470, 330, 500, "#4a3a58")
    if sunset:
        p.poly([(392, 300), (688, 300), (900, 600), (300, 600)], "#6a5266")


def desk_front(p, items=True):
    p.rect(250, 505, 1030, 530, DESK, radius=6)
    p.rect(270, 530, 1010, 720, DESK_D)
    p.rect(290, 550, 620, 630, "#7a5640", radius=6)
    p.rect(660, 550, 990, 630, "#7a5640", radius=6)
    p.circle(455, 590, 6, "#c9a04a")
    p.circle(825, 590, 6, "#c9a04a")
    if items:
        p.rect(300, 470, 440, 505, BOOK_COLS[0], radius=3)
        p.rect(310, 445, 430, 470, BOOK_COLS[2], radius=3)
        p.rect(880, 480, 1000, 505, BOOK_COLS[3], radius=3)
        p.ellipse(960, 470, 18, 10, "#d9d2c4")                               # taza
        p.rect(942, 440, 978, 472, "#d9d2c4", radius=6)


def notebook_on_desk(p, x, y, k=1.0):
    p.poly([(x - 80, y), (x + 80, y), (x + 70, y - 22 * k), (x - 70, y - 22 * k)], "#f2efe6")
    p.line([(x, y), (x, y - 22 * k)], "#c9c2b0", 2)


class StudyDoor(Scene):
    """Fachada de día. mode: ring, mom, her, bye (atardecer; opts say)."""
    PUNCH_MODES = ("mom",)

    def focus(self):
        return (760, 360)

    def background(self, p):
        sunset = self.mode == "bye"
        if sunset:
            p.vgradient(0, 0, 1280, 560, "#c47a62", "#f0c098", 24)
        else:
            p.vgradient(0, 0, 1280, 560, "#7d9cc0", "#d2dfe8", 24)
            for cx, cy in ((180, 110), (1050, 80)):
                for dx, r in ((0, 22), (26, 30), (56, 20)):
                    p.circle(cx + dx, cy, r, "#eef1f4")
        p.rect(0, 560, 1280, 720, "#7a8a6a" if not sunset else "#6a6a5a")
        p.rect(0, 590, 1280, 720, "#8a8a86")
        p.poly([(380, 230), (820, 40), (1260, 230)], "#6a4a52")
        p.rect(420, 230, 1220, 560, "#c9b8a2" if not sunset else "#b89a88")
        for wx in (480, 1040):
            p.rect(wx, 300, wx + 130, 420, "#3a4458", outline="#efe8dc", width=6)
            p.rect(wx + 62, 300, wx + 68, 420, "#efe8dc")
        p.rect(700, 290, 860, 560, "#4a3a36")                               # marco de puerta
        p.rect(560, 470, 640, 560, "#5f8a6a", radius=30)                     # arbusto
        p.circle(890, 360, 10, "#e8e2d4")                                    # timbre

    def draw(self, p, t, u):
        m = self.mode
        open_k = 1.0 if m in ("her", "bye") else ease(seg(u, 0.1, 0.25)) if m == "mom" else 0.0
        if m == "ring":
            open_k = 0.0
        # puerta (se abre hacia adentro)
        p.rect(708, 298, 852, 560, "#2a2224")
        if open_k < 1:
            p.rect(708, 298, 852 - 120 * open_k, 560, "#8a5a44")
            p.circle(830 - 120 * open_k, 430, 7, "#c9a04a")
        else:
            p.rect(708, 298, 730, 560, "#8a5a44")
        if m == "ring":
            x = lerp(200, 560, ease(seg(u, 0.0, 0.5)))
            h = you(p, x, 640, 1.0, phase=t * 4 if u < 0.5 else None, look=(1, 0),
                    eyes="open", blink=self.blink_at(t, 2.4), breath=math.sin(t * 2.6) * 2)
            for i in range(3):                                               # nube de perfume
                a = (t * 0.6 + i / 3) % 1
                p.circle(x - 40 + i * 30, 380 - a * 80, 10 + a * 18, "#8fae8a" if a < 0.7 else "#a8bca2")
            if u > 0.55:
                k = spring(t - 0.55 * self.dur, 12, 6)
                p.text(860, 240, "DING DONG", 36 * max(0.3, k), fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            return
        if m == "mom":
            you(p, 560, 640, 1.0, look=(1, 0), eyes="wide" if u > 0.25 else "open", brows=u > 0.25,
                mouth="o" if u > 0.25 else None, breath=math.sin(t * 2.6) * 2)
            if open_k > 0.3:
                sniff = math.sin(t * 9) * 3 if 0.45 < u < 0.7 else 0
                mom(p, 790, 640, 1.0, look=(-1, 0), eyes="smirk" if u > 0.45 else "open",
                    brows=u > 0.7, head_off=(sniff, 0))
                if u > 0.7:
                    p.text(860, 170 + 4 * math.sin(t * 5), "¿…?", 40, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            for i in range(3):
                a = (t * 0.6 + i / 3) % 1
                p.circle(520 + i * 30, 380 - a * 80, 10 + a * 18, "#8fae8a")
            return
        if m == "her":
            k = ease(seg(u, 0.35, 0.8))
            mom(p, 940, 640, 0.95, look=(-1, 0), eyes="smirk", brows=True)
            hx = lerp(560, 760, k)
            crush(p, lerp(780, 860, k), 640, 1.0, look=(-1, 0), eyes="happy", mouth="smile",
                  arms="up" if u < 0.35 else "hold", phase=t * 4 if 0.35 < u < 0.8 else None)
            you(p, hx, 640, 1.0, look=(1, 0), eyes="wide" if u > 0.35 else "open", mouth="smile",
                phase=t * 5 if 0.35 < u < 0.8 else None)
            return
        # bye
        crush(p, 790, 640, 1.0, look=(-1, 0), eyes="happy", mouth="smile",
              arms="up" if (t * 1.5) % 1 < 0.5 else None, breath=math.sin(t * 2.4) * 2)
        you(p, 520, 640, 1.0, look=(1, 0), eyes="open", mouth="smile", blink=self.blink_at(t, 2.2))
        if self.opts.get("say") and u > 0.15:
            bubble(p, 900, 170, self.opts["say"], 24, tail=(-60, 40))

    def camera(self, t, u):
        if self.mode == "mom":
            return dict(zoom=lerp(1.15, 1.3, ease(u)), cx=680, cy=420)
        return dict(zoom=lerp(1.08, 1.16, ease(u)), cx=680, cy=420)

    def cues(self):
        m = self.mode
        if m == "ring":
            return [("step", k * 0.45) for k in range(int(0.5 * self.dur / 0.45))] + [("ding", 0.55 * self.dur)]
        if m == "mom":
            return [("lock", 0.1 * self.dur), ("pop", 0.7 * self.dur)]
        if m == "her":
            return [("sparkle", 0.1 * self.dur), ("whoosh", 0.4 * self.dur)]
        return [("birds", 0.0)]


class StudyRoom(Scene):
    """
    Su cuarto con el escritorio. mode:
      arrive, books, sit, close, door, explain, cheer, eraser, brother, chem, sleep, mom2, wake, write.
    """
    PUNCH_MODES = ("books", "close", "door", "cheer", "brother", "mom2")

    def focus(self):
        return {"door": (900, 360), "mom2": (900, 360), "brother": (380, 420),
                "books": (640, 380)}.get(self.mode, (640, 360))

    def background(self, p):
        her_room(p, sunset=self.mode in ("sleep", "mom2", "wake", "write"))

    # -- personajes sentados
    def seated(self, p, t, u, you_kw=None, her_kw=None, her_x=740, you_x=540):
        yk = dict(sit=True, look=(1, 0.2), blink=self.blink_at(t, 2.7), breath=math.sin(t * 2.5) * 2)
        yk.update(you_kw or {})
        hk = dict(sit=True, look=(-0.3, 0.7), blink=self.blink_at(t, 3.1, 0.7),
                  breath=math.sin(t * 2.3 + 1) * 2, arms="hold")
        hk.update(her_kw or {})
        p.rect(you_x - 60, 380, you_x + 60, 520, "#4a3a36", radius=16)       # respaldos de las sillas
        p.rect(her_x - 60, 380, her_x + 60, 520, "#4a3a36", radius=16)
        hy = you(p, you_x, SEAT_Y, 1.15, **yk)
        hh = crush(p, her_x, SEAT_Y, 1.15, **hk)
        return hy, hh

    def door(self, p, t, k, who="mom", tray=True):
        """La puerta se abre (k 0..1) y alguien se asoma."""
        if k <= 0:
            return
        p.rect(1070, 160, 1220, 560, "#2a2430")
        mom(p, 1150, 640, 1.0, look=(-1, 0.2), eyes="smirk", brows=True,
            arms="hold" if tray else None)
        if tray:
            cookies(p, 1110, 430, 0.9)
        p.rect(1070, 160, 1070 + 150 * (1 - k), 560, "#d9cfc2")

    def draw(self, p, t, u):
        m = self.mode
        if m == "eraser":
            return self.draw_eraser(p, t, u)
        if m in ("arrive", "books"):
            k = ease(seg(u, 0.0, 0.55)) if m == "arrive" else 1.0
            walking = m == "arrive" and u < 0.55
            desk_front(p, items=False)
            n = 13
            kb = 1.0 if m == "arrive" else clamp((u - 0.12) / 0.35)
            if m == "arrive":
                kb = 0.25
            books_pile(p, 640, 505, n, kb)
            crush(p, lerp(1160, 860, k), 700, 1.15, phase=t * 4 if walking else None,
                  look=(-1, 0), eyes="happy", mouth="smile", arms="up" if m == "books" and u > 0.5 else None)
            yx = lerp(1300, 1060, k)
            wide = m == "books" and u > 0.15
            you(p, yx, 700, 1.15, phase=t * 4 if walking else None, look=(-1, -0.3) if wide else (-1, 0),
                eyes="wide" if wide else "open", brows=wide, mouth="o" if wide else "smile",
                eye_scale=1 + 0.3 * spring(t - 0.15 * self.dur) if wide else 1.0,
                blink=0 if wide else self.blink_at(t, 2.4))
            if m == "arrive":
                heartbeat(p, yx - 20, 470, t, 1.2)
                p.text(yx + 70, 360 + 4 * math.sin(t * 7), "ba-dum", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            if m == "books" and u > 0.5:
                for i, w in enumerate(("MATE", "QUÍMICA", "HISTORIA")):
                    kk = spring(t - (0.5 + i * 0.08) * self.dur, 12, 6)
                    if kk > 0.05:
                        p.text(380 + i * 260, 150, w, 38 * max(0.3, kk), fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            return

        if m == "sit":
            hy, hh = self.seated(p, t, u, you_kw=dict(look=(1, -0.1), eyes="happy" if (t % 3) > 2.2 else "open"),
                                 her_kw=dict(look=(-0.3, 0.8)))
            desk_front(p)
            notebook_on_desk(p, 720, 505)
            px = 700 + 40 * math.sin(t * 3)
            p.line([(px, 498), (px + 14, 470)], "#e0c15a", 5)                 # lápiz que escribe
            for i in range(2):
                a = (t * 0.5 + i / 2) % 1
                heart(p, 600 + i * 30, 300 - a * 90, 10 * (1 - a) + 3)
            return

        if m == "close":
            k = ease(seg(u, 0.1, 0.35))
            hy, hh = self.seated(p, t, u, you_kw=dict(eyes="wide", brows=True, look=(1, 0),
                                                      jitter=t, eye_scale=1 + 0.15 * spring(t - 0.3 * self.dur)),
                                 her_kw=dict(look=(-1, 0.6), head_off=(-30 * k, 8 * k), eyes="open"),
                                 her_x=lerp(740, 680, k))
            desk_front(p)
            notebook_on_desk(p, 600, 505)
            sweat(p, 540, 240, t, 3, 50)
            if u > 0.35:                                                     # vapor de la cara
                for i in range(3):
                    a = (t * 1.5 + i / 3) % 1
                    p.circle(500 + i * 40, 200 - a * 80, 8 + a * 14, "#9a9aa8")
            heartbeat(p, 520, 450, t * 1.8, 1.4)
            if u > 0.4:
                p.text(780, 180, "fresa…", 30, fill="#f2b8c6", stroke=3, stroke_fill="#1a1a24")
            return

        if m in ("door", "brother", "chem"):
            look_door = m == "door" and u > 0.15
            look_bed = m == "brother" and u > 0.3
            ylook = (1, 0) if look_door else (-1, 0.2) if look_bed else (1, 0.2)
            hlook = (1, 0) if look_door else (-1, 0.2) if look_bed else (-0.3, 0.7)
            hy, hh = self.seated(p, t, u,
                                 you_kw=dict(look=ylook, eyes="wide" if (look_door or look_bed or m == "chem") else "open",
                                             brows=look_door or m == "chem"),
                                 her_kw=dict(look=hlook, eyes="wide" if look_bed else "smirk" if m == "chem" else "open",
                                             mouth="smile" if m == "chem" else None))
            desk_front(p)
            notebook_on_desk(p, 640, 505)
            if m == "door":
                self.door(p, t, ease(seg(u, 0.1, 0.25)), tray=self.opts.get("tray", True))
            if m == "brother":
                ky = back_out(seg(u, 0.12, 0.3))
                p.rect(30, 500, 330, 560, "#1a1620")                          # hueco bajo la cama
                hx = lerp(-40, 150, ky)
                draw_head(p, hx, 528, 30, hair="short", eyes="happy", mouth="smile", look=(1, 0))
                tablet(p, hx + 70, 530, t, s=0.7)
                p.rect(20, 470, 330, 500, "#4a3a58")                          # borde de la cama
                if u > 0.3 and (t * 3) % 1 < 0.6:
                    p.text(hx + 70, 490, "REC", 18, fill="#e04a4a")
                if 0.2 < u:
                    p.text(200, 420, "jiji", 30, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            if m == "chem":
                for i in range(3):                                           # cara roja que echa humo
                    a = (t * 1.6 + i / 3) % 1
                    p.circle(500 + i * 40, 200 - a * 80, 8 + a * 14, "#9a9aa8")
            return

        if m == "explain":
            hy, hh = self.seated(p, t, u, you_kw=dict(look=(1, 0), eyes="happy", mouth="smile", arms="up"),
                                 her_kw=dict(look=(-1, -0.2), eyes="happy" if u > 0.6 else "open",
                                             mouth="smile" if u > 0.6 else None))
            desk_front(p)
            cx, cy = 600, 230                                                # la pizza de las fracciones
            p.circle(cx, cy, 90, "#d9a35a")
            p.circle(cx, cy, 76, "#c9603e")
            slices = 1 + int(clamp(u / 0.8) * 7.99)
            for i in range(8):
                a = i / 8 * 2 * math.pi
                p.line([(cx, cy), (cx + math.cos(a) * 80, cy + math.sin(a) * 80)], "#f0d8a0", 3)
            for i in range(slices):
                a = (i + 0.5) / 8 * 2 * math.pi
                p.circle(cx + math.cos(a) * 46, cy + math.sin(a) * 46, 9, "#7a2f2a")
            p.text(cx + 150, cy, f"{slices}/8", 40, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            if u > 0.6:
                p.text(840, 150, "¡Ahhh!", 34, fill="#ffffff", stroke=4, stroke_fill="#1a1a24")
            return

        if m == "cheer":
            k = spring(u * self.dur - 0.25 * self.dur, 10, 6) if u > 0.25 else 0
            p.rect(480, 380, 600, 520, "#4a3a36", radius=16)
            you(p, 540, SEAT_Y, 1.15, sit=True, eyes="wide", brows=True, mouth="o", look=(1, 0),
                eye_scale=1 + 0.25 * k)
            crush(p, lerp(740, 640, clamp(k)), SEAT_Y - 30 * k, 1.15, eyes="happy", mouth="smile",
                  arms="up", look=(-1, 0))
            desk_front(p)
            fall = clamp((u - 0.3) / 0.25)                                    # el lápiz se cae
            p.line([(560, 470 + fall * 180), (575 + 20 * fall, 440 + fall * 200)], "#e0c15a", 5)
            if u > 0.25:
                p.text(780, 160, "¡LO ENTENDÍ!", 44 * max(0.3, min(1.0, k + 0.1)), fill="#ffffff",
                       stroke=5, stroke_fill="#1a1a24")
                for i in range(6):
                    a = i / 6 * 2 * math.pi + t
                    heart(p, 600 + math.cos(a) * 160 * clamp(k), 330 + math.sin(a) * 110 * clamp(k), 10)
            return

        if m in ("sleep", "mom2", "wake"):
            sleeping = m != "wake"
            hy, hh = self.seated(
                p, t, u,
                you_kw=dict(eyes="wide", brows=m == "mom2", look=(1, 0) if m == "mom2" else (0.5, 0.3),
                            mouth="smile" if m != "sleep" else None, blink=0, breath=0,
                            arms="shake" if m == "sleep" and u > 0.6 else None, jitter=t),
                her_kw=dict(eyes="closed" if sleeping else "happy", mouth="smile" if not sleeping else None,
                            head_off=(-50, 40) if sleeping else (0, 0), look=(0, 0), arms="mouth" if not sleeping and u < 0.5 else "hold"),
                her_x=700 if sleeping else 740)
            desk_front(p)
            if sleeping:
                for j in range(3):
                    ph = (t * 0.5 + j / 3) % 1
                    p.text(700 + ph * 30, 250 - ph * 70, "z", 16 + ph * 14, fill="#e8e8f0")
            if m == "mom2":
                self.door(p, t, ease(seg(u, 0.05, 0.2)), tray=False)
                p.text(420, 190, "yo no hice nada", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            if m == "sleep" and u > 0.6:
                p.text(420, 200, "no te muevas…", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")
            return

        if m == "write":
            hy, hh = self.seated(p, t, u, you_kw=dict(look=(1, 0.5), eyes="open"),
                                 her_kw=dict(look=(-0.2, 0.9), eyes="smirk", mouth="smile",
                                             head_off=(-20, 8)))
            desk_front(p)
            notebook_on_desk(p, 640, 505)
            p.ellipse(680, 490, 70, 20, "#b98a9a")                            # su brazo tapa la nota
            px = 650 + 20 * math.sin(t * 6)
            p.line([(px, 492), (px + 14, 462)], "#e0c15a", 5)
            p.text(520, 220, "¿qué escribe?", 26, fill="#ffffff", stroke=3, stroke_fill="#1a1a24")

    def draw_eraser(self, p, t, u):
        """Primer plano: las dos manos van por el mismo borrador."""
        p.rect(0, 0, 1280, 720, "#6c4a36")
        for i in range(0, 720, 40):
            p.line([(0, i + 10 * math.sin(i)), (1280, i + 6)], "#7a5640", 3)
        p.rect(80, 60, 520, 640, "#f2efe6", radius=6)
        for y in range(120, 640, 36):
            p.line([(80, y), (520, y)], "#c8d4e4", 2)
        p.rect(560, 330, 700, 400, "#f2b8c6", radius=10)                    # borrador
        p.rect(560, 330, 610, 400, "#4f6382", radius=10)
        k = ease(seg(u, 0.05, 0.45))
        lx = lerp(-80, 560, k)
        rx = lerp(1360, 700, k)
        p.line([(-200, 420), (lx - 40, 380)], "#a7acb3", 90)                 # tu manga
        p.circle(lx, 370, 46, "#0d0d0d")
        p.line([(1480, 420), (rx + 40, 380)], "#b98a9a", 90)                 # su manga
        p.circle(rx, 370, 42, "#0d0d0d")
        if u > 0.45:
            kk = spring(t - 0.45 * self.dur, 12, 6)
            for i in range(8):
                a = i / 8 * 2 * math.pi
                p.line([(630 + math.cos(a) * 70 * kk, 300 + math.sin(a) * 50 * kk),
                        (630 + math.cos(a) * 110 * kk, 300 + math.sin(a) * 80 * kk)], "#f3e6c8", 5)
            for i in range(3):
                a = (t * 0.6 + i / 3) % 1
                heart(p, 600 + i * 40, 260 - a * 160, 14 * (1 - a) + 4)

    def camera(self, t, u):
        m = self.mode
        if m == "eraser":
            return dict(zoom=lerp(1.0, 1.25, ease(u)), cx=630, cy=360)
        if m in ("close", "chem"):
            return dict(zoom=lerp(1.2, 1.35, ease(u)), cx=620, cy=330)
        if m in ("sleep", "wake", "write"):
            return dict(zoom=lerp(1.12, 1.25, ease(u)), cx=640, cy=350)
        if m in ("arrive", "books"):
            return dict(zoom=lerp(1.0, 1.1, ease(u)), cx=680, cy=360)
        return dict(zoom=lerp(1.05, 1.15, ease(u)), cx=640, cy=370)

    def cues(self):
        m, d = self.mode, self.dur
        c = {"arrive": [("step", k * 0.45) for k in range(int(0.55 * d / 0.45))],
             "books": [("whoosh", 0.12 * d), ("pop", 0.5 * d), ("pop", 0.58 * d), ("pop", 0.66 * d)],
             "close": [("sparkle", 0.3 * d)], "door": [("lock", 0.1 * d)], "cheer": [("ding", 0.25 * d), ("tick", 0.45 * d)],
             "eraser": [("sparkle", 0.45 * d)], "brother": [("pop", 0.15 * d)], "mom2": [("lock", 0.05 * d)],
             "chem": [("whoosh", 0.1 * d)], "explain": [("pop", 0.6 * d)]}
        return c.get(m, [("birds", 0.0)])


class Notebook(Scene):
    """Primer plano del cuaderno. mode: math, chem, note (opts lines: lista de textos)."""
    PUNCH_MODES = ()

    def background(self, p):
        p.rect(0, 0, 1280, 720, "#6c4a36")
        for i in range(0, 720, 40):
            p.line([(0, i), (1280, i + 8)], "#7a5640", 3)
        p.poly([(250, 40), (1030, 30), (1050, 700), (230, 690)], "#f2efe6")
        for y in range(110, 690, 44):
            p.line([(240, y), (1040, y - 4)], "#c8d4e4", 2)
        p.line([(330, 40), (318, 690)], "#e4a0a0", 3)

    def draw(self, p, t, u):
        lines = self.opts.get("lines", [])
        n = sum(len(s) for s in lines) or 1
        shown = int(n * clamp(u / 0.7))
        y = 150
        last = (360, y)
        for s in lines:
            c = min(len(s), shown)
            shown -= c
            if c > 0:
                col = "#c0405a" if self.mode == "note" else "#2a3a6a"
                p.text(360, y, s[:c], 40, fill=col, anchor="lm")
                last = (360 + c * 19, y)
            y += 88
        if u < 0.72:                                                         # lápiz escribiendo
            x, yy = last
            x += 6 * math.sin(t * 20)
            p.line([(x + 10, yy + 5), (x + 90, yy - 120)], "#e0c15a", 14)
            p.poly([(x + 10, yy + 5), (x + 4, yy - 12), (x + 20, yy - 8)], "#2a2a2a")
        if self.mode == "note" and u > 0.72:
            k = spring(t - 0.72 * self.dur, 12, 6)
            heart(p, 880, 520, 40 * k)
        if self.mode == "chem" and u > 0.72:
            k = spring(t - 0.72 * self.dur, 12, 6)
            p.text(860, 560, "¿?", 70 * max(0.2, k), fill="#c0405a")

    def camera(self, t, u):
        return dict(zoom=lerp(1.0, 1.12, ease(u)), cx=640, cy=360)

    def cues(self):
        return [("tick", 0.1 * self.dur), ("tick", 0.4 * self.dur), ("pop", 0.72 * self.dur)]
