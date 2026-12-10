"""
Genera varias frases con la voz clonada en UN solo proceso (el modelo se
carga una vez). Se ejecuta con el Python del entorno de XTTS:

    /opt/xtts/bin/python src/clone_batch.py trabajos.json

trabajos.json = {"style": "natural", "jobs": [{"text": "...", "out": "x.wav"}, ...]}
"""
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402

from src import voice_clone as vc  # noqa: E402

spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
st = vc.STYLES[spec.get("style", "natural")]
tts = vc.load()
model = tts.synthesizer.tts_model
lat, spk = model.get_conditioning_latents(audio_path=vc.reference_clips() + [str(vc.reference_wav())],
                                          gpt_cond_len=30, max_ref_length=60)
for i, job in enumerate(spec["jobs"]):
    out = Path(job["out"])
    if out.exists():
        continue
    parts = []
    for b in vc.blocks(job["text"]):
        o = model.inference(b, "es", lat, spk, **st["settings"])
        parts += [np.asarray(o["wav"], np.float32), np.zeros(int(0.3 * 24000), np.float32)]
    a = np.concatenate(parts[:-1])
    raw = out.with_suffix(".raw.wav")
    sf.write(str(raw), a / (np.abs(a).max() + 1e-9) * 0.9, 24000)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", st["master"],
                    "-ar", "44100", str(out)], check=True)
    raw.unlink()
    print(f"[clone] {i + 1}/{len(spec['jobs'])} {out.name}", flush=True)
