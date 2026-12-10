"""Utilidades de audio: leer/escribir WAV y decodificar cualquier formato con ffmpeg."""
import subprocess
import wave
from pathlib import Path

import numpy as np


def load_audio(path, sr=44100):
    """Decodifica cualquier archivo (mp3, wav...) a float32 mono usando ffmpeg."""
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le",
           "-ac", "1", "-ar", str(sr), "-"]
    raw = subprocess.run(cmd, check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def save_wav(path, data, sr=44100):
    """Guarda float32 (N,) mono o (N, 2) estéreo como WAV PCM 16 bits."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    data = np.asarray(data, dtype=np.float32)
    channels = 1 if data.ndim == 1 else data.shape[1]
    pcm = (np.clip(data, -1.0, 1.0) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(channels)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def trim_silence(x, sr=44100, thresh_db=-45.0, keep=0.03):
    """Quita silencios al inicio y al final (dejando `keep` segundos)."""
    if len(x) == 0:
        return x
    thr = 10 ** (thresh_db / 20) * max(np.abs(x).max(), 1e-9)
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0:
        return x
    k = int(keep * sr)
    return x[max(0, idx[0] - k): min(len(x), idx[-1] + k)]


def db(x):
    """Decibelios -> factor lineal."""
    return 10 ** (x / 20.0)


def rms(x):
    return float(np.sqrt(np.mean(np.square(x)) + 1e-12))
