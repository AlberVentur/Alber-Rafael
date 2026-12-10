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
CROSSFADE = 0.0          # cortes secos como en la referencia (p. ej. 0.12 = fundido)
SHOW_SUBTITLES = False
ENGINE = "2d"           # "2d" (Pillow, rápido) o "3d" (Blender/Eevee, estilo referencia)
# Filtro de color del motor 2D (tonos apagados + textura sutil)
GRADE_SATURATION = 0.62  # 1 = colores originales, <1 = más apagados
GRADE_CONTRAST = 0.9     # <1 = menos contraste
GRADE_LIFT = 10          # aclara un poco las sombras (0-255)
GRADE_WARMTH = 4         # tinte cálido suave
VIGNETTE = 0.18          # oscurecimiento de bordes
GRAIN = 3.0              # grano/textura (desv. típica, 0 = sin grano)
SAMPLES_3D = 16          # muestras de Eevee por fotograma (más = más limpio, más lento)   # la referencia no lleva subtítulos

# --------------------------------------------------------------------------
# Voz (TTS)
# --------------------------------------------------------------------------
# backend:
#   "file"   -> narración ya grabada (p. ej. la voz «Narrador Sábado» de
#               ElevenLabs); se corta sola en frases por las pausas.
#   "piper"  -> Sharvard (offline), "edge", "espeak" o "auto"
#               ("auto" = piper -> edge -> espeak, el primero que funcione)
TTS_BACKEND = "file"
NARRATION_FILE = ROOT / "voces_elevenlabs" / "voz_A.mp3"
# ElevenLabs voice_id de «Narrador Sábado» (para regenerar el guion allí)
ELEVENLABS_VOICE_ID = "ISrMFVI9VdUazXk3XN1L"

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
         pad_before=0.6, pad_after=1.2),
    dict(scene="phone", text=None, hold=2.0),
    dict(scene="street", text="Toño, tu compañero de piso, se fue a correr.",
         pad_before=0.3, pad_after=0.6),
    dict(scene="wake", text="Y tú despertaste de muy buen humor.",
         pad_before=0.4, pad_after=0.6),
    dict(scene="surprise",
         text="Y por lo visto, no fuiste el único que despertó contento.",
         pad_before=0.2, pad_after=1.2),
    dict(scene="hallway", text=None, hold=1.9),
    dict(scene="mirror", text="Te sonríes en el espejo.",
         pad_before=0.3, pad_after=1.0),
    dict(scene="living", text="No hay prisa y no hay nadie en casa.",
         pad_before=0.3, pad_after=0.7),
    dict(scene="door_lock",
         text="Así que decides tomarte un momento de privacidad.",
         pad_before=0.2, pad_after=0.8),
    dict(scene="outro", text="40 minutos.", subtitle=False,
         pad_before=0.4, pad_after=2.2),
]

# Duración total deseada (s). Si la voz queda corta se reparten pausas extra;
# si queda larga se recortan pausas.
TARGET_MIN, TARGET_MAX = 29.5, 30.5

# --------------------------------------------------------------------------
# Mezcla
# --------------------------------------------------------------------------
MUSIC_BPM = 96
MUSIC_LEVEL_DB = -13.0     # música respecto a la voz (RMS)
MUSIC_DUCK_DB = -6.0       # reducción extra mientras hay voz
SFX_LEVEL_DB = -4.0
LOUDNESS_LUFS = -16.0      # normalización final con ffmpeg loudnorm
