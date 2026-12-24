import asyncio, ssl, os, aiohttp, edge_tts, json, sys
TXT = "Su mamá le pidió sacar la basura, él fue de mala gana, jaló con todas sus fuerzas y salió volando, porque adentro había cincuenta kilos de pesas, su mamá se moría de risa y él juró vengarse."
V = [("jorge","es-MX-JorgeNeural"),("sebastian","es-VE-SebastianNeural"),("alvaro","es-ES-AlvaroNeural")]
async def one(name, voice):
    for i in range(5):
        try:
            ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
            c = edge_tts.Communicate(TXT, voice, rate="+12%", connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0, boundary="WordBoundary")
            words=[]
            with open(f"{name}.mp3","wb") as f:
                async for ch in c.stream():
                    if ch["type"]=="audio": f.write(ch["data"])
                    elif ch["type"]=="WordBoundary": words.append((ch["offset"]/1e7, ch["duration"]/1e7, ch["text"]))
            json.dump(words, open(f"{name}.json","w"), ensure_ascii=False); print(name,'ok',len(words)); return
        except Exception as e: print(name,'retry',type(e).__name__,e); await asyncio.sleep(3)
async def main():
    for n,v in V: await one(n,v)
asyncio.run(main())
