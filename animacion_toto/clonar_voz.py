import sys, time, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for i, txt in enumerate(sys.argv[2:]):
    t0 = time.time()
    wav = m.generate(txt, language_id="es", audio_prompt_path="ref.wav", exaggeration=float(sys.argv[1]), cfg_weight=0.5, temperature=0.75)
    ta.save(f"out_{i}.wav", wav, m.sr); print(i, wav.shape[-1]/m.sr, 's audio in', round(time.time()-t0), 's', flush=True)
