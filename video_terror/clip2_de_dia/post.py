import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
W,H=1280,720; f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",34); ft=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",40)
SUBS=[(1.7,4.45,"Bueno, Sofi... esta es la casa nueva. ¿Te gusta?"),(4.6,5.6,"¡Me encanta!"),(6.1,8.7,"¡Papi! ¡Este cuarto es mío! ¡El de la ventana grande!")]
out=sys.stdout.buffer
for i in range(300):
    t=i/30
    if t<1.3:
        img=Image.new("RGB",(W,H)); d=ImageDraw.Draw(img); s="UN MES ANTES"; k=min(1,t/.3,(1.3-t)/.3)
        d.text(((W-d.textlength(s,font=ft))/2,H/2-25),s,font=ft,fill=(int(255*k),)*3)
    else:
        img=Image.open(f"fr/{i:04d}.png").convert("RGB")
        if t<1.6: img=Image.fromarray((np.asarray(img)*((t-1.3)/.3)).astype(np.uint8))
        if t>9.6: img=Image.fromarray((np.asarray(img)*max(0,(10-t-.1)/.3)).astype(np.uint8))
        a=np.asarray(img).astype(np.float32); yy,xx=np.mgrid[0:H,0:W]
        a*= (1-0.35*(((xx-W/2)/W)**2+((yy-H/2)/H)**2)*2.5)[...,None]; img=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
        d=ImageDraw.Draw(img)
        for a_,b,s in SUBS:
            if a_<=t<b: d.text(((W-d.textlength(s,font=f))/2,H-110),s,font=f,fill=(255,255,255),stroke_width=4,stroke_fill=(0,0,0))
    out.write(img.tobytes())
