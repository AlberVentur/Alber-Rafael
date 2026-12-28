# Canal YSI: preferencias del usuario

- **Voz:** todo video nuevo se narra con la **voz 12 (mezcla cálida)**. Referencia: `voz/referencia/ysi_voz.wav`; ajustes: `voz/config.json`. No usar otra salvo que el usuario la pida.
- **Personajes:** todos como YSI: piel blanca, cabeza redonda, ojos negros ovalados. Se distinguen por pelo y ropa.
- **Aspecto 3D (el que eligió el usuario):** volumen y tela en la ropa, sombras violetas, contorno oscuro y escenarios con sol. Personajes: `src/tresd/` (motor WebGL propio que usa `Persona.tsx`). Escenarios: `tres_d/fondos.py` (Blender) → `public/fondos/`. Ver «Episodio 02» en `README.md`.
- Responder en español. Herramientas gratis y con licencia apta para monetizar en YouTube.
- Guía de producción y comandos: `README.md`.

## Videos nuevos

- **Protagonista: YSI, el de la sudadera verde** (`ysi16` y otras edades en `Persona.tsx`), con su reparto (Bruno, Sara…) y el pasillo azul (`Pasillo.tsx`). El usuario probó la serie «El chico de azul» y pidió volver a YSI: no usar `azul`, `rival` ni `PasilloCalido` salvo que los pida.
- Cuando el usuario envíe un **título**, convertirlo en una historia original en español latino. **Cada título que envíe se hace como el episodio 02**: 10 minutos (18 000 fotogramas) salvo que pida otra duración, aspecto 3D, voz 12, música, efectos y miniatura en 3D (petición expresa del usuario).
- Ejemplo completo: `CortoMochila.tsx` + `voz/tomas_corto.py` + `voz/mezcla_mochila.py`.
- A los **15 segundos** el narrador pide suscribirse y dejar su like, con botón animado (petición del usuario).
- Narración en segunda persona; la boca solo se mueve con el diálogo del personaje. Empezar con acción, sin logos ni introducciones.
- Actuación: mirada → cejas y cabeza → torso → mano. Los dedos tocan el objeto antes de levantarlo. Alternar acción y reacción; no repetir incidentes entre episodios.
- Comprobar el MP4 (300 cuadros, manos, ojos, sonido) y decir las limitaciones reales.
