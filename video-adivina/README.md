# Short "¿Dónde está la pelota?" (juego de los 3 vasos)

Es un Short vertical de 50 segundos (1080x1920, 30 fps) con el estilo neón de los videos de "sigue la pelota":
- El texto de arriba sale palabra por palabra, al ritmo de la voz, con algunas palabras resaltadas.
- Hay una barra de dificultad que pasa de verde a rojo.
- Al final viene una cuenta regresiva, la revelación con "¡ERA ESTA!" y el cierre "envíaselo a alguien".

## Audio
- **Voz:** ElevenLabs (modelo eleven_v4, voz "Adam – Energetic, Dynamic & Fun"), en `audio/voz.mp3`. Los tiempos de cada palabra están en `audio/palabras.json`.
- **Efectos de ElevenLabs:** `audio/whoosh.mp3` (cuando se mueven los vasos) y `audio/tic.mp3` (cuenta regresiva).
- **Sintetizado aquí** (se acabaron los créditos de ElevenLabs): `sonidos.py` hace el golpe del vaso y el sonido de acierto, y `musica.py` hace la música de fondo, que acelera con la dificultad.

## Generar el video
```bash
python3 plan.py                          # tiempos, movimientos de los vasos y mezcla -> salida/plan.json, salida/audio.wav
python3 musica.py && python3 plan.py     # (re)hacer la música y volver a mezclar
node render.js --prueba 3 20 44          # cuadros sueltos de prueba
node render.js --procesos 4              # video completo -> salida/video.mp4
```
- `render.js` usa Playwright con Chromium y FFmpeg.
- La animación completa está en `web/index.html` (canvas 2D) y la tipografía es Poppins (`fuentes/`).

## Cambiar la respuesta o la dificultad
- En `plan.py`, `NIVELES` define la velocidad de cada etapa.
- El programa busca solo una semilla para que la pelota termine en el **vaso 1**, que es lo que dice la voz. Si cambias la respuesta en la voz, cambia también la condición `== 0` (vaso 1).
