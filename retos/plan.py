"""Arma un Short de reto visual a partir de guiones/<juego>.json:
voz (edge-tts, con tiempo de cada palabra) -> línea de tiempo con marcas -> datos del juego -> música + efectos.

Uso:  python plan.py caja     ->  salida/caja/plan.json  y  salida/caja/audio.wav

Formato del texto de cada segmento:
  ^y palabra / ^g / ^r / ^b   ->  recuadro amarillo / verde / rojo, o negrita blanca
  {marca}palabra             ->  guarda el momento en que se dice esa palabra (M["marca"])
"""
import asyncio, json, os, random, re, subprocess, sys
import numpy as np

SR = 48000
JUEGO = sys.argv[1]
G = json.load(open(f"guiones/{JUEGO}.json", encoding="utf-8"))
OUT = f"salida/{JUEGO}"; os.makedirs(OUT, exist_ok=True); os.makedirs("salida/_voz", exist_ok=True)

# ------------------------------------------------------------------ voz
if os.environ.get("CA_BUNDLE", "/root/.ccr/ca-bundle.crt") and os.path.exists("/root/.ccr/ca-bundle.crt"):
    import certifi
    certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import hashlib
try: import edge_tts
except ImportError: edge_tts = None

VOZ, VEL = G.get("voz", "es-DO-EmilioNeural"), G.get("velocidad", "+10%")

def limpiar(tok):
    return re.sub(r"^(\{\w+\})?(\^[ygrb])?", "", tok)

async def decir(texto, vel):
    h = hashlib.sha1(f"{VOZ}|{vel}|{texto}".encode()).hexdigest()[:16]
    mp3, js = f"salida/_voz/{h}.mp3", f"salida/_voz/{h}.json"
    if os.path.exists(js):
        return mp3, json.load(open(js))
    com = edge_tts.Communicate(texto, VOZ, rate=vel, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    pal = []
    with open(mp3, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                pal.append([ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7])
    json.dump(pal, open(js, "w"))
    return mp3, pal

def leer(ruta):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", ruta, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

# voz de ElevenLabs (una toma por video, con el tiempo de cada palabra) si existe; si no, edge-tts
ELEVEN_MP3, ELEVEN = f"audio/voz_{JUEGO}.mp3", None
if os.path.exists(f"audio/voz_{JUEGO}.json"):
    ELEVEN = [[w["start"], w["end"]] for w in json.load(open(f"audio/voz_{JUEGO}.json", encoding="utf-8"))
              if not w["text"].startswith("[") and re.search(r"\w", w["text"])]
    print(f"voz de ElevenLabs: {len(ELEVEN)} palabras")

# ------------------------------------------------------------------ línea de tiempo
M, palabras, frases, clips = {}, [], [], []
t = 0.0
for seg in G["segmentos"]:
    seg = dict(seg)
    t += seg.get("antes", .4)
    if "silencio" in seg:                       # hueco sin voz (para que pase la acción)
        M[seg["id"]] = round(t, 3); t += seg["silencio"]; M[seg["id"] + "_fin"] = round(t, 3); continue
    toks = seg["texto"].split()
    if ELEVEN is not None:                       # toma única de ElevenLabs: se toman las palabras de este segmento
        nh = sum(1 for k in toks if re.search(r"\w", limpiar(k)))
        mp3, pal = ELEVEN_MP3, ELEVEN[:nh]; del ELEVEN[:nh]
    else:
        mp3, pal = asyncio.run(decir(" ".join(limpiar(k) for k in toks), seg.get("velocidad", VEL)))
    hablables = [i for i, k in enumerate(toks) if re.search(r"\w", limpiar(k))]
    if len(pal) != len(hablables):
        print(f"  aviso: {seg['id']}: {len(pal)} tiempos para {len(hablables)} palabras; se reparten")
        dur0 = pal[-1][1] if pal else 1
        pal = [[dur0 * i / len(hablables), dur0 * (i + .9) / len(hablables)] for i in range(len(hablables))]
    tiempos = {}
    for j, i in enumerate(hablables): tiempos[i] = pal[j]
    ultimo = None
    # recorta el silencio inicial que deja edge-tts
    ini = max(0, pal[0][0] - .05)
    fin = pal[-1][1] + .15
    M[seg["id"]] = round(t, 3)
    primera = len(palabras)
    for i, k in enumerate(toks):
        a, b = tiempos.get(i, tiempos[ultimo] if ultimo is not None else (ini, ini + .1)); ultimo = i if i in tiempos else ultimo
        ga, gb = round(t + a - ini, 3), round(t + b - ini, 3)
        m = re.match(r"^(\{(\w+)\})?(\^([ygrb]))?(.*)$", k)
        if m.group(2): M[m.group(2)] = ga
        palabras.append({"t": m.group(5), "a": ga, "b": gb, "e": m.group(4) or ""})
        # corta la frase en pantalla al final de una oración si es larga
        if re.search(r"[.?!…]$", k) and len(palabras) - primera >= 7 and i < len(toks) - 1:
            frases.append([primera, len(palabras) - 1]); primera = len(palabras)
    frases.append([primera, len(palabras) - 1])
    clips.append((mp3, ini, fin, t))
    t += fin - ini
    M[seg["id"] + "_fin"] = round(t - .15, 3)

if ELEVEN: print(f"  aviso: sobran {len(ELEVEN)} palabras de la toma")
DUR = round(max(G.get("dur", 50), t + 1.2), 2)
M.setdefault("fin_mezcla", M["pregunta"] - .35)
print(f"{JUEGO}: voz hasta {t:.2f} s, video {DUR} s")

# ------------------------------------------------------------------ datos del juego
import juegos
MOTOR = G.get("motor", JUEGO)
datos, sfx = getattr(juegos, MOTOR)(M, random.Random(G.get("semilla", 1)), G)
plan = {"juego": MOTOR, "dur": DUR, "fps": 30, "M": M, "palabras": palabras, "frases": frases, "datos": datos,
        "titulo": G.get("titulo", "")}
json.dump(plan, open(f"{OUT}/plan.json", "w", encoding="utf-8"), ensure_ascii=False)

# ------------------------------------------------------------------ música + mezcla
import musica
mus = musica.componer(M, DUR, G.get("musica", {}))
mix = np.zeros(int(DUR * SR), np.float32)
def poner(x, t, vol=1.0):
    i = int(t * SR)
    if i >= len(mix): return
    x = x[: len(mix) - i]; mix[i:i + len(x)] += x * vol

cache = {}
for mp3, ini, fin, t0 in clips:
    v = cache.setdefault(mp3, leer(mp3)); poner(v[int(ini * SR):int(fin * SR)], t0, 1.0)
env = np.convolve(np.abs(mix), np.ones(int(.25 * SR)) / int(.25 * SR), "same")
duck = 1 - .5 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
vol = np.full(len(mix), .30, np.float32) * duck
vol[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))
nm = min(len(mus), len(mix)); mix[:nm] += mus[:nm] * vol[:nm]

SFX = {}
def efecto(nombre):
    if nombre in SFX: return SFX[nombre]
    if nombre.startswith("tono:"):                      # tono:frecuencia:duración
        _, f, d = nombre.split(":"); f, d = float(f), float(d); tt = np.arange(int(d * SR)) / SR
        x = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(4 * np.pi * f * tt)) * np.minimum(1, tt / .005) * np.exp(-tt * 6 / d)
    elif nombre == "pop":
        tt = np.arange(int(.12 * SR)) / SR; x = np.sin(2 * np.pi * (300 + 900 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 35)
    elif nombre == "click":
        tt = np.arange(int(.06 * SR)) / SR; x = np.random.default_rng(3).standard_normal(len(tt)) * np.exp(-tt * 120) + np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 80)
    elif nombre == "campana":
        tt = np.arange(int(1.2 * SR)) / SR
        x = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for f, k in ((1320, 3), (1980, 4), (2640, 6)))
    else:
        x = leer(f"audio/{nombre}.mp3")
    x = np.asarray(x, np.float32); x /= np.abs(x).max() + 1e-9
    SFX[nombre] = x; return x

comunes = [(M["c3"], "tic", .6), (M["c2"], "tic", .6), (M["c1"], "tic", .6), (M["revela"] + .1, "acierto", .75)]
if G.get("batalla"): comunes = [(M["revela"] + .1, "acierto", .6)]
if "apoyo" in M: comunes += [(M["apoyo"] + .15, "campana", .3), (M["apoyo"] + 1.7, "acierto", .35)]
if "seguir" in M: comunes += [(M["seguir"] + 1.0, "click", .7), (M["seguir"] + 1.05, "campana", .35)]
for tt, n, v in sfx + comunes:
    poner(efecto(n), tt, v)
pico = np.abs(mix).max()
if pico > .97: mix *= .97 / pico
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                "-c:a", "pcm_s16le", f"{OUT}/audio.wav"], input=mix.astype(np.float32).tobytes(), check=True)
print(json.dumps({k: round(v, 2) for k, v in M.items()}))
