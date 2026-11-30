import asyncio, ssl, os, sys, aiohttp, edge_tts
G=("es-VE-SebastianNeural","-14Hz","-12%"); D=("es-CO-GonzaloNeural","-4Hz","+2%"); B=("es-CO-SalomeNeural","+12Hz","+0%")
L = {"d1": ("¡Ya empezó el viejo con sus cuentos de espantos!", D),
     "g2": ("Ramón... esta noche no salgas.", G),
     "d2": ("Voy por más aguardiente. ¡A mí no me asusta nadie!", D),
     "b1": ("¡Papá, no vayas!", B),
     "g3": ("Apaga el fuego, mijo. Ya.", G),
     "b2": ("¿Papá?", B),
     "d3": ("Mijo... vente... te quiero enseñar algo.", ("es-CO-GonzaloNeural","-10Hz","-25%")),
     "g4": ("Ese no es tu papá.", ("es-VE-SebastianNeural","-14Hz","-18%"))}
async def main():
    for k,(t,(v,p,r)) in L.items():
        for i in range(6):
            try:
                ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c = edge_tts.Communicate(t, v, pitch=p, rate=r, connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
                await c.save(f"v60b/{k}.mp3"); print(k,'ok'); break
            except Exception as e: print(k,'retry'); await asyncio.sleep(3+i*2)
asyncio.run(main())
