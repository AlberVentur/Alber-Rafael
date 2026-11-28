#!/usr/bin/env python3
"""Voice (normalized) + light SFX for claude-viral -> engine/public/claude-viral/mix.wav"""
import json, wave, subprocess, numpy as np, os
H = os.path.dirname(os.path.abspath(__file__)); E = f'{H}/../../00-setup/engine'
D = json.load(open(f'{E}/src/videos/claude-viral.json')); W = D['words']; SR = 48000; N = int(D['dur'] * SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{H}/in/voz.mp3', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7', '-ar', '48000', '-ac', '1', f'{H}/vo/voz_norm.wav'], check=True)
def rd(p): w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
v = rd(f'{H}/vo/voz_norm.wav'); mix = np.zeros(N, np.float32); mix[:min(N, len(v))] += v[:N]
def put(name, t, db):
    x = rd(f'{E}/public/sfx/{name}.wav'); a = int(t * SR); x = x[:max(0, N - a)]; mix[a:a + len(x)] += x * 10 ** (db / 20)
for c in [6.04, 10.67, 17.69, 23.9, 26.85, 35.3]: put('whip', c - 0.06, -19)
for c in [29.52, 30.19, 31.11, 32.35]: put('flash', c - 0.02, -24)
wt = lambda i: W[i]['t']
for i in range(5): put('tick', wt(22) + i * 0.32, -24)
put('beep', wt(28), -24)
for i in range(4): put('tick', wt(34) + i * 0.18, -24)
put('pin', wt(43), -22)
for i in range(6): put('paper', wt(54) - 0.1 + i * 0.13, -26)
for i, k in enumerate([81, 82, 83, 86]): put('tick', wt(k), -23)
put('pin', wt(101), -18); put('beep', wt(102), -24)
fade = int(0.4 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
pk = np.abs(mix).max(); mix = mix / pk * 0.89 if pk > 0.89 else mix
o = wave.open(f'{E}/public/claude-viral/mix.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix * 32767).astype(np.int16).tobytes()); o.close()
print('mix ok', round(len(mix) / SR, 2), 'peak', round(float(pk), 2))
