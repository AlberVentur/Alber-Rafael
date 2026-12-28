# YSI, episodio 01: La mochila de 500 kilos

| Entrega | Archivo |
| --- | --- |
| Episodio completo, 10:00, 1920×1080, 30 fps | `salida/YSI_E01_la_mochila_de_500_kilos.mp4` |
| Voz limpia, sin efectos | `public/voz.flac` |
| Inicio y fin de cada frase y palabra | `src/tiempos.json` |
| Tomas elegidas y medidas de la voz | `salida/informe_voz.txt` |

## PowerShell

```powershell
cd ysi
powershell -ExecutionPolicy Bypass -File .\preparar.ps1   # instala lo que falte
npm.cmd run estudio                                       # vista previa interactiva
npm.cmd run episodio                                      # crea el MP4 en salida\ (media hora o más)
```

Solo si quieres cambiar la voz:

```powershell
.\.venv\Scripts\python.exe voz\episodio_tomas.py 1,2          # dos tomas de cada bloque (se puede interrumpir)
.\.venv\Scripts\python.exe voz\episodio_tomas.py 7 14         # una toma nueva del párrafo 14
.\.venv\Scripts\python.exe voz\montar.py                      # elige tomas, ajusta pausas a 598 s y crea los tiempos
.\.venv\Scripts\python.exe voz\efectos.py                     # efectos de sonido
```

Los planos se enganchan a palabras del guion, así que se recolocan solos al cambiar la voz. Para renderizar no hace falta el motor de voz: `preparar.ps1 -SinVoz` evita la descarga de unos 5 GB. La caché de tomas (`voz/cache`) no se guarda en Git: al regenerar saldrá el mismo timbre, pero no una lectura idéntica.

## Estructura

- `voz/narracion.txt`: guion hablado, un párrafo por bloque. `episodio_tomas.py` genera las tomas; `montar.py` las transcribe, las compara con el guion y monta la pista sin acelerar la voz.
- `src/guion/parte1.tsx`, `parte2.tsx`, `parte3.tsx`: los 131 planos. Cada uno empieza con una frase clave (`c`), una cámara (`cam`), los efectos (`s`) y el dibujo (`f`).
- `src/Episodio.tsx`: calcula los tiempos, la cámara, las transiciones, el sonido y el cierre con el logo. La composición `Revision` muestra dos fotogramas de cada plano.
- `src/personajes/`: figuras por capas con articulaciones; `Persona.tsx` contiene las fichas de todo el reparto y las edades de YSI (6, 9, 12 y 16).
- `src/Lugares.tsx`, `src/Pasillo.tsx`, `src/Objetos.tsx`: escenarios y objetos.

## Voz

- **Voz del canal: la 12, «mezcla cálida»**. Es la que usan todos los videos nuevos (`voz/referencia/ysi_voz.wav` y `voz/config.json`).
- El episodio 01 se hizo con la voz 1, «cálida» (`voz/referencia/voz_1_episodio_01.wav`). Para rehacerlo con la 12, borra o mueve antes `voz/cache/ep` y genera tomas nuevas: si no, `montar.py` reutiliza las de la voz 1.

Las dos son sintéticas: se diseñaron con texto mediante `Qwen3-TTS-12Hz-1.7B-VoiceDesign`, sin grabaciones de ninguna persona. Todos los párrafos se generan con `Qwen3-TTS-12Hz-1.7B-Base` a partir de la misma referencia para mantener el timbre.

## Licencias

- Qwen3-TTS: Apache 2.0, permite uso comercial (`licencias/Qwen3-TTS-LICENSE.txt`). Fuente: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base
- faster-whisper: MIT. Solo mide los tiempos; no suena en el video.
- Remotion: gratis, también para uso comercial, para particulares y empresas de hasta 3 empleados (`licencias/Remotion-LICENSE.md`).
- Letra de cuadernos y etiquetas: Patrick Hand, SIL Open Font License (`licencias/PatrickHand-LICENSE.txt`).
- Efectos de sonido y dibujos: hechos con código para este proyecto. El logo final es tu imagen original. No hay música.

# Episodio 02: 1.000 kilos en cada pierna

| Entrega | Archivo |
| --- | --- |
| Episodio completo, 10:00, 1920×1080, 30 fps | `salida/YSI_E02_mil_kilos_en_cada_pierna.mp4` |
| Miniatura | `salida/YSI_E02_miniatura.jpg` |
| Voz 12 y música | `public/voz_e02.flac`, `public/musica_e02.flac` |
| Planos (139) | `src/e02/a.tsx`, `b.tsx`, `c.tsx` |

Aspecto 3D:

- **Personajes**: `src/tresd/gl.ts` (motor WebGL2), `mallas.ts`, `cuerpo.ts` y `cara.ts`. `Persona.tsx` calcula la postura y los dibuja en 3D en cada fotograma. La composición `Elenco` muestra todo el reparto.
- **Escenarios**: `tres_d/fondos.py` los modela y dibuja con Blender (`pip install bpy`): `python tres_d/fondos.py CARPETA 36 estadio,cuarto`. Las imágenes van en `public/fondos/`: JPG, o PNG si llevan transparencia. `src/tresd/Fondos.tsx` las coloca y añade público, nubes, agua y lluvia.
- **Renderizar**: `npm.cmd run episodio02` (`remotion.config.ts` ya activa WebGL). `Revision02` muestra dos fotogramas de cada plano.
- El episodio 01 ya entregado conserva su aspecto original en `salida/`; si se vuelve a renderizar, saldrá con el aspecto 3D.
- Blender (GPL) solo se usa como programa: las imágenes que crea son tuyas y se pueden monetizar.

# Episodio 03: ¿Y si tu papá te entrenara en secreto durante 10 años?

| Qué | Dónde |
|---|---|
| Episodio completo, 10:00, 1920×1080, 30 fps | `salida/YSI_E03_papa_te_entrena_en_secreto.mp4` |
| Miniatura | `salida/YSI_E03_miniatura.jpg` |
| Guion y ajustes de la voz | `voz/e03/` |
| Voz 12 y música | `public/voz_e03.flac`, `public/musica_e03.flac` |
| Planos (130) y objetos | `src/e03/a.tsx`, `b.tsx`, `c.tsx`, `cosas.tsx` |
| Escenarios nuevos (gimnasio, grada, escalera) | `tres_d/fondos.py` |

Mismo motor y pasos que el episodio 02 (`EP=e03`, `Episodio03`, `Revision03`). A los 15 segundos el narrador pide suscribirse y dejar el like.

## Episodio 04 · ¿Y si adoptaras un PERRITO abandonado sin saber que era el último DRAGÓN del mundo?

| Qué | Dónde |
|---|---|
| Episodio completo, 15:00, 1920×1080, 30 fps | `salida/YSI_E04_perrito_dragon.mp4` |
| Miniatura | `salida/YSI_E04_miniatura.jpg` |
| Guion y ajustes de la voz | `voz/e04/` |
| Voz 12, música y efectos | `public/voz_e04.flac`, `public/musica_e04.flac`, `voz/efectos_e04.py` |
| Planos (150) y objetos | `src/e04/a.tsx`, `b.tsx`, `c.tsx`, `cosas.tsx` |
| Chispa, el perrito dragón, en 3D | `src/tresd/chispa.ts`, `src/personajes/Chispa.tsx` |

Mismos pasos que el episodio 03 (`EP=e04`, `Episodio04`, `Revision04`). La duración se cambia con el último número de `crearEpisodio` y `fin` en `voz/e04/ajustes.json`.
