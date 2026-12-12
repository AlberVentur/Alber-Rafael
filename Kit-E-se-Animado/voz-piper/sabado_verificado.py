"""Uso: python gen2.py guion.txt salida.wav dir_frases  (XTTS-v2 + comprobación con Whisper, reintenta frases malas)"""
import os, re, sys, json, subprocess, unicodedata, difflib
os.environ.setdefault("COQUI_TOS_AGREED", "1")
import numpy as np, soundfile as sf, torch, torchaudio
def _load(p, *a, **k):
    d, sr = sf.read(p, dtype="float32", always_2d=True); return torch.from_numpy(d.T.copy()), sr
torchaudio.load = _load
from TTS.api import TTS
from faster_whisper import WhisperModel
D = os.path.dirname(os.path.abspath(__file__))
torch.set_num_threads(os.cpu_count() or 4)
m = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cpu").synthesizer.tts_model
W = WhisperModel("small", device="cpu", compute_type="int8")
refs = [f"{D}/ref_{i}.wav" for i in range(3)] + [f"{D}/ref.wav"]
lat, spk = m.get_conditioning_latents(audio_path=refs, gpt_cond_len=30, max_ref_length=60)
def norm(t):
    t = unicodedata.normalize("NFD", t.lower()); t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", t)
def resample16(w): return np.interp(np.arange(0, len(w), 1.5), np.arange(len(w)), w).astype(np.float32)
def trim(w):
    e = np.abs(w); thr = max(e.max() * .02, 1e-3); idx = np.where(e > thr)[0]
    if len(idx) == 0: return w
    a, b = max(idx[0] - 960, 0), min(idx[-1] + 2400, len(w)); w = w[a:b].copy()
    f1, f2 = 360, 960; w[:f1] *= np.linspace(0, 1, f1); w[-f2:] *= np.linspace(1, 0, f2); return w
def score(s, w):
    segs, _ = W.transcribe(resample16(w), language="es", beam_size=1, vad_filter=False)
    hyp = " ".join(x.text for x in segs); a, b = norm(s), norm(hyp)
    return difflib.SequenceMatcher(None, a, b).ratio(), hyp
PAUSA = {"…": .45, ".": .3, "?": .32, "!": .32}
txt = open(sys.argv[1], encoding="utf-8").read(); OD = sys.argv[3]; os.makedirs(OD, exist_ok=True)
paras = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
out, log, n = [], [], 0
for pi, p in enumerate(paras):
    for s in [x.strip() for x in re.split(r"(?<=[.!?…])\s+|\n+", p) if x.strip()]:
        n += 1; f = f"{OD}/f{n:03d}.wav"
        if os.path.exists(f):
            w = sf.read(f, dtype="float32")[0]; r, hyp, k = -1, "(cache)", 0
        else:
            best = None; maxd = len(s) * .085 + 1.2
            for k, T in enumerate([.65, .6, .7, .55, .65, .5]):
                w = trim(np.asarray(m.inference(s, "es", lat, spk, temperature=T, length_penalty=1.0, repetition_penalty=2.5, top_k=40, top_p=.8, speed=1.08, enable_text_splitting=False)["wav"], np.float32))
                r, hyp = score(s, w); dur = len(w) / 24000
                if dur > maxd: r -= .2
                if best is None or r > best[0]: best = (r, w, hyp, k)
                if r >= .93: break
            r, w, hyp, k = best; sf.write(f, w, 24000)
            with open(f"{OD}/log.jsonl", "a") as L: L.write(json.dumps({"n": n, "txt": s, "hyp": hyp, "score": round(r, 3), "tries": k + 1}, ensure_ascii=False) + "\n")
        out += [w, np.zeros(int(PAUSA.get(s[-1].strip('"»'), .3) * 24000), np.float32)]
        print(f"[{n}] {r:.2f} x{k+1} {s[:50]}", flush=True)
    out.append(np.zeros(int(.35 * 24000), np.float32))
a = np.concatenate(out); raw = sys.argv[2] + ".raw.wav"
sf.write(raw, a / (np.abs(a).max() + 1e-9) * .9, 24000)
M = ("highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2,equalizer=f=7000:t=q:w=2:g=-2,"
     "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=9")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", M, "-ar", "44100", sys.argv[2]], check=True); os.remove(raw)
