"""
Vídeo corto de terror en un autobús nocturno: guion -> voces (edge-tts) -> escenas 2.5D -> subtítulos -> MP4.

Dos motores de imagen:
  3d (por defecto): escena 3D low-poly con contornos (three.js en Chromium sin ventana), como el vídeo de referencia.
  2d: ilustración 2.5D con Pillow (no necesita Node); admite clips propios como fondo ("clip" en el guion).

Uso (tras ./setup.sh y source .venv/bin/activate):
    python generar_video.py                              # guion completo -> salida/video_autobus_terror.mp4
    python generar_video.py --formato vertical           # 1080x1920 en lugar de 1920x1080
    python generar_video.py --motor 2d                   # estilo ilustrado 2.5D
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


FORMATOS = {"horizontal": (1920, 1080), "vertical": (1080, 1920)}


def plan_3d(bloques, subs, formato, guion):
    """Lo que necesita la escena 3D: tiempos, cámara por bloque, quién habla y subtítulos."""
    W, H = FORMATOS[formato]
    habla = {}
    for b in bloques:
        for q in b["personajes"][:1]:
            habla.setdefault(q, []).extend([p["inicio"], p["fin"]] for p in b["palabras"])
    tel = next((b for b in bloques if b.get("camara") == "telefono" and b["palabras"]), None)
    fuera = ("texto", "palabras", "personaje", "personajes", "color", "cursiva", "sfx", "pausa", "duracion", "escena")
    return {"W": W, "H": H, "fps": FPS, "duracion": bloques[-1]["fin"],
            "lugar": guion.get("lugar", "autobus"), "chat": guion.get("chat"),
            "cartel": guion.get("cartel"), "bucle": guion.get("bucle", False),
            "bloques": [{**{k: v for k, v in b.items() if k not in fuera},
                         **({"nota_t": [b["palabras"][0]["inicio"], b["palabras"][-1]["fin"]]} if b.get("camara") == "telefono" and b["palabras"] else {})}
                        for b in bloques],
            "habla": habla, "subs": subs,
            "notif": [b["inicio"] for b in bloques if b.get("sfx") == "notificacion"],
            "nota": {"t0": tel["palabras"][0]["inicio"], "t1": tel["palabras"][-1]["fin"]} if tel else None}


def render_3d(bloques, subs, wav, salida, formato, guion, prueba=None, procesos=1):
    carpeta = os.path.dirname(salida) or "."
    ruta = os.path.join(carpeta, "plan3d.json")
    json.dump(plan_3d(bloques, subs, formato, guion), open(ruta, "w", encoding="utf-8"), ensure_ascii=False)
    aqui = os.path.dirname(os.path.abspath(__file__))
    base = ["node", os.path.join(aqui, "motor", "render3d.js"), os.path.abspath(ruta)]
    error = "Falló el render 3D (¿ejecutaste ./setup.sh para instalar three.js y Playwright?)"
    if prueba is not None:
        if subprocess.run(base + [os.path.abspath(carpeta), "-", "--prueba", *map(str, prueba)], cwd=aqui).returncode:
            sys.exit(error)
        return
    if procesos <= 1:
        if subprocess.run(base + [os.path.abspath(salida), os.path.abspath(wav)], cwd=aqui).returncode:
            sys.exit(error)
        return
    # vídeos largos: se reparte en partes que se renderizan a la vez y luego se unen con el audio
    n = round(bloques[-1]["fin"] * FPS)
    cortes = [round(n * k / procesos) for k in range(procesos + 1)]
    partes = [os.path.abspath(os.path.join(carpeta, f"_parte{k}.mp4")) for k in range(procesos)]
    hijos = [subprocess.Popen(base + [partes[k], "-", "--rango", str(cortes[k]), str(cortes[k + 1])], cwd=aqui) for k in range(procesos)]
    if any(h.wait() for h in hijos):
        sys.exit(error)
    lista = os.path.join(carpeta, "_partes.txt")
    open(lista, "w").write("".join(f"file '{p}'\n" for p in partes))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-i", wav,
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
                    "-movflags", "+faststart", salida], check=True)
    for p in partes + [lista]:
        os.remove(p)


def verificar(guion, carpeta):
    print("== Verificación por partes ==")
    for herr in ("ffmpeg", "ffprobe", "node"):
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
    ap.add_argument("--motor", choices=("3d", "2d"), default="3d")
    ap.add_argument("--procesos", type=int, default=1, help="partes que se renderizan a la vez (vídeos largos)")
    ap.add_argument("--formato", choices=tuple(FORMATOS), default="horizontal")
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
    if a.motor == "3d":
        print("2/3 Escena 3D + 3/3 montaje con FFmpeg…" if a.prueba is None else "Fotogramas de prueba 3D…")
        render_3d(bloques, subs, wav, a.salida, a.formato, guion, a.prueba, a.procesos)
        return print(f"Listo: {a.salida if a.prueba is None else carpeta + '/prueba3d_*.png'}")
    if a.prueba is not None:
        for s in a.prueba:
            fotograma(bloques, subs, s).save(f"{carpeta}/prueba_{s}.png")
        return print(f"PNG en {carpeta}/")
    print("2/3 Escenas + 3/3 montaje con FFmpeg…")
    render(bloques, subs, wav, a.salida, dur)
    print(f"Listo: {a.salida}")


if __name__ == "__main__":
    main()
