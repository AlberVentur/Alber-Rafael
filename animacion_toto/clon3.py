import torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
J = [("2a","Adentro había cincuenta kilos de pesas."),("2b","Adentro había dos pesas, de veinticinco kilos."),("2c","Adentro, había cincuenta kilos de pesas."),
     ("3a","Su mamá se moría de risa."),("3b","Su mamá, se moría de la risa."),
     ("6a","Y ahora, el que se ríe es él."),("6b","Ahora, el que se está riendo, es él."),("6c","Ahora el que se ríe, es él.")]
for i,(k,txt) in enumerate(J):
    torch.manual_seed(100+i)
    wav = m.generate(txt, language_id="es", audio_prompt_path="ref.wav", exaggeration=0.5, cfg_weight=0.4, temperature=0.6)
    ta.save(f"v4/t_{k}.wav", wav, m.sr); print(k, flush=True)
