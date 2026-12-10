"""
Configuración central del video «Sábado».

Todo lo que normalmente querrás ajustar está aquí: resolución, voz,
guion (beats), duración objetivo, volúmenes y rutas.
"""
from pathlib import Path

# --------------------------------------------------------------------------
# Rutas
# --------------------------------------------------------------------------
ROOT = Path(__file__).resolve().parent
BUILD = ROOT / "build"            # intermedios (voz, música, sfx, mezcla)
OUTPUT = ROOT / "output"          # video final y fotogramas de prueba
VOICE_DIR = BUILD / "voice"
VOICE_MODELS = ROOT / "assets" / "voices"
AUDIO_DIR = BUILD / "audio"
FINAL_VIDEO = OUTPUT / "sabado.mp4"

# --------------------------------------------------------------------------
# Video
# --------------------------------------------------------------------------
WIDTH, HEIGHT = 1280, 720
FPS = 30
SUPERSAMPLE = 2          # se dibuja a 2x y se reduce -> bordes suavizados
CROSSFADE = 0.12         # s de fundido entre escenas
SHOW_SUBTITLES = True

# --------------------------------------------------------------------------
# Voz (TTS)
# --------------------------------------------------------------------------
# backend: "piper" (Sharvard, offline), "edge", "espeak" o "auto"
# ("auto" = piper -> edge -> espeak, el primero que funcione)
TTS_BACKEND = "piper"

# Piper + voz Sharvard (es_ES, neuronal, local, multi-hablante M/F).
# El modelo (~75 MB) se descarga solo la primera vez en assets/voices/.
PIPER_VOICE = "es_ES-sharvard-medium"
PIPER_VOICE_URL = ("https://huggingface.co/rhasspy/piper-voices/resolve/main/"
                   "es/es_ES/sharvard/medium/es_ES-sharvard-medium.onnx")
PIPER_SPEAKER = "M"          # "M" = masculino, "F" = femenino
PIPER_LENGTH_SCALE = 1.12    # >1 = más pausado
PIPER_NOISE_SCALE = 0.6      # variación de entonación
PIPER_NOISE_W = 0.8          # variación del ritmo
# Voces masculinas de edge-tts en español (cámbiala libremente):
#   es-MX-JorgeNeural, es-ES-AlvaroNeural, es-CO-GonzaloNeural,
#   es-AR-TomasNeural, es-US-AlonsoNeural
EDGE_VOICE = "es-MX-JorgeNeural"
EDGE_RATE = "-6%"        # un poco más pausado
EDGE_PITCH = "-2Hz"
# Respaldo offline: voz MBROLA mexicana masculina (o "es-419" si no está)
ESPEAK_VOICE = "mb-mx2"
ESPEAK_FALLBACK_VOICE = "es-419"
ESPEAK_SPEED = 138       # palabras por minuto

SAMPLE_RATE = 44100

# --------------------------------------------------------------------------
# Guion: cada beat = una escena + (opcional) una frase de narración.
#   scene      -> nombre registrado en src/scenes/__init__.py
#   text       -> frase narrada (None = plano sin voz)
#   hold       -> duración fija si no hay texto
#   pad_before / pad_after -> silencio alrededor de la frase (s)
#   sfx        -> efectos extra: (nombre, instante, modo) modo "s" o "frac"
# Las escenas también declaran sus propios efectos sincronizados
# (pasos, cerrojo...) en su método cues().
# --------------------------------------------------------------------------
BEATS = [
    dict(scene="bedroom_wide", text="Es sábado, no hay clases.",
         pad_before=0.7, pad_after=0.6),
    dict(scene="street", text="Toño, tu compañero de piso, se fue a correr.",
         pad_before=0.2, pad_after=0.5, sfx=[("whoosh", 0.0, "s")]),
    dict(scene="phone", text=None, hold=1.7),
    dict(scene="wake", text="Y tú despertaste de muy buen humor.",
         pad_before=0.3, pad_after=0.5),
    dict(scene="surprise",
         text="Y por lo visto, no fuiste el único que despertó contento.",
         pad_before=0.2, pad_after=0.7),
    dict(scene="mirror", text="Te sonríes en el espejo.",
         pad_before=0.3, pad_after=0.7),
    dict(scene="living", text="No hay prisa y no hay nadie en casa.",
         pad_before=0.3, pad_after=0.6),
    dict(scene="door_lock",
         text="Así que decides tomarte un momento de privacidad.",
         pad_before=0.2, pad_after=0.9),
    dict(scene="outro", text="40 minutos.", subtitle=False,
         pad_before=0.5, pad_after=2.4, sfx=[("whoosh", 0.0, "s")]),
]

# Duración total deseada (s). Si la voz queda corta se reparten pausas extra;
# si queda larga se recortan pausas.
TARGET_MIN, TARGET_MAX = 30.0, 33.5

# --------------------------------------------------------------------------
# Mezcla
# --------------------------------------------------------------------------
MUSIC_BPM = 96
MUSIC_LEVEL_DB = -13.0     # música respecto a la voz (RMS)
MUSIC_DUCK_DB = -6.0       # reducción extra mientras hay voz
SFX_LEVEL_DB = -4.0
LOUDNESS_LUFS = -16.0      # normalización final con ffmpeg loudnorm
