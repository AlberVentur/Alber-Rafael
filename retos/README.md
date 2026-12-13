# Retos de Vista: serie de 5 Shorts

Videos verticales de 1080x1920 con la voz de ElevenLabs (Adam, `eleven_v4`). Los cinco usan el mismo estilo neón: subtítulos palabra a palabra, barra de dificultad, cuenta 3-2-1, revelación y una tarjeta final con el botón SEGUIR.

| # | Video | Título |
|---|-------|--------|
| 1 | `ejemplo/1_caja_pelotas.mp4` | ¿Cuántas pelotas quedaron en la caja? 📦 El 90% falla |
| 2 | `ejemplo/2_que_cambio.mp4` | ¿Qué cambió? 🧠 Solo 1 de cada 10 lo nota |
| 3 | `ejemplo/3_encuentra_intruso.mp4` | Encuentra el intruso en 5 segundos 🔍 ¿Puedes? |
| 4 | `ejemplo/4_luz_roja.mp4` | ¿Cuántas veces se encendió la luz roja? 🔴 Nadie acierta |
| 5 | `ejemplo/5_cable_foco.mp4` | ¿Qué cable enciende el foco? 💡 Sigue el cable con la vista |

## Cómo se arma uno

```
python3 plan.py <juego>                                                     # línea de tiempo, datos del juego, música y mezcla
NODE_PATH=/opt/node-tools/node_modules node render.js <juego> --procesos 4  # genera salida/<juego>/video.mp4
```

- `guiones/<juego>.json`: el texto de la voz por segmentos, con sus pausas y marcas. `guiones/<juego>.txt` es el texto que se le mandó a ElevenLabs.
- `audio/voz_<juego>.mp3` y `.json`: la toma de ElevenLabs con el tiempo de cada palabra. Si no existen, `plan.py` usa edge-tts.
- `juegos.py`: la lógica de cada reto (qué pasa y cuándo, y la respuesta correcta).
- `web/<juego>.js`: la animación del reto. `web/index.html` tiene todo lo común.
- `musica.py`: la música, sintetizada, que acelera con la dificultad.
