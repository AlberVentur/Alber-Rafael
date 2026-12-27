"""Tomas de voz para un corto: python voz/tomas_corto.py carpeta "texto" [cantidad]"""
import json, sys
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
R = Path(__file__).resolve().parent.parent; C = json.loads((R / "voz/config.json").read_text(encoding="utf-8")); S = Path(sys.argv[1]); S.mkdir(parents=True, exist_ok=True); n = int(sys.argv[3]) if len(sys.argv) > 3 else 6
m = Qwen3TTSModel.from_pretrained(str(R / "modelos/Qwen3-TTS-12Hz-1.7B-Base"), device_map="cpu", dtype=torch.bfloat16)
ref = m.create_voice_clone_prompt(ref_audio=str(R / C["referencia"]), ref_text=C["texto_referencia"]); torch.manual_seed(7)
w, sr = m.generate_voice_clone(text=[sys.argv[2]] * n, language=["Spanish"] * n, voice_clone_prompt=ref, max_new_tokens=60 + 8 * len(sys.argv[2].split()))
for i, o in enumerate(w): sf.write(S / f"{i}.wav", o, sr); print(i, round(len(o) / sr, 1), flush=True)
