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

## Historias con diálogo (sin narrador)

`guiones/terror_333.json` es una historia de terror en primera persona de unos 60 s en la que solo hablan los personajes:

```bash
python generate_video.py guiones/terror_333.json --salida out/terror.mp4
```

- `personajes`: cada uno con su `voz`, `velocidad`, `tono`, `filtro` (`telefono`, `eco` o un filtro de FFmpeg) y `color` de subtítulo.
- En cada escena: `personaje`, `texto` y `pausa`. Una escena sin texto con `duracion` es un silencio.
- `sfx` genera un efecto por código antes de la frase: `campana`, `estatica`, `colgado`, `apagon`, `golpe`.
- Escenas nuevas: `telefono` (el móvil en la mano, en primera persona; `pantalla`, `llamada`, `seg`),
  `cliente` con `cerca` (primer plano) o `fantasma`, y `mostrador` con `vacio`.
- Efectos de imagen: `tinte` (p. ej. `[200, 70, 65]` para rojo oscuro) y `parpadeo` (fluorescente que falla).
