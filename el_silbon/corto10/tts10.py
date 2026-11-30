import asyncio, ssl, os, aiohttp, edge_tts
L = {"g1": ("Cuando el perro le gruñe a la nada, mijo... es porque la nada nos está mirando.", "es-VE-SebastianNeural", "-14Hz", "-12%"),
     "b1": ("¿Abuelo...?", "es-CO-SalomeNeural", "+12Hz", "-5%")}
async def main():
    for k, (t, v, p, r) in L.items():
        for i in range(5):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(t, v, pitch=p, rate=r, connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"v10/{k}.mp3"); print(k, 'ok'); break
            except Exception as e: print(k, 'retry', type(e).__name__); await asyncio.sleep(3)
asyncio.run(main())
