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


# --------------------------------------------------------------------------
# «¿Y si tu crush te invitara a su casa a las 3 de la madrugada?» (~8 min)
# --------------------------------------------------------------------------
N = dict(tint="night")
M1 = [("her", "¿Estás despierto?")]
M2 = M1 + [("me", "Sí, ¿qué pasó?")]
M3 = M2 + [("her", "¿Puedes venir a mi casa? Ahora.")]
M4 = M3 + [("her", "Confía en mí. Y trae una cobija.")]

BEATS_NIGHT = [
    # Acto 1: el mensaje
    _b("bedroom_wide", "Son las dos y cincuenta y nueve de la madrugada. Todo el mundo duerme.", **N),
    _b("night_chat", "Bueno, casi todo el mundo. Porque tu teléfono acaba de vibrar.", mode="lock", time="2:59"),
    _b("wake", "Abres un ojo. Luego el otro.", **N),
    _b("night_chat", "Es un mensaje de tu crush. Dice: ¿estás despierto?", msgs=M1, time="2:59"),
    _t("bedroom", "panic", "Tu corazón se despierta antes que tú.", content="heart", bubble="¡¿ELLA?!", **N),
    _b("night_chat", "Escribes: sí. Lo borras. Escribes: un poco. Lo borras otra vez.", mode="typing", msgs=M1, time="3:00"),
    _b("night_chat", "Al final, mandas: sí, ¿qué pasó?", msgs=M2, time="3:00"),
    _b("night_chat", "Y ella responde: ¿puedes venir a mi casa? Ahora.", msgs=M3, time="3:01"),
    _b("card", "A las tres de la madrugada, ni más ni menos.", clock=True),
    _t("bedroom", "wide", "Tu cerebro hace un ruido extraño, como una computadora vieja.", bubble="¿A las 3?", **N),
    _t("bedroom", "panic", "¿Pasó algo? ¿Es una broma? ¿Es una prueba de amistad?", bubble="¿¿¿???", **N),
    _b("night_chat", "Ella escribe otra vez: confía en mí. Y trae una cobija.", msgs=M4, time="3:02"),
    _t("bedroom", "plain", "Una cobija. Eso no ayuda a entender absolutamente nada.", bubble="¿Una cobija?", **N),
    _t("bedroom", "smile", "Pero es ella. Así que le contestas: voy.", speech="¡Voy!", **N),
    # Acto 2: prepararse y salir
    _b("outfit", "Primero, la ropa. Te pruebas cinco camisas en dos minutos.", **N),
    _b("outfit", "Y terminas con la sudadera de siempre, porque es la que mejor te queda.", mode="final", **N),
    _b("mirror", "Te miras en el espejo y te arreglas el pelo, que no tiene arreglo.", **N),
    _b("sneak", "Luego viene la misión más difícil: salir sin despertar a Toño.", mode="tiptoe", **N),
    _b("sneak", "Das un paso, y el piso hace el crujido más fuerte de la historia.", mode="creak", **N),
    _b("sneak", "Toño se mueve, y dice dormido: no, mamá, el cereal es mío.", mode="mumble", **N),
    _b("sneak", "Respiras. Sigue dormido. Abres la puerta despacio, muy despacio, y sales.", mode="door", **N),
    # Acto 3: la calle de noche
    _b("night_street", "La calle está vacía. Solo hay faroles, grillos, y tú, caminando muy rápido.", mode="walk"),
    _b("night_street", "Cada sombra parece un monstruo. Cada bolsa de basura, también.", mode="shadow"),
    _b("night_street", "De pronto, un perro te ladra desde una reja, y corres los últimos cien metros.", mode="dog"),
    _b("house_front", "Llegas a su casa. Bueno, a la casa de al lado. Y tocas la ventana equivocada.", mode="wrong"),
    _b("house_front", "Un señor en pijama te mira con cara de muy pocos amigos.", mode="wrong2"),
    _t("street_night", "panic", "Le pides perdón y te vas, rojo como un tomate.", speech="¡Perdón, señor!"),
    _b("house_front", "La casa correcta tiene una sola luz encendida, en la ventana de arriba.", mode="arrive"),
    _b("house_front", "Y ahí está ella, saludándote con una linterna.", mode="window"),
    _b("house_front", "Baja y abre la puerta en pijama, con el pelo despeinado y una sonrisa enorme.", mode="door"),
    _t("backyard", "smile", "Te dice en voz bajita: viniste.", who="crush", speech="¡Viniste!"),
    _t("backyard", "smile", "Y tú, como si fuera lo más normal del mundo, le dices: claro.", speech="Claro."),
    # Acto 4: el patio y las estrellas
    _b("backyard", "Te lleva al patio de atrás. Hay cobijas en el pasto y un telescopio viejo.", mode="reveal"),
    _t("backyard", "wide", "Un telescopio. Ahora entiendes todavía menos.", bubble="¿Un telescopio?"),
    _t("backyard", "smile", "Ella te explica que hoy hay lluvia de estrellas, y que la mejor hora para verla es a las tres y diecisiete.", who="crush", speech="¡Lluvia de estrellas!"),
    _t("backyard", "smile", "Y que no quería verla sola, así que pensó en ti.", who="crush", speech="No quería verla sola."),
    _t("backyard", "dreamy", "Tu corazón da una vuelta completa.", content="heart"),
    _b("backyard", "En eso se abre la puerta de la cocina. Es su abuela, con dos tazas de chocolate caliente.", mode="abuela"),
    _b("abuela_close", "Te mira de arriba abajo y te pregunta: ¿tú eres el del pelo rizado?", mode="ask"),
    _t("backyard", "wide", "Ella se pone roja como un tomate y grita en susurro: abuela.", who="crush", speech="¡Abuelaaa!"),
    _b("abuela_close", "La abuela te guiña un ojo y se sienta en su silla, con su tejido. Ella también quiere ver las estrellas.", mode="wink"),
    _b("backyard", "Se acuestan en las cobijas. El pasto está frío, pero el chocolate está calientito.", mode="lying"),
    _b("backyard", "Hablan bajito de cosas raras. De si hay vida en otros planetas. De si los gatos sueñan.", mode="talk"),
    _b("backyard", "De qué harían si un día fueran invisibles.", mode="talk"),
    _b("backyard", "Ella se ríe tapándose la boca para no despertar a los vecinos.", mode="laugh"),
    _b("card", "Tres y diecisiete.", clock=True),
    _b("sky", "Y entonces, pasa la primera estrella.", mode="first"),
    _b("sky", "Luego otra. Y otra. Y de pronto, el cielo entero se llena de líneas de luz.", mode="many"),
    _b("backyard", "Los dos se quedan callados, con la boca abierta.", mode="amazed"),
    _b("backyard", "Ella te dice que pidas un deseo. Que no lo digas en voz alta, porque si no, no se cumple.", mode="wish"),
    _b("backyard", "Cierras los ojos. Y pides un deseo.", mode="closed"),
    _t("backyard", "dreamy", "No vamos a decir cuál fue. Pero ya te lo imaginas.", content="crush"),
    _b("backyard", "Cuando abres los ojos, la descubres mirándote. Y ella voltea rápido hacia el cielo.", mode="peek"),
    _b("backyard", "La abuela se quedó dormida, roncando bajito, con el tejido en las manos.", mode="closed"),
    _b("backyard", "Y entre estrella y estrella, sus manos se encuentran debajo de la cobija.", mode="hand"),
    _b("hands", "Ninguno de los dos dice nada. No hace falta.", **N),
    # Acto 5: el amanecer y la vuelta a casa
    _b("card", "Ya son las cinco de la mañana.", clock=True),
    _b("backyard", "El cielo empieza a ponerse azul clarito, y los pájaros empiezan a cantar.", mode="dawn"),
    _b("house_front", "Ella te acompaña hasta la puerta y te da las gracias por venir.", mode="goodbye"),
    _t("backyard", "smile", "Y te dice que fue la mejor noche de su vida.", who="crush", speech="La mejor noche."),
    _b("night_street", "Regresas caminando por la misma calle. Ya no hay monstruos. Solo faroles apagándose.", mode="dawn"),
    _b("night_street", "Hasta el perro de la reja te mueve la cola.", mode="dogfriendly"),
    _b("sneak", "Entras a tu casa en silencio. Misión cumplida.", mode="dawn", tint="dusk"),
    _t("living", "plain", "Hasta que prendes la luz, y ahí está Toño, sentado en el sofá, comiendo cereal.", who="tono", speech="Ajá…", tint="dusk"),
    _t("living", "envy", "Te pregunta dónde estabas a las tres de la mañana.", who="tono", speech="¿Dónde estabas?", tint="dusk"),
    _t("living", "smile", "Y le dices la verdad: viendo estrellas.", speech="Viendo estrellas.", tint="dusk"),
    _t("living", "envy", "Toño te mira, mira tu sonrisa, y dice: claro. Estrellas.", who="tono", speech="Claro. Estrellas.", tint="dusk"),
    _b("bed_think", "Te acuestas a las cinco y media, sin poder dejar de sonreír.", tint="dusk"),
    _b("night_chat", "Tu teléfono vibra otra vez. Es una foto de ella. Eres tú, dormido en la cobija, con la boca abierta.", mode="photo", msgs=[], time="5:41"),
    _b("night_chat", "Y abajo dice: roncas igual que mi abuela.", msgs=[("her", "Roncas igual que mi abuela ❤")], time="5:41"),
    _b("bed_night", "Te tapas la cara con la almohada y sonríes como tonto.", mode="smile", tint="dusk"),
    _b("tono_bed", "Y desde el otro cuarto, Toño grita: ¿y a mí nadie me invita a ver estrellas?",
       tint="dusk", say="¿Y A MÍ NADIE ME INVITA?", size=22, pad_after_extra=2.5),
]


# --------------------------------------------------------------------------
# «¿Y si le pidieras a tu crush que fuera tu novia en medio de una fiesta?» (~6 min)
# --------------------------------------------------------------------------
def _p(mode, text, **kw):
    return _b("party", text, mode=mode, **kw)


BEATS_PARTY = [
    # Acto 1: la decisión y el plan
    _t("bedroom", "smile", "Es viernes por la tarde. Y hoy tomaste la decisión más importante de tu vida.", bubble="Hoy es el día."),
    _b("heart_card", "Le vas a pedir a tu crush que sea tu novia."),
    _t("bedroom", "panic", "En la fiesta de cumpleaños de Valeria. En medio de la fiesta. Frente a todo el mundo.", bubble="¿Frente a todos?"),
    _t("kitchen", "smile", "Toño, que nunca ha tenido novia, se ofrece a ayudarte con el plan.", who="tono", speech="¡Yo te ayudo!"),
    _t("kitchen", "smile", "Él va a ser el DJ. Cuando ponga la canción favorita de ella, apaga las luces, y tú sacas un cartel.", who="tono", speech="Yo pongo la música."),
    _t("kitchen", "wide", "Un cartel. Te parece la idea más romántica y más peligrosa del mundo.", bubble="¿Un cartel?"),
    _b("sign_making", "Pasas toda la tarde haciéndolo. Cartulina, marcadores, y demasiada brillantina."),
    _b("sign", "Dice, en letras enormes: ¿quieres ser mi novia?", mode="clean"),
    _b("sign_making", "Terminas con brillantina en el pelo, en las cejas, y en lugares que no sabías que tenías.", mode="glitter"),
    _b("outfit", "Te pruebas cinco camisas, una detrás de otra, sin parar."),
    _b("outfit", "Y eliges la camisa azul, la que según tu mamá te hace ver muy guapo.", mode="final", shirt="#4f6f9a", pants="#3a4252"),
    _b("mirror", "Practicas frente al espejo. Hola. Me gustas. ¿Quieres ser mi novia? Veinte veces seguidas."),
    _t("bedroom", "worried", "Y a la vez número veinte, todavía te tiemblan las piernas."),
    # Acto 2: la fiesta
    _b("street_walk", "Por la noche, caminan juntos a la fiesta. Toño carga las bocinas. Tú cargas el cartel como si fuera un tesoro.", tint="dusk", bags=True),
    _p("arrive", "La casa de Valeria está llena. Hay luces de colores, música a todo volumen, y gente bailando por todos lados."),
    _p("dj", "Toño se instala en la mesa del DJ, se pone los audífonos, y te levanta el pulgar."),
    _p("search", "Tú escondes el cartel detrás del sofá, y la buscas con la mirada."),
    _p("find", "Y ahí está. Junto a la mesa de los bocadillos, riéndose con sus amigas."),
    _p("her_close", "Lleva un vestido rojo y unos tenis blancos. Y tú te olvidas de cómo se respira."),
    _p("wave", "Ella te ve, y te saluda con la mano. Tú le contestas con las dos, como si estuvieras aterrizando un avión."),
    # Acto 3: todo sale mal
    _p("spill", "De camino hacia ella, alguien te empuja, y un vaso entero de ponche de frutas cae sobre tu camisa."),
    _t("party", "wide", "Tu camisa azul, ahora es morada.", content="bang"),
    _b("sign", "Y lo peor de todo: también le cayó al cartel. Las letras se corrieron. Ahora dice: ¿quieres ser mi nov, y luego una mancha rosa.", mode="wet"),
    _t("party", "panic", "Pero ya no hay vuelta atrás, porque Toño acaba de poner la canción.", bubble="¡No, no, no!"),
    _p("wrong_song", "Solo que no es la canción favorita de ella. Es la canción del pollito. Y todo el mundo empieza a bailarla."),
    _p("dj_sorry", "Toño te mira desde la mesa con cara de perdón, y apaga las luces de todos modos."),
    _p("lights_off", "Todo se queda oscuro. Solo se ven ojos."),
    _p("mic", "Alguien prende una linterna, justo sobre ti. Estás parado arriba de una silla, con un micrófono que hace un ruido horrible."),
    _p("stare", "Cincuenta personas te miran. La música se detiene."),
    _t("party", "panic", "Tu cerebro te ofrece dos opciones: huir por la ventana, o hablar.", bubble="¿Huir o hablar?"),
    # Acto 4: el discurso
    _p("speech", "Levantas el cartel manchado, respiras hondo, y hablas."),
    _p("speech", "Le dices que no eres bueno con las palabras. Que se te traba la lengua cada vez que la ves."),
    _p("speech", "Que te ríes de sus chistes aunque no los entiendas. Y que el mejor momento de tu día es cuando te dice hola."),
    _p("ask", "Y le preguntas, con la voz temblando: ¿quieres ser mi novia?"),
    _p("silence", "Silencio total. Alguien al fondo tose. Y un grillo, que nadie sabe cómo entró, empieza a cantar."),
    _p("her_walk", "Ella camina hacia ti. La gente se hace a un lado para dejarla pasar."),
    _b("sign", "Y de su bolsa saca una hoja doblada. Una hoja que dice: ¿quieres ser mi novio?", mode="her"),
    _t("party", "wide", "Ella también lo tenía planeado. Para esta misma fiesta.", bubble="¡¿Ella también?!"),
    _t("party", "smile", "Y te dice, riéndose: me ganaste por dos minutos.", who="crush", speech="Me ganaste por dos minutos."),
    _t("party", "laugh", "Y los dos dicen que sí, al mismo tiempo.", speech="¡Sí!"),
    _p("cheer", "La fiesta explota. Todos aplauden, gritan, y alguien lanza confeti que nadie sabe de dónde sacó."),
    _p("dj_cry", "Toño, desde la mesa del DJ, llora de emoción mientras pone una canción lenta y romántica."),
    # Acto 5: el final
    _p("slow", "Bailan juntos. Tú le pisas los pies tres veces. A ella no le importa."),
    _p("slow", "Tu camisa sigue morada, el cartel sigue manchado, y nada de eso importa."),
    _b("walk_together", "A la salida, caminan juntos de la mano, bajo las estrellas.", tint="night"),
    _b("hands", "Ella te dice que va a guardar su hoja para siempre. Y tú vas a guardar tu cartel.", tint="night"),
    _b("bed_think", "Esa noche, en tu cama, todavía tienes brillantina en las cejas, y una sonrisa que no se quita.", tint="night"),
    _b("night_chat", "Tu teléfono vibra. Es ella. Dice: buenas noches, novio.", msgs=[("her", "Buenas noches, novio ❤")], time="1:12"),
    _b("bed_night", "Novio. Repites la palabra en voz bajita, como si fuera nueva.", mode="smile", tint="night"),
    _p("tono_mic", "Mientras tanto, en la fiesta, Toño toma el micrófono, y pregunta: ¿alguien quiere ser mi novia?"),
    _p("tono_silence", "Y el grillo vuelve a cantar.", pad_after_extra=2.5),
]

BEATS_SLEEPOVER = [
    # Acto 1: la invitación
    _t("bedroom", "plain", "Es sábado por la tarde, y estás acostado sin hacer absolutamente nada.", bubble="Qué aburrido."),
    _b("night_chat", "Hasta que tu teléfono vibra. Es un mensaje de tu crush.", mode="lock", time="5:12", day="sábado", preview="¿Quieres venir a mi…"),
    _b("night_chat", "Dice: ¿quieres venir a mi pijamada hoy en la noche?", msgs=[("her", "¿Quieres venir a mi pijamada hoy en la noche?")], time="5:12"),
    _t("bedroom", "panic", "Una pijamada. En su casa. Toda la noche. Tu cerebro deja de funcionar.", bubble="¿TODA la noche?"),
    _b("night_chat", "Y ella agrega: van a estar mis primas, mi mejor amiga y mi abuela haciendo panqueques.",
       msgs=[("her", "¿Quieres venir a mi pijamada hoy en la noche?"), ("her", "Van mis primas, mi mejor amiga y mi abuela")], time="5:13"),
    _t("bedroom", "laugh", "Respiras otra vez. Es una pijamada de verdad, con abuela y todo.", bubble="Ah, menos mal."),
    _b("night_chat", "Escribes rápido, antes de arrepentirte: ¡claro que sí, allí estaré!",
       msgs=[("her", "Van mis primas, mi mejor amiga y mi abuela"), ("me", "¡Claro que sí! Allí estaré.")], time="5:14"),
    # Acto 2: la pijama
    _t("bedroom", "worried", "Pero entonces te das cuenta de un problema muy serio. ¿Qué te vas a poner?", bubble="¿Pijama?"),
    _b("pajama", "Buscas en todo tu armario, y solo tienes una pijama. Es verde. Y es de dinosaurio.", mode="reveal"),
    _t("kitchen", "smile", "Toño te ve con ella en la mano y te dice: llévala con orgullo, hermano.", who="tono", speech="Con orgullo, hermano."),
    _t("kitchen", "smile", "Dice que a las chicas les gustan los hombres que no tienen miedo de ser ellos mismos.", who="tono", speech="Confía en mí."),
    _t("kitchen", "worried", "Toño nunca ha tenido novia. Pero no tienes otra opción, así que la guardas en la mochila.", bubble="Ni modo."),
    # Acto 3: la llegada
    _b("night_street", "A las siete en punto, caminas hasta su casa con tu almohada bajo el brazo.", mode="walk", tint="dusk"),
    _b("house_front", "Tocas el timbre. Y ella abre la puerta, ya en pijama, con una sonrisa enorme.", mode="door", tint="dusk"),
    _b("sleepover", "Te lleva a la sala, donde ya hay un fuerte de cobijas gigante con foquitos de colores.", mode="arrive", tint="dusk"),
    _b("sleepover", "Sus dos primas y su mejor amiga te miran de arriba a abajo, en completo silencio.", mode="judge", tint="dusk"),
    _b("sleepover", "Hasta que la prima más pequeña dice muy seria: está bien, puedes pasar.", mode="pasa", tint="dusk"),
    _b("abuela_close", "Y la abuela sale de la cocina y te pregunta: ¿tú eres el muchacho del que tanto habla mi nieta?",
       bg="sleepover", say="¿Tú eres el muchacho del que habla mi nieta?", size=21, tint="dusk"),
    _b("sleepover", "Tu crush se tapa la cara con un cojín. Las primas no paran de reírse.", mode="giggle", tint="dusk"),
    # Acto 4: el dinosaurio
    _b("pajama", "Llega la hora de ponerse la pijama. Te miras en el espejo del baño. Eres un dinosaurio.", mode="mirror"),
    _b("sleepover", "Sales del baño, y la sala entera se queda en silencio total.", mode="dino_enter", tint="dusk"),
    _b("sleepover", "Hasta que ella se levanta y grita: ¡qué bonita! Y te enseña sus calcetines… también de dinosaurio.", mode="dino_love", tint="dusk"),
    _t("sleepover", "laugh", "Toño tenía razón. Por primera vez en la historia, Toño tenía razón.", outfit="dino", bubble="¡Gracias, Toño!", tint="dusk"),
    # Acto 5: la noche
    _b("sleepover", "Ponen una película de terror. Ella se sienta justo a tu lado, compartiendo las palomitas.", mode="movie", tint="night"),
    _b("sleepover", "En la parte más fea, todas gritan, y ella te agarra del brazo sin pensarlo.", mode="scream", tint="night"),
    _t("sleepover", "dreamy", "No ves nada más de la película. Solo piensas en que todavía no te ha soltado.", outfit="dino", content="heart", tint="night"),
    _b("sleepover", "Después, sin ningún aviso, empieza la guerra de almohadas. Todas contra el dinosaurio.", mode="pillow", tint="dusk"),
    _b("sleepover", "Una almohada se rompe, y terminas cubierto de plumas, como un pollito gigante.", mode="feathers", tint="dusk"),
    _b("sleepover", "Luego se sientan en círculo para jugar verdad o reto.", mode="truth", tint="dusk"),
    _b("sleepover", "Su mejor amiga te mira con una sonrisa peligrosa y te pregunta: ¿verdad o reto?", mode="truth_ask", tint="dusk"),
    _t("sleepover", "panic", "Si dices verdad, te van a preguntar quién te gusta. Y ella está sentada ahí mismo.", outfit="dino", bubble="Reto. ¡Reto!", tint="dusk"),
    _b("sleepover", "El reto es cantar una canción de amor, usando un cepillo como micrófono.", mode="sing", tint="dusk"),
    _b("sleepover", "Cantas horrible, pero con todo el corazón. Y al final, la abuela aplaude desde la cocina.", mode="clap", tint="dusk"),
    # Acto 6: medianoche
    _b("card", "Ya es medianoche."),
    _b("sleepover", "Apagan las luces. La mejor amiga cuenta historias de miedo con una linterna.", mode="flashlight", tint="night"),
    _b("sleepover", "Hacen sombras en la pared. Un perro, un pájaro, y algo que nadie logra adivinar.", mode="shadows", tint="night"),
    _b("sleepover", "Una por una, todas se van quedando dormidas. La amiga ronca como un tractor.", mode="snore", tint="night"),
    _b("fort", "Y solo quedan ustedes dos, despiertos, dentro del fuerte de cobijas, hablando en voz baja.", mode="talk", tint="night"),
    _b("fort", "De sus miedos, de sus sueños, y de qué dinosaurio serían si pudieran elegir.", mode="talk", tint="night"),
    _b("fort", "Ella dice que sería un triceratops, porque son tiernos pero nadie se mete con ellos.", mode="trice", tint="night"),
    _b("fort", "Y tú le dices: cualquiera, mientras esté cerca de ti.", mode="near", tint="night"),
    _b("fort", "Ella no dice nada. Solo sonríe, y apoya la cabeza en tu hombro.", mode="lean", tint="night"),
    _b("fort", "Y así, sin darse cuenta, los dos se quedan dormidos.", mode="sleep", tint="night"),
    # Acto 7: la mañana
    _b("card", "Y así, llegó la mañana siguiente."),
    _b("sleepover", "Te despierta un flash. La abuela les tomó una foto a los dos dormidos en el fuerte.", mode="morning"),
    _b("night_chat", "Y ya la mandó al grupo de la familia. Con tres corazones.", mode="photo", time="8:02",
       msgs=[("her", "Abuela: ¡Qué bonitos los dos!")]),
    _b("sleepover", "En el desayuno hay panqueques en forma de corazón. A ti te tocan tres. A los demás, solo uno.", mode="breakfast"),
    _b("sleepover", "Las primas se dan cuenta y empiezan a cantar: ¡son novios, son novios!", mode="tease"),
    _b("house_front", "En la puerta, ella te despide y te dice que eres el mejor dinosaurio del mundo.", mode="goodbye"),
    _b("night_street", "Caminas a casa con plumas en el pelo, oliendo a panqueques, y con la sonrisa más grande de tu vida.", mode="dawn"),
    _t("living", "smile", "Y cuando abres la puerta, Toño te está esperando, en pijama, con su almohada, y te pregunta: ¿a qué hora empieza la próxima?",
       who="tono", speech="¿Y la próxima pijamada?", pad_after_extra=2.5),
]


BEATS_PHOTOS = [
    # Acto 1: la primera foto
    _b("bed_phone", "Son las once de la noche. Estás en tu cama, mirando el techo, sin una gota de sueño.", mode="wait", clock="10:59", tint="night"),
    _b("photo_chat", "Y de repente, tu teléfono vibra. Es tu crush. Y te mandó una foto.", mode="lock", time="11:00"),
    _t("bedroom", "panic", "Una foto. A las once de la noche. Tu corazón late tan fuerte que casi despierta a Toño.", bubble="¿Una FOTO?", tint="night"),
    _b("photo_chat", "La abres con los ojos medio cerrados, por si acaso. Y es… la luna.", kind="moon", time="11:00"),
    _b("photo_full", "Una luna enorme, redonda y brillante. Y abajo, un mensaje: mira qué bonita está la luna hoy.", kind="moon",
       caption="Mira qué bonita está la luna hoy"),
    _b("bed_phone", "Te quedas sonriendo como tonto. De todas las personas del mundo, le mandó la luna a ti.", mode="smile", tint="night"),
    _b("shoot", "Quieres responder con algo igual de bonito. Así que vas a tu ventana, y le tomas una foto a la luna.", mode="window", tint="night"),
    _b("photo_full", "Pero tu teléfono es viejo. La foto sale como una mancha blanca y borrosa. Parece un huevo frito.", kind="my_moon"),
    _b("photo_chat", "No sabes qué más hacer, así que se la mandas igual, y escribes: la mía salió un poquito diferente.",
       kind="my_moon", who="me", caption="La mía salió un poquito diferente", time="11:04"),
    _b("photo_chat", "Ella responde: jajaja, parece un huevo frito. Y tú te ríes solo, en la oscuridad.",
       msgs=[("me", "La mía salió un poquito diferente"), ("her", "Jajaja parece un huevo frito")], time="11:05"),
    _b("bed_phone", "Esa noche te duermes con el teléfono en la mano, y con la sonrisa todavía puesta.", mode="sleep", tint="night"),
    # Acto 2: el ritual
    _b("card", "A la noche siguiente."),
    _b("bed_phone", "Son las once otra vez. Y sin darte cuenta, ya estás mirando el teléfono, esperando.", mode="check", clock="10:59", tint="night"),
    _b("photo_chat", "Y a las once en punto, el teléfono vibra otra vez. Es otra foto de ella.", mode="lock", time="11:00", day="martes"),
    _b("photo_full", "Esta vez es su gato, Michi, con un gorrito de cumpleaños y cara de odiar su vida.", kind="cat_hat"),
    _b("photo_chat", "Dice: hoy Michi cumple tres años, y no quiere celebrar con nadie.", kind="cat_hat", caption="Michi cumple 3 y no quiere fiesta", time="11:00"),
    _b("bed_phone", "Te ríes tan fuerte que tienes que taparte la boca con la almohada.", mode="laugh", tint="night"),
    _b("shoot", "Y le respondes con lo único interesante que hay en tu casa a esa hora: tu cena. Una sopa instantánea.", mode="noodles", tint="night"),
    _b("photo_full", "Ella dice que es la sopa más triste que ha visto en su vida. Y que mañana te va a mandar algo mejor.", kind="noodles"),
    _b("card", "Y así fue como empezó todo."),
    _b("photo_full", "Cada noche, a las once, llega una foto. Los panqueques que le salieron quemados.", kind="pancakes"),
    _b("photo_full", "Una selfie con mascarilla verde, una toalla en la cabeza, y pepinos en los ojos.", kind="mask"),
    _b("photo_full", "La lluvia golpeando su ventana, en una noche de tormenta.", kind="rain"),
    _b("photo_full", "Un dibujo que hizo en la clase de matemáticas, en vez de poner atención. Y el dibujo… eres tú.", kind="drawing"),
    _t("bedroom", "dreamy", "Ahora pasas el día entero esperando que lleguen las once. Las clases se te hacen eternas.", content="heart"),
    _t("kitchen", "smile", "Toño empieza a sospechar, porque a las once menos cinco ya estás acostado, y peinado.", who="tono", speech="¿Peinado para dormir?", tint="night"),
    _t("kitchen", "worried", "Le dices que no es nada, que solo tienes mucho sueño. Toño no te cree ni un poquito.", bubble="No es nada.", tint="night"),
    # Acto 3: la selfie
    _b("shoot", "Una noche decides que te toca mandar algo más valiente. Una selfie.", mode="selfie", tint="night"),
    _b("shoot", "Te tomas veintitrés fotos. En todas sales con cara rara. Pero en la número veinticuatro, por fin, sales bien.", mode="retakes", tint="night"),
    _b("photo_full", "La mandas. Y solo después te das cuenta: atrás, en la puerta, está Toño. Con mascarilla verde y una toalla en la cabeza.", kind="tono_bomb"),
    _t("bedroom", "panic", "Quieres borrarla, pero ya es demasiado tarde. Abajo dice: visto.", bubble="¡NOOO!", tint="night"),
    _b("photo_chat", "Ella responde: ¿quién es él? Salúdalo de mi parte. Dice que tiene la piel muy bonita.",
       kind="tono_bomb", who="me", msgs=[("her", "¿Quién es él? Jajaja salúdalo")], time="11:02"),
    _t("kitchen", "laugh", "Al día siguiente, Toño está orgullosísimo. Dice que es su primera vez en el teléfono de una chica.", who="tono", speech="¡Soy famoso!"),
    # Acto 4: la noche sin foto
    _b("card", "Pero un jueves…"),
    _b("bed_phone", "Son las once. Las once y cinco. Las once y media. Y no llega nada.", mode="worried", clock="11:30", tint="night"),
    _b("photo_chat", "Revisas el teléfono cada dos minutos. Lo apagas y lo vuelves a prender. Revisas si tienes señal.", mode="none", time="11:47"),
    _t("bedroom", "worried", "Empiezas a pensar lo peor. ¿Se aburrió de ti? ¿Fue culpa de Toño? ¿Fue la sopa triste?", bubble="¿Hice algo mal?", tint="night"),
    _b("photo_chat", "Al final le escribes, solo para saber: ¿todo bien? Y el mensaje se queda ahí, sin leer.",
       msgs=[("me", "¿Todo bien?")], unread=True, time="11:58"),
    _b("bed_phone", "Esa noche casi no duermes. El techo de tu cuarto nunca había sido tan aburrido.", mode="worried", clock="2:14", tint="night"),
    _t("class", "smile", "Al día siguiente, en la escuela, ella llega corriendo a buscarte antes de que suene el timbre.", who="crush", speech="¡Perdón, perdón!"),
    _t("class", "smile", "Te explica que su teléfono se le cayó al lavamanos, y que se apagó para siempre.", who="crush", speech="¡Se cayó al agua!"),
    _t("class", "smile", "Y que lo peor no fue perder el teléfono. Lo peor fue no poder mandarte tu foto de las once.", who="crush", speech="No pude mandarte tu foto."),
    _t("class", "dreamy", "Tu foto. Dijo tu foto. Como si las once de la noche ya fueran solo de ustedes dos.", content="heart"),
    _b("bed_phone", "Esa noche, a las once en punto, tu teléfono vibra. Es un número que no conoces.", mode="check", clock="11:00", tint="night"),
    _b("photo_full", "Es una foto borrosa, con un dedo gigante tapando la mitad. Viene del teléfono de su abuela.", kind="abuela"),
    _b("photo_chat", "Abajo dice: soy yo. Mi abuela me prestó su teléfono, pero no sé usar esta cámara.",
       kind="abuela", caption="Soy yo, con el cel de mi abuela", name="Desconocido", time="11:00"),
    _b("bed_phone", "Y te das cuenta de que le pidió el teléfono a su abuela, solo para no fallarte.", mode="smile", tint="night"),
    # Acto 5: la invitación
    _b("card", "Una semana después."),
    _b("photo_chat", "Esa noche, la foto llega un minuto antes de las once. Eso nunca había pasado.", mode="lock", time="10:59", day="sábado"),
    _b("photo_full", "Es ella, sosteniendo una hoja de papel. Escribió con marcador: ¿mañana vemos la luna juntos, en persona?", kind="sign"),
    _t("bedroom", "panic", "Lees la pregunta cinco veces, para estar seguro de que no estás soñando.", bubble="¿EN PERSONA?", tint="night"),
    _b("photo_chat", "Escribes: sí. Lo borras, porque parece muy poquito. Y al final mandas: sí, sí, mil veces sí.",
       msgs=[("me", "Sí, sí, mil veces sí")], time="10:59"),
    _t("kitchen", "smile", "Al día siguiente, Toño te ayuda a arreglarte. Te presta su perfume, y su mascarilla verde.", who="tono", speech="Para la piel bonita."),
    _b("night_street", "A las diez y media caminas hacia su casa, con galletas y dos chocolates calientes.", mode="walk", tint="night"),
    _b("backyard", "Ella te espera en su patio, con cobijas en el pasto. Y con Michi, que obviamente no quería venir.", mode="reveal"),
    _b("backyard", "Se acuestan a mirar el cielo. La luna está enorme. Más grande y más bonita que en cualquier foto.", mode="lying"),
    _b("backyard", "Hablan bajito de todas las fotos. Del huevo frito, de la sopa triste, y del dedo de la abuela.", mode="talk"),
    _b("backyard", "Ella se ríe tanto que tiene que taparse la boca para no despertar a los vecinos.", mode="laugh"),
    _t("backyard", "smile", "Ella dice que la luna se ve mucho mejor así, en persona.", who="crush", speech="Se ve mejor en persona."),
    _t("backyard", "smile", "Y tú le dices que no sabes, porque no has estado mirando la luna.", speech="No estaba mirando la luna."),
    _b("backyard", "Ella se queda callada, y despacito, te toma de la mano.", mode="hand"),
    _b("photo_full", "Y se toman su primera foto juntos, con la luna atrás. Y esta vez, la foto no sale borrosa.", kind="both"),
    # Final
    _b("photo_chat", "Esa noche, a las once en punto, llega una foto. Es la de ustedes dos. Y abajo dice: mi foto favorita.",
       kind="both", caption="Mi foto favorita ❤", time="11:00"),
    _b("bed_phone", "La pones de fondo de pantalla. Y te duermes mirándola.", mode="sleep", tint="night"),
    _b("photo_chat", "Y justo cuando cierras los ojos, el teléfono vuelve a vibrar. Es Toño, desde el cuarto de al lado.",
       mode="lock", who="tono", name="Toño", preview="Te envió una foto", time="11:03", day="domingo"),
    _b("photo_full", "Una selfie con mascarilla verde, pepinos en los ojos, y un mensaje: ¿y a mí nadie me manda fotos?",
       kind="tono_mask", caption="¿Y a mí nadie me manda fotos?", pad_after_extra=2.5),
]


BEATS_NEIGHBOR = [
    # Acto 1: la mudanza
    _t("bedroom", "plain", "Es domingo por la mañana. Hace tres años que la casa de al lado está vacía, y nadie la quiere comprar.", bubble="Otro domingo más."),
    _b("moving", "Pero hoy, un camión de mudanza enorme se estaciona justo enfrente de esa casa.", mode="truck"),
    _b("moving", "Te asomas por la ventana, escondido detrás de la cortina, como un espía de película.", mode="peek"),
    _b("moving", "Primero bajan cajas. Muchas cajas. Una que dice cocina, otra que dice libros, y otra que dice ropa.", mode="truck"),
    _b("moving", "Y entonces, de la parte de atrás del coche, baja ella. Con una caja que dice peluches.", mode="her_out"),
    _t("houses", "panic", "Tu crush. La chica más bonita de toda la escuela. Se está mudando a la casa de al lado.", bubble="¿¡ELLA!?"),
    _b("moving", "Ella levanta la mirada, justo hacia tu ventana, y te saluda con la mano.", mode="wave"),
    _b("moving", "Y tú, en lugar de saludar como una persona normal, te tiras al suelo.", mode="duck"),
    _t("kitchen", "laugh", "Toño, que lo vio todo desde la cocina, se ríe tanto que se le sale el café por la nariz.", who="tono", speech="¡Te tiraste al piso!"),
    _t("kitchen", "smile", "Cuando se calma, te dice que no seas cobarde. Que salgas a ayudarle con las cajas.", who="tono", speech="¡Ve a ayudar!"),
    _t("kitchen", "worried", "Ayudar. Con las cajas. Enfrente de ella. Con estos brazos de fideo.", bubble="¿Con estos brazos?"),
    # Acto 2: las cajas
    _b("moving", "Sales con tu mejor sonrisa, y le preguntas si necesita ayuda. Ella sonríe y te da una caja.", mode="help"),
    _b("moving", "La caja dice libros. Pesa como un refrigerador. Pero tú la cargas como si fuera una almohada.", mode="heavy"),
    _b("moving", "Y a mitad del camino, la caja se rompe. De adentro salen volando… cómics.", mode="box_fall"),
    _t("houses", "wide", "Y no cualquier cómic. Los mismos cómics que tú coleccionas desde los diez años.", bubble="¿Son míos?"),
    _t("houses", "smile", "Ella se pone roja, y te pregunta casi en susurro: ¿a ti también te gustan?", who="crush", speech="¿También te gustan?"),
    _t("houses", "dreamy", "Le dices que tienes la colección completa. Y por primera vez, ella te mira como si fueras interesante.", content="heart"),
    _b("moving", "En eso, su perro Toby sale corriendo de la casa, cruza el jardín, y se mete directo a la tuya.", mode="dog"),
    _t("kitchen", "panic", "Lo encuentran en la cocina, comiéndose el sándwich que Toño había dejado en la mesa.", who="tono", speech="¡Mi sándwich!"),
    _t("houses", "laugh", "Ella se ríe tanto que se tiene que sentar en el piso. Y tú decides que es el mejor domingo de tu vida.", who="crush", speech="¡Jajaja!"),
    # Acto 3: las ventanas
    _b("card", "Esa misma noche."),
    _b("windows", "Abres la cortina de tu cuarto. Y descubres algo que te cambia la vida para siempre.", mode="discover"),
    _b("windows", "Tu ventana queda justo enfrente de la ventana de su cuarto. A tres metros de distancia.", mode="discover"),
    _b("windows", "Ella también abre su cortina. Se miran. Y los dos cierran la cortina al mismo tiempo.", mode="close"),
    _t("bedroom", "panic", "Tres metros. Vas a pasar el resto de tu vida a tres metros de ella.", bubble="¡TRES METROS!", tint="night"),
    _b("windows", "Cinco minutos después, ella abre otra vez, y pega una hoja en el vidrio. Dice: hola, vecino.", mode="sign", her="Hola,|vecino :)"),
    _b("windows", "Buscas un cuaderno y un marcador, y le escribes con tu mejor letra: bienvenida al barrio.",
       mode="sign", her="Hola,|vecino :)", me="¡Bienvenida|al barrio!"),
    _b("windows", "Ella escribe: ¿cuál es tu cómic favorito? Y ahí empieza todo.", mode="sign", her="¿Tu cómic|favorito?"),
    _b("windows", "Se pasan la noche entera hablando con hojas de papel, hasta que se te acaba el cuaderno.", mode="signs"),
    _b("windows", "A la una de la mañana, ella escribe: buenas noches, vecino. Y apaga la luz.", mode="light_off", her="Buenas noches,|vecino"),
    _b("bed_night", "Te acuestas, y te quedas mirando el techo con una sonrisa que no te cabe en la cara.", mode="smile", tint="night"),
    # Acto 4: ser vecinos
    _b("card", "Las semanas siguientes."),
    _b("walk_together", "Ahora caminan juntos a la escuela todas las mañanas. Porque, claro, van por el mismo camino.", tint="afternoon"),
    _b("walk_together", "Ella te presta sus cómics, y tú le prestas los tuyos. Y los dos fingen que es solo por los cómics.", tint="afternoon"),
    _b("fence", "En las tardes, platican por encima de la cerca del jardín, hasta que se mete el sol.", mode="talk"),
    _b("fence", "Y Toby, el perro, decide que eres su juguete favorito. Te persigue cada vez que sales al jardín.", mode="dog"),
    _b("windows", "Una noche, construyen un teléfono con dos vasos y un hilo, de ventana a ventana.", mode="cups"),
    _b("windows", "No se escucha casi nada. Pero ninguno de los dos lo quiere admitir.", mode="cups_talk"),
    _t("kitchen", "smile", "Toño te recuerda que existen los teléfonos de verdad. Tú le dices que eso no es romántico.", who="tono", speech="Existe el celular, ¿eh?"),
    _t("kitchen", "worried", "Toño dice que tampoco es romántico gritar ¿qué? doce veces por un vaso. Y tiene razón.", bubble="¿Qué? ¿QUÉ?"),
    # Acto 5: la hoja misteriosa
    _b("card", "Pero un viernes…"),
    _b("windows", "Ella pega una hoja en su ventana que dice: tengo que contarte algo.", mode="sign", her="Tengo que|contarte algo"),
    _t("bedroom", "panic", "Se te congela la sangre. ¿Se va a mudar otra vez? ¿Tiene novio? ¿Toby se comió otra cosa de Toño?", bubble="¿Qué hice?", tint="night"),
    _b("windows", "Ella voltea la hoja. Del otro lado dice: mañana hay una fiesta en el barrio. ¿Vas conmigo?",
       mode="sign", her="Fiesta del barrio|mañana.|¿Vas conmigo?", ),
    _t("bedroom", "dreamy", "Contigo. Escribió conmigo. Con ella. Juntos. A una fiesta.", content="heart", tint="night"),
    _b("windows", "Escribes sí, en letras tan grandes que seguramente se ven desde la calle.", mode="sign", me="¡SÍ!", size=60,
       her="Fiesta del barrio|mañana.|¿Vas conmigo?"),
    _t("kitchen", "smile", "Al día siguiente, Toño te presta su camisa buena, y te da un consejo: no bailes.", who="tono", speech="Tú no bailes."),
    _t("kitchen", "worried", "Le preguntas por qué. Y él solo te mira, con mucha lástima.", bubble="¿Por qué?"),
    # Acto 6: la fiesta
    _b("card", "La fiesta del barrio."),
    _b("fence", "La calle entera está llena de luces, comida, y vecinos que bailan muy mal.", mode="party"),
    _b("fence", "Ella llega con un vestido nuevo y el pelo suelto. Y tú te olvidas de cómo se habla.", mode="party"),
    _b("fence", "Toño se roba el micrófono, y canta una canción romántica. Muy fuerte, y muy desafinado.", mode="sing"),
    _b("fence", "Y en medio de la canción, ella te toma de la mano, y te jala a bailar.", mode="dance"),
    _t("houses_night", "panic", "Toño tenía razón. Bailas peor que todos los vecinos juntos.", bubble="¡Auxilio!"),
    _t("houses_night", "smile", "Pero ella dice que eres el mejor bailarín de todo el barrio. Y se ríe contigo, no de ti.", who="crush", speech="¡Eres el mejor!"),
    _b("moving", "Al final de la noche, la acompañas hasta su puerta. Que está a once pasos de la tuya. Los contaste.", mode="doorstep"),
    _b("moving", "Ella te dice: gracias por ser el mejor vecino del mundo. Y te da un beso en la mejilla.", mode="kiss"),
    _b("moving", "Y entra corriendo a su casa, antes de que puedas decir nada.", mode="run_in"),
    _t("houses_night", "dreamy", "Te quedas parado en la banqueta un buen rato. Tocándote la mejilla, como un tonto.", content="fireworks"),
    # Final
    _b("windows", "Subes a tu cuarto. Y en su ventana ya hay una hoja esperándote. Dice: ¿mañana caminamos juntos?",
       mode="sign", her="¿Mañana|caminamos|juntos?"),
    _b("windows", "Tú le respondes: mañana, y todos los días.", mode="sign", her="¿Mañana|caminamos|juntos?", me="Mañana y|todos los días"),
    _b("windows", "Y en ese momento, en la ventana de tu cuarto, aparece Toño con una hoja que dice: yo también quiero una vecina.",
       mode="tono", pad_after_extra=2.5),
]


BEATS_LASTMAN = [
    _b("wake", "Imagina que un día te despiertas, y el mundo está demasiado silencioso. Ni un claxon, ni un grito, nada."),
    _t("kitchen", "worried", "Vas a la cocina a buscar a Toño. Pero Toño no está. Solo su taza de café, todavía caliente.", bubble="¿Toño?"),
    _b("tv_show", "Prendes la tele, y en las noticias dicen algo imposible.", mode="news", headline="¿Dónde están los hombres?"),
    _b("tv_show", "Todos los hombres del planeta desaparecieron durante la noche. Todos, menos uno.", mode="news", headline="Solo queda UN hombre en la Tierra"),
    _t("kitchen", "panic", "Y ese uno… eres tú.", bubble="¿¡YO!?"),
    _b("crowd", "Sales a la calle. Y miles de mujeres voltean a verte, al mismo tiempo.", mode="stare"),
    _b("crowd", "La calle entera se queda en silencio. Hasta los pájaros dejan de cantar.", mode="silence"),
    _b("crowd", "Y de repente, todas sacan su teléfono para tomarte una foto, como si fueras un panda en el zoológico.", mode="photos"),
    _b("crowd", "Tú corres. Y ellas corren detrás de ti. No para hacerte daño, sino porque nadie quiere quedarse sin su foto.", mode="chase"),
    _b("crowd", "Te escondes detrás de un bote de basura, y piensas que esto no se parece en nada a lo que imaginabas.", mode="hide"),
    _b("card", "Una semana después."),
    _b("crowd", "Ahora hay una fila de tres cuadras enfrente de tu casa. Y todas dicen que necesitan un favor.", mode="line"),
    _b("favors", "Una señora te pide que le abras un frasco de pepinillos. Lo intentas con todas tus fuerzas. Y al final, lo abre ella.", mode="jar"),
    _b("favors", "Otra te pide que mates una araña. Pero tú le tienes más miedo que ella, y terminas gritando más fuerte.", mode="spider"),
    _b("favors", "Y una abuelita te pide que la ayudes con las bolsas del súper. Tú cargas dos. Ella carga cinco.", mode="bags"),
    _t("kitchen", "smile", "Y entonces lo entiendes. Ellas pueden hacer todo solas. Solo querían conocer al último hombre del mundo.", bubble="Ah, era eso."),
    _b("tv_show", "Te invitan a todos los programas de la tele. Te preguntan tu color favorito, tu comida favorita, y si roncas.", mode="interview"),
    _b("statue", "Hasta te hacen una estatua en el parque. Aunque el escultor te puso muchos más músculos de los que tienes.", mode="reveal"),
    _b("statue", "La gente se toma fotos con la estatua. Y nadie te reconoce cuando pasas al lado.", mode="compare"),
    _t("park", "dreamy", "Por un rato, te sientes como una estrella de cine.", content="fireworks"),
    _b("card", "Pero después de un mes…"),
    _b("crowd", "Te empiezas a sentir solo. Rodeado de gente, pero solo.", mode="sad"),
    _t("living", "worried", "No tienes con quién ver el fútbol. Ni quién te robe la comida del refrigerador.", bubble="Qué silencio."),
    _t("living", "worried", "Extrañas a Toño. Extrañas hasta sus ronquidos, y sus chistes malos.", bubble="Te extraño, Toño."),
    _b("park", "Una tarde, te sientas solo en un banco del parque, sin ganas de nada.", mode="alone"),
    _b("park", "Y alguien se sienta a tu lado. Es tu crush.", mode="sit"),
    _t("park", "smile", "Ella es la única que no te pide una foto. Solo te pregunta: ¿y tú cómo estás?", who="crush", speech="¿Y tú cómo estás?"),
    _t("park", "dreamy", "Es la primera vez en un mes que alguien te pregunta eso. Y casi te pones a llorar.", content="heart"),
    _b("park", "Hablan de todo. De la escuela, de sus series, de lo raro que está el mundo.", mode="talk"),
    _b("park", "Y ella te trata como a una persona normal. No como al último hombre de la Tierra.", mode="laugh"),
    _b("sunset_duo", "Y te das cuenta de algo: no importa ser el único. Lo que importa es que alguien te vea de verdad."),
    _t("park", "smile", "Ella te pregunta: si mañana vuelven todos los hombres, ¿me vas a seguir hablando?", who="crush", speech="¿Me seguirás hablando?"),
    _t("park", "smile", "Y tú le dices: aunque vuelvan mil millones.", speech="Aunque vuelvan mil millones."),
    _b("card", "A la mañana siguiente."),
    _b("wake", "Te despiertas, y escuchas un ruido muy familiar en la cocina. Alguien está masticando cereal."),
    _b("kitchen_tono", "Es Toño. Comiéndose tu cereal, como si nada hubiera pasado."),
    _t("kitchen", "smile", "Y te cuenta que tuvo un sueño rarísimo: que todos los hombres desaparecían, menos tú.", who="tono", speech="¡Qué sueño tan raro!"),
    _b("chat_crush", "En tu teléfono hay un mensaje de tu crush. Dice: ya volvieron todos. ¿Sigue en pie lo de aunque vuelvan mil millones?",
       mode="read", lines=("Ya volvieron todos.", "¿Sigue en pie lo de", "mil millones? ❤")),
    _t("kitchen", "smile", "Toño lee el mensaje por encima de tu hombro, y pregunta muy ofendido: ¿y a mí nadie me hizo una estatua?",
       who="tono", speech="¿Y mi estatua?", pad_after_extra=2.5),
]


BEATS_ALONE = [
    _t("bedroom", "plain", "Es sábado por la tarde. Estás acostado, viendo videos de gatos, sin hacer nada importante.", bubble="Qué aburrido."),
    _b("night_chat", "Y de repente, tu teléfono vibra. Es un mensaje de tu crush.", mode="lock", time="7:42", day="sábado",
       preview="Estoy sola en casa…"),
    _b("night_chat", "Dice, así nada más: estoy sola en casa.", msgs=[("her", "Estoy sola en casa…")], time="7:42"),
    _t("bedroom", "panic", "Tu cerebro se apaga. Se reinicia. Y se vuelve a apagar.", bubble="¿¡QUÉ!?"),
    _t("bedroom", "worried", "¿Por qué te lo dice a ti? ¿Qué se supone que respondas? ¿Existe una respuesta correcta para eso?", bubble="¿Y ahora qué?"),
    _t("kitchen", "smile", "Corres a preguntarle a Toño. Él te dice muy serio que respondas algo tranquilo, misterioso, elegante.", who="tono", speech="Sé elegante."),
    _b("night_chat", "Escribes: ah, qué bien. Lo borras. Escribes: ¿y? Lo borras otra vez, con vergüenza.", mode="typing",
       msgs=[("her", "Estoy sola en casa…")], time="7:43", drafts=["Ah, qué bien", "¿Y?", "Ok…"]),
    _b("night_chat", "Pero antes de que mandes nada, ella escribe otra vez: se fue la luz, y escucho ruidos en la cocina.",
       msgs=[("her", "Estoy sola en casa…"), ("her", "Se fue la luz y escucho ruidos")], time="7:44"),
    _b("night_chat", "Y luego: ¿puedes venir? Tengo mucho miedo.",
       msgs=[("her", "Se fue la luz y escucho ruidos"), ("her", "¿Puedes venir? Tengo miedo")], time="7:44"),
    _t("bedroom", "wide", "Ah. Era eso. Ella no necesita a alguien elegante. Necesita un héroe.", bubble="¡Voy para allá!"),
    _t("kitchen", "smile", "Agarras una linterna. Y Toño te da su arma más poderosa: su sartén favorita.", who="tono", speech="Llévate la sartén."),
    _b("night_street", "Corres a su casa en la oscuridad, con una linterna en una mano, y una sartén en la otra.", mode="walk", tint="night"),
    _b("house_front", "Ella abre la puerta toda despeinada, con los ojos enormes, y te abraza del puro susto que tiene.", mode="door", tint="night"),
    # Acto 2: la casa oscura
    _b("dark_house", "Entran juntos a la casa. Está todo oscuro. Ella camina detrás de ti, agarrada de tu camisa.", mode="enter"),
    _b("dark_house", "Revisas la sala con la linterna. El sofá, la ventana, las cortinas. Nada.", mode="search"),
    _b("dark_house", "Y entonces, se escucha otra vez. Un crac muy fuerte, que viene de la cocina.", mode="noise"),
    _t("bedroom", "panic", "Tú también tienes miedo. Muchísimo miedo. Pero no se lo puedes decir. Eres el héroe.", bubble="Soy el héroe…", tint="night"),
    _b("dark_house", "El ruido viene de un mueble de la cocina. Que se mueve solo.", mode="cabinet"),
    _b("dark_house", "Levantas la sartén, cuentas hasta tres, y abres la puerta de golpe.", mode="cabinet"),
    _b("dark_house", "Y de adentro sale… su gato, Michi. Con una bolsa de papas en la boca.", mode="reveal"),
    _t("kitchen", "laugh", "Ella se ríe tanto que se le salen las lágrimas. Y tú también, de puros nervios.", who="crush", speech="¡Era Michi!"),
    _b("dark_house", "Y justo en ese momento, regresa la luz.", mode="lights"),
    # Acto 3: la tarde juntos
    _t("living", "smile", "Ella te pide que te quedes hasta que lleguen sus papás. Por si Michi ataca otra vez.", who="crush", speech="¿Te quedas un rato?"),
    _b("cook_mess", "Deciden cocinar espagueti. Ninguno de los dos sabe cocinar. Y eso se nota muy rápido.", mode="cook"),
    _b("cook_mess", "El agua hierve demasiado, la salsa explota, y los fideos terminan pegados en el techo.", mode="fly"),
    _b("cook_mess", "Y tú terminas con salsa en la cara, en el pelo, y en lugares que no sabías que tenías.", mode="sauce"),
    _b("cook_mess", "Pero al final se sientan a comer. Está horrible. Y es la mejor cena de tu vida.", mode="eat"),
    _b("board_game", "Después juegan un juego de mesa en el piso de la sala.", mode="play"),
    _b("board_game", "Ella te gana cinco veces seguidas. Y celebra cada victoria como si fuera un mundial.", mode="win"),
    _t("living", "dreamy", "Y en algún momento te das cuenta de que ya no tienes nada de miedo. Ni ella tampoco.", content="heart"),
    # Acto 4: los papás
    _b("dad_door", "Y entonces, se abre la puerta. Son sus papás. Y su papá es enorme.", mode="arrive"),
    _b("dad_door", "Te mira de arriba a abajo. Y después mira la sartén que todavía tienes en la mano.", mode="arrive"),
    _t("living", "panic", "Le explicas todo muy rápido: la luz, los ruidos, el mueble, el gato y las papas.", bubble="¡Fue el gato!"),
    _b("dad_door", "Su papá se queda callado. Y luego se ríe tan fuerte que tiemblan las ventanas.", mode="laugh"),
    _b("dad_door", "Te da las gracias por cuidar a su hija. Y te invita a cenar el domingo. Él va a cocinar, por suerte.", mode="invite"),
    # Final
    _b("night_street", "Caminas a casa con salsa en el pelo, la sartén en la mano, y una sonrisa enorme.", mode="walk", tint="night"),
    _b("night_chat", "Te llega un mensaje de ella: gracias por ser mi héroe. Y por la peor cena del mundo.",
       msgs=[("her", "Gracias por ser mi héroe ❤"), ("her", "Y por la peor cena del mundo jaja")], time="10:15"),
    _t("kitchen", "smile", "Y cuando llegas, Toño te está esperando en la puerta. Pero no pregunta por ella.", who="tono", speech="¿Y mi sartén?"),
    _t("kitchen", "laugh", "Pregunta por su sartén. Y le dices que ahora es la sartén de un héroe.", speech="Es la sartén de un héroe.", pad_after_extra=2.5),
]


BEATS_STUDY = [
    # Acto 1: el mensaje
    _t("bedroom", "plain", "Es viernes por la tarde. Estás en tu cuarto, en pijama, comiendo cereal directo de la caja.", bubble="Qué vida."),
    _b("night_chat", "Y de repente, tu teléfono vibra. Es un mensaje de tu crush.", mode="lock", time="4:12", day="viernes",
       preview="¿Vienes a mi casa?"),
    _b("night_chat", "Te escribe: ¿quieres venir a mi casa?", msgs=[("her", "¿Quieres venir a mi casa?")], time="4:12"),
    _t("bedroom", "panic", "Tu corazón se detiene. Y tu cerebro empieza a imaginar cosas. Cosas que no debería imaginar.", bubble="¿¡A SU CASA!?"),
    _b("night_chat", "Y luego manda otro mensaje: a estudiar. Con una carita guiñando el ojo.",
       msgs=[("her", "¿Quieres venir a mi casa?"), ("her", "A estudiar ;)")], time="4:13"),
    _t("bedroom", "worried", "Estudiar. ¿Estudiar de verdad? ¿O estudiar… entre comillas?", bubble="¿Estudiar o «estudiar»?"),
    _b("night_chat", "Escribes: claro, mi amor. Lo borras de inmediato. Escribes: ok. Demasiado frío. También lo borras.", mode="typing",
       msgs=[("her", "A estudiar ;)")], time="4:14", drafts=["Claro mi amor", "Ok", "Va"]),
    _b("night_chat", "Al final mandas: va, voy para allá. Y te arrepientes de la coma durante diez minutos.",
       msgs=[("her", "A estudiar ;)"), ("me", "Va, voy para allá")], time="4:20"),
    # Acto 2: la preparación
    _t("kitchen", "smile", "Corres a pedirle consejo a Toño. Él te mira muy serio, y te dice que nadie estudia un viernes.", who="tono", speech="Nadie estudia un viernes."),
    _t("kitchen", "smile", "Que eso es una cita disfrazada. Y que tienes que ir preparado.", who="tono", speech="Es una cita disfrazada."),
    _b("outfit", "Te pruebas cinco camisas. Todas te quedan mal. O eso crees tú.", tint="afternoon"),
    _t("bedroom", "wide", "Te echas tanto perfume, que el perro de la vecina estornuda desde la otra calle.", bubble="¿Es mucho perfume?"),
    _t("street", "smile", "Caminas a su casa practicando frases, como si fueras el protagonista de una película.", bubble="Hola… ¿estudiamos?"),
    _b("study_door", "Llegas. Tocas el timbre. Y el corazón te late en las orejas.", mode="ring"),
    _b("study_door", "Pero no abre ella. Abre su mamá. Que te mira de arriba a abajo, huele el perfume, y levanta una ceja.", mode="mom"),
    _b("study_door", "Entonces aparece ella, con el pelo recogido y una sonrisa, y te jala de la mano hacia adentro.", mode="her"),
    # Acto 3: estudiando
    _b("study_room", "Te lleva a su cuarto. El corazón te late tan fuerte que seguro ella lo puede escuchar.", mode="arrive"),
    _b("study_room", "Y entonces lo ves. En el escritorio hay una montaña de libros. Matemáticas. Química. Historia.", mode="books"),
    _t("bedroom", "laugh", "Ella sonríe y te dice: mañana es el examen final, y no entiendo nada.", who="crush", speech="¡Mañana es el examen!"),
    _t("bedroom", "wide", "Ah. Era eso. Era estudiar. Estudiar estudiar. Sin comillas.", bubble="Sin comillas…"),
    _b("study_room", "Se sientan juntos en el escritorio. Ella abre el libro de matemáticas. Tú no ves los números. La ves a ella.", mode="sit"),
    _b("notebook", "Primera pregunta: un tren sale a las tres de la tarde. ¿A qué hora llega? Tú ni sabes a qué hora llegaste tú.", mode="math",
       lines=["1) Un tren sale a las 3:00…", "   ¿a qué hora llega?", "   x = ???"]),
    _b("study_room", "Ella se acerca para ver tu cuaderno. Mucho. Demasiado. Puedes oler su champú de fresa.", mode="close"),
    _t("bedroom", "panic", "Tu cerebro entra en pantalla azul. Error del sistema. Reinicio necesario.", bubble="Respira…"),
    _b("study_room", "Y justo en ese momento se abre la puerta. Es su mamá, con galletas. Y con cara de detective.", mode="door"),
    _b("study_room", "Deja las galletas. Deja la puerta abierta. Bien abierta. Y se va diciendo: la puerta se queda así.", mode="door"),
    _b("study_room", "Tú intentas concentrarte. Le explicas las fracciones con una pizza. Y ella, por fin, entiende.", mode="explain"),
    _b("study_room", "Ella grita: ¡lo entendí! Y te abraza tan rápido, que se te cae el lápiz.", mode="cheer"),
    _b("study_room", "Los dos se agachan a recoger el borrador al mismo tiempo. Y sus manos se tocan.", mode="eraser"),
    _t("bedroom", "dreamy", "Por un segundo, todo se queda en silencio. Como en las películas.", content="heart"),
    _b("study_room", "Hasta que escuchas una risita. Su hermanito está debajo de la cama, grabándolo todo con su tablet.", mode="brother"),
    _b("notebook", "Siguen con química. Ella pregunta: ¿qué pasa cuando dos elementos se juntan?", mode="chem",
       lines=["Química:", "¿Qué pasa cuando dos", "elementos se juntan?"]),
    _b("study_room", "Y tú te pones rojo como un tomate. Sale humo de tu cabeza.", mode="chem"),
    _t("bedroom", "panic", "Le contestas gritando: ¡se forma un compuesto! ¡Eso pasa! ¡Solo eso!", bubble="¡UN COMPUESTO!"),
    _t("bedroom", "laugh", "Ella se ríe de ti. Sabe perfectamente lo que estabas pensando. Pero no dice nada.", who="crush", speech="Ajá… un compuesto."),
    # Acto 4: el atardecer
    _b("study_room", "Pasan las horas. Afuera se pone el sol. Y ella, de tanto estudiar, se queda dormida en tu hombro.", mode="sleep"),
    _t("bedroom", "panic", "Tú te conviertes en estatua. No respiras. No parpadeas. Se te duerme el brazo, y no te importa.", bubble="No te muevas.", tint="sunset"),
    _b("study_room", "Y claro, justo en ese momento pasa su mamá. Tú le pones cara de: yo no hice nada.", mode="mom2"),
    _b("study_room", "Ella se despierta, se limpia la baba, y se ríe con muchísima vergüenza.", mode="wake"),
    _b("study_room", "Antes de que te vayas, escribe algo en la última hoja de tu cuaderno. Y lo cierra rapidísimo.", mode="write"),
    _b("study_door", "Te despide en la puerta y te dice: no lo leas hasta que llegues a tu casa.", mode="bye", say="¡No lo leas todavía!"),
    _t("street", "smile", "Y obviamente, lo lees en la primera esquina que encuentras.", bubble="No aguanto.", tint="sunset"),
    _b("notebook", "Dice: gracias por ayudarme. La próxima vez… sin libros. Y un guiño.", mode="note",
       lines=["Gracias por ayudarme :)", "La próxima vez…", "sin libros ;)"]),
    _t("street", "panic", "Te quedas congelado en medio de la calle. ¿Sin libros? ¿Qué significa sin libros?", bubble="¿¡SIN LIBROS!?", tint="sunset"),
    _t("kitchen", "smile", "Llegas a tu casa. Toño lee la nota y te dice: significa que es una cita, genio.", who="tono", speech="Es una cita, genio."),
    # Final
    _t("class", "laugh", "El lunes, ella sale del examen corriendo hacia ti. Sacó un diez.", who="crush", speech="¡Saqué un 10!"),
    _b("night_chat", "Esa noche te escribe: ¿el viernes vamos al cine? Esta vez sin estudiar.",
       msgs=[("her", "¿El viernes vamos al cine?"), ("her", "Esta vez sin estudiar ;)")], time="9:30", day="lunes"),
    _t("bedroom", "laugh", "Y tú le respondes en cero coma un segundo. Sin borrar nada. Y sin miedo a la coma.", bubble="¡Sí, claro!", pad_after_extra=2.5),
]


def _k(who, expr, text, bg="night", **kw):
    """Primer plano con los personajes altos (TallTalk)."""
    return _b("talk", text, who=who, expr=expr, bg=bg, **kw)


def W(scene, **o):
    return (scene, o)


def C(who, expr="plain", bg="tent", **o):
    """Primer plano con el fondo desenfocado."""
    return ("talk", dict(who=who, expr=expr, bg=bg, blur=True, **o))


def T(who, expr, bg="tent", **o):
    return ("talk", dict(who=who, expr=expr, bg=bg, **o))


def G(name, **o):
    return ("g_" + name, o)


def _m(text, *shots, cuts=None, tags=(), **kw):
    """Una frase dividida en varias tomas rápidas (estilo shorts) con etiquetas."""
    n = len(shots)
    cuts = cuts or [i / n for i in range(n)]
    return _b("multi", text, shots=[(c, s, o) for c, (s, o) in zip(cuts, shots)], tags=list(tags), **kw)


BEATS_TENT = [
    # ---------------- Gancho
    _m("Son las dos de la mañana. Y estás atrapado en la tienda de campaña de tu crush.",
       G("clock", time="2:00", sub="DE LA MAÑANA"), W("tent_in", mode="hook"), C("her", "plain"),
       tags=[("2:00 AM", "p", "tl", 0.34), ("ATRAPADO", "d", "ml", 0.45), ("TU CRUSH", "p", "tr", 0.67)], pad_before=0.1),
    _m("Afuera hay una tormenta horrible. Y el cierre de la tienda está completamente trabado.",
       W("camp_night", mode="storm"), W("tent_in", mode="zip"),
       tags=[("TORMENTA", "p", "tl", 0.05), ("¡TRABADO!", "y", "tr", 0.55)]),
    _m("Y de repente, una luz. Es la linterna del profesor, revisando tienda por tienda.",
       W("tent_in", mode="flash"), G("map", path="patrol"), C("profe", "smirk", bg="night", look=(1, 0)),
       tags=[("UNA LUZ", "p", "tl", 0.05), ("LA PATRULLA", "p", "tl", 0.34), ("EL PROFE", "p", "tr", 0.67)]),
    _m("Ella te mira a diez centímetros de tu cara, y te susurra: si te encuentra aquí, nos matan a los dos.",
       C("her", "wide"), T("her", "wide", speech="Si te ve, nos matan…"),
       tags=[("10 CM", "y", "tr", 0.05)]),
    _m("Tienes tres segundos para esconderte. Y solo hay un lugar posible.",
       G("clock", time="0:03", sub="PARA ESCONDERTE"), C("you", "panic"),
       tags=[("3 SEGUNDOS", "p", "tl", 0.5)]),
    _m("Pero espera. ¿Cómo llegaste hasta aquí? Quédate hasta el final, porque lo que descubres al final, nadie se lo esperaba.",
       C("you", "worried"), G("card", text="¿CÓMO PASÓ ESTO?", sub="3 DÍAS ANTES", color="#7a4ab8"),
       tags=[("ESPERA…", "d", "tl", 0.05)]),
    # ---------------- Acto 1: el viaje
    _m("Todo empezó el viernes. Viaje de campamento con toda la escuela. Tres días en el bosque.",
       W("camp_day", mode="arrive"), W("bus_in", mode="seat"),
       tags=[("VIERNES", "p", "tl", 0.05), ("3 DÍAS", "d", "ml", 0.2), ("EL AUTOBÚS", "p", "tl", 0.5)]),
    _m("En el autobús, el único asiento libre es junto a ella. Y te sientas tan rígido que pareces un robot.",
       W("bus_in", mode="seat"), C("you", "wide", bg="bus"),
       tags=[("EL ÚNICO ASIENTO", "p", "tl", 0.05), ("MODO ROBOT", "y", "tr", 0.5)]),
    _m("Ella te ofrece un audífono para escuchar su música. Y es una canción de amor. Obviamente.",
       T("her", "smile", bg="bus", speech="¿Quieres escuchar?"), C("you", "dreamy", bg="bus"),
       tags=[("CANCIÓN DE AMOR", "p", "tr", 0.55)]),
    _m("Pasas las tres horas del viaje sin mover la cabeza. Para no despeinarte.",
       W("bus_in", mode="seat"), T("you", "dreamy", bg="bus", bubble="No te muevas."),
       tags=[("3 HORAS", "p", "tl", 0.05)]),
    _m("Llegan al bosque. Hay un lago, árboles enormes, y cero señal en el teléfono.",
       W("camp_day", mode="arrive"), G("map", path="none"),
       tags=[("EL CAMPAMENTO", "p", "tl", 0.05), ("0 SEÑAL", "y", "tr", 0.3)]),
    _m("El profesor Ramírez reúne a todos y grita las reglas. Regla número uno: los chicos no entran a las tiendas de las chicas.",
       T("profe", "smile", bg="day", speech="¡Regla número uno!"),
       G("rule", title="REGLA N.º 1", lines=["Los chicos NO entran", "a las tiendas", "de las chicas."], stamp="PROHIBIDO"),
       tags=[("PROFE RAMÍREZ", "p", "tl", 0.05)]),
    _m("Y avisa que va a revisar las tiendas cada noche. Personalmente. Con su linterna.",
       C("profe", "smirk", bg="day"), T("profe", "smirk", bg="day", speech="Yo reviso. Con linterna."),
       tags=[("CADA NOCHE", "d", "tl", 0.05)]),
    _m("Toño y tú arman su tienda. Bueno, Toño la arma. Tú lees las instrucciones al revés.",
       W("camp_day", mode="tents"), C("you", "worried", bg="day"),
       tags=[("TOÑO", "p", "tl", 0.05), ("AL REVÉS", "y", "tr", 0.5)]),
    _m("La tienda se cae tres veces. Y a la cuarta, se cae encima del profesor.",
       W("camp_day", mode="collapse"), C("profe", "wide", bg="day"),
       tags=[("INTENTO 4", "p", "tl", 0.05), ("UPS", "y", "tr", 0.6)]),
    _m("Mientras tanto, ella y sus amigas arman la suya en diez minutos, con foquitos de colores y todo.",
       W("camp_day", mode="girls"), C("her", "smirk", bg="day"),
       tags=[("10 MINUTOS", "p", "tl", 0.05), ("CON FOQUITOS", "d", "ml", 0.2)]),
    _m("Ella pasa a tu lado, se ríe, y te dice que si quieres, te enseña a armar una tienda de verdad.",
       C("her", "laugh", bg="day"), T("her", "smirk", bg="day", speech="¿Quieres que te enseñe?")),
    _m("Toño te mira con los ojos enormes. Eso, según Toño, es una invitación.",
       C("tono", "wide", bg="day"), T("tono", "wide", bg="day", speech="¡Es una invitación!"),
       tags=[("SEGÚN TOÑO", "d", "tl", 0.05)]),
    # ---------------- Acto 2: la fogata
    _m("En la noche hacen una fogata. Todos cantan, asan bombones, y cuentan historias de terror.",
       W("camp_night", mode="fire"), C("tono", "laugh", bg="night"),
       tags=[("LA FOGATA", "p", "tl", 0.05)]),
    _m("Ella se sienta junto a ti. Tan cerca, que sus hombros se tocan cada vez que se ríe.",
       W("camp_night", mode="fire"), C("her", "laugh", bg="night"), C("you", "wide", bg="night"),
       tags=[("JUNTO A TI", "p", "tl", 0.05), ("MUY CERCA", "y", "tr", 0.67)]),
    _m("Tú intentas asar un bombón para ella, como todo un caballero. Y se te prende fuego.",
       C("you", "smile", bg="night"), W("camp_night", mode="mallow"),
       tags=[("UN CABALLERO", "d", "tl", 0.05), ("¡FUEGO!", "y", "tr", 0.65)]),
    _m("Ella se ríe tanto, que se le sale un ronquido. Y es lo más bonito que has escuchado en tu vida.",
       T("her", "laugh", speech="¡Jajaja!"), C("you", "dreamy", bg="night"),
       tags=[("*RONQUIDO*", "y", "tl", 0.2)]),
    _m("Entonces Toño cuenta una historia de terror. Sobre un oso que entra a las tiendas en la noche.",
       W("camp_night", mode="story"), T("tono", "wide", speech="Y el oso entró…"),
       tags=[("EL OSO", "p", "tl", 0.05)]),
    _m("Ella te agarra del brazo. Fuerte. Y no te suelta en toda la historia. Tú solo piensas: sigue, Toño. No pares.",
       C("her", "worried", bg="night"), T("you", "dreamy", bubble="No pares, Toño."),
       tags=[("TE AGARRA", "p", "tl", 0.05)]),
    _m("A las diez, el profesor apaga la fogata, y manda a todos a dormir. Cada uno a su tienda.",
       G("clock", time="10:00", sub="A DORMIR"), W("camp_night", mode="patrol"),
       tags=[("CADA UNO A SU TIENDA", "d", "tl", 0.4)]),
    # ---------------- Acto 3: el error
    _m("Pero a la una de la mañana te despiertas. Tomaste demasiado chocolate caliente. Necesitas ir al baño.",
       G("clock", time="1:00", sub="DE LA MAÑANA"), W("tent_in", mode="boys"), C("you", "panic", bg="night"),
       tags=[("TU TIENDA", "p", "tl", 0.34), ("EL BAÑO", "y", "tr", 0.67)]),
    _m("Sales de la tienda. Está oscurísimo. Y Toño ronca tan fuerte, que espanta a los grillos.",
       W("camp_night", mode="walk"), C("tono", "laugh", bg="night"),
       tags=[("OSCURÍSIMO", "p", "tl", 0.05), ("ZZZ", "d", "tr", 0.5)]),
    _m("Caminas al baño con la linterna del celular. Cada ruido del bosque te parece un oso.",
       G("map", path="you"), W("camp_night", mode="walk"),
       tags=[("¿UN OSO?", "y", "tr", 0.55)]),
    _m("Y de regreso, empieza a llover. Fuerte. Muy fuerte. Corres hacia tu tienda sin ver nada.",
       W("camp_night", mode="rain"), C("you", "panic", bg="night", rain=True),
       tags=[("LLUVIA", "p", "tl", 0.05), ("SIN VER NADA", "d", "tr", 0.5)]),
    _m("Abres el cierre, entras de un salto, y lo cierras rápido. Estás empapado. Pero a salvo.",
       W("camp_night", mode="wrong"), C("you", "smile", bg="tent"),
       tags=[("¡ZIP!", "y", "tr", 0.3), ("A SALVO…", "d", "tl", 0.55)]),
    _m("Hasta que prendes la linterna. Y ves foquitos de colores. Un peluche gigante. Y a ella, mirándote con los ojos enormes.",
       W("tent_in", mode="reveal"), C("her", "wide"), C("you", "panic"),
       tags=[("¿FOQUITOS?", "d", "tl", 0.05), ("ELLA", "p", "tr", 0.34), ("¡¡¿QUÉ?!!", "y", "tc", 0.67)]),
    _m("Esta no es tu tienda. Esta definitivamente no es tu tienda.",
       G("map", path="you"), T("you", "panic", bubble="¡NO ES MI TIENDA!"),
       tags=[("SU TIENDA", "p", "tl", 0.05)]),
    _m("Ella te susurra: ¿qué haces aquí? Y tú solo dices: me equivoqué de tienda. Lo juro.",
       T("her", "wide", speech="¿¡Qué haces aquí!?"), C("you", "panic"),
       tags=[("LO JURO", "y", "tr", 0.55)]),
    _m("Intentas salir. Pero el cierre se traba. Tú jalas. Ella jala. Nada. Está completamente atascado.",
       W("tent_in", mode="zip"), C("her", "worried"), W("tent_in", mode="zip"),
       tags=[("JALAS", "p", "tl", 0.05), ("ELLA JALA", "p", "tr", 0.34), ("¡ATASCADO!", "y", "tc", 0.67)]),
    _m("Y afuera la tormenta empeora. Truenos, relámpagos, y un viento que sacude toda la tienda.",
       W("camp_night", mode="storm"), W("tent_in", mode="thunder"),
       tags=[("TRUENOS", "p", "tl", 0.05)]),
    # ---------------- De vuelta al gancho
    _m("Y entonces, la linterna del profesor. Exactamente como al principio. Tienda por tienda.",
       W("tent_in", mode="flash"), G("map", path="patrol"),
       tags=[("COMO AL PRINCIPIO", "d", "tl", 0.05), ("EL PROFE", "p", "tl", 0.5)]),
    _m("Ella te tira encima todas sus cobijas, sus almohadas, y su peluche gigante.",
       C("her", "smirk"), W("tent_in", mode="hide"),
       tags=[("ESCÓNDETE", "p", "tl", 0.05), ("EL PELUCHE", "y", "tr", 0.55)]),
    _m("El profesor pregunta: ¿todo bien ahí adentro? Y ella contesta: ¡sí, profe! ¡Solo estamos yo y mi peluche!",
       T("profe", "plain", bg="night", speech="¿Todo bien ahí adentro?"), W("tent_in", mode="voice")),
    _m("Tú no respiras. Tienes una pantufla en la cara, y un calcetín en la oreja. Pero no te mueves.",
       C("you", "panic"), G("rule", title="TU SITUACIÓN", lines=["1 pantufla en la cara", "1 calcetín en la oreja", "0 respiración"], bg="tent"),
       tags=[("NO RESPIRES", "p", "tl", 0.05)]),
    _m("La luz se queda quieta tres segundos eternos. Y luego, por fin, se aleja.",
       G("clock", time="0:03", sub="ETERNOS"), W("tent_in", mode="hide")),
    _m("Ella levanta las cobijas, te ve todo despeinado, y se tapa la boca para no reírse.",
       C("you", "wide"), T("her", "laugh", speech="Jijiji…"),
       tags=[("DESPEINADO", "y", "tl", 0.05)]),
    # ---------------- Acto 4: la noche
    _m("Así que no hay opción. Te quedas ahí hasta que pare la lluvia. Ella en su lado, tú en el tuyo, con una mochila en medio como frontera.",
       W("tent_in", mode="talk"), C("her", "smile"), W("tent_in", mode="talk"),
       tags=[("SIN OPCIÓN", "p", "tl", 0.05), ("SU LADO", "d", "tr", 0.34), ("LA FRONTERA", "y", "tc", 0.67)]),
    _m("Pero cada vez que cae un trueno, la frontera se mueve un poquito. Hacia ti.",
       W("tent_in", mode="thunder"), C("you", "wide"),
       tags=[("¡TRUENO!", "y", "tl", 0.05), ("HACIA TI", "p", "tr", 0.5)]),
    _m("Ella te confiesa que le tiene pánico a los truenos, desde que era chiquita.",
       T("her", "worried", speech="Odio los truenos…"), C("you", "smile")),
    _m("Así que, para distraerla, le propones un juego. Verdad o reto. En susurros.",
       C("you", "smile"), G("truth", to="her"),
       tags=[("VERDAD O RETO", "p", "tl", 0.5)]),
    _m("Ella elige verdad. Y te pregunta, muy despacio: ¿quién te gusta de la escuela?",
       G("truth", to="you"), T("her", "smirk", speech="¿Quién te gusta?"),
       tags=[("VERDAD", "p", "tl", 0.05)]),
    _m("Tu cerebro explota. Dices: nadie. Muy rápido. Demasiado rápido.",
       C("you", "panic"), T("you", "panic", bubble="¡NADIE!"),
       tags=[("ERROR 404", "y", "tr", 0.05)]),
    _m("Ella sonríe, como si ya supiera exactamente la respuesta.",
       C("her", "smirk"), T("her", "smirk", speech="Ajá… nadie.")),
    _m("Ahora te toca a ti. Eliges reto. Y ella te reta a decir algo que nunca le has dicho a nadie.",
       G("truth", to="her"), T("her", "smirk", speech="Dime un secreto."),
       tags=[("RETO", "p", "tl", 0.05)]),
    _m("Y le dices la verdad: que te inscribiste en el campamento, solo porque ella venía.",
       C("you", "dreamy"), T("you", "dreamy", content="heart"),
       tags=[("LA VERDAD", "p", "tl", 0.05)]),
    _m("Ella se queda callada. Afuera cae otro trueno. Y esta vez, ella te toma de la mano.",
       C("her", "plain"), W("tent_in", mode="hand"),
       tags=[("SILENCIO…", "d", "tl", 0.05), ("DE LA MANO", "p", "tr", 0.55)]),
    _m("Y por primera vez en toda la noche, ninguno de los dos tiene miedo.",
       W("tent_in", mode="hand"), T("you", "dreamy", content="heart")),
    _m("Hablan durante horas. Hasta que ella se queda dormida, todavía agarrada de tu mano.",
       G("clock", time="4:30", sub="DE LA MAÑANA"), W("tent_in", mode="sleep"),
       tags=[("HORAS", "p", "tl", 0.5)]),
    _m("Y tú te quedas despierto toda la noche. Por si vuelve el oso de Toño.",
       C("you", "smile"), T("you", "smile", bubble="Yo vigilo."),
       tags=[("GUARDIÁN", "y", "tr", 0.05)]),
    # ---------------- Acto 5: la mañana
    _m("En la mañana sale el sol. La lluvia paró. Y el cierre, misteriosamente, se abre al primer intento.",
       W("tent_in", mode="morning"), C("you", "wide", bg="morning"),
       tags=[("7:00 AM", "p", "tl", 0.05), ("¿MISTERIOSAMENTE?", "d", "tr", 0.5)]),
    _m("Sales de la tienda despacito. Y te encuentras de frente con toda la escuela. Desayunando. Mirándote.",
       W("camp_day", mode="caught"), C("you", "panic", bg="day"),
       tags=[("TODA LA ESCUELA", "p", "tl", 0.05), ("MIRÁNDOTE", "y", "tr", 0.5)]),
    _m("Y delante de todos, el profesor Ramírez, te pregunta muy despacio: ¿y usted qué hacía en esa tienda?",
       C("profe", "plain", bg="day"), T("profe", "plain", bg="day", speech="¿Y usted qué hacía ahí?"),
       tags=[("EL PROFE", "p", "tl", 0.05)]),
    _m("Le explicas todo. El baño, la lluvia, el cierre trabado. Nadie te cree. Nadie.",
       T("you", "panic", bg="day", bubble="¡Fue el cierre!"),
       G("rule", title="TU DEFENSA", lines=["1. El baño", "2. La lluvia", "3. El cierre trabado"], stamp="NADIE TE CREE")),
    _m("Hasta que Toño sale de tu tienda, todo despeinado, y grita: ¡profe! ¡El oso se llevó a mi compañero!",
       W("camp_day", mode="tono"), C("tono", "wide", bg="day"),
       tags=[("TOÑO", "p", "tl", 0.05)]),
    _m("Toda la escuela se ríe. Hasta el profesor. Y como castigo, te toca lavar los platos los tres días.",
       C("profe", "laugh", bg="day"), W("camp_day", mode="dishes"),
       tags=[("CASTIGO", "p", "tl", 0.5), ("3 DÍAS", "d", "ml", 0.6)]),
    _m("Pero no te importa. Porque ella se ofrece a lavarlos contigo. Los tres días.",
       W("camp_day", mode="dishes"), T("you", "laugh", bg="day", bubble="El mejor castigo."),
       tags=[("CONTIGO", "p", "tl", 0.05)]),
    # ---------------- Final con giro
    _m("En el autobús de regreso, se sienta junto a ti otra vez. Y se queda dormida en tu hombro.",
       W("bus_in", mode="sleep"), C("you", "dreamy", bg="bus"),
       tags=[("DE REGRESO", "p", "tl", 0.05)]),
    _b("night_chat", "Esa noche te llega un mensaje de ella: ¿sabes qué? El cierre de mi tienda nunca estuvo trabado.",
       msgs=[("her", "¿Sabes qué?"), ("her", "El cierre nunca estuvo trabado")], time="11:48", day="domingo"),
    _m("Te quedas helado. ¿Nunca estuvo trabado? ¿Toda la noche?",
       C("you", "panic"), G("card", text="¿NUNCA ESTUVO TRABADO?", color="#e2506a")),
    _b("night_chat", "Y luego otro mensaje: la próxima vez, equivócate de tienda otra vez.",
       msgs=[("her", "El cierre nunca estuvo trabado"), ("her", "La próxima vez, equivócate otra vez ;)")], time="11:49"),
    _m("Y tú sonríes como un tonto. Porque ese fue el mejor error de toda tu vida.",
       C("you", "dreamy"), T("you", "dreamy", content="heart"),
       tags=[("EL MEJOR ERROR", "p", "tl", 0.5)], pad_after_extra=2.5),
]


BEATS_TENT10 = [
    _b("shots", "Dos de la mañana. Estás atrapado en la tienda de tu crush.",
       shots=[(0, "camp"), (0.36, "you"), (0.68, "her")], pad_before=0.15, pad_after=0.2),
    _b("shots", "Y afuera, el profe revisa tienda por tienda.",
       shots=[(0, "map"), (0.5, "shadow")], pad_before=0.1, pad_after=0.2),
    _b("shots", "Si el profe te ve aquí, se acaba todo.",
       shots=[(0, "rule"), (0.62, "panic")], pad_before=0.1, pad_after=0.8),
]


BEATS_TALL = [
    _b("tall_room", "Te invitan a una pijamada con cinco chicas.", pad_before=0.2, pad_after=0.3),
    _b("tall_door", "Y cuando llegas, te das cuenta de que eres el único chico.", pad_before=0.15, pad_after=0.3),
    _b("tall_close", "¿Es un sueño… o es una trampa?", pad_before=0.15, pad_after=0.9),
]


BEATS_TEASER = [
    _b("cozy_room", "Es sábado por la noche, y estás en tu cuarto sin nada que hacer.", pad_before=0.2, pad_after=0.3),
    _b("cozy_phone", "Y de repente, tu crush te escribe un mensaje.", pad_before=0.2, pad_after=0.5),
    _b("cozy_face", "Tu cerebro deja de funcionar por completo.", pad_before=0.15, pad_after=0.9),
]


# Historia activa: "see", "crush" (~5 min), "long" (sábado, ~5 min) o "short" (30 s)
STORY = "tent"
BEATS = {"tent10": BEATS_TENT10, "tent": BEATS_TENT, "tall10": BEATS_TALL, "study": BEATS_STUDY, "teaser": BEATS_TEASER, "alone": BEATS_ALONE, "lastman": BEATS_LASTMAN, "neighbor": BEATS_NEIGHBOR, "photos": BEATS_PHOTOS, "sleepover": BEATS_SLEEPOVER, "party": BEATS_PARTY, "night": BEATS_NIGHT, "see": BEATS_SEE, "crush": BEATS_CRUSH, "long": BEATS_LONG}.get(STORY, BEATS_SHORT)
TARGET_MIN, TARGET_MAX = (9.8, 10.4) if STORY in ("teaser", "tall10", "tent10") else \
    (416.0, 424.0) if STORY == "tent" else \
    (476.0, 484.0) if STORY in ("night", "photos", "neighbor") else \
    (356.0, 364.0) if STORY in ("party", "sleepover") else \
    (296.0, 304.0) if STORY in ("long", "crush", "see", "lastman", "alone", "study") else TARGET_SHORT
if STORY in ("crush", "see", "night", "party", "sleepover", "photos", "neighbor", "lastman", "alone", "teaser", "study", "tall10", "tent", "tent10"):
    VOICE_DIR = BUILD / f"voice_{STORY}"
    FINAL_VIDEO = OUTPUT / f"{STORY}.mp4"
RENDER_CRF = 27          # calidad del render paralelo (más alto = archivo más pequeño)
FIT_MAX_EXTRA = 4.0       # máx. pausa extra por frase al ajustar la duración

# --------------------------------------------------------------------------
# Mezcla
# --------------------------------------------------------------------------
MUSIC_BPM = 96
MUSIC_LEVEL_DB = -13.0     # música respecto a la voz (RMS)
MUSIC_DUCK_DB = -6.0       # reducción extra mientras hay voz
SFX_LEVEL_DB = -4.0
LOUDNESS_LUFS = -16.0      # normalización final con ffmpeg loudnorm

# Edición extra para el teaser: barridos (whip) entre escenas y subtítulos animados.
WHIP = {"teaser": 0.12, "study": 0.09, "tall10": 0.12, "tent": 0.09, "tent10": 0.1}.get(STORY, 0.0)
CAPTIONS = None          # sin subtítulos abajo (antes: "pop" en el teaser)

# Look más vivo y colorido (como el ejemplo de la pijamada) para la historia de la tienda.
if STORY in ("tent", "tent10"):
    GRADE_SATURATION, GRADE_CONTRAST, GRADE_EXPOSURE, GRADE_GAMMA = 1.08, 1.04, 1.0, 0.95
    VIGNETTE, GRAIN = 0.14, 1.5
