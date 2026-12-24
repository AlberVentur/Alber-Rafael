import asyncio, ssl, os, aiohttp, edge_tts
L = {"m1": ("¡Saca la basura!", "es-VE-PaolaNeural", "+0Hz", "+0%"),
     "k1": ("Ufff... ya voy.", "es-VE-SebastianNeural", "+38Hz", "+0%"),
     "k2": ("¡Mmmmnnngh!", "es-VE-SebastianNeural", "+40Hz", "+0%"),
     "m2": ("Jejejeje.", "es-VE-PaolaNeural", "+6Hz", "+10%"),
     "k3": ("¿Cincuenta kilos, mamá?", "es-VE-SebastianNeural", "+38Hz", "+6%")}
async def main():
    for k, (t, v, p, r) in L.items():
        for i in range(5):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(t, v, pitch=p, rate=r, connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"{k}.mp3"); print(k, 'ok'); break
            except Exception as e: print(k, 'retry', type(e).__name__, e); await asyncio.sleep(3)
asyncio.run(main())
