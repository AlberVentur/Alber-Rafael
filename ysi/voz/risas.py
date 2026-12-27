"""Risas sintéticas de compañeros para el corto de la mochila. Salida: voz/cache/risas/*.wav"""
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
R = Path(__file__).resolve().parent.parent; S = R / "voz/cache/risas"; S.mkdir(parents=True, exist_ok=True)
V = ["Teenage boy, 17, laughing out loud mockingly, genuine hearty laughter, breathless.", "Teenage girl, 16, giggling and laughing with friends, bright genuine laughter.", "Young man, 19, deep loud belly laugh, mocking a friend, genuine laughter."]
m = Qwen3TTSModel.from_pretrained(str(R / "modelos/Qwen3-TTS-12Hz-1.7B-VoiceDesign"), device_map="cpu", dtype=torch.bfloat16); torch.manual_seed(5)
w, sr = m.generate_voice_design(text=["¡Ja, ja, ja, ja, ja, ja, ja!"] * 6, language=["Spanish"] * 6, instruct=V * 2, max_new_tokens=60)
for i, o in enumerate(w): sf.write(S / f"{i}.wav", o, sr)
print("ok")
