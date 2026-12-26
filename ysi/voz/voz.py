"""Herramientas de medida de la voz: transcripción con tiempos, tono y límites. Las usa montar.py."""
import re, subprocess, unicodedata
from pathlib import Path

import numpy as np
import parselmouth
import soundfile as sf

RAIZ = Path(__file__).resolve().parent.parent
_whisper = None


def para_audio(texto):
    return re.sub(r"\bYSI\b", "y si", texto)


def norm(p):
    p = unicodedata.normalize("NFD", p.lower())
    return "".join(c for c in p if c.isalnum())


def transcribir(onda, sr):
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel(str(RAIZ / "modelos/faster-whisper-small"), device="cpu", compute_type="int8")
    b = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                        "-ar", "16000", "-f", "f32le", "-"],
                       input=onda.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    seg, _ = _whisper.transcribe(np.frombuffer(b, np.float32), language="es", word_timestamps=True)
    return [dict(palabra=x.word.strip(), inicio=x.start, fin=x.end, prob=x.probability) for g in seg for x in g.words]


def tono(onda, sr):
    f = parselmouth.Sound(onda.astype(float), sr).to_pitch(None, 65, 350).selected_array["frequency"]
    return f[f > 0]


def limites(onda, sr, umbral_db=-42):
    """Primer y último instante con voz."""
    n = int(sr * .01)
    e = np.array([np.sqrt(np.mean(onda[i:i + n] ** 2)) for i in range(0, len(onda) - n, n)])
    v = np.where(20 * np.log10(e / np.abs(onda).max() + 1e-9) > umbral_db)[0]
    return v[0] * n, (v[-1] + 1) * n
