import asyncio, ssl, os, aiohttp, edge_tts
TXT = "Su mamá le pidió sacar la basura. Él jaló con todas sus fuerzas y salió volando, porque adentro había cincuenta kilos de pesas. Su mamá se moría de risa, y él juró vengarse."
V = [("jorge_mx","es-MX-JorgeNeural"),("sebastian_ve","es-VE-SebastianNeural"),("gonzalo_co","es-CO-GonzaloNeural"),("alonso_us","es-US-AlonsoNeural"),("alvaro_es","es-ES-AlvaroNeural"),("tomas_ar","es-AR-TomasNeural"),("paola_ve","es-VE-PaolaNeural"),("dalia_mx","es-MX-DaliaNeural")]
async def one(n,v):
    for i in range(5):
        try:
            ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
            await edge_tts.Communicate(TXT, v, rate="+0%", connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0).save(f"{n}.mp3"); print(n,'ok'); return
        except Exception as e: print(n,'retry',e); await asyncio.sleep(3)
async def main():
    for n,v in V: await one(n,v)
asyncio.run(main())
