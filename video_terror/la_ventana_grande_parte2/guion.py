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
 # ---------- GANCHO: dos Sofis ----------
 dict(id="cold_two", mode="cctv", cam="CAM 1", clock="03:21", pre=6.0, post=2.2,
      lines=[L("sofi", "Papi... ¿a cuál de las dos te vas a llevar?", "double", lip="")],
      sfx=[("static", 0), ("hum", 0), ("glitch", "L0+1.6"), ("boom", "L0+1.7")]),
 dict(id="title", mode="card", text="LA VENTANA GRANDE", sub="PARTE 2", min=4.5),
 dict(id="recap", mode="recap", min=19.92),
 dict(id="misma_noche", mode="card", text="03:21 AM", min=2.6),
 # ---------- la prueba ----------
 dict(id="hall_choice", mode="normal", pre=3.0, post=1.8,
      lines=[L("sofi", "Papi, vení. Te quiero mostrar algo.", "fake", lip="falsa"),
             L("sofi", "¡Papi! ¡Preguntale algo que solo yo sepa!", "behind_door", gap=0.6, lip=""),
             L("papa", "¿Cómo se llama tu conejo de peluche?", "hall", gap=1.4),
             L("sofi", "Pelusa.", "fake", gap=2.8, lip="falsa"),
             L("sofi", "¡Pelusa! ¡Se llama Pelusa!", "behind_door", gap=0.4, lip=""),
             L("sofi", "¿Ves, papi? Las dos sabemos todo.", "fake", gap=1.4, lip="falsa")],
      sfx=[("night_in", 0), ("knock", "L0+0.2"), ("low", "L3+0.1")]),
 dict(id="hall_think", mode="normal", pre=1.2, post=1.2,
      lines=[L("papa", "El vecino dijo que no vaya cuando me llama...", "whisper"),
             L("papa", "Nunca dijo nada de que ella pueda venir.", "whisper", gap=1.0),
             L("papa", "Si sos Sofi... vení vos.", "hall", gap=1.6)],
      sfx=[("night_in", 0), ("breath", 0.5)]),
 dict(id="hall_reveal2", mode="normal", pre=4.0, post=0.6,
      lines=[L("sofi", "No puedo, papi.", "fake", lip="falsa"),
             L("sofi", "Vení vos.", "fake", gap=1.2, lip="falsa"),
             L("papa", "¡Sofi! ¡Alejate de la puerta!", "hall", gap=1.0)],
      sfx=[("night_in", 0), ("boom", "L1+0.3"), ("door_bang", "L2+0.3"), ("door_bang", "L2+0.6")]),
 dict(id="room_rescue", mode="normal", pre=0.5, post=3.0,
      lines=[L("sofi", "¡Papi! ¡Sabía que ibas a saber!", "room"),
             L("papa", "Nos vamos de acá. Ahora.", "room", gap=0.6),
             L("sofi", "¿Y ella?", "room", gap=0.8),
             L("papa", "No hay nadie, Sofi. Vamos.", "room", gap=2.6)],
      sfx=[("night_in", 0), ("run", 0.0)]),
 dict(id="hall_escape", mode="normal", pre=1.5, post=2.0,
      lines=[L("sofi", "Papi... te olvidaste de mí.", "behind_door", lip=""),
             L("sofi", "No la mires, papi. No te des vuelta.", "hall", gap=0.9),
             L("papa", "No me doy vuelta.", "hall", gap=0.5),
             L("papa", "Sofi... vení con papá.", "fake", gap=2.4, lip=""),
             L("sofi", "Ese no sos vos... ¿no?", "hall", gap=1.0),
             L("papa", "No. Seguí caminando.", "hall", gap=0.8)],
      sfx=[("night_in", 0), ("steps_hall", 0.6), ("low", "L3+0.1")]),
 dict(id="ext_night", mode="normal", pre=3.0, post=1.5,
      lines=[L("sofi", "Papi... está en mi ventana."),
             L("papa", "No la mires. Seguí caminando.", gap=0.6),
             L("sofi", "Chau, papi.", "memory", gap=2.2, lip="")],
      sfx=[("dusk", 0), ("steps_walk", 0.3), ("boom", "L2+0.4")]),
 dict(id="secreto", mode="normal", pre=1.0, post=1.6,
      lines=[L("sofi", "Papi... ella me contó un secreto.", "room_small"),
             L("papa", "¿Qué secreto?", "room_small", gap=0.6),
             L("sofi", "Que no viene de adentro del ropero.", "room_small", gap=0.8),
             L("sofi", "Viene de adentro de la cámara.", "room_small", gap=0.9)],
      sfx=[("dusk", 0), ("low", "L3+0.2")]),
 dict(id="manana", mode="card", text="A LA MAÑANA SIGUIENTE", min=2.8),
 # ---------- el vecino confiesa ----------
 dict(id="fence2", mode="normal", pre=3.0, post=2.2,
      lines=[L("vecino", "¿Se van?"),
             L("papa", "Usted sabía todo. ¿Por qué no me lo dijo?", gap=0.5),
             L("vecino", "Porque a mí tampoco me creyeron.", gap=1.2),
             L("papa", "¿A usted?", gap=0.5),
             L("vecino", "Antes de mudarme acá al lado... yo vivía en esa casa.", gap=1.4),
             L("vecino", "Con mi hija, Lucía. Ella también eligió el cuarto de la ventana grande.", gap=0.8),
             L("papa", "¿Y dónde está Lucía ahora?", gap=0.8),
             L("vecino", "Todavía me llama. Todas las noches.", gap=2.2),
             L("vecino", "Y yo todavía no sé... cuál de las dos era la verdadera.", gap=1.2),
             L("vecino", "Una cosa más.", gap=1.4),
             L("vecino", "Si alguna vez su hija le dice papá, en vez de papi...", gap=0.5),
             L("papa", "¿Qué?", gap=0.5),
             L("vecino", "No es ella.", gap=1.4)],
      sfx=[("day", 0)]),
 dict(id="window_day", mode="normal", pre=2.5, post=2.0,
      lines=[L("sofi", "Papi... Pelusa se quedó en mi cuarto."),
             L("papa", "Te compro otro, mi amor.", gap=0.6),
             L("sofi", "No hace falta. Lucía lo está cuidando.", gap=1.0),
             L("sofi", "Chau, Lucía.", gap=1.6),
             L("papa", "¿Quién es Lucía?", gap=0.8),
             L("sofi", "La nena de la ventana.", gap=0.6),
             L("sofi", "Dice que la próxima vez... le toca a otra familia.", gap=0.8)],
      sfx=[("day", 0), ("low", "L3+0.2")]),
 dict(id="semanas", mode="card", text="DOS SEMANAS DESPUÉS", sub="Casa nueva", min=3.5),
 dict(id="new_tuck", mode="normal", pre=1.2, post=3.5,
      lines=[L("papa", "Casa nueva, cuarto nuevo... y sin ropero.", "room"),
             L("sofi", "Gracias, papi.", "room", gap=0.6),
             L("papa", "Te quiero, Sofi.", "room", gap=0.9),
             L("sofi", "Yo también te quiero...", "room", gap=0.7),
             L("sofi", "papá.", "room", gap=1.3)],
      sfx=[("night_in", 0), ("switch", "L4+1.6")]),
 # ---------- la casa nueva ----------
 dict(id="new_bed", mode="normal", pre=4.0, post=1.6,
      lines=[L("papa", "Por fin... una noche tranquila.", "whisper"),
             L("papa", "¿Cámara uno... conectada?", "room_small", gap=3.0),
             L("papa", "Nunca la desinstalé.", "whisper", gap=1.4)],
      sfx=[("night", 0), ("clock", 0), ("notif", "L0+1.6")]),
 dict(id="cctv_old", mode="cctv", cam="CAM 1 - CASA VIEJA", clock="03:17", pre=8.0, post=2.0,
      lines=[L("papa", "Esa es... Sofi.", "whisper", lip="")], sfx=[("static", 0), ("hum", 0)]),
 dict(id="new_realize", mode="normal", pre=1.0, post=4.5,
      lines=[L("papa", "Dijo papá...", "whisper"),
             L("papa", "Si Sofi está ahí...", "whisper", gap=1.2),
             L("papa", "¿A quién traje conmigo?", "whisper", gap=1.2)],
      sfx=[("night", 0), ("clock", 0), ("steps_room", "L2+0.6"), ("creak", "L2+2.6")]),
 dict(id="doorway", mode="normal", pre=3.2, post=4.0,
      lines=[L("sofi", "Papi... ¿por qué estás mirando la cámara?", "room", lip="falsa")],
      sfx=[("night", 0), ("boom", "L0+1.0")]),
 dict(id="cctv_old_end", mode="cctv", cam="CAM 1 - CASA VIEJA", clock="03:18", pre=1.5, post=4.0,
      lines=[L("sofi", "Papi... vení a buscarme. Por favor.", "monitor", lip="sofi")],
      sfx=[("static", 0), ("glitch", "L0+2.2")]),
 dict(id="pregunta", mode="card", text="¿A quién se llevó el papá?", min=5.5, sfx=[("low", 0)]),
 dict(id="parte3", mode="card", text="PARTE 3", sub="Comentá: ¿cuál Sofi está en la casa nueva?", min=7.0),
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
    if fx == "double":
        g = (f"[0:a]aresample=48000,asetrate=48000*{pitch},aresample=48000,atempo=0.93,asplit[a][b];"
             "[b]asetrate=48000*0.9,aresample=48000,atempo=1.11,adelay=25[c];[a][c]amix=inputs=2:weights=1 0.8,"
             "highpass=f=300,lowpass=f=3300,aecho=0.8:0.6:50|110:0.3|0.2,volume=2.2")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-filter_complex", g, "-ac", "1", "-ar", "48000", dst], check=True); return
    # sube/baja el tono; niña un poco más lenta, vecino un poco compensado
    tempo = 0.93 if pitch > 1 else 1.05
    pre = f"aresample=48000,asetrate=48000*{pitch},aresample=48000,atempo={tempo}" if pitch != 1.0 else "aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"{pre},{FX[fx]}", "-ac", "1", "-ar", "48000", dst], check=True)

if __name__ == "__main__":
    main()
