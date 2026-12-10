"""
Mezcla final: voz + música (con 'ducking' bajo la voz) + efectos.
Después normaliza la sonoridad con ffmpeg loudnorm.
"""
import subprocess

import numpy as np
from scipy.signal import butter, lfilter

import config
from src import sfx as sfxmod
from src.audio_io import db, rms, save_wav

SR = config.SAMPLE_RATE


def _place(buf, sig, at, gain=1.0):
    i = int(round(at * SR))
    if i >= len(buf) or i + len(sig) <= 0:
        return
    if i < 0:
        sig, i = sig[-i:], 0
    n = min(len(sig), len(buf) - i)
    buf[i:i + n] += sig[:n] * gain


def mix(timeline, voice_info, music, sfx_cues, duration, out_wav):
    n = int(duration * SR)
    voice = np.zeros(n, np.float32)
    for b, v in zip(timeline, voice_info):
        if v is not None:
            _place(voice, v["samples"] / (np.abs(v["samples"]).max() + 1e-9) * 0.9, b.voice_start)

    # envolvente de la voz -> ganancia de ducking para la música
    bl, al = butter(1, 6 / (SR / 2))
    env = lfilter(bl, al, np.abs(voice))
    env = np.clip(env / (env.max() + 1e-9) * 4, 0, 1)
    duck = db(config.MUSIC_DUCK_DB) ** env

    music = music[:n]
    if len(music) < n:
        music = np.pad(music, ((0, n - len(music)), (0, 0)))
    voice_rms = rms(voice[np.abs(voice) > 0.02]) if np.any(np.abs(voice) > 0.02) else 0.1
    music = music / (rms(music) + 1e-9) * voice_rms * db(config.MUSIC_LEVEL_DB)
    music *= duck[:, None]

    fx = np.zeros(n, np.float32)
    rng = np.random.default_rng(1)
    for name, at in sfx_cues:
        g = sfxmod.GAINS.get(name, 0.4) * rng.uniform(0.85, 1.0)
        _place(fx, sfxmod.get_sfx(name), at, g * db(config.SFX_LEVEL_DB))

    out = music + (voice + fx)[:, None]
    out = np.tanh(out * 1.1) / 1.1                      # limitador suave
    raw = out_wav.with_name("mix_raw.wav")
    save_wav(raw, out, SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                    f"loudnorm=I={config.LOUDNESS_LUFS}:TP=-1.5:LRA=11",
                    "-ar", str(SR), "-ac", "2", str(out_wav)], check=True)
    return out_wav
