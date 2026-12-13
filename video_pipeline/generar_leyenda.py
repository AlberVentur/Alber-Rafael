# -*- coding: utf-8 -*-
"""
generar_leyenda.py — video vertical (1080x1920) estilo "leyenda de terror rural":
muñecos 3D con cara dibujada (Blender/EEVEE), voz edge-tts, subtítulos palabra
por palabra arriba y filtro cinematográfico (gradación nocturna, halación,
viñeta y grano).

    python generar_leyenda.py                      # 20 s, «El forastero del baile del sábado»
    python generar_leyenda.py --guion otro.json --duracion 0   # duración automática

Requiere: blender (>= 4.0) en el PATH, ffmpeg y las dependencias de requirements.txt.
"""
import argparse
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from multiprocessing import Pool
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import generar_muestra_10s as M  # noqa: E402  (voz, ffmpeg, fuentes)

W, H, FPS = 1080, 1920, 30
ESCENAS = AQUI / "blender3d" / "escenas_leyenda.py"   # script de Blender con los planos
ENFASIS = set()        # palabras que dan un golpe de zoom
OVERLAYS = []          # funciones extra(img, t, duracion) -> img (títulos, carteles)
TRANSICIONES = {}      # plano -> "flash" | "negro" | "latigo" | "glitch" (entrada del plano)
SACUDIDAS = set()      # palabras que sacuden la cámara (sustos)
SONIDO = None          # función(tomas, plan, duracion, sr) -> np.array de efectos/ambiente

GUION = [
    {"plano": "plaza", "texto": "Cada sábado, el pueblo bailaba en la plaza hasta la medianoche."},
    {"plano": "forastero", "texto": "Pero aquel sábado llegó un forastero vestido de negro, que nadie invitó."},
    {"plano": "baile", "texto": "Sacó a bailar a Lupita, y bailaba tan bien que la música no quería parar."},
    {"plano": "abuela", "texto": "Hasta que la abuela miró al suelo..."},
    {"plano": "pezunas", "texto": "y vio que no tenía pies. Tenía pezuñas."},
    {"plano": "cara", "texto": "Y la música... se detuvo.", "eventos": {"detuvo": "detuvo"}},
]

# gradación por plano: estadísticas objetivo (Y, Cb, Cr) medidas en el video de referencia
NOCHE = ((60, 135, 129), (31, 17, 16))
GRADO = {"plaza": NOCHE, "forastero": NOCHE, "baile": NOCHE, "abuela": NOCHE,
         "pezunas": ((58, 118, 150), (34, 15, 18)),
         "cara": ((50, 132, 138), (32, 15, 18))}


# ---------------------------------------------------------------------------
# 1) voz + tiempos
# ---------------------------------------------------------------------------
def preparar_voz(guion, args, ffmpeg, tmp):
    tomas = [M.Toma(d["plano"], d["texto"], {}, dict(d)) for d in guion]
    audio = M.sintetizar_guion(tomas, args, ffmpeg, tmp)
    wav = Path(tmp) / "voz.wav"
    M.escribir_wav(wav, audio)
    return tomas, wav, audio


def plan_blender(tomas, args, dir_render):
    plan = {"duracion": args.duracion, "ancho": args.ancho, "alto": args.alto, "fps": FPS, "muestras": args.muestras,
            "salida": str(dir_render), "tomas": []}
    total = round(args.duracion * FPS)
    acumulado = 0
    for i, tm in enumerate(tomas):
        f_fin = total if i == len(tomas) - 1 else round(tm.fin * FPS)
        n = f_fin - acumulado
        ev = {}
        for nombre, palabra in tm.extra.get("eventos", {}).items():
            for t0, _t1, w in tm.palabras:
                if palabra.lower() in w.lower():
                    ev[nombre] = max(0, round((t0 - tm.inicio) * FPS))
                    break
        plan["tomas"].append({"plano": tm.escena, "frames": n, "eventos": ev, "f0": acumulado})
        acumulado = f_fin
    return plan


# ---------------------------------------------------------------------------
# 2) render 3D
# ---------------------------------------------------------------------------
def render_tomas(plan, ruta_plan, paralelo):
    blender = shutil.which("blender")
    if not blender:
        sys.exit("ERROR: no se encontró 'blender' en el PATH (ver setup_blender.sh)")
    script = ESCENAS

    def una(i):
        t0 = time.time()
        out = Path(plan["salida"]) / ("toma_%02d" % i)
        n = plan["tomas"][i]["frames"]
        if out.exists() and len(list(out.glob("f_*.png"))) >= n:
            M.log(f"3D: toma {i} ya renderizada")
            return
        r = subprocess.run([blender, "-b", "--python", str(script), "--", str(ruta_plan), str(i)],
                           capture_output=True, text=True)
        if r.returncode != 0 or len(list(out.glob("f_*.png"))) < n:
            sys.stderr.write(r.stdout[-3000:] + r.stderr[-3000:])
            raise RuntimeError(f"Blender falló en la toma {i}")
        M.log(f"3D: toma {i} ({plan['tomas'][i]['plano']}, {n} fotogramas) en {time.time() - t0:.0f}s")

    # las tomas largas primero para repartir mejor la carga
    orden = sorted(range(len(plan["tomas"])), key=lambda i: -plan["tomas"][i]["frames"])
    with ThreadPoolExecutor(paralelo) as ex:
        list(ex.map(una, orden))


# ---------------------------------------------------------------------------
# 3) filtro y subtítulos
# ---------------------------------------------------------------------------
def estadisticas(img):
    a = np.asarray(img.convert("YCbCr")).astype(np.float32).reshape(-1, 3)
    return a.mean(0), a.std(0) + 1e-3


def igualar_color(img, objetivo, fuerza=0.7, stats=None):
    """Transferencia de color (Reinhard) en YCbCr hacia las estadísticas del video de referencia.
    `stats` fija las estadísticas de origen para toda la toma (así un apagón sí oscurece)."""
    a = np.asarray(img.convert("YCbCr")).astype(np.float32)
    med, des = np.array(objetivo[0], np.float32), np.array(objetivo[1], np.float32)
    m0, s0 = stats if stats is not None else estadisticas(img)
    b = (a - m0) * (des / s0) + med
    b = a + (b - a) * fuerza
    return Image.fromarray(np.clip(b, 0, 255).astype(np.uint8), "YCbCr").convert("RGB")


def crear_vineta():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((x - W / 2) / (W * 0.62)) ** 2 + ((y - H / 2) / (H * 0.58)) ** 2)
    return np.clip(1.0 - 0.55 * np.clip(d - 0.45, 0, 1) ** 1.6, 0, 1)[..., None]


def filtro(img, plano, vineta, rng, f_rel=1.0, stats=None):
    img = igualar_color(img, GRADO.get(plano, NOCHE), stats=stats)
    a = np.asarray(img).astype(np.float32) / 255.0
    # curva en S suave + negros levantados hacia azul (look de cine nocturno)
    a = a * a * (3 - 2 * a) * 0.35 + a * 0.65
    a = a * 0.94 + np.array([0.0, 0.012, 0.04], np.float32)
    # halación: brillos difuminados teñidos de naranja
    lum = a.max(axis=2)
    brillo = np.clip((lum - 0.62) / 0.38, 0, 1)[..., None] * a
    hal = Image.fromarray((brillo * 255).astype(np.uint8)).resize((W // 4, H // 4), Image.BILINEAR)
    hal = hal.filter(ImageFilter.GaussianBlur(14)).resize((W, H), Image.BILINEAR)
    a = a + np.asarray(hal).astype(np.float32) / 255.0 * np.array([0.75, 0.5, 0.35], np.float32)
    # saturación
    g = a.mean(axis=2, keepdims=True)
    a = g + (a - g) * 1.18
    a = a * vineta
    # grano de película
    grano = rng.normal(0, 0.028, (H // 2, W // 2)).astype(np.float32)
    grano = np.asarray(Image.fromarray(grano).resize((W, H), Image.BILINEAR))[..., None]
    a = a + grano * (0.6 + 0.4 * (1 - a.mean(axis=2, keepdims=True)))
    a = a * f_rel
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


class Subs:
    """Subtítulos estilo TikTok de leyendas: arriba, 2 líneas, palabra actual blanca
    en negrita y el resto en gris tenue."""
    TAM = 64
    Y = int(H * 0.205)
    MAX = 5

    def __init__(self, tomas):
        self.fb = M.fuente(self.TAM)
        self.trozos = []   # (t0, t1, [(t0,t1,palabra)])
        for tm in tomas:
            pal = tm.palabras
            actual = []
            for p in pal:
                actual.append(p)
                if len(actual) >= self.MAX or p[2][-1] in ".,;:!?…":
                    self.trozos.append(actual)
                    actual = []
            if actual:
                self.trozos.append(actual)

    def en(self, t):
        for i, tr in enumerate(self.trozos):
            fin = self.trozos[i + 1][0][0] if i + 1 < len(self.trozos) else tr[-1][1] + 0.6
            fin = min(fin, tr[-1][1] + 0.6)
            if tr[0][0] - 0.05 <= t < fin:
                return tr
        return None

    def dibujar(self, img, t):
        tr = self.en(t)
        if not tr:
            return img
        palabras = [w for _, _, w in tr]
        activa = max([i for i, (a, _, _) in enumerate(tr) if a <= t + 0.03] or [0])
        d = ImageDraw.Draw(img)
        esp = d.textlength(" ", font=self.fb)
        anchos = [d.textlength(w, font=self.fb) for w in palabras]
        # partir en dos líneas si no cabe
        lineas, linea, ancho = [], [], 0
        for i, w in enumerate(anchos):
            if linea and ancho + esp + w > W * 0.78:
                lineas.append(linea)
                linea, ancho = [], 0
            ancho += (esp if linea else 0) + w
            linea.append(i)
        lineas.append(linea)
        if len(lineas) == 1 and len(palabras) >= 4:
            m = (len(palabras) + 1) // 2
            lineas = [list(range(m)), list(range(m, len(palabras)))]
        capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
        dc = ImageDraw.Draw(capa)
        sombra = Image.new("RGBA", img.size, (0, 0, 0, 0))
        ds = ImageDraw.Draw(sombra)
        alto = self.TAM * 1.18
        y = self.Y - alto * len(lineas) / 2
        for ln in lineas:
            total = sum(anchos[i] for i in ln) + esp * (len(ln) - 1)
            x = (W - total) / 2
            for i in ln:
                col = (255, 255, 255, 255) if i == activa else (190, 192, 200, 165)
                ds.text((x + 2, y + 3), palabras[i], font=self.fb, fill=(0, 0, 0, 150))
                dc.text((x, y), palabras[i], font=self.fb, fill=col)
                x += anchos[i] + esp
            y += alto
        sombra = sombra.filter(ImageFilter.GaussianBlur(5))
        img = img.convert("RGBA")
        img.alpha_composite(sombra)
        img.alpha_composite(capa)
        return img.convert("RGB")


_G = {}


def _init(plan, tomas_json):
    _G["plan"] = plan
    tomas = []
    for d in tomas_json:
        tm = M.Toma(d["escena"], d["texto"], {}, {})
        tm.inicio, tm.fin, tm.palabras = d["inicio"], d["fin"], [tuple(p) for p in d["palabras"]]
        tomas.append(tm)
    _G["subs"] = Subs(tomas)
    _G["vineta"] = crear_vineta()
    _G["stats"] = {}
    _G["golpes"] = [p[0] for tm in tomas for p in tm.palabras
                    if p[2].lower().strip(".,;:!?¡¿…«»\"") in ENFASIS]
    _G["dur"] = plan["duracion"]
    _G["sustos"] = [p[0] for tm in tomas for p in tm.palabras
                    if p[2].lower().strip(".,;:!?¡¿…«»\"") in SACUDIDAS]


def sacudida(img, t, rng):
    fuerza = 0.0
    for t0 in _G["sustos"]:
        if t0 <= t < t0 + 0.7:
            fuerza = max(fuerza, (1 - (t - t0) / 0.7) ** 1.5)
    if fuerza <= 0.01:
        return img
    dx, dy = rng.normal(0, 26 * fuerza, 2)
    rot = rng.normal(0, 1.2 * fuerza)
    z = 1.06
    img = img.rotate(rot, Image.BICUBIC, translate=(dx, dy))
    cw, ch = W / z, H / z
    return img.resize((W, H), Image.BICUBIC, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))


def transicion(img, tipo, f, rng):
    """Efecto en los primeros fotogramas de un plano."""
    if tipo == "flash" and f < 7:
        return Image.blend(img, Image.new("RGB", img.size, (255, 255, 255)), (1 - f / 7) ** 1.5)
    if tipo == "negro" and f < 10:
        return Image.blend(Image.new("RGB", img.size, (0, 0, 0)), img, f / 10)
    if tipo == "latigo" and f < 6:
        k = (1 - f / 6) ** 1.5
        a = np.asarray(img).astype(np.float32)
        acc = np.zeros_like(a)
        n = 9
        for j in range(n):
            acc += np.roll(a, int((j - n / 2) * 30 * k) + int(-260 * k * k), axis=1)
        return Image.fromarray((acc / n).astype(np.uint8))
    if tipo == "glitch" and f < 6:
        a = np.asarray(img).copy()
        d = int(24 * (1 - f / 6)) + 4
        a[..., 0] = np.roll(a[..., 0], d, axis=1)
        a[..., 2] = np.roll(a[..., 2], -d, axis=1)
        for _ in range(7):
            y = rng.integers(0, H - 80)
            h = rng.integers(10, 80)
            a[y:y + h] = np.roll(a[y:y + h], rng.integers(-90, 90), axis=1)
        return Image.fromarray(a)
    return img


def stats_toma(k, tm):
    if k not in _G["stats"]:
        f = min(5, tm["frames"] - 1)
        src = Path(_G["plan"]["salida"]) / ("toma_%02d" % k) / ("f_%04d.png" % f)
        _G["stats"][k] = estadisticas(Image.open(src).convert("RGB").resize((W // 4, H // 4)))
    return _G["stats"][k]


def golpe_zoom(img, t):
    z = 1.0
    for t0 in _G["golpes"]:
        if t0 <= t < t0 + 0.6:
            x = (t - t0) / 0.6
            z += 0.09 * (1 - x) ** 2
    if z <= 1.001:
        return img
    cw, ch = W / z, H / z
    return img.resize((W, H), Image.BICUBIC, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))


def componer(i):
    plan = _G["plan"]
    total = sum(t["frames"] for t in plan["tomas"])
    for k, tm in enumerate(plan["tomas"]):
        if tm["f0"] <= i < tm["f0"] + tm["frames"]:
            break
    f = i - tm["f0"]
    src = Path(plan["salida"]) / ("toma_%02d" % k) / ("f_%04d.png" % f)
    img = Image.open(src).convert("RGB").resize((W, H), Image.LANCZOS)
    img = img.filter(ImageFilter.UnsharpMask(2, 60, 2))
    # fundido de entrada y salida
    t = i / FPS
    rel = min(1.0, (i + 1) / 8, (total - i) / 18)
    rng = np.random.default_rng(i)
    img = golpe_zoom(img, t)
    img = sacudida(img, t, rng)
    img = filtro(img, tm["plano"], _G["vineta"], rng, rel, stats_toma(k, tm))
    if k > 0 or TRANSICIONES.get(tm["plano"]) in ("negro",):
        img = transicion(img, TRANSICIONES.get(tm["plano"], ""), f, rng)
    img = _G["subs"].dibujar(img, t)
    for ov in OVERLAYS:
        img = ov(img, t, _G["dur"])
    return np.asarray(img).tobytes()


def codificar(plan, tomas, wav, salida, ffmpeg, trabajos, crf):
    total = sum(t["frames"] for t in plan["tomas"])
    tj = [{"escena": t.escena, "texto": t.texto, "inicio": t.inicio, "fin": t.fin,
           "palabras": [list(p) for p in t.palabras]} for t in tomas]
    cmd = [ffmpeg, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", str(wav),
           "-c:v", "libx264", "-preset", "medium", "-crf", str(crf), "-pix_fmt", "yuv420p",
           "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart",
           str(salida)]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with Pool(trabajos, initializer=_init, initargs=(plan, tj)) as pool:
        for n, datos in enumerate(pool.imap(componer, range(total), chunksize=4)):
            p.stdin.write(datos)
            if n % 120 == 0:
                M.log(f"composición: {n}/{total}")
    p.stdin.close()
    if p.wait() != 0:
        sys.exit("ERROR: ffmpeg falló al codificar")


# ---------------------------------------------------------------------------
def main(guion_defecto=None, defectos=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    ap.add_argument("--salida", default=str(AQUI / "leyenda_sabado_20s.mp4"))
    ap.add_argument("--guion", default=None, help="JSON: [{plano, texto, eventos?}]")
    ap.add_argument("--duracion", type=float, default=20.0, help="segundos (0 = automática)")
    ap.add_argument("--hueco", type=float, default=0.28)
    ap.add_argument("--voz", default="es-MX-JorgeNeural")
    ap.add_argument("--rate", type=int, default=0)
    ap.add_argument("--pitch", default="-6Hz")
    ap.add_argument("--ancho", type=int, default=540, help="resolución de render 3D (se escala a 1080)")
    ap.add_argument("--alto", type=int, default=960)
    ap.add_argument("--muestras", type=int, default=8)
    ap.add_argument("--paralelo", type=int, default=2, help="instancias de Blender a la vez")
    ap.add_argument("--trabajos", type=int, default=os.cpu_count() or 2)
    ap.add_argument("--crf", type=int, default=19)
    ap.add_argument("--trabajo", default=None, help="carpeta de trabajo (reanuda renders)")
    if defectos:
        ap.set_defaults(**defectos)
    args = ap.parse_args()
    args.sin_voz = False

    guion = (json.loads(Path(args.guion).read_text(encoding="utf-8")) if args.guion
             else (guion_defecto or GUION))
    ffmpeg = M.buscar_ffmpeg()
    t0 = time.time()
    tmp = Path(args.trabajo or tempfile.mkdtemp(prefix="leyenda_"))
    tmp.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(AQUI / "blender3d" / "caras2d.py")], check=True)

    tomas, wav, voz = preparar_voz(guion, args, ffmpeg, tmp)
    plan = plan_blender(tomas, args, tmp / "render")
    if SONIDO is not None:   # ambiente y efectos debajo de la voz
        fx = SONIDO(tomas, plan, args.duracion, M.SR)[: len(voz)]
        fx = np.pad(fx, (0, len(voz) - len(fx)))
        # la voz "empuja" hacia abajo el ambiente (ducking)
        env = np.abs(voz)
        k = int(0.12 * M.SR)
        env = np.convolve(env, np.ones(k) / k, mode="same")
        duck = 1.0 - 0.55 * np.clip(env / (env.max() * 0.25 + 1e-6), 0, 1)
        mezcla = voz + fx * duck
        mezcla *= 0.95 / max(1e-6, np.abs(mezcla).max())
        wav = Path(tmp) / "mezcla.wav"
        M.escribir_wav(wav, mezcla)
    ruta_plan = tmp / "plan.json"
    ruta_plan.write_text(json.dumps(plan, indent=1), encoding="utf-8")
    M.log("plan: " + ", ".join(f"{t['plano']}={t['frames']}" for t in plan["tomas"]))

    render_tomas(plan, ruta_plan, args.paralelo)
    codificar(plan, tomas, wav, args.salida, ffmpeg, args.trabajos, args.crf)
    M.guardar_srt(tomas, Path(args.salida).with_suffix(".srt"))
    M.log(f"listo: {args.salida} en {time.time() - t0:.0f}s (trabajo en {tmp})")


if __name__ == "__main__":
    main()
