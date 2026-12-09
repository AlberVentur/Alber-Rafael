"""Assemble part 2 (16:9): frames_p2 + p2_mix.wav, flashback grade, punches, shakes, end card. No captions."""
import subprocess, os
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; SF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TOTAL = 113.0; FRAMES_END = 110.1
filters = []; n = [0]
os.makedirs('p2edit', exist_ok=True)
def txt(text, a, b, size, y, color='white', font=B, border=6, pop=True):
    n[0] += 1; fn = f'p2edit/c{n[0]}.txt'; open(fn, 'w').write(text)
    fs = f"{size}*(1+0.22*max(0,1-(t-{a})/0.12))" if pop else str(size)
    filters.append(f"drawtext=fontfile={font}:textfile={fn}:fontsize='{fs}':fontcolor={color}:borderw={border}:bordercolor=black:"
                   f"shadowcolor=black@0.6:shadowx=4:shadowy=4:x=(w-tw)/2:y={y}-th/2:enable='between(t,{a:.3f},{b:.3f})'")
E = FRAMES_END
txt("TRES SEMANAS ANTES…", 16.45, 19.0, 46, 'h*0.1', color='0xf0e0b0', font=SF, border=3, pop=False)
txt("EL SILBÓN", E + 0.1, TOTAL, 140, 'h*0.36', color='0xe8dcc0', font=SF, border=7, pop=False)
txt("PARTE 3", E + 0.35, TOTAL, 110, 'h*0.53', color='0xff3b2f', border=7)
txt("COMENTA  \"PARTE 3\"", E + 0.6, TOTAL, 54, 'h*0.66', border=4)
punches = [(5.05, 0.08), (31.0, 0.06), (51.35, 0.07), (56.1, 0.08), (87.85, 0.1), (100.75, 0.14), (105.8, 0.05)]
shakes = [(100.75, 16), (87.85, 7), (5.05, 6)]
z = "1.0+0.02*sin(it*0.37)" + "".join(f"+{amt}*exp(-max(0,it-{tp})*4)*gte(it,{tp})" for tp, amt in punches)
sx = "+".join(f"{amp}*sin(it*83)*exp(-max(0,it-{tp})*8)*gte(it,{tp})" for tp, amp in shakes)
sy = "+".join(f"{amp}*cos(it*71)*exp(-max(0,it-{tp})*8)*gte(it,{tp})" for tp, amp in shakes)
zp = f"scale=2304:1296:flags=lanczos,zoompan=z='max(1,{z})':x='iw/2-iw/zoom/2+({sx})':y='ih/2-ih/zoom/2+({sy})':d=1:s=1920x1080:fps=24"
sepia = "colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131:enable='between(t,16.3,31.0)',eq=contrast=1.08:brightness=0.03:enable='between(t,16.3,31.0)'"
fl = ",".join(f"drawbox=x=0:y=0:w=iw:h=ih:color=white@0.55:t=fill:enable='between(t,{f},{f + 0.07})'" for f in [16.3, 31.0, 100.75])
vf = f"tpad=stop_mode=add:stop_duration={TOTAL - FRAMES_END + 0.1}:color=black,{zp},{sepia},vignette=PI/4.3,noise=alls=2:allf=t,{fl},fade=t=in:st=0:d=0.4,fade=t=out:st={E - 0.35}:d=0.3," + ",".join(filters)
open('p2edit/vf.txt', 'w').write(vf)
cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', 'frames_p2/f_%04d.jpg', '-i', 'p2_mix.wav', '-filter_script:v', 'p2edit/vf.txt',
       '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-maxrate', '7M', '-bufsize', '14M', '-pix_fmt', 'yuv420p',
       '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', '/home/user/Alber-Rafael/el_silbon_parte2_horizontal.mp4']
subprocess.run(cmd, check=True); print('done')
