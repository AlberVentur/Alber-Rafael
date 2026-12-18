# -*- coding: utf-8 -*-
"""
componer_pedro.py — arma el corto vertical de 50 s "Pedro camina sobre el agua":
fundidos entre planos, zoom lento, color, grano, lluvia en las escenas de tormenta,
subtítulos palabra por palabra (Poppins, recuadro azul marino) y sonido:
la narración bien al frente y el fondo (lluvia, viento, olas, truenos) muy bajito.

    python3 componer_pedro.py      -> ../pedro_camina_sobre_el_agua_50s.mp4
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
sys.path.insert(0, str(AQUI.parent / "tormenta"))
import sonido as S  # noqa: E402
import componer_tormenta as CT  # noqa: E402
from linea import CORTES, DESFASE, FPS, FUNDIDO, TOTAL_S, planos  # noqa: E402

W, H, SR = CT.W, CT.H, CT.SR
TOTAL = int(round(TOTAL_S * FPS))
RENDER = AQUI / "trabajo" / "render"
VOZ = AQUI / "narracion.mp3"
SALIDA = AQUI.parent / "pedro_camina_sobre_el_agua_50s.mp4"

# tramos de calma (día / atardecer): sin lluvia
CALMA = (CORTES[1][1], CORTES[4][1])

CT.PAL = [dict(text=t, start=DESFASE + a, end=DESFASE + b)
          for t, a, b in json.loads((AQUI / "palabras.json").read_text(encoding="utf-8"))]
CT.FRASES = [
    (range(0, 7), {"Pedro", "único"}, "Pedro"),
    (range(7, 10), {"Jesús,"}, "Jesús,"),
    (range(10, 15), {"caminó", "agua?"}, "agua?"),
    (range(15, 19), {"alimentar"}, None),
    (range(19, 22), {"cinco", "mil"}, "mil"),
    (range(22, 27), {"Jesús", "discípulos"}, "Jesús"),
    (range(27, 33), {"mar", "Galilea…"}, "Galilea…"),
    (range(33, 38), {"monte"}, None),
    (range(38, 40), {"orar."}, "orar."),
    (range(40, 42), {"noche,"}, None),
    (range(42, 47), {"viento", "fuerte"}, "viento"),
    (range(47, 53), {"olas", "barca."}, "olas"),
    (range(53, 55), {"madrugada,"}, None),
    (range(55, 60), {"alguien"}, None),
    (range(60, 64), {"caminando", "mar…"}, "mar…"),
    (range(64, 68), {"gritaron", "miedo."}, "miedo."),
    (range(68, 72), {"Jesús"}, None),
    (range(72, 76), {"ánimo,", "yo."}, "ánimo,"),
    (range(76, 79), {"miedo»."}, None),
    (range(79, 81), {"Pedro"}, "Pedro"),
    (range(81, 85), {"«Señor,"}, None),
    (range(85, 89), {"mándame", "ti»."}, None),
    (range(89, 93), {"Jesús"}, None),
    (range(93, 94), {"«Ven»."}, "«Ven»."),
    (range(94, 99), {"Pedro", "barca…"}, None),
    (range(99, 104), {"caminó", "agua."}, "agua."),
    (range(104, 109), {"viento,"}, "viento,"),
    (range(109, 111), {"miedo,"}, None),
    (range(111, 115), {"hundirse."}, "hundirse."),
    (range(115, 117), {"«¡Señor,", "sálvame!»."}, "sálvame!»."),
    (range(117, 119), {"instante,"}, None),
    (range(119, 123), {"Jesús", "mano"}, "mano"),
    (range(123, 126), {"sostuvo:"}, None),
    (range(126, 130), {"«Hombre", "fe…"}, "fe…"),
    (range(130, 133), {"dudaste?»."}, None),
]

PLANOS = planos()


def cuadro(nombre, fl, n):
    d = RENDER / nombre
    ruta = d / ("f_%04d.png" % min(fl, n - 1))
    if not ruta.exists():
        hechos = sorted(d.glob("f_*.png"))
        ruta = hechos[-1]
    return Image.open(ruta).convert("RGB").resize((W, H), Image.LANCZOS)


def fotograma(f):
    base = None
    for nombre, f0, n in PLANOS:
        if f0 <= f < f0 + n:
            fl = f - f0
            im = CT.zoom(cuadro(nombre, fl, n), 1.0 + 0.05 * fl / n)
            base = im if base is None else Image.blend(base, im, min(1.0, (fl + 1) / FUNDIDO))
    return base


def audio(picos):
    dur = TOTAL_S
    tmp = AQUI / "trabajo" / "voz.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(VOZ), "-ac", "1", "-ar", str(SR), str(tmp)],
                   check=True)
    with wave.open(str(tmp)) as w:
        voz = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    voz = voz / max(1e-6, np.abs(voz).max())
    n = int(dur * SR)
    t = np.arange(n) / SR
    # fondo (todo muy bajo para que mande la voz)
    r = np.random.default_rng(3)
    ruido = r.normal(0, 1, n).astype(np.float32)
    tormenta = ((t < CALMA[0]) | (t >= CALMA[1])).astype(np.float32)
    tormenta = np.convolve(tormenta, np.ones(SR // 2) / (SR // 2), mode="same").astype(np.float32)
    lluvia = S._bp(ruido, 900, 7000, SR) * 0.035 * tormenta
    olas = S._lp(ruido, 300, SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.12 * t)) * 0.05
    viento = S.viento(dur, SR)[:n] * (0.03 + 0.03 * tormenta)
    dron = S.dron(dur, SR, 41)[:n] * 0.025
    fondo = lluvia + olas + viento + dron
    for i, f in enumerate(picos):
        tr = CT.trueno(SR, semilla=i) * 0.12
        j = int((f / FPS + 0.12) * SR)
        fondo[j:j + len(tr)] += tr[: len(fondo[j:j + len(tr)])]
    for _n, t0 in CORTES[1:]:
        wsh = S.whoosh(SR) * 0.04
        j = int(t0 * SR) - len(wsh) // 2
        fondo[max(0, j):j + len(wsh)] += wsh[: len(fondo[max(0, j):j + len(wsh)])]
    mez = fondo.copy()
    a = int(DESFASE * SR)
    mez[a:a + len(voz)] += voz[: n - a] * 0.9
    mez = S.fundido(mez, SR, 0.2, 0.8)
    mez = mez / max(1e-6, np.abs(mez).max()) * 0.95
    ruta = AQUI / "trabajo" / "mezcla.wav"
    with wave.open(str(ruta), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mez * 32767).astype(np.int16).tobytes())
    return ruta


def main():
    # destellos de los relámpagos (para los truenos): luminancia de cada fotograma, en baja resolución
    lum = []
    for f in range(TOTAL):
        for nombre, f0, n in PLANOS:
            if f0 <= f < f0 + n:
                d = RENDER / nombre / ("f_%04d.png" % min(f - f0, n - 1))
        im = Image.open(d).convert("L").resize((45, 80)) if d.exists() else None
        lum.append(np.asarray(im).mean() if im is not None else 0)
    lum = np.array(lum)
    base = np.convolve(lum, np.ones(15) / 15, mode="same")
    picos = []
    for i in range(1, len(lum) - 1):
        if lum[i] - base[i] > 9 and lum[i] >= lum[i - 1] and lum[i] >= lum[i + 1] and \
                not (CALMA[0] * FPS <= i < CALMA[1] * FPS):
            if not picos or i - picos[-1] > 20:
                picos.append(i)
    print("truenos en:", picos)
    wav = audio(picos)
    llu = CT.Lluvia(n=360)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-preset", "medium",
                          "-crf", "21", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                          "-movflags", "+faststart", str(SALIDA)], stdin=subprocess.PIPE)
    for f in range(TOTAL):
        t = f / FPS
        a = CT.grado(np.asarray(fotograma(f)), f)
        if not (CALMA[0] <= t < CALMA[1]):
            a = np.clip(a + llu.capa(f) * 0.3, 0, 1)
        img = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        CT.subtitulo(capa, t)
        img.alpha_composite(capa)
        if f < 6:
            img = Image.blend(Image.new("RGBA", (W, H), (0, 0, 0, 255)), img, f / 6)
        if f > TOTAL - 20:
            img = Image.blend(img, Image.new("RGBA", (W, H), (0, 0, 0, 255)), (f - (TOTAL - 20)) / 20)
        p.stdin.write(img.convert("RGB").tobytes())
        if f % 150 == 0:
            print("frame", f, flush=True)
    p.stdin.close()
    p.wait()
    print("listo:", SALIDA)


if __name__ == "__main__":
    main()
