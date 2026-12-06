"""Voces por código con edge-tts + tiempos exactos de cada palabra.

Admite:
  - narrador único: "voz", "velocidad", "tono" en la raíz del guion;
  - diálogo: "personajes": {nombre: {voz, velocidad, tono, filtro, color}} y "personaje" en cada escena;
  - efectos de sonido generados por código: "sfx": "campana" | "estatica" | "colgado" | "apagon" | "golpe";
  - silencios: escena con "texto": "" y "duracion".
"""
import asyncio
import os
import subprocess
import wave

import edge_tts
import numpy as np

SR = 24000  # edge-tts entrega mp3 a 24 kHz

FILTROS = {  # filtros de FFmpeg para dar carácter a cada voz
    "telefono": "highpass=f=350,lowpass=f=3200,acompressor=threshold=-18dB:ratio=4,volume=1.4",
    "eco": "aecho=0.8:0.6:60|140:0.35|0.2",
    "ninguno": None,
}


def _proxy():
    return os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


if os.environ.get("CA_BUNDLE"):  # solo si tu red usa un proxy con certificado propio
    import certifi
    certifi.where = lambda: os.environ["CA_BUNDLE"]


# ----------------------------------------------------------------- efectos de sonido
def sfx(nombre):
    t = lambda d: np.arange(int(SR * d)) / SR  # noqa: E731
    rng = np.random.default_rng(7)
    if nombre == "campana":  # campanita de la puerta: ding-dong
        a = np.sin(2 * np.pi * 988 * t(.7)) * np.exp(-t(.7) * 5)
        b = np.sin(2 * np.pi * 784 * t(1.0)) * np.exp(-t(1.0) * 4)
        x = np.concatenate([a[:int(SR * .32)], b]) * .5
    elif nombre == "estatica":
        n = rng.standard_normal(int(SR * .8))
        gate = (rng.random(int(SR * .8) // 400 + 1) > .35).repeat(400)[:len(n)]
        x = np.convolve(n * gate, np.ones(6) / 6, "same") * .18
    elif nombre == "colgado":  # tono de llamada cortada
        b = np.sin(2 * np.pi * 425 * t(.22)) * .25
        x = np.concatenate([b, np.zeros(int(SR * .18))] * 3)
    elif nombre == "apagon":  # golpe grave + zumbido que se apaga
        x = np.sin(2 * np.pi * 55 * t(1.2)) * np.exp(-t(1.2) * 3) * .8
        x[:int(SR * .03)] += rng.standard_normal(int(SR * .03)) * .5
        hum = np.sin(2 * np.pi * 120 * t(1.2)) * .08 * np.exp(-t(1.2) * 6)
        x += hum
    elif nombre == "golpe":
        x = (np.sin(2 * np.pi * 70 * t(.8)) + rng.standard_normal(int(SR * .8)) * .3) * np.exp(-t(.8) * 7) * .9
    else:
        raise ValueError(f"Efecto desconocido: {nombre}")
    return (np.clip(x, -1, 1) * 32767).astype(np.int16)


# ----------------------------------------------------------------- voz
async def _frase(texto, voz, velocidad, tono, mp3):
    com = edge_tts.Communicate(texto, voz, rate=velocidad, pitch=tono,
                               boundary="WordBoundary", proxy=_proxy())
    palabras = []
    with open(mp3, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                palabras.append({"texto": ch["text"],
                                 "inicio": ch["offset"] / 1e7,
                                 "fin": (ch["offset"] + ch["duration"]) / 1e7})
    return palabras


def _leer(mp3, wav, filtro):
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", mp3]
    if filtro:
        cmd += ["-af", filtro]
    subprocess.run(cmd + ["-ar", str(SR), "-ac", "1", wav], check=True)
    with wave.open(wav) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)


def _recortar(audio, palabras):
    """Quita el silencio de delante y de detrás y corrige los tiempos de las palabras."""
    on = np.nonzero(np.abs(audio) > 400)[0]
    if not len(on):
        return audio, palabras
    a0 = max(0, on[0] - int(SR * .04))
    a1 = min(len(audio), on[-1] + int(SR * .08))
    return audio[a0:a1], [{**p, "inicio": max(0.0, p["inicio"] - a0 / SR), "fin": p["fin"] - a0 / SR} for p in palabras]


def generar(guion, carpeta):
    """Devuelve (ruta_wav, escenas) con 'inicio', 'fin' y 'palabras' (tiempos absolutos, en segundos)."""
    os.makedirs(carpeta, exist_ok=True)
    defecto = {"voz": guion.get("voz", "es-MX-JorgeNeural"), "velocidad": guion.get("velocidad", "+0%"),
               "tono": guion.get("tono", "+0Hz"), "filtro": "ninguno", "color": [255, 255, 255]}
    personajes = guion.get("personajes", {})
    t = 0.0
    pcm = []
    escenas = []
    for i, esc in enumerate(guion["escenas"]):
        inicio = t
        if esc.get("sfx"):
            s = sfx(esc["sfx"]); pcm.append(s); t += len(s) / SR
        pj = {**defecto, **personajes.get(esc.get("personaje"), {})}
        palabras = []
        texto = esc.get("texto", "").strip()
        if texto:
            print(f"  {i + 1}/{len(guion['escenas'])} [{esc.get('personaje', 'voz')}] {texto}")
            mp3, wav = f"{carpeta}/frase_{i:02d}.mp3", f"{carpeta}/frase_{i:02d}.wav"
            palabras = asyncio.run(_frase(texto, pj["voz"], pj["velocidad"], pj["tono"], mp3))
            filtro = FILTROS.get(pj["filtro"], pj["filtro"])
            audio, palabras = _recortar(_leer(mp3, wav, filtro), palabras)
            pcm.append(audio)
            palabras = [{**p, "inicio": p["inicio"] + t, "fin": p["fin"] + t, "color": pj["color"]} for p in palabras]
            t += len(audio) / SR
            os.remove(mp3); os.remove(wav)
        elif esc.get("duracion"):
            n = int(SR * float(esc["duracion"])); pcm.append(np.zeros(n, np.int16)); t += n / SR
        pausa = float(esc.get("pausa", 0.3))
        pcm.append(np.zeros(int(SR * pausa), np.int16)); t += pausa
        escenas.append({**esc, "inicio": inicio, "fin": t, "palabras": palabras})
    final = f"{carpeta}/narracion.wav"
    with wave.open(final, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(np.concatenate(pcm).tobytes())
    return final, escenas
