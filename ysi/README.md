# YSI, episodio 01: muestra de 10 segundos

Estado: **en espera de aprobación** de la voz y la animación. El episodio completo no se ha producido.

| Entrega | Archivo |
| --- | --- |
| Video de muestra | `salida/YSI_muestra_10s.mp4` |
| Voz limpia, sin efectos | `salida/YSI_muestra_voz_limpia.wav` |

## PowerShell

```powershell
cd ysi
powershell -ExecutionPolicy Bypass -File .\preparar.ps1   # instala lo que falte
npm.cmd run muestra                                       # crea salida\YSI_muestra_10s.mp4
npm.cmd run estudio                                       # vista previa interactiva
.\.venv\Scripts\python.exe voz\voz.py                     # vuelve a generar la voz
.\.venv\Scripts\python.exe voz\voz.py --nuevas            # ignora la caché
.\.venv\Scripts\python.exe voz\efectos.py                 # efectos (después de voz.py)
```

Para renderizar no hace falta el motor de voz: `preparar.ps1 -SinVoz` evita la descarga de unos 5 GB.
La caché de voz no se guarda en Git, así que regenerar en otro equipo da una toma con el mismo timbre, pero no idéntica. La toma de esta muestra es `public/voz.wav`.

## Voz

- Motor: `Qwen/Qwen3-TTS-12Hz-1.7B-Base`, local, sin cuenta ni pagos. Licencia Apache 2.0.
- Timbre: `voz/referencia/ysi_voz.wav`. Es una voz sintética diseñada con texto mediante `Qwen3-TTS-12Hz-1.7B-VoiceDesign` (la descripción está en `voz/config.json`); no se usó ninguna grabación de una persona. Después se clonó con el modelo Base y se hizo más pausada (tempo 0,72) para que el motor aprenda ese ritmo.
- Todas las frases parten de esa referencia, para que el timbre no cambie entre párrafos.

Comparación con la misma frase:

| Voz | Tono mediano | Variación | Decisión |
| --- | --- | --- | --- |
| YSI narrador 01 (B1) | 128 Hz | 3,8 semitonos | Elegida |
| Diseño alternativo (A2) | 153 Hz | 2,6 semitonos | Medidas de voz más aniñada |
| Piper `es_MX-ald-medium` | 152 Hz | 2,4 semitonos | Más plana |

## Licencias

- Qwen3-TTS: Apache 2.0, permite uso comercial (`licencias/Qwen3-TTS-LICENSE.txt`). Fuente: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base
- faster-whisper: MIT. Solo mide los tiempos; no suena en el video.
- Remotion: gratis, también para uso comercial, para particulares y empresas de hasta 3 empleados (`licencias/Remotion-LICENSE.md`).
- Efectos de sonido y dibujos: hechos con código para este proyecto.

## Estructura

- `voz/voz.py`: genera varias tomas, comprueba el texto, elige una, ajusta pausas y crea `src/tiempos.json`.
- `src/Muestra.tsx`: planos, cámara y actuación, enganchados a los tiempos reales de cada palabra.
- `src/personajes/`: personajes por capas con articulaciones.
- `src/Pasillo.tsx`: escenario en perspectiva.

## Estilo de los personajes

Todos comparten el diseño de YSI: cabeza redonda, piel blanca, ojos negros ovalados y contorno grueso. Se distinguen por el pelo y la ropa: Bruno, rubio con lentes y chaqueta roja; Sara, pelo castaño y uniforme azul. El padre y la madre seguirán la misma regla en el episodio.
