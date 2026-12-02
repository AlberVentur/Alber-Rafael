import subprocess, os
from cues8 import shots
sh,T=shots()
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
os.makedirs('asm',exist_ok=True)
def run(a): subprocess.run(['ffmpeg','-v','error','-y']+a,check=True)
ENC=['-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-r','24','-c:a','aac','-b:a','192k','-ar','48000','-ac','2']
def tfile(name,txt): p=f'asm/{name}.txt'; open(p,'w').write(txt); return p
def dt(name,txt,size,col,y,a,b,extra=':borderw=6:bordercolor=black'): return f"drawtext=fontfile={F}:textfile={tfile(name,txt)}:fontsize={size}:fontcolor={col}:x=(w-tw)/2:y={y}:enable='between(t,{a},{b})'{extra}"
def find(pred):
    for s in sh:
        if pred(s): return s
wave=find(lambda s: s['part']==7 and ('1.0','sting') in [(str(o),n) for o,n in s['S']])
carp=find(lambda s: any(n=='engine_rev' for o,n in s['S']))
last=sh[-1]
clips=[(wave['t0']+0.8,2.6),(carp['t0']+1.6,2.4),(last['t0']+2.4,3.0)]
parts=[]
for i,(a,d) in enumerate(clips):
    run(['-ss',f'{a:.2f}','-t',f'{d:.2f}','-i','parts28.mp4']+ENC+[f'asm/co{i}.mp4']); parts.append(f'asm/co{i}.mp4')
open('asm/co.txt','w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
run(['-f','concat','-safe','0','-i','asm/co.txt','-vf',",".join([dt('c1','UNA ALERTA. UNA REGLA.',84,'white',380,0.2,5.0),dt('c2','Y NADIE ES QUIEN DICE SER.',84,'0xff3030',500,2.4,8.0)])]+ENC+['asm/coldopen_raw.mp4'])
# P1 title + "historia completa"
def card(out,lines,dur,sfx=True):
    vf=",".join(dt(f'{out}{i}',t,s,c,y,a,dur) for i,(t,s,c,y,a) in enumerate(lines))
    au=['-f','lavfi','-i',f"aevalsrc='0.5*sin(2*PI*(55-12*t)*t)*exp(-t*1.6)+0.12*(random(0)-0.5)*exp(-t*6)':s=48000:d={dur}"] if sfx else ['-f','lavfi','-i',f'anullsrc=r=48000:cl=stereo:d={dur}']
    run(['-f','lavfi','-i',f'color=black:s=1920x1080:r=24:d={dur}']+au+['-vf',vf,'-shortest']+ENC+[f'asm/{out}.mp4'])
card('card1',[('NO MIRES POR LA VENTANA',96,'white',300,0.1),('HISTORIA COMPLETA',70,'0xffd21f',440,0.6),('PARTE 1',130,'0xff3030',620,1.2)],3.6)
card('end',[('¿SE QUEDÓ EL REAL?',110,'white',300,0.2),('FIN...?',120,'0xff3030',480,1.6),('Sígueme si te gustó este video',62,'0xffd21f',700,2.6)],7.0)
run(['-t','56.8','-i','/home/user/Alber-Rafael/no_mires_por_la_ventana_60s.mp4','-af','afade=t=out:st=56.3:d=0.5']+ENC+['asm/p1.mp4'])
run(['-i','parts28.mp4']+ENC+['asm/p28.mp4'])
L=['coldopen_raw.mp4','card1.mp4','p1.mp4','p28.mp4','end.mp4']
open('asm/all.txt','w').write(''.join(f"file '{p}'\n" for p in L))
run(['-f','concat','-safe','0','-i','asm/all.txt','-c','copy','-movflags','+faststart','asm/full.mp4'])
run(['-i','asm/full.mp4','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:a','aac','-b:a','192k','-ar','48000','/home/user/Alber-Rafael/no_mires_por_la_ventana_historia_completa.mp4'])
print('ok')
