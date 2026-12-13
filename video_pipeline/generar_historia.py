# -*- coding: utf-8 -*-
"""
generar_historia.py — «El túnel de la feria», la historia completa (~5 min).

  * Video horizontal 16:9 (1920x1080) con toda la historia, sin carteles de partes.
  * Shorts verticales 9:16 (1080x1920) de las partes 2 en adelante, recortados del
    mismo render (las cámaras están encuadradas para que el centro 9:16 funcione),
    con cartel «PARTE N» al inicio y «PARTE N+1 · SÍGUEME» al final.

Voces de ElevenLabs (una por personaje): voces_tunel/lNN.mp3 (parte 1) y
voces_historia/hNN.mp3 (partes 2-5).

    python generar_historia.py                 # render + video horizontal + shorts
    python generar_historia.py --solo-shorts   # reutiliza el render ya hecho
"""
import argparse
import json
import shutil
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from multiprocessing import Pool
from pathlib import Path
from types import SimpleNamespace

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import generar_leyenda as L
import generar_tunel as GT
import sonido as S

M = L.M
AQUI = L.AQUI

# (archivo, quién habla, texto de subtítulo)
LINEAS = [(a, q, t) for a, q, t in GT.LINEAS if a != "l18"] + [
    ("h01", "narrador", "La puerta se cerró sola... detrás de Beto."),
    ("h02", "narrador", "Adentro olía a algodón de azúcar quemado. Y en las paredes... había fotos de niños. Cientos de niños."),
    ("h03", "narrador", "Debajo de cada foto había una fecha... y todas eran en sábado."),
    ("h04", "beto", "«¡Esos son Paco y Lupita!»"),
    ("h05", "narrador", "Entonces, desde el fondo de la casa... empezó a sonar una cajita musical."),
    ("h06", "lupita", "«Betooo... ven a jugar con nosotros...»"),
    ("h07", "narrador", "Beto caminó por el pasillo, hasta una puerta con luz roja... y la abrió."),
    ("h08", "narrador", "Paco y Lupita estaban sentados en una mesa larga... sin moverse. Y en la punta, había un hombre alto... con sombrero de copa."),
    ("h09", "sabas", "«Bienvenido, Beto... te estábamos esperando.»"),
    ("h10", "narrador", "El hombre sonrió... con una sonrisa demasiado grande para su cara."),
    ("h11", "sabas", "«Me llamo Don Sabás. Y cada sábado... mi feria necesita niños nuevos.»"),
    ("h12", "beto", "«¡Devuélvame a mis amigos!»"),
    ("h13", "sabas", "«Ellos se subieron al túnel solitos. Ahora son parte de mi feria... para siempre.»"),
    ("h14", "narrador", "Paco y Lupita no parpadeaban. Tenían los ojos vacíos... como de muñeco."),
    ("h15", "sabas", "«Pero tú... tú todavía tienes boleto.»"),
    ("h16", "narrador", "Don Sabás puso un boleto sobre la mesa. Decía: El Túnel... admite uno."),
    ("h17", "narrador", "Y en ese momento... el reloj empezó a dar las doce."),
    ("h18", "sabas", "«Tienes hasta la última campanada, Beto.»"),
    ("h19", "narrador", "Beto miró a sus amigos... y entonces se dio cuenta de algo."),
    ("h20", "narrador", "Cada vez que la cajita musical sonaba... Paco y Lupita se movían. Como marionetas."),
    ("h21", "beto", "«¡Es la música! ¡La cajita los tiene atrapados!»"),
    ("h22", "sabas", "«¡No toques eso!»"),
    ("h23", "narrador", "Beto agarró la cajita... y la estrelló contra el piso."),
    ("h24", "paco", "«¿Beto? ¿Qué pasó? ¿Dónde estamos?»"),
    ("h25", "lupita", "«¡Tengo mucho miedo!»"),
    ("h26", "sabas", "«¡Nadie se va de mi feria!»"),
    ("h27", "beto", "«¡Corran!»"),
    ("h28", "narrador", "Los tres corrieron por el monte... con las sombras pisándoles los talones."),
    ("h29", "lupita", "«¡Allá! ¡Las luces de la feria!»"),
    ("h30", "narrador", "Pero cuando llegaron... ya estaba amaneciendo. Y la feria... había desaparecido."),
    ("h31", "narrador", "Solo quedaba un terreno vacío... y el viejito, esperándolos."),
    ("h32", "viejo", "«Lo lograron, muchachos. Yo nunca pude salir de esa casa... hasta hoy.»"),
    ("h33", "narrador", "Y con el primer rayo de sol... el viejito desapareció."),
    ("h34", "paco", "«Beto... ¿qué tienes en la mano?»"),
    ("h35", "narrador", "Era un boleto. Y decía: El Túnel... próximo sábado."),
    ("h36", "narrador", "Dicen que cada sábado... la feria vuelve a aparecer. ¿Tú te subirías?"),
]

# plano, líneas, segundos extra al final, eventos {nombre: palabra}, parte
GUION = [
    ("casa_hook", ["l01"], 0.5, {}, 1),
    ("llegada", ["l02"], 0.4, {}, 1),
    ("tunel", ["l03"], 0.8, {}, 1),
    ("duda", ["l04", "l05"], 0.5, {"vamos": "vamos"}, 1),
    ("carrito", ["l06"], 0.4, {}, 1),
    ("dentro", ["l07"], 1.0, {"apago": "apagó"}, 1),
    ("solo", ["l08"], 0.6, {}, 1),
    ("afuera", ["l09"], 0.4, {}, 1),
    ("llama", ["l10"], 0.4, {}, 1),
    ("viejo", ["l11", "l12"], 0.5, {"monte": "monte"}, 1),
    ("monte", ["l13", "l14"], 0.4, {}, 1),
    ("sombras", ["l15"], 1.0, {"sombras": "sombras"}, 1),
    ("casa", ["l16"], 0.6, {}, 1),
    ("puerta", ["l17"], 2.0, {"manija": "manija", "abrio": "abrió"}, 1),
    # parte 2 — la casa
    ("entra", ["h01"], 1.2, {"cerro": "cerró"}, 2),
    ("fotos", ["h02", "h03"], 0.6, {}, 2),
    ("amigos", ["h04"], 0.9, {}, 2),
    ("cajita", ["h05", "h06"], 0.6, {}, 2),
    ("pasillo", ["h07"], 0.9, {"abrio": "abrió"}, 2),
    ("mesa", ["h08"], 0.6, {}, 2),
    ("sabas", ["h09"], 2.6, {}, 2),
    # parte 3 — Don Sabás
    ("sonrisa", ["h10"], 0.6, {"sonrio": "sonrió"}, 3),
    ("sabas_habla", ["h11"], 0.5, {}, 3),
    ("beto_grita", ["h12"], 0.4, {}, 3),
    ("sabas_rie", ["h13"], 0.5, {}, 3),
    ("vacios", ["h14"], 0.6, {}, 3),
    ("boleto", ["h15", "h16"], 0.6, {"puso": "puso"}, 3),
    ("reloj", ["h17", "h18"], 2.6, {"doce": "doce"}, 3),
    # parte 4 — la cajita
    ("beto_mira", ["h19"], 0.4, {}, 4),
    ("marionetas", ["h20"], 0.8, {}, 4),
    ("descubre", ["h21"], 0.3, {}, 4),
    ("no_toques", ["h22"], 0.3, {}, 4),
    ("rompe", ["h23"], 1.1, {"estrello": "estrelló"}, 4),
    ("despiertan", ["h24", "h25"], 0.4, {"miedo": "miedo"}, 4),
    ("furia", ["h26"], 0.6, {}, 4),
    ("corran", ["h27"], 2.6, {}, 4),
    # parte 5 — el amanecer
    ("huida", ["h28"], 0.6, {}, 5),
    ("luces", ["h29"], 0.6, {}, 5),
    ("amanecer", ["h30"], 0.8, {"desaparecido": "desaparecido"}, 5),
    ("viejo_espera", ["h31"], 0.6, {}, 5),
    ("viejo_habla", ["h32"], 0.6, {}, 5),
    ("desaparece", ["h33"], 1.0, {"desaparecio": "desapareció"}, 5),
    ("mano", ["h34", "h35"], 0.9, {"boleto": "boleto"}, 5),
    ("cierre", ["h36"], 4.0, {}, 5),
]
PARTES = {2: ("LA CASA", "¿Quién es Don Sabás?"), 3: ("DON SABÁS", "¿Podrá salvarlos?"),
          4: ("LA CAJITA", "¿Lograrán escapar?"), 5: ("EL AMANECER", None)}

HUECO_LINEA = 0.25
HUECO_PLANO = 0.4
PAUSA_MAX = 0.7      # se recortan sólo las pausas muy largas: ritmo natural
TEMPO = 0.96
EXTRA = 0.4          # respiro extra al final de cada plano

INTERIOR = ((40, 120, 146), (26, 11, 17))
ROJO = ((38, 116, 154), (26, 11, 18))
MONTE = ((44, 141, 122), (28, 16, 14))
ALBA = ((96, 116, 142), (42, 12, 12))
L.GRADO.update({
    "entra": INTERIOR, "fotos": INTERIOR, "amigos": INTERIOR, "cajita": INTERIOR, "pasillo": INTERIOR,
    "mesa": ROJO, "sabas": ROJO, "sonrisa": ROJO, "sabas_habla": ROJO, "beto_grita": ROJO, "sabas_rie": ROJO,
    "vacios": ROJO, "boleto": ROJO, "reloj": ROJO, "beto_mira": ROJO, "marionetas": ROJO, "descubre": ROJO,
    "no_toques": ROJO, "rompe": ROJO, "despiertan": ROJO, "furia": ROJO, "corran": ROJO,
    "huida": MONTE, "luces": MONTE, "amanecer": ALBA, "viejo_espera": ALBA, "viejo_habla": ALBA,
    "desaparece": ALBA, "mano": ALBA, "cierre": ALBA,
})
L.ESCENAS = AQUI / "blender3d" / "escenas_casa.py"
L.FPS = 24
L.ENFASIS = {"nunca", "túnel", "vacío", "monte", "sola", "cientos", "sábado", "sabás", "siempre", "boleto",
             "doce", "marionetas", "música", "desaparecido", "desapareció"}
L.SACUDIDAS = {"vamos", "apagó", "estaban", "sombras", "abrió", "cerró", "esperando", "devuélvame", "eso",
               "estrelló", "nadie", "corran"}
L.TRANSICIONES.update({
    "entra": "negro", "fotos": "latigo", "amigos": "flash", "cajita": "negro", "pasillo": "latigo",
    "mesa": "flash", "sabas": "glitch", "sonrisa": "negro", "sabas_habla": "glitch", "beto_grita": "latigo",
    "sabas_rie": "glitch", "vacios": "negro", "boleto": "latigo", "reloj": "negro", "beto_mira": "negro",
    "marionetas": "glitch", "descubre": "latigo", "no_toques": "flash", "rompe": "latigo", "despiertan": "flash",
    "furia": "glitch", "corran": "latigo", "huida": "negro", "luces": "latigo", "amanecer": "flash",
    "viejo_espera": "negro", "viejo_habla": "latigo", "desaparece": "negro", "mano": "latigo", "cierre": "negro",
    "puerta": "", "final": "glitch",
})


def ruta_voz(a):
    return AQUI / ("voces_tunel" if a.startswith("l") else "voces_historia") / (a + ".mp3")


# ---------------------------------------------------------------------------
# voz y línea de tiempo
# ---------------------------------------------------------------------------
def preparar(ffmpeg, sr):
    textos = {a: (q, t) for a, q, t in LINEAS}
    audios = {}
    for _, lineas, _, _, _ in GUION:
        for a in lineas:
            x = M.decodificar(ffmpeg, ruta_voz(a), TEMPO)
            x, _ = M.recortar_silencio(x)
            x = GT.comprimir_pausas(x, sr, PAUSA_MAX)
            audios[a] = x / (np.abs(x).max() + 1e-6) * 0.9
    tomas, voz, bocas = [], [], []
    t = 0.12
    for k, (plano, lineas, extra, eventos, parte) in enumerate(GUION):
        tm = M.Toma(plano, " ".join(textos[a][1] for a in lineas), {}, {"eventos": eventos})
        tm.inicio = 0.0 if k == 0 else t - HUECO_PLANO / 2
        tm.palabras = []
        tm.parte = parte
        boca = {}
        for j, a in enumerate(lineas):
            quien, texto = textos[a]
            x = audios[a]
            voz.append((t, x))
            tm.palabras += [(t + p0, t + p1, w) for p0, p1, w in GT.alinear(texto, x, sr)]
            if quien != "narrador":
                boca.setdefault(quien, []).extend(GT.bocas_linea(x, sr, t - tm.inicio, L.FPS))
            t += len(x) / sr + (HUECO_LINEA if j < len(lineas) - 1 else 0)
        t += extra + EXTRA + HUECO_PLANO
        tomas.append(tm)
        bocas.append(boca)
    dur = round(t - HUECO_PLANO + 0.1, 2)
    for k, tm in enumerate(tomas):
        tm.fin = tomas[k + 1].inicio if k + 1 < len(tomas) else dur
    pista = np.zeros(int(dur * sr) + sr, np.float32)
    for t0, x in voz:
        S.poner(pista, x, t0, sr)
    return tomas, pista[: int(dur * sr)], bocas, dur


# ---------------------------------------------------------------------------
# sonido
# ---------------------------------------------------------------------------
def tictac(d, sr, bpm=60):
    out = np.zeros(int(d * sr) + sr, np.float32)
    rng = np.random.default_rng(2)
    paso = 60 / bpm
    t, i = 0.0, 0
    while t < d:
        n = int(0.03 * sr)
        clic = rng.normal(0, 1, n).astype(np.float32) * np.exp(-np.arange(n) / (0.004 * sr))
        clic = S._bp(np.pad(clic, (0, n)), 1800 if i % 2 else 2600, 6000, sr)[:n]
        a = int(t * sr)
        out[a:a + n] += clic * 0.5
        t += paso
        i += 1
    return out[: int(d * sr)]


def campana(sr, d=3.5, f=196.0):
    t = np.arange(int(d * sr)) / sr
    parc = [(1.0, 1.0), (2.0, 0.6), (2.4, 0.4), (3.0, 0.25), (4.2, 0.2), (5.4, 0.12)]
    x = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * (1.2 + m * 0.6)) for m, a in parc)
    return (x * 0.35).astype(np.float32)


def crash(sr, d=1.4):
    rng = np.random.default_rng(9)
    n = int(d * sr)
    x = rng.normal(0, 1, n).astype(np.float32) * np.exp(-np.arange(n) / (0.12 * sr))
    x = S._bp(x, 900, 9000, sr)
    for k in range(6):   # tintineos metálicos de la cajita rota
        f = rng.uniform(1500, 3500)
        a = int(rng.uniform(0.02, 0.5) * sr)
        t = np.arange(int(0.5 * sr)) / sr
        tono = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) * 0.25
        x[a:a + len(tono)] += tono[: n - a]
    return x * 0.8


def pad(d, sr, f=110.0):
    t = np.arange(int(d * sr)) / sr
    x = sum(np.sin(2 * np.pi * f * m * t + m) / m for m in (1, 1.5, 2, 3))
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t)
    return (S._lp(x.astype(np.float32), 900, sr) * lfo * 0.18).astype(np.float32)


def sonido(tomas, dur, sr):
    n = int(dur * sr)
    amb = np.zeros(n + sr, np.float32)
    fx = np.zeros(n + sr, np.float32)
    D = dur + 1
    musica = S.caja_musical(D, sr, tempo=0.9, desafinar=0.012)
    rara = S.caja_musical(D, sr, tempo=0.62, desafinar=0.04)
    murm = S.murmullo(D, sr)
    vien = S.viento(D, sr)
    dron = S.dron(D, sr, 46)
    dron2 = S.dron(D, sr, 38)
    lat = S.latido(D, sr, 72)
    latr = S.latido(D, sr, 118)
    tic = tictac(D, sr)
    calma = pad(D, sr)

    def tramo(src, tm, g, t0=None, t1=None, ent=0.25, sal=0.25):
        a = int((t0 if t0 is not None else tm.inicio) * sr)
        b = int((t1 if t1 is not None else tm.fin) * sr)
        seg = S.fundido(src[a:b].copy(), sr, ent, sal)
        amb[a:a + len(seg)] += seg * g

    tp = GT.t_palabra
    for k, tm in enumerate(tomas):
        p = tm.escena
        # --- parte 1 (como en el short) ---
        if p in ("llegada", "tunel", "duda", "carrito"):
            tramo(musica, tm, 0.55 if p != "tunel" else 0.35)
            tramo(murm, tm, 0.35 if p != "tunel" else 0.2)
            if p == "tunel":
                tramo(dron, tm, 0.5)
        elif p == "dentro":
            t_off = tp(tm, "apagó", tm.fin - 1.0)
            tramo(rara, tm, 0.5, t1=t_off + 0.05, sal=0.02)
            tramo(dron, tm, 0.6)
            S.poner(fx, S.clunk(sr), t_off, sr, 0.9)
            S.poner(fx, S.impacto(sr), t_off + 0.02, sr, 0.8)
        elif p == "solo":
            tramo(latr, tm, 0.8)
            tramo(dron, tm, 0.6)
            S.poner(fx, S.impacto(sr, 1.6), tp(tm, "estaban", tm.inicio + 1.5), sr, 0.6)
        elif p in ("afuera", "llama", "viejo"):
            tramo(vien, tm, 0.5)
            tramo(dron, tm, 0.35)
        elif p in ("casa_hook", "monte", "sombras", "casa"):
            tramo(vien, tm, 0.75)
            tramo(dron, tm, 0.5)
            if p in ("casa_hook", "casa"):
                tramo(lat, tm, 0.55)
            if p == "sombras":
                ts = tp(tm, "sombras", tm.inicio + 1.5)
                S.poner(fx, S.impacto(sr), ts, sr, 0.75)
                S.poner(fx, S.whoosh(sr, 0.9), ts - 0.3, sr, 0.5)
            if p == "casa_hook":
                S.poner(fx, S.crujido(sr, 2.2), tm.inicio + 1.0, sr, 0.35)
        elif p == "puerta":
            tramo(vien, tm, 0.5)
            tramo(latr, tm, 0.75)
            S.poner(fx, S.crujido(sr, 1.8), tp(tm, "abrió", tm.fin - 1.5), sr, 0.6)
        # --- parte 2: la casa ---
        elif p == "entra":
            tc = tp(tm, "cerró", tm.inicio + 1.0)
            S.poner(fx, S.crujido(sr, 0.8), tc - 0.6, sr, 0.5)
            S.poner(fx, S.clunk(sr), tc, sr, 1.0)
            S.poner(fx, S.impacto(sr, 2.0), tc, sr, 0.8)
            tramo(dron, tm, 0.6)
            tramo(lat, tm, 0.5, t0=tc)
        elif p in ("fotos", "amigos"):
            tramo(dron, tm, 0.5)
            tramo(lat, tm, 0.45)
            if p == "amigos":
                S.poner(fx, S.impacto(sr, 1.6), tm.inicio + 0.05, sr, 0.7)
        elif p in ("cajita", "pasillo"):
            tramo(rara, tm, 0.75 if p == "cajita" else 0.55, t0=tp(tm, "cajita", tm.inicio) if p == "cajita" else None)
            tramo(dron2, tm, 0.5)
            if p == "pasillo":
                tramo(latr, tm, 0.6)
                S.poner(fx, S.crujido(sr, 1.6), tp(tm, "abrió", tm.fin - 1.2), sr, 0.6)
        elif p in ("mesa", "sabas"):
            tramo(rara, tm, 0.45)
            tramo(dron, tm, 0.6)
            tramo(tic, tm, 0.35)
            if p == "sabas":
                S.poner(fx, S.impacto(sr, 2.4), tm.fin - 2.2, sr, 0.85)
        # --- parte 3: Don Sabás ---
        elif p in ("sonrisa", "sabas_habla", "beto_grita", "sabas_rie", "vacios", "boleto"):
            tramo(rara, tm, 0.35)
            tramo(dron, tm, 0.55)
            tramo(tic, tm, 0.4)
            if p == "sonrisa":
                S.poner(fx, S.whoosh(sr, 0.9), tp(tm, "sonrió", tm.inicio + 0.8), sr, 0.5)
            if p == "boleto":
                S.poner(fx, S.impacto(sr, 1.4), tp(tm, "puso", tm.inicio + 2.5) + 0.5, sr, 0.5)
        elif p == "reloj":
            tramo(dron2, tm, 0.6)
            td = tp(tm, "doce", tm.inicio + 2.0)
            tramo(tic, tm, 0.5, t1=td)
            for i in range(12):
                S.poner(fx, campana(sr), td + i * 0.62, sr, 0.55 if i else 0.75)
            S.poner(fx, S.impacto(sr, 2.6), tm.fin - 2.3, sr, 0.8)
        # --- parte 4: la cajita ---
        elif p in ("beto_mira", "marionetas", "descubre"):
            tramo(rara, tm, 0.5 if p != "marionetas" else 0.85)
            tramo(dron, tm, 0.45)
            tramo(latr, tm, 0.5)
        elif p == "no_toques":
            tramo(rara, tm, 0.6)
            S.poner(fx, S.impacto(sr, 1.4), tm.inicio + 0.05, sr, 0.8)
            S.poner(fx, S.whoosh(sr, 0.6), tm.inicio, sr, 0.6)
        elif p == "rompe":
            te = tp(tm, "estrelló", tm.fin - 1.2)
            tramo(rara, tm, 0.7, t1=te + 0.02, sal=0.02)
            tramo(latr, tm, 0.6)
            S.poner(fx, crash(sr), te, sr, 1.0)
            S.poner(fx, S.impacto(sr, 2.2), te, sr, 0.9)
        elif p in ("despiertan", "furia", "corran"):
            tramo(dron2, tm, 0.7)
            tramo(latr, tm, 0.75)
            if p == "furia":
                S.poner(fx, S.impacto(sr, 2.4), tm.inicio + 0.1, sr, 0.9)
                S.poner(fx, S.whoosh(sr, 1.0), tm.inicio + 1.0, sr, 0.6)
            if p == "corran":
                S.poner(fx, S.impacto(sr, 2.6), tm.fin - 2.3, sr, 0.85)
        # --- parte 5: huida y amanecer ---
        elif p in ("huida", "luces"):
            tramo(vien, tm, 0.7)
            tramo(latr, tm, 0.8)
            tramo(dron, tm, 0.4)
            if p == "luces":
                tramo(musica, tm, 0.25)
                tramo(murm, tm, 0.15)
        elif p in ("amanecer", "viejo_espera", "viejo_habla", "desaparece"):
            tramo(vien, tm, 0.3)
            tramo(calma, tm, 0.9)
            if p == "desaparece":
                S.poner(fx, S.whoosh(sr, 1.2), tp(tm, "desapareció", tm.fin - 1.5) - 0.4, sr, 0.5)
        elif p == "mano":
            tramo(calma, tm, 0.6)
            tramo(lat, tm, 0.6)
            S.poner(fx, S.impacto(sr, 1.8), tp(tm, "boleto", tm.fin - 2) - 0.05, sr, 0.6)
        elif p == "cierre":
            tramo(calma, tm, 0.5, t1=tm.inicio + (tm.fin - tm.inicio) * 0.7)
            tramo(rara, tm, 0.8, t0=tm.inicio + (tm.fin - tm.inicio) * 0.7)
            S.poner(fx, S.impacto(sr, 3.0), tm.inicio + (tm.fin - tm.inicio) * 0.72, sr, 0.9)
        tr = L.TRANSICIONES.get(p)
        if k > 0 and tr in ("latigo", "glitch"):
            S.poner(fx, S.whoosh(sr, 0.45), tm.inicio - 0.2, sr, 0.4)
        if k > 0 and tr == "flash":
            S.poner(fx, S.impacto(sr, 1.2), tm.inicio, sr, 0.45)
    return amb[:n] * 0.35, fx[:n] * 0.55


# ---------------------------------------------------------------------------
# títulos y carteles
# ---------------------------------------------------------------------------
_T = {}


def _texto(capa, lineas, cx, cy):
    d = ImageDraw.Draw(capa)
    for txt, tam, col, dy, b in lineas:
        d.text((cx, cy + dy), txt, font=M.fuente(tam), fill=col, anchor="mm", stroke_width=b,
               stroke_fill=(10, 5, 10))


def _sobre(img, capa, a, brillo=True):
    out = img.convert("RGBA")
    if brillo:
        g = capa.filter(ImageFilter.GaussianBlur(18))
        g.putalpha(g.getchannel("A").point(lambda v: int(v * a * 0.55)))
        out.alpha_composite(g)
    capa.putalpha(capa.getchannel("A").point(lambda v: int(v * a)))
    out.alpha_composite(capa)
    return out.convert("RGB")


def titulo_h(img, t, dur):
    """Horizontal: título al llegar a la feria."""
    t0 = _T.get("titulo", 8.0)
    if not (t0 <= t < t0 + 3.2):
        return img
    x = t - t0
    a = min(1.0, x / 0.25, (3.2 - x) / 0.4)
    k = L.H / 1080
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    _texto(capa, [("EL TÚNEL", int(170 * k), (255, 60, 70, 255), 0, 12),
                  ("DE LA FERIA", int(80 * k), (255, 255, 255, 255), int(130 * k), 7)], L.W // 2, int(L.H * 0.3))
    return _sobre(img, capa, a)


def fin_h(img, t, dur):
    t0 = dur - 2.2
    if t < t0:
        return img
    a = min(1.0, (t - t0) / 0.5)
    img = Image.blend(img, Image.new("RGB", img.size, (0, 0, 0)), 0.55 * a)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    k = L.H / 1080
    _texto(capa, [("FIN", int(200 * k), (255, 214, 60, 255), 0, 12),
                  ("¿Tú te subirías?", int(64 * k), (255, 255, 255, 255), int(150 * k), 6)],
           L.W // 2, int(L.H * 0.45))
    return _sobre(img, capa, a)


def parte_inicio(img, t, dur):
    """Short: «PARTE N» al empezar."""
    if t >= 2.4:
        return img
    a = min(1.0, t / 0.15, (2.4 - t) / 0.4)
    esc = 1.0 + 0.3 * max(0.0, 1 - t / 0.3) ** 2
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    nombre = PARTES[_T["parte"]][0]
    _texto(capa, [("EL TÚNEL DE LA FERIA", 54, (255, 255, 255, 255), -120, 6),
                  ("Completa en YouTube: ZUMI STORIES", 40, (255, 120, 120, 255), 245, 5),
                  ("PARTE %d" % _T["parte"], int(170 * esc), (255, 214, 60, 255), 20, 12),
                  (nombre, 70, (255, 70, 80, 255), 160, 7)], L.W // 2, int(L.H * 0.7))
    return _sobre(img, capa, a)


def parte_fin(img, t, dur):
    """Short: «PARTE N+1 · SÍGUEME» o «FIN» al terminar."""
    t0 = dur - 2.6
    if t < t0:
        return img
    x = t - t0
    a = min(1.0, x / 0.3)
    esc = 1.0 + 0.25 * max(0.0, 1 - x / 0.35) ** 2
    img = Image.blend(img, Image.new("RGB", img.size, (0, 0, 0)), 0.5 * a)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    n = _T["parte"]
    if n + 1 in PARTES:
        lineas = [("PARTE %d" % (n + 1), int(190 * esc), (255, 214, 60, 255), -40, 14),
                  (PARTES[n][1], 62, (255, 255, 255, 255), 115, 8)]
    else:
        lineas = [("FIN", int(210 * esc), (255, 214, 60, 255), -40, 14),
                  ("¿Tú te subirías?", 66, (255, 255, 255, 255), 115, 8)]
    lineas += [("Mira la historia COMPLETA", 56, (255, 255, 255, 255), 250, 7),
               ("en YouTube", 56, (255, 255, 255, 255), 318, 7)]
    _texto(capa, lineas, L.W // 2, int(L.H * 0.42))
    capa = _canal(capa, L.W // 2, int(L.H * 0.42) + 440, 1.0 + 0.06 * np.sin(x * 9))
    return _sobre(img, capa, a)


def _canal(capa, cx, cy, esc=1.0, tam=86):
    """Placa roja estilo YouTube con el nombre del canal."""
    d = ImageDraw.Draw(capa)
    f = M.fuente(int(tam * esc))
    txt = "ZUMI STORIES"
    w = d.textlength(txt, font=f)
    h = tam * esc
    pad = 0.45 * h
    caja = [cx - w / 2 - pad - h * 0.9, cy - h * 0.85, cx + w / 2 + pad, cy + h * 0.85]
    d.rounded_rectangle(caja, radius=int(h * 0.45), fill=(230, 20, 30, 255), outline=(255, 255, 255, 255),
                        width=6)
    # botón de play
    px = caja[0] + pad + h * 0.25
    d.polygon([(px, cy - h * 0.42), (px, cy + h * 0.42), (px + h * 0.68, cy)], fill=(255, 255, 255, 255))
    d.text((cx + h * 0.45, cy), txt, font=f, fill=(255, 255, 255, 255), anchor="mm")
    return capa


def canal_inicio(img, t, dur):
    """Short: recordatorio pequeño del canal arriba a la derecha durante el inicio."""
    if not (2.4 <= t < 7.0):
        return img
    a = min(1.0, (t - 2.4) / 0.3, (7.0 - t) / 0.4)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    _texto(capa, [("Historia completa en YouTube", 34, (255, 255, 255, 255), 0, 4)], L.W // 2, int(L.H * 0.9))
    capa = _canal(capa, L.W // 2, int(L.H * 0.9) + 70, 1.0, tam=44)
    return _sobre(img, capa, a * 0.95, brillo=False)


# ---------------------------------------------------------------------------
# composición (horizontal completo o short vertical recortado)
# ---------------------------------------------------------------------------
_S = {}


def _init_seg(plan, tomas_json, seg):
    L._init(plan, tomas_json)
    _S.update(seg)


def componer_seg(i):
    plan = L._G["plan"]
    g = _S["f0"] + i
    for k, tm in enumerate(plan["tomas"]):
        if tm["f0"] <= g < tm["f0"] + tm["frames"]:
            break
    f = g - tm["f0"]
    src = Path(plan["salida"]) / ("toma_%02d" % k) / ("f_%04d.png" % f)
    img = Image.open(src).convert("RGB")
    if _S["vertical"]:
        w, h = img.size
        cw = h * 9 / 16
        img = img.crop((int((w - cw) / 2), 0, int((w + cw) / 2), h))
    img = img.resize((L.W, L.H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    t = g / L.FPS
    n = _S["n"]
    rel = min(1.0, (i + 1) / 8, (n - i) / 18)
    rng = np.random.default_rng(g)
    img = L.golpe_zoom(img, t)
    img = L.sacudida(img, t, rng)
    img = L.filtro(img, tm["plano"], L._G["vineta"], rng, rel, L.stats_toma(k, tm))
    if k > _S["k0"] or L.TRANSICIONES.get(tm["plano"]) == "negro":
        img = L.transicion(img, L.TRANSICIONES.get(tm["plano"], ""), f, rng)
    img = L._G["subs"].dibujar(img, t)
    for ov in _S["overlays"]:
        img = ov(img, t - _S["t0"], _S["dur"])
    return np.asarray(img).tobytes()


def codificar_seg(plan, tomas, wav, salida, ffmpeg, trabajos, crf, seg):
    tj = [{"escena": t.escena, "texto": t.texto, "inicio": t.inicio, "fin": t.fin,
           "palabras": [list(p) for p in t.palabras]} for t in tomas]
    cmd = [ffmpeg, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{L.W}x{L.H}", "-r", str(L.FPS), "-i", "-", "-i", str(wav),
           "-c:v", "libx264", "-preset", "medium", "-crf", str(crf), "-pix_fmt", "yuv420p",
           "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", str(salida)]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with Pool(trabajos, initializer=_init_seg, initargs=(plan, tj, seg)) as pool:
        for n, datos in enumerate(pool.imap(componer_seg, range(seg["n"]), chunksize=4)):
            p.stdin.write(datos)
            if n % 240 == 0:
                M.log(f"composición {Path(salida).name}: {n}/{seg['n']}")
    p.stdin.close()
    if p.wait() != 0:
        sys.exit("ERROR: ffmpeg falló al codificar")


def render_indices(plan, ruta_plan, indices, paralelo):
    """Como L.render_tomas pero sólo para algunas tomas (reanuda las que quedaron a medias)."""
    blender = shutil.which("blender")

    def una(i):
        t1 = time.time()
        out = Path(plan["salida"]) / ("toma_%02d" % i)
        n = plan["tomas"][i]["frames"]
        if out.exists() and len(list(out.glob("f_*.png"))) >= n:
            return
        r = subprocess.run([blender, "-b", "--python", str(L.ESCENAS), "--", str(ruta_plan), str(i)],
                           capture_output=True, text=True)
        if r.returncode != 0 or len(list(out.glob("f_*.png"))) < n:
            sys.stderr.write(r.stdout[-3000:] + r.stderr[-3000:])
            raise RuntimeError(f"Blender falló en la toma {i}")
        M.log(f"3D: toma {i} ({plan['tomas'][i]['plano']}, {n} fotogramas) en {time.time() - t1:.0f}s")

    orden = sorted(indices, key=lambda i: -plan["tomas"][i]["frames"])
    with ThreadPoolExecutor(paralelo) as ex:
        list(ex.map(una, orden))


def modo(horizontal):
    if horizontal:
        L.W, L.H = 1920, 1080
        L.Subs.TAM, L.Subs.Y, L.Subs.MAX = 58, int(1080 * 0.86), 8
    else:
        L.W, L.H = 1080, 1920
        L.Subs.TAM, L.Subs.Y, L.Subs.MAX = 64, int(1920 * 0.205), 5


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    ap.add_argument("--salida", default=str(AQUI / "tunel_feria_completo.mp4"))
    ap.add_argument("--ancho", type=int, default=1280)
    ap.add_argument("--alto", type=int, default=720)
    ap.add_argument("--muestras", type=int, default=4)
    ap.add_argument("--paralelo", type=int, default=2)
    ap.add_argument("--trabajos", type=int, default=os.cpu_count() or 2)
    ap.add_argument("--crf", type=int, default=21)
    ap.add_argument("--trabajo", default=str(AQUI / "trabajo_historia"))
    ap.add_argument("--solo-plan", action="store_true", help="sólo calcula duración y plan")
    ap.add_argument("--solo-shorts", action="store_true")
    ap.add_argument("--solo-horizontal", action="store_true")
    args = ap.parse_args()
    t0 = time.time()
    os.environ["KIT3D_RAPIDO"] = "1"
    ffmpeg = M.buscar_ffmpeg()
    tmp = Path(args.trabajo)
    tmp.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(AQUI / "blender3d" / "caras2d.py")], check=True)
    subprocess.run([sys.executable, str(AQUI / "blender3d" / "objetos2d.py")], check=True)

    sr = M.SR
    tomas, voz, bocas, dur = preparar(ffmpeg, sr)
    M.log(f"duración: {dur:.2f}s ({dur / 60:.2f} min) con {sum(len(g[1]) for g in GUION)} líneas de voz")
    amb, fx = sonido(tomas, dur, sr)
    mezcla = GT.mezclar(voz, amb[: len(voz)], fx[: len(voz)], sr)
    wav = tmp / "mezcla.wav"
    M.escribir_wav(wav, mezcla)

    ns = SimpleNamespace(duracion=dur, ancho=args.ancho, alto=args.alto, muestras=args.muestras)
    plan = L.plan_blender(tomas, ns, tmp / "render")
    for k, tm in enumerate(plan["tomas"]):
        tm["bocas"] = bocas[k]
    ruta_plan = tmp / "plan.json"
    ruta_plan.write_text(json.dumps(plan, indent=1), encoding="utf-8")
    partes = {}
    for k, tm in enumerate(tomas):
        a, b = partes.get(tm.parte, (k, k))
        partes[tm.parte] = (min(a, k), max(b, k))
    for n, (a, b) in sorted(partes.items()):
        M.log(f"parte {n}: {tomas[a].inicio:.1f}s – {tomas[b].fin:.1f}s ({tomas[b].fin - tomas[a].inicio:.1f}s)")
    M.log("plan: " + ", ".join(f"{t['plano']}={t['frames']}" for t in plan["tomas"]))
    if args.solo_plan:
        return
    total = sum(t["frames"] for t in plan["tomas"])

    def short(n):
        a, b = partes[n]
        modo(False)
        _T["parte"] = n
        f0 = plan["tomas"][a]["f0"]
        f1 = plan["tomas"][b]["f0"] + plan["tomas"][b]["frames"]
        t_ini, t_fin = f0 / L.FPS, f1 / L.FPS
        x = mezcla[int(t_ini * sr): int(t_fin * sr)].copy()      # audio del tramo
        x = S.fundido(x, sr, 0.05, 0.4)
        wav_p = tmp / f"parte{n}.wav"
        M.escribir_wav(wav_p, x)
        salida = AQUI / f"tunel_feria_parte{n}_short.mp4"
        seg = dict(f0=f0, n=f1 - f0, t0=t_ini, dur=t_fin - t_ini, k0=a, vertical=True,
                   overlays=[parte_inicio, canal_inicio, parte_fin])
        codificar_seg(plan, tomas, wav_p, salida, ffmpeg, args.trabajos, args.crf + 2, seg)
        M.log(f"short parte {n} listo: {salida.name} ({t_fin - t_ini:.1f}s)")

    def horizontal():
        modo(True)
        _T["titulo"] = tomas[1].inicio + 0.2
        seg = dict(f0=0, n=total, t0=0.0, dur=dur, k0=0, vertical=False, overlays=[titulo_h, fin_h])
        codificar_seg(plan, tomas, wav, args.salida, ffmpeg, args.trabajos, args.crf, seg)
        M.guardar_srt(tomas, Path(args.salida).with_suffix(".srt"))
        M.log(f"horizontal listo: {args.salida} ({time.time() - t0:.0f}s)")

    # primero los shorts (parte por parte), luego el video horizontal completo
    if not args.solo_horizontal:
        for n in sorted(partes):
            if n < 2:
                continue
            a, b = partes[n]
            render_indices(plan, ruta_plan, list(range(a, b + 1)), args.paralelo)
            short(n)
    if args.solo_shorts:
        return
    render_indices(plan, ruta_plan, list(range(len(plan["tomas"]))), args.paralelo)
    horizontal()
    M.log(f"todo listo en {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
