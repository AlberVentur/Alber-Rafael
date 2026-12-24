# Sansón en 3D (Blender/bpy). Cuerpo base: MakeHuman (CC0).
import bpy,json,math,random,numpy as np
from mathutils import Vector as V,Matrix,Quaternion,noise
def tex(nt,scale,c1,c2,detail=4,coord='Object'):
    n=nt.nodes;tc=n.new('ShaderNodeTexCoord');no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=scale;no.inputs['Detail'].default_value=detail
    r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=(*c1,1);r.color_ramp.elements[1].color=(*c2,1)
    nt.links.new(tc.outputs[coord],no.inputs['Vector']);nt.links.new(no.outputs[0],r.inputs[0]);return r.outputs[0]
def mat(name,c1,c2=None,scale=6,rough=.75,metal=0,emit=0,rim=None,coord='Object'):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=.25
    if c2: nt.links.new(tex(nt,scale,c1,c2,coord=coord),b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value=(*c1,1)
    if emit: b.inputs['Emission Color'].default_value=(*c1,1);b.inputs['Emission Strength'].default_value=emit
    if rim:   # borde de luz pintado
        lw=nt.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.22;r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.55;r.color_ramp.elements[1].position=.8
        nt.links.new(lw.outputs['Facing'],r.inputs[0]);mu=nt.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=rim[3]
        nt.links.new(r.outputs[0],mu.inputs[0]);nt.links.new(mu.outputs[0],b.inputs['Emission Strength']);b.inputs['Emission Color'].default_value=(*rim[:3],1)
    return m
_ink=None
def ink():
    global _ink
    if _ink: return _ink
    m=_ink=bpy.data.materials.new('tinta');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');mx=nt.nodes.new('ShaderNodeMixShader');g=nt.nodes.new('ShaderNodeNewGeometry');t=nt.nodes.new('ShaderNodeBsdfTransparent');e=nt.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(.012,.004,.006,1)
    lp=nt.nodes.new('ShaderNodeLightPath');mx2=nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(g.outputs['Backfacing'],mx.inputs[0]);nt.links.new(e.outputs[0],mx.inputs[1]);nt.links.new(t.outputs[0],mx.inputs[2])
    nt.links.new(lp.outputs['Is Camera Ray'],mx2.inputs[0]);nt.links.new(t.outputs[0],mx2.inputs[1]);nt.links.new(mx.outputs[0],mx2.inputs[2]);nt.links.new(mx2.outputs[0],o.inputs[0]);return m
def linea(o,g=.006):   # contorno dibujado
    o.data.materials.append(ink());s=o.modifiers.new('linea','SOLIDIFY');s.thickness=g;s.offset=1;s.use_flip_normals=True;s.material_offset=len(o.data.materials)-1;s.use_rim=False;return o
def malla(name,v,f,m=None,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(x) for x in v],[],f);me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def tubo(pts,rad,n=8,cap=True):   # tubo por puntos con radio variable
    v=[];f=[];up=V((0,1,0))
    for i,p in enumerate(pts):
        d=(V(pts[min(i+1,len(pts)-1)])-V(pts[max(i-1,0)])).normalized();a=d.cross(up)
        if a.length<.1:a=d.cross(V((1,0,0)))
        a.normalize();b=d.cross(a);r=rad(i/(len(pts)-1)) if callable(rad) else rad
        for k in range(n):q=2*math.pi*k/n;v.append(V(p)+(a*math.cos(q)+b*math.sin(q))*r)
    for i in range(len(pts)-1):
        for k in range(n):a0=i*n+k;a1=i*n+(k+1)%n;f.append((a0,a1,a1+n,a0+n))
    if cap:f+= [tuple(range(n))[::-1],tuple(range((len(pts)-1)*n,len(pts)*n))]
    return v,f
def junta(L):
    v=[];f=[]
    for a,b in L:
        k=len(v);v+=a;f+=[tuple(i+k for i in q) for q in b]
    return v,f
def sansón(D,venda=True):
    sk=json.load(open(D+'/default.mhskel'));wt=json.load(open(D+'/default_weights.mhw'))['weights']
    vs=[];F={};g=''
    for l in open(D+'/base.obj'):
        if l[:2]=='v ':vs.append([float(x) for x in l.split()[1:4]])
        elif l[:2]=='g ':g=l[2:].strip()
        elif l[:2]=='f ':F.setdefault(g,[]).append(tuple(int(q.split('/')[0])-1 for q in l.split()[1:]))
    P=np.array(vs)
    def tg(n,k):
        for l in open(f'{D}/{n}.target'):
            if l[0] in '#\n':continue
            a=l.split();P[int(a[0])]+=k*np.array([float(x) for x in a[1:4]])
    tg('caucasian-male-young',.7);tg('african-male-young',.3);tg('universal-male-young-maxmuscle-averageweight',.92)
    P=np.stack([P[:,0],-P[:,2],P[:,1]],1)*.1
    J={k:P[v].mean(0) for k,v in sk['joints'].items()}
    z0=P[[i for q in F['body'] for i in q],2].min();P[:,2]-=z0
    for k in J:J[k]=J[k]-np.array([0,0,z0])
    # cabeza un poco mayor (estilo caricatura)
    hb=J[sk['bones']['head']['head']];hw=np.zeros(len(P))
    kids={'head'}
    for _ in range(9):kids|={b for b,d in sk['bones'].items() if d['parent'] in kids}
    for b in kids:
        for i,w in wt.get(b,[]):hw[i]+=w
    hw=np.clip(hw,0,1)[:,None];P=P+(P-hb)*.16*hw
    for b in kids:
        for e in('head','tail'):
            n=sk['bones'][b][e]
            if b=='head' and e=='head':continue
            J[n]=hb+(J[n]-hb)*1.16
    # brazos y hombros más fuertes
    fa=np.zeros(len(P));Q={'upperarm01':.020,'upperarm02':.017,'lowerarm01':.012,'shoulder01':.014}
    for b,k in Q.items():
        for sd in'LR':
            for i,w in wt.get(b+'.'+sd,[]):fa[i]+=w*k
    nr=np.zeros_like(P)
    for q in F['body']:
        n=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]])
        for i in q:nr[i]+=n
    P=P+nr/np.maximum(np.linalg.norm(nr,axis=1),1e-9)[:,None]*fa[:,None]
    ar=bpy.data.armatures.new('huesos');rig=bpy.data.objects.new('rig',ar);bpy.context.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
    todo=dict(sk['bones'])
    while todo:
        for b,d in list(todo.items()):
            if d['parent'] and d['parent'] in todo:continue
            e=ar.edit_bones.new(b);e.head=J[d['head']];e.tail=J[d['tail']]
            if (e.tail-e.head).length<1e-4:e.tail=e.head+V((0,0,.01))
            if d['parent']:e.parent=ar.edit_bones[d['parent']]
            del todo[b]
    bpy.ops.object.mode_set(mode='OBJECT')
    for b in rig.pose.bones:b.rotation_mode='QUATERNION'
    piel=mat('piel',(.30,.115,.05),(.40,.165,.075),7,.62,rim=(1,.42,.16,.5));tela=mat('tela',(.105,.062,.045),(.17,.105,.072),5,.95,rim=(1,.45,.2,.25));pelo=mat('pelo',(.012,.007,.006),(.03,.016,.012),30,.6,rim=(1,.4,.18,.16));oro=mat('oro',(.75,.42,.09),rough=.35,metal=.6);cuero=mat('cuero',(.03,.016,.011),(.055,.03,.02),12,.6,rim=(1,.45,.2,.2));trapo=mat('trapo',(.62,.5,.4),(.78,.66,.55),14,.95)
    W={}
    for b,l in wt.items():
        for i,w in l:W.setdefault(i,[]).append((b,w))
    def pega(o,pesos):   # pesos: por vértice [(hueso,w)]
        G={}
        for i,p in enumerate(pesos):
            for b,w in p:
                if b not in G:G[b]=o.vertex_groups.new(name=b)
                G[b].add([i],w,'REPLACE')
        m=o.modifiers.new('arm','ARMATURE');m.object=rig;o.parent=rig;return o
    def parte(name,faces,m,inf=0,g=.005,sub=0):
        us=sorted({i for f in faces for i in f});mp={a:i for i,a in enumerate(us)};o=malla(name,P[us],[tuple(mp[i] for i in f) for f in faces],m)
        if inf:
            nn=[v.normal.copy() for v in o.data.vertices]
            for v,q in zip(o.data.vertices,nn):v.co+=q*inf
        pega(o,[W.get(i,[('root',1)]) for i in us])
        if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
        if g:linea(o,g)
        return o
    # ---- cuerpo: quita la piel tapada por la ropa
    C=J[sk['bones']['spine05']['head']];hip=J[sk['bones']['upperleg01.L']['head']];cin=float(hip[2])+.13;sh=J[sk['bones']['upperarm01.L']['head']]
    cen=lambda f:P[list(f)].mean(0)
    def torso(f):
        c=cen(f);return cin-.05<c[2]<sh[2]+.07 and abs(c[0])<abs(sh[0])-.012
    def escote(c):return c[2]>sh[2]+.045-.0 and abs(c[0])<.10 or c[2]>sh[2]+.02 and c[1]<-.02 and abs(c[0])<.075
    B=F['body'];tun=[f for f in B if torso(f) and not escote(cen(f))]
    parte('cuerpo',[f for f in B if not (torso(f) and not escote(cen(f)) and abs(cen(f)[0])<abs(sh[0])-.05)],piel,g=.005,sub=1)
    parte('tunica',tun,tela,.014,.006,sub=1)
    # ---- falda con pliegues
    N=72;R=11;v=[];pes=[];top=cin+.02;low=J[sk['bones']['lowerleg01.L']['head']][2]+.0
    us=[i for f in B for i in f if abs(P[i][2]-cin)<.02 and abs(P[i][0])<.24];cy=float(np.mean(P[us][:,1]));rx=float(np.abs(P[us][:,0]).max())+.02;ry=float((P[us][:,1].max()-P[us][:,1].min())/2)+.022
    for j in range(R):
        t=j/(R-1);z=top+(low-top)*t
        for i in range(N):
            a=2*math.pi*i/N;pl=1+(.05*t+.004)*math.sin(a*14+.6*math.sin(a*3));e=.13*t**.8
            x=(rx+e)*math.cos(a)*pl;y=cy+(ry+e*1.05)*math.sin(a)*pl;zz=z-(0.018*math.sin(a*5+1)+.012*math.sin(a*9))*t
            v.append((x,y,zz));s=x/(rx+.1);l=min(1,max(0,.5+s*1.1));k=.62*t
            pes.append([('spine05',1-k),('upperleg01.L',k*l),('upperleg01.R',k*(1-l))])
    f=[(j*N+i,(j+1)*N+i,(j+1)*N+(i+1)%N,j*N+(i+1)%N) for j in range(R-1) for i in range(N)];f=[q[::-1] for q in f]
    fal=pega(malla('falda',v,f,tela),pes);linea(fal,.007)
    # cinturón
    v=[]
    for z,e in((top+.035,.004),(top+.035,.022),(top-.03,.022),(top-.03,.004)):
        for i in range(48):a=2*math.pi*i/48;v.append(((rx+e)*math.cos(a),cy+(ry+e)*math.sin(a),z))
    f=[(j*48+i,j*48+(i+1)%48,(j+1)%4*48+(i+1)%48,(j+1)%4*48+i) for j in range(4) for i in range(48)];f=[q[::-1] for q in f]
    y=cy-ry-.03;k=len(v)
    for z,w,dy in((top+.04,.026,-.006),(top-.02,.027,-.012),(top-.14,.03,-.03),(top-.27,.032,-.05)):v+=[(-w+.05,y+dy,z),(w+.05,y+dy,z),(w+.05,y+dy+.014,z),(-w+.05,y+dy+.014,z)]
    for j in range(3):
        for i in range(4):f.append((k+j*4+i,k+j*4+(i+1)%4,k+j*4+4+(i+1)%4,k+j*4+4+i)[::-1])
    f+=[(k,k+1,k+2,k+3),(k+12,k+13,k+14,k+15)[::-1]]
    linea(pega(malla('cinto',v,f,cuero),[[('spine05',1)]]*len(v)),.005)
    # ---- cabeza: medidas
    hv=np.array([P[i] for i in {i for f in B for i in f} if hw[i][0]>.6]);tz=hv[:,2].max();eye=np.mean([P[i] for f in F['helper-l-eye']+F['helper-r-eye'] for i in f],0);hc=V((0,float((hv[:,1].min()+hv[:,1].max())/2)+.008,float(eye[2])+.03))
    from mathutils.bvhtree import BVHTree
    bf=[f for f in B if hw[list(f)].mean()>.3];bvh=BVHTree.FromPolygons([tuple(p) for p in P],bf)
    def sup(d,off=0,o=None):   # punto de la superficie de la cabeza en dirección d
        d=V(d).normalized();o=o or hc;q=bvh.ray_cast(o+d*.5,-d);p=q[0] if q[0] else o+d*.1;return p+d*off
    H=lambda o:pega(o,[[('head',1)]]*len(o.data.vertices))
    random.seed(4)
    # casco de pelo
    v=[];f=[];nu,nv=36,14
    for j in range(nv):
        for i in range(nu):
            a=2*math.pi*i/nu;fr=max(0,-math.sin(a));lim=math.radians(118-45*fr**1.5);p=lim*j/(nv-1);d=(math.sin(p)*math.cos(a),math.sin(p)*math.sin(a),math.cos(p));v.append(sup(d,.020-.012*(j==nv-1)))
    f=[(j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i)[::-1] for j in range(nv-1) for i in range(nu)]
    linea(H(malla('casco',v,f,pelo)),.005)
    # rastas cortas sobre el casco
    L=[]
    for i in range(190):
        a=random.uniform(0,2*math.pi);fr=max(0,-math.sin(a));lim=math.radians(112-40*fr**1.5);p=lim*math.sqrt(random.random())
        d=V((math.sin(p)*math.cos(a),math.sin(p)*math.sin(a),math.cos(p)));p0=sup(d,.008);t=(V((d.x*(.8+.5*fr),d.y*.8+.35+1.1*fr,-.75+.55*d.z+.75*fr))).normalized();q=[p0+d*(.030*math.sin(math.pi*min(1,s*.8)))+t*(.085*s) for s in np.linspace(0,1,7)]
        L.append(tubo(q,lambda s:.0125*(1-.35*s)*(1+.18*math.sin(s*24)),6))
    linea(H(malla('rastas',*junta(L),pelo)),.003)
    # trenzas largas con cuentas: huesos propios para balanceo -> cuelgan de un vacío
    tr=[]
    base=[(-.96,-.30,.10),(-.99,.0,.02),(.96,-.30,.10),(.99,.0,.02),(-.85,.45,.0),(.85,.45,.0),(-.4,.9,.0),(.4,.9,.0)]
    for n,d in enumerate(base):
        p0=sup(d,.012);Lg=.66 if n<4 else .6;v=[];f=[];TT=[]
        ov=V((d[0]*.045,-.035 if n in(0,2) else(-.0 if n<4 else .05),0));S=46
        path=[V((ov.x*math.sin(min(1,s*3)*math.pi/2),ov.y*math.sin(min(1,s*3)*math.pi/2)-(.075*min(1,s*2.2) if n<4 else -.03),-Lg*s)) for s in np.linspace(0,1,S)]
        for k in range(3):TT.append(tubo([q+V((math.cos(i*.62+k*2.094),math.sin(i*.62+k*2.094),0))*.0095 for i,q in enumerate(path)],lambda s:.0135*(1-.25*s),7))
        o=malla(f'trenza{n}',*junta(TT),pelo);linea(o,.0035)
        c=path[-1];bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,radius=.024,location=c+V((0,0,-.005)));cu=bpy.context.object;cu.data.materials.append(oro);bpy.ops.object.shade_smooth();linea(cu,.004);cu.parent=o
        tr.append((o,p0))
    # barba
    L=[];boca=float((J[sk['bones']['oris05']['tail']][2]+J[sk['bones']['oris01']['tail']][2])/2);print('boca',boca,'ojos',eye[2],'min',hv[:,2].min())
    for i in range(330):
        u=random.uniform(-1,1);w=random.random();a=-math.pi/2+u*1.45;el=-.12-.75*w*(1-.35*abs(u));
        d=V((math.cos(a)*math.cos(el),math.sin(a)*math.cos(el),math.sin(el)-.32));
        p0=sup(d,-.004)
        if p0.z>boca-.012-.0+max(0,abs(u)-.24)*.16: continue
        ln=(.07+.13*(1-abs(u))**1.1*(.5+.5*w))*random.uniform(.85,1.15);dr=(V((d.x*.35,d.y*.55,-1))).normalized();q=[p0+V((d.x,d.y,0))*(.022*math.sin(s*2.2))+dr*ln*s for s in np.linspace(0,1,6)]
        L.append(tubo(q,lambda s:.0165*(1-s)**.7+.001,6))
    for sg in(-1,1):   # bigote
        for k in range(5):
            p0=sup((sg*(.004+.008*k),-1,0),.004,V((sg*(.004+.008*k),hc.y,boca+.020-.0015*k)));q=[p0+V((sg*.034*s,-.006*math.sin(s*3)+.020*s,-.004*s-.034*s*s)) for s in np.linspace(0,1,6)];L.append(tubo(q,lambda s:.0095*(1-s)**.6+.001,6))
    linea(H(malla('barba',*junta(L),pelo)),.003)
    # cejas (asoman sobre la venda) y venda
    if venda:
        v=[];M=48
        for z,e in((.036,.006),(.030,.014),(.008,.016),(-.014,.014),(-.021,.005)):
            # tela tensa: radio suavizado para que no se marquen los ojos
            ang=[2*math.pi*i/M for i in range(M)];ori=lambda a,dz:V((0,hc.y,float(eye[2])+dz+.012*math.sin(a)))
            rad=[max((sup((math.cos(a),math.sin(a),0),0,ori(a,dz))-ori(a,dz)).length for dz in(-.012,.004,.02,.034)) for a in ang]
            rad=[max(rad[(i+k)%M] for k in(-2,-1,0,1,2)) for i in range(M)];rad=[sum(rad[(i+k)%M] for k in range(-3,4))/7 for i in range(M)]
            for i,a in enumerate(ang):v.append(ori(a,z)+V((math.cos(a),math.sin(a),0))*(rad[i]+e-.008)+V((0,0,.003*math.sin(a*7))))
        f=[(j*M+i,j*M+(i+1)%M,(j+1)*M+(i+1)%M,(j+1)*M+i)[::-1] for j in range(4) for i in range(M)]
        o=H(malla('venda',v,f,trapo));s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=1;linea(o,.0045)
    # grilletes
    for sd in'LR':
        a=V(J[sk['bones']['wrist.'+sd]['head']]);b=V(J[sk['bones']['lowerarm01.'+sd]['head']]);d=(b-a).normalized();q=[a+d*.0,a+d*.012,a+d*.05,a+d*.062];o=malla('grillete'+sd,*tubo(q,lambda s:.047 if .1<s<.9 else .04,20),mat('hierro'+sd,(.05,.05,.065),(.1,.1,.12),20,.45,.7,rim=(1,.5,.25,.3)));pega(o,[[('lowerarm02.'+sd,1)]]*len(o.data.vertices));linea(o,.004)
    return rig,tr
# ---- poses: apuntar huesos
def apunta(rig,b,d,tw=0):
    pb=rig.pose.bones[b];bpy.context.view_layer.update();M=pb.matrix.copy();cur=(M.to_3x3()@V((0,1,0))).normalized();q=cur.rotation_difference(V(d).normalized())
    R=Quaternion(V(d).normalized(),tw)@q;pb.matrix=Matrix.Translation(M.translation)@R.to_matrix().to_4x4()@M.to_3x3().normalized().to_4x4();bpy.context.view_layer.update()
def gira(rig,b,eje,ang):   # giro en espacio del mundo
    pb=rig.pose.bones[b];bpy.context.view_layer.update();M=pb.matrix.copy();pb.matrix=Matrix.Translation(M.translation)@Matrix.Rotation(ang,4,V(eje))@M.to_3x3().to_4x4();bpy.context.view_layer.update()
def limpia(rig):
    for b in rig.pose.bones:b.rotation_quaternion=(1,0,0,0);b.location=(0,0,0)
    bpy.context.view_layer.update()
def clave(rig,f):
    for b in rig.pose.bones:
        if any(k in b.name for k in('spine','neck','head','arm','leg','wrist','clavicle','shoulder','finger','foot','root','pelvis','jaw')):b.keyframe_insert('rotation_quaternion',frame=f)
    rig.pose.bones['root'].keyframe_insert('location',frame=f)
