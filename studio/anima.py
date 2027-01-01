"""Moves the sneeze story.   python anima.py SHOT OUTDIR [width] [samples] [plate|step]
Every shot = one still background (plate) + a see-through layer per frame with everything that moves."""
import sys,os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
ORD=[8,1,9,2,10,3,11,4,12,5,6,13,14,7]; CUT=[0,1.25,2.55,3.45,5.25,5.82,7.08,7.75,8.78,9.5,10.3,12.1,13.05,14.3,16.6]; FPS=24
def span(n): i=ORD.index(n); return round(CUT[i]*FPS),round(CUT[i+1]*FPS)
if __name__=='__main__':
    n=int(sys.argv[1]); out=sys.argv[2]; W=sys.argv[3] if len(sys.argv)>3 else '1440'; SMP=int(sys.argv[4]) if len(sys.argv)>4 else 12; MODE=sys.argv[5] if len(sys.argv)>5 else '1'
    src=open(os.path.join(HERE,'historia_estornudos.py')).read().split('t=time.time(); render(')[0]; sys.argv=['x',str(n),out,W,str(SMP)]; exec(src)
    os.makedirs(f'{out}/{n}',exist_ok=True); F0,F1=span(n); N=F1-F0; S=bpy.context.scene; sin=math.sin; cos=math.cos
    for ob in bpy.data.objects:
        for m in ob.modifiers: m.show_viewport=False
    bpy.context.view_layer.update(); D=bpy.data.collections; BG=[c for c in('Kitchen','Out','Muro') if c in D]; FXo=list(FX.objects); BASE={x.name:(x.location.copy(),x.scale.copy(),x.rotation_euler.copy()) for x in FXo}
    def fx(*p): return [x for x in FXo if x.name.split('.')[0] in p and not (x.parent and x.parent in FXo)]
    bl=lambda x:BASE[x.name][0]; bs=lambda x:BASE[x.name][1]; br=lambda x:BASE[x.name][2]
    cl=lambda v,a=0,b=1:max(a,min(b,v)); sm=lambda a,b,t:(lambda q:q*q*(3-2*q))(cl((t-a)/(b-a))); out3=lambda a,b,t:1-(1-cl((t-a)/(b-a)))**3; mixv=lambda a,b,k:Vector(a).lerp(Vector(b),k)
    def pop(a,b,t): q=cl((t-a)/(b-a)); return 0 if q<=0 else 1+2.7*(q-1)**3+1.7*(q-1)**2      # overshoots, then settles
    def damp(t,a,f=5,d=5): return 0 if t<a else math.exp(-d*(t-a))*sin(2*pi*f*(t-a))
    def mood(w,blink=0,look=(0,0),who=None):
        q=who or o
        for f in FACES: q[f]=float(w.get(f,0))
        q['blink']=float(blink); q['look_x']=float(look[0]); q['look_z']=float(look[1]); q.update_tag()
    def blk(t,*at): return float(any(abs(t-a)<.065 for a in at))
    def grow(x,s): x.scale=bs(x)*max(.0005,s)
    def about(x,c,s): x.scale=(s,)*3; x.location=Vector(c)*(1-s)
    def shoot(x,c,t,T,g=1.2,spin=5,ground=None):       # thrown from c, passes its drawn place at time T
        h=(hash_(x)); t=max(0,t); v=(bl(x)-Vector(c))/T+Vector((0,0,.5*g*T)); tl=9 if ground is None else (v.z+math.sqrt(max(0,v.z**2+2*g*(c[2]-ground))))/g
        q=min(t,tl); p=Vector(c)+v*q; p.z-=.5*g*q*q
        if t>tl: e=t-tl; p+=Vector((v.x,v.y,0))*.07*(1-math.exp(-5*e)); p.z=ground+abs(sin(e*11))*.10*math.exp(-6*e); t=tl+.10*(1-math.exp(-5*e))
        x.location=p; r=br(x); x.rotation_euler=(r[0]+spin*(h-.5)*(t-T),r[1]+spin*(.5-h)*(t-T),r[2]); grow(x,cl(t*14))
    def hash_(x): return (sum(map(ord,x.name))*37%101)/101
    def skin(k):
        for m in bpy.data.materials:
            if m.name.split('.')[0] in('milo_mskin','milo_mlid'): m.node_tree.nodes['TINT'].outputs[0].default_value=(1,1-.42*k,1-.40*k,1)
    CAT=globals().get('g')
    L0=o.location.copy() if 'o' in globals() else None; RZ=o.rotation_euler[2] if 'o' in globals() else 0
    def both(tl,tr,pl,pr,hl,hr,tw): arm(o,'L',tl,pl,hl,twist=tw); arm(o,'R',tr,pr,hr,twist=-tw)
    def run(ph,st=.26,lift=.15):
        for s,k,p in(('L',1,ph),('R',-1,ph+pi)): c_=cos(p); q=max(0,sin(p)); leg(o,s,(k*.115,-st*c_,.105+lift*q),foot=(k*.08,-.2,.12*max(0,c_)-.16*max(0,-c_)))
        for s,k,p in(('L',1,ph+pi),('R',-1,ph)): arm(o,s,(k*.30,-.06-.24*cos(p),.80+.08*cos(p)),(k*.7,.6,-.2),(k*.05,-.9*cos(p)-.2,-.4),twist=k*25)

    def A(t,f):
        u=t*FPS/N
        if n==8:
            p=fx('polen'); k=sm(0,.62,t); p[0].location=mixv((.30,-.50,1.60),bl(p[0]),k)+Vector((.02*sin(t*7),0,.008*sin(t*11)))
            for i,x in enumerate(p[1:]): x.location=bl(x)+Vector((.03*sin(t*3+i),0,.10-.11*t))
            w=sm(.72,1.15,t); mood({'surprised':.45*(1-w),'scared':.55*w*(1-sm(1,1.2,t)),'surprised':.45*(1-w)},1 if t>1.13 else blk(t,.30,.80),((1-k)*.9,-.55*k+.35*(1-k)))
            turn(o,'head',-9*w+1.2*sin(t*60)*w,0,3*sin(t*2.5))
        if n==1:
            H=.34; a=sm(0,H,t); b=out3(H,H+.10,t); w=damp(t,H+.08,4,5)
            turn(o,'chest',-9*a*(1-b)+b*(13+6*w),0,0); turn(o,'head',-15*a*(1-b)+b*(9+8*w),0,0); mood({'surprised':.5*(1-b),'sneeze':float(b>.3)},float(t>.17 and b<=.3))
            k=b; arm(o,'L',mixv((.40,-.22,1.02),(.47,-.02,.76),k),(.9,.5,.1),(.25,-.45,-.7)); arm(o,'R',mixv((-.40,-.22,1.02),(-.47,-.02,.76),k),(-.9,.5,.1),(-.25,-.45,-.7)); fingers(o,'L',78,45); fingers(o,'R',78,45)
            for i,x in enumerate(fx('puff')): q=t-H; x.location=mixv((.17,-.38,1.19),bl(x)+Vector((.55*q,-.1*q,.12*q)),out3(0,.16,q)); grow(x,pop(0,.2,q)*(1+.5*max(0,q))*(1-sm(.60,.95,q)))
            for x in fx('drop'): q=t-H; x.location=mixv((.20,-.36,1.20),bl(x),max(0,q)/.24)-Vector((0,0,.9*max(0,q)**2)); grow(x,cl(q*20)*(1-sm(.5,.8,q)))
            for x in fx('orange','mug','egg','toast','jar','tomato'): shoot(x,(bl(x).x*.72,.9,.95),t-H,.34,2.6)
        if n==9:
            g=out3(.05,.34,t); pull=sm(.45,.9,t); tr=.008*sin(t*95)*pull; mood({'surprised':1})
            arm(o,'L',mixv((.30,-.10,.86),(.375+tr,-.285+.01*pull,1.05+tr),g),(.3,.6,-.9),(.10,-.75,.35)); fingers(o,'L',78*sm(.22,.38,t),50*sm(.22,.38,t)); turn(o,'chest',-4*pull,0,2*pull)
            for x in fx('rays'): about(x,(1.25,1.52,1.07),.001 if t<.36 else (1.0+.9*(1-out3(.36,.6,t))+(.10 if f//2%2 else 0)))
        if n==2:
            d=D_=bpy.data.objects['fridge_door']; w=damp(t,0,1.9,2.2); d.rotation_euler=(0,math.radians(-13+12*w),math.radians(6)); d.location=(-.72-.02*w,.40,1.02+.02*abs(w)); arm(o,'R',(-.50,-.20,1.16+.03*w),(-.5,.5,-.8),(-.25,-.25,1),twist=40)
            turn(o,'chest',0,0,-5*w+1.5*sin(t*4)*sm(.9,1.2,t)); k=sm(.55,.75,t); k2=sm(1.15,1.3,t); turn(o,'head',0,-16*(1-k)+24*k*(1-k2)+2*k2,3-5*k+3*k2); mood({'surprised':1-k2*.0},blk(t,.62,1.22),(-.8*(1-k)+.8*k*(1-k2),-.1*k2))
            q=k2; arm(o,'L',mixv((.43,-.16,1.10),(.47,-.16,1.16),q)+Vector((0,0,.02*w)),(.7,.3,-.8),(.35,-.3,1),twist=-60)
            for i,x in enumerate(fx('milk','cheese','egg','tomato','apple')):
                if bl(x).z<.1: x.location=bl(x)+Vector((-.55*out3(.1,1.5,t)+.45,0,0)); x.rotation_euler=(0,-6*out3(.1,1.5,t),0)
                else: shoot(x,(1.45,1.55,bl(x).z+.1),t-.05-.05*i,.28,3.6,6,.05)
        if n==10:
            x0=.95-1.55*u; o.location=L0+Vector((x0,0,.02*abs(sin(t*18)))); run(t*18+.6,.30,.17); turn(o,'chest',12,0,0)
            for i,x in enumerate(fx('puff')): g=(i//4); born=.03+.075*(6-g)*-1+.44; q=t-(.42-.065*g); x.location=bl(x)+Vector((-.15+.25*max(0,q),0,.10*max(0,q))); grow(x,pop(0,.16,q)*.8)
            for i,x in enumerate(fx('speed')): x.location=bl(x)+Vector((x0-.25+.05*(f%2),0,0))
        if n==3:
            k=out3(0,.42,t); o.location=mixv((-.50,1.02,.06),L0,k)+Vector((0,0,.10*sin(pi*cl(t/.4)))); st=sm(.34,.5,t)
            if st<1: run(t*17,.24,.14)
            if st>=1: leg(o,'L',(.15,-.10,.10)); leg(o,'R',(-.15,.02,.10))
            s_=.012*sin(t*70)*st; arm(o,'L',(.56,-.14,1.13+.05*(1-k)+s_),(.5,.3,-.9),(.4,-.1,1),twist=-70); arm(o,'R',(-.56,-.14,1.13+.05*(1-k)-s_),(-.5,.3,-.9),(-.4,-.1,1),twist=70); fingers(o,'L',4,-5); fingers(o,'R',4,-5)
            l=sm(.62,.74,t); turn(o,'chest',10*(1-k),0,0); turn(o,'head',0,-30*l,-5+3*l); mood({'scared':1},blk(t,.66,1.08),(-.3-.6*l,.1))
            for x in fx('chunk'): shoot(x,(-.55+.3*(hash_(x)-.5),.95,.6+1.0*hash_(x)),t,.30,4.2,9,.05)
            for i,x in enumerate(fx('puff')): q=t-.015*(i%5); c=Vector((-.55,.85,.7)); x.location=mixv(c,bl(x),out3(0,.45,q))+Vector((0,0,.08*max(0,q))); grow(x,pop(0,.2,q)*(1+1.3*(1-sm(.1,.6,q))))
        if n==11:
            k=sm(.05,.66,t); h.location=(0+.012*sin(t*80)*(1-k*.5),3.4,.06+.72*k); h.rotation_euler=(0,math.radians(6*k+.5*sin(t*55)),0)
            for x in fx('chunk'): q=max(0,t-.10*hash_(x)); x.location=mixv((bl(x).x*.9,1.3,0),bl(x),out3(0,.4,q))-Vector((0,0,.9*q*q)); grow(x,cl(q*12)); x.rotation_euler=(br(x)[0]+6*q,br(x)[1]+4*q,0)
            for i,x in enumerate(fx('puff')): grow(x,pop(.02*(i%4),.35,t)*(1+.3*t)); x.location=bl(x)+Vector((.25*t*(1 if bl(x).x>0 else -1),0,.05*t))
        if n==4:
            k=sm(-.3,1.2,t); h.location=(1.35,5.2,1.55+1.15*k); h.rotation_euler=(math.radians(-7),math.radians(4+8*k+1.5*sin(t*6)),math.radians(-14+3*sin(t*3)))
            for x in fx('chunk'): z=h.location.z-.9; T=(t*1.0+hash_(x)*.7)%.7; x.location=(bl(x).x,bl(x).y,max(.05,z-2.2*T*T*2)); x.rotation_euler=(br(x)[0]+5*t,br(x)[1]+4*t,0)
            for i,x in enumerate(fx('puff')): grow(x,(.8+.35*t)); x.location=bl(x)+Vector((.25*t*(1 if bl(x).x>1.2 else -1),0,.10*t))
            turn(o,'head',-7-12*k,0,0); mood({'surprised':1},blk(t,.55),(.5,.9)); q=abs(damp(t,.05,2.2,3)); o.location=L0+Vector((0,0,.07*q)); arm(o,'L',(.20,-.36,1.12+.012*sin(t*20)),(.9,.2,-.6),(-.3,-.1,1),twist=-30)
        if n==12:
            w=damp(t,.08,3,4); 
            for x in fx('petalo','boton'): s=1+.16*w; x.scale=bs(x)*s; x.location=F_+(bl(x)-F_)*s+Vector((.012*sin(t*4),0,0))
            for i,x in enumerate(fx('polen')): q=out3(.08,.75,t)*.95+.12*t; x.location=mixv(F_,bl(x)+Vector((.10*t+.01*sin(t*9+i),0,.05*t)),q); grow(x,cl((t-.08)*12))
            turn(o,'head',0,0,6*sin(t*9)); mood({'scared':1},0,(-.7,-.3)); s_=.05*sin(t*26); both((.47,-.2,1.12+s_),(-.47,-.2,1.12-s_),(.6,.3,-.8),(-.6,.3,-.8),(.1,-.2,1),(-.1,-.2,1),-100)
        if n==5:
            for i,x in enumerate(fx('polen','pet')): h_=hash_(x); b=bl(x); x.location=b+Vector((.10*sin(t*2.2+i)-.18*t,0,.10-.22*t*(.6+h_))); 
            s_=sin(t*30)*.022; both((.46,-.22,1.03+s_),(-.46,-.22,1.03-s_),(.6,.3,-.8),(-.6,.3,-.8),(.25,-.2,1),(-.25,-.2,1),-35); fingers(o,'L',5,0); fingers(o,'R',5,0)
            k=sm(.30,.46,t); turn(o,'head',0,14-28*k,2*sin(t*12)); mood({'scared':1},blk(t,.38),(.9-1.8*k,.3))
        if n==6:
            g=out3(.02,.26,t); e=sm(.45,1.75,t); tr=.007*sin(t*88)*(.3+e); skin(.9*e)
            arm(o,'R',mixv((-.38,-.24,.95),(-.125+tr,-.36,1.165+tr),g),(-.9,-.1,-.5),(.40,-.06,.9),twist=90); arm(o,'L',mixv((.38,-.24,.95),(.125+tr,-.385,1.150-tr),g),(.9,-.1,-.5),(-.45,-.06,.88),twist=-90); fingers(o,'R',[16,12,10],8); fingers(o,'L',[16,12,10],8)
            turn(o,'head',-5*e+1.3*sin(t*75)*e,0,2.5*sin(t*52)*e); turn(o,'chest',-3*e,0,0); mood({'scared':1},float(1.28<t<1.66) or blk(t,.5),(.25*sin(t*4),.15))
            for i,x in enumerate(fx('polen')): x.location=bl(x)+Vector((.05*sin(t*2+i),0,.05-.06*t))
            for x in fx('rays'): about(x,(0,.9,1.40),1.28-.28*e+(.05 if f//2%2 else 0))
        if n==13:
            skin(.9*(1-sm(0,.35,t))); w=out3(.02,.20,t); j=abs(sin(pi*cl((t-.12)/.33)))*.09+abs(sin(pi*cl((t-.48)/.30)))*.05; o.location=L0+Vector((0,0,j)); z=1.0+.22*w+.03*damp(t,.2,3,4)
            both((.44,-.14,z),(-.44,-.14,z),(.6,.3,-.9),(-.6,.3,-.9),(.05,-.1,1),(-.05,-.1,1),-90); turn(o,'head',-5,0,7*sin(t*7)); mood({'happy':cl(w*1.1),'scared':1-w})
            for x in fx('rays'): about(x,(0,1,1.40),1+.5*(1-w)+(.05 if f//2%2 else 0))
        if n==14:
            k=sm(.30,.50,t); k2=sm(.78,.95,t); mood({'happy':1-k,'scared':k},blk(t,.34,.86),(1.3*k2,.05)); turn(o,'head',0,8*k2,2*k+1.0*sin(t*60)*k2)
            m_=sm(.45,1.2,t); turn(CAT,'head',-16*m_,0,0); turn(CAT,'chest',-4*m_,0,0); mood({'surprised':.9},blk(t,.25) or float(t>1.0),(0,0),CAT)
        if n==7:
            H=.84; B=1.10; a=sm(0,H-.08,t); b=out3(H,H+.07,t); w=damp(t,H+.05,4,6); turn(CAT,'head',-20*a*(1-b)+b*(16+9*w),0,0); turn(CAT,'chest',-6*a*(1-b)+6*b,0,0); mood({'surprised':.4*(1-float(b>.3)) if t<1.5 else 0,'sneeze':float(b>.3 and t<1.72)},float(.50<t<H) or blk(t,1.98,2.14),(0,0),CAT); turn(CAT,'head',(-20*a*(1-b)+b*(16+9*w))*(1-sm(1.6,1.8,t)),0,12*sm(1.80,1.95,t)); q0=t-H; q=t-B
            for i,x in enumerate(fx('puff')): c=Vector((.60,.45,1.12)); r_=pop(0,.16,q0)*.9; big=max(0,q); x.location=mixv(c,bl(x),out3(0,.14,q0))+Vector((-3.4*big+(hash_(x)-.5)*1.2*big,-.5*min(big,.5),(hash_(x)*7%1-.5)*1.2*big)); grow(x,r_*(1+9*min(big,.45)))
            for x in fx('drop'): x.location=mixv((.64,.42,1.18),bl(x),max(0,q0)/.16); grow(x,cl(q0*20)*(1-sm(.3,.5,q0)))
            for x in fx('rays'): about(x,(.78,1.5,1.25),.001 if q<0 or q>.55 else 1+2.2*q+(.08 if f//2%2 else 0))
            for x in fx('mug','orange','egg','toast'): shoot(x,(.78+(bl(x).x-.78)*.75,.9,.84),q,.20,5.5,12) if q>=0 else (setattr(x,'location',(.78+(bl(x).x-.78)*.75,.9,.84)),grow(x,.001))
            fl=max(0,q); o.location=L0+Vector((-1.7*fl*(1+1.8*fl),.1*fl,1.1*fl)); o.location.x-=30*(fl>.37); o.rotation_euler=(0,-2.6*fl,RZ); z=sm(H,H+.06,t)
            s_=.012*sin(t*60)*(1-z); both((.40+.14*z,-.18,.95+.24*z+s_),(-.38-.16*z,-.2,.95+.24*z-s_),(.8,.4,-.4),(-.8,.4,-.4),(.25,-.45,.8),(-.2,-.45,.8),-60); turn(o,'head',0,26,-3-6*z); mood({'scared':1-.0*z,'surprised':0},blk(t,.3),(1,-.1))
            if q>0: leg(o,'L',(.28,-.22,.20)); leg(o,'R',(-.30,-.05,.16))
    F_=Vector((-.17,-.5,.47))
    hero=[c for c in D if c.name.split('.')[0] in('Milo','Gato','Efectos','Casa','Tierra')]
    if MODE in('plate','all') and not(MODE=='all' and os.path.exists(f'{out}/{n}/bg.png')):
        A((N-1)/FPS*(.5 if n in(1,7,10) else 1),N-1)
        for c in hero:
            for x in c.objects:
                x.visible_camera=False
                if c.name=='Efectos' and (n not in(2,4,11) or (n==2 and BASE[x.name][0].z>.1)) or n in(10,7): x.hide_render=True
                x.visible_glossy=False
                if n in(3,7) and c.name.startswith('Milo'): x.visible_shadow=False
        S.cycles.samples=max(28,SMP); S.render.filepath=f'{out}/{n}/bg.png'; bpy.ops.render.render(write_still=True); print('PLATE',n)
        for c in hero:
            for x in c.objects: x.visible_camera=True; x.hide_render=False
        S.cycles.samples=SMP
    if MODE!='plate':
        st=max(1,int(MODE)) if MODE.isdigit() else 1; S.render.film_transparent=True; S.camera.data.dof.use_dof=False; BACK={12:'Milo',14:'Gato'}.get(n) 
        S.render.image_settings.color_mode='RGBA'
        for c in BG:
            for x in D[c].objects:      # the background is already drawn: keep only what can cover a foot
                x.is_holdout=True; x.hide_render=x.type!='LIGHT' and not(n in(3,4,11) and x.name.split('.')[0] in('ground','grass'))
        S.cycles.use_denoising=n in(4,11)
        t0=time.time()
        def show(c,v):
            for x in c.objects: x.hide_render=not v
        for name,test in ((('',lambda c:not BACK or not c.name.startswith(BACK)),)+((('b',lambda c:c.name.startswith(BACK)),) if BACK else ())):
            for c in hero: show(c,test(c))
            for f in range(0,N,st):
                p=f'{out}/{n}/{name}{f:03d}.png'
                if MODE=='all' and os.path.exists(p): continue
                A(f/FPS,f); bpy.context.view_layer.update(); S.render.filepath=p; bpy.ops.render.render(write_still=True)
        print('LAYER',n,N,round((time.time()-t0)/len(range(0,N,st)),2),'s/frame')
