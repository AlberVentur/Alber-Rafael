import subprocess,numpy as np
from rembg import remove,new_session
from PIL import Image
s=new_session('u2net_human_seg')
W,H=540,960
rd=subprocess.Popen(["ffmpeg","-v","error","-i","base.mp4","-vf",f"scale={W}:{H}","-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
wr=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","gray","-s",f"{W}x{H}","-r","30","-i","-","-c:v","libx264","-crf","12","-pix_fmt","yuv420p","mask.mp4"],stdin=subprocess.PIPE)
prev=None;n=0
while True:
    b=rd.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    im=Image.frombytes("RGB",(W,H),b)
    m=np.asarray(remove(im,session=s,only_mask=True,post_process_mask=False)).astype(np.float32)
    if prev is not None: m=0.6*m+0.4*prev
    prev=m; wr.stdin.write(m.clip(0,255).astype(np.uint8).tobytes()); n+=1
    if n%100==0: print(n,flush=True)
wr.stdin.close(); wr.wait(); print("done",n)
