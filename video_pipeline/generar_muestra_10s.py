#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
generar_muestra_10s.py
======================
Pipeline 100 % por código para generar una muestra de video HORIZONTAL
(1920x1080, 16:9, 30 fps) con estética 3D estilizada / cel-shading con
contorno negro grueso, voz en español (edge-tts) y subtítulos sincronizados
palabra por palabra.  Sin música de fondo.

Etapas:
    1. GUION     -> lista de tomas (texto + escena + movimiento de cámara)
    2. VOZ (TTS) -> edge-tts por toma, tiempos por palabra, ajuste a la duración
    3. RENDER    -> escenas dibujadas con Pillow + numpy (capas con parallax,
                    zoom/paneo, sombras marcadas, contorno tipo cómic)
    4. MONTAJE   -> frames por tubería a FFmpeg -> H.264 + AAC

Uso rápido:
    python3 generar_muestra_10s.py                       # muestra de 10 s
    python3 generar_muestra_10s.py --voz es-ES-AlvaroNeural
    python3 generar_muestra_10s.py --guion mi_guion.json --duracion 45 \
            --salida historia_45s.mp4                    # video más largo
    python3 generar_muestra_10s.py --sin-voz             # prueba sin internet

Para ampliar a videos más largos:
    * Añade tomas al GUION (o a un JSON con el mismo formato).
    * Crea nuevas escenas heredando de `Escena` y regístralas con
      @registrar_escena("nombre").  Cada escena dibuja sus capas una sola vez
      (en __init__) y en `capas(t, dur)` sólo compone lo que se anima.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
import time
import wave
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

# ---------------------------------------------------------------------------
# CONFIGURACIÓN GLOBAL
# ---------------------------------------------------------------------------
W, H, FPS = 1920, 1080, 30           # salida 16:9
OVER = 1.2                           # sobre-escaneo de las capas (margen de cámara)
LW, LH = int(W * OVER), int(H * OVER)  # tamaño lógico de las capas: 2304x1296
SS = 2                               # supersampling para antialias del dibujo
ESC = 1.5                            # resolución interna de capas (nitidez en zooms fuertes)


def E_(v):
    """coordenada lógica -> píxel de capa"""
    return int(round(v * ESC))
SR = 48000                           # sample rate del audio
LUZ = (-0.55, -0.83)                 # dirección hacia la luz (arriba-izquierda)
TINTA = (22, 16, 34)                 # color del contorno (negro azulado)
ESTILO = "brillo3d"                  # "brillo3d" (volumen + especular) | "cel" (plano)
_l = np.array([-0.42, -0.62, 0.66]); LUZ3D = tuple(_l / np.linalg.norm(_l))
_h = np.array(LUZ3D) + np.array([0, 0, 1.0]); MEDIO3D = tuple(_h / np.linalg.norm(_h))
RIM = (120, 170, 255)                # luz de rebote azulada (contraluz)

BASE = Path(__file__).resolve().parent

# ---------------------------------------------------------------------------
# GUION DE MUESTRA (10 s, 3 planos)
#   camara: {"de": [zoom, cx, cy, rot_grados], "a": [...]}  (cx, cy en 0..1)
# ---------------------------------------------------------------------------
GUION = [
    {
        "escena": "banco_exterior",
        "texto": "Tito metió en el cajero un cheque de broma… ¡por un millón de dólares!",
        # claves: [tiempo, zoom, cx, cy, rot°]; tiempo = fracción 0..1 o "@palabra"
        "camara": {"claves": [[0.00, 1.02, 0.50, 0.40, 0],
                              [0.22, 1.18, 0.56, 0.42, -1.5],
                              ["@cheque", 1.75, 0.60, 0.43, -3],
                              ["@millón", 1.30, 0.60, 0.58, 2.5],
                              [1.00, 1.55, 0.60, 0.58, -1]],
                   "mano": 1.0},
        "enfasis": ["broma", "millón"],
    },
    {
        "escena": "cajero_primer_plano",
        "texto": "Esperaba un error, pero la pantalla dijo: depósito aceptado.",
        "camara": {"claves": [[0.00, 1.70, 0.67, 0.76, 3],
                              [0.30, 1.45, 0.64, 0.68, -1],
                              ["@pantalla", 1.25, 0.46, 0.42, -2],
                              ["@depósito", 1.40, 0.46, 0.38, 1],
                              [1.00, 1.70, 0.46, 0.38, -1.5]],
                   "mano": 1.2},
        "evento": "depósito",   # palabra que dispara el "ACEPTADO" en pantalla
        "enfasis": ["error", "aceptado"],
    },
    {
        "escena": "reaccion",
        "texto": "Y ahí empezó su verdadero problema.",
        "camara": {"claves": [[0.00, 2.10, 0.50, 0.40, -5],
                              [0.16, 1.15, 0.50, 0.46, 3],
                              ["@verdadero", 1.30, 0.47, 0.44, -2],
                              ["@problema", 1.75, 0.50, 0.40, 4],
                              [1.00, 1.95, 0.50, 0.39, -3]],
                   "mano": 1.6},
        "enfasis": ["problema"],
    },
]


# ---------------------------------------------------------------------------
# UTILIDADES
# ---------------------------------------------------------------------------
def log(msg: str) -> None:
    print(f"[pipeline] {msg}", flush=True)


def buscar_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg  # type: ignore
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        sys.exit("ERROR: no se encontró ffmpeg. Instálalo (ver setup.sh) o "
                 "ejecuta: pip install imageio-ffmpeg")


FUENTES_BOLD = [
    BASE / "fonts" / "Poppins-ExtraBold.ttf",
    BASE / "fonts" / "Poppins-Bold.ttf",
    Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    Path("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
    Path("/Library/Fonts/Arial Bold.ttf"),
    Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf"),
    Path("C:/Windows/Fonts/arialbd.ttf"),
]


def fuente_bold() -> str:
    for f in FUENTES_BOLD:
        if f.exists():
            return str(f)
    extra = sorted((BASE / "fonts").glob("*.ttf")) if (BASE / "fonts").exists() else []
    if extra:
        return str(extra[0])
    sys.exit("ERROR: no hay fuente TTF en negrita. Copia una en ./fonts/")


_FONT_CACHE: dict = {}


def fuente(size: int) -> ImageFont.FreeTypeFont:
    key = int(size)
    if key not in _FONT_CACHE:
        _FONT_CACHE[key] = ImageFont.truetype(fuente_bold(), max(4, key))
    return _FONT_CACHE[key]


def ease(x: float) -> float:
    """ease-in-out cúbico"""
    x = min(1.0, max(0.0, x))
    return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2


def ease_out_back(x: float, s: float = 1.7) -> float:
    x = min(1.0, max(0.0, x)) - 1
    return 1 + (s + 1) * x ** 3 + s * x ** 2


def mezclar(c1, c2, a):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * a) for i in range(3))


def oscurecer(c, f=0.75):
    return tuple(int(v * f) for v in c[:3])


def aclarar(c, f=0.3):
    return tuple(int(v + (255 - v) * f) for v in c[:3])


def gradiente_v(w, h, paradas):
    """Imagen RGBA con gradiente vertical. paradas = [(pos0..1, (r,g,b)), ...]"""
    ys = np.linspace(0, 1, h)
    pos = [p for p, _ in paradas]
    cols = np.array([c for _, c in paradas], dtype=float)
    rgb = np.stack([np.interp(ys, pos, cols[:, i]) for i in range(3)], axis=1)
    arr = np.repeat(rgb[:, None, :], w, axis=1)
    alpha = np.full((h, w, 1), 255.0)
    return Image.fromarray(np.concatenate([arr, alpha], axis=2).astype(np.uint8), "RGBA")


def _desplazar(M, dx, dy):
    dx, dy = int(round(dx)), int(round(dy))
    h, w = M.shape
    out = np.zeros_like(M)
    xs0, xs1 = max(dx, 0), w + min(dx, 0)
    ys0, ys1 = max(dy, 0), h + min(dy, 0)
    if xs1 <= xs0 or ys1 <= ys0:
        return out
    out[ys0:ys1, xs0:xs1] = M[ys0 - dy:ys1 - dy, xs0 - dx:xs1 - dx]
    return out


def _caja(a, r, eje):
    """Desenfoque de caja (float) a lo largo de un eje, vía suma acumulada."""
    a = np.moveaxis(a, eje, 0)
    n = a.shape[0]
    pad = np.concatenate([np.repeat(a[:1], r + 1, 0), a, np.repeat(a[-1:], r, 0)])
    c = np.cumsum(pad, axis=0, dtype=np.float32)
    out = (c[2 * r + 1:2 * r + 1 + n] - c[:n]) / (2 * r + 1)
    return np.moveaxis(out, 0, eje)


def desenfoque_float(a, sigma):
    """Aproximación gaussiana (3 cajas) en coma flotante: sin escalones de 8 bits."""
    r = max(1, int(round(sigma * 0.9)))
    for _ in range(3):
        a = _caja(_caja(a, r, 0), r, 1)
    return a


def _dilatar(M, r):
    """Dilatación octogonal (alterna cuadrado/cruz) -> contorno grueso redondeado."""
    out = M.copy()
    for i in range(int(r)):
        o = out.copy()
        o[1:, :] |= out[:-1, :]
        o[:-1, :] |= out[1:, :]
        o[:, 1:] |= out[:, :-1]
        o[:, :-1] |= out[:, 1:]
        if i % 2 == 0:
            o[1:, 1:] |= out[:-1, :-1]
            o[:-1, :-1] |= out[1:, 1:]
            o[1:, :-1] |= out[:-1, 1:]
            o[:-1, 1:] |= out[1:, :-1]
        out = o
    return out


def componer_seguro(dst, src, x, y):
    """alpha_composite recortando lo que cae fuera del lienzo."""
    x0, y0 = max(x, 0), max(y, 0)
    x1, y1 = min(x + src.width, dst.width), min(y + src.height, dst.height)
    if x1 <= x0 or y1 <= y0:
        return
    dst.alpha_composite(src.crop((x0 - x, y0 - y, x1 - x, y1 - y)), (x0, y0))


# ---------------------------------------------------------------------------
# PINTOR: motor de dibujo cel-shading con contorno grueso
# ---------------------------------------------------------------------------
class Pintor:
    """Lienzo RGBA con supersampling.  Cada `forma` se rellena con color plano,
    banda de sombra dura (lado opuesto a la luz), brillo de borde y contorno
    negro grueso: el look "3D estilizado / cel-shading"."""

    def __init__(self, w, h, ss=SS, fondo=(0, 0, 0, 0)):
        self.w, self.h, self.ss = int(w), int(h), ss
        self.img = Image.new("RGBA", (self.w * ss, self.h * ss), fondo)

    # -- primitivas: ("poly", pts) ("ell", box) ("rect", box) ("rrect", box, r)
    #                ("line", pts, ancho)   prefijo "-" = recorta (agujero)
    @staticmethod
    def _bbox(prims):
        xs, ys = [], []
        for pr in prims:
            k = pr[0].lstrip("-")
            if k in ("poly", "line"):
                pad = pr[2] / 2 if k == "line" else 0
                for x, y in pr[1]:
                    xs += [x - pad, x + pad]
                    ys += [y - pad, y + pad]
            else:
                x0, y0, x1, y1 = pr[1]
                xs += [x0, x1]
                ys += [y0, y1]
        return min(xs), min(ys), max(xs), max(ys)

    def _dib(self, d, prims, ox, oy):
        s = self.ss

        def T(x, y):
            return (x * s - ox, y * s - oy)

        for pr in prims:
            neg = pr[0].startswith("-")
            k = pr[0].lstrip("-")
            val = 0 if neg else 255
            if k == "poly":
                d.polygon([T(*p) for p in pr[1]], fill=val)
            elif k in ("ell", "rect", "rrect"):
                x0, y0, x1, y1 = pr[1]
                box = [*T(x0, y0), *T(x1, y1)]
                if k == "ell":
                    d.ellipse(box, fill=val)
                elif k == "rect":
                    d.rectangle(box, fill=val)
                else:
                    d.rounded_rectangle(box, radius=pr[2] * s, fill=val)
            elif k == "line":
                pts = [T(*p) for p in pr[1]]
                wd = pr[2] * s
                d.line(pts, fill=val, width=max(1, int(wd)), joint="curve")
                for x, y in (pts[0], pts[-1]):
                    d.ellipse([x - wd / 2, y - wd / 2, x + wd / 2, y + wd / 2], fill=val)

    def forma(self, prims, color, borde=5, sombra=0.30, desp=None, brillo=0.16,
              grad=None, alpha=255, luz=LUZ):
        s = self.ss
        x0, y0, x1, y1 = self._bbox(prims)
        m = borde + 3
        bx0, by0 = int(math.floor((x0 - m) * s)), int(math.floor((y0 - m) * s))
        bx1, by1 = int(math.ceil((x1 + m) * s)), int(math.ceil((y1 + m) * s))
        cw, ch = bx1 - bx0, by1 - by0
        if cw <= 0 or ch <= 0:
            return
        mask = Image.new("L", (cw, ch), 0)
        self._dib(ImageDraw.Draw(mask), prims, bx0, by0)
        M = np.asarray(mask) > 127
        if not M.any():
            return
        # relleno (plano o gradiente vertical)
        rgb = np.empty((ch, cw, 3), dtype=np.float32)
        if grad is None:
            rgb[:] = color[:3]
        else:
            rows = np.where(M.any(axis=1))[0]
            t = np.clip((np.arange(ch) - rows[0]) / max(1, rows[-1] - rows[0]), 0, 1)
            c1, c2 = np.array(color[:3], float), np.array(grad[:3], float)
            rgb[:] = (c1[None, :] + (c2 - c1)[None, :] * t[:, None])[:, None, :]
        tam = min(x1 - x0, y1 - y0)
        if desp is None:
            desp = max(3.0, min(36.0, 0.13 * tam))
        if ESTILO == "brillo3d" and (sombra > 0 or brillo > 0):
            # --- look "3D brilloso": volumen por mapa de normales -------------
            # altura = máscara desenfocada -> normales -> difusa + especular
            r = max(2.0, min(0.24 * tam, 70.0)) * s
            hmap = desenfoque_float(M.astype(np.float32), r * 0.55)
            gy, gx = np.gradient(hmap)
            fuerza = r * 2.2
            nx, ny = -gx * fuerza, -gy * fuerza
            nz = np.ones_like(nx)
            inv = 1.0 / np.sqrt(nx * nx + ny * ny + 1.0)
            nx, ny, nz = nx * inv, ny * inv, nz * inv
            Lx, Ly, Lz = LUZ3D
            dif = np.clip(nx * Lx + ny * Ly + nz * Lz, 0, 1)
            Hx, Hy, Hz = MEDIO3D
            esp = np.clip(nx * Hx + ny * Hy + nz * Hz, 0, 1) ** 38
            # rebote (rim light) en el borde opuesto a la luz
            rim = np.clip(-(nx * Lx + ny * Ly), 0, 1) ** 2 * (1 - nz)
            amb = 0.50 - 0.25 * sombra
            k_dif = (1.0 - amb) / Lz * 1.02
            shade = amb + k_dif * dif
            rgb *= shade[:, :, None]
            tinte_sombra = np.array([70, 40, 140], np.float32)
            rgb += tinte_sombra * ((1 - dif) * 0.18 * sombra)[:, :, None]
            rgb += (np.array(RIM, np.float32) * (rim * 0.55)[:, :, None])
            rgb += 255.0 * (esp * (0.35 + brillo * 2.2))[:, :, None]
        else:
            # --- cel-shading clásico: brillo de borde + banda de sombra dura ---
            if brillo > 0:
                hi = M & ~_desplazar(M, -luz[0] * desp * s * 0.35, -luz[1] * desp * s * 0.35)
                rgb[hi] = rgb[hi] + (255 - rgb[hi]) * brillo
            if sombra > 0:
                sh = M & ~_desplazar(M, luz[0] * desp * s, luz[1] * desp * s)
                tinte = np.array([40, 25, 95], np.float32)
                rgb[sh] = rgb[sh] * (1 - sombra) + tinte * sombra * 0.45
        a = np.zeros((ch, cw), np.uint8)
        a[M] = alpha
        out = np.concatenate([rgb.clip(0, 255).astype(np.uint8), a[:, :, None]], axis=2)
        if borde > 0:
            O = _dilatar(M, borde * s) & ~M
            out[O] = (*TINTA, 255)
        componer_seguro(self.img, Image.fromarray(out, "RGBA"), bx0, by0)

    def plano(self, prims, color, alpha=255):
        """Relleno plano sin contorno ni sombreado (sombras proyectadas, brillos)."""
        self.forma(prims, color, borde=0, sombra=0, brillo=0, alpha=alpha)

    def texto(self, xy, txt, size, color, anchor="mm", stroke=0, stroke_color=TINTA):
        d = ImageDraw.Draw(self.img)
        d.text((xy[0] * self.ss, xy[1] * self.ss), txt, font=fuente(size * self.ss),
               fill=color, anchor=anchor, stroke_width=int(stroke * self.ss),
               stroke_fill=stroke_color)

    def resplandor(self, cx, cy, r, color, alpha=160):
        s = self.ss
        R = int(r * s)
        yy, xx = np.mgrid[-R:R, -R:R]
        d = np.sqrt(xx ** 2 + yy ** 2) / R
        a = (np.clip(1 - d, 0, 1) ** 2 * alpha).astype(np.uint8)
        arr = np.zeros((2 * R, 2 * R, 4), np.uint8)
        arr[..., :3] = color[:3]
        arr[..., 3] = a
        componer_seguro(self.img, Image.fromarray(arr, "RGBA"), int(cx * s - R), int(cy * s - R))

    def pegar(self, img, xy):
        self.img.alpha_composite(img, (int(xy[0] * self.ss), int(xy[1] * self.ss)))

    def final(self) -> Image.Image:
        return self.img.resize((E_(self.w), E_(self.h)), Image.LANCZOS)


# ---------------------------------------------------------------------------
# PERSONAJE Y UTILERÍA (dibujados por código, reutilizables en cualquier escena)
# ---------------------------------------------------------------------------
PIEL = (247, 192, 140)
PELO = (226, 104, 38)
SUDADERA = (38, 168, 160)
NARANJA = (255, 150, 40)
JEANS = (48, 72, 160)
ZAPA = (225, 52, 64)


def _mapeador(ox, oy, k):
    P = lambda x, y: (ox + x * k, oy + y * k)
    E = lambda cx, cy, rx, ry: ("ell", (*P(cx - rx, cy - ry), *P(cx + rx, cy + ry)))
    PL = lambda pts: ("poly", [P(*q) for q in pts])
    LN = lambda pts, w: ("line", [P(*q) for q in pts], w * k)
    RR = lambda x0, y0, x1, y1, r: ("rrect", (*P(x0, y0), *P(x1, y1)), r * k)
    return P, E, PL, LN, RR


def dibujar_cheque(p: Pintor, x0, y0, x1, y1, k=1.0):
    """Cheque gigante de broma (coordenadas lógicas del pintor)."""
    w, h = x1 - x0, y1 - y0
    b = 5 * k
    p.forma([("rrect", (x0, y0, x1, y1), 10 * k)], (226, 246, 214), b,
            grad=(196, 230, 190), desp=8 * k)
    p.forma([("rrect", (x0 + 0.03 * w, y0 + 0.06 * h, x1 - 0.03 * w, y1 - 0.06 * h), 6 * k),
             ("-rrect", (x0 + 0.04 * w, y0 + 0.08 * h, x1 - 0.04 * w, y1 - 0.08 * h), 5 * k)],
            (60, 150, 90), 0, sombra=0, brillo=0)
    p.texto((x0 + 0.07 * w, y0 + 0.2 * h), "BANCO DE LA RISA", 0.12 * h, (30, 90, 60), "lm")
    p.texto((x1 - 0.07 * w, y0 + 0.2 * h), "Nº 0001", 0.09 * h, (30, 90, 60), "rm")
    p.texto((x0 + 0.1 * w, y0 + 0.45 * h), "Páguese a: TITO", 0.11 * h, TINTA, "lm")
    p.forma([("rrect", (x0 + 0.52 * w, y0 + 0.34 * h, x1 - 0.12 * w, y0 + 0.58 * h), 6 * k)],
            (255, 255, 240), 3 * k, sombra=0.12, desp=4 * k)
    p.texto((x0 + 0.70 * w, y0 + 0.46 * h), "$1.000.000", 0.13 * h, (20, 110, 60), "mm")
    p.texto((x0 + 0.07 * w, y0 + 0.68 * h), "Un millón de dólares (es broma)", 0.075 * h,
            (60, 80, 70), "lm")
    # firma
    pts = [(x0 + 0.6 * w + i * 0.03 * w, y0 + 0.8 * h + math.sin(i * 1.7) * 0.05 * h)
           for i in range(10)]
    p.forma([("line", pts, 3.5 * k)], (30, 40, 120), 0, sombra=0, brillo=0)
    # sello rojo "BROMA"
    cx, cy, r = x0 + 0.3 * w, y0 + 0.86 * h, 0.1 * h
    p.forma([("ell", (cx - 2.4 * r, cy - r, cx + 2.4 * r, cy + r)),
             ("-ell", (cx - 2.1 * r, cy - 0.75 * r, cx + 2.1 * r, cy + 0.75 * r))],
            (220, 40, 50), 0, sombra=0, brillo=0, alpha=210)
    p.texto((cx, cy), "BROMA", 0.11 * h, (220, 40, 50), "mm")


def _cara(p, E, PL, LN, k, expr, ojos_cerrados, piel, ceja):
    """Ojos, cejas, nariz y boca según la expresión.
    expr: feliz | sorpresa | triste | preocupado | serio | enojado | picaro | celebra"""
    b = 5 * k
    # ojos
    if ojos_cerrados:
        for sx in (-1, 1):
            p.forma([LN([(sx * 62, -440), (sx * 40, -430), (sx * 18, -440)], 7)], TINTA, 0,
                    sombra=0, brillo=0)
    elif expr == "sorpresa":
        for sx in (-1, 1):
            p.forma([E(sx * 42, -452, 31, 40)], (255, 255, 255), b, sombra=0.12, desp=6 * k)
            p.plano([E(sx * 42, -448, 8, 9)], TINTA)
            p.plano([E(sx * 42 + 4, -453, 3, 3)], (255, 255, 255))
    else:
        dy = 6 if expr in ("triste", "preocupado") else 0
        rp = 10 if expr == "preocupado" else 13
        for sx in (-1, 1):
            p.forma([E(sx * 40, -442, 25, 31)], (255, 255, 255), b, sombra=0.12, desp=6 * k)
            p.plano([E(sx * 40 + 3, -438 + dy, rp, rp + 3)], (40, 28, 45))
            p.plano([E(sx * 40 + 8, -446 + dy, 5, 5)], (255, 255, 255))
            # párpados
            if expr in ("triste", "preocupado"):
                p.forma([PL([(sx * 14, -478), (sx * 68, -478), (sx * 68, -452), (sx * 14, -462)])],
                        piel, 0, sombra=0, brillo=0)
                p.forma([LN([(sx * 16, -461), (sx * 66, -451)], 5)], TINTA, 0, sombra=0, brillo=0)
            elif expr in ("serio", "enojado", "picaro"):
                yb = -448 if expr != "picaro" else (-452 if sx < 0 else -460)
                p.forma([PL([(sx * 12, -480), (sx * 70, -480), (sx * 70, yb), (sx * 12, yb)])],
                        piel, 0, sombra=0, brillo=0)
                p.forma([LN([(sx * 14, yb), (sx * 67, yb)], 5)], TINTA, 0, sombra=0, brillo=0)
    # cejas
    for sx in (-1, 1):
        if expr == "sorpresa":
            pts = [(sx * 68, -501), (sx * 44, -513), (sx * 18, -505)]
        elif expr in ("triste", "preocupado"):
            pts = [(sx * 70, -482), (sx * 44, -490), (sx * 18, -503)]
        elif expr == "enojado":
            pts = [(sx * 70, -500), (sx * 44, -494), (sx * 18, -478)]
        elif expr == "picaro" and sx > 0:
            pts = [(sx * 68, -500), (sx * 44, -512), (sx * 18, -500)]
        else:
            pts = [(sx * 68, -484), (sx * 44, -496), (sx * 18, -488)]
        p.forma([LN(pts, 11)], ceja, 0, sombra=0, brillo=0)
    # nariz
    p.forma([E(0, -410, 11, 8)], oscurecer(piel, 0.9), 3 * k, sombra=0.2, desp=3 * k)
    # boca
    if expr == "sorpresa":
        p.forma([E(0, -368, 22, 30)], (110, 25, 40), b, sombra=0, brillo=0)
        p.plano([E(0, -350, 14, 9)], (240, 110, 120))
    elif expr in ("feliz", "celebra"):
        h = 30 if expr == "feliz" else 40
        sonrisa = [(-42, -388)] + [(-math.cos(a) * 42, -388 + math.sin(a) * h)
                                   for a in np.linspace(0, math.pi, 14)] + [(42, -388)]
        p.forma([PL(sonrisa)], (120, 30, 45), b, sombra=0, brillo=0)
        p.plano([PL([(-37, -387), (37, -387), (32, -375), (-32, -375)])], (255, 255, 255))
        p.plano([E(4, -388 + h * 0.75, 15, 8)], (240, 110, 120))
    elif expr == "triste":
        arco = [(-math.cos(a) * 28, -366 - math.sin(a) * 14) for a in np.linspace(0, math.pi, 10)]
        p.forma([LN(arco, 8)], (110, 25, 40), 0, sombra=0, brillo=0)
    elif expr == "preocupado":
        onda = [(x, -372 + math.sin(x / 9) * 5) for x in range(-30, 31, 6)]
        p.forma([LN(onda, 7)], (110, 25, 40), 0, sombra=0, brillo=0)
    elif expr == "picaro":
        arco = [(-30 + i * 7, -378 + (i - 6) ** 2 * -0.4 + i * 1.5) for i in range(10)]
        p.forma([LN(arco, 8)], (110, 25, 40), 0, sombra=0, brillo=0)
    else:  # serio / enojado
        p.forma([LN([(-28, -372), (28, -372)], 8)], (110, 25, 40), 0, sombra=0, brillo=0)


def _gotas(p, PL, k, lado=1):
    for (gx, gy, gs) in ((150, -540, 1.0), (178, -490, 0.7), (-160, -520, 0.8)):
        gota = [(gx, gy - 30 * gs), (gx + 14 * gs, gy), (gx + 10 * gs, gy + 12 * gs),
                (gx, gy + 16 * gs), (gx - 10 * gs, gy + 12 * gs), (gx - 14 * gs, gy)]
        p.forma([PL(gota)], (150, 215, 255), 4 * k, sombra=0.2, desp=5 * k)


def dibujar_personaje(expr="feliz", ojos_cerrados=False, pose="cheque", k=1.0, sudor=None):
    """Tito.  Devuelve (sprite RGBA, ancla_x, ancla_y) con el ancla en los pies.
    pose: cheque | sorpresa (manos en la cara) | normal | celebra | telefono | bolsas"""
    WW, HH = 600, 760
    p = Pintor(WW * k, HH * k)
    ox, oy = 300 * k, 720 * k
    P, E, PL, LN, RR = _mapeador(ox, oy, k)
    b = 6 * k
    oscuro_sud = oscurecer(SUDADERA, 0.7)
    if sudor is None:
        sudor = pose == "sorpresa" or expr == "preocupado"

    # piernas y zapatillas
    p.forma([PL([(-58, -185), (-6, -185), (-12, -30), (-54, -30)])], JEANS, b)
    p.forma([PL([(6, -185), (58, -185), (54, -30), (12, -30)])], JEANS, b)
    for sx in (-1, 1):
        p.forma([RR(min(sx * 84, sx * 4), -46, max(sx * 84, sx * 4), 0, 18)], ZAPA, b)
        p.forma([RR(min(sx * 84, sx * 4), -14, max(sx * 84, sx * 4), 0, 7)], (245, 245, 250),
                b * 0.6, sombra=0.15)
    # brazos detrás del cheque
    if pose == "cheque":
        for sx in (-1, 1):
            p.forma([LN([(sx * 78, -330), (sx * 150, -270), (sx * 214, -212)], 46)], SUDADERA, b)
    if pose == "celebra":
        for sx in (-1, 1):
            p.forma([LN([(sx * 80, -335), (sx * 150, -420), (sx * 168, -520)], 44)], SUDADERA, b)
            p.forma([E(sx * 170, -535, 28, 30)], PIEL, b, desp=8 * k)
    # capucha y torso
    p.forma([E(0, -348, 84, 30)], oscuro_sud, b)
    p.forma([PL([(-84, -352), (84, -352), (98, -170), (-98, -170)])], SUDADERA, b, desp=22 * k)
    p.forma([PL([(-90, -292), (91, -292), (94, -256), (-94, -256)])], NARANJA, b * 0.6,
            sombra=0.25)
    p.forma([PL([(-52, -226), (52, -226), (62, -182), (-62, -182)])], oscurecer(SUDADERA, 0.85),
            b * 0.6, sombra=0.15)
    p.forma([LN([(-18, -340), (-22, -300)], 6), LN([(18, -340), (22, -300)], 6)],
            (240, 240, 240), 2 * k, sombra=0)
    # brazos delante del torso
    if pose in ("normal", "bolsas", "telefono"):
        for sx in (-1, 1):
            if pose == "telefono" and sx < 0:
                continue
            p.forma([LN([(sx * 84, -335), (sx * 122, -262), (sx * 118, -192)], 42)], SUDADERA, b)
            if pose == "bolsas":
                col = (230, 70, 120) if sx < 0 else (255, 200, 50)
                p.forma([LN([(sx * 100, -175), (sx * 118, -205), (sx * 136, -175)], 6)], TINTA, 0,
                        sombra=0, brillo=0)
                p.forma([RR(sx * 118 - 50, -178, sx * 118 + 50, -50, 10)], col, b, desp=12 * k)
                p.texto(P(sx * 118, -115), "$", 46 * k, (255, 255, 255), stroke=3 * k)
            p.forma([E(sx * 118, -182, 25, 27)], PIEL, b, desp=8 * k)
    if pose == "telefono":
        p.forma([LN([(-84, -335), (-126, -262), (-46, -246)], 42)], SUDADERA, b)
        p.forma([RR(-78, -330, -14, -226, 12)], (35, 35, 50), b, desp=8 * k)
        p.forma([RR(-72, -322, -20, -236, 8)], (120, 230, 255), 0, sombra=0.1, desp=4 * k)
        p.resplandor(*P(-46, -280), 70 * k, (120, 230, 255), 70)
        p.forma([E(-40, -244, 26, 24)], PIEL, b, desp=8 * k)
    # cuello, orejas, cabeza
    p.forma([RR(-24, -372, 24, -338, 8)], oscurecer(PIEL, 0.85), b)
    p.forma([E(-106, -440, 22, 28)], PIEL, b)
    p.forma([E(106, -440, 22, 28)], PIEL, b)
    p.forma([E(0, -448, 110, 114)], PIEL, b, desp=24 * k)
    p.plano([E(-64, -402, 20, 11)], (255, 120, 120), 110)
    p.plano([E(64, -402, 20, 11)], (255, 120, 120), 110)
    # pelo en picos
    pelo = [(-114, -440), (-118, -505), (-98, -556), (-66, -592), (-34, -574), (-4, -616),
            (30, -584), (70, -606), (86, -564), (116, -526), (114, -440), (96, -478),
            (64, -492), (24, -484), (-18, -497), (-60, -488), (-96, -470)]
    p.forma([PL(pelo)], PELO, b, desp=18 * k)
    p.forma([LN([(-60, -560), (-40, -520)], 5), LN([(20, -575), (30, -530)], 5),
             LN([(70, -570), (70, -530)], 5)], oscurecer(PELO, 0.7), 0, sombra=0, brillo=0)
    for (a0, a1) in (((-78, -552), (-58, -575)), ((-12, -585), (4, -604)), ((44, -580), (62, -590)),
                     ((-50, -530), (-30, -560))):
        p.forma([LN([a0, a1], 4.5)], (255, 250, 235), 0, sombra=0, brillo=0, alpha=230)
    _cara(p, E, PL, LN, k, expr, ojos_cerrados, PIEL, oscurecer(PELO, 0.5))
    # cheque y manos
    if pose == "cheque":
        x0, y0 = P(-225, -335)
        x1, y1 = P(225, -150)
        dibujar_cheque(p, x0, y0, x1, y1, k)
        for sx in (-1, 1):
            p.forma([E(sx * 226, -205, 26, 28)], PIEL, b, desp=8 * k)
    if pose == "sorpresa":
        for sx in (-1, 1):
            p.forma([LN([(sx * 80, -335), (sx * 170, -300), (sx * 122, -392)], 46)], SUDADERA, b)
            p.forma([E(sx * 112, -402, 30, 38)], PIEL, b, desp=8 * k)
            p.forma([LN([(sx * 98, -428), (sx * 100, -390)], 3)], oscurecer(PIEL, 0.75), 0,
                    sombra=0, brillo=0)
    if sudor:
        _gotas(p, PL, k)
    return p.final(), E_(ox), E_(oy)


GER_PIEL = (205, 142, 105)
GER_PELO = (222, 222, 232)
GER_TRAJE = (44, 52, 108)


def dibujar_gerente(expr="serio", ojos_cerrados=False, pose="normal", k=1.0):
    """La gerente del banco (traje azul, moño gris, gafas)."""
    WW, HH = 600, 760
    p = Pintor(WW * k, HH * k)
    ox, oy = 300 * k, 720 * k
    P, E, PL, LN, RR = _mapeador(ox, oy, k)
    b = 6 * k
    p.forma([PL([(-56, -185), (-6, -185), (-10, -30), (-50, -30)])], (60, 60, 75), b)
    p.forma([PL([(6, -185), (56, -185), (50, -30), (10, -30)])], (60, 60, 75), b)
    for sx in (-1, 1):
        p.forma([RR(min(sx * 76, sx * 4), -40, max(sx * 76, sx * 4), 0, 14)], (30, 28, 40), b)
    # pelo trasero
    p.forma([E(0, -452, 124, 122)], GER_PELO, b, desp=20 * k)
    p.forma([E(0, -590, 52, 42)], GER_PELO, b, desp=12 * k)
    # torso
    p.forma([PL([(-86, -352), (86, -352), (100, -170), (-100, -170)])], GER_TRAJE, b, desp=22 * k)
    p.forma([PL([(-34, -352), (34, -352), (0, -270)])], (245, 245, 250), b * 0.6, sombra=0.15)
    for i in range(7):
        a = math.pi * (0.15 + 0.7 * i / 6)
        p.forma([E(math.cos(a) * 34, -352 + math.sin(a) * 40, 7, 7)], (250, 248, 240), 2 * k,
                sombra=0.1, desp=2 * k)
    p.forma([LN([(-34, -350), (-10, -230)], 5), LN([(34, -350), (10, -230)], 5)],
            oscurecer(GER_TRAJE, 0.6), 0, sombra=0, brillo=0)
    if pose == "cruzados":
        p.forma([LN([(-88, -330), (-110, -250), (60, -245)], 44)], GER_TRAJE, b)
        p.forma([LN([(88, -330), (110, -258), (-60, -262)], 44)], aclarar(GER_TRAJE, 0.08), b)
        p.forma([E(-62, -262, 24, 22)], GER_PIEL, b)
        p.forma([E(62, -246, 24, 22)], GER_PIEL, b)
    else:
        for sx in (-1, 1):
            p.forma([LN([(sx * 86, -335), (sx * 124, -262), (sx * 120, -192)], 42)], GER_TRAJE, b)
            p.forma([E(sx * 120, -182, 24, 26)], GER_PIEL, b, desp=8 * k)
    p.forma([RR(-24, -372, 24, -338, 8)], oscurecer(GER_PIEL, 0.85), b)
    p.forma([E(0, -448, 106, 112)], GER_PIEL, b, desp=24 * k)
    p.plano([E(-62, -402, 18, 10)], (255, 110, 120), 90)
    p.plano([E(62, -402, 18, 10)], (255, 110, 120), 90)
    flequillo = [(-112, -430), (-110, -510), (-70, -562), (0, -575), (70, -562), (110, -510),
                 (112, -430), (90, -470), (40, -500), (0, -492), (-50, -500), (-90, -470)]
    p.forma([PL(flequillo)], GER_PELO, b, desp=16 * k)
    for (a0, a1) in (((-70, -540), (-40, -556)), ((20, -560), (50, -548))):
        p.forma([LN([a0, a1], 4.5)], (255, 255, 255), 0, sombra=0, brillo=0, alpha=230)
    _cara(p, E, PL, LN, k, expr, ojos_cerrados, GER_PIEL, (120, 120, 135))
    # gafas
    for sx in (-1, 1):
        p.forma([E(sx * 42, -442, 36, 32), ("-ell", (*P(sx * 42 - 29, -442 - 25), *P(sx * 42 + 29, -442 + 25)))],
                (150, 35, 60), 2 * k, sombra=0.2, desp=3 * k)
        p.plano([E(sx * 42, -442, 29, 25)], (200, 230, 255), 50)
        p.forma([LN([(sx * 30, -458), (sx * 50, -440)], 3)], (255, 255, 255), 0, sombra=0,
                brillo=0, alpha=170)
    p.forma([LN([(-8, -446), (8, -446)], 6)], (150, 35, 60), 0, sombra=0, brillo=0)
    # labios
    return p.final(), E_(ox), E_(oy)


def mano_con_puno(k=1.0):
    """Mano + manga entrando desde abajo a la derecha (para el primer plano)."""
    p = Pintor(560 * k, 560 * k)
    P, E, PL, LN, RR = _mapeador(0, 0, k)
    b = 6 * k
    p.forma([PL([(150, 180), (300, 140), (560, 420), (560, 560), (360, 560)])], SUDADERA, b,
            desp=26 * k)
    p.forma([PL([(150, 180), (300, 140), (330, 190), (180, 235)])], NARANJA, b * 0.7, sombra=0.25)
    p.forma([RR(120, 70, 300, 200, 46)], PIEL, b, desp=14 * k)
    for i in range(3):
        p.forma([LN([(165 + i * 40, 92), (165 + i * 40, 128)], 4)], oscurecer(PIEL, 0.72), 0,
                sombra=0, brillo=0)
    p.forma([E(130, 130, 34, 28)], PIEL, b, desp=8 * k)
    return p.final()


# ---------------------------------------------------------------------------
# ESCENAS
# ---------------------------------------------------------------------------
ESCENAS: dict = {}


def registrar_escena(nombre):
    def deco(cls):
        ESCENAS[nombre] = cls
        return cls
    return deco


@dataclass
class Toma:
    escena: str
    texto: str
    camara: dict
    extra: dict = field(default_factory=dict)
    inicio: float = 0.0
    fin: float = 0.0
    palabras: list = field(default_factory=list)  # [(t0, t1, palabra)] absolutos

    @property
    def dur(self):
        return self.fin - self.inicio


class Escena:
    """Base.  Subclases:
      preparar()   -> dibuja las capas estáticas (UNA vez por variante, se cachea)
      variante()   -> tupla con los parámetros que cambian el dibujo (expr, pose…)
      configurar() -> ajustes por toma (tiempos de eventos)
      capas(t,dur) -> [(imagen RGBA, profundidad)] del frame
      FOCOS        -> puntos de interés {nombre: (zoom, cx, cy)} para la cámara auto"""
    _cache: dict = {}
    FOCOS = {"general": (1.08, 0.5, 0.5)}

    def __init__(self, toma: Toma):
        self.toma = toma
        clave = (type(self).__name__, self.variante())
        if clave not in Escena._cache:
            self.preparar()
            Escena._cache[clave] = {k: v for k, v in self.__dict__.items() if k != "toma"}
        else:
            self.__dict__.update(Escena._cache[clave])
        self.configurar()

    def p(self, nombre, defecto=None):
        """parámetro de la toma (del guion)"""
        return self.toma.extra.get(nombre, defecto)

    def variante(self):
        return ()

    def preparar(self):
        pass

    def configurar(self):
        pass

    def capas(self, t: float, dur: float):
        raise NotImplementedError

    def efectos(self, t: float, dur: float) -> dict:
        return {}

    def t_palabra(self, palabra: str, defecto: float) -> float:
        """Tiempo local (s) en que se pronuncia `palabra` dentro de la toma."""
        clave = palabra.lower().strip(".,;:!¡¿?…")
        for t0, _, w in self.toma.palabras:
            if w.lower().strip(".,;:!¡¿?…") == clave:
                return t0 - self.toma.inicio
        return defecto


def parpadeo(t: float) -> bool:
    for c in (0.9, 2.6, 4.1, 6.3, 8.2):
        if c <= t % 9.0 < c + 0.12:
            return True
    return False


@registrar_escena("banco_exterior")
class BancoExterior(Escena):
    FOCOS = {"general": (1.05, 0.50, 0.45), "cara": (1.75, 0.603, 0.43),
             "cheque": (1.45, 0.60, 0.58), "cajero": (1.6, 0.737, 0.48),
             "letrero": (1.6, 0.59, 0.24), "tito": (1.3, 0.60, 0.5)}

    def variante(self):
        return (self.p("expr", "feliz"), self.p("pose", "cheque"))

    def preparar(self):
        log("  dibujando escena: banco exterior (atardecer)")
        # --- fondo (cielo + ciudad lejana), profundidad 0.6
        fondo = gradiente_v(LW, LH, [(0, (72, 52, 150)), (0.35, (200, 95, 140)),
                                     (0.62, (255, 160, 110)), (0.8, (255, 205, 130)),
                                     (1, (255, 215, 150))])
        p = Pintor(LW, LH)
        p.pegar(fondo.resize((LW * SS, LH * SS)), (0, 0))
        p.resplandor(380, 640, 420, (255, 235, 170), 200)
        p.forma([("ell", (300, 560, 460, 720))], (255, 230, 150), 0, sombra=0, brillo=0)
        for (cx, cy, s) in ((520, 230, 1.0), (1500, 150, 1.3), (2050, 300, 0.9)):
            nube = [("ell", (cx - 120 * s, cy - 30 * s, cx + 40 * s, cy + 40 * s)),
                    ("ell", (cx - 40 * s, cy - 70 * s, cx + 110 * s, cy + 40 * s)),
                    ("ell", (cx + 60 * s, cy - 20 * s, cx + 190 * s, cy + 40 * s))]
            p.forma(nube, (255, 190, 200), 5, sombra=0.28, desp=14)
        rng = np.random.default_rng(7)
        x = -40
        while x < LW:
            bw = int(rng.integers(140, 260))
            bh = int(rng.integers(260, 560))
            col = mezclar((90, 70, 170), (60, 60, 140), rng.random())
            p.forma([("rect", (x, 930 - bh, x + bw, 940))], col, 5, sombra=0.3, desp=18)
            for wy in range(930 - bh + 40, 900, 60):
                for wx in range(x + 22, x + bw - 30, 46):
                    if rng.random() < 0.55:
                        p.plano([("rect", (wx, wy, wx + 22, wy + 30))], (255, 214, 120), 230)
            x += bw + int(rng.integers(-10, 30))
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(2.5))   # profundidad de campo

        # --- plano principal: banco, acera, calle, farola, profundidad 1.0
        p = Pintor(LW, LH)
        p.forma([("rect", (-10, 1060, LW + 10, LH + 10))], (52, 58, 112), 0, sombra=0,
                grad=(34, 36, 80), brillo=0)
        for xx in range(-100, LW, 300):
            p.plano([("poly", [(xx, 1180), (xx + 170, 1180), (xx + 160, 1196), (xx - 10, 1196)])],
                    (255, 205, 70), 230)
        p.forma([("rect", (-20, 935, LW + 20, 1062))], (176, 172, 206), 6, sombra=0.2, desp=10,
                grad=(150, 146, 186))
        p.forma([("rect", (-20, 1040, LW + 20, 1066))], (120, 116, 160), 5, sombra=0.2)
        for xx in range(-20, LW, 160):
            p.plano([("line", [(xx, 940), (xx - 40, 1040)], 3)], (130, 126, 170), 200)
        # edificio del banco
        AZ = (55, 95, 200)
        CREMA = (246, 226, 184)
        p.forma([("rect", (760, 230, 1960, 945))], AZ, 6, sombra=0.32, desp=30, grad=(45, 75, 170))
        p.forma([("poly", [(730, 200), (1360, 50), (1990, 200)])], CREMA, 6, desp=20)
        p.forma([("poly", [(830, 185), (1360, 85), (1890, 185)])], (70, 110, 210), 4, sombra=0.25)
        p.forma([("ell", (1320, 105, 1400, 180)), ("-ell", (1345, 100, 1420, 170))],
                (255, 205, 60), 4, desp=6)
        p.forma([("rect", (720, 195, 2000, 252))], CREMA, 6, desp=14)
        p.forma([("rrect", (1050, 272, 1670, 352), 12)], (28, 34, 80), 6, sombra=0.2)
        p.texto((1360, 312), "BANCO LUNA", 56, (255, 210, 70), "mm", stroke=3,
                stroke_color=(120, 70, 10))
        for cx in (810, 1910):
            p.forma([("rect", (cx - 42, 252, cx + 42, 945))], CREMA, 6, desp=24)
            p.forma([("rect", (cx - 56, 252, cx + 56, 290))], CREMA, 5, desp=10)
            p.forma([("rect", (cx - 56, 905, cx + 56, 945))], CREMA, 5, desp=10)
        # ventana iluminada (izquierda)
        p.forma([("rrect", (905, 430, 1135, 780), 20)], (255, 205, 100), 6, sombra=0.25,
                grad=(255, 150, 70), desp=20)
        p.forma([("line", [(1020, 430), (1020, 780)], 10), ("line", [(905, 600), (1135, 600)], 10)],
                CREMA, 4, sombra=0)
        p.resplandor(1020, 600, 220, (255, 200, 110), 70)
        # puerta
        p.forma([("rrect", (1215, 470, 1440, 945), 14)], (110, 60, 40), 6, desp=26)
        p.forma([("rect", (1240, 500, 1415, 700))], (140, 210, 240), 5, sombra=0.35, desp=40,
                grad=(90, 150, 210))
        p.forma([("ell", (1395, 720, 1415, 740))], (255, 210, 70), 3)
        # cajero automático empotrado
        p.forma([("rrect", (1560, 440, 1840, 900), 18)], (150, 165, 195), 6, desp=24)
        p.forma([("rrect", (1580, 455, 1820, 505), 8)], (30, 40, 90), 4, sombra=0.1)
        p.texto((1700, 480), "CAJERO 24H", 28, (110, 235, 255), "mm")
        p.forma([("rrect", (1600, 530, 1800, 660), 10)], (130, 235, 255), 5, sombra=0.18,
                grad=(70, 170, 230), desp=10)
        p.resplandor(1700, 595, 170, (120, 230, 255), 90)
        for i in range(3):
            for j in range(3):
                p.forma([("rect", (1610 + j * 34, 690 + i * 30, 1636 + j * 34, 712 + i * 30))],
                        (235, 235, 240), 3, sombra=0.2, desp=3)
        for i, c in enumerate(((230, 60, 60), (250, 210, 60), (60, 190, 90))):
            p.forma([("rect", (1730, 690 + i * 30, 1790, 712 + i * 30))], c, 3, sombra=0.2, desp=3)
        p.forma([("rect", (1610, 800, 1790, 826))], (60, 70, 100), 4, sombra=0)
        p.forma([("rect", (1620, 808, 1780, 816))], (10, 10, 20), 0, sombra=0, brillo=0)
        p.forma([("rect", (740, 940, 1980, 972))], CREMA, 5, desp=8)
        # farola
        p.plano([("poly", [(410, 1040), (450, 1040), (760, 1150), (700, 1160)])], (30, 20, 70), 90)
        p.forma([("rect", (408, 300, 448, 1045))], (44, 44, 78), 6, desp=10)
        p.forma([("rect", (390, 1010, 466, 1048))], (44, 44, 78), 5)
        p.forma([("poly", [(370, 300), (486, 300), (460, 230), (396, 230)])], (44, 44, 78), 6)
        p.forma([("rrect", (388, 300, 468, 360), 10)], (255, 236, 160), 5, sombra=0.15)
        p.resplandor(428, 330, 300, (255, 220, 140), 150)
        self.principal = p.final()

        # --- personaje (sprites: ojos abiertos / cerrados)
        ex, po = self.variante()
        self.tito = dibujar_personaje(ex, False, po, 1.0)
        self.tito_blink = dibujar_personaje(ex, True, po, 1.0)
        self.pies = (1390, 1010)
        # sombra proyectada del personaje (alargada hacia la derecha)
        ps = Pintor(LW, LH)
        x, y = self.pies
        ps.plano([("poly", [(x - 80, y), (x + 80, y), (x + 380, y + 50), (x + 180, y + 60)])],
                 (30, 20, 70), 110)
        self.sombra = ps.final()

        # --- primer término (parallax 1.3): hidrante + papelera
        p = Pintor(LW, LH)
        p.forma([("rrect", (120, 900, 230, 1090), 18)], (210, 50, 55), 6, desp=20)
        p.forma([("ell", (110, 860, 240, 940))], (230, 60, 60), 6, desp=16)
        p.forma([("rrect", (95, 960, 255, 995), 10)], (230, 60, 60), 5)
        p.forma([("rrect", (2140, 880, 2330, 1110), 20)], (70, 150, 110), 6, desp=24)
        p.forma([("rrect", (2125, 860, 2345, 905), 12)], (90, 175, 130), 5)
        self.frente = p.final()

    def capas(self, t, dur):
        img, ax, ay = (self.tito_blink if parpadeo(t) else self.tito)
        bob = math.sin(t * 2 * math.pi * 0.9) * 4
        principal = self.principal.copy()
        principal.alpha_composite(self.sombra)
        componer_seguro(principal, img, E_(self.pies[0]) - ax, E_(self.pies[1] + bob) - ay)
        return [(self.fondo, 0.55), (principal, 1.0), (self.frente, 1.35)]


@registrar_escena("cajero_primer_plano")
class CajeroPrimerPlano(Escena):
    SLOT_Y = 905
    CHK = (460, 220)
    PANTALLA = (660, 270, 1460, 720)

    FOCOS = {"general": (1.1, 0.5, 0.5), "ranura": (1.6, 0.668, 0.70),
             "pantalla": (1.35, 0.46, 0.38), "teclado": (1.5, 0.33, 0.75)}

    def configurar(self):
        dur = self.toma.dur or 3.5
        self.t_ok = self.t_palabra(self.p("evento", "depósito"), 0.7 * dur)
        if self.p("evento") is None and self.toma.extra.get("sin_evento"):
            self.t_ok = 1e9

    def preparar(self):
        toma = self.toma
        log("  dibujando escena: cajero en primer plano")
        # pared de azulejos
        p = Pintor(LW, LH)
        p.forma([("rect", (-10, -10, LW + 10, LH + 10))], (70, 80, 170), 0, sombra=0, brillo=0,
                grad=(40, 44, 110))
        for fila, y in enumerate(range(0, LH, 110)):
            off = 0 if fila % 2 == 0 else 110
            for x in range(-220 + off, LW, 220):
                p.forma([("rect", (x + 6, y + 6, x + 214, y + 104))], (88, 96, 190), 4,
                        sombra=0.28, desp=12, grad=(66, 70, 150))
        p.resplandor(150, 200, 700, (255, 190, 120), 120)
        self.fondo = p.final()

        # cuerpo del cajero
        p = Pintor(LW, LH)
        AZ = (68, 112, 205)
        p.plano([("rrect", (420, 80, 1960, LH + 60), 40)], (20, 14, 50), 120)
        p.forma([("rrect", (380, 40, 1920, LH + 60), 40)], AZ, 8, desp=40, grad=(50, 85, 170))
        p.forma([("rrect", (420, 70, 1880, 200), 20)], (26, 30, 80), 6, sombra=0.15)
        p.texto((1150, 135), "CAJERO AUTOMÁTICO · 24 H", 62, (110, 235, 255), "mm")
        x0, y0, x1, y1 = self.PANTALLA
        p.forma([("rrect", (x0 - 40, y0 - 40, x1 + 40, y1 + 40), 26)], (40, 60, 120), 7,
                sombra=0.25, desp=14)
        for i in range(4):
            yy = y0 + 40 + i * 110
            for xs in (x0 - 110, x1 + 60):
                p.forma([("rrect", (xs, yy, xs + 50, yy + 46), 10)], (215, 220, 235), 5, desp=6)
        # teclado
        dig = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"]
        for i in range(4):
            for j in range(3):
                kx, ky = 600 + j * 140, 820 + i * 112
                p.forma([("rrect", (kx, ky, kx + 116, ky + 90), 14)], (232, 234, 244), 6, desp=9)
                p.texto((kx + 58, ky + 44), dig[i * 3 + j], 46, (40, 40, 70))
        for i, c in enumerate(((228, 60, 60), (250, 205, 50), (60, 190, 90))):
            ky = 820 + i * 112
            p.forma([("rrect", (1040, ky, 1190, ky + 90), 14)], c, 6, desp=9)
        # ranura de cheques
        p.forma([("rrect", (1250, 850, 1830, 990), 18)], (195, 205, 222), 7, desp=12)
        p.forma([("rrect", (1290, 893, 1790, 918), 8)], (14, 12, 26), 4, sombra=0, brillo=0)
        p.texto((1540, 955), "DEPÓSITO DE CHEQUES", 30, (40, 50, 90))
        p.forma([("rrect", (1560, 260, 1820, 340), 14)], (195, 205, 222), 6, desp=8)
        p.forma([("rect", (1590, 292, 1790, 306))], (14, 12, 26), 0, sombra=0, brillo=0)
        self.principal = p.final()

        # pantallas pre-renderizadas
        sw, sh = x1 - x0, y1 - y0
        self.pant = {}
        for estado in ("inserte", "procesando", "aceptado"):
            q = Pintor(sw, sh)
            col = (20, 150, 85) if estado == "aceptado" else (20, 62, 150)
            q.forma([("rect", (0, 0, sw, sh))], col, 0, sombra=0, brillo=0,
                    grad=oscurecer(col, 0.6))
            for yy in range(0, sh, 8):
                q.plano([("rect", (0, yy, sw, yy + 2))], (255, 255, 255), 14)
            if estado == "inserte":
                q.texto((sw / 2, sh * 0.32), "INSERTE SU CHEQUE", 64, (255, 255, 255), stroke=0)
                q.forma([("poly", [(sw / 2 - 60, sh * 0.55), (sw / 2 + 60, sh * 0.55),
                                   (sw / 2, sh * 0.82)])], (255, 220, 60), 5, sombra=0.2)
            elif estado == "procesando":
                q.texto((sw / 2, sh * 0.33), "PROCESANDO…", 70, (255, 255, 255))
                q.forma([("rrect", (90, sh * 0.6, sw - 90, sh * 0.6 + 56), 20)], (10, 30, 80), 5,
                        sombra=0, brillo=0)
            else:
                q.forma([("ell", (sw / 2 - 70, 40, sw / 2 + 70, 180))], (255, 255, 255), 5,
                        sombra=0.15)
                q.forma([("line", [(sw / 2 - 36, 112), (sw / 2 - 8, 140), (sw / 2 + 40, 80)], 18)],
                        (20, 150, 85), 0, sombra=0, brillo=0)
                q.texto((sw / 2, sh * 0.6), "DEPÓSITO ACEPTADO", 66, (255, 255, 255), stroke=4,
                        stroke_color=(10, 80, 40))
                q.texto((sw / 2, sh * 0.82), "$1.000.000,00", 56, (255, 240, 120), stroke=3,
                        stroke_color=(10, 80, 40))
            self.pant[estado] = q.final()

        cw, chh = self.CHK
        q = Pintor(cw + 20, chh + 20)
        dibujar_cheque(q, 10, 10, cw + 10, chh + 10, 0.9)
        self.cheque = q.final()
        self.mano = mano_con_puno(1.0)
        dur = toma.dur or 3.5
        self.t_ok = self.t_palabra(toma.extra.get("evento", "depósito"), 0.7 * dur)

    def capas(self, t, dur):
        img = self.principal.copy()
        cw, chh = self.CHK
        cx = 1540
        # 1) la mano empuja el cheque hacia la ranura; 2) la máquina lo "traga"
        t_ins = 0.38 * dur
        if t < t_ins:
            top = 1060 - (1060 - 720) * ease(t / t_ins)
        else:
            top = 720 - (chh + 10) * ease((t - t_ins) / 0.5)
        top = int(top)
        if top + chh + 20 > self.SLOT_Y:
            componer_seguro(img, self.cheque, E_(cx - cw // 2 - 10), E_(top - 10))
            ys = max(0, top - 12)
            if ys < self.SLOT_Y:
                trozo = self.principal.crop((E_(1240), E_(ys), E_(1840), E_(self.SLOT_Y)))
                img.paste(trozo, (E_(1240), E_(ys)))
        # pantalla
        x0, y0, x1, y1 = self.PANTALLA
        if t >= self.t_ok:
            estado = "aceptado"
        elif t >= t_ins:
            estado = "procesando"
        else:
            estado = "inserte"
        img.paste(self.pant[estado], (E_(x0), E_(y0)))
        if estado == "procesando":
            prog = min(1.0, (t - t_ins) / max(0.2, self.t_ok - t_ins))
            d = ImageDraw.Draw(img)
            sw, sh = x1 - x0, y1 - y0
            bx0, by0 = x0 + 100, y0 + int(sh * 0.6) + 10
            d.rounded_rectangle([E_(bx0), E_(by0), E_(bx0 + (sw - 200) * prog + 1), E_(by0 + 36)], E_(14),
                                fill=(255, 210, 60))
        # mano: acompaña al cheque y luego se retira
        if t < t_ins:
            mx, my = cx - 210, top + chh - 120
        else:
            k = ease((t - t_ins) / 0.6)
            mx, my = cx - 210 + 300 * k, 720 + chh - 120 + 600 * k
        if my < LH:
            componer_seguro(img, self.mano, E_(mx), E_(my))
        # luz LED verde de la ranura (parpadeo)
        d = ImageDraw.Draw(img)
        led_on = (int(t * 6) % 2 == 0) or t >= self.t_ok
        d.ellipse([E_(1800), E_(870), E_(1820), E_(890)], fill=(80, 255, 120) if led_on else (30, 80, 40),
                  outline=TINTA, width=E_(3))
        return [(self.fondo, 0.7), (img, 1.0)]

    def efectos(self, t, dur):
        dt = t - self.t_ok
        if 0 <= dt < 0.6:
            f = 1 - dt / 0.6
            rng = np.random.default_rng(int(t * 1000))
            return {"zoom": 0.07 * f, "sacudida": (rng.normal() * 9 * f, rng.normal() * 9 * f),
                    "tinte": ((90, 255, 140), 0.28 * f)}
        return {}


@registrar_escena("reaccion")
class Reaccion(Escena):
    FOCOS = {"general": (1.12, 0.5, 0.47), "cara": (1.5, 0.5, 0.40), "ojos": (2.0, 0.5, 0.39)}

    def variante(self):
        return (self.p("expr", "sorpresa"), self.p("pose", "sorpresa"))

    def preparar(self):
        log("  dibujando escena: reacción (primer plano)")
        # interior del banco, desenfocado (profundidad de campo)
        p = Pintor(LW, LH)
        p.forma([("rect", (-10, -10, LW + 10, 760))], (240, 196, 92), 0, sombra=0, brillo=0,
                grad=(225, 170, 70))
        p.forma([("rect", (-10, 740, LW + 10, LH + 10))], (40, 112, 92), 6, sombra=0.2,
                grad=(28, 80, 66))
        for xx in range(-10, LW, 190):
            p.forma([("rect", (xx + 20, 790, xx + 170, 1200))], (50, 130, 108), 4, sombra=0.3)
        p.forma([("rect", (140, 120, 760, 620))], (130, 200, 245), 7, sombra=0.3, desp=30,
                grad=(80, 140, 220))
        p.forma([("line", [(450, 120), (450, 620)], 14), ("line", [(140, 370), (760, 370)], 14)],
                (250, 236, 200), 5, sombra=0)
        p.forma([("rrect", (1550, 140, 2140, 300), 16)], (28, 34, 80), 6)
        p.texto((1845, 220), "BANCO LUNA", 66, (255, 210, 70), stroke=3, stroke_color=(120, 70, 10))
        p.forma([("ell", (1700, 380, 1950, 630))], (250, 250, 245), 7, desp=18)
        p.forma([("line", [(1825, 505), (1825, 420)], 9), ("line", [(1825, 505), (1885, 530)], 9)],
                TINTA, 0, sombra=0, brillo=0)
        self.fondo = p.final().filter(ImageFilter.GaussianBlur(4))

        # líneas de concentración (manga), dos variantes que alternan
        self.lineas = []
        for semilla in (1, 2):
            q = Pintor(LW, LH, ss=1)
            rng = np.random.default_rng(semilla)
            cx, cy = LW / 2, LH * 0.42
            R = 1800
            for a in np.arange(0, 2 * math.pi, 2 * math.pi / 70):
                a2 = a + rng.uniform(-0.03, 0.03)
                w = rng.uniform(0.008, 0.02)
                r0 = rng.uniform(420, 620)
                pts = [(cx + math.cos(a2 - w) * R, cy + math.sin(a2 - w) * R),
                       (cx + math.cos(a2 + w) * R, cy + math.sin(a2 + w) * R),
                       (cx + math.cos(a2) * r0, cy + math.sin(a2) * r0)]
                q.plano([("poly", pts)], (255, 250, 235), 170)
            self.lineas.append(q.final())

        self.k = 2.0
        ex, po = self.variante()
        self.tito = dibujar_personaje(ex, False, po, self.k)
        self.tito_blink = dibujar_personaje(ex, True, po, self.k)
        self.manga = ex in ("sorpresa", "celebra", "enojado")
        self.cabeza = (LW // 2, int(LH * 0.43))
        # "!!" de cómic
        q = Pintor(300, 300)
        for i, (x, ang) in enumerate(((90, -8), (190, 10))):
            q.forma([("poly", [(x - 26, 40), (x + 26, 40), (x + 12, 190), (x - 12, 190)]),
                     ("ell", (x - 22, 212, x + 22, 256))], (255, 222, 50), 7, desp=10)
        self.excl = q.final()

    def capas(self, t, dur):
        rng = np.random.default_rng(int(t * FPS))
        img, ax, ay = self.tito_blink if (parpadeo(t + 0.5) and t > 0.5) else self.tito
        temblor = (rng.normal() * 3, rng.normal() * 3)
        hx, hy = self.cabeza
        fx = hx + temblor[0]
        fy = hy + 448 * self.k + temblor[1]   # pies = cabeza + 448 unidades
        capa = Image.new("RGBA", (E_(LW), E_(LH)))
        componer_seguro(capa, img, E_(fx) - ax, E_(fy) - ay)
        # "!!" con pop
        if t > 0.25 and self.manga:
            s = ease_out_back((t - 0.25) / 0.25)
            ex = self.excl.resize((max(1, E_(300 * s)), max(1, E_(300 * s))), Image.BICUBIC)
            componer_seguro(capa, ex, E_(hx + 300) - ex.width // 2, E_(hy - 420) - ex.height // 2)
        if not self.manga:
            return [(self.fondo, 0.5), (capa, 1.0)]
        lin = self.lineas[int(t * 10) % 2]
        return [(self.fondo, 0.5), (lin, 0.8), (capa, 1.0)]

    def efectos(self, t, dur):
        # luz de alarma roja pulsante
        if not self.p("alarma", self.variante()[0] == "sorpresa"):
            return {}
        return {"tinte": ((255, 40, 50), 0.10 + 0.08 * math.sin(t * 2 * math.pi * 1.6))}


# ---------------------------------------------------------------------------
# VOZ (TTS) + TIEMPOS
# ---------------------------------------------------------------------------
async def _tts_edge(texto, voz, rate, pitch, ruta_mp3):
    import edge_tts
    kwargs = dict(rate=rate, pitch=pitch)
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    if proxy:
        kwargs["proxy"] = proxy
    try:
        com = edge_tts.Communicate(texto, voz, boundary="WordBoundary", **kwargs)
    except TypeError:                              # edge-tts < 7
        com = edge_tts.Communicate(texto, voz, **kwargs)
    palabras = []
    with open(ruta_mp3, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                palabras.append([ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7,
                                 ch["text"]])
    return palabras


def decodificar(ffmpeg, ruta, tempo=1.0):
    filtros = ["-af", f"atempo={tempo:.4f}"] if abs(tempo - 1) > 1e-3 else []
    out = subprocess.run([ffmpeg, "-v", "error", "-i", str(ruta), *filtros, "-ac", "1",
                          "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True)
    return np.frombuffer(out.stdout, np.int16).astype(np.float32) / 32768.0


def recortar_silencio(x, umbral=0.012):
    idx = np.where(np.abs(x) > umbral)[0]
    if len(idx) == 0:
        return x, 0.0
    a = max(0, idx[0] - int(0.03 * SR))
    b = min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b], a / SR


def alinear_palabras(texto, palabras, dur):
    """Pasa los tiempos de edge-tts a las palabras originales (con puntuación)."""
    tokens = texto.split()
    if not palabras:  # reparto proporcional a la longitud
        pesos = np.array([max(2, len(t)) for t in tokens], float)
        cum = np.concatenate([[0], np.cumsum(pesos)]) / pesos.sum() * dur
        return [[cum[i], cum[i + 1], tokens[i]] for i in range(len(tokens))]
    if len(tokens) == len(palabras):
        return [[p[0], p[1], tok] for p, tok in zip(palabras, tokens)]
    return palabras


def sintetizar_guion(tomas, args, ffmpeg, tmp):
    """Genera voz por toma, ajusta velocidad para caber en args.duracion y fija
    los tiempos de cada toma y palabra.  Devuelve el audio final (float32)."""
    margen_ini, hueco = 0.12, args.hueco
    rate_pct = args.rate
    auto = args.duracion <= 0
    objetivo = (args.duracion - margen_ini - 0.6 - hueco * (len(tomas) - 1)) if not auto else 1e9
    segmentos = []
    for intento in range(2):
        segmentos = []
        for i, tm in enumerate(tomas):
            if args.sin_voz:
                n = len(tm.texto.split())
                d = n / 2.9
                segmentos.append((np.zeros(int(d * SR), np.float32),
                                  alinear_palabras(tm.texto, [], d)))
                continue
            mp3 = Path(tmp) / f"toma_{i}.mp3"
            if len(tomas) > 12 and i % 10 == 0:
                log(f"voz: toma {i + 1}/{len(tomas)}")
            for intento_red in range(4):
                try:
                    pal = asyncio.run(_tts_edge(tm.texto, args.voz, f"{rate_pct:+d}%",
                                                args.pitch, mp3))
                    break
                except Exception as e:  # red inestable: reintenta
                    if intento_red == 3:
                        raise
                    log(f"voz: reintento por error de red ({e.__class__.__name__})")
                    time.sleep(2 * (intento_red + 1))
            x = decodificar(ffmpeg, mp3)
            x, corte = recortar_silencio(x)
            pal = [[max(0, a - corte), max(0, b - corte), w] for a, b, w in pal]
            segmentos.append((x, alinear_palabras(tm.texto, pal, len(x) / SR)))
        total = sum(len(s[0]) for s in segmentos) / SR
        log(f"voz: {total:.2f}s de locución (rate {rate_pct:+d}%), objetivo ≤ {objetivo:.2f}s")
        if auto or args.sin_voz or 0.97 * objetivo <= total <= objetivo:
            break
        # re-sintetizar más rápido o más lento (más natural que estirar el audio)
        nuevo = int(math.ceil(((1 + rate_pct / 100) * total / (objetivo * 0.99) - 1) * 100))
        nuevo = max(-15, min(45, nuevo))
        if nuevo == rate_pct:
            break
        rate_pct = nuevo
    total = sum(len(s[0]) for s in segmentos) / SR
    tempo = 1.0
    if total > objetivo:  # último recurso: atempo
        tempo = total / objetivo
        log(f"voz: aplicando atempo x{tempo:.3f}")
        nuevos = []
        for i, (x, pal) in enumerate(segmentos):
            wav = Path(tmp) / f"seg_{i}.wav"
            escribir_wav(wav, x)
            nuevos.append((decodificar(ffmpeg, wav, tempo),
                           [[a / tempo, b / tempo, w] for a, b, w in pal]))
        segmentos = nuevos

    # colocar segmentos en la línea de tiempo
    if auto:
        args.duracion = round(margen_ini + sum(len(x) for x, _ in segmentos) / SR
                              + hueco * (len(tomas) - 1) + 0.9, 2)
        log(f"duración automática: {args.duracion:.2f}s")
    n_total = int(args.duracion * SR)
    audio = np.zeros(n_total, np.float32)
    t = margen_ini
    for i, (tm, (x, pal)) in enumerate(zip(tomas, segmentos)):
        tm.inicio = 0.0 if i == 0 else t - hueco / 2
        a = int(t * SR)
        x = x[: max(0, n_total - a)]
        audio[a:a + len(x)] += x
        tm.palabras = [(t + p0, t + p1, w) for p0, p1, w in pal]
        t += len(x) / SR + hueco
    for i, tm in enumerate(tomas):
        tm.fin = tomas[i + 1].inicio if i + 1 < len(tomas) else args.duracion
    pico = np.abs(audio).max()
    if pico > 0:
        audio *= 0.89 / pico     # normaliza a ~-1 dBFS
    return audio


def escribir_wav(ruta, x):
    with wave.open(str(ruta), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


# ---------------------------------------------------------------------------
# SUBTÍTULOS (grandes, centrados abajo, palabra activa resaltada)
# ---------------------------------------------------------------------------
class Subtitulos:
    TAM = 92
    Y = H - 150
    MAX_PAL = 3

    def __init__(self, tomas):
        self.bloques = []   # [(t_ini, t_fin, [(t0, palabra), ...])]
        for tm in tomas:
            actual = []
            for (t0, t1, w) in tm.palabras:
                actual.append((t0, t1, w))
                if len(actual) >= self.MAX_PAL or w[-1] in ",.;:!?…":
                    self.bloques.append(actual)
                    actual = []
            if actual:
                self.bloques.append(actual)
        self.tiempos = []
        for i, b in enumerate(self.bloques):
            ini = b[0][0]
            fin = b[-1][1] + 0.35
            if i + 1 < len(self.bloques):
                fin = min(fin, self.bloques[i + 1][0][0])
            self.tiempos.append((ini, fin))
        self.cache = {}

    def _render(self, i, activa):
        key = (i, activa)
        if key in self.cache:
            return self.cache[key]
        f = fuente(self.TAM)
        pal = [w for _, _, w in self.bloques[i]]
        esp = f.getlength(" ")
        anchos = [f.getlength(w) for w in pal]
        trazo = 10
        ancho = int(sum(anchos) + esp * (len(pal) - 1) + 2 * trazo + 20)
        alto = int(self.TAM * 1.6)
        img = Image.new("RGBA", (ancho, alto))
        d = ImageDraw.Draw(img)
        sombra = Image.new("RGBA", (ancho, alto))
        ds = ImageDraw.Draw(sombra)
        x = trazo + 10
        for j, w in enumerate(pal):
            col = (255, 222, 40) if j == activa else (255, 255, 255)
            ds.text((x + 5, alto / 2 + 7), w, font=f, anchor="lm", fill=(0, 0, 0, 150),
                    stroke_width=trazo, stroke_fill=(0, 0, 0, 150))
            d.text((x, alto / 2), w, font=f, anchor="lm", fill=col, stroke_width=trazo,
                   stroke_fill=TINTA)
            x += anchos[j] + esp
        sombra.alpha_composite(img)
        self.cache[key] = sombra
        return sombra

    def dibujar(self, frame: Image.Image, t: float):
        for i, (ini, fin) in enumerate(self.tiempos):
            if ini <= t < fin:
                activa = 0
                for j, (t0, _, _) in enumerate(self.bloques[i]):
                    if t >= t0:
                        activa = j
                img = self._render(i, activa)
                s = 0.82 + 0.18 * ease_out_back((t - ini) / 0.14)
                if abs(s - 1) > 1e-3:
                    img = img.resize((max(1, int(img.width * s)), max(1, int(img.height * s))),
                                     Image.BICUBIC)
                componer_seguro(frame, img, int(W / 2 - img.width / 2),
                                int(self.Y - img.height / 2))
                return


# ---------------------------------------------------------------------------
# CÁMARA Y COMPOSICIÓN
# ---------------------------------------------------------------------------
def transformar(capa, z, cx, cy, rot_deg):
    z, cx, cy = z / ESC, cx * ESC, cy * ESC     # coordenadas lógicas -> píxeles de capa
    th = math.radians(rot_deg)
    a, b = math.cos(th) / z, -math.sin(th) / z
    d, e = math.sin(th) / z, math.cos(th) / z
    c = cx - a * W / 2 - b * H / 2
    f = cy - d * W / 2 - e * H / 2
    return capa.transform((W, H), Image.AFFINE, (a, b, c, d, e, f), resample=Image.BICUBIC)


def crear_vineta():
    yy, xx = np.mgrid[0:H, 0:W]
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / math.sqrt(2)
    a = (np.clip((d - 0.45) / 0.55, 0, 1) ** 1.6 * 150).astype(np.uint8)
    arr = np.zeros((H, W, 4), np.uint8)
    arr[..., :3] = (20, 10, 40)
    arr[..., 3] = a
    return Image.fromarray(arr, "RGBA")


def postproceso(frame: Image.Image) -> Image.Image:
    """Look 'render 3D': bloom (resplandor de zonas brillantes), saturación y
    gradación cálida.  Recibe y devuelve RGB."""
    peq = frame.resize((W // 4, H // 4), Image.BILINEAR)
    a = np.asarray(peq, np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    m = np.clip((lum - 150) / 105, 0, 1)[:, :, None]
    glow = Image.fromarray((a * m * 0.75).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9))
    frame = ImageChops.screen(frame, glow.resize((W, H), Image.BILINEAR))
    frame = ImageEnhance.Color(frame).enhance(1.18)
    frame = ImageEnhance.Contrast(frame).enhance(1.05)
    return frame


def _tiempo_clave(escena: Escena, clave, dur):
    if isinstance(clave, str) and clave.startswith("@"):
        return min(dur, max(0.0, escena.t_palabra(clave[1:], dur / 2)))
    return float(clave) * dur


def camara_base(escena: Escena, tm: Toma, tl: float, dur: float):
    """Interpola las claves [t, zoom, cx, cy, rot] con easing.  Acepta también
    el formato simple {"de": [...], "a": [...]}."""
    cam = tm.camara
    if "claves" not in cam and "de" not in cam:
        cam = tm.camara = {**cam, "claves": camara_auto(escena, cam)}
    if "claves" in cam:
        claves = sorted([(_tiempo_clave(escena, c[0], dur), c[1:]) for c in cam["claves"]],
                        key=lambda c: c[0])
    else:
        claves = [(0.0, cam["de"]), (dur, cam["a"])]
    if tl <= claves[0][0]:
        return list(claves[0][1])
    for (t0, v0), (t1, v1) in zip(claves, claves[1:]):
        if tl <= t1:
            k = ease((tl - t0) / max(1e-3, t1 - t0))
            return [v0[i] + (v1[i] - v0[i]) * k for i in range(4)]
    return list(claves[-1][1])


def camara_auto(escena: Escena, cam: dict):
    """Genera claves de cámara a partir de {"mov": ..., "foco": ..., "desde": ...}.
    mov: empuje | retiro | paneo | golpe | deriva | latigo"""
    F = escena.FOCOS
    foco = F.get(cam.get("foco", "general"), next(iter(F.values())))
    desde = F.get(cam.get("desde", "general"), next(iter(F.values())))
    mov = cam.get("mov", "empuje")
    r = float(cam.get("rot", 2.5)) * (1 if cam.get("lado", 1) >= 0 else -1)
    z, x, y = foco
    zg, xg, yg = desde
    if mov == "empuje":
        return [[0, max(1.05, z * 0.72), (x + xg) / 2, (y + yg) / 2, -r],
                [0.75, z, x, y, r * 0.4], [1, z * 1.07, x, y, r]]
    if mov == "retiro":
        return [[0, z * 1.2, x, y, r], [0.3, z, x, y, 0],
                [1, max(1.05, z * 0.75), (x + xg) / 2, (y + yg) / 2, -r]]
    if mov == "paneo":
        return [[0, max(zg, z) * 1.02, xg, yg, -r], [1, max(zg, z) * 1.06, x, y, r]]
    if mov == "golpe":
        return [[0, z * 1.4, x, y, -r * 1.6], [0.14, z * 0.92, x, y, r],
                [1, z * 1.08, x, y, -r * 0.5]]
    if mov == "latigo":
        return [[0, z, xg, yg, -r], [0.22, z * 1.1, x, y, r * 1.4], [1, z * 1.18, x, y, -r * 0.3]]
    # deriva
    return [[0, z, x - 0.035, y + 0.01, -r], [1, z * 1.1, x + 0.035, y - 0.01, r]]


def camara_en_mano(t: float, amp: float):
    """Vaivén orgánico (suma de senos no armónicos) -> dx, dy, rot, zoom."""
    dx = (math.sin(t * 1.7) + 0.6 * math.sin(t * 3.9 + 1.3) + 0.3 * math.sin(t * 7.1 + 0.4)) * 9 * amp
    dy = (math.sin(t * 1.3 + 2.0) + 0.6 * math.sin(t * 4.3 + 0.7) + 0.3 * math.sin(t * 6.7)) * 7 * amp
    rot = (math.sin(t * 1.1 + 0.5) + 0.5 * math.sin(t * 3.3)) * 0.45 * amp
    zoom = math.sin(t * 0.9 + 1.0) * 0.012 * amp
    return dx, dy, rot, zoom


def golpes_zoom(tm: Toma, t_abs: float, subs_inicios):
    """Punch-in en cada frase de subtítulo (suave) y en palabras de énfasis (fuerte)."""
    z, sacudida = 0.0, 0.0
    for t0 in subs_inicios:
        dt = t_abs - t0
        if tm.inicio <= t0 < tm.fin and 0 <= dt < 0.35:
            z += 0.045 * (1 - ease_out_back(dt / 0.35, 1.2))
    enf = [w.lower().strip(".,;:!¡¿?…") for w in tm.extra.get("enfasis", [])]
    for t0, _, w in tm.palabras:
        if w.lower().strip(".,;:!¡¿?…") in enf:
            dt = t_abs - t0
            if 0 <= dt < 0.55:
                f = 1 - dt / 0.55
                z += 0.16 * math.sin(min(1, dt / 0.08) * math.pi / 2) * f
                sacudida = max(sacudida, f)
    return z, sacudida


def render_toma(escena: Escena, tm: Toma, t_abs: float, subs_inicios=(), whip=0.0) -> Image.Image:
    tl = t_abs - tm.inicio
    dur = max(0.001, tm.dur)
    cam = camara_base(escena, tm, tl, dur)
    fx = escena.efectos(tl, dur)
    hx, hy, hrot, hz = camara_en_mano(t_abs, tm.camara.get("mano", 1.0))
    gz, sac = golpes_zoom(tm, t_abs, subs_inicios)
    rng = np.random.default_rng(int(t_abs * 1000) + 7)
    z = (cam[0] + hz + gz + fx.get("zoom", 0)) * (1 + whip)
    sx, sy = fx.get("sacudida", (0, 0))
    sx += hx + rng.normal() * 10 * sac
    sy += hy + rng.normal() * 10 * sac
    rot = cam[3] + hrot + rng.normal() * 0.6 * sac
    frame = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    for capa, prof in escena.capas(tl, dur):
        zl = max(1.06, 1 + (z - 1) * prof)
        cx = LW / 2 + (cam[1] * LW - LW / 2) * prof + sx / zl
        cy = LH / 2 + (cam[2] * LH - LH / 2) * prof + sy / zl
        mx, my = W / (2 * zl) * 1.04, H / (2 * zl) * 1.04
        cx = min(max(cx, mx), LW - mx)
        cy = min(max(cy, my), LH - my)
        frame.alpha_composite(transformar(capa, zl, cx, cy, rot * prof))
    if "tinte" in fx:
        col, al = fx["tinte"]
        if al > 0:
            frame.alpha_composite(Image.new("RGBA", (W, H), (*col, int(255 * min(1, al)))))
    return frame


def desenfoque_zoom(img: Image.Image, fuerza: float, pasos: int = 5) -> Image.Image:
    """Motion blur radial (transición whip-zoom)."""
    if fuerza <= 0.005:
        return img
    acc = img
    for i in range(1, pasos):
        s = 1 + fuerza * i / pasos
        w2, h2 = int(W * s), int(H * s)
        cap = img.resize((w2, h2), Image.BILINEAR).crop(((w2 - W) // 2, (h2 - H) // 2,
                                                        (w2 - W) // 2 + W, (h2 - H) // 2 + H))
        acc = Image.blend(acc, cap, 1 / (i + 1))
    return acc


# ---------------------------------------------------------------------------
# PRINCIPAL
# ---------------------------------------------------------------------------
WH_OUT, WH_IN = 0.14, 0.20   # whip-zoom: salida / entrada de cada corte


def componer_frame(i, tomas, escena_de, subs, subs_inicios, vineta):
    t = i / FPS
    s = max(j for j, tm in enumerate(tomas) if tm.inicio <= t + 1e-9)
    whip, blur = 0.0, 0.0
    if s + 1 < len(tomas) and tomas[s].fin - t < WH_OUT:      # sale disparada
        k = 1 - (tomas[s].fin - t) / WH_OUT
        whip, blur = 0.45 * k * k, 0.18 * k
    elif s > 0 and t - tomas[s].inicio < WH_IN:               # entra y se asienta
        k = 1 - (t - tomas[s].inicio) / WH_IN
        whip, blur = 0.35 * k * k, 0.15 * k
    frame = render_toma(escena_de(s), tomas[s], t, subs_inicios, whip)
    if blur > 0:
        frame = desenfoque_zoom(frame, blur)
    frame.alpha_composite(vineta)
    frame = postproceso(frame.convert("RGB")).convert("RGBA")
    subs.dibujar(frame, t)
    return frame.convert("RGB"), s


def render_tramo(params):
    """Renderiza los frames [i0, i1) a un MP4 sin audio (un proceso por tramo)."""
    i0, i1, ruta, tomas, a, control, idx = params
    ffmpeg = buscar_ffmpeg()
    subs = Subtitulos(tomas)
    subs_inicios = [ini for ini, _ in subs.tiempos]
    vineta = crear_vineta()
    escenas = {}

    def escena_de(j):
        if j not in escenas:
            for viejo in [x for x in escenas if x < j - 1]:
                del escenas[viejo]
            escenas[j] = ESCENAS[tomas[j].escena](tomas[j])
        return escenas[j]

    cmd = [ffmpeg, "-y", "-v", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-an", "-c:v", "libx264", "-preset", a["preset"], "-crf", str(a["crf"]),
           "-pix_fmt", "yuv420p", "-profile:v", "high", ruta]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    for i in range(i0, i1):
        rgb, s = componer_frame(i, tomas, escena_de, subs, subs_inicios, vineta)
        proc.stdin.write(rgb.tobytes())
        if i in control:
            rgb.save(Path(a["salida"]).with_name(f"control_{i / FPS:06.2f}s.png"))
        if (i - i0) % (FPS * 10) == 0:
            hecho = i - i0
            eta = (time.time() - t0) / max(1, hecho) * (i1 - i)
            log(f"[proc {idx}] {hecho}/{i1 - i0} frames  (toma {s + 1}, faltan ~{eta / 60:.1f} min)")
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError("ffmpeg falló al codificar un tramo")
    return ruta


def cargar_guion(ruta):
    datos = GUION if ruta is None else json.loads(Path(ruta).read_text(encoding="utf-8"))
    tomas = []
    for d in datos:
        extra = {k: v for k, v in d.items() if k not in ("escena", "texto", "camara")}
        if d["escena"] not in ESCENAS:
            sys.exit(f"ERROR: escena desconocida '{d['escena']}'. Disponibles: {list(ESCENAS)}")
        tomas.append(Toma(d["escena"], d["texto"], d["camara"], extra))
    return tomas


def main(defectos: dict | None = None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    ap.add_argument("--salida", default=str(BASE / "muestra_10s_16x9.mp4"))
    ap.add_argument("--duracion", type=float, default=10.0,
                    help="segundos totales; 0 = lo que dure la locución")
    ap.add_argument("--hueco", type=float, default=0.16, help="pausa entre planos (s)")
    ap.add_argument("--trabajos", type=int, default=max(1, (os.cpu_count() or 2) - 0),
                    help="procesos de render en paralelo")
    ap.add_argument("--voz", default="es-MX-JorgeNeural",
                    help="voz edge-tts (ej: es-ES-AlvaroNeural, es-MX-DaliaNeural)")
    ap.add_argument("--rate", type=int, default=8, help="velocidad inicial en %% (+8 = +8%%)")
    ap.add_argument("--pitch", default="+0Hz")
    ap.add_argument("--guion", default=None, help="JSON con tomas (mismo formato que GUION)")
    ap.add_argument("--sin-voz", action="store_true", help="sin TTS (pruebas sin internet)")
    ap.add_argument("--crf", type=int, default=18)
    ap.add_argument("--preset", default="medium")
    ap.add_argument("--fotogramas", default=None,
                    help="exporta PNG de control en estos segundos, ej: 1,4.5,8")
    if defectos:
        ap.set_defaults(**defectos)
    args = ap.parse_args()

    ffmpeg = buscar_ffmpeg()
    log(f"ffmpeg: {ffmpeg}")
    log(f"fuente subtítulos: {fuente_bold()}")
    tomas = cargar_guion(args.guion)
    t_inicio = time.time()

    with tempfile.TemporaryDirectory() as tmp:
        # 1) VOZ ------------------------------------------------------------
        audio = sintetizar_guion(tomas, args, ffmpeg, tmp)
        ruta_wav = Path(tmp) / "voz.wav"
        escribir_wav(ruta_wav, audio)
        for i, tm in enumerate(tomas):
            log(f"toma {i + 1}: {tm.inicio:5.2f}s → {tm.fin:5.2f}s  [{tm.escena}]  «{tm.texto}»")
        srt = Path(args.salida).with_suffix(".srt")
        guardar_srt(tomas, srt)

        # 2+3) ESCENAS + RENDER (en paralelo por tramos) + MONTAJE ------------
        n = int(round(args.duracion * FPS))
        control = sorted({int(round(float(x) * FPS)) for x in args.fotogramas.split(",")}) \
            if args.fotogramas else []
        trabajos = max(1, min(args.trabajos, n // (FPS * 2) or 1))
        cortes = [round(n * j / trabajos) for j in range(trabajos + 1)]
        tramos = [(cortes[j], cortes[j + 1], str(Path(tmp) / f"tramo_{j:02d}.mp4"), tomas,
                   vars(args), control, j) for j in range(trabajos)]
        log(f"render: {n} frames en {trabajos} proceso(s)")
        if trabajos == 1:
            render_tramo(tramos[0])
        else:
            import multiprocessing as mp
            metodo = "fork" if "fork" in mp.get_all_start_methods() else "spawn"
            with mp.get_context(metodo).Pool(trabajos) as pool:
                pool.map(render_tramo, tramos)
        lista = Path(tmp) / "lista.txt"
        lista.write_text("".join(f"file '{t[2]}'\n" for t in tramos))
        cmd = [ffmpeg, "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lista),
               "-i", str(ruta_wav), "-map", "0:v", "-map", "1:a", "-c:v", "copy",
               "-c:a", "aac", "-b:a", "192k", "-ar", str(SR),
               "-t", f"{args.duracion:.3f}", "-movflags", "+faststart", args.salida]
        if subprocess.run(cmd).returncode != 0:
            sys.exit("ERROR: ffmpeg falló al unir los tramos")
    log(f"LISTO → {args.salida}  ({time.time() - t_inicio:.1f}s)")


def guardar_srt(tomas, ruta):
    def ts(x):
        ms = int(round(x * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    lineas = []
    for i, tm in enumerate(tomas, 1):
        if not tm.palabras:
            continue
        lineas += [str(i), f"{ts(tm.palabras[0][0])} --> {ts(tm.palabras[-1][1] + 0.2)}",
                   tm.texto, ""]
    Path(ruta).write_text("\n".join(lineas), encoding="utf-8")


if __name__ == "__main__":
    main()
