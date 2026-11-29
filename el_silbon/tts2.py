import asyncio, ssl, os, aiohttp, edge_tts
async def say(text, voice, pitch, rate, out):
    ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
    c = edge_tts.Communicate(text, voice, pitch=pitch, rate=rate, connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'))
    await c.save(out)
L = [
 ("¡Pedrito! ¡Vente pa' la casa, mijo!", "es-VE-PaolaNeural", "+0Hz", "+6%", "m1.mp3"),
 ("¡Ya voy, mamá!", "es-CO-SalomeNeural", "+12Hz", "+4%", "b1.mp3"),
 ("Ese silbido...", "es-CO-SalomeNeural", "+8Hz", "-15%", "b2.mp3"),
 ("¡Es él! ¡Es El Silbón!", "es-CO-SalomeNeural", "+12Hz", "+8%", "b3.mp3"),
]
async def main():
    for a in L: await say(*a)
asyncio.run(main())
