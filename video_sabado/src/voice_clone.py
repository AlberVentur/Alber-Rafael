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

# Estilos predefinidos (voz más natural). "master" = cadena de ffmpeg final.
_MASTER_BASE = ("highpass=f=70,"
                "equalizer=f=180:t=q:w=1:g=1.5,"        # cuerpo/calidez
                "equalizer=f=3200:t=q:w=1.2:g=2,"       # presencia/inteligibilidad
                "equalizer=f=7000:t=q:w=2:g=-2,"        # menos sibilancia
                "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2")
STYLES = {
    "natural": dict(settings=dict(temperature=0.75, length_penalty=1.0, repetition_penalty=2.0,
                                  top_k=50, top_p=0.85, speed=1.0, enable_text_splitting=False),
                    master=_MASTER_BASE + ",aecho=0.8:0.5:22:0.06"),
    "calido": dict(settings=dict(temperature=0.55, length_penalty=1.0, repetition_penalty=2.5,
                                 top_k=40, top_p=0.8, speed=0.95, enable_text_splitting=False),
                   master=_MASTER_BASE + ",equalizer=f=120:t=q:w=1:g=2,aecho=0.8:0.6:35:0.1"),
    "expresivo": dict(settings=dict(temperature=0.85, length_penalty=1.0, repetition_penalty=2.0,
                                    top_k=80, top_p=0.9, speed=1.02, enable_text_splitting=False),
                      master=_MASTER_BASE + ",aecho=0.8:0.5:18:0.05"),
}


def reference_clips(n=3):
    """La referencia cortada en n trozos: XTTS promedia mejor el timbre."""
    ref = reference_wav()
    out = []
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                "-of", "csv=p=0", str(ref)], capture_output=True, text=True).stdout)
    for i in range(n):
        p = ref.with_name(f"reference_A_{i}.wav")
        if not p.exists():
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ref), "-ss", str(i * dur / n),
                            "-t", str(dur / n + 0.5), str(p)], check=True)
        out.append(str(p))
    return out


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


def blocks(text, limit=220):
    """Agrupa frases en bloques de <= `limit` caracteres (límite cómodo de XTTS)."""
    out, cur = [], ""
    for snt in sentences(text):
        if cur and len(cur) + len(snt) + 1 > limit:
            out.append(cur)
            cur = snt
        else:
            cur = f"{cur} {snt}".strip()
    if cur:
        out.append(cur)
    return out


def synth_style(text, out_path, style="natural"):
    """
    Versión mejorada: genera el párrafo completo de una vez (entonación
    continua), con referencia múltiple y condicionamiento largo, y masteriza.
    """
    import numpy as np
    import soundfile as sf

    st = STYLES[style]
    tts = load()
    model = tts.synthesizer.tts_model
    gpt_lat, spk = model.get_conditioning_latents(audio_path=reference_clips() + [str(reference_wav())],
                                                  gpt_cond_len=30, max_ref_length=60)
    # bloques de frases de <= ~220 caracteres (límite cómodo de XTTS en español)
    blocks, cur = [], ""
    for snt in sentences(text):
        if cur and len(cur) + len(snt) + 1 > 220:
            blocks.append(cur)
            cur = snt
        else:
            cur = f"{cur} {snt}".strip()
    if cur:
        blocks.append(cur)
    parts = []
    for b in blocks:
        o = model.inference(b, "es", gpt_lat, spk, **st["settings"])
        parts += [np.asarray(o["wav"], np.float32), np.zeros(int(0.32 * 24000), np.float32)]
    a = np.concatenate(parts[:-1])
    raw = Path(out_path).with_suffix(".raw.wav")
    sf.write(str(raw), a / (np.abs(a).max() + 1e-9) * 0.9, 24000)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                    st["master"] + ",loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "44100", str(out_path)],
                   check=True)
    raw.unlink()
    return out_path


if __name__ == "__main__":
    if sys.argv[1] == "--style":
        print(synth_style(sys.argv[3], sys.argv[4], sys.argv[2]))
        sys.exit()
    args = sys.argv[1:]
    if args and args[0] == "--file":
        text, out = Path(args[1]).read_text(encoding="utf-8"), args[2]
    else:
        text, out = args[0], args[1]
    print(synth(text, out))
