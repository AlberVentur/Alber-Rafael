"""Locución por código con edge-tts + tiempos exactos de cada palabra."""
import asyncio
import os
import subprocess
import wave

import edge_tts
import numpy as np

SR = 24000  # edge-tts entrega mp3 a 24 kHz


def _proxy():
    return os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


if os.environ.get("CA_BUNDLE"):  # solo si tu red usa un proxy con certificado propio
    import certifi
    certifi.where = lambda: os.environ["CA_BUNDLE"]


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


def _a_wav(mp3, wav):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", mp3,
                    "-ar", str(SR), "-ac", "1", wav], check=True)
    with wave.open(wav) as w:
        return w.getnframes() / w.getframerate()


def generar(guion, carpeta):
    """Genera una locución por escena y las une con sus pausas.

    Devuelve (ruta_wav_final, escenas) donde cada escena lleva
    'inicio', 'fin' y 'palabras' con tiempos absolutos en segundos.
    """
    os.makedirs(carpeta, exist_ok=True)
    voz, vel, tono = guion["voz"], guion.get("velocidad", "+0%"), guion.get("tono", "+0Hz")
    t = 0.0
    pcm = bytearray()
    escenas = []
    for i, esc in enumerate(guion["escenas"]):
        mp3, wav = f"{carpeta}/frase_{i:02d}.mp3", f"{carpeta}/frase_{i:02d}.wav"
        print(f"  voz {i + 1}/{len(guion['escenas'])}: {esc['texto']}")
        palabras = asyncio.run(_frase(esc["texto"], voz, vel, tono, mp3))
        _a_wav(mp3, wav)
        with wave.open(wav) as w:
            audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
        # recorta el silencio de delante y de detrás (y corrige los tiempos de las palabras)
        voz_on = np.nonzero(np.abs(audio) > 400)[0]
        a0 = max(0, voz_on[0] - int(SR * .04)) if len(voz_on) else 0
        a1 = min(len(audio), voz_on[-1] + int(SR * .08)) if len(voz_on) else len(audio)
        audio = audio[a0:a1]
        palabras = [{**p, "inicio": max(0.0, p["inicio"] - a0 / SR), "fin": p["fin"] - a0 / SR} for p in palabras]
        dur = len(audio) / SR
        pcm += audio.tobytes()
        pausa = float(esc.get("pausa", 0.3))
        pcm += b"\x00\x00" * int(SR * pausa)
        escenas.append({**esc, "inicio": t, "fin": t + dur + pausa,
                        "palabras": [{**p, "inicio": p["inicio"] + t, "fin": p["fin"] + t} for p in palabras]})
        t += dur + pausa
        os.remove(mp3); os.remove(wav)
    final = f"{carpeta}/narracion.wav"
    with wave.open(final, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(bytes(pcm))
    return final, escenas
