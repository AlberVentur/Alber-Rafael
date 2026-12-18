# El micro de las 11: corto de terror automatizado

Este pipeline genera un video de terror en primera persona que pasa dentro de un micro de noche. Todo sale de un guion en JSON y queda montado en un `.mp4` sin editar nada a mano.

```
guion JSON → voces (edge-tts) + tiempos por palabra → escena 3D (three.js) + subtítulos → FFmpeg → MP4
```

- **Imagen (motor 3D, por defecto):** modelos low-poly con sombreado tipo cartoon y contornos negros. Se ve el pasillo con asientos rojos, la franja verde, el cartel TIMBRE, la señora a tu lado, el chofer y la ciudad pasando por las ventanas. En la escena del celular aparecen la mano, el chat con la nota de voz y la notificación.
- **Audio:** cada personaje tiene su propia voz neural (edge-tts). La de la mamá suena filtrada como nota de voz y la del chofer lleva eco. También hay efectos de timbre y notificación y un rumor de motor muy bajo. No lleva música.
- **Subtítulos:** salen grandes abajo, con un color por personaje (la mamá va en cursiva), y aparecen exactamente cuando se dice cada palabra.
- **Salida:** `salida/video_autobus_terror.mp4`, en 1920x1080 a 30 fps con H.264 y AAC. Con `--formato vertical` sale en 1080x1920.

## 1. Instalación

```bash
cd autobus-terror
./setup.sh
```

`setup.sh` hace lo siguiente:

1. Comprueba Python 3.9 o superior, pip, ffmpeg y Node.js. Si falta alguno, muestra el comando exacto para instalarlo:
   - macOS: `brew install ffmpeg node`
   - Ubuntu/Debian: `sudo apt install -y ffmpeg nodejs npm`
   - Windows: `winget install Gyan.FFmpeg` y `winget install OpenJS.NodeJS.LTS`
2. Crea `.venv` e instala `edge-tts`, `Pillow` y `numpy`.
3. Descarga `three.js` y Playwright con Chromium, que el motor 3D usa para renderizar sin abrir ventana.

## 2. Generar el video

```bash
source .venv/bin/activate
python generar_video.py                                   # video completo (~29 s)
python generar_video.py guiones/autobus_demo.json --salida salida/demo.mp4   # demo de ~10 s
python generar_video.py --formato vertical                # 9:16 para Shorts/TikTok/Reels
python generar_video.py --motor 2d                        # estilo ilustrado 2.5D (no necesita Node)
```

## 3. Cómo verificar cada parte

| Parte | Comando | Qué revisar |
|---|---|---|
| Herramientas y voces | `python generar_video.py --verificar` | Que aparezcan ✔ para ffmpeg y node, y que se creen `salida/voces.wav` y `salida/tiempos.json` |
| Voces | Escucha `salida/voces.wav` | Que cada personaje suene distinto y la mamá suene como nota de voz |
| Tiempos | Abre `salida/tiempos.json` | Inicio y fin de cada bloque y de cada palabra, en segundos |
| Imagen 3D | `python generar_video.py --prueba 1 7 15 26` | Fotogramas sueltos en `salida/prueba3d_*.png`, sin renderizar todo el video |
| Video final | `ffprobe salida/video_autobus_terror.mp4` | Que diga `h264`, `1920x1080`, `30 fps` y `aac` |

## 4. Cambiar la historia

Edita `guiones/autobus.json`. Cada bloque puede llevar estos campos:

- `personaje`: `senora`, `joven`, `chofer` o `mama`. También puede ser una lista, como `["senora","chofer"]`, y entonces hablan a coro.
- `texto`: lo que dice el personaje. Los subtítulos salen de este texto.
- `camara`: `senora`, `senora_cerca`, `pasillo`, `timbre` o `telefono`.
- `senora_mira`: `camara`, `frente` o `ventana`. La señora gira la cabeza hacia ahí. `giro_retraso` y `giro_dur` controlan cuándo empieza el giro y cuánto dura.
- `sfx`: `timbre`, `notificacion`, `frenazo` o `golpe`. El efecto suena antes de la frase.
- `pausa`: el silencio después del bloque.
- Otros efectos: `temblor`, `parpadeo`, `oscuro` (de 0 a 1) y `pasajeros_miran` (todos los pasajeros giran la cabeza hacia ti).

Las voces, la velocidad, el tono, el filtro (`telefono`, `nota_de_voz`, `eco`) y el color de los subtítulos se cambian en `personajes`.

**Clips propios (motor 2D):** añade `"clip": "mis_clips/toma.mp4"` a un bloque y ese video se usa de fondo, recortado a 9:16. Con `"superponer": "telefono"` además se dibuja el celular encima.

## Archivos

```
setup.sh              instala y comprueba todo
generar_video.py      programa principal
guiones/              autobus.json (completo) y autobus_demo.json (10 s)
motor/voz.py          voces edge-tts, efectos, ambiente y tiempos por palabra
motor/subtitulos.py   frases cortas sincronizadas
motor/render3d.js     abre Chromium sin ventana y manda los fotogramas a FFmpeg
motor/web/escena.js   la escena 3D (three.js): micro, personajes, cámara y celular
motor/escenas.py      motor 2D alternativo (Pillow) con soporte para clips propios
```
