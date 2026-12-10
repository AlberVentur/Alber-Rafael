"""
Generación de la locución (TTS) en español con voz masculina.

Backends:
  * "edge"   -> edge-tts (voces neuronales de Microsoft, muy naturales).
                Necesita internet con WebSockets hacia speech.platform.bing.com.
  * "espeak" -> espeak-ng (+ MBROLA mx2 si está instalada). 100 % offline,
                más robótica; útil para probar tiempos sin conexión.
  * "auto"   -> intenta edge y, si falla, cae a espeak.

Para añadir otro motor (ElevenLabs, Piper, Coqui...) basta con escribir una
función `_synth_<nombre>(text, out_path)` que produzca un archivo de audio y
registrarla en BACKENDS.
"""
import asyncio
import shutil
import subprocess
from pathlib import Path

import config
from src.audio_io import load_audio, save_wav, trim_silence


# --------------------------------------------------------------------------
# Backends
# --------------------------------------------------------------------------
def _synth_edge(text, out_path):
    import edge_tts  # import tardío: sólo hace falta si se usa este backend

    mp3 = Path(out_path).with_suffix(".mp3")

    async def run():
        com = edge_tts.Communicate(text, config.EDGE_VOICE,
                                   rate=config.EDGE_RATE, pitch=config.EDGE_PITCH)
        await com.save(str(mp3))

    asyncio.run(run())
    if not mp3.exists() or mp3.stat().st_size == 0:
        raise RuntimeError("edge-tts no devolvió audio")
    return mp3


def _espeak_voice():
    """Usa la voz MBROLA si está instalada; si no, la voz latina de espeak."""
    v = config.ESPEAK_VOICE
    if v.startswith("mb-"):
        if not Path("/usr/share/mbrola", v[3:]).exists():
            return config.ESPEAK_FALLBACK_VOICE
    return v


def _synth_espeak(text, out_path):
    exe = shutil.which("espeak-ng") or shutil.which("espeak")
    if not exe:
        raise RuntimeError("espeak-ng no está instalado (apt install espeak-ng mbrola-mx2)")
    wav = Path(out_path).with_suffix(".espeak.wav")
    subprocess.run([exe, "-v", _espeak_voice(), "-s", str(config.ESPEAK_SPEED),
                    "-w", str(wav), text], check=True, capture_output=True)
    return wav


BACKENDS = {"edge": _synth_edge, "espeak": _synth_espeak}


# --------------------------------------------------------------------------
# API pública
# --------------------------------------------------------------------------
def synthesize_lines(lines, backend=None, out_dir=None, sr=44100, force=False):
    """
    Genera un WAV limpio (mono, recortado) por frase.

    Devuelve una lista paralela a `lines` con dicts {path, duration, samples}
    (None para entradas sin texto). Reutiliza los WAV ya generados salvo
    que `force=True`.
    """
    backend = backend or config.TTS_BACKEND
    out_dir = Path(out_dir or config.VOICE_DIR)
    out_dir.mkdir(parents=True, exist_ok=True)
    order = ["edge", "espeak"] if backend == "auto" else [backend]

    results, used = [], None
    for i, text in enumerate(lines):
        if not text:
            results.append(None)
            continue
        final = out_dir / f"line_{i:02d}.wav"
        if final.exists() and not force:
            audio = load_audio(final, sr)
        else:
            audio, last_err = None, None
            for name in ([used] if used else order):
                try:
                    raw_path = BACKENDS[name](text, final)
                    audio = trim_silence(load_audio(raw_path, sr), sr)
                    used = name
                    break
                except Exception as e:  # noqa: BLE001 - probamos el siguiente
                    last_err = e
                    print(f"  [tts] backend '{name}' falló: {e}")
            if audio is None:
                raise RuntimeError(f"Ningún backend TTS funcionó: {last_err}")
            save_wav(final, audio, sr)
        results.append(dict(path=final, duration=len(audio) / sr, samples=audio))
        print(f"  [tts] {i:02d} {len(audio)/sr:5.2f}s  «{text}»")
    if used:
        print(f"  [tts] backend usado: {used}")
    return results
