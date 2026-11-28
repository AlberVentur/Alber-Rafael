# Genera varias frases sueltas con Edge TTS (voz de Álvaro) y guarda su duración y tiempos por palabra.
import ssl, asyncio, json, sys, edge_tts, edge_tts.communicate as c
c._SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
out = sys.argv[1]
PARTES = json.load(open(sys.argv[2]))
async def one(i, txt):
    com = edge_tts.Communicate(txt, "es-ES-AlvaroNeural", rate="+15%", boundary="WordBoundary"); W = []
    with open(f"{out}/p{i}.mp3", "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary": W.append({"w": ch["text"], "t0": round(ch["offset"] / 1e7, 3), "t1": round((ch["offset"] + ch["duration"]) / 1e7, 3)})
    return W
async def main():
    res = []
    for i, p in enumerate(PARTES): res.append({"texto": p, "palabras": await one(i, p)})
    json.dump(res, open(f"{out}/partes.json", "w"), ensure_ascii=False, indent=1)
    for i, r in enumerate(res): print(i, r["palabras"][-1]["t1"], r["texto"])
asyncio.run(main())
