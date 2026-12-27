"""Diseña voces originales con ritmo rápido y expresivo de historia en segunda persona. Salida: voz/cache/opciones3/*.wav"""
import json
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
R = Path(__file__).resolve().parent.parent; S = R / "voz/cache/opciones3"; S.mkdir(parents=True, exist_ok=True)
T = "“¿Y esa mochila?” El chico más fuerte de tu escuela intenta levantarla… y no puede. Y tú, que la cargas todos los días… “Perdón, ¿me das permiso?” La levantas con un solo dedo. Nadie dice nada. Y por lo visto, a Bruno le cayó mucho peor que a los demás. “¡Otra vez, otra vez!”"
B = " Adult male voice, native neutral Latin American Spanish speaker with seseo, clean dry studio recording. Not a child, not an announcer."
V = {k: v + B for k, v in {
    "14_rapida_viva": "Man around 25, bright medium-high voice, fast-paced animated YouTube storyteller, brisk delivery with very short pauses, expressive pitch, acts out the dialogue lines.",
    "15_rapida_ironica": "Man around 27, medium voice, fast and fluent storyteller, deadpan ironic humor, brisk delivery with short pauses, switches tone for each character's line.",
    "16_rapida_calida": "Man around 27, warm medium voice, close to the microphone, quick energetic storyteller, amused and complicit with the viewer, short pauses, lively intonation, acts out dialogue.",
    "17_rapida_intensa": "Man around 28, medium-high slightly textured voice, fast dramatic comedic narrator, building suspense, quick punchy sentences, strong pitch changes, acts out dialogue."}.items()}
if __name__ == "__main__":
    (S / "descripciones.json").write_text(json.dumps(V, indent=1))
    m = Qwen3TTSModel.from_pretrained(str(R / "modelos/Qwen3-TTS-12Hz-1.7B-VoiceDesign"), device_map="cpu", dtype=torch.bfloat16); k = list(V)
    for s in (41, 42, 43, 44):
        torch.manual_seed(s); w, sr = m.generate_voice_design(text=[T] * 4, language=["Spanish"] * 4, instruct=[V[x] for x in k], max_new_tokens=330)
        for x, o in zip(k, w): sf.write(S / f"{x}_{s}.wav", o, sr)
        print(s, [round(len(o) / sr, 1) for o in w], flush=True)
