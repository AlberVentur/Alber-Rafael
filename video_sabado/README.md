# «Sábado» — video animado generado 100 % por código

Clip de ~30 s en segunda persona («tú») con un personaje de cabeza negra
brillante y pelo rizado, narrado por una voz masculina, con música de marimba
y efectos sintetizados. Todo (escenas, animación, música, sfx, mezcla y
exportación) se genera con Python.

## Estructura

```
video_sabado/
├── main.py              # pipeline completo (CLI)
├── config.py            # resolución, voz, guion (BEATS), duración, mezcla
├── requirements.txt
├── voces_elevenlabs/    # voz_A.mp3 = narración «Narrador Sábado» (ElevenLabs)
├── blender3d/           # motor 3D (se ejecuta dentro de Blender)
│   ├── lib.py           #   primitivas, materiales procedurales, luces, cámara
│   ├── char3d.py        #   personaje + rig (ojos/expresiones, caminar/correr)
│   ├── sets.py          #   escenarios: habitación, calle, sala, baño, puerta
│   ├── shots.py         #   los 10 planos y su animación
│   └── render_shot.py   #   renderiza un plano (Eevee)
└── src/
    ├── tts.py           # voz: archivo (ElevenLabs), Piper/Sharvard, edge-tts, espeak
    ├── timeline.py      # tiempos de cada plano a partir de la voz
    ├── music.py         # música sintetizada (marimba, bajo, pads, campanillas)
    ├── sfx.py           # efectos sintetizados (alarma, pasos, pestillo...)
    ├── mixer.py         # mezcla con ducking + loudnorm (ffmpeg)
    ├── render3d.py      # lanza Blender por plano y monta los fotogramas
    ├── render.py        # motor 2D alternativo (Pillow) + exportación moviepy
    ├── painter.py, character.py, scenes/   # motor 2D
    └── audio_io.py
```

## Instalación

```bash
# Sistema (Ubuntu/Debian)
sudo apt install ffmpeg blender xvfb          # xvfb sólo en servidores sin pantalla
# opcional, voces offline:
sudo apt install espeak-ng mbrola-mx2

# Python
pip install -r requirements.txt
```

En Windows/macOS instala Blender desde blender.org y asegúrate de que el
comando `blender` esté en el PATH (no hace falta xvfb).

## Uso

```bash
python main.py                         # video 3D completo -> output/sabado.mp4
python main.py --stills                # 1 fotograma por plano (output/stills3d/)
python main.py --stills --shots 3,4    # sólo algunos planos
python main.py --engine 2d             # versión 2D rápida (Pillow)
python main.py --tts piper --speaker M # voz Sharvard en vez de la grabación
```

Los planos ya renderizados se reutilizan (build/frames3d/); bórralos para
volver a renderizar. En 4 CPU sin GPU, Eevee tarda ~2–4 s por fotograma.

## Ajustes rápidos (config.py)

- `BEATS`: orden de planos, frase de cada uno y pausas.
- `TARGET_MIN/MAX`: duración total deseada.
- `NARRATION_FILE` / `TTS_BACKEND`: origen de la voz.
- `SAMPLES_3D`: calidad del render 3D.
- `MUSIC_LEVEL_DB`, `MUSIC_DUCK_DB`, `SFX_LEVEL_DB`, `LOUDNESS_LUFS`: mezcla.
- Paleta de colores (apagada): `blender3d/sets.py`, diccionario `P`.
- Efectos grabados: pon `assets/sfx/<nombre>.wav` y sustituyen a los sintetizados.
