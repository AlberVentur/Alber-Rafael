"""Mide tomas de voz: transcripción, tiempos por palabra, tono y pausas. Uso: python voz/medir.py a.wav b.wav"""
import subprocess, sys, numpy as np, parselmouth
from faster_whisper import WhisperModel
w = WhisperModel("modelos/faster-whisper-small", device="cpu", compute_type="int8")
def cargar(f):  # ffmpeg evita la incompatibilidad entre PyAV y faster-whisper
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)

for f in sys.argv[1:]:
    s = parselmouth.Sound(f)
    f0 = s.to_pitch(None, 65, 350).selected_array["frequency"]; f0 = f0[f0 > 0]
    med = np.median(f0); st = 12 * np.log2(f0 / med)
    hnr = s.to_harmonicity().values; hnr = hnr[hnr > -100].mean()
    seg, _ = w.transcribe(cargar(f), language="es", word_timestamps=True, beam_size=5)
    ws = [x for g in seg for x in g.words]
    wpm = len(ws) / (ws[-1].end - ws[0].start) * 60
    print(f"\n{f} {s.duration:.2f}s tono {med:.0f}Hz variación {st.std():.1f}st HNR {hnr:.1f} ritmo {wpm:.0f}ppm prob {np.mean([x.probability for x in ws]):.2f}")
    print(" ".join(f"{x.word.strip()}[{x.start:.2f}-{x.end:.2f}]" for x in ws))
