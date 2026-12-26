"""Genera la voz de la muestra de YSI en local y gratis (Qwen3-TTS, Apache 2.0).

Uso, desde la carpeta ysi:
  python voz/voz.py            genera la voz de la muestra (usa la caché si existe)
  python voz/voz.py --nuevas   ignora la caché y genera tomas nuevas
Salidas: public/voz.wav, salida/YSI_muestra_voz_limpia.wav y src/tiempos.json
"""
import hashlib, json, re, subprocess, sys, unicodedata
from pathlib import Path

import numpy as np
import parselmouth
import soundfile as sf

RAIZ = Path(__file__).resolve().parent.parent
CFG = json.loads((RAIZ / "voz/config.json").read_text(encoding="utf-8"))
CACHE = RAIZ / "voz/cache"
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


def puntuar(onda, sr, texto, tono_ref):
    """Menor es mejor. Una transcripción distinta al guion descarta la toma."""
    ws = transcribir(onda, sr)
    dicho = [norm(w["palabra"]) for w in ws]
    guion = [norm(p) for p in texto.split()]
    num = {"30": "treinta"}
    fallos = sum(a != b for a, b in zip([num.get(d, d) for d in dicho], guion)) + abs(len(dicho) - len(guion))
    f0 = tono(onda, sr)
    ini, fin = limites(onda, sr)
    ppm = len(guion) / ((fin - ini) / sr) * 60
    var = np.std(12 * np.log2(f0 / np.median(f0)))
    desvio = abs(12 * np.log2(np.median(f0) / tono_ref))
    # La primera palabra debe tener voz plena, no un susurro.
    f1 = parselmouth.Sound(onda[ini:ini + int(.22 * sr)].astype(float), sr).to_pitch(None, 65, 350).selected_array["frequency"]
    arranque = float(np.mean(f1 > 0))
    prob = float(np.mean([w["prob"] for w in ws]))
    nota = 10 * fallos + abs(ppm - CFG["ritmo_ppm"]) / 12 + desvio * .8 - var * .8 + 4 * (1 - arranque) + 10 * (1 - prob)
    print(f"  fallos {fallos}  {ppm:.0f} ppm  {np.median(f0):.0f} Hz  var {var:.1f}  arranque {arranque:.2f}  prob {prob:.2f}  nota {nota:.2f}")
    return nota


def sintetizar(texto, nuevas=False):
    """Genera varias tomas del texto con el mismo timbre y guarda la mejor en caché."""
    clave = json.dumps([texto, CFG["modelo"], CFG["texto_referencia"], CFG["semilla"], CFG["tomas"]], ensure_ascii=False)
    ref, sr_ref = sf.read(RAIZ / CFG["referencia"])
    h = hashlib.sha1(clave.encode() + ref.tobytes()).hexdigest()[:12]
    destino = CACHE / f"{h}.wav"
    if destino.exists() and not nuevas:
        print("Voz en caché:", destino.name)
        return sf.read(destino)
    import torch
    from qwen_tts import Qwen3TTSModel
    local = RAIZ / "modelos" / CFG["modelo"].split("/")[1]
    disp = "cuda:0" if torch.cuda.is_available() else "cpu"
    m = Qwen3TTSModel.from_pretrained(str(local), device_map=disp, dtype=torch.bfloat16)
    p = m.create_voice_clone_prompt(ref_audio=str(RAIZ / CFG["referencia"]), ref_text=CFG["texto_referencia"])
    torch.manual_seed(CFG["semilla"])
    n = CFG["tomas"]
    ondas, sr = m.generate_voice_clone(text=[para_audio(texto)] * n, language=[CFG["idioma"]] * n,
                                       voice_clone_prompt=p, max_new_tokens=40 + 8 * len(texto.split()))
    t_ref = np.median(tono(ref, sr_ref))
    CACHE.mkdir(parents=True, exist_ok=True)
    notas = []
    for i, o in enumerate(ondas):
        sf.write(CACHE / f"{h}_toma{i}.wav", o, sr)
        notas.append(puntuar(np.asarray(o), sr, texto, t_ref))
    k = int(np.argmin(notas))
    print("Elegida la toma", k)
    sf.write(destino, ondas[k], sr)
    return np.asarray(ondas[k]), sr


def ajustar_pausas(onda, sr, pausas):
    """Alarga o acorta solo el silencio que sigue a cada palabra indicada; no toca la voz."""
    for palabra, objetivo in pausas.items():
        ws = transcribir(onda, sr)
        i = next(i for i, w in enumerate(ws) if norm(w["palabra"]) == norm(palabra))
        a, b = int((ws[i]["fin"] - .15) * sr), int((ws[i + 1]["inicio"] + .2) * sr)
        n = int(.005 * sr)
        e = np.array([np.sqrt(np.mean(onda[j:j + n] ** 2)) for j in range(a, b, n)])
        bajo = e < np.abs(onda).max() * 10 ** (-38 / 20)
        mejor, ini = (0, 0), None
        for j, q in enumerate(list(bajo) + [False]):
            if q and ini is None: ini = j
            if not q and ini is not None:
                if j - ini > mejor[1] - mejor[0]: mejor = (ini, j)
                ini = None
        if mejor[1] == 0:
            raise RuntimeError(f"No hay silencio después de «{palabra}»: genera otra toma con --nuevas")
        p0, p1 = a + mejor[0] * n, a + mejor[1] * n
        f = min(int(.008 * sr), (p1 - p0) // 2)
        izq, der = onda[:p0 + f].copy(), onda[p1 - f:].copy()
        izq[-f:] *= np.linspace(1, 0, f); der[:f] *= np.linspace(0, 1, f)
        print(f"  pausa tras «{palabra}»: {(p1 - p0) / sr:.2f} s -> {objetivo:.2f} s")
        onda = np.concatenate([izq, np.zeros(max(0, int(objetivo * sr) - 2 * f)), der])
    return onda


def muestra(nuevas):
    c = CFG["muestra"]
    onda, sr = sintetizar(c["texto"], nuevas)
    a, b = limites(onda, sr)
    onda = onda[max(0, a - int(.03 * sr)):b + int(.12 * sr)].copy()
    f = int(.01 * sr); onda[:f] *= np.linspace(0, 1, f); onda[-5 * f:] *= np.linspace(1, 0, 5 * f)
    onda = ajustar_pausas(onda, sr, c["pausas_s"])
    total, ini = int(c["duracion_s"] * sr), int(c["inicio_s"] * sr)
    if ini + len(onda) > total - int(.25 * sr):
        raise RuntimeError(f"La voz mide {len(onda) / sr:.2f} s y no cabe en 10 s sin cortar la última sílaba: genera otra toma con --nuevas")
    pista = np.zeros(total); pista[ini:ini + len(onda)] = onda
    CACHE.mkdir(parents=True, exist_ok=True)
    bruto = CACHE / "muestra_bruta.wav"; sf.write(bruto, pista, sr)
    base = "highpass=f=70,equalizer=f=3200:t=q:w=1:g=2"
    med = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(bruto), "-af", base + ",ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", med)[-1])
    limpia = RAIZ / "salida/YSI_muestra_voz_limpia.wav"
    for d in (limpia.parent, RAIZ / "public"): d.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(bruto), "-af",
                    f"{base},aresample=48000,volume={CFG['lufs'] - lufs}dB,alimiter=limit=0.84:level=false:latency=true",
                    "-t", str(c["duracion_s"]), "-c:a", "pcm_s16le", str(limpia)], check=True)
    (RAIZ / "public/voz.wav").write_bytes(limpia.read_bytes())

    ws = transcribir(pista, sr)
    guion = c["texto"].split()
    if len(ws) == len(guion):
        for w, g in zip(ws, guion): w["palabra"] = g
    ws[0]["inicio"] = max(ws[0]["inicio"], c["inicio_s"])
    frases, act = [], []
    for w in ws:
        act.append(w)
        if w["palabra"][-1] in ".?!…": frases.append(act); act = []
    if act: frases.append(act)
    datos = dict(voz=CFG["voz"], modelo=CFG["modelo"], duracion=c["duracion_s"],
                 frases=[dict(texto=" ".join(w["palabra"] for w in f), inicio=round(f[0]["inicio"], 3), fin=round(f[-1]["fin"], 3)) for f in frases],
                 palabras=[dict(palabra=w["palabra"], inicio=round(w["inicio"], 3), fin=round(w["fin"], 3)) for w in ws])
    (RAIZ / "src/tiempos.json").write_text(json.dumps(datos, ensure_ascii=False, indent=1), encoding="utf-8")
    dur = ws[-1]["fin"] - ws[0]["inicio"]
    print(f"Listo: voz de {ws[0]['inicio']:.2f} a {ws[-1]['fin']:.2f} s, {len(guion) / dur * 60:.0f} palabras/min con pausas")
    for w in datos["palabras"]: print(f"  {w['inicio']:5.2f} {w['fin']:5.2f} {w['palabra']}")


if __name__ == "__main__":
    muestra("--nuevas" in sys.argv)
