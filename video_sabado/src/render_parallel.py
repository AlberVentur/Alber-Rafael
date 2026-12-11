"""
Exportación en paralelo: reparte los fotogramas entre varios procesos, cada uno
codifica su tramo con ffmpeg, y al final se concatenan los tramos y se añade el
audio. Mismo resultado que render.export, varias veces más rápido.
"""
import multiprocessing as mp
import subprocess
import tempfile
from pathlib import Path

import numpy as np

import config


def _ffmpeg():
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # noqa: BLE001
        return "ffmpeg"


def _worker(args):
    timeline, f0, f1, fps, out, crf = args
    from src.render import Compositor
    comp = Compositor(timeline)
    cmd = [_ffmpeg(), "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{config.WIDTH}x{config.HEIGHT}", "-r", str(fps), "-i", "-",
           "-c:v", "libx264", "-preset", "veryfast", "-tune", "grain", "-crf", str(crf),
           "-pix_fmt", "yuv420p", str(out)]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(f0, f1):
        proc.stdin.write(np.asarray(comp.frame_image(f / fps), dtype=np.uint8).tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError(f"ffmpeg falló en el tramo {f0}-{f1}")
    return f1 - f0


def export_parallel(timeline, duration, audio_wav, out_path, fps=None, workers=4, crf=24):
    fps = fps or config.FPS
    n = int(round(duration * fps))
    tmp = Path(tempfile.mkdtemp(prefix="seg_", dir=config.BUILD))
    chunks = workers * 3                                   # tramos pequeños = mejor reparto
    bounds = [round(n * i / chunks) for i in range(chunks + 1)]
    jobs = [(timeline, bounds[i], bounds[i + 1], fps, tmp / f"seg_{i:03d}.mp4", crf)
            for i in range(chunks)]
    done = 0
    with mp.get_context("fork").Pool(workers) as pool:
        for k in pool.imap_unordered(_worker, jobs):
            done += k
            print(f"  [render] {done}/{n} fotogramas ({100 * done / n:.0f}%)", flush=True)
    lst = tmp / "list.txt"
    lst.write_text("".join(f"file '{j[4].name}'\n" for j in jobs))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([_ffmpeg(), "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
                    "-i", str(audio_wav), "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-t", f"{duration:.3f}", "-shortest", str(out_path)], check=True)
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()
