"""Genera voz narrativa en español con Piper TTS (100 % local y de código abierto).

Uso:
    python3 generar_voz.py                      # usa el TEXTO de abajo
    python3 generar_voz.py guion.txt            # lee el texto de un archivo
    python3 generar_voz.py guion.txt salida.wav # elige el nombre del audio
"""
import os
import sys
import wave
from pathlib import Path

from piper import PiperVoice
from piper.config import SynthesisConfig

TEXTO = "Escribe aquí el texto que quieres narrar."
MODELO = Path(__file__).with_name(os.environ.get("VOZ", "es_ES-sharvard-medium") + ".onnx")

texto = Path(sys.argv[1]).read_text(encoding="utf-8") if len(sys.argv) > 1 else TEXTO
salida = sys.argv[2] if len(sys.argv) > 2 else "voz.wav"

voice = PiperVoice.load(str(MODELO))

cfg = SynthesisConfig(
    length_scale=float(os.environ.get("RITMO", "1.12")),     # ritmo (mayor = más lento)
    noise_scale=0.1,       # ruido bajo = voz limpia
    noise_w_scale=0.15,    # fonemas estables = sin tartamudeo
    sentence_silence=float(os.environ.get("PAUSA", "0.25")), # pausa entre oraciones
    normalize_audio=True,
)

with wave.open(salida, "wb") as f:
    voice.synthesize_wav(texto, f, syn_config=cfg)

print(f"Listo: {salida}")
