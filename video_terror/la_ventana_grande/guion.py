"""LA VENTANA GRANDE — guion + generación de voces + línea de tiempo (timeline.json).
Cada toma (shot) tiene: id, modo (normal/cctv/card/black), diálogos y efectos de sonido.
Los tiempos se calculan a partir de la duración real de cada voz."""
import json, os, hashlib, subprocess, sys
import numpy as np, soundfile as sf

OUT = os.path.dirname(os.path.abspath(__file__))
VOX = os.path.join(OUT, "vox"); os.makedirs(VOX, exist_ok=True)
KOK = sys.argv[1] if len(sys.argv) > 1 else "../kokoro"

# quién: (voz kokoro, velocidad, factor de tono)
VOICES = {"papa": ("em_alex", 1.0, 1.0), "sofi": ("ef_dora", 1.05, 1.16), "vecino": ("em_santa", 0.88, 0.9)}

# L(quien, texto, fx, pausa_antes, boca)
def L(who, text, fx="none", gap=0.6, lip=None):
    return {"who": who, "text": text, "fx": fx, "gap": gap, "lip": lip if lip is not None else who}

SHOTS = [
 # ---------- APERTURA (gancho) ----------
 dict(id="cold_cctv", mode="cctv", cam="CAM 1", clock="03:17", pre=4.0, post=1.2,
      lines=[L("sofi", "Papi... ¿por qué estás parado al lado de mi cama?", "monitor", lip="")],
      sfx=[("static", 0), ("hum", 0)]),
 dict(id="cold_dad", mode="normal", pre=1.2, post=1.5,
      lines=[L("papa", "Sofi... yo estoy en mi cuarto.", "room_small")], sfx=[("night", 0)]),
 dict(id="cold_turn", mode="cctv", cam="CAM 1", clock="03:18", min=4.0, sfx=[("static", 0), ("boom", 1.4), ("glitch", 1.35)]),
 dict(id="title", mode="card", text="LA VENTANA GRANDE", min=4.0),
 dict(id="mes_antes", mode="card", text="UN MES ANTES", min=2.8),
 # ---------- LLEGADA ----------
 dict(id="arrive", mode="normal", pre=1.6, post=1.0,
      lines=[L("papa", "Bueno, Sofi... esta es la casa nueva. ¿Te gusta?"),
             L("sofi", "¡Me encanta!", gap=0.4),
             L("papa", "Y el dueño nos la dejó baratísima... no sé por qué.", gap=0.8),
             L("sofi", "¿Puedo elegir mi cuarto?", gap=0.5),
             L("papa", "Dale, andá. Elegí el que quieras.", gap=0.4)],
      sfx=[("day", 0), ("steps_walk", 0.3)]),
 dict(id="room_day", mode="normal", pre=0.8, post=1.4,
      lines=[L("sofi", "¡Papi! ¡Este cuarto es mío! ¡El de la ventana grande!", "room"),
             L("papa", "¿Segura? Es el más frío de toda la casa.", "room", gap=0.6),
             L("sofi", "Sí. Me gusta. Desde acá se ve todo el patio.", "room", gap=0.5),
             L("sofi", "Papi... el ropero se abrió solo.", "room", gap=3.4),
             L("papa", "Debe ser el viento, Sofi. Las casas viejas hacen ruido.", "room", gap=0.9)],
      sfx=[("room_tone", 0), ("creak", "L2+1.0")]),
 dict(id="tres_dias", mode="card", text="TRES DÍAS DESPUÉS", min=2.6),
 dict(id="drawing_scene", mode="normal", pre=1.2, post=1.2,
      lines=[L("papa", "¿Qué estás dibujando, Sofi?", "room"),
             L("sofi", "A nosotros. Vos, yo... y él.", "room", gap=0.8),
             L("papa", "¿Y quién es él?", "room", gap=0.9),
             L("sofi", "El que vive en el ropero.", "room", gap=0.6),
             L("sofi", "Dice que antes vivía con otra nena. Pero se fue.", "room", gap=0.9)],
      sfx=[("room_tone", 0), ("crayon", 0.5)]),
 dict(id="drawing", mode="drawing", min=5.0, sfx=[("low", 0.2)]),
 # ---------- EL VECINO ----------
 dict(id="fence", mode="normal", pre=1.4, post=2.0,
      lines=[L("vecino", "¿Ustedes son los nuevos?"),
             L("papa", "Sí, soy Martín. Mucho gusto.", gap=0.5),
             L("vecino", "¿Y la nena... en qué cuarto duerme?", gap=0.9),
             L("papa", "En el de la ventana grande. ¿Por?", gap=0.5),
             L("vecino", "Por nada...", gap=1.6),
             L("vecino", "La familia de antes también tenía una nena.", gap=1.0),
             L("papa", "¿Y qué les pasó?", gap=0.5),
             L("vecino", "Se fueron una noche. Los tres.", gap=0.8),
             L("papa", "¿Los tres? Pero eran un papá y una nena nomás.", gap=0.9),
             L("vecino", "Eso mismo digo yo.", gap=1.2),
             L("vecino", "Escúcheme bien. Ponga una cámara en ese cuarto.", gap=1.2),
             L("vecino", "Y si de noche la nena lo llama... no vaya enseguida.", gap=0.7),
             L("papa", "¿Cómo que no vaya?", gap=0.5),
             L("vecino", "Primero mire la cámara. Siempre... primero la cámara.", gap=0.8)],
      sfx=[("day", 0)]),
 dict(id="window_look", mode="normal", min=9.0, sfx=[("dusk", 0), ("boom", 6.2)]),
 dict(id="esa_noche", mode="card", text="ESA NOCHE", min=2.6),
 # ---------- LA CÁMARA ----------
 dict(id="install", mode="normal", pre=1.0, post=1.6,
      lines=[L("sofi", "¿Para qué es eso, papi?", "room"),
             L("papa", "Es una cámara. Para cuidarte mientras dormís.", "room", gap=0.5),
             L("sofi", "Al señor del ropero no le gustan las cámaras.", "room", gap=0.9),
             L("papa", "¿Qué señor, Sofi?", "room", gap=1.0),
             L("sofi", "El alto. El que viene de noche a mirarme dormir.", "room", gap=0.6),
             L("papa", "Mirá... no hay nadie. ¿Ves? Está vacío.", "room", gap=2.6),
             L("sofi", "Ahora no. Viene más tarde.", "room", gap=0.8),
             L("papa", "A dormir, mi amor. Te quiero.", "room", gap=1.0)],
      sfx=[("night_in", 0), ("steps_room", "L4+0.3"), ("wardrobe_open", "L4+1.9"), ("wardrobe_close", "L5+0.5"), ("switch", "L7+1.0")]),
 dict(id="dad_wait", mode="normal", min=8.0, sfx=[("night", 0), ("clock", 0)]),
 dict(id="cctv_ropero", mode="cctv", cam="CAM 1", clock="03:16", min=13.0, sfx=[("static", 0), ("creak_slow", 3.0)]),
 dict(id="dad_hears", mode="normal", pre=0.8, post=1.0,
      lines=[L("sofi", "Papi... vení.", "monitor", lip=""), L("papa", "¿Sofi?", "room_small", gap=1.2)], sfx=[("night", 0)]),
 dict(id="cctv_asleep", mode="cctv", cam="CAM 1", clock="03:17", pre=1.5, post=2.2,
      lines=[L("sofi", "Papi, vení. Rápido.", "fake_monitor", lip="")], sfx=[("static", 0)]),
 dict(id="dad_realize", mode="normal", pre=0.8, post=1.0,
      lines=[L("papa", "Está dormida... ¿Quién está hablando?", "whisper"),
             L("vecino", "Primero mire la cámara.", "memory", gap=0.8, lip="")], sfx=[("night", 0)]),
 dict(id="cctv_emerge", mode="cctv", cam="CAM 1", clock="03:17", min=17.0,
      sfx=[("static", 0), ("creak_slow", 1.0), ("boom", 6.0), ("breath", 7.5), ("glitch", 15.2), ("boom", 15.3)]),
 dict(id="hall_run", mode="normal", min=4.6, sfx=[("run", 0.0), ("door_bang", 4.2)]),
 dict(id="room_burst", mode="normal", pre=0.6, post=1.5,
      lines=[L("sofi", "¿Papi? ¿Qué pasa?", "room"),
             L("papa", "Nada, mi amor... ¿Querés dormir conmigo esta noche?", "room", gap=0.8),
             L("sofi", "No puedo.", "room", gap=0.7),
             L("papa", "¿Por qué no?", "room", gap=0.5),
             L("sofi", "Porque él dice que si me voy... se enoja con vos.", "room", gap=0.9)],
      sfx=[("night_in", 0)]),
 dict(id="dad_back", mode="normal", pre=3.0, post=3.0,
      lines=[L("papa", "Mañana nos vamos de esta casa.", "whisper"), L("papa", "Mañana sin falta.", "whisper", gap=1.0)],
      sfx=[("night", 0), ("clock", 0)]),
 # ---------- EL GIRO (vuelve la escena del principio) ----------
 dict(id="cctv_fakedad", mode="cctv", cam="CAM 1", clock="03:17", pre=4.0, post=1.0,
      lines=[L("sofi", "Papi... ¿por qué estás parado al lado de mi cama?", "monitor", lip="")], sfx=[("static", 0), ("hum", 0)]),
 dict(id="dad_answer", mode="normal", pre=1.0, post=1.2,
      lines=[L("papa", "Sofi... yo estoy en mi cuarto.", "room_small")], sfx=[("night", 0)]),
 dict(id="cctv_fakedad_turn", mode="cctv", cam="CAM 1", clock="03:18", min=5.5,
      sfx=[("static", 0), ("boom", 2.6), ("glitch", 2.5), ("glitch", 4.8)]),
 dict(id="hall_door", mode="normal", pre=0.8, post=1.6,
      lines=[L("papa", "¡Sofi! ¡Abrí la puerta!", "hall"),
             L("sofi", "¡Papi! ¡No puedo abrir! ¡Está trabada!", "behind_door", gap=0.6, lip=""),
             L("sofi", "Papi... estoy acá.", "fake", gap=2.0, lip="")],
      sfx=[("night_in", 0), ("handle", 0.5), ("knock", "L0+0.1"), ("handle", "L1+0.3")]),
 dict(id="hall_reveal", mode="normal", pre=4.0, post=1.0,
      lines=[L("sofi", "Vení, papi. Esa no soy yo.", "fake", lip="falsa"),
             L("sofi", "¡Papi, no le hagas caso! ¡Esa no soy yo!", "behind_door", gap=0.5, lip=""),
             L("sofi", "Papi...", "fake", gap=1.0, lip="falsa")],
      sfx=[("night_in", 0), ("boom", "L2+0.2")]),
 dict(id="pregunta", mode="card", text="¿Cuál es la verdadera Sofi?", min=4.5, sfx=[("low", 0)]),
 dict(id="cctv_end", mode="cctv", cam="CAM 1", clock="03:21", min=4.5, sfx=[("static", 0), ("glitch", 4.3)]),
 dict(id="parte2", mode="card", text="PARTE 2", sub="Comentá cuál creés que es la verdadera.", min=6.0),
]

def kokoro_tts(jobs):
    from kokoro_onnx import Kokoro
    k = None
    for path, (voice, speed, text) in jobs.items():
        if os.path.exists(path): continue
        k = k or Kokoro(f"{KOK}/kokoro-v1.0.onnx", f"{KOK}/voices-v1.0.bin")
        a, sr = k.create(text, voice=voice, speed=speed, lang="es")
        sf.write(path, a, sr)

def main():
    jobs, plan = {}, []
    for s in SHOTS:
        for ln in s.get("lines", []):
            v, sp, pitch = VOICES[ln["who"]]
            h = hashlib.md5(f"{ln['who']}|{ln['text']}".encode()).hexdigest()[:10]
            raw = f"{VOX}/{ln['who']}_{h}.wav"; jobs[raw] = (v, sp, ln["text"])
            ln["raw"] = raw; ln["pitch"] = pitch
    kokoro_tts(jobs)
    t = 0.0; tl = []
    for s in SHOTS:
        start = t; cur = start + s.get("pre", 0)
        lines = []
        for i, ln in enumerate(s.get("lines", [])):
            if i > 0: cur += ln["gap"]
            # tono (asetrate) → la duración cambia por 1/pitch, luego se corrige con atempo parcial
            proc = ln["raw"].replace(".wav", f"_{ln['fx']}.wav")
            fx_voice(ln["raw"], proc, ln["pitch"], ln["fx"])
            d = sf.info(proc).duration
            lines.append(dict(who=ln["who"], text=ln["text"], fx=ln["fx"], lip=ln["lip"], file=proc,
                              s=round(cur - start, 3), e=round(cur - start + d, 3)))
            cur += d
        dur = max(s.get("min", 0), cur - start + s.get("post", 0))
        sh = {k: v for k, v in s.items() if k not in ("lines", "pre", "post", "min")}
        sh.update(start=round(start, 3), dur=round(dur, 3), lines=lines)
        tl.append(sh); t += dur
    json.dump({"total": round(t, 3), "shots": tl}, open(f"{OUT}/timeline.json", "w"), ensure_ascii=False, indent=1)
    print("TOTAL", round(t, 1), "s =", f"{int(t//60)}:{int(t%60):02d}")
    for s in tl: print(f"{s['start']:7.1f} {s['dur']:5.1f}  {s['id']}")

FX = {
 "none": "highpass=f=70,acompressor=threshold=-18dB:ratio=2.5,volume=1.4",
 "room": "highpass=f=70,acompressor=threshold=-18dB:ratio=2.5,aecho=0.8:0.4:23|41|67:0.22|0.15|0.09,volume=1.4",
 "room_small": "highpass=f=70,acompressor=threshold=-18dB:ratio=2.5,aecho=0.8:0.3:15|27:0.15|0.08,volume=1.2",
 "hall": "highpass=f=70,acompressor=threshold=-18dB:ratio=2.5,aecho=0.8:0.6:35|70|120:0.3|0.2|0.1,volume=1.5",
 "whisper": "highpass=f=200,acompressor=threshold=-24dB:ratio=3,volume=0.9",
 "monitor": "highpass=f=350,lowpass=f=3300,acompressor=threshold=-20dB:ratio=4,volume=1.6,acrusher=bits=10:mix=0.25",
 "fake_monitor": "asetrate=48000*0.95,aresample=48000,highpass=f=300,lowpass=f=3200,acompressor=threshold=-20dB:ratio=4,aecho=0.8:0.7:60|130:0.35|0.2,volume=1.6,acrusher=bits=9:mix=0.35",
 "memory": "highpass=f=250,lowpass=f=4500,aecho=0.8:0.8:90|180|300:0.45|0.3|0.2,volume=1.1",
 "behind_door": "lowpass=f=1500,aecho=0.8:0.5:20|45:0.3|0.15,volume=1.5",
 "fake": "asetrate=48000*0.94,aresample=48000,highpass=f=120,aecho=0.8:0.8:70|150|260:0.4|0.28|0.16,volume=1.3",
}
def fx_voice(src, dst, pitch, fx):
    if os.path.exists(dst): return
    # sube/baja el tono; niña un poco más lenta, vecino un poco compensado
    tempo = 0.93 if pitch > 1 else 1.05
    pre = f"aresample=48000,asetrate=48000*{pitch},aresample=48000,atempo={tempo}" if pitch != 1.0 else "aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"{pre},{FX[fx]}", "-ac", "1", "-ar", "48000", dst], check=True)

if __name__ == "__main__":
    main()
