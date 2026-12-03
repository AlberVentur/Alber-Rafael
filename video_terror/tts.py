import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro(sys.argv[1]+"/kokoro-v1.0.onnx", sys.argv[1]+"/voices-v1.0.bin")
print([v for v in k.get_voices() if v[0] in "e"])
jobs = [("narr_alex","em_alex",0.92,"Anoche revisé la cámara del cuarto de mi hija. Ella dormía... pero había alguien parado al lado de su cama."),
        ("narr_santa","em_santa",0.92,"Anoche revisé la cámara del cuarto de mi hija. Ella dormía... pero había alguien parado al lado de su cama."),
        ("kid_dora","ef_dora",0.85,"Papi... no le digas que lo viste.")]
for name,v,sp,t in jobs:
    a,sr = k.create(t, voice=v, speed=sp, lang="es")
    sf.write(sys.argv[2]+f"/{name}.wav", a, sr); print(name, len(a)/sr)
