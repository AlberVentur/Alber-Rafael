import asyncio, ssl, os, aiohttp, edge_tts
L = {"t1": ("Shhh... nadie me está viendo.", "es-VE-SebastianNeural", "+38Hz", "+4%"),
     "t2": ("¡Tortaaa!", "es-VE-SebastianNeural", "+45Hz", "+0%"),
     "m1": ("¿Totooo?", "es-VE-PaolaNeural", "-4Hz", "-8%"),
     "t3": ("Yo... no fui.", "es-VE-SebastianNeural", "+38Hz", "-6%")}
async def main():
    for k, (t, v, p, r) in L.items():
        for i in range(5):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(t, v, pitch=p, rate=r, connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"{k}.mp3"); print(k, 'ok'); break
            except Exception as e: print(k, 'retry', type(e).__name__, e); await asyncio.sleep(3)
asyncio.run(main())
