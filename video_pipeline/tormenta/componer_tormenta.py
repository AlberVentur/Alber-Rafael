# -*- coding: utf-8 -*-
"""
componer_tormenta.py — arma el corto vertical "¿Cómo le das gracias a Dios…?":
clip de video (trabajo/clip.mp4) + zoom lento, color, grano, lluvia extra,
subtítulos palabra por palabra con recuadro azul marino en la palabra clave,
narración + lluvia + viento + truenos (sincronizados con los destellos del clip).

    python3 componer_tormenta.py      -> ../tormenta_gracias_10s.mp4   (clip de IA)
    python3 componer_tormenta.py 3d   -> ../tormenta_gracias_3d.mp4    (render propio en Blender)
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
import sonido as S  # noqa: E402

FPS = 30
W, H = 1080, 1920
SR = 44100
CLIP = AQUI / "trabajo" / "clip.mp4"
VOZ = AQUI / "narracion.mp3"
MODO_3D = len(sys.argv) > 1 and sys.argv[1] == "3d"
SALIDA = AQUI.parent / ("tormenta_gracias_3d.mp4" if MODO_3D else "tormenta_gracias_10s.mp4")
RENDER = AQUI / "trabajo" / "render"
# plano, frame de inicio, frames (los 8 primeros de cada uno se funden con el anterior)
PLANOS3D = [("campo", 0, 68), ("casa", 60, 78), ("tomas", 130, 115), ("rodillas", 237, 111)]
FUNDIDO = 8
RAYOS_2D = {26: (0.62, 0.22), 180: (0.72, 0.3), 186: (0.3, 0.26)}   # frame -> posición del rayo dibujado
DESFASE = 0.2          # la voz empieza a los 0.2 s
TEMPO = 1.1            # narración un poco más ágil (estilo short)
TOTAL_S = 11.6
TOTAL = int(TOTAL_S * FPS)

FUENTES = AQUI.parent / "fonts"
F_BOLD = str(FUENTES / "Poppins-Bold.ttf")
F_MED = str(FUENTES / "Poppins-Medium.ttf")
MARINO = (22, 34, 82, 235)
BORDE = (140, 175, 255, 255)

PAL = [dict(text=t, start=DESFASE + a / TEMPO, end=DESFASE + b / TEMPO)
       for t, a, b in json.loads((AQUI / "palabras.json").read_text(encoding="utf-8"))]
FRASES = [  # (índices, palabras en negrita, palabra con recuadro)
    (range(0, 6), {"gracias", "Dios…"}, "gracias"),
    (range(6, 11), {"todo", "mal?"}, "mal?"),
    (range(11, 15), {"noche,"}, None),
    (range(15, 20), {"tormenta", "todo"}, "tormenta"),
    (range(20, 22), {"Tomás."}, "Tomás."),
    (range(22, 27), {"así…", "arrodilló"}, "arrodilló"),
    (range(27, 29), {"dijo:"}, None),
    (range(29, 31), {"«Gracias,", "Señor»."}, "Señor»."),
]


# ---------------------------------------------------------------------------
# video
# ---------------------------------------------------------------------------
def leer_clip():
    """Fotogramas del clip a 30 fps, 1080x1920 (recorte centrado si hace falta)."""
    cmd = ["ffmpeg", "-v", "error", "-i", str(CLIP), "-vf",
           f"fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    cuadros = []
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3:
            break
        cuadros.append(np.frombuffer(b, np.uint8).reshape(H, W, 3))
    p.wait()
    return cuadros


def leer_render():
    """Fotogramas de los planos de Blender con fundidos y zoom lento por plano."""
    cuadros = []
    for f in range(TOTAL):
        base = None
        for nombre, f0, n in PLANOS3D:
            if f0 <= f < f0 + n:
                fl = f - f0
                ruta = RENDER / nombre / ("f_%04d.png" % min(fl, n - 1))
                im = Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)
                im = zoom(im, 1.0 + 0.05 * fl / n)
                if base is None:
                    base = im
                else:
                    base = Image.blend(base, im, min(1.0, (fl + 1) / FUNDIDO))
        cuadros.append(np.asarray(base))
    return cuadros


def rayo(capa, f):
    """Rayo dibujado (quebrado, con resplandor) en los destellos de los planos 3D."""
    for fr, (px, py) in RAYOS_2D.items():
        if fr <= f < fr + 3:
            r = np.random.default_rng(fr)
            x, y = px * W, py * H
            pts = [(x, y)]
            while y < H * 0.52:
                x += r.uniform(-45, 45)
                y += r.uniform(25, 55)
                pts.append((x, y))
            glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            d = ImageDraw.Draw(glow)
            d.line(pts, fill=(170, 190, 255, 200), width=18)
            capa.alpha_composite(glow.filter(ImageFilter.GaussianBlur(14)))
            d2 = ImageDraw.Draw(capa)
            d2.line(pts, fill=(245, 248, 255, 255 if f - fr != 1 else 150), width=4)


def zoom(img, k):
    if k <= 1.0001:
        return img
    w, h = int(W / k), int(H / k)
    x, y = (W - w) // 2, (H - h) // 2
    return img.crop((x, y, x + w, y + h)).resize((W, H), Image.BICUBIC)


_VIN = None


def grado(a, f):
    global _VIN
    a = a.astype(np.float32) / 255.0
    lum = a.mean(axis=2, keepdims=True)
    a = lum + (a - lum) * 0.9
    a = (a - 0.5) * 1.06 + 0.5
    a[..., 2] *= 1.04
    if _VIN is None:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
        _VIN = (1 - 0.4 * np.clip(r - 0.45, 0, 1) ** 1.5)[..., None].astype(np.float32)
    a *= _VIN
    a += np.random.default_rng(f).normal(0, 0.016, (H, W, 1)).astype(np.float32)
    return np.clip(a, 0, 1)


class Lluvia:
    """Gotas en diagonal que caen rápido (capa aditiva suave)."""

    def __init__(self, n=420, semilla=7):
        r = np.random.default_rng(semilla)
        self.x = r.uniform(-200, W + 200, n)
        self.y = r.uniform(0, H, n)
        self.v = r.uniform(70, 120, n)
        self.l = r.uniform(40, 110, n)
        self.a = r.uniform(30, 90, n)

    def capa(self, f):
        im = Image.new("L", (W, H), 0)
        d = ImageDraw.Draw(im)
        dx = -0.22
        for x, y, v, l, a in zip(self.x, self.y, self.v, self.l, self.a):
            yy = (y + v * f) % (H + 200) - 100
            xx = x + dx * (v * f) % (W + 400) - 200 if False else (x + dx * v * f) % (W + 400) - 200
            d.line([(xx, yy), (xx + dx * l, yy + l)], fill=int(a), width=2)
        return np.asarray(im.filter(ImageFilter.GaussianBlur(0.8)), np.float32)[..., None] / 255.0


def destellos(cuadros):
    """Frames donde el clip se ilumina de golpe (relámpagos) -> truenos."""
    lum = np.array([c[::16, ::16].mean() for c in cuadros])
    base = np.convolve(lum, np.ones(15) / 15, mode="same")
    picos = []
    for i in range(1, len(lum) - 1):
        if lum[i] - base[i] > 9 and lum[i] >= lum[i - 1] and lum[i] >= lum[i + 1]:
            if not picos or i - picos[-1] > 20:
                picos.append(i)
    return picos


# ---------------------------------------------------------------------------
# subtítulos
# ---------------------------------------------------------------------------
def _ancho(d, s, f):
    b = d.textbbox((0, 0), s, font=f)
    return b[2] - b[0]


def subtitulo(capa, t):
    actual = None
    for idx, claves, caja in FRASES:
        if PAL[idx[0]]["start"] - 0.05 <= t < PAL[idx[-1]]["end"] + 0.35:
            actual = (idx, claves, caja)
    if actual is None:
        return
    idx, claves, caja = actual
    pal = [PAL[i] for i in idx]
    tam = 52
    while True:
        fb, fm = ImageFont.truetype(F_BOLD, tam), ImageFont.truetype(F_MED, tam)
        d0 = ImageDraw.Draw(capa)
        anchos = [_ancho(d0, p["text"], fb if p["text"] in claves else fm) for p in pal]
        esp = int(tam * 0.3)
        total = sum(anchos) + esp * (len(pal) - 1)
        if total < W * 0.88 or tam <= 36:
            break
        tam -= 2
    x = (W - total) / 2
    y = int(H * 0.2)
    sombra = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    ds = ImageDraw.Draw(sombra)
    txt = Image.new("RGBA", capa.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt)
    for p, w in zip(pal, anchos):
        ini = p["start"]
        if t < ini - 0.03:
            break
        clave = p["text"] in claves
        f = fb if clave else fm
        a = min(1.0, (t - ini + 0.03) / 0.1)
        col = (255, 255, 255, int(255 * a)) if clave else (225, 228, 235, int(230 * a))
        if p["text"] == caja and t >= ini:
            pad = 10
            r = [x - pad, y - 2, x + w + pad, y + tam * 1.32]
            d.rectangle(r, fill=MARINO, outline=BORDE, width=2)
            for cx, cy in ((r[0], r[1]), (r[2], r[1]), (r[0], r[3]), (r[2], r[3])):
                d.rectangle([cx - 4, cy - 4, cx + 4, cy + 4], fill=(255, 255, 255, 255), outline=BORDE, width=1)
        ds.text((x + 2, y + 4), p["text"], font=f, fill=(0, 0, 0, int(190 * a)))
        d.text((x, y), p["text"], font=f, fill=col)
        x += w + esp
    capa.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(6)))
    capa.alpha_composite(txt)


# ---------------------------------------------------------------------------
# sonido
# ---------------------------------------------------------------------------
def trueno(sr, d=3.0, semilla=0):
    r = np.random.default_rng(semilla)
    n = int(d * sr)
    t = np.arange(n) / sr
    x = r.normal(0, 1, n).astype(np.float32)
    x = S._lp(x, 180, sr) * 3.0 + S._lp(x, 900, sr) * np.exp(-t * 9) * 1.5
    env = (1 - np.exp(-t * 40)) * np.exp(-t * 1.3) * (1 + 0.6 * np.sin(2 * np.pi * 3.3 * t) ** 2)
    x = x * env
    return (x / max(1e-6, np.abs(x).max())).astype(np.float32)


def audio(picos):
    dur = TOTAL_S
    tmp = AQUI / "trabajo" / "voz.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(VOZ), "-af", f"atempo={TEMPO}", "-ac", "1",
                    "-ar", str(SR), str(tmp)], check=True)
    with wave.open(str(tmp)) as w:
        voz = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    n = int(dur * SR)
    mez = np.zeros(n, np.float32)
    a = int(DESFASE * SR)
    mez[a:a + len(voz)] += voz[: n - a]
    r = np.random.default_rng(3)
    ruido = r.normal(0, 1, n).astype(np.float32)
    lluvia = S._bp(ruido, 900, 7000, SR) * 0.11 + S._lp(ruido, 500, SR) * 0.08
    mez += lluvia
    mez += S.viento(dur, SR)[:n] * 0.14
    mez += S.dron(dur, SR, 41)[:n] * 0.08
    for i, f in enumerate(picos):
        tr = trueno(SR, semilla=i) * 0.42
        j = int((f / FPS + 0.12) * SR)
        mez[j:j + len(tr)] += tr[: len(mez[j:j + len(tr)])]
    mez = S.fundido(mez, SR, 0.15, 0.5)
    mez = mez / max(1e-6, np.abs(mez).max()) * 0.92
    ruta = AQUI / "trabajo" / "mezcla.wav"
    with wave.open(str(ruta), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mez * 32767).astype(np.int16).tobytes())
    return ruta


def main():
    cuadros = leer_render() if MODO_3D else leer_clip()
    print("cuadros del clip:", len(cuadros))
    picos = destellos(cuadros)
    print("relámpagos en frames:", picos)
    wav = audio(picos)
    llu = Lluvia()
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-preset", "medium",
                          "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                          "-movflags", "+faststart", str(SALIDA)], stdin=subprocess.PIPE)
    for f in range(TOTAL):
        t = f / FPS
        src = Image.fromarray(cuadros[min(f, len(cuadros) - 1)])
        if not MODO_3D:
            src = zoom(src, 1.0 + 0.04 * f / TOTAL)
        a = grado(np.asarray(src), f)
        a = np.clip(a + llu.capa(f) * 0.35, 0, 1)
        img = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        if MODO_3D:
            rayo(capa, f)
        subtitulo(capa, t)
        img.alpha_composite(capa)
        if f < 6:
            img = Image.blend(Image.new("RGBA", (W, H), (0, 0, 0, 255)), img, f / 6)
        if f > TOTAL - 12:
            img = Image.blend(img, Image.new("RGBA", (W, H), (0, 0, 0, 255)), (f - (TOTAL - 12)) / 12)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 60 == 0:
            print("frame", f, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", SALIDA)


if __name__ == "__main__":
    main()
