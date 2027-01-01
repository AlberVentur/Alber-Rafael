"""Shared building blocks: meshes, materials."""
import bpy, math
from mathutils import Vector, Matrix

def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
LINE='#1f005a'   # blue-violet edge
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def collection(name):
    c=bpy.data.collections.get(name)
    if not c: c=bpy.data.collections.new(name); bpy.context.scene.collection.children.link(c)
    return c
def mesh(name,V,F,mats,col,uv=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],F); me.update()
    o=bpy.data.objects.new(name,me); col.objects.link(o)
    for m in(mats if isinstance(mats,(list,tuple)) else [mats]): me.materials.append(m)
    if smooth and me.polygons: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if uv:
        L=me.uv_layers.new(name='uv')
        for p in me.polygons:
            us=[uv[v][0] for v in p.vertices]; wrap=max(us)-min(us)>.5
            for li,v in zip(p.loop_indices,p.vertices):
                u,w=uv[v]; L.data[li].uv=(u+1 if wrap and u<.5 else u,w)
    return o

# ------------------------------------------------ painted (room) materials
def paint(name,c,rough=.55,coat=0,metal=0,var=.10,scale=3,emit=0):
    """plain colour with a soft hand-painted variation"""
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; n=nt.nodes; l=nt.links
    b=n['Principled BSDF']; I=b.inputs
    I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat
    I['Base Color'].default_value=lin(c)
    if emit: I['Emission Color'].default_value=lin(c); I['Emission Strength'].default_value=emit
    if var:
        g=n.new('ShaderNodeNewGeometry'); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=scale; ns.inputs['Detail'].default_value=3
        mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7
        mr.inputs['To Min'].default_value=1-var; mr.inputs['To Max'].default_value=1+var*.6
        hs=n.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value=lin(c)
        l.new(g.outputs['Position'],ns.inputs['Vector']); l.new(ns.outputs[0],mr.inputs['Value']); l.new(mr.outputs[0],hs.inputs['Value']); l.new(hs.outputs[0],I['Base Color'])
    return m
def wood(name,c1,c2,rough=.5,axis=0,k=1):
    m=paint(name,c1,rough,.08,var=0); nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); oi=n.new('ShaderNodeObjectInfo')
    s=[14*k]*3; s[axis]=1.3*k; mp.inputs['Scale'].default_value=s
    mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=37; l.new(oi.outputs['Random'],mu.inputs[0])
    l.new(tc.outputs['Object'],mp.inputs['Vector']); l.new(mu.outputs[0],mp.inputs['Location'])
    ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.5; ns.inputs['Distortion'].default_value=.8; l.new(mp.outputs[0],ns.inputs['Vector'])
    r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.35; e[1].position=.68; e[0].color=lin(c2); e[1].color=lin(c1)
    l.new(ns.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Base Color']); return m
def grid(name,c1,c2,mortar,size,rot=(0,0,0),rough=.35,checker=False,gap=.008):
    """wall tiles / floor tiles"""
    m=paint(name,c1,rough,.15,var=0); nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
    g=n.new('ShaderNodeNewGeometry'); mp=n.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=rot
    br=n.new('ShaderNodeTexBrick'); br.offset=0; I=br.inputs; I['Scale'].default_value=1
    I['Brick Width'].default_value=size; I['Row Height'].default_value=size; I['Mortar Size'].default_value=gap; I['Mortar Smooth'].default_value=.3
    I['Color1'].default_value=lin(c1); I['Color2'].default_value=lin(c2); I['Mortar'].default_value=lin(mortar)
    l.new(g.outputs['Position'],mp.inputs[0]); l.new(mp.outputs[0],br.inputs['Vector']); out=br.outputs[0]
    if checker:
        ck=n.new('ShaderNodeTexChecker'); ck.inputs['Scale'].default_value=1/size; ck.inputs['Color1'].default_value=lin(c1); ck.inputs['Color2'].default_value=lin(c2)
        ad=n.new('ShaderNodeVectorMath'); ad.operation='ADD'; ad.inputs[1].default_value=(0,0,size*.5); l.new(mp.outputs[0],ad.inputs[0]); l.new(ad.outputs[0],ck.inputs['Vector'])
        l.new(ck.outputs[0],I['Color1']); l.new(ck.outputs[0],I['Color2'])
    l.new(out,b.inputs['Base Color'])
    bu=n.new('ShaderNodeBump'); bu.invert=True; bu.inputs['Distance'].default_value=.006; bu.inputs['Strength'].default_value=.6
    l.new(br.outputs[1],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal']); return m

# ------------------------------------------------ simple solids (room)
def box(name,c,d,m,col,bevel=.008,rot=(0,0,0)):
    x,y,z=[k/2 for k in d]
    V=[(a*x,b*y,e*z) for a in(-1,1) for b in(-1,1) for e in(-1,1)]
    F=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=mesh(name,V,F,m,col); o.location=c; o.rotation_euler=rot
    if bevel: b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=4; b.harden_normals=True
    else: o.data.polygons.foreach_set('use_smooth',[False]*6)
    return o
def lathe(name,prof,c,m,col,seg=48,sub=1,rot=(0,0,0)):
    V=[];F=[];n=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg; V+=[(max(r,1e-5)*math.cos(a),max(r,1e-5)*math.sin(a),z) for r,z in prof]
    for i in range(seg):
        j=(i+1)%seg; F+=[(i*n+k,j*n+k,j*n+k+1,i*n+k+1) for k in range(n-1)]
    o=mesh(name,V,F,m,col); o.location=c; o.rotation_euler=rot
    w=o.modifiers.new('w','WELD'); w.merge_threshold=.00005
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    return o
def ball(name,r,c,m,col,sc=(1,1,1),rot=(0,0,0)):
    return_=lathe(name,[(r*math.sin(math.pi*k/16)*1,-r*math.cos(math.pi*k/16)) for k in range(17)],c,m,col,32,1,rot); return_.scale=sc; return return_
def torus(name,R,r,c,m,col,rot=(0,0,0)):
    A=36;B=12;V=[];F=[]
    for i in range(A):
        for j in range(B):
            a=2*math.pi*i/A;b=2*math.pi*j/B
            V.append(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b)))
            F.append((i*B+j,((i+1)%A)*B+j,((i+1)%A)*B+(j+1)%B,i*B+(j+1)%B))
    o=mesh(name,V,F,m,col); o.location=c; o.rotation_euler=rot; return o
def pipe(name,pts,r,m,col,loc=(0,0,0)):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; cu.use_fill_caps=True
    s=cu.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=3
    for p,q in zip(s.points,pts): p.co=(*q,1)
    cu.materials.append(m); o=bpy.data.objects.new(name,cu); o.location=loc; col.objects.link(o); return o
