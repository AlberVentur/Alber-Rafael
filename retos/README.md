# Retos de Vista: serie de 5 Shorts

Videos verticales de 1080x1920 con la voz de ElevenLabs (Adam, `eleven_v4`). Los cinco usan el mismo estilo neón: subtítulos palabra a palabra, barra de dificultad, cuenta 3-2-1, revelación y una tarjeta final con el botón SEGUIR.

| # | Video | Título |
|---|-------|--------|
| 1 | `ejemplo/1_caja_pelotas.mp4` | ¿Cuántas pelotas quedaron en la caja? 📦 El 90% falla |
| 2 | `ejemplo/2_que_cambio.mp4` | ¿Qué cambió? 🧠 Solo 1 de cada 10 lo nota |
| 3 | `ejemplo/3_encuentra_intruso.mp4` | Encuentra el intruso en 5 segundos 🔍 ¿Puedes? |
| 4 | `ejemplo/4_luz_roja.mp4` | ¿Cuántas veces se encendió la luz roja? 🔴 Nadie acierta |
| 5 | `ejemplo/5_cable_foco.mp4` | ¿Qué cable enciende el foco? 💡 Sigue el cable con la vista |
| 6 | `ejemplo/6_sombra.mp4` | ¿Cuál es su sombra? 👀 Solo los más rápidos aciertan |
| 7 | `ejemplo/7_cuantos_cuadrados.mp4` | ¿Cuántos cuadrados ves? 🟦 Casi nadie lo dice bien |
| 8 | `ejemplo/8_ecuacion_emojis.mp4` | Solo genios resuelven esto 🍎🍌🥥 ¿Cuánto da? |
| 9 | `ejemplo/9_diamante.mp4` | ¿En qué caja quedó el diamante? 💎 Síguelo con la vista |
| 10 | `ejemplo/10_carrera.mp4` | ¿Quién gana la carrera? 🏁 Elige antes de verlo |
| 11 | `ejemplo/11_agua.mp4` | ¿Qué vaso se llena primero? 💧 El 95% falla |
| 12 | `ejemplo/12_llave.mp4` | ¿Qué llave abre el candado? 🔑 Solo una encaja |
| 13 | `ejemplo/13_engranajes.mp4` | ¿Qué engranaje gira igual que el rojo? ⚙️ Piénsalo bien |
| 14 | `ejemplo/14_balanza.mp4` | ¿Hacia dónde se inclina la balanza? ⚖️ El 90% falla |
| 15 | `ejemplo/15_bolas.mp4` | ¿Dónde cae la segunda bola? 🔴 Las flechas cambian |
| 16 | `ejemplo/16_cubos.mp4` | ¿Cuántos cubos hay? 🧊 Cuenta bien |
| 17 | `ejemplo/17_secuencia.mp4` | ¿Qué número sigue? 🔢 Solo el 5% acierta |
| 18 | `ejemplo/18_espejo.mp4` | ¿Qué hora se ve en el espejo? 🪞 Casi todos fallan |
| 19 | `ejemplo/19_colores.mp4` | ¿Cuántas palabras están en su color? 🎨 No leas, mira |
| — | `ejemplo/batalla_messi_vs_cristiano.mp4` | BATALLA DE SÚPER CHAT 🔥 ¿Messi o Cristiano Ronaldo? Resultado en 24 horas |
| — | `ejemplo/batalla_supremo_vs_carlos.mp4` | BATALLA DE SÚPER CHAT 🔥 ¿Supremo o Carlos Montesquieu? Resultado en 24 horas |

Del 6 al 19 terminan con la tarjeta de apoyo: Súper Gracias y «saldrás en el próximo video».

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
