"""Voces por código (edge-tts) + efectos + ambiente, con los tiempos exactos de cada palabra.

Cada bloque del guion puede tener:
  "personaje": "joven"                 -> una voz
  "personaje": ["senora", "chofer"]    -> varias voces a la vez (coro inquietante)
  "sfx": "timbre" | "notificacion" | "ding" | "radio" | "llamada" | "escalera" | "frenazo" | "golpe"  -> efecto antes de la frase
  "texto": ""  + "duracion": 1.0       -> silencio
"""
import asyncio
import hashlib
import json
import os
import subprocess
import wave

import edge_tts
import numpy as np

SR = 24000

FILTROS = {
    "telefono": "highpass=f=300,lowpass=f=3400,acompressor=threshold=-18dB:ratio=4,volume=1.5",
    "nota_de_voz": "highpass=f=200,lowpass=f=5000,volume=1.3",
    "eco": "aecho=0.8:0.6:60|150:0.35|0.22",
    "radio": "highpass=f=450,lowpass=f=2800,acompressor=threshold=-22dB:ratio=6,volume=1.9",
    "afuera": "lowpass=f=1300,volume=1.6,aecho=0.6:0.4:25:0.25",
    "altavoz": "highpass=f=350,lowpass=f=4000,aecho=0.8:0.7:90|180:0.4|0.25,volume=1.4",
    "ninguno": None,
}

if os.environ.get("CA_BUNDLE"):  # solo si tu red usa un proxy con certificado propio
    import certifi
    certifi.where = lambda: os.environ["CA_BUNDLE"]


def _proxy():
    return os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


# ----------------------------------------------------------------- efectos y ambiente
def _t(d):
    return np.arange(int(SR * d)) / SR


def sfx(nombre):
    rng = np.random.default_rng(3)
    if nombre == "timbre":      # chicharra del autobús
        t = _t(.55)
        x = np.sign(np.sin(2 * np.pi * 620 * t)) * .22 * np.minimum(1, (.55 - t) * 20)
    elif nombre == "notificacion":
        a = np.sin(2 * np.pi * 1320 * _t(.12)) * np.exp(-_t(.12) * 15)
        b = np.sin(2 * np.pi * 1760 * _t(.35)) * np.exp(-_t(.35) * 9)
        x = np.concatenate([a, np.zeros(int(SR * .05)), b]) * .45
    elif nombre == "ding":       # campanita del elevador
        a = np.sin(2 * np.pi * 988 * _t(.5)) * np.exp(-_t(.5) * 5)
        b = np.sin(2 * np.pi * 784 * _t(.9)) * np.exp(-_t(.9) * 4)
        x = np.concatenate([a[:int(SR * .28)], b]) * .4
    elif nombre == "radio":      # chasquido + estática del walkie-talkie
        t = _t(.32)
        x = rng.standard_normal(len(t)) * .16 * (np.exp(-t * 9) + .25)
        x[:int(SR * .02)] += np.sin(2 * np.pi * 1500 * _t(.02)) * .4
    elif nombre == "llamada":    # tono de llamada entrante (2 timbrazos)
        tono = np.sin(2 * np.pi * 440 * _t(.4)) + np.sin(2 * np.pi * 480 * _t(.4))
        x = np.concatenate([tono, np.zeros(int(SR * .25)), tono, np.zeros(int(SR * .2))]) * .16
    elif nombre == "escalera":   # motor de la escalera eléctrica arrancando
        t = _t(1.4)
        x = np.sin(2 * np.pi * (40 + 30 * t) * t) * .3 * np.minimum(1, t * 2) + rng.standard_normal(len(t)) * .03
        x += np.sign(np.sin(2 * np.pi * 7 * t)) * .03
    elif nombre == "frenazo":
        t = _t(1.0)
        x = np.sin(2 * np.pi * (1800 + 400 * np.sin(t * 30)) * t) * .12 * np.exp(-t * 2.5)
        x += rng.standard_normal(len(t)) * .06 * np.exp(-t * 3)
    elif nombre == "golpe":
        t = _t(.8)
        x = (np.sin(2 * np.pi * 65 * t) + rng.standard_normal(len(t)) * .3) * np.exp(-t * 7) * .9
    else:
        raise ValueError(f"Efecto desconocido: {nombre}")
    return (np.clip(x, -1, 1) * 32767).astype(np.int16)


def ambiente_motor(n):
    """Rumor grave de motor (ruido marrón filtrado + vibración), muy bajito. No es música."""
    rng = np.random.default_rng(11)
    ruido = np.cumsum(rng.standard_normal(n)); ruido -= np.convolve(ruido, np.ones(2400) / 2400, "same")
    ruido /= np.abs(ruido).max() + 1e-9
    t = np.arange(n) / SR
    vib = np.sin(2 * np.pi * 38 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * .23 * t))
    return (ruido * .6 + vib * .4) * .06


def ambiente_zumbido(n):
    """Zumbido de lámparas fluorescentes de un lugar vacío (50/100 Hz + aire), muy bajito."""
    rng = np.random.default_rng(12)
    t = np.arange(n) / SR
    hum = np.sin(2 * np.pi * 100 * t) * .5 + np.sin(2 * np.pi * 200 * t) * .2 + np.sin(2 * np.pi * 50 * t) * .3
    aire = np.cumsum(rng.standard_normal(n)); aire -= np.convolve(aire, np.ones(4800) / 4800, "same")
    aire /= np.abs(aire).max() + 1e-9
    return (hum * .025 + aire * .035) * (0.8 + 0.2 * np.sin(2 * np.pi * .07 * t))


# ----------------------------------------------------------------- voces
async def _frase(texto, pj, mp3):
    com = edge_tts.Communicate(texto, pj["voz"], rate=pj.get("velocidad", "+0%"), pitch=pj.get("tono", "+0Hz"),
                               boundary="WordBoundary", proxy=_proxy())
    palabras = []
    with open(mp3, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                palabras.append({"texto": ch["text"], "inicio": ch["offset"] / 1e7,
                                 "fin": (ch["offset"] + ch["duration"]) / 1e7})
    return palabras


def _leer(mp3, wav, filtro):
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", mp3]
    if filtro:
        cmd += ["-af", filtro]
    subprocess.run(cmd + ["-ar", str(SR), "-ac", "1", wav], check=True)
    with wave.open(wav) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32767


def _recortar(audio, palabras):
    on = np.nonzero(np.abs(audio) > .012)[0]
    if not len(on):
        return audio, palabras
    a0 = max(0, on[0] - int(SR * .04)); a1 = min(len(audio), on[-1] + int(SR * .08))
    return audio[a0:a1], [{**p, "inicio": max(0., p["inicio"] - a0 / SR), "fin": p["fin"] - a0 / SR} for p in palabras]


def _voz(texto, pj, tmp):
    # caché: la misma frase con la misma voz no se vuelve a pedir a edge-tts
    clave = hashlib.sha1(json.dumps([texto, pj], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]
    cache = os.path.join(os.path.dirname(tmp), "_cache_voces")
    os.makedirs(cache, exist_ok=True)
    npy, js = os.path.join(cache, clave + ".npy"), os.path.join(cache, clave + ".json")
    if os.path.exists(npy) and os.path.exists(js):
        return np.load(npy), json.load(open(js, encoding="utf-8"))
    mp3, wav = tmp + ".mp3", tmp + ".wav"
    palabras = asyncio.run(_frase(texto, pj, mp3))
    audio, palabras = _recortar(_leer(mp3, wav, FILTROS.get(pj.get("filtro", "ninguno"), pj.get("filtro"))), palabras)
    os.remove(mp3); os.remove(wav)
    np.save(npy, audio); json.dump(palabras, open(js, "w", encoding="utf-8"))
    return audio, palabras


def generar(guion, carpeta):
    """Crea carpeta/voces.wav y carpeta/tiempos.json. Devuelve (wav, bloques con tiempos absolutos)."""
    os.makedirs(carpeta, exist_ok=True)
    personajes = guion["personajes"]
    t, pistas, bloques = 0.0, [], []
    for i, b in enumerate(guion["bloques"]):
        inicio = t
        if b.get("sfx"):
            s = sfx(b["sfx"]).astype(np.float32) / 32767; pistas.append(s); t += len(s) / SR
        texto = b.get("texto", "").strip()
        palabras, quienes = [], b.get("personaje") or []
        quienes = [quienes] if isinstance(quienes, str) else quienes
        if texto:
            print(f"  {i + 1:>2}/{len(guion['bloques'])} [{'+'.join(quienes)}] {texto}")
            audios = []
            for k, q in enumerate(quienes):
                a, p = _voz(texto, personajes[q], f"{carpeta}/_b{i}_{k}")
                audios.append(a)
                if k == 0:
                    palabras = p
            n = max(len(a) for a in audios)
            mezcla = sum(np.pad(a, (0, n - len(a))) for a in audios) / (1 if len(audios) == 1 else len(audios) * .75)
            pistas.append(mezcla)
            col = personajes[quienes[0]].get("color", [255, 255, 255])
            palabras = [{**p, "inicio": p["inicio"] + t, "fin": p["fin"] + t} for p in palabras]
            t += n / SR
        elif b.get("duracion"):
            n = int(SR * float(b["duracion"])); pistas.append(np.zeros(n, np.float32)); t += n / SR
        pausa = float(b.get("pausa", .3))
        pistas.append(np.zeros(int(SR * pausa), np.float32)); t += pausa
        bloques.append({**b, "inicio": inicio, "fin": t, "palabras": palabras,
                        "color": personajes[quienes[0]].get("color", [255, 255, 255]) if quienes else None,
                        "cursiva": bool(personajes[quienes[0]].get("cursiva")) if quienes else False,
                        "personajes": quienes})
    voces = np.concatenate(pistas)
    if guion.get("ambiente") == "motor":
        voces = voces + ambiente_motor(len(voces))
    elif guion.get("ambiente") == "zumbido":
        voces = voces + ambiente_zumbido(len(voces))
    voces = voces / max(1.0, np.abs(voces).max() / .95)
    wav = f"{carpeta}/voces.wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((voces * 32767).astype(np.int16).tobytes())
    json.dump(bloques, open(f"{carpeta}/tiempos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return wav, bloques
