"""Genera tres tomas por bloque de voz/narracion.txt. Se puede interrumpir: guarda cada toma en voz/cache/ep."""
import json, os, re, sys, time
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
R = Path(__file__).resolve().parent.parent; C = json.loads((R / "voz/config.json").read_text(encoding="utf-8"))
EP = os.environ.get("EP", ""); A = json.loads((R / f"voz/{EP}/ajustes.json").read_text()) if EP else {}  # EP=e02 elige el episodio
SAL = R / "voz/cache" / (EP or "ep"); SAL.mkdir(parents=True, exist_ok=True)
P = (R / "voz" / EP / "narracion.txt").read_text(encoding="utf-8").strip().split("\n\n")
# Los párrafos muy cortos se dicen junto a su vecino para conservar la entonación.
UNIR = {11: [11, 12], 17: [17, 18], 24: [24, 25, 26], 29: [29, 30], 33: [33, 34], 39: [39, 40]} if not EP else {int(k): v for k, v in A["unir"].items()}
usados = {j for v in UNIR.values() for j in v[1:]}
BLOQUES = [(i, UNIR.get(i, [i])) for i in range(len(P)) if i not in usados]
def para_voz(t):
    return re.sub(r"\bYSI\b", "Y Si", t).replace("like", "laik").replace("«", "“").replace("»", "”")
if __name__ == "__main__":
    solo = [int(x) for x in sys.argv[2:]]; semillas = [int(x) for x in sys.argv[1].split(",")] if len(sys.argv) > 1 else [1, 2, 3]
    m = Qwen3TTSModel.from_pretrained(str(R / "modelos/Qwen3-TTS-12Hz-1.7B-Base"), device_map="cuda:0" if torch.cuda.is_available() else "cpu", dtype=torch.bfloat16)
    ref = m.create_voice_clone_prompt(ref_audio=str(R / C["referencia"]), ref_text=C["texto_referencia"])
    for s in semillas:
        cola = [(i, para_voz(" ".join(P[j] for j in js))) for i, js in BLOQUES if (not solo or i in solo) and not (SAL / f"{i:02d}_{s}.wav").exists()]
        cola.sort(key=lambda x: len(x[1]))
        for k in range(0, len(cola), 6):
            lote = cola[k:k + 6]; t = time.time(); torch.manual_seed(1000 * s + k)
            w, sr = m.generate_voice_clone(text=[x[1] for x in lote], language=["Spanish"] * len(lote), voice_clone_prompt=ref, max_new_tokens=int(60 + 7.5 * max(len(x[1].split()) for x in lote)))
            for (i, _), o in zip(lote, w): sf.write(SAL / f"{i:02d}_{s}.wav", o, sr)
            print(s, [x[0] for x in lote], round(sum(len(o) for o in w) / sr), "s de voz en", round(time.time() - t), "s", flush=True)
