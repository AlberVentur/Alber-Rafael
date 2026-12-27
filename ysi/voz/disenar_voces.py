"""Diseña voces nuevas parecidas a la 1 (cálida) y la 5 (caribeña). Salida: voz/cache/opciones2/*.wav"""
import json
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
R = Path(__file__).resolve().parent.parent; S = R / "voz/cache/opciones2"; S.mkdir(parents=True, exist_ok=True)
T = "El chico más fuerte de tu escuela lleva treinta segundos intentando levantar tu mochila. Ya se quitó la chaqueta, se secó las manos… Entonces llegas tú, comiéndote un sándwich, y la levantas con un solo dedo."
B = " Adult male voice, native Latin American Spanish speaker with seseo, unhurried natural pace, clean studio recording. Not a child, not an announcer."
C = "Dominican Caribbean Spanish accent, "
V = {k: v + B for k, v in {
    "06_calida_joven": "Man around 24, warm and soft, close to the microphone, sharing a secret with a friend, light amused smile, youthful but calm.",
    "07_calida_profunda": "Man around 34, warm, velvety and low, close to the microphone, calm bedtime storyteller, gentle smile, very intimate.",
    "08_calida_expresiva": "Man around 29, warm and soft, close to the microphone, storyteller who is fascinated by his own story, expressive pitch, curious, gentle smile.",
    "09_caribena_suave": "Man around 27, " + C + "warm, soft and close to the microphone, relaxed and smiling, telling a story to a friend at night.",
    "10_caribena_alegre": "Man around 25, " + C + "charismatic, joyful and playful, telling a funny anecdote to friends, lively pitch changes.",
    "11_caribena_madura": "Man around 35, " + C + "warm, rich mid-low voice, charismatic and friendly, natural storyteller with humor.",
    "12_mezcla_calida": "Man around 29, very light Caribbean Spanish accent, warm and soft, friendly and charismatic, amused storyteller, gentle smile, mid-low voice.",
    "13_mezcla_viva": "Man around 27, very light Caribbean Spanish accent, warm and close, curious and joyful, expressive storyteller sharing an unbelievable secret, medium pitch."}.items()}
if __name__ == "__main__":
    (S / "descripciones.json").write_text(json.dumps(V, indent=1))
    m = Qwen3TTSModel.from_pretrained(str(R / "modelos/Qwen3-TTS-12Hz-1.7B-VoiceDesign"), device_map="cpu", dtype=torch.bfloat16); ks = list(V)
    for s in (31, 32):
        for a in (0, 4):
            k = ks[a:a + 4]; torch.manual_seed(s * 10 + a)
            w, sr = m.generate_voice_design(text=[T] * 4, language=["Spanish"] * 4, instruct=[V[x] for x in k], max_new_tokens=260)
            for x, o in zip(k, w): sf.write(S / f"{x}_{s}.wav", o, sr)
            print(s, k, [round(len(o) / sr, 1) for o in w], flush=True)
