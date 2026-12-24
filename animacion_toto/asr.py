import sys, json
from faster_whisper import WhisperModel
import librosa
m = WhisperModel("small", device="cpu", compute_type="int8")
res = {}
for f in sys.argv[1:]:
    segs, _ = m.transcribe(librosa.load(f, sr=16000)[0], language="es", word_timestamps=True, beam_size=5)
    words = [(w.word.strip(), round(w.start,2), round(w.end,2), round(w.probability,2)) for s in segs for w in s.words]
    res[f] = words
    print(f, '|', ' '.join(w[0] for w in words), '| end', words[-1][2] if words else None, flush=True)
json.dump(res, open('asr.json','w'), ensure_ascii=False)
