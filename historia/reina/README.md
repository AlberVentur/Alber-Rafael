# ¿Qué pasaría si una reina se enamora de ti? — video narrativo horizontal (9 min)

Estilo del ejemplo: vector plano con degradados suaves, luz cálida, polvo flotante, viñeta y grano.
Personajes de cabeza negra redonda con ojos blancos.

- `guion.py` — 34 tomas (escena, acción, líneas por voz). Voces ElevenLabs: narrador Leon,
  reina Guadalupe, tú Isaak, consejero Malvar (Ezekiel), príncipe Edmundo (Juan Pablo).
- `audio/` — voces generadas + `cortes_*.json` (dónde empieza/termina cada línea) y `musica.mp3` (Eleven Music).
- `plan.py` — arma la línea de tiempo (~540 s) y la mezcla (voz + música con atenuación, −16 LUFS)
  → `salida/reina/plan.json` y `audio.wav`.
- `web/` — motor Canvas: `index.html` (cámara, filtro, rótulos), `personajes.js`, `escenarios.js`, `tomas.js`.
- `render.js` — `node render.js reina --prueba 12 80` (cuadros PNG) o `node render.js reina --procesos 4` (video).

Necesita `NODE_PATH=/opt/node-tools/node_modules` (Playwright + Chromium) y ffmpeg.
