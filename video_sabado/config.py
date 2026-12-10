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
GRADE_SATURATION = 0.85  # 1 = colores originales, <1 = más apagados
GRADE_CONTRAST = 1.12    # <1 = menos contraste
GRADE_LIFT = 0           # aclara un poco las sombras (0-255)
GRADE_WARMTH = 4         # tinte cálido suave
GRADE_EXPOSURE = 0.82    # <1 = imagen más oscura
GRADE_GAMMA = 1.15       # >1 = medios tonos más profundos
VIGNETTE = 0.32          # oscurecimiento de bordes
GRAIN = 3.0              # grano/textura (desv. típica, 0 = sin grano)
SAMPLES_3D = 16          # muestras de Eevee por fotograma (más = más limpio, más lento)   # la referencia no lleva subtítulos

# --------------------------------------------------------------------------
# Voz (TTS)
# --------------------------------------------------------------------------
# backend:
#   "clone"  -> voz A clonada por código (XTTS-v2, estilo CLONE_STYLE)
#   "file"   -> narración ya grabada (p. ej. la voz «Narrador Sábado» de
#               ElevenLabs); se corta sola en frases por las pausas.
#   "piper"  -> Sharvard (offline), "edge", "espeak" o "auto"
#               ("auto" = piper -> edge -> espeak, el primero que funcione)
TTS_BACKEND = "clone"
CLONE_STYLE = "natural"
CLONE_PYTHON = "/opt/xtts/bin/python"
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
BEATS_SHORT = [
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
TARGET_SHORT = (29.5, 30.5)

# --------------------------------------------------------------------------
# Historia larga (~5 min): continúa el sábado. `opts` se pasa a la escena.
# --------------------------------------------------------------------------
def _b(scene, text=None, hold=None, **opts):
    d = dict(scene=scene, text=text, pad_before=0.3, pad_after=0.6, opts=opts)
    if hold:
        d["hold"] = hold
    if scene == "card":
        d["subtitle"] = False
    return d


BEATS_LONG = BEATS_SHORT[:9] + [
    _b("outro", "40 minutos."),
    _b("bath_exit", "Sales del baño como nuevo, con el pelo todavía mojado y una sonrisa que no te cabe en la cara."),
    _b("kitchen", "Vas a la cocina. El refrigerador te recibe con su luz fría y casi nada adentro.", mode="fridge"),
    _b("fridge_inside", "Medio cartón de leche, dos huevos y un limón que lleva ahí desde el mes pasado."),
    _b("kitchen", "Decides que dos huevos son un desayuno digno de campeones.", mode="eggs"),
    _b("stove", "El aceite chisporrotea, el café se cuela despacio, y por un momento te sientes el chef de un restaurante elegante."),
    _b("stove", "Hasta que el olor a quemado te recuerda que no lo eres.", mode="burnt"),
    _b("eating", "Te comes los huevos un poco tostados de todos modos. Nadie tiene que saberlo."),
    _b("front_door", "En eso se abre la puerta. Es Toño, empapado de sudor y orgulloso de sus diez kilómetros."),
    _b("two_shot", "Te pregunta qué hiciste toda la mañana.", mode="ask"),
    _b("face", "Tú lo miras, sonríes y le dices: nada, descansar.", who="you"),
    _b("face", "Él entrecierra los ojos, como si supiera algo. Pero no dice nada.", who="tono"),
    _b("card", "Una hora después.", clock=True),
    _b("gaming", "Están los dos en el sofá, control en mano, jugando la revancha del fin de semana pasado."),
    _b("gaming", "Toño juega en serio. Tú juegas para molestarlo.", mode="faces"),
    _b("tv_game", "Y aun así, le ganas. Tres veces seguidas."),
    _b("face", "Toño jura que el control está roto.", who="tono", mood="mad"),
    _b("phone_msg", "Tu teléfono vibra. Es un mensaje de tu mamá: ¿Ya comiste bien, mijo?"),
    _b("phone_msg", "Le mandas una foto del desayuno. La que tomaste antes de que se quemara.", mode="photo"),
    _b("street_walk", "Por la tarde salen a comprar algo para la cena.", tint="afternoon"),
    _b("store", "En el súper, Toño llena el carrito de verduras. Tú, de papas fritas y galletas."),
    _b("store", "Discuten cinco minutos frente a los cereales, como si fuera una decisión de vida o muerte.", mode="cereal"),
    _b("street_walk", "Regresan cargando bolsas, riéndose de cualquier tontería.", tint="sunset", bags=True, back=True),
    _b("cook2", "Esta vez cocina Toño. Tú te encargas de lo más importante: poner música.", tint="sunset"),
    _b("cook2", "La cocina se llena de olor a ajo, a cebolla y a sábado.", tint="sunset", mode="smell"),
    _b("dinner", "Cenan en la mesa pequeña, esa que se tambalea cada vez que alguien se apoya.", tint="dusk"),
    _b("sunset_window", "Afuera, el cielo se pone naranja y la calle se queda tranquila."),
    _b("sunset_window", "Te quedas un rato en la ventana, sin pensar en tareas, ni en exámenes, ni en el lunes.", mode="you"),
    _b("living_night", "Toño se queda dormido en el sofá con la tele encendida.", tint="night"),
    _b("living_night", "Le pones una cobija encima. A veces, los compañeros de piso son casi familia.", tint="night", mode="blanket"),
    _b("bedroom_night", "Vuelves a tu cuarto. La cama está igual de desordenada que en la mañana.", tint="night"),
    _b("bed_night", "Te acuestas, miras el techo y piensas que fue un buen día.", tint="night"),
    _b("bed_night", "Nada especial. Nada urgente. Solo un sábado.", tint="night", mode="smile"),
    _b("phone_night", "Pones la alarma para mañana... y luego la quitas."),
    _b("bed_night", "Porque mañana es domingo.", tint="night", mode="sleep", pad_after_extra=2.5),
]

# --------------------------------------------------------------------------
# «¿Y si tu crush pudiera leer tus pensamientos?» (~5 min)
# --------------------------------------------------------------------------
def _t(bg, expr, text, content=None, who="you", **kw):
    return _b("think", text, bg=bg, expr=expr, content=content, who=who, **kw)


BEATS_CRUSH = [
    _b("wake", "Imagina que un día te despiertas y todo parece normal."),
    _b("news", "Hasta que lees las noticias en tu teléfono. Desde hoy, todo el mundo puede escuchar lo que piensan los demás."),
    _t("bedroom", "laugh", "Te ríes. Seguro es otra broma de internet.", bubble="Sí, claro."),
    _t("bedroom", "plain", "Te vistes y te prometes una sola cosa: hoy no vas a pensar nada raro.", bubble="Nada raro hoy."),
    _b("kitchen_tono", "En la cocina, piensas que ojalá Toño no se haya comido tu cereal."),
    _b("kitchen_tono", "Y Toño, sin levantar la vista, te responde: sí, me lo comí.", mode="reply"),
    _t("kitchen", "wide", "No era una broma.", content="bang"),
    _b("street_thoughts", "En la calle, todo el mundo piensa en voz alta. El señor del perro piensa en su almuerzo. La vecina piensa que va tarde."),
    _b("street_thoughts", "Y el perro solo piensa en una cosa: ardilla, ardilla, ardilla.", mode="dog"),
    _t("street", "panic", "Te pones los audífonos y caminas más rápido, como si eso ayudara.", content="notes"),
    _t("street", "worried", "Entonces recuerdas algo terrible."),
    _b("heart_card", "Hoy vas a ver a tu crush."),
    _b("class_wide", "Llegas al salón. Ella ya está ahí, sentada junto a la ventana, como siempre."),
    _b("crush_close", "La luz le da en el pelo y por un segundo se te olvida respirar."),
    _t("class", "dreamy", "Y tu cerebro, sin pedirte permiso, piensa: qué bonita.", content="heart", bubble="qué bonita"),
    _b("crush_turn", "Ella voltea despacio. Lo escuchó. Y todo el salón también."),
    _t("class", "panic", "Alguien al fondo se ríe. Tú solo quieres que te trague la tierra.", bubble="Tierra, trágame."),
    _b("class_sit", "Te sientas rápido. Tienes que pensar en otra cosa. En lo que sea.", mode="nothing"),
    _b("class_sit", "Y entonces, tu cerebro elige un elefante gigante", mode="elephant"),
    _b("class_sit", "Un elefante con sombrero. Bailando.", mode="hat"),
    _b("crush_laugh", "Ella se tapa la boca para no reírse, pero los hombros le tiemblan."),
    _b("board", "Por suerte empieza la clase de matemáticas. Piensas en números. Dos más dos, cuatro. Cuatro más cuatro, ocho."),
    _b("class_sit", "Ocho, como las veces que ensayaste frente al espejo cómo saludarla.", mode="rehearse"),
    _t("class", "wide", "El profesor te pregunta cuánto es ocho por ocho. Y tu mente responde, en voz alta: ella.", content="heart", bubble="¿ella?"),
    _b("crush_close", "Ella sonríe sin mirarte. Eso también lo escuchó.", mode="smile"),
    _b("card", "Cuarenta minutos después.", clock=True),
    _b("yard", "En el recreo te sientas con Toño. Él no piensa en nada. Literalmente en nada."),
    _t("yard", "envy", "Por primera vez en tu vida, envidias a Toño."),
    _b("yard", "Entonces ella camina hacia ti.", mode="approach"),
    _t("yard", "panic", "Pánico. Empiezas a cantar en tu mente la canción más ruidosa que conoces.", content="notes"),
    _b("yard", "Ella se detiene, inclina la cabeza y te pregunta: ¿esa canción también te gusta?", mode="ask"),
    _t("yard", "smile", "Resulta que sí. Es su canción favorita.", content="notes", who="crush"),
    _b("yard", "Hablan de música, de series, de cosas que no importan y que importan muchísimo.", mode="talk"),
    _b("yard", "Ella te confiesa que también ensaya frente al espejo antes de saludar a alguien.", mode="talk"),
    _b("yard", "Y por primera vez, lo que piensas y lo que dices es exactamente lo mismo.", mode="same"),
    _b("walk_together", "A la salida, caminan juntos hasta la esquina.", tint="afternoon"),
    _b("walk_together", "Pasan frente a la heladería y los dos piensan exactamente lo mismo: un helado.", tint="afternoon"),
    _b("walk_together", "Compran dos conos y caminan sin decir nada, porque no hace falta.", tint="afternoon"),
    _b("walk_together", "Tú piensas en tomarle la mano. Y te das cuenta, demasiado tarde, de que ella también lo escuchó.", mode="hand", tint="afternoon"),
    _b("hands", "Ella no dice nada. Solo te toma la mano primero."),
    _b("sunset_duo", "El cielo se pone naranja y tu cabeza, por fin, se queda en silencio."),
    _b("sunset_duo", "Bueno. Casi en silencio.", mode="fireworks"),
    _b("home_tono", "Llegas a casa flotando. Toño te mira desde el sofá.", tint="dusk"),
    _b("home_tono", "Y no necesita leer tu mente para saber lo que pasó.", mode="think", tint="dusk"),
    _b("home_tono", "Te lanza un cojín y te pregunta cómo se llama. Tú solo sonríes.", mode="think", tint="dusk"),
    _b("bed_think", "En la noche, miras el techo y no puedes dejar de pensar en ella.", tint="night"),
    _b("chat_crush", "Tu teléfono vibra. Es un mensaje de ella."),
    _b("chat_crush", "Dice: ya deja de pensar en mí, que no me dejas dormir.", mode="read"),
    _b("bed_night", "Sonríes como tonto en la oscuridad.", tint="night", mode="smile"),
    _b("tono_bed", "Y desde el otro cuarto, Toño grita: ¡yo tampoco!", tint="night", pad_after_extra=2.5),
]


# --------------------------------------------------------------------------
# «¿Qué pasaría si pudieras ver todo lo que hace tu crush?» (~5 min)
# --------------------------------------------------------------------------
def _s(mode, text, bg="bedroom", me="closed", **kw):
    return _b("split", text, mode=mode, bg=bg, me=me, **kw)


BEATS_SEE = [
    _b("wake", "Imagina que un día te despiertas y tienes un poder muy raro."),
    _t("bedroom", "wide", "Cada vez que cierras los ojos, puedes ver todo lo que hace tu crush. En vivo.", content="heart", bubble="EN VIVO"),
    _s("sleep", "Lo primero que ves es a ella, dormida, abrazando una almohada con forma de pan.", me="smile"),
    _s("alarm", "Suena su alarma. La apaga. Suena otra vez. La apaga otra vez. Cinco veces."),
    _s("alarm", "Tú te ríes. Resulta que tu crush también odia las mañanas.", me="laugh"),
    _s("breakfast", "Baja a desayunar, y su gato le roba el cereal sin ningún respeto.", bg="kitchen", me="smile"),
    _s("mirror", "Luego se para frente al espejo y practica una sonrisa. Una, dos, diez veces.", bg="kitchen"),
    _t("kitchen", "dreamy", "Y tú piensas que no necesita practicar nada.", content="heart"),
    _t("kitchen", "plain", "Toño entra a la cocina y te encuentra sonriendo con los ojos cerrados frente al cereal.", who="tono", speech="¿Estás bien?"),
    _t("kitchen", "smile", "Le dices que nunca has estado mejor.", speech="¡Mejor que nunca!"),
    _b("street_walk", "Caminas a la escuela con Toño, y chocas con cada poste porque vas con los ojos cerrados."),
    _s("dance", "Mientras tanto, ella camina con audífonos y baila cuando cree que nadie la ve.", bg="street", me="smile"),
    _s("dance", "Y baila horrible. Pero de una forma adorable.", bg="street", me="laugh"),
    _b("class_wide", "Llegas al salón. Ella ya está ahí, como si nada."),
    _b("crush_close", "Te saluda con la misma sonrisa que practicó diez veces.", mode="smile"),
    _t("class", "wide", "Y tú, que sabes todo lo que hizo esta mañana, solo alcanzas a decir: hola.", speech="Hola..."),
    _s("notebook", "En plena clase, cierras los ojos para verla. Está dibujando algo en su cuaderno.", bg="class"),
    _s("drawing", "Es un chico. Un chico de pelo rizado.", bg="class"),
    _t("class", "worried", "Un momento. Ese pelo te parece muy familiar.", content="bang"),
    _t("class", "panic", "¿Eres tú? No puede ser. Seguro es otro chico de pelo rizado.", bubble="¿Soy yo?"),
    _t("class", "plain", "El profesor te pregunta por qué duermes en su clase. Le dices que estabas meditando.", speech="Estaba meditando."),
    _b("card", "Cuarenta minutos después.", clock=True),
    _b("yard", "En el recreo le cuentas todo a Toño. Lo del poder, lo del gato y lo del dibujo."),
    _t("yard", "plain", "Toño te mira muy serio y dice: eso es muy raro, hermano.", who="tono", speech="Eso es muy raro, hermano."),
    _t("yard", "smile", "Pero luego sonríe y te dice: ya ve a hablarle.", who="tono", speech="Ya ve a hablarle."),
    _s("phone", "Cierras los ojos una última vez. Ella está sentada en el patio, mirando su teléfono.", bg="yard"),
    _s("photo", "Y en la pantalla hay una foto tuya.", bg="yard", me="wide"),
    _t("yard", "wide", "Tu corazón hace un ruido que seguro se escuchó en todo el patio.", content="heart"),
    _s("rehearse", "Y luego la ves practicar frente a la ventana: ¿vamos por un helado?", bg="yard", me="smile"),
    _t("yard", "dreamy", "Entonces entiendes. Ella también tiene miedo de hablarte.", content="heart"),
    _t("yard", "smile", "Y decides algo importante. Dejar de mirar, y empezar a hablar.", bubble="Abre los ojos."),
    _b("yard", "Te levantas, caminas hacia ella, y ella camina hacia ti al mismo tiempo.", mode="approach"),
    _t("yard", "smile", "Los dos dicen al mismo tiempo: ¿vamos por un helado?", who="crush", speech="¿Vamos por un helado?"),
    _t("yard", "laugh", "Se ríen tanto que se les olvida contestar."),
    _b("walk_together", "A la salida caminan juntos hasta la heladería.", tint="afternoon"),
    _b("walk_together", "Piensas en tomarle la mano, y esta vez no cierras los ojos para saber qué piensa ella.", mode="hand", tint="afternoon"),
    _b("hands", "Simplemente lo haces. Y ella aprieta tu mano de vuelta."),
    _b("sunset_duo", "Y te das cuenta de que verla de verdad es mucho mejor que verla con los ojos cerrados."),
    _b("sunset_duo", "Aunque tu cerebro, por dentro, sigue haciendo fuegos artificiales.", mode="fireworks"),
    _b("home_tono", "Llegas a casa y Toño te pregunta cómo te fue.", tint="dusk"),
    _b("home_tono", "No dices nada. La sonrisa lo dice todo.", mode="think", tint="dusk"),
    _b("bed_think", "En la noche, cierras los ojos por pura costumbre.", tint="night"),
    _s("night", "Y la ves a ella, en su cama, con los ojos cerrados, sonriendo.", me="smile", tint="night"),
    _t("bedroom", "wide", "Un momento. ¿Por qué ella también tiene los ojos cerrados?", content="bang", tint="night"),
    _b("chat_crush", "Tu teléfono vibra. Es un mensaje de ella."),
    _b("chat_crush", "Dice: tú también puedes verme, ¿verdad?", mode="read", lines=("Tú también puedes", "verme, ¿verdad? ❤")),
    _b("bed_night", "Te tapas la cara con la cobija y sonríes como tonto.", tint="night", mode="smile"),
    _b("tono_bed", "Y desde el otro cuarto, Toño grita: ¡y yo los veo a los dos!", tint="night", say="¡Y YO LOS VEO A LOS DOS!", size=22, pad_after_extra=2.5),
]

# Historia activa: "see", "crush" (~5 min), "long" (sábado, ~5 min) o "short" (30 s)
STORY = "see"
BEATS = {"see": BEATS_SEE, "crush": BEATS_CRUSH, "long": BEATS_LONG}.get(STORY, BEATS_SHORT)
TARGET_MIN, TARGET_MAX = (296.0, 304.0) if STORY in ("long", "crush", "see") else TARGET_SHORT
if STORY in ("crush", "see"):
    VOICE_DIR = BUILD / f"voice_{STORY}"
    FINAL_VIDEO = OUTPUT / f"{STORY}_5min.mp4"
FIT_MAX_EXTRA = 4.0       # máx. pausa extra por frase al ajustar la duración

# --------------------------------------------------------------------------
# Mezcla
# --------------------------------------------------------------------------
MUSIC_BPM = 96
MUSIC_LEVEL_DB = -13.0     # música respecto a la voz (RMS)
MUSIC_DUCK_DB = -6.0       # reducción extra mientras hay voz
SFX_LEVEL_DB = -4.0
LOUDNESS_LUFS = -16.0      # normalización final con ffmpeg loudnorm
