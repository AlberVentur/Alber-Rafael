"""Builds Milo (round head, red zip hoodie) -> milo.blend.  Shares the skeleton and drawing tools of build_otto.py"""
import os
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'build_otto.py')).read().split('# ================================================= HEAD')[0]
src=src.replace("collection('Otto')","collection('Milo')").replace('OttoRig','MiloRig').replace("'otto_","'milo_").replace("rig['line']=.0095","rig['line']=.0155")
src=src.replace('smooth(d,.13,.16)','smooth(d,.00,.03)')   # thin drawn crescent
src=src.replace("EXP=['happy',","EXP=['sneeze','happy',")
__file__=os.path.join(HERE,'build_otto.py'); exec(src)
R=.305; HC=Vector((0,-.01,1.405))
SK=(.74,.67,.93); CS=(.70,.42,.62); TS=(.55,.5,.75)
M.update(skin=toon('mskin','#fdf8fc',SK,streak=.45),coat=toon('coat','#dc2f35',CS,chin=(.74,1.0),streak=.35),sleeve=toon('sleeve','#dc2f35',CS,streak=0),hood=toon('hood','#cf2830',CS,streak=.3),
 lining=toon('lining','#b9502c',CS,streak=0),pants=toon('pants','#35305f',TS,chin=(.75,1),streak=.25),boot=toon('boot','#8a4b33',TS,streak=.5),sole=toon('msole','#f4e6cf',SK,streak=0),hairm=toon('hairm','#4b2a4f',TS,streak=.3),
 toggle=toon('toggle','#7a3f2a',TS,streak=.4),lid=toon('mlid','#fdf8fc',SK,streak=0))
for k,h in dict(cfold='#8f1630',cshine='#ff8f86',star='#ffc545',pfold='#221d45',pshine='#6a64a0',iris='#34148a',iris2='#4a2aa6',crease='#cbc0ea',under='#a99af0',cord='#fff0d0',knuck='#c9a9c6',freck='#e2a59c').items(): M[k]=toon('m_'+k,h,flat=True)

# ================= head
def head_pt(x,y,off=0):
    a=x/max(cos(y),.55) if abs(y)<1.2 else x; r=R+off; return HC+Vector((1.02*r*sin(a)*cos(y),-r*cos(a)*cos(y),.99*r*sin(y)))
V,F=ell(HC,(1.02*R,R,.99*R),None,48); skin(fix(mesh('Milo_head',V,F,M['skin'],col)),'head')
EY=dict(calm=dict(rx=.125,ry=.185,lid=0,bot=0),happy=dict(rx=.128,ry=.185,lid=0,bot=.20),surprised=dict(rx=.145,ry=.225,lid=0,bot=0),scared=dict(rx=.135,ry=.215,lid=0,bot=0),sleepy=dict(rx=.125,ry=.175,lid=.62,bot=0),sneeze=dict(rx=.13,ry=.185,lid=.80,bot=0))
CX,CY=.315,-.02
def eye(e):
    d=dict(EY.get(e,EY['calm'])); d['gx']=.22 if e=='look_x' else 0; d['gz']=.18 if e=='look_z' else 0
    if e=='blink': d['lid']=.80
    return d
shut=lambda e,o:-.03 if e in('blink','sneeze') else o     # closed eye = just one thick curved stroke
for s,S in((1,'L'),(-1,'R')):
    keyed('face_eye.'+S,lambda e:patch([(s*CX+eye(e)['rx']*cos(2*pi*i/40),CY+eye(e)['ry']*sin(2*pi*i/40)) for i in range(40)],head_pt,shut(e,.0015)),M['pupil'])
    def part(e,kx,ky,ox,oy):
        d=eye(e); z={'scared':.72}.get(e,1); cx=s*CX+(ox+d['gx'])*d['rx']; cy=CY+(oy+d['gz'])*d['ry']; P=[]
        for i in range(36):
            x=cx+kx*z*d['rx']*cos(2*pi*i/36); y=cy+ky*z*d['ry']*sin(2*pi*i/36); q=math.hypot((x-s*CX)/d['rx'],(y-CY)/d['ry'])
            if q>.93: x=s*CX+(x-s*CX)*.93/q; y=CY+(y-CY)*.93/q
            P.append((x,y))
        return P
    keyed('face_iris.'+S,lambda e:patch(part(e,.78,.80,0,-.10),head_pt,shut(e,.003)),M['iris'])
    keyed('face_irisl.'+S,lambda e:patch(part(e,.62,.42,0,-.50),head_pt,shut(e,.0040)),M['iris2'])
    keyed('face_pupil.'+S,lambda e:patch(part(e,.56,.64,0,-.02),head_pt,shut(e,.005)),M['pupil'])
    keyed('face_g1.'+S,lambda e:patch(part(e,.34,.27,-.26,.40),head_pt,shut(e,.0065)),M['hi']); keyed('face_g2.'+S,lambda e:patch(part(e,.15,.11,.34,-.44),head_pt,shut(e,.0065)),M['hi'])
    def lid(e,top,ln):
        d=eye(e); g=.014; rx,ry=d['rx']+g,d['ry']+g; lv=1-2*d['lid'] if top else -1+2*d['bot']; E=[]
        for i in range(25):
            x=-cos(pi*i/24); m=math.sqrt(max(0,1-x*x)); c=(-.34 if e in('blink','sneeze') else .10 if e=='sleepy' else .16)*(min(1,d['lid']*4)) if top else .34*min(1,d['bot']*4)
            E.append((x,m if top else -m,max(-m,min(m,lv+c*(1-x*x)*(1 if e!='blink' else 1)))))
        if ln: k=.028 if not top else .016; rx-=k; ry-=k
        if ln and top and lv<0:
            q=math.sqrt(1-lv*lv); E=[(x*q,m,lv+c*(1-x*x)) for x,m,y in E]
        if ln and top and e in('blink','sneeze'): return stroke([(s*CX+.135*x,CY-.005-.075*(1-x*x)) for x,m,y in E],.036,head_pt,.0078,40)
        if ln: return stroke([(s*CX+rx*x,CY+ry*y) for x,m,y in E],.027 if top else .010,head_pt,shut(e,.0078),40)
        V=[];UV=[];F=[]
        for x,m,y in E:
            for k in range(6): V.append(head_pt(s*CX+rx*x,CY+ry*(m+(y-m)*k/5),shut(e,.0070))); UV.append((.25,0))
        for i in range(24):
            for k in range(5): a=i*6+k; F.append((a,a+1,a+7,a+6) if top else (a,a+6,a+7,a+1))
        return V,F,UV
    for t,n in((True,'lid'),(False,'low')):
        keyed(f'face_{n}.'+S,lambda e,t=t:lid(e,t,False),M['lid']); keyed(f'face_{n}line.'+S,lambda e,t=t:lid(e,t,True),M['pupil'])
    # heavy upper lash frame, soft folds round the eye, lavender light along the bottom
    opn=lambda e:e not in('blink','sneeze','sleepy')
    def arc(e,kx,ky,a0,a1,dy=0): d=eye(e); return [(s*CX+d['rx']*kx*cos(a0+(a1-a0)*i/12),CY+dy+d['ry']*ky*sin(a0+(a1-a0)*i/12)) for i in range(13)]
    keyed('face_lash.'+S,lambda e:stroke(arc(e,1.02,.99,.16,pi-.16),.034,head_pt,.0085 if opn(e) else -.03,30),M['pupil'])
    keyed('face_fold.'+S,lambda e:stroke(arc(e,1.02,1.0,.75,pi-.75,.062),.0055,head_pt,.0013 if opn(e) else -.03,30,.8),M['crease'])
    keyed('face_foldb.'+S,lambda e:stroke(arc(e,1.0,1.0,-pi+.85,-.85,-.040),.0055,head_pt,.0013 if opn(e) and e!='happy' else -.03,30,.8),M['crease'])
    keyed('face_under.'+S,lambda e:stroke(arc(e,.93,.955,-pi+.9,-.9),.011,head_pt,.0062 if opn(e) and e!='happy' else -.03,30,.8),M['under'])
    BR=dict(calm=[(.15,.325),(.25,.385),(.37,.39),(.49,.315)],happy=[(.17,.305),(.26,.37),(.38,.375),(.49,.305)],surprised=[(.18,.40),(.27,.475),(.39,.475),(.50,.395)],scared=[(.14,.46),(.25,.435),(.37,.37),(.48,.285)],sneeze=[(.13,.13),(.24,.20),(.37,.255),(.50,.27)],sleepy=[(.17,.245),(.27,.26),(.38,.24),(.49,.18)])
    keyed('face_brow.'+S,lambda e:stroke([(s*x,y) for x,y in BR.get(e,BR['calm'])],.040,head_pt,.011),M['pupil'])
    skin(mesh('face_blush.'+S,*patch([(s*.53+.14*cos(2*pi*i/32),-.27+.085*sin(2*pi*i/32)) for i in range(32)],head_pt,.0012),) if 0 else mesh('face_blush.'+S,*(lambda g:(g[0],g[1],M['blush'],col,g[2]))(patch([(s*.53+.14*cos(2*pi*i/32),-.27+.085*sin(2*pi*i/32)) for i in range(32)],head_pt,.0012))),'head',False)
MO=dict(calm=(.055,-.335,.002,.002,1,1.3),happy=(.115,-.305,.012,.125,.75,.5),surprised=(.05,-.375,.055,.07,1,0),scared=(.125,-.37,.05,.055,.45,-.6),sleepy=(.032,-.35,.018,.022,1,0),sneeze=(.125,-.36,.085,.15,.9,0))
def mouth(e,g=0):
    w,cy,t,b,p,c=MO.get(e,MO['calm']); P=[]
    for i in range(48):
        a=2*pi*i/48; x=math.copysign(abs(cos(a))**p,cos(a)); y=math.copysign(abs(sin(a))**p,sin(a)); X=x*(w+g); P.append((X,cy+(y*(t+g) if y>0 else y*(b+g))+c*X*X*(3 if e not in MO or e=='calm' else 1)))
    return P
flat=lambda e:e not in('sneeze','happy','surprised','scared','sleepy')
keyed('face_mouthline',lambda e:patch(mouth(e,.018),head_pt,.0015),M['pupil'])
keyed('face_mouth',lambda e:patch([(0,-.335)]*48 if flat(e) else mouth(e),head_pt,.003),M['mouth'])
keyed('face_tongue',lambda e:patch([((.07 if e in('happy','sneeze') else .0004)*cos(2*pi*i/30),(-.40 if e=='happy' else -.455 if e=='sneeze' else -.335)+(.035 if e in('happy','sneeze') else .0004)*sin(2*pi*i/30)) for i in range(30)],head_pt,.0045),M['tongue'])
keyed('face_teeth',lambda e:patch(mouth(e,-.010) if e=='scared' else [(0,-.335)]*48,head_pt,.005),M['white'])
for i,(a,b) in enumerate((((-.115,-.377),(.115,-.377)),((-.06,-.33),(-.06,-.42)),((0,-.325),(0,-.415)),((.06,-.33),(.06,-.42)))):
    keyed(f'face_tooth{i}',lambda e,a=a,b=b:stroke([(a[0]+(b[0]-a[0])*k/3,a[1]+(b[1]-a[1])*k/3) for k in range(4)] if e=='scared' else [(0,-.3351),(0,-.335),(0,-.3349),(0,-.3348)],.006 if e=='scared' else .0001,head_pt,.0065),M['pupil'])
def dr(c,r): return [(c[0]+r*.72*sin(2*pi*i/28)*(1 if cos(2*pi*i/28)<0 else (1-cos(2*pi*i/28))**.8),c[1]+r*(1 if cos(2*pi*i/28)<0 else 1.7)*cos(2*pi*i/28)) for i in range(28)]
for i,(c,r) in enumerate((((-.56,.30),.062),((.60,.42),.05),((-.18,.72),.048))):
    for nm,g,o,mt in(('l',.016,.0125,'ink'),('',0,.014,'drop')): keyed(f'face_sweat{i}{nm}',lambda e,c=c,r=r,g=g,o=o:patch(dr(c,r+g) if e=='scared' else [c]*28,head_pt,o if e=='scared' else -.03),M[mt])
# ================= coat
TP=[(.455,.190),(.50,.206),(.60,.208),(.74,.200),(.88,.192),(.98,.181),(1.05,.158),(1.10,.118),(1.135,.07)]
def trad(z):
    z=min(max(z,TP[0][0]),TP[-1][0]); i=next(k for k in range(len(TP)-1) if z<=TP[k+1][0]); f=(z-TP[i][0])/(TP[i+1][0]-TP[i][0]); g=lambda j:TP[min(max(j,0),len(TP)-1)][1]; p,q,r,s=g(i-1),g(i),g(i+1),g(i+2)
    return .5*(2*q+(r-p)*f+(2*p-5*q+4*r-s)*f*f+(3*q-p-3*r+s)*f**3)
def torso(a,z,off=0): r=trad(z); return Vector(((r+off)*sin(a),-(.80*r+off)*cos(a),z))
def wbody(i,co): z=co.z; h=1-smoothstep(.52,.68,z); c=smoothstep(.80,.95,z); return {'hips':h,'chest':c,'spine':max(0,1-h-c)}
V=[];F=[];UV=[];nz=44;na=56;H0,H1=TP[0][0],TP[-1][0]
for i in range(nz+1):
    for j in range(na): z=H0+(H1-H0)*i/nz; V.append(torso(2*pi*j/na,z)); UV.append((j/na,i/nz))
for i in range(nz):
    for j in range(na): k=(j+1)%na; F.append((i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j))
for i in(0,nz): V.append(Vector((0,0,H0 if i==0 else H1))); UV.append((.25,i/nz)); c=len(V)-1; F+=[(i*na+j,i*na+(j+1)%na,c) for j in range(na)]
skin(fix(mesh('Milo_coat',V,F,M['coat'],col,UV)),wbody)
def front(x,z,off=0): return torso(math.asin(max(-.98,min(.98,x/max(trad(z),.02)))),z,off)
def backf(x,z,off=0): return torso(pi-math.asin(max(-.98,min(.98,x/max(trad(z),.02)))),z,off)
def deco(n,g,mt,w=wbody): V,F,UV=g; skin(mesh(n,V,F,M[mt],col,UV),w,False)
def line(n,p,w,mt,off=.003,surf=front,taper=0,k=30): deco(n,stroke(p,w,surf,off,k,taper),mt)
def seg(a,b): return [(a[0]+(b[0]-a[0])*k/3,a[1]+(b[1]-a[1])*k/3) for k in range(4)]

# ribbed waistband
V=[];F=[];UV=[]
for i in range(13):
    for j in range(56): V.append(torso(2*pi*j/56,.452+.062*i/12,.004+.010*sin(pi*i/12)**.5)); UV.append((j/56,i/12))
for i in range(12):
    for j in range(56): k=(j+1)%56; F.append((i*56+j,i*56+k,(i+1)*56+k,(i+1)*56+j))
F+=[tuple(range(56)),tuple(range(12*56,13*56))]
skin(fix(mesh('Milo_band',V,F,M['hood'],col,UV)),wbody)
for i in range(30): a=2*pi*(i+.5)/30; line(f'Milo_rib{i}',seg((a,.468),(a,.500)),.0018,'cfold',.0155,torso)
# zip, in cream, with its pull
def zf(x,z,o): return front(x,z,o+.0125*(1-smoothstep(.505,.535,z)))
line('Milo_zipl',seg((0,1.09),(0,.458)),.0125,'ink',.0035,zf,0,k=60); line('Milo_zip',seg((0,1.09),(0,.460)),.0082,'cord',.0050,zf,k=60)
for i in range(22): z=.975-.0235*i; line(f'Milo_tooth{i}',seg((-.0045,z),(.0045,z)),.0016,'cfold',.0062,zf,k=16)
p=front(0,.945,.010); skin(fix(mesh('Milo_pull',*ell(p,(.0115,.007,.021)),M['sole'],col)),wbody)
# two curved front pockets with cream edging
for s in(1,-1):
    P=[(s*.030,.655),(s*.100,.655),(s*.158,.560),(s*.150,.520),(s*.030,.520)]
    deco(f'Milo_pk{s}',patch(P,front,.004),'hood')
    for i in(0,2,3): line(f'Milo_pkl{s}{i}',seg(P[i],P[i+1]),.0035,'ink',.0055)
    E=[P[1],(s*.128,.632),(s*.147,.600),P[2]]; line(f'Milo_pke{s}',E,.0105,'ink',.0060); line(f'Milo_pkc{s}',E,.0062,'cord',.0075)
# star patch: Milo's own badge
def star(r): return [(.098+(r if k%2==0 else r*.52)*sin(pi*k/5),.862+(r if k%2==0 else r*.52)*cos(pi*k/5)) for k in range(10)]
deco('Milo_starl',patch(star(.041),front,.004),'ink'); deco('Milo_star',patch(star(.031),front,.006),'star')
for i,(p,w,mt) in enumerate((([(-.17,.90),(-.155,.865),(-.15,.83),(-.155,.79)],.004,'cfold'),([(-.19,.72),(-.165,.70),(-.14,.695),(-.11,.705)],.004,'cfold'),([(.185,.73),(.165,.71),(.145,.705),(.125,.715)],.004,'cfold'),([(-.110,.90),(-.118,.85),(-.120,.80),(-.118,.75)],.0055,'cshine'),([(.170,.81),(.173,.79),(.173,.77),(.172,.745)],.0045,'cshine'))): line(f'Milo_fold{i}',p,w,mt,taper=.8)
# hood lying round the neck
def hood(t,a,off=0):
    th=2*pi*t; b=(1-cos(th))/2                # 0 front, 1 back
    c=Vector((.150*sin(th),-.118*cos(th)+.020,1.060+.045*b)); N=Vector((sin(th),-cos(th),0)); r=.050+.032*b+off
    return c+N*(r*1.0*cos(a))+Vector((0,0,1))*(r*(.95+.15*b)*sin(a))
V=[];F=[];UV=[];A=64;B=22
for i in range(A):
    for j in range(B): V.append(hood(i/A,2*pi*j/B)); UV.append((j/B,0)); F.append((i*B+j,((i+1)%A)*B+j,((i+1)%A)*B+(j+1)%B,i*B+(j+1)%B))
skin(fix(mesh('Milo_hood',V,F,M['hood'],col,UV)),'chest')
skin(fix(mesh('Milo_hoodbag',*ell((0,.175,.985),(.150,.060,.135)),M['hood'],col)),'chest')
line('Milo_hoodfold',[(-.5,-.4),(-.2,-.75),(.2,-.75),(.5,-.4)],.022,'cfold',.002,lambda x,y,o:Vector((.0+ (.150+o)*sin(x)*cos(y),.175+(.060+o)*cos(x)*cos(y),.985+(.135+o)*sin(y))),.6)
HL=[]
for i in range(13):
    t=-.19+.38*i/12; a=.3
    while a>-1.5:
        p=hood(t,a); rr=trad(p.z)
        if (p.x/rr)**2+(p.y/(.8*rr))**2<1.02: break
        a-=.02
    HL.append((t,a+.05))
def hoodu(x,y,o): return hood(x,y,o)
V,F,UV=[],[],[]
for i in range(61):
    t,a=crom(HL,i/60); w=.05*min(1,4*min(i,60-i)/60+.25)
    for k in(-1,0,1): V.append(hood(t,a+w*k,.003)); UV.append((.25,0))
    if i: b=3*i; F+=[(b-3,b-2,b+1,b),(b-2,b-1,b+2,b+1)]
skin(mesh('Milo_hoodline',V,F,M['ink'],col,UV),'chest',False)
for s in(1,-1): line(f'Milo_hf{s}',[(.5+s*(.43+.0),.5),(.5+s*.39,.9),(.5+s*.36,1.0),(.5+s*.33,.7)],.05 if 0 else .012,'cfold',.002,lambda x,y,o:hood(x,y,o),.8)
# ================= arms, hands, legs, boots
def limb(name,path,mat,wf,normal,d=()):
    f=tube_fn(path,normal); V,F,UV=tube_geo(f,48,24); skin(fix(mesh(name,V,F,M[mat],col,UV)),wf)
    for i,(p,w,mt) in enumerate(d): V,F,UV=stroke(p,w,lambda x,y,o:f(x,y*12,o),.003,taper=.7); skin(mesh(f'{name}_d{i}',V,F,M[mt],col,UV),wf,False)
def cl(a,b,r): a,b=Vector(a),Vector(b); return [(*a,r*.6),(*a,r*.88),(*a.lerp(b,.12),r),(*a.lerp(b,.5),r*1.02),(*a.lerp(b,.88),r),(*b,r*.88),(*b,r*.6)]
for s,S in((1,'L'),(-1,'R')):
    P=[(s*(SH-.055),0,AZ-.01,.02),(s*(SH-.035),0,AZ-.01,.052),(s*SH,0,AZ-.005,.066),(s*.28,0,AZ,.068),(s*EL,0,AZ,.064),(s*.50,0,AZ,.064),(s*.575,0,AZ,.066),(s*.590,0,AZ,.060)]
    def wa(i,co): f=smoothstep(EL-.065,EL+.065,abs(co.x)); return {'upperarm.'+S:1-f,'forearm.'+S:f}
    limb('Milo_sleeve.'+S,P,'sleeve',wa,(0,0,1),[([(.50,.02),(.54,.05),(.57,.08),(.58,.12)],.006,'cfold'),([(.60,-.02),(.62,-.06),(.64,-.10),(.63,-.14)],.006,'cfold'),([(.30,.10),(.34,.105),(.38,.105),(.42,.10)],.008,'cshine'),([(.74,-.02),(.75,.03),(.76,.07),(.75,.11)],.005,'cfold')])
    fs=tube_fn(P,(0,0,1))
    for i,(t0,w,mt,o) in enumerate(((.495,.022,'ink',.002),(.495,.0135,'cord',.0035))):
        V=[];F=[];UV=[]
        for a in range(33):
            for k in(-1,0,1): V.append(fs(t0+w*k,2*pi*a/32,o)); UV.append((.25,0))
            if a: b=3*a; F+=[(b-3,b-2,b+1,b),(b-2,b-1,b+2,b+1)]
        skin(mesh(f'Milo_stripe{i}.'+S,V,F,M[mt],col,UV),wa,False)
    V,F,UV=tube_geo(tube_fn(cl((s*.562,0,AZ),(s*.622,0,AZ),.073),(0,0,1)),16,24); skin(fix(mesh('Milo_cuff.'+S,V,F,M['hood'],col,UV)),'forearm.'+S)
    h='hand.'+S
    V,F,UV=tube_geo(tube_fn(capsule_path((s*.60,0,AZ),(s*(WR+.02),0,AZ),.034,.034),(0,0,1)),20,20); skin(fix(mesh('Milo_wrist.'+S,V,F,M['skin'],col,UV)),h)
    for i,(fy,fx) in enumerate(FING):
        x0=WR+.095+fx; sp=fy*.35; xm=x0+.042; V,F,UV=tube_geo(tube_fn(capsule_path((s*(x0-.03),fy*.9,AZ),(s*(x0+.088),fy+sp,AZ),.0235,.022),(0,0,1)),30,18)
        def wf(j,co,xm=xm,i=i): f=smoothstep(xm-.018,xm+.018,abs(co.x)); return {f'f{i}a.{S}':1-f,f'f{i}b.{S}':f}
        skin(fix(mesh(f'Milo_finger{i}.'+S,V,F,M['skin'],col,UV)),wf)
    V,F,UV=tube_geo(tube_fn(capsule_path((s*(WR+.035),-.022,AZ),(s*(WR+.096),-.110,AZ),.025,.024),(0,0,1)),30,18)
    def wt(j,co): f=smoothstep(.060,.092,-co.y); return {'tha.'+S:1-f,'thb.'+S:f}
    skin(fix(mesh('Milo_thumb.'+S,V,F,M['skin'],col,UV)),wt); skin(fix(mesh('Milo_palm.'+S,*ell((s*(WR+.065),0,AZ),(.062,.062,.034)),M['skin'],col)),h)
    P=[(s*.095,0,.56,.03),(s*.095,0,.545,.080),(s*.100,0,.50,.088),(s*.106,-.002,.40,.082),(s*.112,-.004,.30,.076),(s*.115,-.002,.20,.076),(s*.115,0,.115,.080),(s*.115,0,.100,.070)]
    def wl(i,co): f=1-smoothstep(.245,.355,co.z); return {'thigh.'+S:1-f,'shin.'+S:f}
    limb('Milo_leg.'+S,P,'pants',wl,(0,-1,0),[([(.55,-.02),(.57,.02),(.59,.05),(.58,.09)],.006,'pfold'),([(.80,.05),(.82,.0),(.83,-.05),(.81,-.09)],.006,'pfold'),([(.45,.07),(.52,.072),(.60,.072),(.68,.07)],.007,'pshine')])
    fx=s*.122; rz=Matrix.Rotation(s*.10,3,'Z'); ft='foot.'+S
    V,F,UV=tube_geo(tube_fn(capsule_path((s*.115,0,.13),(s*.115,0,.055),.054,.056),(0,-1,0)),16,20); skin(fix(mesh('Milo_shaft.'+S,V,F,M['boot'],col,UV)),ft)
    V,F=ell((fx,-.050,.018),(.073,.140,.020),rz,zmin=.002); skin(fix(mesh('Milo_sole.'+S,V,F,M['sole'],col)),ft)
    V,F=ell((fx,-.055,.046),(.066,.125,.056),rz,zmin=.024); skin(fix(mesh('Milo_boot.'+S,V,F,M['boot'],col)),ft)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE,'milo.blend'),compress=True); print('MILO OK',len(col.objects))
