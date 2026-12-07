"""
Vídeo corto de terror en un autobús nocturno: guion -> voces (edge-tts) -> escenas 2.5D -> subtítulos -> MP4.

Uso (tras ./setup.sh y source .venv/bin/activate):
    python generar_video.py                              # guion completo -> salida/video_autobus_terror.mp4
    python generar_video.py guiones/autobus_demo.json    # demo de ~10 s
    python generar_video.py --verificar                  # prueba cada parte y genera una hoja de escenas
    python generar_video.py --prueba 3 9.5               # solo PNG de esos segundos (salida/prueba_*.png)
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import time

from PIL import Image

from motor import escenas as E
from motor import subtitulos, voz

FPS = 30


def bloque_en(bloques, t):
    for b in bloques:
        if b["inicio"] <= t < b["fin"]:
            return b
    return bloques[-1]


def fotograma(bloques, subs, t):
    b = bloque_en(bloques, t)
    img = E.dibujar(b, t)
    if b.get("parpadeo") and int(t * 12) % 5 in (0, 2):  # fluorescente que falla
        img = img.point(lambda v: int(v * .45))
    lt = t - b["inicio"]
    if lt < .1 and b is not bloques[0]:  # corte limpio con un fundido muy corto
        img = img.point(lambda v: int(v * lt / .1))
    subtitulos.dibujar(img, subs, t)
    return img


def render(bloques, subs, wav, salida, duracion):
    n = int(duracion * FPS)
    ff = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y",
                           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{E.W}x{E.H}", "-r", str(FPS), "-i", "-",
                           "-i", wav, "-map", "0:v", "-map", "1:a",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                           "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", salida],
                          stdin=subprocess.PIPE)
    t0 = time.time()
    for i in range(n):
        ff.stdin.write(fotograma(bloques, subs, i / FPS).tobytes())
        if i % (FPS * 2) == 0:
            print(f"    {i / FPS:5.1f}/{duracion:.1f} s  ({time.time() - t0:.0f} s)", flush=True)
    ff.stdin.close()
    if ff.wait() != 0:
        sys.exit("FFmpeg falló al crear el vídeo")


def verificar(guion, carpeta):
    print("== Verificación por partes ==")
    for herr in ("ffmpeg", "ffprobe"):
        print(f"  {'✔' if shutil.which(herr) else '✘'} {herr}")
    wav, bloques = voz.generar(guion, carpeta)
    dur = bloques[-1]["fin"]
    print(f"  ✔ voces.wav ({dur:.1f} s) y tiempos.json con {sum(len(b['palabras']) for b in bloques)} palabras")
    subs = subtitulos.trozos(bloques)
    print(f"  ✔ {len(subs)} subtítulos, p. ej.: «{subs[0][2]}» a los {subs[0][0]:.2f} s")
    hoja = Image.new("RGB", (270 * len(bloques[:12]), 480))
    for i, b in enumerate(bloques[:12]):
        t = (b["inicio"] + b["fin"]) / 2
        hoja.paste(fotograma(bloques, subs, t).resize((270, 480)), (i * 270, 0))
    hoja.save(f"{carpeta}/hoja_escenas.png")
    print(f"  ✔ hoja de escenas: {carpeta}/hoja_escenas.png (un fotograma por bloque)")
    print("Si todo tiene ✔, ejecuta: python generar_video.py")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("guion", nargs="?", default="guiones/autobus.json")
    ap.add_argument("--salida", default="salida/video_autobus_terror.mp4")
    ap.add_argument("--verificar", action="store_true")
    ap.add_argument("--prueba", nargs="*", type=float)
    a = ap.parse_args()

    guion = json.load(open(a.guion, encoding="utf-8"))
    carpeta = os.path.dirname(a.salida) or "."
    os.makedirs(carpeta, exist_ok=True)
    print(f"== {guion.get('titulo', a.guion)} ==")
    if a.verificar:
        return verificar(guion, carpeta)

    print("1/3 Voces…")
    wav, bloques = voz.generar(guion, carpeta)
    subs = subtitulos.trozos(bloques)
    dur = bloques[-1]["fin"]
    print(f"    {dur:.1f} s, {len(subs)} subtítulos")
    if a.prueba is not None:
        for s in a.prueba:
            fotograma(bloques, subs, s).save(f"{carpeta}/prueba_{s}.png")
        return print(f"PNG en {carpeta}/")
    print("2/3 Escenas + 3/3 montaje con FFmpeg…")
    render(bloques, subs, wav, a.salida, dur)
    print(f"Listo: {a.salida}")


if __name__ == "__main__":
    main()
