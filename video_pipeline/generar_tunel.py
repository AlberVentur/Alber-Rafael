# -*- coding: utf-8 -*-
"""
generar_tunel.py — «El túnel de la feria» (parte 1).  Video vertical con
voces de ElevenLabs (una por personaje: narrador, Beto, Paco, Lupita y el viejo),
boca animada de quien habla, efectos de sonido, transiciones y cartel «PARTE 2».

Las voces se generan aparte (ElevenLabs) y se guardan como voces_tunel/lNN.mp3
en el orden de LINEAS.  Luego:

    python generar_tunel.py
"""
import argparse
import json
import os
import tempfile
import time
from pathlib import Path
from types import SimpleNamespace

import numpy as np

import generar_leyenda as L
import sonido as S

M = L.M
AQUI = L.AQUI
VOCES = AQUI / "voces_tunel"

# (archivo, quién habla, texto para subtítulos)  — el texto enviado a ElevenLabs
# llevaba además etiquetas de interpretación como [whispers] o [shouting].
LINEAS = [
    ("l01", "narrador", "Beto abrió la puerta de esa casa... y nunca imaginó lo que había adentro. Todo empezó... en una feria."),
    ("l02", "narrador", "Un sábado, Beto fue a la feria con sus amigos, Paco y Lupita."),
    ("l03", "narrador", "Al fondo había un juego al que nadie se había subido nunca... El Túnel."),
    ("l04", "lupita", "«Ese juego da miedo... nadie ha entrado nunca.»"),
    ("l05", "paco", "«¡No sean miedosos! ¡Vamos!»"),
    ("l06", "narrador", "Se subieron al carrito... y la oscuridad se los tragó."),
    ("l07", "narrador", "Beto iba con sus amigos... cuando de pronto... la luz se apagó."),
    ("l08", "narrador", "Cuando volvió la luz... sus amigos ya no estaban."),
    ("l09", "narrador", "Beto salió corriendo. El juego estaba vacío."),
    ("l10", "beto", "«¡Paco! ¡Lupita! ¿Dónde están?»"),
    ("l11", "narrador", "Entonces, se le acercó un viejito."),
    ("l12", "viejo", "«Tus amigos están en el monte, muchacho... ve por ellos.»"),
    ("l13", "beto", "«¡Pacooo! ¡Lupitaaa!»"),
    ("l14", "narrador", "Beto entró al monte, llamándolos entre los árboles..."),
    ("l15", "narrador", "y entre la oscuridad... vio sombras negras que lo miraban."),
    ("l16", "narrador", "Al final del monte... había una casa sola."),
    ("l17", "narrador", "Beto tomó la manija... y abrió la puerta."),
    ("l18", "narrador", "¿Qué había dentro de esa casa? Te lo cuento... en la parte dos."),
]

# plano, líneas que suenan en él, segundos extra al final, eventos (nombre -> palabra)
GUION = [   # versión de 50 s (l02, l09, l11 y l14 no se usan)
    ("casa_hook", ["l01"], 0.2, {}),
    ("llegada", [], 1.1, {}),
    ("tunel", ["l03"], 0.15, {}),
    ("duda", ["l04", "l05"], 0.25, {"vamos": "vamos"}),
    ("carrito", ["l06"], 0.1, {}),
    ("dentro", ["l07"], 0.35, {"apago": "apagó"}),
    ("solo", ["l08"], 0.15, {}),
    ("afuera", [], 0.9, {}),
    ("llama", ["l10"], 0.1, {}),
    ("viejo", ["l12"], 0.25, {"monte": "monte"}),
    ("monte", ["l13"], 0.15, {}),
    ("sombras", ["l15"], 0.4, {"sombras": "sombras"}),
    ("casa", ["l16"], 0.15, {}),
    ("puerta", ["l17"], 0.5, {"manija": "manija", "abrio": "abrió"}),
    ("final", ["l18"], 1.5, {}),
]

TEMPO = 1.2          # voces un poco más rápidas
PAUSA_MAX = 0.12     # pausas internas de las voces recortadas a esto

HUECO_LINEA = 0.15   # silencio entre líneas de un mismo plano
HUECO_PLANO = 0.18   # silencio entre planos

NOCHE = L.NOCHE
L.GRADO.update({
    "casa_hook": ((42, 140, 124), (28, 16, 15)), "llegada": NOCHE, "tunel": NOCHE, "duda": NOCHE,
    "carrito": ((50, 134, 136), (30, 16, 18)), "dentro": ((40, 130, 146), (28, 14, 20)),
    "solo": ((36, 128, 150), (26, 13, 20)), "afuera": ((48, 138, 128), (30, 16, 15)),
    "llama": ((48, 138, 128), (30, 16, 15)), "viejo": ((48, 138, 128), (30, 16, 15)),
    "monte": ((44, 141, 122), (28, 16, 14)), "sombras": ((40, 141, 122), (28, 16, 14)),
    "casa": ((44, 140, 124), (28, 16, 15)), "puerta": ((40, 136, 134), (28, 15, 17)),
    "final": ((34, 136, 130), (26, 14, 16)),
})
L.ESCENAS = AQUI / "blender3d" / "escenas_tunel.py"
L.FPS = 24
L.ENFASIS = {"nunca", "túnel", "vacío", "monte", "sola", "dos"}
L.SACUDIDAS = {"vamos", "apagó", "estaban", "sombras", "abrió"}
L.TRANSICIONES = {"casa_hook": "negro", "llegada": "latigo", "tunel": "latigo", "carrito": "latigo",
                  "dentro": "negro", "solo": "glitch", "afuera": "flash", "viejo": "negro",
                  "monte": "latigo", "sombras": "glitch", "casa": "negro", "final": "glitch"}


# ---------------------------------------------------------------------------
# voces: cargar, recortar y alinear palabras
# ---------------------------------------------------------------------------
def alinear(texto, x, sr):
    """Reparte las palabras sobre los tramos con voz (ventanas de 10 ms con energía)."""
    palabras = texto.split()
    v = 0.01
    n = max(1, int(len(x) / sr / v))
    rms = np.array([np.sqrt(np.mean(x[int(i * v * sr):int((i + 1) * v * sr)] ** 2) + 1e-12)
                    for i in range(n)])
    voz = rms > rms.max() * 0.08
    acum = np.cumsum(voz) * v
    total = acum[-1] if acum[-1] > 0 else n * v
    pesos = np.array([len(w.strip("«»¡!¿?.,…")) + 2 for w in palabras], float)
    bordes = np.concatenate([[0], np.cumsum(pesos) / pesos.sum() * total])

    def a_tiempo(tv):
        i = int(np.searchsorted(acum, tv))
        return min(i, n - 1) * v

    return [(a_tiempo(bordes[k] + 0.001), a_tiempo(bordes[k + 1]), w) for k, w in enumerate(palabras)]


def bocas_linea(x, sr, t0_rel, fps):
    """Fotogramas (relativos al plano) con la boca abierta según la energía de la voz."""
    out = []
    n = int(len(x) / sr * fps)
    paso = sr / fps
    rms = np.array([np.sqrt(np.mean(x[int(i * paso):int((i + 1) * paso)] ** 2) + 1e-12) for i in range(n)])
    umbral = rms.max() * 0.22
    for i in range(n):
        if rms[i] > umbral and i % 4 != 3:
            out.append(int(round(t0_rel * fps)) + i)
    return out


def comprimir_pausas(x, sr, maxp=PAUSA_MAX):
    """Acorta los silencios internos de una línea de voz."""
    v = int(0.01 * sr)
    n = len(x) // v
    r = np.array([np.sqrt(np.mean(x[i * v:(i + 1) * v] ** 2)) for i in range(n)])
    on = r > r.max() * 0.04
    out, run = [], 0
    for i in range(n):
        run = 0 if on[i] else run + 1
        if run * 0.01 <= maxp:
            out.append(x[i * v:(i + 1) * v])
    return np.concatenate(out)


def preparar(ffmpeg, sr):
    textos = {a: (q, t) for a, q, t in LINEAS}
    audios = {}
    usadas = {a for _, ls, _, _ in GUION for a in ls}
    for a, _, _ in LINEAS:
        if a not in usadas:
            continue
        ruta = VOCES / (a + ".mp3")
        if not ruta.exists():
            raise SystemExit(f"Falta {ruta}: genera primero las voces con ElevenLabs.")
        x = M.decodificar(ffmpeg, ruta, TEMPO)
        x, _ = M.recortar_silencio(x)
        x = comprimir_pausas(x, sr)
        x = x[: len(x) - 0]
        audios[a] = x / (np.abs(x).max() + 1e-6) * 0.9
    tomas, voz, bocas = [], [], []
    t = 0.12
    for k, (plano, lineas, extra, eventos) in enumerate(GUION):
        tm = M.Toma(plano, " ".join(textos[a][1] for a in lineas), {}, {"eventos": eventos})
        tm.inicio = 0.0 if k == 0 else t - HUECO_PLANO / 2
        tm.palabras = []
        boca = {}
        for j, a in enumerate(lineas):
            quien, texto = textos[a]
            x = audios[a]
            voz.append((t, x))
            tm.palabras += [(t + p0, t + p1, w) for p0, p1, w in alinear(texto, x, sr)]
            if quien != "narrador":
                boca.setdefault(quien, []).extend(bocas_linea(x, sr, t - tm.inicio, L.FPS))
            t += len(x) / sr + (HUECO_LINEA if j < len(lineas) - 1 else 0)
        t += extra + HUECO_PLANO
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
# diseño de sonido
# ---------------------------------------------------------------------------
def t_palabra(tm, palabra, defecto=None):
    for t0, _, w in tm.palabras:
        if palabra in w.lower():
            return t0
    return defecto


def sonido(tomas, dur, sr):
    n = int(dur * sr)
    amb = np.zeros(n, np.float32)
    fx = np.zeros(n, np.float32)
    musica = S.caja_musical(dur + 1, sr, tempo=0.9, desafinar=0.012)
    musica_rara = S.caja_musical(dur + 1, sr, tempo=0.62, desafinar=0.04)
    murm = S.murmullo(dur + 1, sr)
    vien = S.viento(dur + 1, sr)
    dron = S.dron(dur + 1, sr, 46)
    lat = S.latido(dur + 1, sr, 72)
    lat_rapido = S.latido(dur + 1, sr, 112)

    def tramo(src, tm, g, t1=None, ent=0.25, sal=0.25):
        a, b = int(tm.inicio * sr), int((t1 if t1 is not None else tm.fin) * sr)
        seg = S.fundido(src[a:b].copy(), sr, ent, sal)
        amb[a:a + len(seg)] += seg * g

    for k, tm in enumerate(tomas):
        p = tm.escena
        if p in ("llegada", "tunel", "duda", "carrito"):
            tramo(musica, tm, 0.55 if p != "tunel" else 0.35)
            tramo(murm, tm, 0.35 if p != "tunel" else 0.2)
            if p == "tunel":
                tramo(dron, tm, 0.5)
        elif p == "dentro":
            t_off = t_palabra(tm, "apagó", tm.fin - 1.0)
            tramo(musica_rara, tm, 0.5, t1=t_off + 0.05, sal=0.02)
            tramo(dron, tm, 0.6)
            S.poner(fx, S.clunk(sr), t_off, sr, 0.9)
            S.poner(fx, S.impacto(sr), t_off + 0.02, sr, 0.8)
        elif p == "solo":
            tramo(lat_rapido, tm, 0.8)
            tramo(dron, tm, 0.6)
            S.poner(fx, S.impacto(sr, 1.6), t_palabra(tm, "estaban", tm.inicio + 1.5), sr, 0.6)
        elif p in ("afuera", "llama", "viejo"):
            tramo(vien, tm, 0.5)
            tramo(dron, tm, 0.35)
        elif p in ("casa_hook", "monte", "sombras", "casa"):
            tramo(vien, tm, 0.75)
            tramo(dron, tm, 0.5)
            if p in ("casa_hook", "casa"):
                tramo(lat, tm, 0.55)
            if p == "sombras":
                ts = t_palabra(tm, "sombras", tm.inicio + 1.5)
                S.poner(fx, S.impacto(sr), ts, sr, 0.75)
                S.poner(fx, S.whoosh(sr, 0.9), ts - 0.3, sr, 0.5)
            if p == "casa_hook":
                S.poner(fx, S.crujido(sr, 2.2), tm.inicio + 1.0, sr, 0.35)
        elif p == "puerta":
            tramo(vien, tm, 0.5)
            tramo(lat_rapido, tm, 0.75)
            ta = t_palabra(tm, "abrió", tm.fin - 1.5)
            S.poner(fx, S.crujido(sr, 1.8), ta, sr, 0.6)
        elif p == "final":
            tramo(dron, tm, 0.7)
            tramo(lat, tm, 0.6)
            S.poner(fx, S.impacto(sr, 2.5), dur - 2.6, sr, 0.9)
        # efecto en el corte según la transición
        tr = L.TRANSICIONES.get(p)
        if k > 0 and tr in ("latigo", "glitch"):
            S.poner(fx, S.whoosh(sr, 0.45), tm.inicio - 0.2, sr, 0.45)
        if k > 0 and tr == "flash":
            S.poner(fx, S.impacto(sr, 1.2), tm.inicio, sr, 0.5)
    return amb * 0.35, fx * 0.55


def mezclar(voz, amb, fx, sr):
    env = np.abs(voz)
    k = int(0.15 * sr)
    env = np.convolve(env, np.ones(k) / k, mode="same")
    duck = 1.0 - 0.6 * np.clip(env / (env.max() * 0.2 + 1e-6), 0, 1)
    m = voz * 1.0 + amb * duck + fx
    return (m * 0.95 / (np.abs(m).max() + 1e-6)).astype(np.float32)


# ---------------------------------------------------------------------------
# títulos
# ---------------------------------------------------------------------------
_T = {}


def titulo(img, t, dur):
    from PIL import Image, ImageDraw
    t0 = _T.get("titulo", 8.0)
    if not (t0 <= t < t0 + 2.6):
        return img
    x = t - t0
    a = min(1.0, x / 0.2, (2.6 - x) / 0.35)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    y = int(L.H * 0.72)
    for txt, tam, col, dy, b in (("EL TÚNEL", 150, (255, 60, 70, 255), 0, 12),
                                 ("DE LA FERIA", 78, (255, 255, 255, 255), 130, 8),
                                 ("PARTE 1", 54, (255, 214, 60, 255), 220, 7)):
        d.text((L.W // 2, y + dy), txt, font=M.fuente(tam), fill=col, anchor="mm", stroke_width=b,
               stroke_fill=(10, 5, 10))
    capa.putalpha(capa.getchannel("A").point(lambda v: int(v * a)))
    out = img.convert("RGBA")
    out.alpha_composite(capa)
    return out.convert("RGB")


def parte2(img, t, dur):
    from PIL import Image, ImageDraw, ImageFilter
    t0 = dur - 2.6
    if t < t0:
        return img
    x = t - t0
    a = min(1.0, x / 0.3)
    esc = 1.0 + 0.25 * max(0.0, 1 - x / 0.35) ** 2
    img = Image.blend(img, Image.new("RGB", img.size, (0, 0, 0)), 0.5 * a)
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    yc = int(L.H * 0.5)
    for txt, tam, col, dy, b in (("PARTE 2", int(190 * esc), (255, 214, 60, 255), 0, 14),
                                 ("¿Qué había en la casa?", 62, (255, 255, 255, 255), 165, 8),
                                 ("SÍGUEME para no perdértela", 52, (255, 90, 110, 255), 255, 7)):
        d.text((L.W // 2, yc + dy), txt, font=M.fuente(tam), fill=col, anchor="mm", stroke_width=b,
               stroke_fill=(10, 5, 10))
    brillo = capa.filter(ImageFilter.GaussianBlur(18))
    capa.putalpha(capa.getchannel("A").point(lambda v: int(v * a)))
    brillo.putalpha(brillo.getchannel("A").point(lambda v: int(v * a * 0.6)))
    out = img.convert("RGBA")
    out.alpha_composite(brillo)
    out.alpha_composite(capa)
    return out.convert("RGB")


L.OVERLAYS[:] = [titulo, parte2]


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--salida", default=str(AQUI / "tunel_feria_parte1.mp4"))
    ap.add_argument("--ancho", type=int, default=486)
    ap.add_argument("--alto", type=int, default=864)
    ap.add_argument("--muestras", type=int, default=6)
    ap.add_argument("--paralelo", type=int, default=2)
    ap.add_argument("--trabajos", type=int, default=os.cpu_count() or 2)
    ap.add_argument("--crf", type=int, default=22)
    ap.add_argument("--trabajo", default=None)
    args = ap.parse_args()
    t0 = time.time()
    ffmpeg = M.buscar_ffmpeg()
    tmp = Path(args.trabajo or tempfile.mkdtemp(prefix="tunel_"))
    tmp.mkdir(parents=True, exist_ok=True)
    import subprocess
    import sys
    subprocess.run([sys.executable, str(AQUI / "blender3d" / "caras2d.py")], check=True)

    sr = M.SR
    tomas, voz, bocas, dur = preparar(ffmpeg, sr)
    M.log(f"duración: {dur:.2f}s con {len(LINEAS)} líneas de voz")
    _T["titulo"] = tomas[1].inicio + 0.15
    amb, fx = sonido(tomas, dur, sr)
    wav = tmp / "mezcla.wav"
    M.escribir_wav(wav, mezclar(voz, amb[: len(voz)], fx[: len(voz)], sr))

    ns = SimpleNamespace(duracion=dur, ancho=args.ancho, alto=args.alto, muestras=args.muestras)
    plan = L.plan_blender(tomas, ns, tmp / "render")
    for k, tm in enumerate(plan["tomas"]):
        tm["bocas"] = bocas[k]
    ruta_plan = tmp / "plan.json"
    ruta_plan.write_text(json.dumps(plan, indent=1), encoding="utf-8")
    M.log("plan: " + ", ".join(f"{t['plano']}={t['frames']}" for t in plan["tomas"]))
    L.render_tomas(plan, ruta_plan, args.paralelo)
    L.codificar(plan, tomas, wav, args.salida, ffmpeg, args.trabajos, args.crf)
    M.guardar_srt(tomas, Path(args.salida).with_suffix(".srt"))
    M.log(f"listo: {args.salida} en {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
