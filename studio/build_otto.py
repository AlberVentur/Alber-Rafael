"""Builds Otto (model, rig, drawn face) -> otto.blend"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from core import *
pi=math.pi; sin=math.sin; cos=math.cos
EXP=['happy','surprised','scared','sleepy','blink','look_x','look_z']
C=dict(skin='#f6c7a0',skin2='#eda585',green='#3fa35b',green2='#2f8a4b',cream='#f8ecca',hair='#a8481c',hair2='#74290f',
       slip='#e2553a',sole='#6b3a2a',white='#fffaf0',iris='#3f7d4f',pupil='#1c0650',mouth='#6a1630',tongue='#ee7f7c',blush='#f0686a',drop='#9fdcf5')
R=.30; HC=Vector((0,-.01,1.43))

def toon(name,base,shade=(.74,.60,.80),stripe=None,nstripe=0,flat=False,alpha=None,chin=None,streak=.35):
    m=bpy.data.materials.new('otto_'+name); m.use_nodes=True; nt=m.node_tree; n=nt.nodes; l=nt.links; n.clear()
    def N(t,**k):
        x=n.new('ShaderNode'+t)
        for a,b in k.items(): setattr(x,a,b)
        return x
    def M(op,a,b=None,c=None):
        x=N('Math',operation=op)
        for i,v in enumerate((a,b,c)):
            if v is None: continue
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            else: l.new(v,x.inputs[i])
        return x.outputs[0]
    def smooth(v,a,b):
        x=N('MapRange',interpolation_type='SMOOTHSTEP'); l.new(v,x.inputs['Value']); x.inputs['From Min'].default_value=a; x.inputs['From Max'].default_value=b; return x.outputs[0]
    def mix(f,a,b,mode='MIX'):
        x=N('Mix',data_type='RGBA',blend_type=mode)
        A,B=[s for s in x.inputs if s.type=='RGBA']; F=x.inputs[0]
        for s,v in((F,f),(A,a),(B,b)):
            if isinstance(v,(int,float)): s.default_value=v
            elif isinstance(v,tuple): s.default_value=v if len(v)==4 else (*v,1)
            else: l.new(v,s)
        return [o for o in x.outputs if o.type=='RGBA'][0]
    out=N('OutputMaterial'); em=N('Emission'); col=lin(base)
    uv=N('UVMap',uv_map='uv'); sp=N('SeparateXYZ'); l.new(uv.outputs[0],sp.inputs[0])
    if stripe:
        fr=M('FRACT',M('MULTIPLY',sp.outputs[0],nstripe)); d=M('ABSOLUTE',M('SUBTRACT',fr,.5)); col=mix(smooth(d,.34,.36),lin(base),lin(stripe))
    if not flat:
        g=N('NewGeometry'); vt=N('VectorTransform',vector_type='NORMAL',convert_from='WORLD',convert_to='CAMERA'); l.new(g.outputs['Normal'],vt.inputs[0])
        L=N('CombineXYZ',name='LIGHT'); v=Vector((-.52,.42,-.74)).normalized()
        for i in range(3): L.inputs[i].default_value=v[i]
        dp=N('VectorMath',operation='DOT_PRODUCT'); l.new(vt.outputs[0],dp.inputs[0]); l.new(L.outputs[0],dp.inputs[1]); d=dp.outputs['Value']
        # soft roundness, then the hard drawn crescent
        col=mix(M('MULTIPLY',M('SUBTRACT',1,smooth(d,.0,.95)),.42),col,(*shade,1),'MULTIPLY')
        col=mix(M('MULTIPLY',M('SUBTRACT',1,smooth(d,.13,.16)),.62),col,(*shade,1),'MULTIPLY')
        # blue-violet filter hugging the edge all the way round
        rx=N('SeparateXYZ'); l.new(vt.outputs[0],rx.inputs[0]); rim=M('SUBTRACT',1,smooth(M('ABSOLUTE',rx.outputs[2]),.16,.40))
        col=mix(M('MULTIPLY',rim,.85),col,(.50,.40,.92,1),'MULTIPLY')
        # thin highlight just inside the lit edge
        if streak:
            sx=N('SeparateXYZ'); l.new(vt.outputs[0],sx.inputs[0]); f=M('ABSOLUTE',sx.outputs[2])
            band=M('MULTIPLY',M('SUBTRACT',1,smooth(f,.46,.49)),smooth(f,.34,.37)); lit=smooth(d,.55,.68)
            col=mix(M('MULTIPLY',M('MULTIPLY',band,lit),streak),col,lin('#fff6dc'))
    if chin: col=mix(M('MULTIPLY',smooth(sp.outputs[1],chin[0],chin[1]),.55),col,(*shade,1),'MULTIPLY')
    t=N('RGB',name='TINT'); t.outputs[0].default_value=(1,1,1,1)
    col=mix(1.0,col,t.outputs[0],'MULTIPLY')
    l.new(col,em.inputs[0]); surf=em.outputs[0]
    if alpha:
        tr=N('BsdfTransparent'); mx=N('MixShader'); a=M('MULTIPLY',M('SUBTRACT',1,smooth(sp.outputs[1],0,1)),alpha)
        l.new(a,mx.inputs[0]); l.new(tr.outputs[0],mx.inputs[1]); l.new(surf,mx.inputs[2]); surf=mx.outputs[0]
    l.new(surf,out.inputs[0]); return m
def line_mat():
    m=bpy.data.materials.new('otto_LINE'); m.use_nodes=True; nt=m.node_tree; n=nt.nodes; l=nt.links; n.clear()
    o=n.new('ShaderNodeOutputMaterial'); e=n.new('ShaderNodeEmission'); e.inputs[0].default_value=lin(LINE)
    t=n.new('ShaderNodeBsdfTransparent'); g=n.new('ShaderNodeNewGeometry'); x=n.new('ShaderNodeMixShader')
    p=n.new('ShaderNodeLightPath'); q=n.new('ShaderNodeMath'); q.operation='SUBTRACT'; q.inputs[0].default_value=1; l.new(p.outputs['Is Camera Ray'],q.inputs[1])
    k=n.new('ShaderNodeMath'); k.operation='MAXIMUM'; l.new(g.outputs['Backfacing'],k.inputs[0]); l.new(q.outputs[0],k.inputs[1])   # only the camera sees the outline
    l.new(k.outputs[0],x.inputs[0]); l.new(e.outputs[0],x.inputs[1]); l.new(t.outputs[0],x.inputs[2]); l.new(x.outputs[0],o.inputs[0]); return m

reset(); col=collection('Otto')
GS=(.60,.66,.86)
M=dict(skin=toon('skin',C['skin']),nose=toon('nose',C['skin2']),green=toon('green',C['green'],GS,C['green2'],14,chin=(.80,.97)),
 arm=toon('arm',C['green'],GS,C['green2'],6),leg=toon('leg',C['green'],GS,C['green2'],7,chin=(.72,1)),cream=toon('cream',C['cream']),hair=toon('hair',C['hair'],(.62,.5,.72)),
 slip=toon('slip',C['slip'],(.7,.5,.75)),sole=toon('sole',C['sole'],streak=0),LINE=line_mat())
for k,h in dict(ink=LINE,white=C['white'],iris=C['iris'],pupil=C['pupil'],mouth=C['mouth'],tongue=C['tongue'],hair2=C['hair2'],fold='#1f6b3b',shine='#a5dba6',hi='#ffffff',skinline='#cf8a72',drop=C['drop'],fcream='#f8ecca',hline='#e58a4c',earin='#dd8f74').items(): M[k]=toon('f_'+k,h,flat=True)
M['blush']=toon('blush',C['blush'],flat=True,alpha=.5)
M['lid']=toon('lid',C['skin'],streak=0)

# ------------------------------------------------ skeleton
ad=bpy.data.armatures.new('OttoRig'); rig=bpy.data.objects.new('OttoRig',ad); col.objects.link(rig)
bpy.context.view_layer.objects.active=rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n,h,t,p=None,z=(0,-1,0)):
    b=ad.edit_bones.new(n); b.head=h; b.tail=t; b.align_roll(Vector(z))
    if p: b.parent=ad.edit_bones[p]
    b.use_deform=True; return b
bone('root',(0,0,0),(0,0,.2)); bone('hips',(0,0,.5),(0,0,.62),'root'); bone('spine',(0,0,.62),(0,0,.85),'hips'); bone('chest',(0,0,.85),(0,0,1.1),'spine'); bone('head',(0,0,1.12),(0,0,1.72),'chest')
SH,EL,WR=.165,.40,.625; AZ=1.03
FING=[(-.040,.0),(0,.008),(.040,.0)]
for s,S in((1,'L'),(-1,'R')):
    up=(0,0,1)
    bone('upperarm.'+S,(s*SH,0,AZ),(s*EL,0,AZ),'chest',up); bone('forearm.'+S,(s*EL,0,AZ),(s*WR,0,AZ),'upperarm.'+S,up); bone('hand.'+S,(s*WR,0,AZ),(s*(WR+.1),0,AZ),'forearm.'+S,up)
    for i,(fy,fx) in enumerate(FING):
        x0=WR+.095+fx; sp=fy*.35
        bone(f'f{i}a.{S}',(s*x0,fy,AZ),(s*(x0+.042),fy+sp*.5,AZ),'hand.'+S,up); bone(f'f{i}b.{S}',(s*(x0+.042),fy+sp*.5,AZ),(s*(x0+.088),fy+sp,AZ),f'f{i}a.{S}',up)
    bone('tha.'+S,(s*(WR+.045),-.035,AZ),(s*(WR+.070),-.078,AZ),'hand.'+S,up); bone('thb.'+S,(s*(WR+.070),-.078,AZ),(s*(WR+.098),-.112,AZ),'tha.'+S,up)
    bone('thigh.'+S,(s*.105,0,.52),(s*.115,-.004,.30),'hips'); bone('shin.'+S,(s*.115,-.004,.30),(s*.115,0,.085),'thigh.'+S); bone('foot.'+S,(s*.115,0,.085),(s*.125,-.15,.03),'shin.'+S,up)
bpy.ops.object.mode_set(mode='OBJECT')
for e in EXP: rig[e]=0.0
rig['line']=.0095
def drive(idb,path,prop,scale=None):
    d=idb.driver_add(path).driver; d.type='SUM' if scale is None else 'SCRIPTED'
    v=d.variables.new(); v.name='v'; v.targets[0].id=rig; v.targets[0].data_path=f'["{prop}"]'
def skin(o,w,outline=True,sub=0,lw=1):
    """w: bone name or function(index, co)->{bone:weight}"""
    for v in o.data.vertices:
        ws={w:1} if isinstance(w,str) else w(v.index,v.co)
        for b,x in ws.items():
            if x>0: (o.vertex_groups.get(b) or o.vertex_groups.new(name=b)).add([v.index],x,'REPLACE')
    o.parent=rig; a=o.modifiers.new('rig','ARMATURE'); a.object=rig; a.use_deform_preserve_volume=True
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    if outline:
        o.data.materials.append(M['LINE']); s=o.modifiers.new('line','SOLIDIFY'); s.offset=1; s.use_flip_normals=True; s.use_rim=False; s.material_offset=len(o.data.materials)-1; s.use_even_offset=False
        drive(s,'thickness','line')
    o.visible_diffuse=False
    return o
def smoothstep(a,b,x): t=min(1,max(0,(x-a)/(b-a))); return t*t*(3-2*t)

# ------------------------------------------------ generic tube
def crom(P,t):
    n=len(P)-1; t=min(max(t,0),1)*n; i=min(int(t),n-1); f=t-i
    a,b,c,d=[P[min(max(j,0),n)] for j in(i-1,i,i+1,i+2)]
    return [.5*((2*q)+(-p+r)*f+(2*p-5*q+4*r-s)*f*f+(-p+3*q-3*r+s)*f**3) for p,q,r,s in zip(a,b,c,d)]
def tube_fn(path,normal,rn=1,rb=1):
    """path: list of (x,y,z,r); returns surface(t,ang,off)"""
    def at(t):
        p=crom(path,t); q=crom(path,min(1,t+.004)); o=crom(path,max(0,t-.004))
        T=(Vector(q[:3])-Vector(o[:3])).normalized(); P=Vector(p[:3]); N=normal(P) if callable(normal) else Vector(normal); N=(N-T*N.dot(T)).normalized(); return P,T,N,T.cross(N),max(p[3],.0008)
    def f(t,a,off=0):
        P,T,N,B,r=at(t); return P+N*((r*rn+off)*cos(a))+B*((r*rb+off)*sin(a))
    return f
def tube_geo(f,nt=40,na=24,cap=True):
    V=[];F=[];UV=[]
    for i in range(nt+1):
        for j in range(na): V.append(f(i/nt,2*pi*j/na)); UV.append((j/na,i/nt))
    for i in range(nt):
        for j in range(na): k=(j+1)%na; F.append((i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j))
    if cap:
        for i,rev in((0,1),(nt,0)):
            c=len(V); V.append(sum((V[i*na+j] for j in range(na)),Vector())/na); UV.append((.25,i/nt))
            for j in range(na): k=(j+1)%na; F.append((i*na+k,i*na+j,c) if rev else (i*na+j,i*na+k,c))
    return V,F,UV
def fix(o):   # outward normals
    import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free(); return o
def capsule_path(a,b,r0,r1):
    a,b=Vector(a),Vector(b); L=(b-a).length; d=(b-a)/L; P=[]
    for k in range(6): q=k/5*pi/2; P.append((*(a-d*r0*cos(q)),max(.0005,r0*sin(q))))
    for k in range(1,6): P.append((*a.lerp(b,k/6),r0+(r1-r0)*k/6))
    for k in range(6): q=k/5*pi/2; P.append((*(b+d*r1*sin(q)),max(.0005,r1*cos(q))))
    return P
def ell(c,r,rot=None,n=16,zmin=None):
    V=[];F=[];na=24
    for i in range(n+1):
        for j in range(na):
            e=-pi/2+pi*i/n; a=2*pi*j/na; p=Vector((r[0]*cos(e)*cos(a),r[1]*cos(e)*sin(a),r[2]*sin(e)))
            if rot: p=rot@p
            p+=Vector(c)
            if zmin is not None and p.z<zmin: p.z=zmin+(p.z-zmin)*.04
            V.append(p)
    for i in range(n):
        for j in range(na): k=(j+1)%na; F.append((i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j))
    return V,F
def join(parts):
    V=[];F=[]
    for v,f in parts: b=len(V); V+=v; F+=[tuple(i+b for i in q) for q in f]
    return V,F

# ------------------------------------------------ flat drawings laid on a surface
def patch(pts,surf,off,rings=6):
    n=len(pts); cx=sum(p[0] for p in pts)/n; cy=sum(p[1] for p in pts)/n
    V=[surf(cx,cy,off)];UV=[(0,0)]
    for k in range(1,rings+1):
        t=k/rings
        for x,y in pts: V.append(surf(cx+(x-cx)*t,cy+(y-cy)*t,off)); UV.append((.25,t))
    F=[(0,1+i,1+(i+1)%n) for i in range(n)]
    for k in range(1,rings):
        a=1+(k-1)*n;b=1+k*n
        for i in range(n): j=(i+1)%n; F.append((a+i,b+i,b+j,a+j))
    return V,F,UV
def stroke(pts,w,surf,off,n=30,taper=0):
    """round ended brush line; w = half width (same units as pts)"""
    P=[crom(pts,i/60) for i in range(61)]; L=[0]
    for a,b in zip(P,P[1:]): L.append(L[-1]+math.hypot(b[0]-a[0],b[1]-a[1]))
    tot=max(L[-1],1e-6)
    def at(s):
        for i in range(60):
            if L[i+1]>=s or i==59:
                f=(s-L[i])/max(L[i+1]-L[i],1e-9); return [P[i][k]+(P[i+1][k]-P[i][k])*f for k in(0,1)]
    V=[];F=[];UV=[]; ss=[-w*cos(k/6*pi/2) for k in range(6)]+[tot*k/(n-12) for k in range(n-11)]+[tot+w*sin(k/6*pi/2) for k in range(1,7)]
    for s in ss:
        c=min(max(s,0),tot); p=at(c); a=at(max(0,c-tot*.02)); b=at(min(tot,c+tot*.02)); tx,ty=b[0]-a[0],b[1]-a[1]; h=math.hypot(tx,ty) or 1; tx/=h;ty/=h
        d=s-c; ww=math.sqrt(max(0,w*w-d*d))*(1-taper*abs(2*c/tot-1)**2); x,y=p[0]+tx*d,p[1]+ty*d
        for k in(-1,-.5,0,.5,1): V.append(surf(x-ty*ww*k,y+tx*ww*k,off)); UV.append((.25,0))
    for i in range(len(ss)-1):
        for k in range(4): a=i*5+k; F.append((a,a+1,a+6,a+5))
    return V,F,UV
def keyed(name,geo,mat,w='head',outline=False):
    """geo(expression) -> V,F,UV ; builds one shape key per expression"""
    V,F,UV=geo('calm'); o=mesh(name,V,F,mat,col,UV); 
    if outline: fix(o)
    o.shape_key_add(name='calm')
    for e in EXP:
        v2=geo(e)[0]; k=o.shape_key_add(name=e); k.slider_min=-1
        for i,p in enumerate(v2): k.data[i].co=p
        drive(k,'value',e)
    return skin(o,w,outline)

# ================================================= HEAD
def head_pt(x,y,off=0):
    a=x/max(cos(y),.55) if abs(y)<1.2 else x; r=R+off
    return HC+Vector((1.05*r*sin(a)*cos(y),-r*cos(a)*cos(y),.97*r*sin(y)))
V=[];F=[];UV=[];na,ne=64,40
for i in range(ne+1):
    for j in range(na):
        e=-pi/2+pi*i/ne; a=2*pi*j/na; V.append(HC+Vector((1.05*R*sin(a)*cos(e),-R*cos(a)*cos(e),.97*R*sin(e)))); UV.append((j/na,i/ne))
for i in range(ne):
    for j in range(na): k=(j+1)%na; F.append((i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j))
skin(fix(mesh('Otto_head',V,F,M['skin'],col,UV)),'head')

# ---- expression numbers
EY=dict(calm=dict(rx=.165,ry=.225,lid=.24,bot=0,ps=.74,dy=0),happy=dict(rx=.17,ry=.23,lid=.04,bot=.30,ps=.82,dy=.05),surprised=dict(rx=.195,ry=.275,lid=0,bot=0,ps=.52,dy=0),
        scared=dict(rx=.19,ry=.27,lid=0,bot=0,ps=.33,dy=0),sleepy=dict(rx=.165,ry=.215,lid=.63,bot=.06,ps=.74,dy=-.16))
def eye(e):
    d=dict(EY.get(e,EY['calm'])); d['gx']=d['gz']=0
    if e=='blink': d['lid']=.97
    if e=='look_x': d['gx']=.25
    if e=='look_z': d['gz']=.25
    return d
CX,CY=.325,.215
for s,S in((1,'L'),(-1,'R')):
    def disc(e,grow=0): d=eye(e); return [(s*CX+(d['rx']+grow)*cos(2*pi*i/40),CY+(d['ry']+grow)*sin(2*pi*i/40)) for i in range(40)]
    keyed('face_eyeline.'+S,lambda e:patch(disc(e,.024),head_pt,.0015),M['ink'])
    keyed('face_eye.'+S,lambda e:patch(disc(e),head_pt,.0030),M['white'])
    def inner(e,k,ox=0,oy=0,asp=1.22):
        d=eye(e); r=d['rx']*d['ps']; cx=s*CX+(d['gx']*d['rx']-s*.10*d['rx'])+ox*r; cy=CY+(d['dy']+d['gz'])*d['ry']+oy*r; P=[]
        for i in range(40):
            x=cx+r*k*cos(2*pi*i/40); y=cy+r*k*asp*sin(2*pi*i/40)
            q=math.hypot((x-s*CX)/d['rx'],(y-CY)/d['ry'])
            if q>.97 and k>.3: x=s*CX+(x-s*CX)*.97/q; y=CY+(y-CY)*.97/q
            P.append((x,y))
        return P
    keyed('face_iris.'+S,lambda e:patch(inner(e,1),head_pt,.0045),M['iris'])
    keyed('face_pupil.'+S,lambda e:patch(inner(e,.80),head_pt,.0060),M['pupil'])
    keyed('face_glintA.'+S,lambda e:patch(inner(e,.27,-.34,.44,1.1),head_pt,.0085),M['hi'])
    keyed('face_glintB.'+S,lambda e:patch(inner(e,.13,.36,-.45,1.1),head_pt,.0085),M['hi'])
    def lidgeo(e,top,line):
        d=eye(e); rx,ry=d['rx']+.02,d['ry']+.02; lvl=1-2*d['lid'] if top else -1+2*d['bot']; n=24; edge=[];V=[]
        for i in range(n+1):
            x=-cos(pi*i/n); m=math.sqrt(max(0,1-x*x)); y=max(-m,min(m,lvl+(.14 if top else .16)*(1-2*abs(x)**2)*(min(1,d['lid']*3) if top else min(1,d['bot']*3)) )) ; edge.append((x,m if top else -m,y))
        if line:
            return stroke([(s*CX+rx*x,CY+ry*y) for x,m,y in edge],.021 if top else .010,head_pt,.0105,40)
        UV=[];F=[]
        for x,m,y in edge:
            for k in range(6): V.append(head_pt(s*CX+rx*x,CY+ry*(m+(y-m)*k/5),.0095)); UV.append((.25,0))
        for i in range(n):
            for k in range(5): a=i*6+k; F.append((a,a+1,a+7,a+6) if top else (a,a+6,a+7,a+1))
        return V,F,UV
    keyed('face_lid.'+S,lambda e:lidgeo(e,True,False),M['lid']); keyed('face_lidline.'+S,lambda e:lidgeo(e,True,True),M['ink'])
    keyed('face_low.'+S,lambda e:lidgeo(e,False,False),M['lid']); keyed('face_lowline.'+S,lambda e:lidgeo(e,False,True),M['ink'])
    BR=dict(calm=[(.15,.56),(.27,.615),(.41,.62),(.55,.55)],happy=[(.14,.62),(.26,.715),(.42,.72),(.57,.61)],surprised=[(.15,.74),(.26,.845),(.42,.85),(.57,.74)],
            scared=[(.12,.79),(.24,.77),(.40,.69),(.57,.57)],sleepy=[(.15,.55),(.28,.575),(.42,.55),(.56,.455)])
    b=lambda e:[(s*x,y) for x,y in BR.get(e,BR['calm'])]
    keyed('face_browline.'+S,lambda e:stroke(b(e),.062,head_pt,.011,taper=.3),M['ink'])
    keyed('face_brow.'+S,lambda e:stroke(b(e),.042,head_pt,.013,taper=.35),M['hair2'])
    skin(mesh('face_blush.'+S,*patch([(s*.66+.15*cos(2*pi*i/32),-.10+.10*sin(2*pi*i/32)) for i in range(32)],head_pt,.0012)[:2],M['blush'],col,patch([(0,0)]*32,lambda *a:Vector(),0)[2]),'head',False)
    # ears
    c=head_pt(s*pi/2*.99,0,.0); c=HC+Vector((s*(1.05*R+.012),.015,-.015))
    skin(fix(mesh('Otto_ear.'+S,*ell(c,(.036,.045,.062)),M['nose'],col)),'head')
    V,F=ell(c+Vector((s*.014,-.022,0)),(.022,.026,.036)); skin(mesh('Otto_earin.'+S,V,F,M['earin'],col),'head',False)
# ---- mouth (peeks out below the moustache)
MO=dict(calm=(.085,-.735,.010,.010,1,.05),happy=(.215,-.63,.03,.235,.8,.03),surprised=(.085,-.76,.10,.13,1,0),scared=(.20,-.745,.075,.085,.45,-.05),sleepy=(.06,-.75,.035,.05,1,0))
def mouth(e,g=0):
    w,cy,t,b,p,c=MO.get(e,MO['calm']); P=[]
    for i in range(48):
        a=2*pi*i/48; x=math.copysign(abs(cos(a))**p,cos(a)); y=math.copysign(abs(sin(a))**p,sin(a)); wob=.012*sin(x*9) if e=='scared' else 0
        P.append((x*(w+g),cy+(y*(t+g) if y>0 else y*(b+g))+c*x*x+wob))
    return P
keyed('face_mouthline',lambda e:patch(mouth(e,.018),head_pt,.0015),M['ink'])
keyed('face_mouth',lambda e:patch(mouth(e,-.004 if e in('calm','blink','look_x','look_z') else .0),head_pt,.003),M['mouth'])
def tong(e): 
    k={'happy':(.12,.085,-.79),'surprised':(.05,.05,-.85)}.get(e,(.0005,.0005,-.735)); return [(k[0]*cos(2*pi*i/30),k[2]+k[1]*sin(2*pi*i/30)) for i in range(30)]
keyed('face_tongue',lambda e:patch(tong(e),head_pt,.0045),M['tongue'])
keyed('face_teeth',lambda e:patch(mouth(e,-.012) if e=='scared' else [(0,-.735)]*48,head_pt,.005),M['white'])
keyed('face_teethmid',lambda e:stroke([(-.19,-.79),(-.07,-.755),(.07,-.755),(.19,-.79)] if e=='scared' else [(-.0002,-.735),(-.0001,-.735),(.0001,-.735),(.0002,-.735)],.007 if e=='scared' else .0001,head_pt,.0065),M['ink'])
for i,x in enumerate((-.11,-.037,.037,.11)):
    keyed(f'face_tooth{i}',lambda e,x=x:stroke([(x,-.685),(x,-.72),(x,-.77),(x,-.815)] if e=='scared' else [(0,-.7351),(0,-.735),(0,-.7349),(0,-.7348)],.006 if e=='scared' else .0001,head_pt,.0065),M['ink'])
def drop(c,r):
    return [(c[0]+r*sin(2*pi*i/28)*(.72 if cos(2*pi*i/28)<0 else .72*(1-cos(2*pi*i/28))**.8),c[1]+r*(cos(2*pi*i/28) if cos(2*pi*i/28)<0 else 1.7*cos(2*pi*i/28))) for i in range(28)]
for i,(c,r) in enumerate((((-.60,.50),.075),((.72,.36),.06),((.30,1.0),.05))):
    for nm,g,o,mt in(('l',.020,.0145,'ink'),('',0,.016,'drop')):
        keyed(f'face_sweat{i}{nm}',lambda e,c=c,r=r,g=g,o=o:patch(drop(c,r+g) if e=='scared' else [c]*28,head_pt,o if e=='scared' else -.03),M[mt])
# ---- nose
skin(fix(mesh('Otto_nose',*ell(HC+Vector((0,-R-.030,-.030)),(.066,.060,.056)),M['nose'],col)),'head')
V,F,UV=patch([( .010*cos(2*pi*i/20),.006*sin(2*pi*i/20)) for i in range(20)],lambda x,y,o:HC+Vector((x-.022,-R-.0905+abs(x)*.3,y-.006)),0,2); skin(mesh('Otto_noseshine',V,F,M['hi'],col,UV),'head',False)
# ---- the huge moustache
def must_path(s,e):
    up={'happy':.20,'surprised':.34,'scared':.10,'sleepy':-.42}.get(e,0); wob=.06 if e=='scared' else 0
    B=[(-.03,-.27,.020,.030),(.14,-.300,.036,.066),(.36,-.385,.042,.083),(.60,-.47,.044,.074),(.84,-.47,.050,.055),(1.06,-.35,.062,.038),(1.17,-.15,.078,.024),(1.10,.02,.086,.012),(.98,.03,.084,.003)]
    P=[]
    for i,(a,el,o,r) in enumerate(B):
        k=max(0,(i-2)/6); el2=el+up*k**1.4+wob*(1 if i%2 else -1)*(k>0); p=HC+Vector((1.05*(R+o)*sin(s*a)*cos(el2*.8),-(R+o)*cos(a)*cos(el2*.8),.97*(R+o)*sin(el2))); P.append((*p,r))
    return P
for s,S in((1,'L'),(-1,'R')):
    fn=lambda e:tube_fn(must_path(s,e),lambda p:(p-HC),.62,1.0)
    keyed('Otto_moustache.'+S,lambda e:tube_geo(fn(e),56,24),M['hair'],'head',True)
    for i,(a,t0,t1,mt,w) in enumerate(((.55,.14,.66,'hair2',.10),(-.25,.20,.78,'hair2',.10),(-1.0,.16,.60,'hair2',.10),(.95*(1),.30,.52,'hline',.13))):
        a*=s
        def sf(e):
            f=fn(e); return lambda x,y,o:f(x,y,o)
        keyed(f'Otto_mstrand{i}.'+S,lambda e:stroke([(t0,a*.8),(t0+(t1-t0)*.33,a),(t0+(t1-t0)*.66,a*.95),(t1,a*.6)],w*.5,lambda x,y,o,f=sf(e):f(x,y*1.0,o) ,.0022,24,taper=.9) ,M[mt])
# ---- hair: bed-head tuft + fringe round the back
def lock(name,pts,r,S=(0,-1,0)):
    n=len(pts); P=[(*p,max(.002,r*(1-(i/(n-1))**1.6))) for i,p in enumerate(pts)]
    V,F,UV=tube_geo(tube_fn(P,Vector(S),.8,1.1),24,16); skin(fix(mesh(name,V,F,M['hair'],col,UV)),'head')
T=HC+Vector((0,0,.97*R))
lock('Otto_tuft0',[T+Vector(p) for p in((.0,.02,-.03),(.015,.01,.045),(.06,-.01,.095),(.125,-.02,.090),(.150,-.025,.055))],.030)
lock('Otto_tuft1',[T+Vector(p) for p in((-.03,.02,-.03),(-.05,.015,.035),(-.095,.0,.07),(-.14,-.005,.060))],.027)
lock('Otto_tuft2',[T+Vector(p) for p in((-.01,.03,-.03),(-.015,.03,.05),(.005,.03,.115),(.04,.03,.15))],.026)
def back(a,y,off): r=R+off; return HC+Vector((1.05*r*sin(a)*cos(y),-r*cos(a)*cos(y),.97*r*sin(y)))
def fringe(g):
    P=[]; top=[(1.52,-.02),(1.62,.34),(1.80,.30),(1.98,.46),(2.2,.36),(2.45,.50),(2.72,.38),(3.0,.50),(pi,.40)]
    top=top+[(2*pi-a,y) for a,y in top[-2::-1]]; bot=[(2*pi-1.60,-.30),(2*pi-1.95,-.56),(2*pi-2.3,-.50),(2*pi-2.7,-.66),(pi,-.56),(2.7,-.66),(2.3,-.50),(1.95,-.56),(1.60,-.30)]
    Q=top+bot; cx=pi; cy=-.05
    for i in range(len(Q)):
        a,b=Q[i],Q[(i+1)%len(Q)]
        for k in range(4): x,y=a[0]+(b[0]-a[0])*k/4,a[1]+(b[1]-a[1])*k/4; P.append((cx+(x-cx)*(1+g*.35),cy+(y-cy)*(1+g)))
    return P
for nm,g,o,mt in(('line',.075,.004,'ink'),('',0,.010,'hair')):
    V,F,UV=patch(fringe(g),back,o,14); skin(fix(mesh('Otto_fringe'+nm,V,F,M[mt],col,UV)) if 0 else mesh('Otto_fringe'+nm,V,F,M[mt],col,UV),'head',False)
for i,x in enumerate((1.95,2.45,2.95,2*pi-2.75,2*pi-2.3,2*pi-1.9)):
    V,F,UV=stroke([(x,.18),(x+.03,.0),(x-.02,-.2),(x+.02,-.38)],.012,back,.0115,taper=.9); skin(mesh(f'Otto_fl{i}',V,F,M['hair2'],col,UV),'head',False)
for s,S in((1,'L'),(-1,'R')):
    for i,(a,y,L) in enumerate(((1.60,.26,.085),(1.72,.12,.075),(1.58,.40,.06))):
        p=back(a,y,-.01); d=Vector((1,.25,.35-.35*i)).normalized(); p.x*=s
        q=[p+Vector((d.x*s,d.y,d.z))*L*t+Vector((0,0,.02*t*t*(1 if i!=1 else -1))) for t in(0,.33,.66,1)]; lock(f'Otto_side{i}.'+S,q,.026)

# ================================================= BODY
TP=[(.455,.232),(.52,.252),(.62,.268),(.74,.262),(.86,.232),(.97,.200),(1.06,.165),(1.12,.115),(1.17,.06)]
def trad(z):
    for (a,ra),(b,rb) in zip(TP,TP[1:]):
        if z<=b: i=TP.index((a,ra)); break
    f=(z-a)/(b-a); g=lambda j:TP[min(max(j,0),len(TP)-1)][1]; p,q,r,s=g(i-1),g(i),g(i+1),g(i+2); f=min(max(f,0),1)
    return .5*(2*q+(r-p)*f+(2*p-5*q+4*r-s)*f*f+(3*q-p-3*r+s)*f**3)
def torso(a,z,off=0):
    r=trad(z); fr=max(0,cos(a)); d=.80*r+.045*fr*math.exp(-((z-.66)/.16)**2); return Vector(((r+off)*sin(a),-(d+off)*cos(a),z))
def wbody(i,co):
    z=co.z; h=1-smoothstep(.55,.70,z); c=smoothstep(.80,.95,z); return {'hips':h,'chest':c,'spine':max(0,1-h-c)}
V=[];F=[];UV=[];nz=44;na=56
for i in range(nz+1):
    for j in range(na): z=.455+.715*i/nz; V.append(torso(2*pi*j/na,z)); UV.append((j/na,i/nz))
for i in range(nz):
    for j in range(na): k=(j+1)%na; F.append((i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j))
for i in(0,nz): V.append(Vector((0,0,.455 if i==0 else 1.17))); UV.append((.25,i/nz)); c=len(V)-1; F+=[(i*na+j,i*na+(j+1)%na,c) for j in range(na)]
skin(fix(mesh('Otto_torso',V,F,M['green'],col,UV)),wbody)
def deco(name,g,mt): V,F,UV=g; skin(mesh(name,V,F,M[mt],col,UV),wbody,False)
def outlined(name,pts,mt,off,g=1.0,lw=.0075,surf=torso):
    deco(name,patch(pts,surf,off,8),mt)
    n=len(pts); 
    for i in range(n): a,b=pts[i],pts[(i+1)%n]; deco(f'{name}_l{i}',stroke([a,((2*a[0]+b[0])/3,(2*a[1]+b[1])/3),((a[0]+2*b[0])/3,(a[1]+2*b[1])/3),b],lw,surf_scaled(surf),off+.0015),'ink')
def surf_scaled(s): return s
# work in (x metres across, z) on the front so lines keep their width
def front(x,z,off=0): return torso(math.asin(max(-.98,min(.98,x/max(trad(z),.02)))),z,off)
def line(name,pts,w,mt,off,surf=front,taper=0): deco(name,stroke(pts,w,surf,off,taper=taper),mt)
deco('Otto_vneck',patch([(-.055,1.12),(-.045,1.06),(-.02,1.0),(0,.965),(.02,1.0),(.045,1.06),(.055,1.12),(0,1.13)],front,.002),'skin')
line('Otto_placket',[(0,.965),(.004,.82),(.004,.64),(.0,.462)],.0042,'ink',.003)
line('Otto_placket2',[(.030,.955),(.036,.82),(.036,.64),(.032,.462)],.0045,'fcream',.003)
for s in(1,-1):
    pts=[(s*.004,.960),(s*.060,.985),(s*.118,1.020),(s*.128,1.062),(s*.095,1.10),(s*.062,1.12),(s*.040,1.06)]
    outlined(f'Otto_collar{s}',pts,'cream',.006,surf=front,lw=.0042)
for i,z in enumerate((.885,.765,.645,.53)):
    for nm,r,o,mt in(('l',.0195,.0045,'ink'),('',.0145,.006,'fcream')): deco(f'Otto_button{i}{nm}',patch([(.016+r*cos(2*pi*k/24),z+r*sin(2*pi*k/24)) for k in range(24)],front,o,3),mt)
pk=[(.085,.885),(.172,.875),(.168,.79),(.130,.772),(.092,.795)]; outlined('Otto_pocket',pk,'green',.005,surf=front,lw=.0038)
line('Otto_pocketband',[(.090,.868),(.115,.866),(.142,.863),(.167,.858)],.006,'fcream',.0075)
line('Otto_hem',[(a,.487) for a in(-pi,-pi/2,0,pi/2,pi)],.0055,'fcream',.0025,torso); 
for i,(p,w,mt) in enumerate(([[(-.235,.66),(-.21,.64),(-.18,.635),(-.15,.645)],.0045,'fold'],[[(.20,.60),(.175,.585),(.15,.585),(.12,.60)],.0045,'fold'],[[(-.15,.93),(-.135,.90),(-.13,.87),(-.135,.84)],.0045,'fold'],[[(-.205,.80),(-.215,.76),(-.220,.71),(-.222,.68)],.0065,'shine'])):
    line(f'Otto_fold{i}',p,w,mt,.004,taper=.8)
# ---- limbs
def limb(name,path,mat,wf,normal,deco_=()):
    f=tube_fn(path,normal); V,F,UV=tube_geo(f,48,24); skin(fix(mesh(name,V,F,M[mat],col,UV)),wf)
    for i,(p,w,mt) in enumerate(deco_):
        V,F,UV=stroke(p,w,lambda x,y,o:f(x,y*12,o),.003,taper=.7); skin(mesh(f'{name}_d{i}',V,F,M[mt],col,UV),wf,False)
def band(name,p0,p1,r,mat,b): 
    f=tube_fn(capsule_like(p0,p1,r),(0,-1,0) if abs(Vector(p1).x-Vector(p0).x)<.01 else (0,0,1)); V,F,UV=tube_geo(f,16,24); skin(fix(mesh(name,V,F,M[mat],col,UV)),b)
def capsule_like(a,b,r):
    a,b=Vector(a),Vector(b); return [(*a,r*.6),(*a,r*.88),(*a.lerp(b,.12),r),(*a.lerp(b,.5),r*1.02),(*a.lerp(b,.88),r),(*b,r*.88),(*b,r*.6)]
for s,S in((1,'L'),(-1,'R')):
    P=[(s*(SH-.055),0,AZ,.020),(s*(SH-.035),0,AZ,.062),(s*SH,0,AZ,.078),(s*.28,0,AZ,.077),(s*EL,0,AZ,.072),(s*.50,0,AZ,.068),(s*.575,0,AZ,.066),(s*.590,0,AZ,.060)]
    def wa(i,co):
        f=smoothstep(EL-.065,EL+.065,abs(co.x)); return {'upperarm.'+S:1-f,'forearm.'+S:f}
    limb('Otto_sleeve.'+S,P,'arm',wa,(0,0,1),[([(.50,.02),(.54,.05),(.57,.08),(.58,.12)],.006,'fold'),([(.60,-.02),(.62,-.06),(.64,-.10),(.63,-.14)],.006,'fold'),([(.30,.08),(.36,.085),(.42,.085),(.46,.08)],.008,'shine')])
    band('Otto_cuff.'+S,(s*.572,0,AZ),(s*.618,0,AZ),.071,'cream','forearm.'+S)
    h='hand.'+S
    skin(fix(mesh('Otto_wrist.'+S,*tube_geo(tube_fn(capsule_path((s*.60,0,AZ),(s*(WR+.02),0,AZ),.036,.036),(0,0,1)),20,20)[:2],M['skin'],col)),h)
    for i,(fy,fx) in enumerate(FING):
        x0=WR+.095+fx; sp=fy*.35; xm=x0+.042
        V,F,UV=tube_geo(tube_fn(capsule_path((s*(x0-.03),fy*.9,AZ),(s*(x0+.088),fy+sp,AZ),.0245,.023),(0,0,1)),30,18)
        def wf(j,co,xm=xm,i=i): f=smoothstep(xm-.018,xm+.018,abs(co.x)); return {f'f{i}a.{S}':1-f,f'f{i}b.{S}':f}
        skin(fix(mesh(f'Otto_finger{i}.'+S,V,F,M['skin'],col,UV)),wf)
    a,b=Vector((s*(WR+.035),-.022,AZ)),Vector((s*(WR+.096),-.110,AZ))
    V,F,UV=tube_geo(tube_fn(capsule_path(a,b,.026,.025),(0,0,1)),30,18)
    def wt(j,co): f=smoothstep(-.065,-.092,0) if 0 else smoothstep(.060,.092,-co.y); return {'tha.'+S:1-f,'thb.'+S:f}
    skin(fix(mesh('Otto_thumb.'+S,V,F,M['skin'],col,UV)),wt)
    skin(fix(mesh('Otto_palm.'+S,*ell((s*(WR+.065),0,AZ),(.064,.066,.036)),M['skin'],col)),h)
    # legs
    P=[(s*.100,0,.56,.03),(s*.100,0,.545,.095),(s*.105,0,.50,.108),(s*.110,-.002,.40,.098),(s*.115,-.004,.30,.088),(s*.115,-.002,.20,.084),(s*.115,0,.125,.084),(s*.115,0,.115,.074)]
    def wl(i,co): f=1-smoothstep(.245,.355,co.z); return {'thigh.'+S:1-f,'shin.'+S:f}
    limb('Otto_leg.'+S,P,'leg',wl,(0,-1,0),[([(.55,-.02),(.57,.02),(.59,.05),(.58,.09)],.006,'fold'),([(.63,.03),(.65,-.01),(.66,-.05),(.65,-.08)],.006,'fold')])
    band('Otto_legcuff.'+S,(s*.115,0,.138),(s*.115,0,.088),.089,'cream','shin.'+S)
    skin(fix(mesh('Otto_ankle.'+S,*tube_geo(tube_fn(capsule_path((s*.115,0,.11),(s*.115,0,.05),.040,.040),(0,-1,0)),16,18)[:2],M['skin'],col)),'foot.'+S)
    fx=s*.122; rz=Matrix.Rotation(s*.10,3,'Z')
    if S=='L':   # bare foot with toes
        V,F=ell((fx,-.055,.030),(.055,.112,.046),rz,zmin=.006); skin(fix(mesh('Otto_foot.L',V,F,M['skin'],col)),'foot.L')
        for i,(tx,ty,tr) in enumerate(((-.036,-.158,.027),(-.002,-.166,.021),(.026,-.156,.019),(.048,-.138,.017))):
            V,F=ell((fx+tx,ty,tr+.004),(tr,tr*1.15,tr),zmin=.005); skin(fix(mesh(f'Otto_toe{i}',V,F,M['skin'],col)),'foot.L')
    else:        # the one slipper
        V,F=ell((fx,-.060,.016),(.078,.150,.018),rz,zmin=.002); skin(fix(mesh('Otto_slipsole',V,F,M['sole'],col)),'foot.R')
        V,F=ell((fx,-.088,.045),(.073,.115,.058),rz,zmin=.020); skin(fix(mesh('Otto_slipper',V,F,M['slip'],col)),'foot.R')
        V,F=ell((fx,.030,.040),(.062,.055,.040),rz,zmin=.018); skin(fix(mesh('Otto_slipheel',V,F,M['slip'],col)),'foot.R')
        q=[];A=14
        for k in range(A):
            a=2*pi*k/A; q.append(ell((fx+.060*cos(a),-.005+.062*sin(a),.074-.014*sin(a)+.006*(k%2)),(.024,.024,.021),None,8))
        skin(fix(mesh('Otto_slipfluff',*join(q),M['cream'],col)),'foot.R')
        V,F=ell((fx,-.150,.100),(.030,.030,.028)); skin(fix(mesh('Otto_pompom',V,F,M['cream'],col)),'foot.R')
col.asset_mark() if hasattr(col,'asset_mark') else None
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)),'otto.blend'),compress=True)
print('OTTO OK',len(col.objects))
