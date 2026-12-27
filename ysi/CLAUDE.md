# Canal YSI: preferencias del usuario

- **Voz:** todo video nuevo se narra con la **voz 12 (mezcla cálida)**. Referencia: `voz/referencia/ysi_voz.wav`; ajustes: `voz/config.json`. No usar otra salvo que el usuario la pida.
- **Personajes:** todos como YSI: piel blanca, cabeza redonda, ojos negros ovalados. Se distinguen por pelo y ropa.
- **Aspecto 3D (el que eligió el usuario):** volumen y tela en la ropa, sombras violetas, contorno oscuro y escenarios con sol. Personajes: `src/tresd/` (motor WebGL propio que usa `Persona.tsx`). Escenarios: `tres_d/fondos.py` (Blender) → `public/fondos/`. Ver «Episodio 02» en `README.md`.
- Responder en español. Herramientas gratis y con licencia apta para monetizar en YouTube.
- Guía de producción y comandos: `README.md`.

## Videos nuevos

- **Protagonista: YSI, el de la sudadera verde** (`ysi16` y otras edades en `Persona.tsx`), con su reparto (Bruno, Sara…) y el pasillo azul (`Pasillo.tsx`). El usuario probó la serie «El chico de azul» y pidió volver a YSI: no usar `azul`, `rival` ni `PasilloCalido` salvo que los pida.
- Cuando el usuario envíe un **título**, convertirlo en una historia original en español latino. Sin otra duración indicada: prueba de **10 s, 1920×1080, 30 fps, 22–27 palabras**.
- Ejemplo completo: `CortoMochila.tsx` + `voz/tomas_corto.py` + `voz/mezcla_mochila.py`.
- Narración en segunda persona; la boca solo se mueve con el diálogo del personaje. Empezar con acción, sin logos ni introducciones.
- Actuación: mirada → cejas y cabeza → torso → mano. Los dedos tocan el objeto antes de levantarlo. Alternar acción y reacción; no repetir incidentes entre episodios.
- Comprobar el MP4 (300 cuadros, manos, ojos, sonido) y decir las limitaciones reales.
