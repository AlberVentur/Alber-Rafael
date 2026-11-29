"""Cut the 67 s master (frames/ + mix67.wav) into a 60 s hook-driven short."""
import os, wave, numpy as np, subprocess, shutil
FPS = 24; SR = 48000
SEG = [  # (src_start, src_end)
    (46.0, 49.0),   # HOOK: it towers over him, eyes ignite
    (1.5, 5.0),     # llano at night
    (6.2, 10.1),    # mother calls
    (10.4, 12.0),   # "ya voy"
    (13.6, 16.8),   # walking
    (18.0, 22.0),   # crickets stop, he turns
    (22.0, 27.0),   # the figure on the path
    (27.0, 30.0),   # "¡es El Silbón!"
    (31.0, 35.5),   # run
    (35.5, 38.3),   # its steps
    (38.6, 41.8),   # mother screams
    (42.2, 45.5),   # fall, lantern dies
    (45.5, 50.0),   # it towers over him
    (50.0, 55.2),   # father + whip
    (55.2, 59.3),   # family
    (59.3, 63.0),   # empty llano, the whistle remains
    (46.2, 47.7),   # end sting: red eyes in the dark
]
LINES = [  # (src_start, src_end, text)
    (6.35, 10.1, "Pedrito, vente pa' la casa mijo, que ya está oscuro."),
    (10.6, 11.6, "Ya voy, mamá."),
    (27.4, 29.8, "Ese silbido... es él, es el Silbón."),
    (39.0, 41.0, "Pedrito, corre mijo, corre."),
    (50.3, 52.3, "Fuera de aquí espanto, fuera."),
    (55.6, 58.9, "Ya pasó mijo, ya pasó, aquí estamos."),
]
os.makedirs('edit', exist_ok=True); shutil.rmtree('edit/f', ignore_errors=True); os.makedirs('edit/f')
# video: frame list
k = 0; starts = []; t_edit = 0.0
for a, b in SEG:
    starts.append(t_edit)
    fa, fb = round(a * FPS), round(b * FPS)
    for f in range(fa, fb):
        os.symlink(os.path.abspath(f'frames/f_{f:04d}.jpg'), f'edit/f/e_{k:05d}.jpg'); k += 1
    t_edit += (fb - fa) / FPS
total = k / FPS
# audio: segments with 30 ms crossfades
w = wave.open('mix67.wav'); ch = w.getnchannels(); src = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, ch).astype(float) / 32768
out = np.zeros((int(total * SR) + SR, ch)); X = int(0.03 * SR)
for (a, b), s in zip(SEG, starts):
    seg = src[round(a * FPS) * SR // FPS: round(b * FPS) * SR // FPS].copy()
    ramp = np.linspace(0, 1, X)[:, None]; seg[:X] *= ramp; seg[-X:] *= ramp[::-1]
    i = int(s * SR); out[i:i + len(seg)] += seg
# end sting: extra hit + whistle tail under the last segment
out = out[:int(total * SR)]
out /= max(1, np.max(np.abs(out)) / 0.97)
w2 = wave.open('edit/audio.wav', 'wb'); w2.setnchannels(ch); w2.setsampwidth(2); w2.setframerate(SR); w2.writeframes((out * 32767).astype(np.int16).tobytes()); w2.close()
# map dialogue to edit time
subs = []
for la, lb, text in LINES:
    for (a, b), s in zip(SEG[1:], starts[1:]):
        if a <= la < b: subs.append((s + la - a, s + min(lb, b) - a, text)); break
print('total', total)
print('subs', [(round(x, 2), round(y, 2), z) for x, y, z in subs])
print('end segment starts', round(starts[-2], 2), round(starts[-1], 2))
import json; json.dump({'total': total, 'subs': subs, 'starts': starts}, open('edit/meta.json', 'w'))
