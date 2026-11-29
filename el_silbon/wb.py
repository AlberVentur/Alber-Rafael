import asyncio, ssl, os, sys, json, aiohttp, edge_tts
sys.argv=[sys.argv[0]]
exec(open('tts_real.py').read().split('ONLY =')[0])
async def one(k):
    text, v = L[k]
    for attempt in range(6):
        try:
            ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
            c = edge_tts.Communicate(text, v[0], pitch=v[1], rate=v[2], boundary='WordBoundary', connector=aiohttp.TCPConnector(ssl=ctx), proxy=os.environ.get('HTTPS_PROXY'), max_retries=0)
            audio = b''; words = []
            async for ch in c.stream():
                if ch['type'] == 'audio': audio += ch['data']
                elif ch['type'] == 'WordBoundary': words.append((ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7, ch['text']))
            open(f'v2/{k}_chk.mp3', 'wb').write(audio); json.dump(words, open(f'v2/{k}_wb.json', 'w'), ensure_ascii=False); print(k, len(words)); return
        except Exception as e:
            await asyncio.sleep(3 + attempt * 3)
async def main():
    for k in (sys.argv_keys if hasattr(sys, "argv_keys") else L): await one(k)
asyncio.run(main())
