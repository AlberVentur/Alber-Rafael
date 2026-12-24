import sys, time, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4); torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
L = ["Su mamá le pidió sacar la basura.",
     "Él jaló con todas sus fuerzas, y salió volando.",
     "Adentro había cincuenta kilos de pesas.",
     "Su mamá se moría de risa.",
     "Esa noche, él metió las pesas en la cartera de su mamá.",
     "Ella la quiso levantar, y terminó en el piso.",
     "Ahora, el que se ríe es él."]
for i, txt in enumerate(L):
    t0 = time.time()
    wav = m.generate(txt, language_id="es", audio_prompt_path="ref.wav", exaggeration=0.5, cfg_weight=0.3, temperature=0.7)
    ta.save(f"v3/p_{i}.wav", wav, m.sr); print(i, round(wav.shape[-1]/m.sr,2), 's', round(time.time()-t0), flush=True)
