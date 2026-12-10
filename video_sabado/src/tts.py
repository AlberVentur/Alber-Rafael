"""
Generación de la locución (TTS) en español con voz masculina.

Backends:
  * "piper"  -> Piper con la voz Sharvard (es_ES), neuronal y 100 % local.
                Descarga el modelo .onnx una sola vez desde Hugging Face.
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


def ensure_piper_model():
    """Descarga (una vez) el modelo de Piper y su .json a assets/voices/."""
    import urllib.request

    config.VOICE_MODELS.mkdir(parents=True, exist_ok=True)
    onnx = config.VOICE_MODELS / f"{config.PIPER_VOICE}.onnx"
    for path, url in ((onnx, config.PIPER_VOICE_URL),
                      (onnx.with_suffix(".onnx.json"), config.PIPER_VOICE_URL + ".json")):
        if not path.exists() or path.stat().st_size == 0:
            print(f"  [tts] descargando {url}")
            tmp = path.with_suffix(path.suffix + ".part")
            urllib.request.urlretrieve(url, tmp)
            tmp.rename(path)
    return onnx


_piper_cache = {}


def _synth_piper(text, out_path):
    import json
    import wave

    try:
        from piper_tts import PiperVoice, SynthesisConfig
    except ImportError:
        from piper import PiperVoice, SynthesisConfig

    onnx = ensure_piper_model()
    if "voice" not in _piper_cache:
        _piper_cache["voice"] = PiperVoice.load(onnx)
        meta = json.loads(onnx.with_suffix(".onnx.json").read_text())
        _piper_cache["speakers"] = meta.get("speaker_id_map", {})
    voice, speakers = _piper_cache["voice"], _piper_cache["speakers"]
    sid = speakers.get(config.PIPER_SPEAKER) if speakers else None
    if speakers and sid is None:
        raise RuntimeError(f"Hablante '{config.PIPER_SPEAKER}' no existe; hay: {list(speakers)}")
    syn = SynthesisConfig(speaker_id=sid, length_scale=config.PIPER_LENGTH_SCALE,
                          noise_scale=config.PIPER_NOISE_SCALE,
                          noise_w_scale=config.PIPER_NOISE_W)
    wav = Path(out_path).with_suffix(".piper.wav")
    with wave.open(str(wav), "wb") as wf:
        voice.synthesize_wav(text, wf, syn_config=syn)
    return wav


BACKENDS = {"piper": _synth_piper, "edge": _synth_edge, "espeak": _synth_espeak}


def split_narration(path, n_lines, sr=44100, win=0.02, thresh_db=-38.0):
    """
    Corta una narración completa en `n_lines` frases usando las
    `n_lines - 1` pausas más largas (las comas dejan pausas más cortas).
    """
    import numpy as np

    x = load_audio(path, sr)
    hop = int(win * sr)
    frames = len(x) // hop
    lvl = np.array([np.abs(x[i * hop:(i + 1) * hop]).max() for i in range(frames)])
    silent = lvl < 10 ** (thresh_db / 20) * lvl.max()
    gaps, i = [], 0
    while i < frames:
        if silent[i]:
            j = i
            while j < frames and silent[j]:
                j += 1
            if i > 0 and j < frames:            # sólo pausas internas
                gaps.append((j - i, i, j))
            i = j
        else:
            i += 1
    cuts = sorted(sorted(gaps, reverse=True)[: n_lines - 1], key=lambda g: g[1])
    if len(cuts) != n_lines - 1:
        raise RuntimeError(f"Sólo encontré {len(cuts) + 1} frases, se esperaban {n_lines}")
    bounds = [0] + [((a + b) // 2) * hop for _, a, b in cuts] + [len(x)]
    return [trim_silence(x[bounds[k]:bounds[k + 1]], sr) for k in range(n_lines)]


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
    order = ["piper", "edge", "espeak"] if backend == "auto" else [backend]

    if backend == "clone":
        import json, os, subprocess
        jobs = [dict(text=t_, out=str(out_dir / f"line_{i:02d}.wav"))
                for i, t_ in enumerate(lines) if t_]
        if force:
            for j in jobs:
                Path(j["out"]).unlink(missing_ok=True)
        spec = out_dir / "clone_jobs.json"
        spec.write_text(json.dumps(dict(style=config.CLONE_STYLE, jobs=jobs), ensure_ascii=False))
        if any(not Path(j["out"]).exists() for j in jobs):
            env = dict(os.environ, HF_HUB_DISABLE_XET="1", COQUI_TOS_AGREED="1")
            subprocess.run([config.CLONE_PYTHON, str(config.ROOT / "src" / "clone_batch.py"), str(spec)],
                           check=True, env=env)
        results = []
        for i, text in enumerate(lines):
            if not text:
                results.append(None)
                continue
            audio = trim_silence(load_audio(out_dir / f"line_{i:02d}.wav", sr), sr)
            results.append(dict(path=out_dir / f"line_{i:02d}.wav", duration=len(audio) / sr,
                                samples=audio))
            print(f"  [tts] {i:02d} {len(audio)/sr:5.2f}s  «{text}»")
        return results

    if backend == "file":
        texts = [t_ for t_ in lines if t_]
        segs = iter(split_narration(config.NARRATION_FILE, len(texts), sr))
        results = []
        for i, text in enumerate(lines):
            if not text:
                results.append(None)
                continue
            audio = next(segs)
            final = out_dir / f"line_{i:02d}.wav"
            save_wav(final, audio, sr)
            results.append(dict(path=final, duration=len(audio) / sr, samples=audio))
            print(f"  [tts] {i:02d} {len(audio)/sr:5.2f}s  «{text}»")
        print(f"  [tts] narración cortada de {config.NARRATION_FILE.name}")
        return results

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
