# Turno de noche 3:33: vídeos verticales de misterio generados por código

Guion (JSON) → voz (edge-tts, con el tiempo de cada palabra) → escenas 2.5D nocturnas (Pillow)
→ subtítulos palabra a palabra → `out/video_final.mp4` (1080x1920, 30 fps, H.264 + AAC).

## Desde cero

```bash
./setup.sh                      # comprueba python3/ffmpeg, crea .venv e instala edge-tts, pillow y numpy
source .venv/bin/activate       # en Windows: .venv\Scripts\activate
python generate_video.py guiones/turno_333_demo.json          # demo de ~11 s
python generate_video.py guiones/turno_333.json --salida out/historia.mp4   # historia completa
python generate_video.py guiones/turno_333.json --prueba 5 20 # solo PNG de prueba en out/tmp/
```

Si falta ffmpeg: `brew install ffmpeg` (macOS), `sudo apt install ffmpeg` (Ubuntu) o `winget install Gyan.FFmpeg` (Windows).

## Estructura

| Archivo | Qué hace |
|---|---|
| `generate_video.py` | Orquesta todo y manda los fotogramas a FFmpeg por tubería (sin PNG intermedios). |
| `pipeline/voz.py` | Locución con edge-tts por escena, recorta silencios y devuelve los tiempos de cada palabra. |
| `pipeline/escenas.py` | Escenas 2.5D: fachada, reloj 3:33, cliente, calle, mostrador, llama. Luces, conos y viñeta. |
| `pipeline/subtitulos.py` | Subtítulos grandes y centrados, uno por palabra, con "pop" y reemplazos (`tres treinta y tres` → `3:33`). |
| `guiones/*.json` | El guion: voz, velocidad, tono y una lista de escenas con su texto y pausa. |

## Escribir tu propia historia

Cada entrada de `escenas` lleva `escena` (`exterior`, `reloj`, `cliente`, `calle`, `mostrador`, `llama`),
`texto` y `pausa`. Opciones: `"hora": "3:34"` en `reloj`, `"apagon": true` en `exterior`, `"cerca": true` en `llama`.
Voces recomendadas: `es-MX-JorgeNeural` (grave, mexicana), `es-ES-AlvaroNeural`, `es-CO-GonzaloNeural`.
