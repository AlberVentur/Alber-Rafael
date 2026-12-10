"""
Renderiza UN plano con Blender (Eevee).

  blender -b --factory-startup -P render_shot.py -- shots.json <índice> <carpeta> [--still U]

Lo lanza src/render3d.py (con xvfb-run, para que Eevee tenga OpenGL).
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import lib  # noqa: E402
import shots  # noqa: E402

argv = sys.argv[sys.argv.index("--") + 1:]
cfg = json.load(open(argv[0]))
idx = int(argv[1])
out_dir = argv[2]
still = float(argv[argv.index("--still") + 1]) if "--still" in argv else None

shot = cfg["shots"][idx]
fps = cfg["fps"]
ctx = dict(beat=shot, fps=fps, n=shot["frames"], tex=cfg["textures"],
           voice_local=shot.get("voice_local"))

scn = lib.reset_scene()
lib.render_settings(cfg["width"], cfg["height"], fps, cfg.get("samples", 16), cfg.get("ssr", True),
                    cfg.get("shadow", "1024"), cfg.get("soft", True))
shots.SHOTS[shot["scene"]](ctx)
scn.frame_start, scn.frame_end = 1, shot["frames"]
os.makedirs(out_dir, exist_ok=True)

if still is not None:
    scn.frame_set(max(1, int(still * shot["frames"])))
    scn.render.filepath = os.path.join(out_dir, f"{idx:02d}_{shot['scene']}.png")
    bpy.ops.render.render(write_still=True)
else:
    scn.render.filepath = os.path.join(out_dir, "f_####")
    bpy.ops.render.render(animation=True)
