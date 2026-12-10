"""
Clonación de voz por código con XTTS-v2 (Coqui TTS), 100 % local.

Imita la voz «A» (voces_elevenlabs/voz_A.mp3) a partir de esa muestra de
referencia y narra cualquier texto en español, sin créditos ni internet
(salvo la descarga inicial del modelo, ~1.8 GB, desde Hugging Face).

Uso independiente:
    /opt/xtts/bin/python src/voice_clone.py "Texto a narrar" salida.wav
    /opt/xtts/bin/python src/voice_clone.py --file guion.txt salida.wav

Requisitos (en un entorno virtual propio):
    python -m venv /opt/xtts
    /opt/xtts/bin/pip install coqui-tts torch torchaudio torchcodec

Licencia del modelo: Coqui Public Model License (uso no comercial).
"""
import os
import re
import subprocess
import sys
from pathlib import Path

os.environ.setdefault("COQUI_TOS_AGREED", "1")   # acepta la licencia CPML (no comercial)

ROOT = Path(__file__).resolve().parent.parent
REFERENCE = ROOT / "voces_elevenlabs" / "voz_A.mp3"
MODEL = "tts_models/multilingual/multi-dataset/xtts_v2"

# Parámetros de estilo: más bajo = más estable; más alto = más expresivo
SETTINGS = dict(temperature=0.65, length_penalty=1.0, repetition_penalty=5.0,
                top_k=50, top_p=0.85, speed=0.98, enable_text_splitting=False)


def reference_wav():
    """XTTS funciona mejor con WAV mono 22.05 kHz limpio."""
    out = ROOT / "build" / "voice" / "reference_A.wav"
    if not out.exists():
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(REFERENCE), "-ac", "1",
                        "-ar", "22050", str(out)], check=True)
    return out


_model = None


def load():
    global _model
    if _model is None:
        import torch
        from TTS.api import TTS
        torch.set_num_threads(os.cpu_count() or 4)
        _model = TTS(MODEL).to("cuda" if torch.cuda.is_available() else "cpu")
    return _model


def sentences(text):
    """Divide en frases para que cada trozo suene natural (XTTS < ~250 caracteres)."""
    parts = re.split(r"(?<=[.!?…])\s+|\n+", text.strip())
    return [p.strip() for p in parts if p.strip()]


def synth(text, out_path, pause=0.35):
    """Narra `text` (varias frases) con la voz clonada y guarda un WAV 24 kHz."""
    import numpy as np
    import soundfile as sf

    tts = load()
    ref = str(reference_wav())
    sr = 24000
    chunks = []
    for s in sentences(text):
        wav = tts.tts(text=s, speaker_wav=ref, language="es", **SETTINGS)
        chunks += [np.asarray(wav, np.float32), np.zeros(int(pause * sr), np.float32)]
    audio = np.concatenate(chunks[:-1]) if chunks else np.zeros(1, np.float32)
    audio = audio / (np.abs(audio).max() + 1e-9) * 0.9
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_path), audio, sr)
    return out_path


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--file":
        text, out = Path(args[1]).read_text(encoding="utf-8"), args[2]
    else:
        text, out = args[0], args[1]
    print(synth(text, out))
