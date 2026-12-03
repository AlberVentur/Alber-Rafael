import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro/kokoro-v1.0.onnx", "kokoro/voices-v1.0.bin")
for name,v,sp,t in [("dad1","em_alex",1.0,"Bueno, Sofi... esta es la casa nueva. ¿Te gusta?"),
                    ("kid1","ef_dora",1.05,"¡Me encanta!"),
                    ("kid2","ef_dora",1.05,"¡Papi! ¡Este cuarto es mío! ¡El de la ventana grande!")]:
    a,sr = k.create(t, voice=v, speed=sp, lang="es"); sf.write(f"c2/{name}.wav", a, sr); print(name, round(len(a)/sr,2))
