# Pipeline de video 16:9 — animación 3D brillosa + voz TTS + subtítulos

Genera por código una muestra de **10 s, 1920x1080, 30 fps** (`muestra_10s_16x9.mp4`,
H.264 + AAC) con personajes estilizados de contorno negro grueso y sombreado 3D
brilloso (volumen por mapa de normales, brillo especular, contraluz, bloom), voz en
español con `edge-tts` y subtítulos grandes sincronizados palabra por palabra.
Sin música de fondo.

## Archivos

| Archivo | Qué hace |
|---|---|
| `setup.sh` | Verifica `python3`, `pip`, `ffmpeg`; crea `.venv`, instala dependencias y descarga la fuente Poppins (opcional). |
| `requirements.txt` | `edge-tts`, `pillow`, `numpy`, `imageio-ffmpeg` |
| `generar_muestra_10s.py` | Pipeline completo: guion → voz → escenas → render → FFmpeg. |
| `muestra_10s_16x9.mp4` / `.srt` | Resultado de ejemplo y subtítulos en SRT. |

## Desde cero

```bash
cd video_pipeline
bash setup.sh                       # instala todo (si falta ffmpeg te dice cómo instalarlo)
source .venv/bin/activate           # Windows (Git Bash): source .venv/Scripts/activate
python generar_muestra_10s.py       # → muestra_10s_16x9.mp4 (~2-4 min en CPU)
```

Si falta ffmpeg: `sudo apt install ffmpeg` · `brew install ffmpeg` · `winget install Gyan.FFmpeg`.
(Sin él se usa el binario que trae `imageio-ffmpeg`.)

### Opciones útiles

```bash
python generar_muestra_10s.py --voz es-ES-AlvaroNeural     # otra voz (es-MX-DaliaNeural, es-AR-TomasNeural…)
python generar_muestra_10s.py --rate 12                    # habla más rápida
python generar_muestra_10s.py --fotogramas 1,5,8.5         # guarda PNG de control
python generar_muestra_10s.py --sin-voz --preset veryfast  # prueba rápida sin internet
```

`edge-tts` necesita internet. Detrás de un proxy corporativo usa `HTTPS_PROXY` y, si
hace falta, `SSL_CERT_FILE=/ruta/ca.crt`.

## Guion de la muestra (10 s)

| Plano | Escena | Locución |
|---|---|---|
| 1 (~0–3,7 s) | Fachada del banco al atardecer, Tito con el cheque gigante; *zoom-in* lento | «Tito metió en el cajero un cheque de broma… ¡por un millón de dólares!» |
| 2 (~3,7–7,5 s) | Primer plano del cajero: mete el cheque, «PROCESANDO…», y al decir *depósito* la pantalla pasa a verde con destello y sacudida; paneo | «Esperaba un error, pero la pantalla dijo: depósito aceptado.» |
| 3 (~7,5–10 s) | Primer plano de la reacción, líneas de manga, alarma roja, cámara inclinada | «Y ahí empezó su verdadero problema.» |

## Cómo se ajusta a 10 s

1. Se sintetiza cada plano por separado con `edge-tts` y se guardan los tiempos
   de cada palabra (`WordBoundary`).
2. Si la locución no cabe, se vuelve a sintetizar con más `rate` (suena más natural
   que estirar el audio); como último recurso se usa `atempo`.
3. Los cortes de plano caen en las pausas entre frases; el último plano se mantiene
   hasta los 10 s exactos.

## Ampliar a videos más largos

- **Más texto**: crea un JSON con la misma estructura que `GUION` y ejecútalo con
  `--guion historia.json --duracion 60 --salida historia_60s.mp4`.

  ```json
  [
    {"escena": "banco_exterior", "texto": "…", "camara": {"de": [1.0,0.5,0.5,0], "a": [1.2,0.6,0.55,0]}},
    {"escena": "cajero_primer_plano", "texto": "…", "camara": {"de": [1.18,0.62,0.64,0], "a": [1.1,0.46,0.42,0]}, "evento": "aceptado"}
  ]
  ```
  `camara` = `[zoom, centro_x (0–1), centro_y (0–1), rotación°]` al inicio (`de`) y al final (`a`) del plano.

- **Escenas nuevas**: hereda de `Escena`, dibuja las capas fijas en `__init__`
  con `Pintor.forma(...)` (cada forma recibe volumen, brillo y contorno automáticamente)
  y devuelve en `capas(t, dur)` la lista `[(imagen, profundidad)]`. Regístrala con
  `@registrar_escena("nombre")`. La profundidad da el parallax (fondo < 1 < primer término).
- **Estilo**: `ESTILO = "brillo3d"` (por defecto) o `"cel"` para sombra plana de cómic.
- **Personaje**: `dibujar_personaje(expr, ojos_cerrados, pose, k)` admite
  expresiones `feliz`/`sorpresa` y poses `cheque`/`sorpresa`; añade otras en la misma función.

---

# Video vertical estilo «leyenda» en 3D (Blender)

`generar_leyenda.py` crea un video vertical 1080x1920 al estilo de las leyendas de
terror de TikTok. Los personajes son muñecos 3D con cuerpo de bloques mate y
cabeza-disco con la cara dibujada en 2D. El escenario es un pueblo de noche con
textura de tierra, pasto seco, niebla y desenfoque de cámara. Lleva voz en
off, subtítulos arriba (palabra actual en blanco) y un filtro de cine:
gradación nocturna igualada al video de referencia, halación, viñeta y grano.

```bash
./setup.sh && ./setup_blender.sh
python generar_leyenda.py                       # «El forastero del baile del sábado», 20 s
python generar_leyenda.py --paralelo 3 --ancho 720 --alto 1280 --muestras 16   # más calidad
```

| Archivo | Qué hace |
|---|---|
| `blender3d/caras2d.py` | Dibuja las caras 2D (PNG) por personaje y expresión, con variante de ojos cerrados para el parpadeo |
| `blender3d/kit3d.py` | Utilidades de bpy: materiales (mate, textura procedural, imagen), primitivas con contorno, cámara con DOF, niebla, animación |
| `blender3d/personajes3d.py` | Muñecos: `forastero`, `lupita`, `abuela`, `aldeano(variante)` |
| `blender3d/escenas_leyenda.py` | Escenario de la plaza y los planos (`plaza`, `forastero`, `baile`, `abuela`, `pezunas`, `cara`) |
| `generar_leyenda.py` | Voz → plan de fotogramas → Blender (en paralelo) → filtro y subtítulos → mp4 |

Guion propio: un JSON `[{"plano": "baile", "texto": "…", "eventos": {"detuvo": "detuvo"}}]`
con `--guion`. Un evento marca el fotograma en que se dice esa palabra; el plano `cara`
lo usa para apagar las luces. `--trabajo carpeta` reaprovecha las tomas ya renderizadas.
