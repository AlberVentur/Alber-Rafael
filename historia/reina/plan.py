# Arma la línea de tiempo (plan.json) y la mezcla de audio (audio.wav) del video de la reina.
# Uso: python3 plan.py            -> salida/reina/plan.json + audio.wav
import json, os, subprocess, numpy as np
from guion import TOMAS

SR, FPS, META = 48000, 30, 540.0          # duración objetivo: 9 minutos
A = "audio"
OUT = "salida/reina"
os.makedirs(OUT, exist_ok=True)

def carga(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

# --- de dónde sale cada segmento de voz: id -> (voz, archivo, ini, fin)
seg = {}
for k, (f, a, b) in json.load(open(f"{A}/cortes_narrador.json")).items():
    seg[k] = ("N", f, a, b)
for v, cortes in json.load(open(f"{A}/cortes_personajes.json")).items():
    for k, (a, b) in zip(json.load(open(f"{A}/{v}.ids.json")), cortes):
        seg[k] = (v, v, a, b)
pistas = {f: carga(f"{A}/{f}.mp3") for f in {s[1] for s in seg.values()}}

# --- pausas: base + extra en tomas que piden respirar (acción sin voz)
EXTRA = {"titulo": 3.5, "reino": 3, "salvas_nino": 2.5, "reina_se_va": 2, "hornear": 3, "paseo": 4, "enamorada": 2,
         "bailan": 6, "anillo": 2, "preso": 3, "espada": 3, "te_elige": 2, "boda": 6, "arriendo": 2, "final": 6}
GAP = 0.35
habla = []
for i, (esc, acc, lineas) in enumerate(TOMAS):
    d = 0
    for j, _ in enumerate(lineas):
        v, f, a, b = seg[f"{i}_{j}"]
        d += (b - a) + (GAP if j else 0)
    habla.append(d)
base = 0.6 + 1.0
fijo = sum(habla) + sum(EXTRA.values())
esc_pad = max(1.0, (META - fijo) / (len(TOMAS) * base))
print(f"voz {sum(habla):.1f}s, extra {sum(EXTRA.values()):.1f}s, factor pausas {esc_pad:.2f}")

tomas, voces, t = [], [], 0.0
voz_pcm = np.zeros(int((META + 30) * SR), np.float32)
for i, (esc, acc, lineas) in enumerate(TOMAS):
    a0 = t
    t += 0.6 * esc_pad + EXTRA.get(acc, 0) * (0.35 if acc != "final" else 0.2)
    for j, _ in enumerate(lineas):
        v, f, a, b = seg[f"{i}_{j}"]
        if j: t += GAP
        clip = pistas[f][int(a * SR):int(b * SR)]
        n = len(clip); fade = int(.012 * SR)
        clip = clip.copy(); clip[:fade] *= np.linspace(0, 1, fade); clip[-fade:] *= np.linspace(1, 0, fade)
        voz_pcm[int(t * SR):int(t * SR) + n] += clip
        voces.append({"v": v, "a": round(t, 3), "b": round(t + n / SR, 3)})
        t += n / SR
    t += 1.0 * esc_pad + EXTRA.get(acc, 0) * (0.65 if acc != "final" else 0.8)
    tomas.append({"a": round(a0, 3), "b": round(t, 3), "accion": acc, "esc": esc.replace("_noche", "")})
dur = round(t, 2)
voz_pcm = voz_pcm[:int(dur * SR)]
print(f"duración {dur:.1f}s ({dur/60:.2f} min), {len(tomas)} tomas")

# --- música: en bucle, con atenuación bajo las voces y salida suave
mus = None
MUSICA = False   # sin música de fondo (a pedido)
if MUSICA and os.path.exists(f"{A}/musica.mp3"):
    m = carga(f"{A}/musica.mp3")
    xf = int(3 * SR)
    reps = []
    pos = 0
    out = np.zeros(len(voz_pcm) + xf, np.float32)
    while pos < len(voz_pcm):
        c = m.copy(); c[:xf] *= np.linspace(0, 1, xf) if pos else 1; c[-xf:] *= np.linspace(1, 0, xf)
        out[pos:pos + len(c)] += c[:len(out) - pos]
        pos += len(c) - xf
    mus = out[:len(voz_pcm)]
    env = np.convolve(np.abs(voz_pcm) > .01, np.ones(int(.4 * SR)) / int(.4 * SR), "same")
    env = np.clip(env * 3, 0, 1)
    duck = 0.30 - 0.17 * env                   # 0.30 en silencio, 0.13 bajo la voz
    duck[:int(1.5 * SR)] *= np.linspace(0, 1, int(1.5 * SR))
    duck[-int(5 * SR):] *= np.linspace(1, 0, int(5 * SR))
    mus = mus * duck / (np.abs(m).max() + 1e-6)
mezcla = voz_pcm * 0.95 + (mus if mus is not None else 0)
mezcla = mezcla / max(1.0, np.abs(mezcla).max() / 0.97)
st = np.repeat((mezcla * 32767).astype(np.int16)[:, None], 2, 1)
import wave
with wave.open(f"{OUT}/audio.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{OUT}/audio.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                "-ar", str(SR), f"{OUT}/audio_n.wav"], check=True)
os.replace(f"{OUT}/audio_n.wav", f"{OUT}/audio.wav")
json.dump({"dur": dur, "fps": FPS, "tomas": tomas, "voces": voces}, open(f"{OUT}/plan.json", "w"), ensure_ascii=False)
print("listo:", OUT)
