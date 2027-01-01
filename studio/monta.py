"""Puts the layers on their backgrounds with zoom and shake.   python monta.py FRAMES_DIR SOUND.wav OUT.mp4"""
import cv2,numpy as np,sys,subprocess,os
from anima import ORD,span,FPS
W,H=1280,720
# shot: zoom from, to, centre (0..1), how much more the foreground grows, shakes (time, strength)
CAM={8:(1.06,1.30,(.5,.52),.02,()),1:(1.06,1.13,(.55,.42),.02,((.34,26),)),9:(1.05,1.22,(.42,.5),0,((.34,12),(.72,8))),2:(1.20,1.05,(.42,.5),0,((0,20),)),10:(1.06,1.10,(.45,.65),0,((.05,5),(.17,5),(.29,5),(.41,5))),
 3:(1.22,1.06,(.5,.55),0,((0,34),)),11:(1.05,1.14,(.45,.6),0,((.02,14),(.25,12),(.45,12))),4:(1.14,1.05,(.5,.5),0,((0,10),)),12:(1.05,1.15,(.40,.55),.02,()),5:(1.05,1.16,(.5,.36),.015,()),
 6:(1.05,1.33,(.5,.48),.02,((.22,8),)),13:(1.20,1.06,(.5,.45),.02,((.12,8),)),14:(1.04,1.20,(.5,.5),.02,()),7:(1.05,1.08,(.55,.5),0,((.84,6),(1.10,44)))}
if __name__=='__main__':
    d,snd,out=sys.argv[1:4]; P=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',snd,'-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE); rng=np.random.default_rng(1); tot=0
    for n in ORD:
        a,b=span(n); N=b-a; bg=cv2.imread(f'{d}/{n}/bg.png').astype('f4'); h,w=bg.shape[:2]; z0,z1,c,par,sh=CAM[n]
        for f in range(N):
            u=f/max(1,N-1); t=f/FPS; e=u*u*(3-2*u)*.35+u*.65
            if n in(3,2): e=1-(1-u)**3
            z=z0*(z1/z0)**e; A=sum(s*np.exp(-7*(t-q)) for q,s in sh if t>=q)
            if n==6: A+=5*u*u
            ang=f*2.4; sx,sy=A*np.cos(ang*1.7),A*np.sin(ang*2.3)
            def M(k):
                s=W/w*k; x=np.clip(W/2-c[0]*w*s+sx,W-w*s,0); y=np.clip(H/2-c[1]*h*s+sy,H-h*s,0); return np.float32([[s,0,x],[0,s,y]])
            im=cv2.imread(f'{d}/{n}/{f:03d}.png',-1).astype('f4'); al=im[...,3:]/255; pm=np.dstack([im[...,:3]*al,al])
            B=cv2.warpAffine(bg,M(z),(W,H),flags=cv2.INTER_AREA if W/w*z<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); L=cv2.warpAffine(pm,M(z*(1+par*e)),(W,H),flags=cv2.INTER_LINEAR)
            bk=f'{d}/{n}/b{f:03d}.png'
            if os.path.exists(bk):      # somebody far behind: soft focus
                q=cv2.imread(bk,-1).astype('f4'); qa=q[...,3:]/255; q=cv2.GaussianBlur(np.dstack([q[...,:3]*qa,qa]),(0,0),{12:11,14:7}[n]*w/1440); q=cv2.warpAffine(q,M(z),(W,H)); B=B*(1-q[...,3:])+q[...,:3]
            o=B*(1-L[...,3:])+L[...,:3]
            if n==3 and f<3: o=o*(1-(.9,.55,.2)[f])+255*(.9,.55,.2)[f]
            if n==7: q=t-1.10; k=.55 if 0<=q<.04 else .22 if 0<=q<.08 else 0; o=o*(1-k)+255*k
            P.stdin.write(np.clip(o,0,255).astype('u1').tobytes()); tot+=1
    P.stdin.close(); P.wait(); print('VIDEO',tot,'frames',tot/FPS)
