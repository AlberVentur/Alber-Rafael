# Short «Elige un número» (ruleta)
Vertical 1080x1920 · 30 s · estilo caricatura de la skill shorts-animados-3d (Remotion + three.js) · voz Edge TTS es-ES-AlvaroNeural.
- `ruleta_1080x1920.mp4`: video final (900 cuadros, -14 LUFS).
- `src/videos/ruleta/`: escena (`world.ts`), tiempos y giro (`story.ts`: número ganador `WIN = 7`), composición y textos (`Ruleta.tsx`).
  Se registra en `src/Root.tsx` del proyecto con id `Ruleta` (900 cuadros, 30 fps, 1080x1920); el motor es el de `shorts-zanzibar/src/videos/zanzibar/`.
- `partes.json` + `voz/`: frases de la voz; se colocan a 0,3 s, 7,3 s, 13,0 s y 20,0 s.
Para cambiar el número ganador: edita `WIN` en `story.ts` y el texto «siete» en `partes.json`, regenera la voz y vuelve a renderizar.
