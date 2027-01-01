"""Our own places: kitchen, garden, house, brick wall.  Everything is plain objects, so any of it can fall, roll or fly."""
import os,random,bpy,math
from mathutils import Vector,Matrix,Euler
from core import *
pi=math.pi; HERE=os.path.dirname(os.path.abspath(__file__))
_s=open(os.path.join(HERE,'build_otto.py')).read(); _n={}; exec("from core import *\npi=math.pi;sin=math.sin;cos=math.cos\n"+'def toon'+_s.split('def toon',1)[1].split('reset(); col')[0].replace("'otto_","'ink_").replace('smooth(d,.13,.16)','smooth(d,.00,.03)'),_n); toon=_n['toon']
_c={}
def mt(k,*a,**kw):
    if k not in _c: _c[k]=paint(k,*a,**kw)
    return _c[k]
def ink(o,w=.008):
    """give a hero object the same drawn outline as the characters"""
    if '_L' not in _c: _c['_L']=_n['line_mat']()
    o.data.materials.append(_c['_L']); s=o.modifiers.new('line','SOLIDIFY'); s.thickness=w; s.offset=1; s.use_flip_normals=True; s.use_rim=False; s.material_offset=len(o.data.materials)-1; return o
def toonm(k,c,**kw):
    if 't'+k not in _c: _c['t'+k]=toon(k,c,**kw)
    return _c['t'+k]
def raw(name,V,F,m,col,smooth=False): return mesh(name,V,F,m,col,None,smooth)
def sky(top='#4fa6ee',low='#cfeaf7',strength=1.0):
    s=bpy.context.scene; w=bpy.data.worlds.new('sky'); s.world=w; w.use_nodes=True; nt=w.node_tree; n=nt.nodes; n.clear(); l=nt.links
    tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=0; e[0].color=lin(low); e[1].position=.42; e[1].color=lin(top)
    b=n.new('ShaderNodeBackground'); b.inputs[1].default_value=strength; o=n.new('ShaderNodeOutputWorld'); l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[2],r.inputs[0]); l.new(r.outputs[0],b.inputs[0]); l.new(b.outputs[0],o.inputs[0])
def sun(d,power=3.5,c='#ffe3b0',size=.03):
    L=bpy.data.lights.new('sun','SUN'); L.energy=power; L.color=lin(c)[:3]; L.angle=size; o=bpy.data.objects.new('sun',L); bpy.context.scene.collection.objects.link(o); o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler(); return o
def area(loc,tgt,size,power,c='#fff0d8'):
    L=bpy.data.lights.new('area','AREA'); L.size=size; L.energy=power; L.color=lin(c)[:3]; o=bpy.data.objects.new('area',L); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def clouds(col,places):
    m=paint('cloud','#ffffff',.9,emit=.35,var=0)
    for x,y,z,s in places:
        for dx,dz,r in((-1.1,0,.6),(-.45,.3,.85),(.4,.35,.95),(1.1,.05,.65),(0,-.1,.8)): ball('cloud',r*s,(x+dx*s,y,z+dz*s),m,col,(1.1,.5,.75))
def foliage(name,blobs,c,col,seed=1,leaf=.10,dens=130):
    R=random.Random(seed); V=[];F=[];m=paint(name,c,.6,var=.28,scale=5)
    dark=mt(name+'d',c,.8,var=.1,scale=2)
    for x,y,z,r in blobs:
        ball(name+'_in',r*.94,(x,y,z),dark,col)
        for _ in range(int(dens*(r/.5)**2*(.1/leaf)**1.2)):
            d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized(); p=Vector((x,y,z))+d*r*R.uniform(.93,1.06)
            t=d.orthogonal().normalized(); t=Matrix.Rotation(R.uniform(0,6.28),3,d)@t; b=d.cross(t); t=(t+d*.5).normalized(); s=leaf*R.uniform(.7,1.3); i=len(V)
            V+=[p-t*s*.6,p+b*s*.38,p+t*s*.8,p-b*s*.38]; F.append((i,i+1,i+2,i+3))
    return raw(name,V,F,m,col)
def tree(x,y,s,c,col,seed=1,z=0):
    lathe('trunk',[(.22*s,0),(.15*s,.3*s),(.13*s,1.3*s),(.10*s,2*s)],(x,y,z),mt('bark','#8a5a3c',.8,var=.2),col)
    foliage(f'tree{seed}',[(x,y,z+2.5*s,.85*s),(x-.65*s,y+.05,z+2.05*s,.62*s),(x+.68*s,y,z+2.1*s,.66*s),(x+.25*s,y-.25*s,z+3.1*s,.58*s),(x-.35*s,y-.2*s,z+2.95*s,.5*s)],c,col,seed,.105*s,420)
def grass(col,x0,x1,y0,y1,n,h=.10,c='#6fb743',seed=2,skip=None):
    R=random.Random(seed); V=[];F=[]
    for _ in range(n):
        x,y=R.uniform(x0,x1),y0+(y1-y0)*R.random()**1.6
        if skip and skip(x,y): continue
        a=R.uniform(0,6.28); w=.009*R.uniform(.7,1.4)*(h/.1); k=h*R.uniform(.5,1.25); lx,ly=R.gauss(0,.35)*k,R.gauss(0,.35)*k; i=len(V); dx,dy=w*math.cos(a),w*math.sin(a)
        V+=[(x-dx,y-dy,0),(x+dx,y+dy,0),(x+lx*.4+dx*.7,y+ly*.4+dy*.7,k*.6),(x+lx*.4-dx*.7,y+ly*.4-dy*.7,k*.6),(x+lx,y+ly,k)]; F+=[(i,i+1,i+2,i+3),(i+3,i+2,i+4)]
    return raw('grass',V,F,paint('grass',c,.7,var=.25,scale=2),col)
def flowers(col,pts,cols,s=.05,h=.16,seed=3):
    R=random.Random(seed); G=[[[],[]] for _ in cols]; C=[[],[]]; S=[[],[]]
    for x,y in pts:
        k=R.randrange(len(cols)); z=h*R.uniform(.7,1.3); q=s*R.uniform(.8,1.3); V,F=G[k]; n=Vector((R.gauss(0,.2),-.75,.8)).normalized(); t=n.orthogonal().normalized(); b=n.cross(t); c=Vector((x,y,z))
        for i in range(6):
            d=t*math.cos(i*pi/3)+b*math.sin(i*pi/3); e=n.cross(d); j=len(V); V+=[c,c+d*q*.55+e*q*.32,c+d*q+n*q*.12,c+d*q*.55-e*q*.32]; F.append((j,j+1,j+2,j+3))
        V,F=C; j=len(V); V+=[c+n*.012*q/.05+(t*math.cos(i*pi/4)+b*math.sin(i*pi/4))*q*.28 for i in range(8)]; F.append(tuple(range(j,j+8)))
        V,F=S; j=len(V); V+=[(x-.004,y,0),(x+.004,y,0),(x+.004,y+.01,z),(x-.004,y+.01,z)]; F.append((j,j+1,j+2,j+3))
    for (V,F),c in zip(G,cols): 
        if V: raw('petals',V,F,mt('pet'+c,c,.6,var=.05,emit=.08),col)
    raw('centres',*C,mt('fc','#ffc93c',.6,var=0),col); raw('stems',*S,mt('fst','#4f9636',.7),col)
def bricks(col,w,h,hole=None,c=('#d98f62','#cf7f55','#e3a474','#c97650'),bw=.30,bh=.13,y=0,t=.16,seed=5):
    """wall of separate bricks on plane y, from x=-w..w, z=0..h; hole(x,z)->True leaves a gap"""
    R=random.Random(seed); ms=[mt('brick%d'%i,k,.75,var=.14,scale=9) for i,k in enumerate(c)]; raw('mortar',*_plate(-w,w,h,y+t*.25,hole),mt('mortar','#cdbba0',.9),col)
    for r in range(int(h/bh)+1):
        for k in range(int(-w/bw)-1,int(w/bw)+2):
            x=k*bw+(bw/2 if r%2 else 0); z=r*bh+bh/2
            if hole and any(hole(x+a*bw,z) for a in(-.35,0,.35)): continue
            box('brick',(x,y-R.uniform(0,.012),z),(bw-.016,t,bh-.014),R.choice(ms),col,.012)
def _plate(x0,x1,h,y,hole,n=.010):
    V=[];F=[]; X=int((x1-x0)/n); Z=int(h/n)
    for i in range(X):
        for j in range(Z):
            x,z=x0+(i+.5)*n,(j+.5)*n
            if hole and hole(x,z): continue
            a=len(V); V+=[(x-n/2,y,z-n/2),(x+n/2,y,z-n/2),(x+n/2,y,z+n/2),(x-n/2,y,z+n/2)]; F.append((a,a+1,a+2,a+3))
    return V,F
def window(col,x,y,z,w,h,shut=None,lit=None):
    W=mt('wwhite','#fbf4e6',.5); box('pane',(x,y-.01,z),(w,.04,h),mt('pane','#bfe3f3',.1,emit=.25,var=0) if not lit else mt('paneL',lit,.3,emit=.9,var=0),col,0)
    for dx,dz,a,b in((-w/2,0,.07,h+.1),(w/2,0,.07,h+.1),(0,h/2,w+.05,.06),(0,-h/2,w+.2,.09),(0,0,.045,h),(0,.05*h,w,.045)): box('frame',(x+dx,y-.05,z+dz),(a,.09-.01*(a>b),b),W,col,.012)
    if shut:
        for s in(-1,1):
            box('shutter',(x+s*(w/2+.20),y-.04,z),(.30,.05,h+.06),mt('shut'+shut,shut,.6),col,.012)
            for k in range(5): box('slat',(x+s*(w/2+.20),y-.072,z-h/2+h*(k+.5)/5),(.22,.02,h/5-.05),mt('shut'+shut,shut,.6),col,.008)
def house(name,wall='#f4dfb6',roof=('#d9633f','#c95535','#e2764e'),shut='#3f8f8a',seed=1):
    """returns an empty; move / turn / scale it and the whole house follows"""
    col=collection(name); R=random.Random(seed); wl=mt('wall'+wall,wall,.85,var=.10,scale=1.5); W,D,H,G=4.2,3.4,2.5,1.35
    V=[(-W/2,-D/2,0),(W/2,-D/2,0),(W/2,D/2,0),(-W/2,D/2,0),(-W/2,-D/2,H),(W/2,-D/2,H),(W/2,D/2,H),(-W/2,D/2,H),(0,-D/2,H+G),(0,D/2,H+G)]
    raw('walls',V,[(0,1,5,8,4),(2,3,7,9,6),(1,2,6,5),(3,0,4,7),(3,2,1,0)],wl,col)
    sl=math.atan2(G,W/2); L=math.hypot(G,W/2)+.35
    rm=[mt('roof%d'%i,c,.7,var=.12,scale=6) for i,c in enumerate(roof)]
    for s in(-1,1):
        base=Vector((0,0,H+G+.06)); d=Vector((s*math.cos(sl),0,-math.sin(sl))); n=Vector((s*math.sin(sl),0,math.cos(sl)))
        box('roofslab',base+d*L/2-n*.03,(L,D+.5,.07),rm[1],col,.01,(0,s*sl,0))
        for r in range(9):
            for k in range(15):
                o=box('tile',base+d*(L*(r+.5)/9)+n*.045+Vector((0,-(D+.5)/2+(D+.5)*(k+.5)/15,0)),(L/9+.05,(D+.5)/15-.012,.055),R.choice(rm),col,.022,(0,s*(sl+.05),0))
    for k in range(10): box('ridge',(0,-(D+.5)/2+(D+.5)*(k+.5)/10,H+G+.12),(.24,(D+.5)/10-.01,.12),rm[k%3],col,.045)
    box('chimney',(1.05,.5,H+G*.55+.45),(.42,.42,1.1),mt('chim','#c98562',.8),col,.02); box('chimtop',(1.05,.5,H+G*.55+1.02),(.54,.54,.1),mt('wwhite','#fbf4e6',.5),col,.02)
    window(col,-1.25,-D/2,1.35,.75,.95,shut); window(col,1.25,-D/2,1.35,.75,.95,shut); window(col,0,-D/2,H+.35,.55,.6,None)
    box('door',(0,-D/2-.03,.92),(.86,.08,1.84),mt('door','#b5402f',.5),col,.02); box('dframe',(0,-D/2-.01,.95),(1.04,.06,1.98),mt('wwhite','#fbf4e6',.5),col,.015); ball('knob',.045,(.30,-D/2-.11,.92),mt('gold','#ffc545',.3,metal=.6),col)
    for a,b in((-1.25,.0),(1.25,.0)):
        box('fbox',(a,-D/2-.14,.80),(.95,.20,.16),mt('bark2','#9b6240',.7),col,.02)
        foliage(f'fl{a}{name}',[(a-.28,-D/2-.14,.92,.13),(a,-D/2-.14,.95,.14),(a+.28,-D/2-.14,.92,.13)],'#5fa83f',col,7,.05,60)
        for i in range(7): ball('petal',.04,(a-.36+.12*i,-D/2-.26,.98+.05*(i%2)),mt('pf%d'%(i%2),('#ff7f8f','#fff3f0')[i%2],.6),col)
    e=bpy.data.objects.new(name+'_move',None); bpy.context.scene.collection.objects.link(e)
    for o in col.objects: o.parent=e
    return e
def town(col,y=16):
    """soft hills and little houses far away"""
    for x,yy,r,z,c in((-14,30,13,-9.2,'#8fc46a'),(4,34,15,-11,'#7ab45c'),(20,30,12,-8.4,'#9ccc74')): ball('hill',r,(x,yy,z),mt('hill'+c,c,.9,var=.12,scale=.3),col)
    R=random.Random(8)
    for i,(x,yy,s) in enumerate(((-10,y,1.5),(-5.6,y+3,1.3),(8.5,y+1,1.5),(13,y+2,1.6),(4.6,y+5,1.2))):
        c=('#f2e0c0','#f7ead2','#eccfa6','#f5dcc0')[i%4]; box('far',(x,yy,1.2*s),(2.6*s,2,2.4*s),mt('wall'+c,c,.85),col,.03)
        V=[(x-1.5*s,yy-1.2,2.4*s),(x+1.5*s,yy-1.2,2.4*s),(x+1.5*s,yy+1.2,2.4*s),(x-1.5*s,yy+1.2,2.4*s),(x-1.5*s,yy,3.4*s),(x+1.5*s,yy,3.4*s)]; raw('froof',V,[(0,1,5,4),(3,4,5,2),(0,4,3),(1,2,5)],mt('roof%d'%(i%3),('#d9633f','#c95535','#e2764e')[i%3],.7),col)
        for a in(-.6,.6): box('fw',(x+a*s,yy-1.02,1.35*s),(.5*s,.05,.7*s),mt('fwin','#7fb3c9',.3),col,.01)
# ------------------------------------------------------------ kitchen
def food(col,k,loc,s=1,rot=(0,0,0)):
    P=_food(col,k,loc,s,rot)
    for o in P[1:]: o.parent=P[0]; o.matrix_parent_inverse=P[0].matrix_basis.inverted()
    return P
def _food(col,k,loc,s,rot):
    x,y,z=loc
    if k=='milk': return [lathe('milk',[(0,0),(.045*s,0),(.048*s,.01),(.048*s,.15*s),(.022*s,.20*s),(.022*s,.235*s),(0,.235*s)],loc,mt('milk','#fdfaf2',.3,.3),col,rot=rot),lathe('cap',[(0,0),(.026*s,0),(.026*s,.03*s),(0,.03*s)],Vector(loc)+Euler(rot).to_matrix()@Vector((0,0,.235*s)),mt('capb','#3f7fd0',.4),col,rot=rot)]
    if k=='tomato': return [ball('tomato',.045*s,loc,mt('tomato','#e5392c',.25,.5),col,(1,1,.85),rot)]
    if k=='apple': return [ball('apple',.045*s,loc,mt('apple','#8fc93a',.25,.5),col,(1,1,.92),rot)]
    if k=='orange': return [ball('orange',.045*s,loc,mt('orange','#ff9a1c',.4,.2),col,(1,1,1),rot)]
    if k=='egg': return [ball('egg',.030*s,loc,mt('egg','#fbe6cf',.4),col,(.85,.85,1.12),rot)]
    if k=='cheese':
        o=raw('cheese',[(0,0,0),(.16*s,-.05*s,0),(.16*s,.05*s,0),(0,0,.08*s),(.16*s,-.05*s,.08*s),(.16*s,.05*s,.08*s)],[(0,2,1),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],mt('cheese','#ffd34d',.5),col); o.location=loc; o.rotation_euler=rot; return [o]
    if k=='jar': return [lathe('jar',[(0,0),(.05*s,0),(.055*s,.01),(.055*s,.10*s),(.04*s,.12*s),(0,.12*s)],loc,mt('jam','#c43a5b',.2,.5),col,rot=rot),lathe('lid',[(0,0),(.046*s,0),(.046*s,.025*s),(0,.025*s)],Vector(loc)+Euler(rot).to_matrix()@Vector((0,0,.12*s)),mt('lidw','#fff1d0',.4),col,rot=rot)]
    if k=='mug': return [lathe('mug',[(0,0),(.042*s,0),(.046*s,.006),(.047*s,.10*s),(.042*s,.10*s),(.040*s,.02*s),(0,.012*s)],loc,mt('mug','#3aa6a0',.25,.5),col,rot=rot),torus('mugh',.028*s,.008*s,Vector(loc)+Euler(rot).to_matrix()@Vector((.052*s,0,.052*s)),mt('mug','#3aa6a0',.25,.5),col,(pi/2+rot[0],rot[1],rot[2]))]
    if k=='toast':
        return [box('toast',loc,(.11*s,.022*s,.115*s),mt('toast','#d99a55',.8,var=.2,scale=20),col,.010,rot)]
def kitchen(fridge_open=False,back_hole=None):
    col=collection('Kitchen'); wall=mt('kwall','#f6ddae',.85,var=.07,scale=1.2); cab=mt('cab','#7fb0aa',.5); cabd=mt('cabd','#6fa19b',.5); W=mt('wwhite','#fbf4e6',.5); top=wood('ktop','#e3b57c','#c98f55'); by=2.3
    fl=grid('kfloor','#f3e3c4','#d98e62','#b9a488',.42,(0,0,.0),.35,True); raw('floor',[(-4,-5,0),(4,-5,0),(4,by+.1,0),(-4,by+.1,0)],[(0,1,2,3)],fl,col)
    til=grid('ktile','#fff6e3','#f3e6cc','#d8c6a6',.155,(pi/2,0,0),.25); wx0,wx1,wz0,wz1=-.95,.35,1.18,2.1
    for a,b,c,d in((-3.2,wx0,0,2.9),(wx1,3.2,0,2.9),(wx0,wx1,0,wz0),(wx0,wx1,wz1,2.9)): box('bwall',((a+b)/2,by+.06,(c+d)/2),(b-a,.12,d-c),wall,col,0)
    for a,b in((-3.2,wx0),(wx1,1.05)): box('splash',((a+b)/2,by-.008,1.16),(b-a,.02,.5),til,col,0)
    box('splash',((wx0+wx1)/2,by-.008,1.04),(wx1-wx0,.02,.27),til,col,0)
    box('lwall',(-3.2,-1,1.45),(.1,7,2.9),wall,col,0); box('rwall',(3.0,-1,1.45),(.1,7,2.9),wall,col,0)
    box('skirt',(0,by-.01,.06),(6.2,.03,.12),W,col,.01)
    cx=(wx0+wx1)/2; 
    for x in(wx0,cx,wx1): box('wfr',(x,by-.02,(wz0+wz1)/2),(.06,.1,wz1-wz0+.06),W,col,.012)
    for z in(wz0,(wz0+wz1)/2+.08,wz1): box('wfr',(cx,by-.02,z),(wx1-wx0+.05,.088,.05),W,col,.012)
    box('sill',(cx,by-.09,wz0-.02),(wx1-wx0+.24,.22,.045),W,col,.012)
    g=mt('hillk','#86c061',.9,emit=.5); ball('hk1',4,(-3.2,9,-1.6),g,col); ball('hk2',4,(2.3,10,-1.9),mt('hillk2','#6fae52',.9,emit=.45),col)
    cu=mt('curtain','#f2a65a',.8)
    for a,b in((wx0-.16,wx0+.20),(wx1-.20,wx1+.16)):
        V=[];F=[]
        for i in range(41):
            for k in range(11): u=i/40; V.append((a+(b-a)*u,by-.12+.022*math.sin(u*pi*9),wz0+.06+(wz1-wz0+.06)*k/10))
        for i in range(40):
            for k in range(10): q=i*11+k; F.append((q,q+11,q+12,q+1))
        raw('curtain',V,F,cu,col,True)
    pipe('rod',[(wx0-.25,by-.12,wz1+.13),(cx,by-.12,wz1+.13),(wx1+.25,by-.12,wz1+.13)],.014,mt('bark2','#9b6240',.7),col)
    for i in range(6):        # base units, worktop
        x=-2.85+.62*i; box('unit',(x,by-.31,.47),(.61,.58,.78),cabd,col,.006); box('udoor',(x,by-.62,.40),(.56,.035,.56),cab,col,.012); box('upan',(x,by-.64,.40),(.40,.02,.40),cabd,col,.012); box('drawer',(x,by-.62,.77),(.56,.035,.13),cab,col,.012); ball('kn',.018,(x,by-.655,.77),mt('gold','#ffc545',.3,metal=.6),col); ball('kn',.018,(x+.2,by-.655,.55),mt('gold','#ffc545',.3,metal=.6),col)
    box('ktop',(-1.28,by-.33,.885),(3.78,.68,.05),top,col,.014)
    sh=wood('shelf','#c98a52','#a8693a')
    for z in(1.62,2.02): box('shelf',(-2.2,by-.14,z),(1.7,.26,.035),sh,col,.008)
    R=random.Random(4); cs=('#e8603c','#f2b63c','#4f9e9a','#fff1d0','#7a9ed0','#d9578a')
    for z in(1.64,2.04):
        for i in range(8):
            x=-2.93+.205*i; h=R.uniform(.09,.19); c=cs[(i*3+int(z*10))%6]; r=R.uniform(.045,.065)
            lathe('tin',[(0,0),(r,0),(r,h),(r*.9,h+.012),(0,h+.012)],(x,by-.14,z),mt('tin'+c,c,.35,.3),col); lathe('tinl',[(0,0),(r*.95,0),(r*.95,.025),(0,.03)],(x,by-.14,z+h+.008),mt('lidw','#fff1d0',.4),col)
    x=-1.95;y=by-.33;z=.91     # toaster, kettle, plant, jars, board
    box('toaster',(x,y,z+.11),(.32,.19,.20),mt('toaster','#ef6f4b',.25,.5),col,.05); food(col,'toast',(x-.03,y-.03,z+.24)); food(col,'toast',(x+.03,y+.035,z+.25))
    lathe('kettle',[(0,0),(.11,0),(.118,.02),(.10,.10),(.055,.155),(0,.165)],(-1.45,y,z),mt('kettle','#4f9e9a',.2,.6),col); torus('keth',.075,.010,(-1.45,y,z+.15),mt('bark2','#9b6240',.7),col,(pi/2,0,0))
    lathe('pot',[(0,0),(.06,0),(.08,.11),(.088,.11),(.088,.14),(0,.13)],(-.72,by-.12,wz0),mt('potc','#d9764e',.7),col); foliage('kplant',[(-.72,by-.12,wz0+.24,.11),(-.80,by-.12,wz0+.2,.07),(-.65,by-.12,wz0+.19,.08)],'#5fae45',col,3,.05,160)
    food(col,'jar',(.05,y,z),1.2); food(col,'jar',(.20,y+.05,z),1); food(col,'mug',(-.35,y-.05,z),1.1); food(col,'milk',(-1.12,y+.05,z),1.1)
    for i in range(3): food(col,'orange',(-.72+.095*i,y-.02+.05*(i%2),z+.045))
    fx=1.55; fr=mt('fridge','#f4ead2',.3,.5); fy=by-.38; FH=1.78; FW=.80   # fridge at the right
    for d in(((0,.33,FH/2),(FW,.06,FH)),((-FW/2+.03,0,FH/2),(.06,.68,FH)),((FW/2-.03,0,FH/2),(.06,.68,FH)),((0,.002,.06),(FW-.008,.67,.116)),((0,.002,FH-.03),(FW-.008,.67,.052))): box('fr',Vector((fx,fy,0))+Vector(d[0]),d[1],fr,col,.02)
    if fridge_open:
        box('frin',(fx,fy+.29,FH/2),(FW-.12,.02,FH-.2),mt('frin','#eafaff',.4,emit=.55,var=0),col,0)
        for i,z in enumerate((.42,.78,1.14,1.44)):
            box('frs',(fx,fy-.01,z),(FW-.12,.58,.018),mt('frsh','#bfe6ee',.2,emit=.15,var=0),col,.004)
            for k,nm in enumerate((('milk','milk','jar','cheese'),('tomato','tomato','apple','jar'),('egg','egg','egg','milk'),('jar','orange','orange','cheese'))[i]): food(col,nm,(fx-.25+.16*k,fy-.12,z+(.05 if nm in('tomato','apple','orange','egg') else .012)),1.15)
        for z in(.35,1.5): box('hinge',(fx+FW/2-.03,fy-.36,z),(.05,.05,.09),mt('steel','#aab0b8',.3,metal=.8),col,.008,(.3,.2,.5))
    else: fridge_door(col,(fx,fy-.37,FH/2+.03))
    sky('#7cc4f5','#fff0cf',.9); sun((.62,.55,-.72) if 0 else (.75,.62,-.62),2.5,'#ffd9a0',.02); area((-1.2,-2.6,2.6),(0,1,.9),2.2,62,'#ffe9c8'); area((2.4,-1.6,2.5),(.4,2,1),1.5,26,'#ffe2c0')
    return col
def fridge_door(col,c,rot=(0,0,0),outline=0):
    e=bpy.data.objects.new('fridge_door',None); bpy.context.scene.collection.objects.link(e); fr=mt('fridge','#f4ead2',.3,.5)
    P=[box('fdoor',(0,0,0),(.80,.07,1.70),fr,col,.035),box('handle',(-.30,-.065,.15),(.035,.05,.42),mt('steel','#aab0b8',.3,metal=.8),col,.015),box('note',(.12,-.040,.42),(.16,.008,.18),mt('note','#fff27a',.8),col,.002,(0,.08,0)),box('note2',(-.05,-.040,-.05),(.14,.008,.11),mt('note2','#9fdcf0',.8),col,.002,(0,-.1,0)),ball('mag',.022,(.12,-.05,.49),mt('tomato','#e5392c',.25,.5),col)]
    if outline: ink(P[0],outline)
    for o in P: o.parent=e
    e.location=c; e.rotation_euler=rot; return e
