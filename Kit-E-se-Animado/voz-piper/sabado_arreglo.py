"""fix.py guion.txt dir_frases n1 n2 ... : rehace frases cortas y corta el audio tras la última palabra correcta"""
import os, re, sys, json, unicodedata
os.environ.setdefault("COQUI_TOS_AGREED", "1")
import numpy as np, soundfile as sf, torch, torchaudio
def _load(p, *a, **k):
    d, sr = sf.read(p, dtype="float32", always_2d=True); return torch.from_numpy(d.T.copy()), sr
torchaudio.load = _load
from TTS.api import TTS
from faster_whisper import WhisperModel
D = os.path.dirname(os.path.abspath(__file__)); torch.set_num_threads(os.cpu_count() or 4)
m = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cpu").synthesizer.tts_model
W = WhisperModel("small", device="cpu", compute_type="int8")
lat, spk = m.get_conditioning_latents(audio_path=[f"{D}/ref_{i}.wav" for i in range(3)] + [f"{D}/ref.wav"], gpt_cond_len=30, max_ref_length=60)
def norm(t):
    t = unicodedata.normalize("NFD", t.lower()); t = "".join(c for c in t if unicodedata.category(c) != "Mn"); return re.findall(r"[a-z0-9]+", t.replace("v", "b"))
txt = open(sys.argv[1], encoding="utf-8").read(); OD = sys.argv[2]
paras = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
sent = [x.strip() for p in paras for x in re.split(r"(?<=[.!?…])\s+|\n+", p) if x.strip()]
for arg in sys.argv[3:]:
    n = int(arg.split(':')[0]); s = arg.split(':', 1)[1] if ':' in arg else sent[n - 1]; exp = norm(s); best = None
    for k in range(10):
        T = [.65, .6, .7, .55, .5][k % 5]
        w = np.asarray(m.inference(s, "es", lat, spk, temperature=T, length_penalty=1.0, repetition_penalty=2.5, top_k=40, top_p=.8, speed=1.08, enable_text_splitting=False)["wav"], np.float32)
        w16 = np.interp(np.arange(0, len(w), 1.5), np.arange(len(w)), w).astype(np.float32)
        segs, _ = W.transcribe(w16, language="es", word_timestamps=True, beam_size=5)
        ws = [(x, wd.end, wd.start) for sg in segs for wd in sg.words for x in norm(wd.word)]
        got = [x for x, _, _ in ws]
        ok = got[:len(exp)] == exp
        if not ok: print(n, k, "x", got); continue
        a0 = ws[len(exp) - 1][1] - .04; b0 = ws[len(exp)][2] + .02 if len(ws) > len(exp) else a0 + .35
        r = np.sqrt(np.convolve(w ** 2, np.ones(480) / 480, 'same')); ia, ib = int(a0 * 24000), max(int(b0 * 24000), int(a0 * 24000) + 1)
        cut = (ia + int(np.argmin(r[ia:ib]))) / 24000 - .06 if len(ws) > len(exp) else a0 + .04; extra = len(got) - len(exp)
        if best is None or extra < best[0]: best = (extra, w, cut, got)
        if extra == 0: break
    if best is None: print(n, "SIN ARREGLO"); continue
    extra, w, cut, got = best
    e = np.abs(w); i0 = max(np.where(e > e.max() * .02)[0][0] - 960, 0)
    w = w[i0:int((cut + .12) * 24000)].copy(); w[:360] *= np.linspace(0, 1, 360); w[-1200:] *= np.linspace(1, 0, 1200)
    sf.write(f"{OD}/f{n:03d}.wav", w, 24000); print(n, "OK", got, round(len(w) / 24000, 2), flush=True)
