import asyncio, ssl, os, aiohttp, edge_tts
NAR=("en-US-AndrewMultilingualNeural","+0Hz","-4%")
MOM=("es-VE-PaolaNeural","+2Hz","+2%")
DAD=("es-VE-SebastianNeural","-10Hz","-4%")
BOY=("es-CO-SalomeNeural","+12Hz","+4%")
L = {
 "n1": ("En los llanos de Venezuela hay un silbido que nadie quiere escuchar.", NAR),
 "m1": ("¡Pedritooo! ¡Vente pa' la casa, mijo!", MOM),
 "b1": ("¡Ya voy, mamá!", BOY),
 "n2": ("Dicen que cuando lo oyes cerca, está lejos.", NAR),
 "n3": ("Y cuando lo oyes lejos, está cerca.", NAR),
 "b2": ("¡Ese silbido! ¡Es él, es El Silbón!", BOY),
 "m2": ("¡Pedrito! ¡Corre, mijo, corre!", MOM),
 "d1": ("¡Fuera de aquí, espanto! ¡Fuera!", DAD),
 "d2": ("Ya pasó, mijo, ya pasó. Aquí estamos.", DAD),
 "n4": ("Esa noche Pedrito volvió a casa, pero el silbido nunca se fue.", NAR),
}
ONLY = __import__("sys").argv[1:] or list(L)
async def main():
    for k,(text,v) in [(k, L[k]) for k in ONLY]:
        for attempt in range(4):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(text, v[0], pitch=v[1], rate=v[2], connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"v60/{k}.mp3"); print(k, 'ok'); break
            except Exception as e:
                print(k, 'retry', type(e).__name__, e); await asyncio.sleep(2 + attempt * 3)
asyncio.run(main())
