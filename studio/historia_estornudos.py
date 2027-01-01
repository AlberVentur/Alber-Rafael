"""The sneeze story, one picture per line.   python historia_estornudos.py SHOT OUTDIR [width] [samples]"""
import sys,os,random,time
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import bpy; from kit import *; from kit import _append; import lugares as L
from lugares import *
n=int(sys.argv[1]); out=sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 1280; SM=int(sys.argv[4]) if len(sys.argv)>4 else 40
bpy.ops.wm.read_factory_settings(use_empty=True); setup(W,W*9//16,SM); FX=collection('Efectos'); R=random.Random(n)
def cat(loc,turn=0,sc=.38):
    _append('gato.blend',['Gato']); c=bpy.data.objects['GatoRig']; c.location=loc; c.scale=(sc,)*3; c.rotation_euler=(0,0,math.radians(turn)); return c
def puff(c,s=1,seed=1,col='#ffffff',n=6,d=(0,-1,0)):
    q=random.Random(seed); m=toonm('puff'+col,col,shade=(.72,.80,.98),streak=0)
    for i in range(n): o=ball('puff',q.uniform(.05,.10)*s,Vector(c)+Vector((q.uniform(-.11,.11),q.uniform(-.05,.05),q.uniform(-.08,.08)))*s,m,FX); ink(o,.0095*min(1.6,s)); o.visible_shadow=False
def drops(c,d,n,sp,s=.014,col='#9fdcf5'):
    d=Vector(d).normalized()
    for i in range(n):
        v=(d+Vector((R.gauss(0,.38),R.gauss(0,.2),R.gauss(0,.38)))).normalized(); o=ball('drop',s*R.uniform(.6,1.4),Vector(c)+v*R.uniform(.12,1)*sp,toonm('drop',col,streak=0),FX,(1,1,1.7)); o.rotation_euler=v.to_track_quat('Z','Y').to_euler(); ink(o,.004)
def rays(c,r0,r1,n,y,col='#fff3c4',w=.02,a0=0,a1=6.283):
    V=[];F=[]
    for i in range(n):
        a=a0+(a1-a0)*(i+R.uniform(.2,.8))/n; q=R.uniform(.85,1.2); u=Vector((math.cos(a),0,math.sin(a))); t=Vector((-u.z,0,u.x)); k=len(V); p=Vector((c[0],y,c[2])); V+=[p+u*r0*q,p+u*r1-t*w*R.uniform(.6,1.6),p+u*r1+t*w]; F.append((k,k+1,k+2))
    o=raw('rays',V,F,toonm('ray'+col,col,flat=True),FX); o.visible_shadow=False; o.visible_diffuse=False
def rubble(pts,ms,smin,smax,line=.009):
    for p in pts: o=box('chunk',p,(R.uniform(smin,smax)*1.6,R.uniform(smin,smax),R.uniform(smin,smax)),R.choice(ms),FX,.012,(R.uniform(0,3),R.uniform(0,3),R.uniform(0,3))); ink(o,line)
def outdoors(g=26000,x=5,y0=-4,y1=7,skip=None):
    c=collection('Out'); sky(); sun((.5,.6,-.65),3.3); town(c); raw('ground',[(-40,-8,0),(40,-8,0),(40,40,0),(-40,40,0)],[(0,1,2,3)],mt('gr','#79b849',.9,var=.15,scale=.8),c); grass(c,-x,x,y0,y1,g,.09,skip=skip); return c

def garden():
    c=outdoors(20000,4,-2.6,6); tree(-2.9,4.4,1.15,'#f5a9c6',c,1); tree(3.5,5.2,1.2,'#f7b7cf',c,2); clouds(c,[(-6,25,9.5,1.3),(3,27,11.5,1.5)])
    flowers(c,[(R.uniform(-3.4,3.4),-1.9+7*R.random()**1.5) for _ in range(380)],['#ff6f91','#fff5f2','#ffd23c','#c08cf0','#ff9a4d'],.055,.17); return c

if n==1:      # you sneeze and everything jumps
    k=kitchen(); o=load_hero('Milo',(-.14,.05,0),40); line(o,.0145); light(o,tint=(1,.95,.88)); face(o,'sneeze')
    turn(o,'chest',10,0,0); turn(o,'head',6,0,0); arm(o,'L',(.47,-.10,.78),(.9,.5,.1),(.25,-.45,-.7)); arm(o,'R',(-.47,-.10,.78),(-.9,.5,.1),(-.25,-.45,-.7)); fingers(o,'L',75,45); fingers(o,'R',75,45)
    m=Vector((.20,-.36,1.20)); puff(m+Vector((.15,-.10,-.02)),.95,3,n=9); drops(m,(.9,-.35,.12),16,.62)
    for i,(nm,p,s) in enumerate((('orange',(.95,.25,1.50),1.6),('mug',(1.16,.2,1.05),1.6),('egg',(.80,-.2,1.66),1.5),('toast',(-.95,.2,1.55),1.5),('orange',(-1.10,.1,1.05),1.6),('jar',(1.30,.4,1.62),1.4),('tomato',(-.72,-.1,1.72),1.4))): 
        for q in food(FX,nm,p,s,(R.uniform(-.6,.6),R.uniform(-.7,.7),0))[:1]: ink(q,.0095)
    camera((.10,-3.15,1.34),(.10,0,1.22),44,3.0,.55)
if n==2:      # fridge door in your hand
    k=kitchen(True); o=load_hero('Milo',(.12,.55,0),6); line(o,.0145); light(o,tint=(1,.96,.90)); face(o,'surprised',look=(-.6,-.2))
    arm(o,'R',(-.50,-.20,1.16),(-.5,.5,-.8),(-.25,-.25,1),twist=40); fingers(o,'R',78,50); arm(o,'L',(.43,-.16,1.10),(.7,.3,-.8),(.35,-.3,1),twist=-60); fingers(o,'L',6,0); turn(o,'head',0,-12,3)
    fridge_door(FX,(-.72,.40,1.02),(0,math.radians(-13),math.radians(6)),.014)
    for nm,p,s in (('milk',(1.15,1.1,.62),1.5),('tomato',(.86,1.2,.95),1.5),('cheese',(1.02,1.0,1.28),1.4),('egg',(.88,1.1,.40),1.4),('tomato',(1.35,.9,.045),1.3),('apple',(.75,.8,.05),1.3)):
        for q in food(FX,nm,p,s,(R.uniform(-.6,.6),R.uniform(-.9,.9),0))[:1]: ink(q,.0095)
    camera((.15,-3.1,1.18),(.28,1,.98),33,3.5,.9)
if n==3:      # through the wall
    c=outdoors(15000,3.4,-3,1.0,lambda x,y:abs(x)<1.5 and y>.1); f=lambda x,z:(((x+.55)/.43)**2+((z-1.42)/.42)**2<1+.10*math.sin(9*math.atan2(z-1.4,x+.55))) or (abs(x+.55)<.40+.05*math.sin(z*21) and z<1.13) or (((abs(x+.55)-.52)/.30)**2+((z-1.02)/.17)**2<1)
    w=collection('Muro'); bricks(w,3.6,3.0,f,y=1.25); window(w,-2.35,1.14,1.45,.85,1.05,'#3f8f8a'); window(w,2.2,1.14,1.45,.85,1.05,'#3f8f8a')
    box('dark',(0,3.2,1.5),(7,.1,3.2),mt('inw','#d9ae74',.9),w,0); box('dfloor',(0,2.3,-.02),(7,2,.05),mt('woodf','#c98f55',.6),w,0); box('dcab',(-.7,2.9,.5),(1.4,.5,.95),mt('cab','#7fb0aa',.5),w,.01); sh=mt('bark2','#9b6240',.7); box('ish',(-.55,3.03,1.42),(1.5,.24,.04),sh,w,.01)
    for i,cc in enumerate(('#4f9e9a','#f2b63c','#e8603c','#7a9ed0','#d9578a')): h=(.20,.15,.23,.17,.2)[i]; lathe('itin',[(0,0),(.06,0),(.06,h),(.05,h+.02),(0,h+.02)],(-.95+.2*i,3.0,1.44),mt('tin'+cc,cc,.35,.3),w)
    area((0,2.2,2.6),(-.6,3,1),1,22,'#ffd9a0')
    o=load_hero('Milo',(.52,.15,0),8); line(o,.0145); light(o); face(o,'scared',.8,look=(-.3,.2)); arm(o,'L',(.56,-.14,1.13),(.5,.3,-.9),(.4,-.1,1),twist=-70); arm(o,'R',(-.56,-.14,1.13),(-.5,.3,-.9),(-.4,-.1,1),twist=70); fingers(o,'L',4,-5); fingers(o,'R',4,-5); turn(o,'head',0,0,-5)
    leg(o,'L',(.20,-.16,.13),foot=(.1,-.15,.01)); leg(o,'R',(-.16,.10,.10))
    bm=[mt('brick%d'%i,'#d98f62',.75) for i in range(4)]; rubble([(R.choice((-1,1))*R.uniform(.35,1.5),R.uniform(-.55,.9),R.uniform(.04,.10)) for _ in range(20)],bm,.06,.13); rubble([(R.choice((-1,1))*R.uniform(1.1,1.6),R.uniform(-.3,.7),R.uniform(.5,1.9)) for _ in range(12)],bm,.05,.11)
    for i,x in enumerate((-1.45,-1.2,-.95,-.15,.1,1.0,1.25,1.5)): puff((x,.95,.13+.05*(i%2)),1.5,20+i,'#f3e3cb',4)
    camera((.0,-3.2,1.12),(0,1,1.07),33,3.6,1.2)
if n==4:      # the house takes off
    c=outdoors(24000,5,-3.4,7,lambda x,y:abs(x-1.2)<2.3 and y>2.5); tree(-3.7,7,1.15,'#5fae3c',c,1); tree(5.6,7.5,1.2,'#f2a9c4',c,2); clouds(c,[(-5,24,10.5,1.3),(8.5,26,12.5,1.5),(1,30,8,1.1)])
    h=house('Casa'); h.location=(1.35,5.2,2.55); h.rotation_euler=(math.radians(-7),math.radians(11),math.radians(-14))
    dirt=[mt('dirt%d'%i,k,.9,var=.2,scale=4) for i,k in enumerate(('#8a5a3a','#9c6a44','#74492f'))]; rk=collection('Tierra')
    for i in range(46): a=R.uniform(0,6.28); q=R.random()**.5; z=-.12-.85*(1-q)*R.uniform(.6,1.2); b=ball('soil',R.uniform(.28,.50),(2.05*q*math.cos(a),1.6*q*math.sin(a),z),R.choice(dirt),rk,(1,1,.75)); b.parent=h
    raw('hole',[(1.2+2.3*math.cos(i*pi/16),4.9+1.8*math.sin(i*pi/16),.012) for i in range(32)],[tuple(range(32))],dirt[2],rk)
    for i in range(24): a=i*pi/12; ball('rim',R.uniform(.14,.26),(1.2+2.3*math.cos(a),4.9+1.8*math.sin(a),.02),R.choice(dirt),rk,(1,1,.6))
    rubble([(R.uniform(-.9,3.4),R.uniform(3.6,5.6),R.uniform(.35,1.5)) for _ in range(26)],dirt,.06,.20,.011)
    for i in range(11): a=R.uniform(0,6.28); puff((1.2+2.4*math.cos(a),4.6+1.5*math.sin(a),R.uniform(.1,.45)),3.2,40+i,'#f0dfc4',4)
    o=load_hero('Milo',(-1.15,.3,0),38); line(o,.0145); light(o); face(o,'surprised',look=(.5,.9)); turn(o,'head',-15,0,0); arm(o,'L',(.20,-.36,1.12),(.9,.2,-.6),(-.3,-.1,1),twist=-30); arm(o,'R',(-.48,-.12,.86),(-.8,.5,0),(-.4,-.3,-.5)); fingers(o,'L',20,10); fingers(o,'R',4,-4)
    camera((-.15,-4.3,.80),(.55,3,2.50),22.5,4.9,1.6)
if n==5:      # and today spring begins
    c=outdoors(20000,4,-2.6,6); tree(-2.7,4.2,1.15,'#f5a9c6',c,1); tree(3.1,5.0,1.2,'#f7b7cf',c,2); tree(6.4,8,1.2,'#7cc04a',c,3); clouds(c,[(-6,25,9.5,1.3),(7,26,10.5,1.5)])
    flowers(c,[(R.uniform(-3.4,3.4),-1.9+7*R.random()**1.5) for _ in range(420)],['#ff6f91','#fff5f2','#ffd23c','#c08cf0','#ff9a4d'],.055,.17)
    o=load_hero('Milo',(0,.15,0),0); line(o,.0145); light(o); face(o,'scared',look=(.9,.2)); arm(o,'L',(.46,-.22,1.00),(.6,.3,-.8),(.1,-.2,1),twist=-100); arm(o,'R',(-.46,-.22,1.00),(-.6,.3,-.8),(-.1,-.2,1),twist=100); fingers(o,'L',8,0); fingers(o,'R',8,0)
    pm=toonm('polen','#ffd84a',streak=0)
    for i in range(70):
        p=Vector((R.uniform(-1.9,1.9),R.uniform(-1.1,1.2),R.uniform(.25,2.0)))
        if abs(p.x)<.40 and p.y<.2 and p.z>.5: continue
        q=ball('polen',R.uniform(.010,.026),p,pm,FX); ink(q,.004)
    petm=mt('petalf','#f9b9d2',.6,emit=.15)
    for i in range(26): b=ball('pet',.03,(R.uniform(-2.2,2.2),R.uniform(-.6,2),R.uniform(.5,2.2)),petm,FX,(1,.25,.6),(R.uniform(0,3),R.uniform(0,3),0))
    camera((0,-3.0,1.12),(0,1,1.13),36,3.15,.7)
if n==6:      # you hold your nose
    c=outdoors(300,2,1,3); tree(-1.9,3.4,1.0,'#f5a9c6',c,1); tree(2.3,3.9,1.1,'#f7b7cf',c,2)
    o=load_hero('Milo',(0,0,0),0); line(o,.0125); light(o); face(o,'scared',look=(0,.15)); TW=90; arm(o,'R',(-.125,-.36,1.165),(-.9,-.1,-.5),(.40,-.06,.9),twist=TW); fingers(o,'R',[16,12,10],8); arm(o,'L',(.125,-.385,1.150),(.9,-.1,-.5),(-.45,-.06,.88),twist=-TW); fingers(o,'L',[16,12,10],8)
    for i in range(26): q=ball('polen',R.uniform(.007,.014),(R.choice((-1,1))*R.uniform(.36,.85),R.uniform(-.3,.4),R.uniform(1.0,1.8)),toonm('polen','#ffd84a',streak=0),FX); ink(q,.003)
    rays((0,0,1.40),.60,1.6,30,.9,'#fff6d6',.022)
    camera((0,-2.15,1.33),(0,0,1.345),52,1.9,.8)
if n==7:      # your cat
    k=garden(); o=load_hero('Milo',(-.62,-.15,0),14); line(o,.0145); light(o,tint=(1,1,1)); face(o,'scared',look=(1.0,-.1)); turn(o,'head',0,26,-3); arm(o,'L',(.40,-.18,.95),(.8,.4,-.4),(.25,-.45,.8),twist=-60); arm(o,'R',(-.38,-.2,.95),(-.8,.4,-.4),(-.2,-.45,.8),twist=60); fingers(o,'L',6,0); fingers(o,'R',6,0)
    t=wood('mesa','#d9a266','#b97e45'); box('mesa',(.78,.95,.74),(1.25,.72,.06),t,k,.02)
    for a in(-.52,.52):
        for b in(-.28,.28): box('pata',(.78+a,.95+b,.355),(.07,.07,.71),t,k,.01)
    g=cat((.78,.92,.772),-10,.60); g['line']=.0235; light(g,tint=(1,1,1)); face(g,'sneeze'); light(o,tint=(1,1,1))
    m=Vector((.74,.52,1.28)); puff(m+Vector((-.27,-.16,-.17)),.62,5,n=7); drops(m+Vector((-.1,-.1,-.08)),(-.9,-.4,-.35),12,.42,.011); rays((.78,0,1.25),.50,1.5,34,1.5,'#fff0b0',.03)
    for nm,p,s in(('mug',(1.36,.7,1.18),1.5),('orange',(.30,.75,1.10),1.5),('egg',(1.20,.6,1.62),1.4),('toast',(.36,.9,1.62),1.4)):
        for q in food(FX,nm,p,s,(R.uniform(-.6,.6),R.uniform(-.7,.7),0))[:1]: ink(q,.0095)
    camera((.12,-3.0,1.32),(.12,.5,1.18),37,3.4,.9)
if n==8:      # the tickle: huge eyes
    k=kitchen(); o=load_hero('Milo',(0,0,0),0); line(o,.011); light(o,tint=(1,.97,.93)); face(o,'surprised',.45,look=(0,-.55))
    for p,q in(((.045,-.42,1.335),.013),((-.10,-.45,1.27),.009),((.17,-.44,1.25),.008)): ink(ball('polen',q,p,toonm('polen','#ffd84a',streak=0),FX),.003)
    camera((0,-1.55,1.385),(0,0,1.385),66,1.27,.9)
if n==9:      # one hand on the fridge handle
    k=kitchen(); o=load_hero('Milo',(1.63,1.10,0),180); line(o,.010); light(o,tint=(1,.96,.90)); face(o,'surprised')
    arm(o,'L',(.375,-.285,1.05),(.3,.6,-.9),(.10,-.75,.35),twist=float(os.environ.get('TW','0'))); fingers(o,'L',78,50); rays((1.25,0,1.07),.20,.60,20,1.52,'#fff6d6',.014)
    camera((.72,.42,1.27),(1.24,1.45,1.06),44,1.13,.7)
if n==10:     # skidding boots
    k=kitchen(); o=load_hero('Milo',(0,.3,0),-58); line(o,.011); light(o,tint=(1,.96,.90)); leg(o,'L',(.14,-.30,.12),foot=(.1,-.2,.10)); leg(o,'R',(-.12,.24,.13),foot=(.05,-.1,-.12))
    for i in range(7): puff((.42+.17*i,.30+R.uniform(-.1,.1),.07+.018*i),1.0+.22*i,60+i,'#fff3de',4)
    for z in(.10,.22,.34,.45): 
        b=box('speed',(.95+R.uniform(-.1,.15),.15,z),(.75,.004,.008),toonm('rayw','#fffdf2',flat=True),FX,0); b.visible_shadow=False
    camera((.16,-1.55,.34),(.16,.3,.27),40,1.82,1.1)
if n==11:     # the ground tears open under the door
    c=outdoors(22000,4,-3,4,lambda x,y:y>1.0); h=house('Casa',); h.location=(0,3.4,.62); h.rotation_euler=(0,math.radians(5),0)
    dirt=[mt('dirt%d'%i,k,.9,var=.2,scale=4) for i,k in enumerate(('#8a5a3a','#9c6a44','#74492f'))]
    for i in range(60): b=ball('soil',R.uniform(.16,.34),(R.uniform(-2.1,2.1),R.uniform(-1.6,-.6),R.uniform(-.34,-.02)),R.choice(dirt),FX,(1,1,.8)); b.parent=h
    for i in range(34): ball('rim',R.uniform(.10,.22),(-2.5+5*i/33,1.35+R.uniform(-.1,.1),.02),R.choice(dirt),FX,(1,1,.7))
    raw('hole',[(-2.6,1.35,.012),(2.6,1.35,.012),(2.6,5,.012),(-2.6,5,.012)],[(0,1,2,3)],dirt[2],FX)
    rubble([(R.uniform(-1.9,1.9),R.uniform(.7,1.4),R.uniform(.1,1.3)) for _ in range(26)],dirt,.03,.10,.007)
    for i in range(9): puff((R.choice((-1,1))*R.uniform(.7,2.0),R.uniform(.8,1.3),R.uniform(.05,.25)),1.9,80+i,'#f0dfc4',4)
    camera((-.1,-1.5,.42),(0,2,.98),30,3.0,1)
if n==12:     # a flower lets go of its pollen
    c=outdoors(9000,2,-.2,3); tree(-2.7,4.2,1.15,'#f5a9c6',c,1); tree(3.1,5.0,1.2,'#f7b7cf',c,2); flowers(c,[(R.uniform(-1.6,1.6),R.uniform(.2,2.6)) for _ in range(130)],['#ff6f91','#fff5f2','#ffd23c','#c08cf0','#ff9a4d'],.055,.17)
    P=toonm('petalo','#ff7f9e',shade=(.82,.55,.80),streak=.5); f=Vector((-.17,-.5,.47))
    for i in range(8): a=i*pi/4+.2; u=Vector((math.cos(a),0,math.sin(a))); b=ball('petalo',.075,f+u*.098+Vector((0,.012,0)),P,FX,(1,.22,.62),(0,-a,0)); ink(b,.0065)
    ink(ball('boton',.062,f+Vector((0,-.02,0)),toonm('boton','#ffc93c',shade=(.95,.65,.6)),FX,(1,.55,1)),.0065); g=toonm('tallo','#58a63c',streak=.3)
    ink(pipe('tallo',[f+Vector((0,.03,-.05)),f+Vector((.03,.04,-.25)),f+Vector((0,.05,-.50))],.014,g,FX),.006); ink(ball('hoja',.085,f+Vector((.095,.03,-.24)),g,FX,(1,.15,.38),(0,-.6,0)),.0065)
    for i in range(40): a=R.uniform(-.5,.9); q=R.uniform(.10,.62); ink(ball('polen',R.uniform(.004,.011),f+Vector((q*math.cos(a),R.uniform(-.1,.1),q*math.sin(a)*.8+.03)),toonm('polen','#ffd84a',streak=0),FX),.0025)
    o=load_hero('Milo',(.80,4.3,-.12),-12); line(o,.0145); light(o); face(o,'scared',look=(-.7,-.3))
    camera((.02,-1.75,.62),(.02,0,.53),40,1.25,.75)
if n==13:     # you did it
    c=outdoors(300,2,1,3); tree(-1.9,3.4,1.0,'#f5a9c6',c,1); tree(2.3,3.9,1.1,'#f7b7cf',c,2)
    o=load_hero('Milo',(0,0,0),-10); line(o,.0135); light(o); face(o,'happy'); turn(o,'head',-4,0,5); arm(o,'R',(-.44,-.14,1.22),(-.6,.3,-.9),(-.05,-.1,1),twist=90); arm(o,'L',(.44,-.14,1.22),(.6,.3,-.9),(.05,-.1,1),twist=-90); fingers(o,'L',80,55); fingers(o,'R',80,55)
    rays((0,0,1.40),.66,1.9,26,1.0,'#fff3b8',.03)
    camera((0,-2.5,1.22),(0,0,1.25),46,2.2,.4)
if n==14:     # something moved behind you
    k=garden(); o=load_hero('Milo',(-.17,-.3,0),8); line(o,.0115); light(o,tint=(1,1,1)); face(o,'scared',look=(1.0,.05)); t=wood('mesa','#d9a266','#b97e45'); box('mesa',(.66,1.25,.98),(.9,.6,.06),t,k,.02)
    g=cat((.50,1.15,1.01),-14,.46); g['line']=.018; light(g,tint=(1,1,1)); face(g,'surprised')
    camera((.03,-2.0,1.41),(.03,0,1.40),58,1.43,1.3)
t=time.time(); render(os.path.join(out,f'escena{n}.png')); print('SHOT',n,round(time.time()-t))
