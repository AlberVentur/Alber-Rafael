"""Voz gratis con código: Kokoro (español) + OpenVoice (timbre de una muestra propia).
OpenVoice añade su marca de agua de audio (wavmark) al resultado.
Uso: python3 clonar.py texto.txt salida.wav [muestra_timbre.mp3]
Variables: VOZ (em_alex), VEL (velocidad, 0.9), TAU (0.3)
"""
import os, sys, types
from pathlib import Path

D = Path(__file__).parent
sys.path.insert(0, str(D / "openvoice/src"))
t = types.ModuleType("openvoice.text"); t.text_to_sequence = None; sys.modules["openvoice.text"] = t
import torch, soundfile as sf
from openvoice.api import ToneColorConverter
from kokoro_onnx import Kokoro

txt = Path(sys.argv[1]).read_text(encoding="utf-8")
out = sys.argv[2]
ref = sys.argv[3] if len(sys.argv) > 3 else str(D / "muestras/voz-1.mp3")
torch.set_num_threads(os.cpu_count())

k = Kokoro(str(D / "kokoro/kokoro-v1.0.onnx"), str(D / "kokoro/voices-v1.0.bin"))
import re, numpy as np
voz, vel = os.environ.get("VOZ", "em_alex"), float(os.environ.get("VEL", "0.85"))
PAUSA = {"…": 0.75, ".": 0.45, "?": 0.5, "!": 0.5, ",": 0.18, "\n": 0.6}
trozos = [p for p in re.findall(r"[^.,!?…\n]+[.,!?…\n]*", txt) if p.strip()]
piezas, sr = [], 24000
for p in trozos:
    a, sr = k.create(p.strip(), voice=voz, speed=vel, lang="es")
    i = np.flatnonzero(np.abs(a) > 1e-3)  # quita silencio de los bordes
    if len(i): a = a[max(i[0] - 240, 0): i[-1] + 2400]
    fin = p.rstrip(" »«\"")[-1:] if p.strip() else "."
    piezas += [a, np.zeros(int(sr * PAUSA.get(fin, 0.3)), dtype=np.float32)]
a = np.concatenate(piezas)
base = out + ".base.wav"
sf.write(base, a, sr)

cv = ToneColorConverter(str(D / "openvoice/config.json"), device="cpu")
cv.load_ckpt(str(D / "openvoice/checkpoint.pth"))
tgt = cv.extract_se([ref])
src = cv.extract_se([base])
cv.convert(base, src, tgt, output_path=out, tau=float(os.environ.get("TAU", "0.3")))
os.remove(base)
print("Listo:", out)
