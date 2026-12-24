# Render: python templo.py DATOS tiempos.json SALIDA cuadros(a,b,paso) [escala] [muestras]
import sys,os,json,math,random;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy,numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True)
from sanson import *
D,TJ,OUT,FR=sys.argv[1:5];ESC=float(sys.argv[5]) if len(sys.argv)>5 else 1;SPP=int(sys.argv[6]) if len(sys.argv)>6 else 16
T=json.load(open(TJ));CORTES=T['cortes'];TOT=T['total'];FPS=24
sc=bpy.context.scene;R=random.Random(7)
cl=lambda x,a=0,b=1:min(b,max(a,x));mix=lambda a,b,p:a+(b-a)*p
def ss(a,b,t):
    p=cl((t-a)/(b-a));return p*p*(3-2*p)
def lerp(a,b,p):return V(a).lerp(V(b),p)
# ---------- piezas
def caja(p,s,m,bev=.02,g=.008,name='caja'):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.name=name;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=2
    if g:linea(o,g)
    return o
def torno(perf,m,n=40,g=.008,name='torno'):   # [(r,z)]
    v=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for r,z in perf for i in range(n)];k=len(perf)
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(k-1) for i in range(n)]+[tuple(range(n))[::-1],tuple(range((k-1)*n,k*n))]
    o=malla(name,v,f,m);
    e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=math.radians(50)
    if g:linea(o,g)
    return o
piedra=mat('piedra',(.22,.17,.17),(.36,.28,.26),3,.9);rojo=mat('rojo',(.16,.018,.012),(.28,.04,.022),2.5,.6);oro=mat('oro2',(.5,.27,.06),(.7,.42,.12),8,.45,.4);madera=mat('madera',(.05,.024,.016),(.11,.05,.03),5,.85);bronce=mat('bronce',(.16,.09,.035),(.32,.19,.08),5,.5,.35)
pared=mat('pared',(.38,.16,.07),(.60,.28,.12),1.3,.95)
# grietas en las columnas
CR=[]
def grietas(m):
    nt=m.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');src=b.inputs['Base Color'].links[0].from_socket
    tc=nt.nodes.new('ShaderNodeTexCoord');no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.2;ad=nt.nodes.new('ShaderNodeVectorMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=(.5,.5,.5)
    vo=nt.nodes.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=2.6
    nt.links.new(tc.outputs['Object'],no.inputs['Vector']);nt.links.new(no.outputs['Color'],ad.inputs[0]);nt.links.new(tc.outputs['Object'],ad.inputs[2]);nt.links.new(ad.outputs[0],vo.inputs['Vector'])
    c=nt.nodes.new('ShaderNodeMath');c.operation='LESS_THAN';c.inputs[1].default_value=0;nt.links.new(vo.outputs['Distance'],c.inputs[0])
    mx=nt.nodes.new('ShaderNodeMixRGB');mx.inputs[2].default_value=(.008,.003,.003,1);nt.links.new(c.outputs[0],mx.inputs[0]);nt.links.new(src,mx.inputs[1]);nt.links.new(mx.outputs[0],b.inputs['Base Color']);CR.append(c.inputs[1])
grietas(rojo)
# ---------- suelo
ms=mat('suelo',(.16,.07,.05),(.27,.13,.09),2,.55);nt=ms.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');src=b.inputs['Base Color'].links[0].from_socket
br=nt.nodes.new('ShaderNodeTexBrick');br.inputs['Scale'].default_value=1;br.inputs['Mortar Size'].default_value=.018;br.inputs['Brick Width'].default_value=1.5;br.inputs['Row Height'].default_value=1.1;br.inputs['Mortar'].default_value=(.02,.008,.008,1);br.inputs['Color1'].default_value=(.75,.75,.75,1);br.inputs['Color2'].default_value=(1.1,1.05,1,1)
tc=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(tc.outputs['Object'],br.inputs['Vector']);mu=nt.nodes.new('ShaderNodeMixRGB');mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;nt.links.new(src,mu.inputs[1]);nt.links.new(br.outputs['Color'],mu.inputs[2]);nt.links.new(mu.outputs[0],b.inputs['Base Color'])
malla('suelo',[(-12,-14,0),(12,-14,0),(12,12,0),(-12,12,0)],[(0,1,2,3)],ms)
# ---------- paredes y friso
YW=8.5;H=5.4
malla('fondo',[(-7,YW,0),(7,YW,0),(7,YW,H+.6),(-7,YW,H+.6)],[(0,1,2,3)],pared)
for x in(-7,7):malla('lado',[(x,-14,0),(x,YW,0),(x,YW,H+.6),(x,-14,H+.6)],[(0,1,2,3)],pared)
def friso():
    h,w=64,128;a=np.zeros((h,w,4),'f4');a[...,:]=(.80,.58,.33,1);yy,xx=np.mgrid[0:h,0:w];d=(.30,.045,.03,1)
    for q in((slice(0,7)),(slice(57,64))):a[q,:]=d
    for y0,y1,x0,x1 in((12,18,8,120),(12,52,8,14),(46,52,8,100),(24,52,94,100),(24,30,34,100),(24,42,34,40),(36,42,34,80),(12,18,0,128)):a[y0:y1,x0:x1]=d
    im=bpy.data.images.new('friso',w,h);im.colorspace_settings.name='Non-Color';im.pixels.foreach_set(a.ravel());im.pack();return im
fm=mat('friso',(1,1,1),rough=.9);nt=fm.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');ti=nt.nodes.new('ShaderNodeTexImage');ti.image=friso();nt.links.new(ti.outputs[0],b.inputs['Base Color'])
def banda(p0,p1,z,h):
    p0,p1=V(p0),V(p1);o=malla('friso',[p0+V((0,0,z)),p1+V((0,0,z)),p1+V((0,0,z+h)),p0+V((0,0,z+h))],[(0,1,2,3)],fm);u=o.data.uv_layers.new();n=(p1-p0).length/h/2
    for i,c in enumerate(((0,0),(n,0),(n,1),(0,1))):u.data[i].uv=c
for z,h in((3.7,.55),(1.0,.28)):
    banda((-7,YW-.02,0),(7,YW-.02,0),z,h)
    for x in(-6.98,6.98):banda((x,-14,0),(x,YW,0),z,h)
# ---------- columnas principales (por tambores)
CX=1.10;CRd=.33;COL=[]
def columna(x,y,r,h,n=5,main=False):
    base=torno([(r*1.55,0),(r*1.65,.10),(r*1.62,.20),(r*1.3,.30),(r*1.18,.34)],piedra,name='base');base.location=(x,y,0)
    root=bpy.data.objects.new('col',None);sc.collection.objects.link(root);root.location=(x,y,.34);pz=[];hh=(h-.34)/n
    for i in range(n):
        o=torno([(r*1.0,0),(r*1.0,hh)],rojo,name='tambor');o.parent=root;o.location=(0,0,i*hh);pz.append(o)
        if i in(0,2,4):
            q=torno([(r*1.02,0),(r*1.1,.03),(r*1.1,.13),(r*1.02,.16)],oro,name='aro');q.parent=o;q.location=(0,0,.05 if i!=2 else hh*.62)
    cap=torno([(r*1.05,-.0),(r*1.55,.16),(r*1.6,.30)],oro,name='capitel');cap.parent=pz[-1];cap.location=(0,0,hh-.30)
    if main:COL.append((x,root,pz))
for s in(-1,1):columna(s*CX,.02,CRd,H,main=True)
for s in(-1,1):
    for y in(3.6,6.8):columna(s*3.5,y,.2,H)
    columna(s*3.9,-1.6,.24,H)
# balcones
for s in(-1,1):
    caja((s*5.4,3.5,2.45),(2.6,9,.18),madera);caja((s*4.12,3.5,3.15),(.09,9,.09),madera)
    for i in range(22):caja((s*4.12,-.8+i*.42,2.83),(.05,.05,.6),rojo,0,0)
# ---------- ídolo en su trono
def idolo(y):
    caja((0,y,.18),(3.4,2,.36),piedra);caja((0,y+.1,.5),(2.5,1.4,.32),piedra);caja((0,y+.55,2.0),(1.5,.28,2.9),madera);caja((0,y+.1,1.05),(1.35,.9,.8),madera)
    L=[]
    def el(p,s):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=p);o=bpy.context.object;o.scale=s;o.data.materials.append(bronce);bpy.ops.object.shade_smooth();linea(o,.01)
    el((0,y+.2,2.0),(.42,.3,.62));el((0,y+.1,2.86),(.21,.23,.27));el((0,y-.02,2.66),(.15,.16,.2))
    for s in(-1,1):el((s*.5,y+.12,2.05),(.14,.16,.42));el((s*.45,y-.25,1.68),(.12,.4,.12));el((s*.26,y-.25,1.45),(.2,.55,.19));el((s*.26,y-.72,1.0),(.15,.16,.52));el((s*.26,y-.85,.7),(.16,.28,.1))
    o=torno([(.25,0),(.21,.32),(.2,.33)],mat('gorro',(.35,.03,.02)),name='gorro');o.location=(0,y+.12,3.0)
idolo(7.0)
# ---------- público
GE=[]
tl=[mat(f'gente{i}',c,rough=.95) for i,c in enumerate(((.10,.03,.06),(.05,.05,.12),(.12,.06,.03),(.03,.08,.08)))];pg=mat('pielg',(.16,.07,.04))
def gente(p,k):
    o=torno([(.27,0),(.22,.6),(.2,1.0),(.23,1.25),(.09,1.42)],tl[k%4],14,.008,'gente');o.location=p;o.rotation_euler=(0,0,R.random()*6)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.13,location=(0,0,1.56));h=bpy.context.object;h.data.materials.append(pg);h.parent=o
    if k%2==0:
        for s in(-1,1):a=malla('brazo',*tubo([(s*.2,0,1.25),(s*.36,0,1.5),(s*.32,0,1.85)],.045,6),pg);a.parent=o
    GE.append((o,V(p),R.random()*6))
k=0
for s in(-1,1):
    for i in range(9):gente((s*(1.9+i*.55+R.random()*.2),7.4-R.random()*1.4 if i>1 else 7.8,0),k);k+=1
    for i in range(11):gente((s*(4.6+R.random()*.5),-.4+i*.78,2.54),k);k+=1
# ---------- fuego
mf=bpy.data.materials.new('fuego');mf.use_nodes=True;nt=mf.node_tree;nt.nodes.clear();ou=nt.nodes.new('ShaderNodeOutputMaterial');em=nt.nodes.new('ShaderNodeEmission');rp=nt.nodes.new('ShaderNodeValToRGB');tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ')
rp.color_ramp.elements[0].color=(1,.62,.22,1);rp.color_ramp.elements[1].color=(1,.09,.01,1);rp.color_ramp.elements[1].position=.75;em.inputs[1].default_value=7
nt.links.new(tc.outputs['Object'],sx.inputs[0]);nt.links.new(sx.outputs[2],rp.inputs[0]);nt.links.new(rp.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],ou.inputs[0])
FU=[]
def luz(p,e,c,tipo='POINT',s=.3,a=(0,0,1)):
    l=bpy.data.lights.new('l',tipo);l.energy=e;l.color=c
    if tipo=='AREA':l.size=s
    else:l.shadow_soft_size=s
    if tipo=='SPOT':l.spot_size=math.radians(26);l.spot_blend=.9
    o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(V(a)-V(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o);return o
def brasero(x,y,h=1.15,e=120):
    b=torno([(.24,0),(.2,.05),(.05,.1),(.04,h-.3),(.07,h-.24),(.3,h-.06),(.34,h),(.28,h)],bronce,20,name='brasero');b.location=(x,y,0)
    o=bpy.data.objects.new('llama',bpy.data.meshes.new('ll'));sc.collection.objects.link(o);o.location=(x,y,h-.03);o.data.materials.append(mf);FU.append((o,luz((x,y,h+.6),e,(1,.42,.13),s=.25),e,R.random()*50))
for s in(-1,1):brasero(s*2.15,1.7);brasero(s*2.5,4.4);brasero(s*1.45,6.0,1.3)
def fuego(t):
    for o,l,e,q in FU:
        LL=[]
        for i in range(7):
            a=i*2.4;r=.15*math.sqrt(i/7);hh=(.62-.3*i/7)*(.8+.35*noise.noise(V((q+i,t*3.4,0))));pts=[(r*math.cos(a)*(1-.6*z)+.10*z*noise.noise(V((q+i*3,t*2.6-z*2.2,5))),r*math.sin(a)*(1-.6*z)+.10*z*noise.noise(V((q+i*3,t*2.6-z*2.2,9))),hh*z) for z in np.linspace(0,1,8)]
            LL.append(tubo(pts,lambda z:.085*math.sin(math.pi*min(1,.22+.78*z))**.8*(1-z*.55)+.002,8))
        v,f=junta(LL);me=o.data;me.clear_geometry();me.from_pydata([tuple(x) for x in v],[],f);me.polygons.foreach_set('use_smooth',[True]*len(f));me.update();l.data.energy=e*(1+.28*noise.noise(V((q,t*5,3))))
# ---------- techo que se cae
TE=[]
for i in range(9):
    y=-3+i*1.25;o=caja((0,y,H+.12),(9,.26,.24),madera,.02);TE.append((o,V(o.location),'viga'))
for i in range(8):
    for j in range(8):
        x=-4.4+i*1.26;y=-2.6+j*1.45;o=caja((x,y,H+.36),(1.22,1.4,.14),madera,.02,.006);TE.append((o,V(o.location),'losa'))
RO=[];roca=mat('roca',(.13,.075,.055),(.24,.14,.10),6,.95)
for i in range(64):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=R.uniform(.07,.30));o=bpy.context.object
    for v in o.data.vertices:v.co*=R.uniform(.7,1.2)
    o.data.materials.append(roca if i%3 else rojo);linea(o,.008);RO.append((o,R.uniform(-3.4,3.4),R.uniform(-2.8,4.5),R.uniform(0,1.6),R.uniform(-4,4),R.uniform(-4,4)))
def cae(t,t0,z0,suelo,g=8.5):
    d=max(0,t-t0);z=z0-.5*g*d*d
    if z>suelo:return z,d
    ti=math.sqrt(2*(z0-suelo)/g);b=d-ti;return suelo+max(0,.9*b-3.6*b*b),ti+min(b,.25)
# ---------- polvo
def nube():
    n=192;rs=np.random.RandomState(3);a=np.zeros((n,n))
    for o,k in((6,1),(12,.55),(24,.3),(48,.15)):
        g=rs.rand(o+1,o+1);x=np.linspace(0,o,n,endpoint=False);i=x.astype(int);f=x-i;f=f*f*(3-2*f);X0=g[i][:,i]*(1-f)+g[i][:,i+1]*f;X1=g[i+1][:,i]*(1-f)+g[i+1][:,i+1]*f;a+=k*(X0*(1-f[:,None])+X1*f[:,None])
    a=(a-a.min())/(a.max()-a.min());yy,xx=np.mgrid[-1:1:n*1j,-1:1:n*1j];r=np.hypot(xx,yy);a=np.clip((1-r)*1.7,0,1)**1.3*np.clip(a*1.7-.25,0,1);im=bpy.data.images.new('nube',n,n,alpha=True);p=np.ones((n,n,4),'f4');p[...,:3]=a[...,None];im.colorspace_settings.name='Non-Color';im.pixels.foreach_set(p.ravel());im.pack();return im
mp=bpy.data.materials.new('polvo');mp.use_nodes=True;nt=mp.node_tree;nt.nodes.clear();ou=nt.nodes.new('ShaderNodeOutputMaterial');mx=nt.nodes.new('ShaderNodeMixShader');tr_=nt.nodes.new('ShaderNodeBsdfTransparent');em=nt.nodes.new('ShaderNodeEmission');oi=nt.nodes.new('ShaderNodeObjectInfo');ti=nt.nodes.new('ShaderNodeTexImage');ti.image=nube();mu=nt.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY'
nt.links.new(ti.outputs[0],mu.inputs[0]);nt.links.new(oi.outputs['Alpha'],mu.inputs[1]);nt.links.new(mu.outputs[0],mx.inputs[0]);nt.links.new(tr_.outputs[0],mx.inputs[1]);nt.links.new(oi.outputs['Color'],em.inputs[0]);nt.links.new(em.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],ou.inputs[0])
PO=[]
for i in range(46):
    o=malla('polvo',[(-.5,-.5,0),(.5,-.5,0),(.5,.5,0),(-.5,.5,0)],[(0,1,2,3)],mp);u=o.data.uv_layers.new()
    for j,q in enumerate(((0,0),(1,0),(1,1),(0,1))):u.data[j].uv=q
    o.visible_shadow=False;o.visible_diffuse=False;o.visible_glossy=False;PO.append((o,R.random(),R.random(),R.random(),R.random()*6.28))
# ---------- Sansón y poses
rig,TR=sansón(D+'/mh');HB=rig.pose.bones['head'];HR=HB.matrix.copy();TR=[(o,HR.inverted()@V(p)) for o,p in TR]
def pose(fn):
    limpia(rig);fn();bpy.context.view_layer.update();z=min(rig.pose.bones['toe2-1.'+s].head.z for s in'LR');return {b.name:b.rotation_quaternion.copy() for b in rig.pose.bones},z
Z0=min(rig.data.bones['toe2-1.'+s].head_local.z for s in'LR')
def brazo(s,u,l,w=None):
    x=1 if s=='L' else -1;f=lambda d:(d[0]*x,d[1],d[2])
    apunta(rig,'upperarm01.'+s,f(u));apunta(rig,'upperarm02.'+s,f(u));apunta(rig,'lowerarm01.'+s,f(l));apunta(rig,'lowerarm02.'+s,f(l));apunta(rig,'wrist.'+s,f(w or l))
def pierna(s,u,l,ft=None):
    x=1 if s=='L' else -1;f=lambda d:(d[0]*x,d[1],d[2])
    apunta(rig,'upperleg01.'+s,f(u));apunta(rig,'upperleg02.'+s,f(u));apunta(rig,'lowerleg01.'+s,f(l));apunta(rig,'lowerleg02.'+s,f(l))
    if ft:apunta(rig,'foot.'+s,f(ft))
def torso_(inc,cab,yaw=0):
    for b in('spine04','spine03','spine02'):gira(rig,b,(1,0,0),inc/3)
    for b in('neck01','neck02','head'):gira(rig,b,(1,0,0),cab/3);gira(rig,b,(0,0,1),yaw/3)
PIE=(.18,-.95,-.32)
def dedos(a):
    for s,x in(('L',1),('R',-1)):
        for i in range(2,6):
            for j in(1,2,3):
                b=rig.pose.bones[f'finger{i}-{j}.{s}'];d=(b.matrix.to_3x3()@V((0,1,0)));n=V((0,-1,0));gira(rig,b.name,n,a*x)
def abatido():
    torso_(.16,.42);[brazo(s,(.30,-.16,-1),(-.12,-.62,-1),(-.15,-.6,-1)) for s in'LR'];[pierna(s,(.10,-.03,-1),(.05,.03,-1),PIE) for s in'LR'];dedos(.45)
def ora():
    torso_(-.10,-.40);[brazo(s,(.42,-.22,-1),(.10,-.85,-.25),(.05,-1,.1)) for s in'LR'];[pierna(s,(.12,-.03,-1),(.06,.03,-1),PIE) for s in'LR'];dedos(.25)
def bajo():
    torso_(.05,.12);[brazo(s,(.38,-.05,-1),(.30,-.2,-1)) for s in'LR'];[pierna(s,(.16,-.03,-1),(.08,.03,-1),PIE) for s in'LR'];dedos(.3)
def toca():
    torso_(.0,.05);[brazo(s,(1,-.12,-.06),(1,-.10,.06),(.16,-.12,1)) for s in'LR'];[pierna(s,(.22,-.06,-1),(.12,.03,-1),PIE) for s in'LR']
def empuja():
    gira(rig,'jaw',(1,0,0),.10)
    torso_(.22,.30,.06);[brazo(s,(1,-.04,-.0),(1,-.10,.03),(.12,-.10,1)) for s in'LR'];pierna('L',(.34,-.42,-1),(.16,.22,-1),PIE);pierna('R',(.36,.22,-1),(.20,.42,-1),(.2,-.95,-.35))
def grita():
    gira(rig,'jaw',(1,0,0),.20)
    torso_(-.10,-.40);[brazo(s,(1,-.02,.05),(1,-.05,.05),(.12,-.1,1)) for s in'LR'];pierna('L',(.34,-.36,-1),(.16,.16,-1),PIE);pierna('R',(.36,.22,-1),(.20,.40,-1),(.2,-.95,-.35))
PS={k:pose(f) for k,f in dict(abatido=abatido,ora=ora,bajo=bajo,toca=toca,empuja=empuja,grita=grita).items()}
def pon(a,b,p,t,tem=0):
    A,za=PS[a];B,zb=PS[b]
    for q in rig.pose.bones:q.rotation_quaternion=A[q.name].slerp(B[q.name],p)
    re=.018*math.sin(t*2.6)
    rig.pose.bones['spine02'].rotation_quaternion=rig.pose.bones['spine02'].rotation_quaternion@Quaternion((1,0,0),re+tem*.012*math.sin(t*47));rig.pose.bones['head'].rotation_quaternion=rig.pose.bones['head'].rotation_quaternion@Quaternion((0,0,1),tem*.02*math.sin(t*53))
    rig.location=(tem*.004*math.sin(t*61),0,Z0-mix(za,zb,p));bpy.context.view_layer.update()
def trenzas(t,vaiven=.05,emp=0):
    M=rig.matrix_world@HB.matrix
    for i,(o,p) in enumerate(TR):o.location=M@p;o.rotation_euler=(vaiven*math.sin(t*3.1+i*.9)+(-emp if i<4 else emp*.2),vaiven*.8*math.sin(t*2.7+i*1.3),0)
# ---------- cadena
hie=mat('hierroC',(.06,.06,.075),(.13,.13,.15),20,.4,.7,rim=(1,.5,.25,.25));ES=[]
for i in range(26):
    bpy.ops.mesh.primitive_torus_add(major_radius=.030,minor_radius=.0085,major_segments=16,minor_segments=6);o=bpy.context.object;o.scale=(1.45,.9,1);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(hie);bpy.ops.object.shade_smooth();linea(o,.0025);ES.append(o)
def eslabones(L,pts):
    P_=[V(p) for p in pts];ac=[0]
    for a,b in zip(P_,P_[1:]):ac.append(ac[-1]+(b-a).length)
    for i,o in enumerate(L):
        d=(i+.5)*.058
        if d>ac[-1]:o.location=(0,0,-9);continue
        j=max(k for k in range(len(ac)-1) if ac[k]<=d);dr=(P_[j+1]-P_[j]).normalized();o.location=P_[j]+dr*(d-ac[j]);q=dr.to_track_quat('X','Z');o.rotation_euler=(q@Quaternion((1,0,0),math.pi/2*(i%2)+.25)).to_euler()
def cadena(t,rota):
    bpy.context.view_layer.update();w=[rig.matrix_world@(rig.pose.bones['lowerarm02.'+s].tail) for s in'LR']
    if not rota:
        a,b=w;L=1.38;c=max(.02,math.sqrt(max(0,(L/2)**2-((a-b).length/2)**2))*.82);eslabones(ES,[a.lerp(b,u)+V((.01*math.sin(t*3+u*5),.012*math.sin(t*2.3),-c*4*u*(1-u))) for u in np.linspace(0,1,40)])
    else:
        for n,p in enumerate(w):
            sw=.18*math.sin(t*4.2+n);eslabones(ES[n*7:n*7+7],[p+V((sw*u*.35,-.03,-.03-u*.40)) for u in np.linspace(0,1,14)])
        for o in ES[14:]:o.location=(0,0,-9)
# ---------- luces fijas, cámara, mundo
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.035,.035,.10,1);bg.inputs[1].default_value=1
KEY=luz((-1.7,-3.2,2.1),80,(1,.52,.26),'AREA',1.6);RIM=luz((1.6,2.4,3.6),170,(1,.45,.18),'AREA',.8,(0,0,1.4));RI2=luz((-1.8,1.9,3.0),150,(1,.42,.16),'AREA',.6,(0,0,1.4));FRI=luz((2.8,-3.0,3.4),20,(.42,.5,1),'AREA',2);FON=luz((0,4.6,4.9),42,(1,.45,.17),'AREA',3,(0,8.5,2.4));RAY=luz((.5,-1.2,5.2),0,(.72,.80,1),'SPOT',.15,(0,0,1.5));RAY.data.spot_size=math.radians(30)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.dof.use_dof=True;cam.sensor_fit='HORIZONTAL';cam.sensor_width=20.25
def mira(p,a,l,f=2.8,rol=0,sh=0,t=0,foco=None):
    j=V((noise.noise(V((t*9,1,0))),noise.noise(V((t*9,5,0))),noise.noise(V((t*9,9,0)))))*sh;d=V((noise.noise(V((t*.5,2,0))),0,noise.noise(V((t*.5,7,0)))))*.02
    p=V(p)+d+j;a=V(a)+j*.6;co.location=p;q=(a-p).to_track_quat('-Z','Y');co.rotation_euler=(q@Quaternion((0,0,1),rol+j.x*.25)).to_euler();cam.lens=l;cam.dof.aperture_fstop=f;cam.dof.focus_distance=(V(foco or a)-p).length
def polvo(t,modo,k=0):
    for i,(o,a,b,c,h) in enumerate(PO):
        op=0;p=V((0,0,-9));s=1;col=(.20,.085,.04)
        if modo=='aire' and i<12:p=V(((a-.5)*4.4+.12*t,-.4+b*3.4,.15+c*.8));s=1.5+b;op=.13
        if modo=='cae' and i<30:
            v=(t*.55+a)%1;x=(1 if i%2 else -1)*(CX+(b-.5)*.9);p=V((x,-.35+c*.9,H*.9-4.4*v));s=.35+.9*v;op=k*.42*math.sin(math.pi*v)
            if i>=22:p=V(((a-.5)*3,-.5+c,.15+.1*b));s=1.4;op=k*.3
        if modo=='fin':
            u=cl((t-k-a*.9)/1.0);x=(b-.5)*7;dd=max(0,t-k-a*.9);p=V((x*(1+.25*u),4.2-c*8.2-dd*1.4,.25+.9*b*u+1.5*u*c));s=(1+4.2*u);op=.85*u*(.55+.45*c);col=(.24,.115,.06)
            if i%4==0:col=(.13,.06,.045)
        o.color=(*col,cl(op));o.location=p;o.scale=(s,s,s)
        if op>.003:
            q=(co.location-p).to_track_quat('Z','Y');o.rotation_euler=(q@Quaternion((0,0,1),h+t*.15*(1 if i%2 else -1))).to_euler()
        o.hide_render=op<=.003
def columnas(inc,cae_=0):
    for x,root,pz in COL:
        s=1 if x>0 else -1;root.rotation_euler=(cae_*.25,s*(inc+cae_),0)
        for i,o in enumerate(pz):o.rotation_euler=(0,s*cae_*.10*i,.0);hh=pz[1].location.z if i==1 else 0;o.location.x=s*cae_*.12*i
def escena(t):
    n=max(i for i,c in enumerate(CORTES) if t>=c-1e-6);t0=CORTES[n];t1=(CORTES+[TOT])[n+1];u=(t-t0)/(t1-t0);e=t-t0
    fuego(t);KEY.data.energy=125;RIM.data.energy=170;RAY.data.energy=0;bg.inputs[1].default_value=1
    for o,p,q in GE:o.location=p+V((0,0,.07*abs(math.sin(t*5+q))))
    for c in CR:c.default_value=0
    for o,p,k in TE:o.location=p;o.rotation_euler=(0,0,0)
    for r in RO:r[0].hide_render=n<5
    inc=0;cc=0
    if n==0:      # cadenas -> cara
        KEY.data.energy=170
        pon('abatido','abatido',0,t);trenzas(t,.03);cadena(t,False);p=ss(.05,.8,u);mira(lerp((.30,-1.25,.86),(.13,-1.02,1.50),p),lerp((0,-.18,.80),(0,-.10,1.535),p),mix(30,36,p),1.6,t=t,foco=lerp((0,-.3,.85),(0,-.12,1.6),p));polvo(t,'aire')
    elif n==1:    # reza
        pon('abatido','ora',ss(0,.55,u),t);trenzas(t,.03,.10*ss(0,.5,u));cadena(t,False);RAY.data.energy=900*ss(.1,.6,u);KEY.data.energy=85;mira(lerp((-.75,-1.50,1.36),(-.50,-1.28,1.42),u),lerp((0,-.05,1.38),(0,-.08,1.53),u),29,2.4,.05*(1-u),t=t);polvo(t,'aire')
    elif n==2:    # el templo desde atrás de la escena
        pon('ora','bajo',ss(.2,1,u),t);trenzas(t,.03);cadena(t,False);RAY.data.energy=700*(1-.5*u);p=u;mira(lerp((.0,-4.9,.75),(0,-4.1,.95),p),(0,0,1.75),21,5,t=t);polvo(t,'aire')
    elif n==3:    # manos a las columnas
        p=ss(t0+.15,T['toca'],t);pon('bajo','toca',p,t);trenzas(t,.03);cadena(t,True);mira(lerp((0,-3.0,1.05),(0,-2.55,1.0),u),lerp((0,0,1.22),(0,0,1.28),u),24,4,t=t,sh=.10*max(0,1-abs(t-T['toca'])*7));polvo(t,'aire')
    elif n==4:    # empuja, de cerca
        g=ss(0,.45,u);pon('toca','empuja',g,t,1);trenzas(t,.06);cadena(t,True);inc=.03*u;KEY.data.energy=105
        for c in CR:c.default_value=.005+.028*u
        mira(lerp((-.36,-1.35,1.34),(-.22,-1.05,1.38),u),lerp((-.04,-.12,1.52),(0,-.20,1.52),g),30,2.6,.07-.10*u,sh=.07,t=t);polvo(t,'cae',.35+.65*g)
    else:         # todo cae
        g=e;pon('empuja','grita',ss(0,.35,g),t,1.3);trenzas(t,.07,.1);cadena(t,True);cc=.5*max(0,g-.35)**2.2*1.1;inc=.035+.05*ss(0,.5,g);cc=min(cc,1.25)
        for c in CR:c.default_value=.022+.02*ss(0,.6,g)
        mira(lerp((0,-3.3,.72),(0,-6.0,1.25),ss(0,1,u)**.8),lerp((0,0,1.5),(0,0,1.95),u),21,6,sh=.16*(1-.5*u),t=t);bg.inputs[1].default_value=1+2.5*ss(.3,1.4,g)
        rr=random.Random(5)
        for o,p,kk in TE:
            d=.25+rr.random()*1.1+(abs(p.y)*.05);z,dt=cae(t,t0+d,p.z,.15+rr.random()*.3);a,b,c_=rr.uniform(-1.3,1.3),rr.uniform(-1,1),rr.uniform(-.5,.5);m=.35 if kk=='viga' else 1;o.location=(p.x,p.y,z);o.rotation_euler=(a*dt*m,b*dt*m,c_*dt*m)
            if kk=='viga' and abs(p.y)<.9:o.location.y+=.0+1.2*dt     # no tapa a Sansón
            if kk=='losa' and abs(p.x)<.8 and p.y<1.2:o.location.x+=(1.0 if p.x>=0 else -1.0)*dt*1.4
        for o,x,y,d,a,b in RO:
            if abs(x)<.6 and y<.8:x=1.2 if x>0 else -1.2
            z,dt=cae(t,t0+d,H+.3,.12);o.location=(x,y,z);o.rotation_euler=(a*dt,b*dt,0)
        polvo(t,'fin',t0+.45)
    columnas(inc,cc)
sc.render.engine='CYCLES';cy=sc.cycles;cy.samples=SPP;cy.use_denoising=True;cy.max_bounces=3;cy.diffuse_bounces=2;cy.glossy_bounces=1;cy.transparent_max_bounces=24;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.sample_clamp_indirect=3;cy.caustics_reflective=False;cy.caustics_refractive=False
sc.render.use_persistent_data=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.34;sc.render.resolution_x=int(720*ESC);sc.render.resolution_y=int(1280*ESC);sc.render.image_settings.file_format='PNG'
fr=[int(x) for x in FR.split(':')[1].split(',')] if FR[0]=='=' else range(*map(int,FR.split(',')))
import time;os.makedirs(OUT,exist_ok=True)
for f in fr:
    fn=f'{OUT}/{f:04}.png'
    if os.path.exists(fn):continue
    t=time.time();escena(f/FPS);sc.render.filepath=fn;bpy.ops.render.render(write_still=True);print('CUADRO',f,round(time.time()-t,1),flush=True)
