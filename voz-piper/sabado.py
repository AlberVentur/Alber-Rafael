"""Voz Narrador Sábado (XTTS-v2, uso no comercial). Uso: /opt/xtts/bin/python sabado.py guion.txt salida.wav
Necesita ref.wav y ref_0..2.wav (primeros 90 s de voz_video_ver_todo_crush.mp3) junto al script."""
import os, re, sys, subprocess
os.environ.setdefault("COQUI_TOS_AGREED", "1")
import numpy as np, soundfile as sf, torch
from TTS.api import TTS
import torchaudio
def _load(p, *a, **k):
    d, sr = sf.read(p, dtype="float32", always_2d=True)
    return torch.from_numpy(d.T.copy()), sr
torchaudio.load = _load
D = os.path.dirname(os.path.abspath(__file__))
torch.set_num_threads(os.cpu_count() or 4)
m = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cpu").synthesizer.tts_model
refs = [f"{D}/ref_{i}.wav" for i in range(3)] + [f"{D}/ref.wav"]
lat, spk = m.get_conditioning_latents(audio_path=refs, gpt_cond_len=30, max_ref_length=60)
ST = dict(temperature=0.75, length_penalty=1.0, repetition_penalty=2.0, top_k=50, top_p=0.85, speed=1.0, enable_text_splitting=False)
PAUSA = {"…": .45, ".": .3, "?": .32, "!": .32}
txt = open(sys.argv[1], encoding="utf-8").read()
paras = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
out = []
for pi, p in enumerate(paras):
    for s in [x.strip() for x in re.split(r"(?<=[.!?…])\s+|\n+", p) if x.strip()]:
        w = np.asarray(m.inference(s, "es", lat, spk, **ST)["wav"], np.float32)
        out += [w, np.zeros(int(PAUSA.get(s[-1], .3) * 24000), np.float32)]
    out.append(np.zeros(int(.35 * 24000), np.float32))
    print(f"[voz] {pi + 1}/{len(paras)}", flush=True)
a = np.concatenate(out); raw = sys.argv[2] + ".raw.wav"
sf.write(raw, a / (np.abs(a).max() + 1e-9) * .9, 24000)
M = ("highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2,equalizer=f=7000:t=q:w=2:g=-2,"
     "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=9")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", M, "-ar", "44100", sys.argv[2]], check=True)
os.remove(raw)
