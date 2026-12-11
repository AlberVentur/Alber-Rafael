"""
Pipeline completo del video «Sábado».

  python main.py                     # video completo -> output/sabado.mp4
  python main.py --max-seconds 10    # vista previa corta
  python main.py --tts espeak        # forzar voz offline
  python main.py --stills            # sólo un fotograma PNG por escena
  python main.py --force-tts         # regenerar la locución
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import config  # noqa: E402
from src import music, render, timeline, tts  # noqa: E402
from src.audio_io import save_wav  # noqa: E402
from src.mixer import mix  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tts", choices=["file", "auto", "piper", "edge", "espeak"], default=config.TTS_BACKEND)
    ap.add_argument("--voice", help="voz de edge-tts (p. ej. es-ES-AlvaroNeural)")
    ap.add_argument("--speaker", help="hablante de Piper: M o F")
    ap.add_argument("--force-tts", action="store_true")
    ap.add_argument("--max-seconds", type=float, help="recorta el video (vista previa)")
    ap.add_argument("--stills", action="store_true")
    ap.add_argument("--no-subs", action="store_true")
    ap.add_argument("--fps", type=int, default=config.FPS)
    ap.add_argument("--out", type=Path, default=config.FINAL_VIDEO)
    ap.add_argument("--engine", choices=["3d", "2d"], default=config.ENGINE)
    ap.add_argument("--shots", help="sólo estos planos (3D), p. ej. 0,3,4")
    ap.add_argument("--workers", type=int, default=4, help="procesos de render en paralelo (1 = moviepy)")
    a = ap.parse_args()

    if a.voice:
        config.EDGE_VOICE = a.voice
    if a.speaker:
        config.PIPER_SPEAKER = a.speaker
    if a.no_subs:
        config.SHOW_SUBTITLES = False
    for d in (config.BUILD, config.OUTPUT, config.VOICE_DIR, config.AUDIO_DIR):
        d.mkdir(parents=True, exist_ok=True)

    print("1) Locución")
    voice = tts.synthesize_lines([b.get("text") for b in config.BEATS], a.tts,
                                 force=a.force_tts)

    print("2) Línea de tiempo")
    tl = timeline.build_timeline(config.BEATS, voice)
    timeline.describe(tl)
    comp = render.Compositor(tl)
    duration = tl[-1].end if not a.max_seconds else min(a.max_seconds, tl[-1].end)

    if a.engine == "3d":
        from src import render3d
        plan_path = config.BUILD / "shots.json"
        plan = render3d.write_plan(tl, a.fps, plan_path)
        only = {int(x) for x in a.shots.split(",")} if a.shots else None
        if a.stills:
            render3d.render_shots(plan_path, plan, only, still=0.7, out_root=config.OUTPUT / "stills3d")
            print(f"Fotogramas en {config.OUTPUT / 'stills3d'}")
            return
        render3d.render_shots(plan_path, plan, only)

    if a.stills:
        out = config.OUTPUT / "stills"
        out.mkdir(parents=True, exist_ok=True)
        for i, b in enumerate(tl):
            comp.frame_image(b.start + b.duration * 0.7).save(out / f"{i:02d}_{b.scene}.png")
        print(f"Fotogramas en {out}")
        return

    print("3) Música")
    track = music.generate_music(tl[-1].end, bpm=config.MUSIC_BPM)
    save_wav(config.AUDIO_DIR / "music.wav", track)

    print("4) Mezcla")
    mixed = mix(tl, voice, track, comp.cues(), tl[-1].end, config.AUDIO_DIR / "mix.wav")

    print("5) Render y exportación")
    if a.engine == "3d":
        render3d.export(plan, mixed, a.out, a.max_seconds)
    elif a.workers > 1:
        from src.render_parallel import export_parallel
        export_parallel(tl, duration, mixed, a.out, fps=a.fps, workers=a.workers,
                        crf=getattr(config, "RENDER_CRF", 24))
    else:
        render.export(comp, duration, mixed, a.out, fps=a.fps)
    print(f"Listo -> {a.out}")


if __name__ == "__main__":
    main()
