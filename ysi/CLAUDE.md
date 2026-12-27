# Canal YSI: preferencias del usuario

- **Voz:** todo video nuevo se narra con la **voz 12 (mezcla cálida)**. Referencia: `voz/referencia/ysi_voz.wav`; ajustes: `voz/config.json`. No usar otra salvo que el usuario la pida.
- **Personajes:** todos como YSI: piel blanca, cabeza redonda, ojos negros ovalados. Se distinguen por pelo y ropa.
- Responder en español. Herramientas gratis y con licencia apta para monetizar en YouTube.
- Guía de producción y comandos: `README.md`.

## Serie «El chico de azul» (guía del usuario)

- Cuando el usuario envíe un **título**, convertirlo en una historia original en español latino. Sin otra duración indicada: prueba de **10 s, 1920×1080, 30 fps, 22–27 palabras**.
- Protagonista (`azul` en `Persona.tsx`): cabeza blanca sin pelo, ojos violeta `#220058`, línea `#1E0648`, sudadera `#125DE9`, cordones `#60DFEF`, pantalón azul noche, tenis claros. Rival (`rival`): copete negro, párpados bajos, cazadora óxido con franja crema.
- Escuela: `PasilloCalido.tsx`. Ejemplo completo: `CortoMochila.tsx` + `voz/tomas_corto.py` + `voz/mezcla_mochila.py`.
- Narración en segunda persona; la boca solo se mueve con el diálogo del personaje. Empezar con acción, sin logos ni introducciones.
- Actuación: mirada → cejas y cabeza → torso → mano. Los dedos tocan el objeto antes de levantarlo. Alternar acción y reacción; no repetir incidentes entre episodios.
- Comprobar el MP4 (300 cuadros, manos, ojos, sonido) y decir las limitaciones reales.
