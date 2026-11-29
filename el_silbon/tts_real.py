import asyncio, ssl, os, sys, aiohttp, edge_tts
MOM=("en-US-AvaMultilingualNeural","+0Hz","+0%")
DAD=("en-US-AndrewMultilingualNeural","-4Hz","+0%")
BOY=("es-CO-SalomeNeural","+12Hz","+6%")
L = {
 "m1": ("Pedrito, vente pa' la casa mijo, que ya está oscuro.", MOM),
 "b1": ("Ya voy, mamá.", BOY),
 "b2": ("Ese silbido... es él, es el Silbón.", BOY),
 "m2": ("Pedrito, corre mijo, corre.", MOM),
 "d1": ("Fuera de aquí espanto, fuera.", DAD),
 "d2": ("Ya pasó mijo, ya pasó, aquí estamos.", DAD),
}
ONLY = sys.argv[1:] or list(L)
async def main():
    for k in ONLY:
        text, v = L[k]
        for attempt in range(6):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(text, v[0], pitch=v[1], rate=v[2], connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"v2/{k}.mp3"); print(k, 'ok'); break
            except Exception as e:
                print(k, 'retry'); await asyncio.sleep(3 + attempt * 3)
asyncio.run(main())
