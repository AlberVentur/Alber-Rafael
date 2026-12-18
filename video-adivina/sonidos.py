"""Sintetiza los efectos que faltan: golpe del vaso y sonido de acierto."""
import numpy as np, subprocess
SR = 48000
def guardar(x, ruta):
    x = (x / np.abs(x).max() * .9).astype(np.float32)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "192k", ruta],
                   input=x.tobytes(), check=True)
t = np.arange(int(.45 * SR)) / SR
rng = np.random.default_rng(1)
# golpe: tono grave que cae + chasquido de ruido corto
golpe = np.sin(2 * np.pi * (140 - 90 * t) * t) * np.exp(-t * 18) + .5 * rng.standard_normal(len(t)) * np.exp(-t * 120)
guardar(golpe, "audio/golpe.mp3")
# acierto: acorde brillante ascendente (do-mi-sol-do) con brillo
t = np.arange(int(1.6 * SR)) / SR
acierto = np.zeros_like(t)
for k, f in enumerate([523.25, 659.25, 783.99, 1046.5, 1318.5]):
    d = k * .07; e = np.clip(t - d, 0, None)
    acierto += (t >= d) * (np.sin(2 * np.pi * f * e) + .3 * np.sin(2 * np.pi * 2 * f * e)) * np.exp(-e * 3.2)
brillo = rng.standard_normal(len(t)) * np.exp(-t * 6) * .15
acierto += np.convolve(brillo, np.ones(8) / 8, "same") * 0 + np.diff(np.concatenate([[0], brillo]))
guardar(acierto, "audio/acierto.mp3")
print("ok")
