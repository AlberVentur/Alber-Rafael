"""
Motor 3D: prepara texturas y la lista de planos (JSON), lanza Blender
(Eevee, vía xvfb-run) plano a plano y monta los fotogramas con moviepy.
"""
import json
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw

import config
from src.painter import font

BLENDER_DIR = config.ROOT / "blender3d"
FRAMES = config.BUILD / "frames3d"


def make_textures(out):
    """Pantallas del móvil (bloqueo 9:12, con y sin notificación de alarma)."""
    out.mkdir(parents=True, exist_ok=True)
    W, H = 340, 730
    paths = {}
    for name, notif in (("phone_a", False), ("phone_b", True)):
        img = Image.new("RGB", (W, H))
        d = ImageDraw.Draw(img)
        for y in range(H):  # degradado apagado rosa -> lavanda
            a = y / H
            d.line([(0, y), (W, y)], fill=(int(196 - 40 * a), int(156 - 10 * a), int(184 + 20 * a)))
        d.rounded_rectangle((120, 18, 220, 44), 12, fill=(18, 18, 20))
        d.text((W / 2, 120), "sábado", font=font(30), fill="white", anchor="mm")
        d.text((W / 2, 200), "9:12", font=font(96), fill="white", anchor="mm")
        if notif:
            d.rounded_rectangle((20, 290, W - 20, 380), 22, fill=(238, 236, 232))
            d.ellipse((38, 312, 84, 358), fill=(196, 160, 82))
            d.text((100, 320), "Alarma", font=font(26), fill=(40, 40, 40), anchor="lm")
            d.text((100, 352), "¡Es sábado!", font=font(22), fill=(90, 90, 90), anchor="lm")
        p = out / f"{name}.png"
        img.save(p)
        paths[name] = str(p)
    return paths


def write_plan(timeline, fps, path):
    shots, prev = [], 0
    for b in timeline:
        end = round(b.end * fps)
        shots.append(dict(scene=b.scene, frames=end - prev, start=b.start, duration=b.duration,
                          voice_local=(b.voice_start - b.start) if b.voice_start is not None else None))
        prev = end
    plan = dict(fps=fps, width=config.WIDTH, height=config.HEIGHT, samples=config.SAMPLES_3D,
                textures=make_textures(config.BUILD / "textures"), shots=shots)
    path.write_text(json.dumps(plan, indent=1))
    return plan


def _blender_cmd(plan_path, idx, out, still=None):
    cmd = ["blender", "-b", "--factory-startup", "-noaudio", "-P",
           str(BLENDER_DIR / "render_shot.py"), "--", str(plan_path), str(idx), str(out)]
    if still is not None:
        cmd += ["--still", str(still)]
    if shutil.which("xvfb-run"):
        cmd = ["xvfb-run", "-a", "-s", "-screen 0 1280x720x24"] + cmd
    return cmd


def render_shots(plan_path, plan, only=None, still=None, out_root=FRAMES):
    for i, s in enumerate(plan["shots"]):
        if only is not None and i not in only:
            continue
        out = out_root if still is not None else out_root / f"{i:02d}_{s['scene']}"
        if still is None and out.exists() and len(list(out.glob("f_*.png"))) == s["frames"]:
            print(f"  [3d] {i:02d} {s['scene']}: ya renderizado")
            continue
        print(f"  [3d] {i:02d} {s['scene']}: {s['frames']} frames")
        r = subprocess.run(_blender_cmd(plan_path, i, out, still), capture_output=True, text=True)
        if r.returncode != 0 or "Traceback" in r.stdout + r.stderr:
            print(r.stdout[-3000:], r.stderr[-2000:])
            raise RuntimeError(f"Blender falló en el plano {i}")


def frame_list(plan):
    files = []
    for i, s in enumerate(plan["shots"]):
        d = FRAMES / f"{i:02d}_{s['scene']}"
        files += sorted(str(p) for p in d.glob("f_*.png"))
    return files


def export(plan, audio_wav, out_path, max_seconds=None):
    from moviepy import AudioFileClip, ImageSequenceClip

    files = frame_list(plan)
    if max_seconds:
        files = files[: int(max_seconds * plan["fps"])]
    clip = ImageSequenceClip(files, fps=plan["fps"])
    audio = AudioFileClip(str(audio_wav)).subclipped(0, clip.duration)
    clip = clip.with_audio(audio)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    clip.write_videofile(str(out_path), fps=plan["fps"], codec="libx264", audio_codec="aac",
                         audio_bitrate="192k", preset="medium", threads=4,
                         ffmpeg_params=["-pix_fmt", "yuv420p", "-crf", "17"], logger=None)
