"""
Genera la voz de narración para el vídeo
"Motivación vs Disciplina vs Obsesión: 365 días en una barra".

Uso:
    pip install edge-tts
    python voz.py            -> crea out/voz_prueba.mp3 (unos 10 segundos)

Necesita ffmpeg instalado para unir las frases con pausas.
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts

# Si estás detrás de un proxy con su propio certificado, pon su ruta en CA_BUNDLE.
if os.environ.get("CA_BUNDLE"):
    import certifi
    certifi.where = lambda: os.environ["CA_BUNDLE"]

VOZ = "es-ES-AlvaroNeural"   # otras: es-MX-JorgeNeural, es-AR-TomasNeural, es-ES-ElviraNeural
VELOCIDAD = "-5%"            # más lento = más dramático
TONO = "-6Hz"                # más grave = más épico

# (frase, pausa en segundos después de la frase)
GUION = [
    ("Tres hombres.", 0.35),
    ("Una barra.", 0.35),
    ("Trescientos sesenta y cinco días.", 0.5),
    ("Motivación empezó con fuerza.", 0.3),
    ("Disciplina nunca faltó.", 0.4),
    ("Pero Obsesión...", 0.4),
    ("Obsesión no sabía parar.", 0.0),
]

OUT = "out"


async def frase(texto: str, archivo: str) -> None:
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    com = edge_tts.Communicate(texto, VOZ, rate=VELOCIDAD, pitch=TONO, proxy=proxy)
    await com.save(archivo)


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *args], check=True)


def main() -> None:
    # python voz.py                      -> muestra de 10 s (out/voz_prueba.mp3, out/tiempos.json)
    # python voz.py guion_largo.txt largo -> out/voz_largo.mp3 y out/tiempos_largo.json
    global GUION
    nombre = "prueba"
    if len(sys.argv) > 2:
        GUION = []
        for linea in open(sys.argv[1], encoding="utf-8"):
            if linea.strip():
                texto, pausa = linea.rstrip("\n").split("|")
                GUION.append((texto, float(pausa)))
        nombre = sys.argv[2]
    os.makedirs(OUT, exist_ok=True)
    partes = []
    tiempos = []
    t = 0.0
    for i, (texto, pausa) in enumerate(GUION):
        mp3 = f"{OUT}/frase_{i}.mp3"
        wav = f"{OUT}/frase_{i}.wav"
        print(f"  {i + 1}/{len(GUION)} {texto}")
        asyncio.run(frase(texto, mp3))
        # recorta el silencio del principio y del final de cada frase
        ffmpeg("-i", mp3, "-af",
               "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
               "silenceremove=start_periods=1:start_threshold=-45dB,areverse",
               "-ar", "44100", "-ac", "1", wav)
        partes.append(wav)
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                    "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
        tiempos.append({"texto": texto, "inicio": round(t, 3), "fin": round(t + dur, 3)})
        t += dur + pausa
        if pausa:
            sil = f"{OUT}/pausa_{i}.wav"
            ffmpeg("-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(pausa), sil)
            partes.append(sil)

    lista = f"{OUT}/lista.txt"
    with open(lista, "w") as f:
        for p in partes:
            f.write(f"file '{os.path.abspath(p)}'\n")
    ffmpeg("-f", "concat", "-safe", "0", "-i", lista,
           "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "192k",
           f"{OUT}/voz_{nombre}.mp3")

    with open(f"{OUT}/tiempos.json" if nombre == "prueba" else f"{OUT}/tiempos_{nombre}.json", "w", encoding="utf-8") as f:
        json.dump(tiempos, f, ensure_ascii=False, indent=1)

    for p in partes + [lista] + [f"{OUT}/frase_{i}.mp3" for i in range(len(GUION))]:
        os.remove(p)
    print(f"Listo: {OUT}/voz_{nombre}.mp3")


if __name__ == "__main__":
    sys.exit(main())
