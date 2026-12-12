"""
Pipeline: guion (JSON) -> voz (edge-tts) -> escenas 2.5D (Pillow) -> subtítulos -> MP4 vertical.

Uso:
    ./setup.sh                                   # una sola vez
    python generate_video.py guiones/turno_333_demo.json
    python generate_video.py guiones/turno_333.json --salida out/historia.mp4
    python generate_video.py guiones/turno_333.json --prueba 3.2 8 15   # solo fotogramas PNG de prueba

Resultado: out/video_final.mp4 (1080x1920, 30 fps, H.264 + AAC).
"""
import argparse
import json
import os
import subprocess
import time

from PIL import Image, ImageChops

from pipeline import escenas as E
from pipeline import subtitulos, voz

FPS = 30


def escena_en(escs, t):
    for e in escs:
        if e["inicio"] <= t < e["fin"]:
            return e
    return escs[-1]


def fotograma(escs, fichas, t):
    esc = escena_en(escs, t)
    lienzo, (z, cx, cy) = E.dibujar(esc, t)
    img = E.viñeta(E.camara(lienzo, z, cx, cy))
    img = img.point(lambda v: min(255, int(v * 1.08 + 12)))  # levanta un poco las sombras
    lt = t - esc["inicio"]
    if esc.get("tinte"):  # p. ej. rojo en los momentos de tensión
        capa = Image.new("RGB", img.size, tuple(esc["tinte"]))
        img = Image.blend(img, ImageChops.multiply(img, capa), .5)
    if esc.get("parpadeo") and (int(t * 13) % 7 in (0, 3)):  # luz fluorescente que falla
        img = img.point(lambda v: int(v * .6))
    if lt < .12 and esc is not escs[0]:  # corte suave entre escenas
        img = img.point(lambda v: int(v * lt / .12))
    subtitulos.dibujar(img, fichas, t)
    return img


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("guion")
    ap.add_argument("--salida", default="out/video_final.mp4")
    ap.add_argument("--prueba", nargs="*", type=float, help="segundos a exportar como PNG")
    a = ap.parse_args()

    guion = json.load(open(a.guion, encoding="utf-8"))
    carpeta = os.path.join(os.path.dirname(a.salida) or ".", "tmp")
    print(f"== {guion.get('titulo', a.guion)} ==")

    print("1/3 Generando voz…")
    wav, escs = voz.generar(guion, carpeta)
    dur = escs[-1]["fin"]
    fichas = subtitulos.fichas(escs, guion.get("reemplazos", []))
    json.dump(escs, open(os.path.join(carpeta, "tiempos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"    {dur:.1f} s de narración, {len(fichas)} subtítulos")

    if a.prueba is not None:
        for s in a.prueba:
            fotograma(escs, fichas, s).save(os.path.join(carpeta, f"prueba_{s}.png"))
        print(f"PNG de prueba en {carpeta}/")
        return

    print("2/3 Renderizando escenas y 3/3 ensamblando con FFmpeg…")
    n = int(dur * FPS)
    ff = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y",
                           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{E.W}x{E.H}", "-r", str(FPS), "-i", "-",
                           "-i", wav, "-map", "0:v", "-map", "1:a",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                           "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.salida],
                          stdin=subprocess.PIPE)
    t0 = time.time()
    for i in range(n):
        ff.stdin.write(fotograma(escs, fichas, i / FPS).tobytes())
        if i % FPS == 0:
            print(f"    {i // FPS:>3d}/{int(dur)} s  ({time.time() - t0:.0f} s transcurridos)", flush=True)
    ff.stdin.close(); ff.wait()
    print(f"Listo: {a.salida}")


if __name__ == "__main__":
    main()
