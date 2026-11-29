import json, textwrap, subprocess
m=json.load(open('edit/meta.json'))
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; SF='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
filters=[]; n=[0]
def txt(text, a, b, size, y, color='white', font=B, border=5, fade=0.15):
    for i, line in enumerate(text.split('\n')):
        n[0]+=1; fn=f'edit/t{n[0]}.txt'; open(fn,'w').write(line)
        alpha=f"if(lt(t,{a}+{fade}),(t-{a})/{fade},if(gt(t,{b}-{fade}),({b}-t)/{fade},1))"
        filters.append(f"drawtext=fontfile={font}:textfile={fn}:fontsize={size}:fontcolor={color}:borderw={border}:bordercolor=black:x=(w-tw)/2:y={y}+{i}*{int(size*1.22)}:enable='between(t,{a},{b})':alpha='{alpha}'")
total=m['total']; s=m['starts']
txt("SI ESCUCHAS ESTE\nSILBIDO EN EL LLANO...", 0.05, 1.5, 76, 'h*0.10', fade=0.08)
txt("...NO MIRES\nATRÁS", 1.5, 3.0, 110, 'h*0.10', color='0xff3b2f', border=6, fade=0.08)
txt("Los Llanos de Venezuela", s[1]+0.3, s[2]-0.1, 48, 'h*0.09', color='0xe8dcc0', border=3)
for a,b,t in m['subs']:
    txt('\n'.join(textwrap.wrap(t, 20)), round(a,2), round(b+0.25,2), 70, 'h*0.70')
txt("Esa noche Pedrito\nvolvió a casa...", s[15]+0.2, s[15]+1.9, 70, 'h*0.68')
txt("...pero el silbido\nnunca se fue.", s[15]+1.9, s[16]-0.05, 70, 'h*0.68')
e=s[16]
dark=f"eq=brightness=-0.22:contrast=1.3:saturation=1.4:enable='gte(t,{e})'"
txt("EL SILBÓN", e+0.1, total, 124, 'h*0.36', color='0xe8dcc0', font=SF, border=6, fade=0.1)
txt("PARTE 2", e+0.35, total, 92, 'h*0.47', color='0xff3b2f', border=6, fade=0.1)
txt("Síguenos para no perdértela", e+0.55, total, 46, 'h*0.56', border=4, fade=0.1)
vf=f"scale=1080:1920:flags=lanczos,{dark},vignette=PI/4.5,noise=alls=2:allf=t,fade=t=in:st=0:d=0.12:color=white," + ",".join(filters)
cmd=['ffmpeg','-v','error','-y','-framerate','24','-i','edit/f/e_%05d.jpg','-i','edit/audio.wav','-vf',vf,'-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','21','-maxrate','7M','-bufsize','14M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','/home/user/Alber-Rafael/el_silbon_60s_vertical.mp4']
subprocess.run(cmd, check=True); print('done')
