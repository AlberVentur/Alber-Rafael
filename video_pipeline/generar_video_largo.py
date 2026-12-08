#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
generar_video_largo.py
======================
Video horizontal largo (~5 min, 1920x1080) con el mismo motor de
`generar_muestra_10s.py`: añade escenarios nuevos (sala, celular, oficina de la
gerente, tienda, documento) y lee el guion de `guion_5min.json`.

Uso:
    python3 generar_video_largo.py                         # ~5 min → video_5min_16x9.mp4
    python3 generar_video_largo.py --duracion 0            # duración = la de la voz
    python3 generar_video_largo.py --guion otro.json --salida otro.mp4
    python3 generar_video_largo.py --trabajos 8            # más procesos de render
"""
from __future__ import annotations

import math

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import generar_muestra_10s as M
from generar_muestra_10s import (E_, LH, LW, Escena, Pintor, TINTA, aclarar, componer_seguro,
                                 dibujar_gerente, dibujar_personaje, ease, ease_out_back,
                                 fuente, gradiente_v, oscurecer, parpadeo, registrar_escena)


def colocar(capa, sprite, pies, bob=0.0):
    img, ax, ay = sprite
    componer_seguro(capa, img, E_(pies[0]) - ax, E_(pies[1] + bob) - ay)


def fondo_degradado(p, paradas):
    p.pegar(gradiente_v(LW, LH, paradas).resize((LW * p.ss, LH * p.ss)), (0, 0))


def sombra_pies(p, x, y, ancho=150):
    p.plano([("ell", (x - ancho, y - 22, x + ancho, y + 22))], (20, 10, 40), 90)


def dinero(v):
    """1234567.8 -> $1.234.567,80"""
    neg = v < 0
    ent = int(abs(v))
    dec = int(round((abs(v) - ent) * 100))
    txt = f"{ent:,}".replace(",", ".")
    return ("-" if neg else "") + f"${txt},{dec:02d}"


# ---------------------------------------------------------------------------
@registrar_escena("sala_casa")
class SalaCasa(Escena):
    """Sala de Tito de noche: ventana con la ciudad, sofá, lámpara."""
    FOCOS = {"general": (1.06, 0.5, 0.5), "cara": (1.8, 0.503, 0.54), "tito": (1.35, 0.503, 0.62),
             "ventana": (1.6, 0.2, 0.33), "sofa": (1.3, 0.5, 0.68)}
    PIES = (1160, 1150)

    def variante(self):
        return (self.p("expr", "feliz"), self.p("pose", "normal"))

    def preparar(self):
        M.log("  dibujando escena: sala de casa")
        p = Pintor(LW, LH)
        fondo_degradado(p, [(0, (132, 86, 178)), (1, (92, 58, 140))])
        for x in range(-40, LW, 130):
            p.plano([("rect", (x, 0, x + 60, 760))], (150, 100, 195), 60)
        p.forma([("rect", (-20, 740, LW + 20, 1010))], (110, 70, 150), 6, sombra=0.2)
        # ventana con ciudad nocturna y luna
        p.forma([("rrect", (230, 150, 700, 690), 14)], (245, 226, 190), 7, desp=14)
        p.forma([("rect", (262, 182, 668, 658))], (30, 30, 90), 0, sombra=0, brillo=0,
                grad=(80, 60, 150))
        p.forma([("ell", (520, 220, 610, 310))], (255, 245, 200), 4, sombra=0.1)
        p.resplandor(565, 265, 150, (255, 240, 200), 90)
        rng = np.random.default_rng(3)
        x = 262
        while x < 668:
            bw = int(rng.integers(40, 90))
            bh = int(rng.integers(90, 260))
            p.forma([("rect", (x, 658 - bh, min(668, x + bw), 658))], (50, 50, 110), 3, sombra=0.3)
            for wy in range(658 - bh + 14, 640, 26):
                for wx in range(x + 8, min(660, x + bw - 10), 18):
                    if rng.random() < 0.5:
                        p.plano([("rect", (wx, wy, wx + 8, wy + 12))], (255, 214, 120), 230)
            x += bw + 6
        p.forma([("line", [(465, 182), (465, 658)], 12), ("line", [(262, 420), (668, 420)], 12)],
                (245, 226, 190), 4, sombra=0)
        # cuadro
        p.forma([("rrect", (1500, 170, 1860, 430), 10)], (200, 150, 70), 7, desp=12)
        p.forma([("rect", (1530, 200, 1830, 400))], (120, 200, 240), 0, sombra=0, brillo=0,
                grad=(255, 200, 140))
        p.forma([("poly", [(1530, 400), (1640, 280), (1720, 360), (1770, 310), (1830, 400)])],
                (70, 150, 100), 4, sombra=0.25)
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(2))

        p = Pintor(LW, LH)
        p.forma([("rect", (-20, 1000, LW + 20, LH + 20))], (178, 112, 70), 6, sombra=0.15,
                grad=(130, 78, 50))
        for x in range(-20, LW, 220):
            p.plano([("line", [(x, 1000), (x - 120, LH + 10)], 4)], (110, 66, 40), 200)
        p.plano([("ell", (700, 1080, 1620, 1240))], (40, 160, 160), 230)
        p.plano([("ell", (760, 1100, 1560, 1220))], (60, 190, 185), 230)
        # sofá
        ROJO = (205, 62, 76)
        p.forma([("rrect", (720, 640, 1600, 880), 50)], ROJO, 7, desp=24)
        for cx in (930, 1160, 1390):
            p.forma([("rrect", (cx - 105, 670, cx + 105, 860), 36)], aclarar(ROJO, 0.08), 6, desp=18)
        p.forma([("rrect", (690, 830, 1630, 980), 30)], ROJO, 7, desp=20)
        for x in (640, 1580):
            p.forma([("rrect", (x, 740, x + 110, 990), 40)], oscurecer(ROJO, 0.9), 7, desp=18)
        for x in (720, 1580):
            p.forma([("rect", (x, 975, x + 30, 1020))], (70, 40, 30), 4)
        # lámpara de pie
        p.forma([("rect", (1946, 330, 1966, 1030))], (60, 50, 70), 5)
        p.forma([("ell", (1900, 1010, 2012, 1046))], (60, 50, 70), 5)
        p.forma([("poly", [(1880, 330), (2032, 330), (2000, 210), (1912, 210)])], (255, 220, 150), 6,
                sombra=0.2)
        p.resplandor(1956, 300, 380, (255, 210, 140), 120)
        # planta
        p.forma([("poly", [(250, 1010), (390, 1010), (370, 1130), (270, 1130)])], (210, 110, 70), 6)
        for (cx, cy, rx, ry) in ((290, 900, 50, 110), (350, 880, 50, 120), (320, 850, 40, 120),
                                 (260, 940, 60, 60), (380, 940, 60, 60)):
            p.forma([("ell", (cx - rx, cy - ry, cx + rx, cy + ry))], (60, 170, 90), 5, desp=12)
        sombra_pies(p, *self.PIES)
        self.principal = p.final()

        p = Pintor(LW, LH)
        p.forma([("rrect", (1500, 1190, 2350, 1330), 20)], (120, 72, 46), 7, desp=16)
        p.forma([("rrect", (1700, 1130, 1820, 1200), 14)], (240, 240, 250), 5)  # taza
        self.frente = p.final()
        ex, po = self.variante()
        self.tito = dibujar_personaje(ex, False, po)
        self.tito_b = dibujar_personaje(ex, True, po)

    def capas(self, t, dur):
        bob = math.sin(t * 2 * math.pi * 0.9) * 4
        if self.variante()[1] == "celebra":
            bob = -abs(math.sin(t * 2 * math.pi * 1.6)) * 30
        pr = self.principal.copy()
        colocar(pr, self.tito_b if parpadeo(t) else self.tito, self.PIES, bob)
        return [(self.fondo, 0.6), (pr, 1.0), (self.frente, 1.35)]


# ---------------------------------------------------------------------------
@registrar_escena("telefono")
class Telefono(Escena):
    """Celular en primer plano con la app del banco.
    Parámetros: saldo_de, saldo_a, etiqueta, estado (ok|alerta|negativo), aviso, movimientos"""
    FOCOS = {"general": (1.08, 0.5, 0.5), "pantalla": (1.25, 0.5, 0.55), "saldo": (1.8, 0.5, 0.47),
             "aviso": (1.7, 0.5, 0.2), "lista": (1.6, 0.5, 0.74)}
    PANT = (862, 190, 1442, 1220)
    COLORES = {"ok": (24, 150, 90), "alerta": (220, 150, 30), "negativo": (205, 45, 60),
               "neutro": (30, 80, 170)}

    def variante(self):
        return (self.p("estado", "neutro"),)

    def preparar(self):
        M.log("  dibujando escena: celular / app del banco")
        p = Pintor(LW, LH)
        fondo_degradado(p, [(0, (70, 40, 110)), (1, (150, 70, 120))])
        rng = np.random.default_rng(5)
        for _ in range(40):
            cx, cy, r = rng.uniform(0, LW), rng.uniform(0, LH), rng.uniform(30, 110)
            col = [(255, 200, 120), (255, 120, 160), (120, 200, 255)][int(rng.integers(0, 3))]
            p.plano([("ell", (cx - r, cy - r, cx + r, cy + r))], col, int(rng.uniform(40, 110)))
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(10))

        p = Pintor(LW, LH)
        # mano (dedos por detrás) + manga
        p.forma([("poly", [(1120, 1100), (1500, 1050), (1700, 1320), (980, 1320)])], M.SUDADERA, 7,
                desp=30)
        p.forma([("rrect", (820, 130, 1484, 1290), 80)], (28, 28, 40), 8, desp=22, brillo=0.3)
        p.forma([("rrect", (1050, 150, 1254, 176), 12)], (10, 10, 16), 0, sombra=0, brillo=0)
        for y in (560, 680, 800, 920):
            p.forma([("rrect", (720, y, 890, y + 92), 44)], M.PIEL, 6, desp=12)
            p.forma([("rrect", (840, y + 14, 884, y + 78), 18)], aclarar(M.PIEL, 0.25), 3,
                    sombra=0.1, desp=4)
        p.forma([("rrect", (1400, 640, 1600, 740), 48)], M.PIEL, 6, desp=12)
        self.principal = p.final()

        x0, y0, x1, y1 = self.PANT
        sw, sh = x1 - x0, y1 - y0
        col = self.COLORES[self.variante()[0]]
        q = Pintor(sw, sh)
        q.forma([("rect", (0, 0, sw, sh))], (244, 246, 252), 0, sombra=0, brillo=0,
                grad=(225, 230, 242))
        q.forma([("rect", (0, 0, sw, 210))], col, 0, sombra=0, brillo=0, grad=oscurecer(col, 0.75))
        q.texto((40, 60), "9:41", 30, (255, 255, 255), "lm")
        q.texto((sw / 2, 140), "BANCO LUNA", 46, (255, 230, 120), stroke=2,
                stroke_color=oscurecer(col, 0.5))
        q.forma([("rrect", (30, 250, sw - 30, 600), 34)], (255, 255, 255), 4, sombra=0.08,
                desp=6)
        self.pantalla = q.final()
        self.color = col

    def configurar(self):
        self.mov = self.p("movimientos", [])

    def capas(self, t, dur):
        pr = self.principal.copy()
        x0, y0, x1, y1 = self.PANT
        sc = self.pantalla.copy()
        d = ImageDraw.Draw(sc)
        sw = x1 - x0
        f = lambda v: fuente(E_(v))
        de, a = float(self.p("saldo_de", 0)), float(self.p("saldo_a", 0))
        k = ease(min(1, t / max(0.3, dur * 0.55)))
        val = de + (a - de) * k
        d.text((E_(sw / 2), E_(320)), self.p("etiqueta", "Saldo disponible"), font=f(36),
               fill=(90, 95, 120), anchor="mm")
        colv = (205, 45, 60) if val < 0 else (20, 30, 60)
        txt = dinero(val)
        tam = 64 if len(txt) <= 13 else 54
        d.text((E_(sw / 2), E_(420)), txt, font=f(tam), fill=colv, anchor="mm")
        d.rounded_rectangle([E_(sw / 2 - 200), E_(500), E_(sw / 2 + 200), E_(560)], E_(30),
                            fill=self.color)
        d.text((E_(sw / 2), E_(530)), self.p("estado_txt", "Cuenta activa"), font=f(28),
               fill=(255, 255, 255), anchor="mm")
        # lista de movimientos (aparecen uno a uno)
        for i, mv in enumerate(self.mov[:5]):
            ti = 0.25 + i * 0.25
            if t < ti:
                break
            y = 640 + i * 110
            off = (1 - ease((t - ti) / 0.25)) * 80
            d.rounded_rectangle([E_(30 + off), E_(y), E_(sw - 30 + off), E_(y + 92)], E_(22),
                                fill=(255, 255, 255), outline=(210, 214, 230), width=E_(3))
            desc, monto = mv
            d.text((E_(60 + off), E_(y + 46)), desc, font=f(30), fill=(40, 45, 70), anchor="lm")
            d.text((E_(sw - 60 + off), E_(y + 46)), monto, font=f(32),
                   fill=(205, 45, 60) if monto.startswith("-") else (24, 150, 90), anchor="rm")
        pr.paste(sc, (E_(x0), E_(y0)))
        # notificación que baja
        aviso = self.p("aviso")
        if aviso and t > 0.35:
            k2 = ease_out_back((t - 0.35) / 0.35)
            by = E_(-170 + 330 * k2)
            ban = Image.new("RGBA", (E_(640), E_(150)))
            db = ImageDraw.Draw(ban)
            db.rounded_rectangle([0, 0, ban.width - 1, ban.height - 1], E_(36), fill=(255, 255, 255),
                                 outline=TINTA, width=E_(6))
            db.ellipse([E_(24), E_(35), E_(104), E_(115)], fill=self.color, outline=TINTA,
                       width=E_(4))
            db.text((E_(64), E_(75)), "!", font=f(54), fill=(255, 255, 255), anchor="mm")
            db.text((E_(126), E_(75)), aviso, font=f(34), fill=(30, 30, 50), anchor="lm")
            componer_seguro(pr, ban, E_(LW / 2 - 320), by)
        return [(self.fondo, 0.5), (pr, 1.0)]


# ---------------------------------------------------------------------------
@registrar_escena("oficina")
class Oficina(Escena):
    """Oficina de la gerente: ella detrás del escritorio, Tito de pie."""
    FOCOS = {"general": (1.06, 0.5, 0.52), "gerente": (1.75, 0.339, 0.47),
             "tito": (1.7, 0.716, 0.58), "escritorio": (1.5, 0.40, 0.68),
             "ambos": (1.3, 0.52, 0.55)}
    GER = (780, 1060)
    TITO = (1650, 1190)

    def variante(self):
        return (self.p("expr", "preocupado"), self.p("pose", "normal"),
                self.p("expr_gerente", "serio"), self.p("pose_gerente", "normal"))

    def preparar(self):
        M.log("  dibujando escena: oficina de la gerente")
        p = Pintor(LW, LH)
        fondo_degradado(p, [(0, (236, 224, 196)), (1, (214, 198, 160))])
        p.forma([("rect", (-20, 700, LW + 20, LH + 20))], (44, 118, 98), 6, sombra=0.2,
                grad=(30, 86, 70))
        for x in range(-20, LW, 200):
            p.forma([("rect", (x + 24, 750, x + 176, 1000))], (54, 134, 112), 4, sombra=0.3)
        # ventana con ciudad de día
        p.forma([("rrect", (1380, 110, 2200, 640), 12)], (250, 245, 230), 7, desp=14)
        p.forma([("rect", (1410, 140, 2170, 610))], (140, 210, 255), 0, sombra=0, brillo=0,
                grad=(210, 240, 255))
        rng = np.random.default_rng(11)
        x = 1410
        while x < 2170:
            bw = int(rng.integers(70, 140))
            bh = int(rng.integers(140, 380))
            p.forma([("rect", (x, 610 - bh, min(2170, x + bw), 610))], (230, 236, 245), 3,
                    sombra=0.25)
            for wy in range(610 - bh + 20, 590, 34):
                for wx in range(x + 12, min(2160, x + bw - 14), 26):
                    p.plano([("rect", (wx, wy, wx + 12, wy + 18))], (150, 190, 230), 220)
            x += bw + 10
        p.forma([("line", [(1790, 140), (1790, 610)], 12)], (250, 245, 230), 4, sombra=0)
        # librero
        p.forma([("rect", (120, 130, 560, 760))], (130, 80, 46), 7, desp=18)
        for i, y in enumerate((170, 330, 490)):
            p.forma([("rect", (150, y + 140, 530, y + 156))], (100, 60, 34), 3, sombra=0)
            x = 160
            while x < 510:
                w = int(rng.integers(22, 44))
                h = int(rng.integers(90, 132))
                col = [(220, 70, 70), (60, 120, 210), (240, 190, 60), (80, 170, 110)][int(rng.integers(0, 4))]
                p.forma([("rect", (x, y + 140 - h, x + w, y + 140))], col, 3, sombra=0.25, desp=6)
                x += w + 4
        # diploma
        p.forma([("rect", (850, 180, 1150, 400))], (60, 50, 40), 6)
        p.forma([("rect", (872, 202, 1128, 378))], (250, 245, 225), 0, sombra=0, brillo=0)
        p.texto((1000, 250), "DIPLOMA", 34, (120, 90, 40))
        p.forma([("ell", (970, 300, 1030, 360))], (220, 50, 60), 3)
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(1.5))

        ex, po, eg, pg = self.variante()
        self.ger = dibujar_gerente(eg, False, pg)
        self.ger_b = dibujar_gerente(eg, True, pg)
        self.tito = dibujar_personaje(ex, False, po)
        self.tito_b = dibujar_personaje(ex, True, po)
        p = Pintor(LW, LH)
        sombra_pies(p, *self.TITO)
        self.suelo = p.final()

        # escritorio (delante de la gerente)
        p = Pintor(LW, LH)
        MAD = (150, 88, 50)
        p.forma([("rect", (330, 880, 1240, 1330))], MAD, 7, desp=24)
        p.forma([("rrect", (300, 850, 1270, 912), 12)], aclarar(MAD, 0.15), 7, desp=12)
        p.forma([("rrect", (520, 960, 1050, 1080), 10)], oscurecer(MAD, 0.85), 5)
        p.forma([("rrect", (600, 790, 900, 860), 8)], (40, 40, 50), 5)
        p.texto((750, 826), "GERENTE", 34, (255, 210, 70))
        p.forma([("rect", (950, 800, 1150, 852))], (230, 246, 214), 4, sombra=0.15)
        p.texto((1050, 826), "$1.000.000", 22, (20, 110, 60))
        p.forma([("rect", (380, 780, 420, 852))], (60, 60, 80), 4)
        p.forma([("poly", [(340, 790), (460, 790), (430, 730), (370, 730)])], (60, 160, 110), 5)
        self.escritorio = p.final()

    def capas(self, t, dur):
        pr = Image.new("RGBA", self.fondo.size)
        pr.alpha_composite(self.suelo)
        colocar(pr, self.ger_b if parpadeo(t + 1.7) else self.ger, self.GER,
                math.sin(t * 2 * math.pi * 0.7) * 3)
        pr.alpha_composite(self.escritorio)
        colocar(pr, self.tito_b if parpadeo(t) else self.tito, self.TITO,
                math.sin(t * 2 * math.pi * 0.9) * 4)
        return [(self.fondo, 0.6), (pr, 1.0)]


# ---------------------------------------------------------------------------
@registrar_escena("tienda")
class Tienda(Escena):
    """Fachada de tienda de día con escaparate de ofertas; Tito de compras."""
    FOCOS = {"general": (1.05, 0.5, 0.48), "cara": (1.8, 0.33, 0.42), "tito": (1.35, 0.33, 0.55),
             "escaparate": (1.5, 0.64, 0.45), "letrero": (1.6, 0.55, 0.15)}
    PIES = (760, 1150)

    def variante(self):
        return (self.p("expr", "feliz"), self.p("pose", "bolsas"))

    def preparar(self):
        M.log("  dibujando escena: tienda")
        p = Pintor(LW, LH)
        fondo_degradado(p, [(0, (110, 190, 255)), (1, (200, 235, 255))])
        for (cx, cy, s) in ((300, 160, 1.0), (1900, 120, 1.2)):
            nube = [("ell", (cx - 120 * s, cy - 30 * s, cx + 40 * s, cy + 40 * s)),
                    ("ell", (cx - 40 * s, cy - 70 * s, cx + 110 * s, cy + 40 * s)),
                    ("ell", (cx + 60 * s, cy - 20 * s, cx + 190 * s, cy + 40 * s))]
            p.forma(nube, (255, 255, 255), 5, sombra=0.2, desp=14)
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(1.5))

        p = Pintor(LW, LH)
        p.forma([("rect", (-20, 1060, LW + 20, LH + 20))], (70, 76, 100), 0, sombra=0, brillo=0)
        p.forma([("rect", (-20, 950, LW + 20, 1066))], (200, 200, 215), 6, sombra=0.2,
                grad=(170, 170, 190))
        AM = (255, 176, 60)
        p.forma([("rect", (180, 120, 2120, 960))], AM, 7, desp=30, grad=(240, 140, 50))
        p.forma([("rrect", (520, 40, 1980, 200), 20)], (220, 40, 70), 7, desp=16)
        p.texto((1250, 120), "MEGA TIENDA", 92, (255, 240, 120), stroke=5, stroke_color=(120, 10, 40))
        for i in range(12):
            x = 180 + i * 162
            col = (230, 50, 70) if i % 2 == 0 else (255, 255, 255)
            p.forma([("poly", [(x, 230), (x + 162, 230), (x + 162, 300), (x + 81, 330), (x, 300)])],
                    col, 5, sombra=0.2, desp=8)
        # escaparate
        p.forma([("rect", (1040, 380, 1980, 900))], (150, 220, 255), 7, sombra=0.25, desp=30,
                grad=(90, 160, 230))
        p.forma([("rrect", (1100, 600, 1400, 880), 14)], (40, 40, 60), 6)
        p.forma([("rect", (1120, 620, 1380, 800))], (90, 220, 255), 4, sombra=0.2)
        for i, col in enumerate(((230, 70, 70), (70, 130, 230), (250, 210, 60))):
            p.forma([("rrect", (1470 + i * 150, 740, 1600 + i * 150, 880), 12)], col, 6, desp=10)
        p.forma([("ell", (1620, 420, 1900, 640))], (255, 230, 40), 7, desp=16)
        p.texto((1760, 530), "-50%", 80, (220, 30, 60), stroke=4, stroke_color=(255, 255, 255))
        p.resplandor(1500, 640, 500, (255, 255, 255), 50)
        # puerta
        p.forma([("rrect", (360, 420, 640, 960), 16)], (90, 60, 50), 7, desp=20)
        p.forma([("rect", (390, 450, 610, 760))], (150, 220, 255), 5, sombra=0.3)
        sombra_pies(p, *self.PIES)
        self.principal = p.final()
        ex, po = self.variante()
        self.tito = dibujar_personaje(ex, False, po)
        self.tito_b = dibujar_personaje(ex, True, po)

    def capas(self, t, dur):
        pr = self.principal.copy()
        bob = -abs(math.sin(t * 2 * math.pi * 1.4)) * 14
        colocar(pr, self.tito_b if parpadeo(t) else self.tito, self.PIES, bob)
        return [(self.fondo, 0.5), (pr, 1.0)]


# ---------------------------------------------------------------------------
@registrar_escena("documento")
class Documento(Escena):
    """Hoja clavada en un tablero de corcho (avisos, carta del banco, lección).
    Parámetros: titulo, lineas [..], sello, color_sello"""
    FOCOS = {"general": (1.08, 0.5, 0.5), "titulo": (1.7, 0.5, 0.22), "texto": (1.45, 0.5, 0.5),
             "sello": (1.8, 0.66, 0.76)}

    def variante(self):
        return (self.p("titulo", ""), tuple(self.p("lineas", [])), self.p("sello", ""),
                tuple(self.p("color_sello", (210, 30, 50))))

    def preparar(self):
        M.log("  dibujando escena: documento")
        titulo, lineas, sello, col = self.variante()
        p = Pintor(LW, LH)
        fondo_degradado(p, [(0, (250, 200, 80)), (1, (230, 160, 50))])
        p.forma([("rrect", (140, 60, 2164, 1236), 30)], (200, 120, 60), 10, desp=20)
        p.forma([("rect", (190, 110, 2114, 1186))], (205, 150, 90), 5, sombra=0.2, brillo=0)
        rng = np.random.default_rng(2)
        for _ in range(900):
            x, y = rng.uniform(200, 2100), rng.uniform(120, 1180)
            r = rng.uniform(2, 6)
            p.plano([("ell", (x - r, y - r, x + r, y + r))], (170, 110, 60), 140)
        # notas pegadas
        for (x, y, c) in ((300, 200, (255, 240, 120)), (1820, 260, (140, 220, 255)),
                          (1840, 820, (255, 160, 200))):
            p.forma([("rect", (x, y, x + 210, y + 200))], c, 5, sombra=0.15, desp=8)
            for j in range(3):
                p.plano([("line", [(x + 30, y + 60 + j * 44), (x + 180, y + 60 + j * 44)], 6)],
                        (100, 100, 120), 120)
        # reloj
        p.forma([("ell", (300, 760, 560, 1020))], (250, 250, 245), 7, desp=16)
        p.forma([("line", [(430, 890), (430, 810)], 9), ("line", [(430, 890), (500, 920)], 9)],
                TINTA, 0, sombra=0, brillo=0)
        self.fondo = p.final()

        p = Pintor(LW, LH)
        p.plano([("rect", (690, 170, 1650, 1170))], (30, 10, 20), 70)
        p.forma([("rect", (660, 140, 1620, 1140))], (252, 250, 244), 6, sombra=0.08, desp=10,
                brillo=0.1)
        p.forma([("ell", (1110, 120, 1170, 180))], (220, 40, 50), 4, desp=8)
        p.texto((1140, 260), titulo, 62 if len(titulo) < 22 else 48, (200, 30, 50))
        p.plano([("line", [(740, 320), (1540, 320)], 5)], (200, 30, 50), 220)
        for i, ln in enumerate(lineas[:9]):
            p.texto((740, 400 + i * 82), ln, 40, (40, 40, 60), "lm")
        self.hoja = p.final()
        self.sello = None
        if sello:
            q = Pintor(620, 220)
            q.forma([("rrect", (20, 20, 600, 200), 26), ("-rrect", (40, 40, 580, 180), 18)],
                    col, 0, sombra=0, brillo=0, alpha=230)
            q.texto((310, 110), sello, 64 if len(sello) < 12 else 48, col)
            self.sello = q.final().rotate(-12, expand=True, resample=Image.BICUBIC)

    def capas(self, t, dur):
        pr = self.hoja.copy()
        if self.sello is not None and t > 0.55:
            k = min(1, (t - 0.55) / 0.18)
            s = 2.2 - 1.2 * ease(k)
            sp = self.sello.resize((max(1, int(self.sello.width * s)),
                                    max(1, int(self.sello.height * s))), Image.BICUBIC)
            if k < 1:
                sp.putalpha(sp.getchannel("A").point(lambda v: int(v * k)))
            componer_seguro(pr, sp, E_(1520) - sp.width // 2, E_(985) - sp.height // 2)
        return [(self.fondo, 0.7), (pr, 1.0)]

    def efectos(self, t, dur):
        dt = t - 0.73
        if self.sello is not None and 0 <= dt < 0.35:
            f = 1 - dt / 0.35
            rng = np.random.default_rng(int(t * 1000))
            return {"zoom": 0.06 * f, "sacudida": (rng.normal() * 10 * f, rng.normal() * 10 * f)}
        return {}


if __name__ == "__main__":
    M.main({"guion": str(M.BASE / "guion_5min.json"),
            "salida": str(M.BASE / "video_5min_16x9.mp4"),
            "duracion": 300.0, "hueco": 0.30, "rate": 4, "crf": 21})
