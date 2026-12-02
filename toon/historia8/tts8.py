import asyncio, ssl, os, sys, json, aiohttp, edge_tts
LU=("es-VE-SebastianNeural","-2Hz","+0%"); LW=("es-VE-SebastianNeural","-2Hz","-12%")
SO=("es-MX-DaliaNeural","+40Hz","+4%"); AN=("es-VE-PaolaNeural","+0Hz","+0%"); BE=("es-MX-JorgeNeural","-10Hz","-8%")
L={
# P2
"p2_s1":("Papi... ¿por qué me miras así?",SO),
"p2_l1":("Sofi... quédate ahí. Ya vuelvo.",LW),
"p2_s2":("Ya vuelvo.",LU),
"p2_x1":("Luis... ábreme. Soy yo.",LW),
# P3
"p3_l1":("¿Don Beto?",LW),
"p3_b1":("Luis, no salgas por el frente. Sal por el patio, tengo el carro prendido.",BE),
"p3_l2":("¿Y si usted no es usted?",LW),
"p3_b2":("Pregúntame lo que quieras, mijo.",BE),
"p3_l3":("¿Cómo se llama mi hija?",LW),
"p3_b3":("Sofía... pero ella no está contigo, ¿verdad?",BE),
# P4
"p4_b1":("Rápido, entra.",BE),
# P5
"p5_l1":("Don Beto... ¿cuál es mi nombre completo?",LU),
"p5_b1":("Luis Alberto Mendoza Ríos. Te conozco desde que eras así de chiquito.",BE),
"p5_l2":("Perdóneme. Ya no sé en quién confiar.",LU),
"p5_b2":("Vámonos. El refugio es en la escuela.",BE),
# P6
"p6_r1":("Atención... todos los habitantes... diríjanse a la escuela... no se detengan por nadie.",BE),
"p6_a1":("¡Luis! ¡Luis, aquí estoy! ¡Para el carro!",AN),
"p6_l1":("¡Es Ana! ¡Pare, Don Beto!",LU),
"p6_b1":("¡Mírale los pies!",BE),
# P7
"p7_a1":("¡Luis! Gracias a Dios.",AN),
"p7_s1":("Papi... ¿por qué te cambiaste la camisa? Hace un rato tenías la azul.",SO),
"p7_l1":("¿Hace un rato?",LU),
"p7_a2":("Sí, amor... tú nos trajiste aquí hace una hora.",AN),
# P8
"p8_d1":("Tranquilo, Luis... ellas ya saben cuál es el de verdad.",LW),
"p8_l1":("¡Soy yo! ¡Sofi, mírame!",LU),
"p8_s1":("Mi papi tiene una cicatriz en la mano.",SO),
"p8_d2":("Así como esta, ¿verdad, princesa?",LW),
"p8_a1":("Luis...",AN),
}
ONLY=sys.argv[1:] or list(L)
async def main():
    for k in ONLY:
        t,(v,p,r)=L[k]
        for i in range(6):
            try:
                ctx=ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
                c=edge_tts.Communicate(t,v,pitch=p,rate=r,connector=aiohttp.TCPConnector(ssl=ctx),proxy=os.environ.get('HTTPS_PROXY'),max_retries=0)
                await c.save(f"v8/{k}.mp3"); break
            except Exception: await asyncio.sleep(3+i*2)
asyncio.run(main())
