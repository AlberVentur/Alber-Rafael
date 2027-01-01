import bpy, math, random, sys
from mathutils import Vector, Matrix, Quaternion
random.seed(4)
FPS=24; N=120; R=0.55; G=28.0
IMP=[15,33,45,53,58,61]; VX=[2.2,1.9,1.75,1.65,1.6,1.55]
ROLL_END=103; X0=-3.9; ANG=math.radians(-10)

def motion(f):
    """-> dist along path, height of ball bottom, spin angle, vertical speed"""
    t=(f-1)/FPS
    s=0; a=-0.17+math.pi; prev=1
    for i,imp in enumerate(IMP):
        w=VX[i]/R*(0.45 if i==0 else .55 if i==1 else min(1,0.75+0.08*i))
        if f<=imp:
            dt=(f-prev)/FPS; T=(imp-prev)/FPS
            if i==0: z=0.5*G*(T*T-dt*dt); v=-G*dt
            else: z=0.5*G*dt*(T-dt); v=0.5*G*T-G*dt
            return s+VX[i]*dt, z, a+w*dt, v
        T=(imp-prev)/FPS; s+=VX[i]*T; a+=w*T; prev=imp
    T=(ROLL_END-prev)/FPS; u=min(1,(f-prev)/(ROLL_END-prev))
    d=1.5*T/2*(1-(1-u)**2)
    if f>ROLL_END-3:                       # tiny settle back
        k=min(1,(f-ROLL_END+3)/12); d-=0.045*(k*k*(3-2*k))
    return s+d,0,a+d/R,0

def build(W=1280,H=720,samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene; col=sc.collection
    def lin(h):
        h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
        return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
    def mat(name,c,rough=.45,coat=0,metal=0,emit=0,sss=0):
        m=bpy.data.materials.new(name); m.use_nodes=True
        b=m.node_tree.nodes['Principled BSDF']; I=b.inputs
        I['Base Color'].default_value=lin(c); I['Roughness'].default_value=rough
        I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat
        if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Scale'].default_value=.08
        if emit: I['Emission Color'].default_value=lin(c); I['Emission Strength'].default_value=emit
        return m
    def add(name,verts,faces,m,smooth=True,sub=0,bevel=0):
        me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
        o=bpy.data.objects.new(name,me); col.objects.link(o); me.materials.append(m)
        if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
        if bevel:
            b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=4; b.harden_normals=True
        if sub:
            s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
        return o
    def box(name,c,d,m,bevel=.05):
        x,y,z=[k/2 for k in d]
        v=[(a*x,b*y,e*z) for a in(-1,1) for b in(-1,1) for e in(-1,1)]
        f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
        o=add(name,v,f,m,True,0,bevel); o.location=c; return o
    def lathe(name,prof,c,m,seg=64,sub=1):
        v=[];f=[];n=len(prof)
        for i in range(seg):
            a=2*math.pi*i/seg
            v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
        for i in range(seg):
            j=(i+1)%seg
            f+=[(i*n+k,j*n+k,j*n+k+1,i*n+k+1) for k in range(n-1)]
        o=add(name,v,f,m,True,sub); o.location=c
        w=o.modifiers.new('w','WELD'); w.merge_threshold=.0005
        o.modifiers.move(len(o.modifiers)-1,0)
        return o
    def ball(name,r,c,m,sc_=(1,1,1),seg=48):
        v=[];f=[]
        prof=[(max(1e-5,r*math.sin(math.pi*k/24)),-r*math.cos(math.pi*k/24)) for k in range(25)]
        o=lathe(name,prof,c,m,seg,1); o.scale=sc_; return o
    def torus(name,R1,r1,c,m,rot=(0,0,0)):
        v=[];f=[];A=40;B=14
        for i in range(A):
            for j in range(B):
                a=2*math.pi*i/A;b=2*math.pi*j/B
                v.append(((R1+r1*math.cos(b))*math.cos(a),(R1+r1*math.cos(b))*math.sin(a),r1*math.sin(b)))
                f.append((i*B+j,((i+1)%A)*B+j,((i+1)%A)*B+(j+1)%B,i*B+(j+1)%B))
        o=add(name,v,f,m,True,1); o.location=c; o.rotation_euler=rot; return o

    # ---- materials with texture
    def wood(name,c1,c2,rough=.38):
        m=mat(name,c1,rough,.15); nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); oi=n.new('ShaderNodeObjectInfo')
        cm=n.new('ShaderNodeCombineXYZ'); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=37
        l.new(oi.outputs['Random'],mu.inputs[0]); l.new(mu.outputs[0],cm.inputs['X']); l.new(mu.outputs[0],cm.inputs['Y'])
        mp.inputs['Scale'].default_value=(.22,2.4,2.4)
        l.new(tc.outputs['Object'],mp.inputs['Vector']); l.new(cm.outputs[0],mp.inputs['Location'])
        ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.6; ns.inputs['Detail'].default_value=3; ns.inputs['Distortion'].default_value=.8
        l.new(mp.outputs[0],ns.inputs['Vector'])
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.68
        r.color_ramp.elements[0].color=lin(c2); r.color_ramp.elements[1].color=lin(c1)
        l.new(ns.outputs[0],r.inputs[0])
        hs=n.new('ShaderNodeHueSaturation'); mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.86; mr.inputs['To Max'].default_value=1.08
        l.new(oi.outputs['Random'],mr.inputs['Value']); l.new(mr.outputs[0],hs.inputs['Value']); l.new(r.outputs[0],hs.inputs['Color'])
        l.new(hs.outputs[0],b.inputs['Base Color']); return m
    def tiles():
        m=mat('tiles','#f4efe2',.25,.3); nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(math.pi/2,0,0)
        br=n.new('ShaderNodeTexBrick'); br.offset=0; I=br.inputs
        I['Scale'].default_value=1; I['Brick Width'].default_value=1.3; I['Row Height'].default_value=1.3
        I['Mortar Size'].default_value=.035; I['Mortar Smooth'].default_value=.3
        I['Color1'].default_value=lin('#f6eedb'); I['Color2'].default_value=lin('#e9e2cd'); I['Mortar'].default_value=lin('#c5bda8')
        g=n.new('ShaderNodeNewGeometry')
        l.new(g.outputs['Position'],mp.inputs[0]); l.new(mp.outputs[0],br.inputs['Vector']); l.new(br.outputs[0],b.inputs['Base Color'])
        bu=n.new('ShaderNodeBump'); bu.invert=True; bu.inputs['Distance'].default_value=.05; bu.inputs['Strength'].default_value=.6
        l.new(br.outputs[1],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal']); return m
    def peel():
        m=mat('peel','#ff8a0c',.36,.12,sss=.15); nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
        tc=n.new('ShaderNodeTexCoord')
        ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.7
        r.color_ramp.elements[0].color=lin('#ff8a06'); r.color_ramp.elements[1].color=lin('#ffa51e')
        vo=n.new('ShaderNodeTexVoronoi'); vo.feature='SMOOTH_F1'; vo.inputs['Scale'].default_value=22; vo.inputs['Smoothness'].default_value=.6
        bu=n.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.02; bu.inputs['Strength'].default_value=.45
        l.new(tc.outputs['Object'],ns.inputs['Vector']); l.new(tc.outputs['Object'],vo.inputs['Vector'])
        l.new(ns.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Base Color'])
        l.new(vo.outputs['Distance'],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal']); return m

    M=dict(table=wood('table','#ead0a4','#cfa673',.5),top=wood('ctop','#e8c493','#d3a66d'),white=mat('white','#fbf6ea',.4),
      teal=mat('teal','#3f9c98',.45),blue=mat('blue','#3e78b8',.2,.5),red=mat('red','#d8433a',.2,.6),steel=mat('steel','#c9ccd0',.25,metal=1),
      leaf=mat('leaf','#4f9a3a',.45),stem=mat('stem','#5b7a2c',.6),lemon=mat('lemon','#f7d437',.35,.2),apple=mat('apple','#8cc63f',.25,.5),
      pot=mat('pot','#cf6f4a',.7),soil=mat('soil','#4a3326',.9),paint=mat('paint','#a9d6cf',.7),yel=mat('yel','#f6c84c',.3,.4),
      floor=mat('floor','#b9a58a',.6),curt=mat('curt','#f3c650',.8),brown=mat('brown','#7a4a2b',.5))
    # ---- table: planks run along x
    for i in range(6):
        box('plank%d'%i,(0,-4.9+1.62*i,-.2),(20,1.605,.4),M['table'],.05)
    box('apron',(0,3.6,-.9),(19,.3,1),M['table'])
    box('floor',(0,2,-10.5),(60,40,.4),M['floor'])
    # ---- counter + wall
    for i in range(8):
        box('door',(-14+4*i,7.1,-4.2),(3.8,.3,9.6),M['teal'],.1); box('panel',(-14+4*i,6.95,-3.9),(2.7,.15,8),M['teal'],.07)
        ball('knob',.16,(-12.7+4*i,6.75,-.3),M['yel'])
    box('cabinet',(0,9,-4.5),(40,3.6,10),M['teal'],0)
    box('ctop',(0,9,.9),(40,4.5,.45),M['top'],.1)
    wy=11.2; t=tiles(); wx0,wx1,wz0,wz1=-5.2,.9,2.6,9
    box('wl',((wx0-22)/2,wy,5),(22+wx0,.4,12),t,0); box('wr',((wx1+22)/2,wy,5),(22-wx1,.4,12),t,0)
    box('wb',((wx0+wx1)/2,wy,(wz0-1)/2),(wx1-wx0,.4,wz0+1),t,0); box('wt',((wx0+wx1)/2,wy,10),(wx1-wx0,.4,2),t,0)
    cx=(wx0+wx1)/2
    box('sill',(cx,wy-.3,wz0),(wx1-wx0+.8,1.1,.28),M['white'],.07)
    for x in(wx0,cx,wx1): box('fr',(x,wy-.1,5.8),(.28,.5,6.6),M['white'],.05)
    box('fr',(cx,wy-.1,6.1),(wx1-wx0,.35,.2),M['white'],.05)
    sky=bpy.data.materials.new('sky'); sky.use_nodes=True; nt=sky.node_tree; nt.nodes.clear()
    e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=lin('#6cc4fa'); e.inputs[1].default_value=2.2
    o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],o.inputs[0])
    box('sky',(-4,30,8),(70,.1,50),sky,0)
    hill=mat('hill','#7fc35a',.9,emit=.45); hill2=mat('hill2','#5ea84a',.9,emit=.4); cloud=mat('cloud','#ffffff',.9,emit=.7)
    ball('h1',9,(-11,25,-2.5),hill); ball('h2',10,(0,27,-4.2),hill2)
    for x,z,r in((-6,8.2,.8),(-5,8.5,1.1),(-3.9,8.2,.8)): ball('cl',r,(x,26,z),cloud,(1.2,.6,.8))
    # curtains
    for x0,x1 in((wx0-.5,wx0+1.1),(wx1-1.1,wx1+.5)):
        v=[];f=[];nx=60;nz=12
        for i in range(nx+1):
            for k in range(nz+1):
                u=i/nx; z=wz0+.45+7*k/nz
                v.append((x0+(x1-x0)*u, wy-.75+.13*math.sin(u*math.pi*9), z))
        for i in range(nx):
            for k in range(nz):
                q=i*(nz+1)+k; f.append((q,q+nz+1,q+nz+2,q+1))
        c=add('curtain',v,f,M['curt'],True,0); s=c.modifiers.new('s','SOLIDIFY'); s.thickness=.05
    # ---- counter props
    zt=1.13
    def plant(x,y,s=1):
        lathe('pot',[(0,0),(.5*s,0),(.66*s,.95*s),(.74*s,.95*s),(.74*s,1.15*s),(.62*s,1.15*s),(.6*s,1.0*s),(0,1.0*s)],(x,y,zt),M['pot'])
        for i in range(20):
            a=i*2.4; r=.2+.5*(i%5)/5; 
            l=ball('lf',.42*s,(x+r*math.cos(a)*s,y+r*math.sin(a)*s,zt+1.35*s+.9*s*(1-r)+.1*(i%3)),M['leaf'],(1,.5,.16),20)
            l.rotation_euler=(.3*math.sin(i),-.7+.5*(i%3),a)
    plant(1.9,9.6,1.0)
    # kettle
    lathe('kettle',[(0,0),(1.0,0),(1.1,.12),(1.05,.6),(.75,1.15),(.35,1.38),(0,1.42)],(4.3,9,zt),M['red'])
    ball('kk',.15,(4.3,9,zt+1.55),M['brown']); torus('kh',.72,.085,(4.3,9,zt+1.35),M['brown'],(math.pi/2,0,0))
    sp=lathe('spout',[(.24,0),(.13,.95),(.09,.95),(.18,0)],(3.45,9,zt+.5),M['red']); sp.rotation_euler=(0,-.75,0)
    # toaster
    box('toaster',(-6.8,9,zt+.85),(2.4,1.3,1.6),M['yel'],.35); box('slot',(-6.8,9,zt+1.66),(1.7,.3,.03),M['brown'],0)
    br=box('toast',(-6.8,9,zt+1.8),(1.35,.2,1.0),mat('bread','#dca25c',.9),.09)
    # jars
    for x,h,c in((6.5,1.9,'blue'),(7.75,1.5,'yel')):
        lathe('jar',[(0,0),(.55,0),(.6,.06),(.6,h-.06),(.55,h),(0,h)],(x,9.3,zt),M['white']); lathe('lid',[(0,0),(.64,0),(.64,.25),(.5,.32),(0,.32)],(x,9.3,zt+h),M[c])
    # ---- table props
    mx,my=-4.5,2.7
    lathe('mug',[(0,0),(.52,0),(.58,.06),(.6,1.2),(.57,1.24),(.53,1.2),(.5,.12),(0,.1)],(mx,my,.0),M['blue'])
    torus('handle',.32,.085,(mx-.68,my,.62),M['blue'],(math.pi/2,0,0))
    lathe('tea',[(0,0),(.525,0)],(mx,my,1.0),M['brown'],sub=0)
    bx,by=3.3,2.6
    lathe('bowl',[(0,.06),(.5,.06),(.5,0),(.62,0),(.66,.12),(1.1,.45),(1.35,.95),(1.3,1.0),(1.24,.95),(1.0,.52),(.55,.25),(0,.2)],(bx,by,0),M['white'])
    for x,y,z,k,s in((-.45,-.35,.8,'lemon',(1.22,1,1)),(.45,-.25,.82,'apple',(1,1,.92)),(.05,.5,.85,'lemon',(1,1.2,1)),(.05,0,1.35,'apple',(1,1,.92))):
        b=ball('fruit',.46,(bx+x,by+y,z),M[k],s); b.rotation_euler=(.2,.25*x,.5*x)
        if k=='apple': 
            st=lathe('st',[(.03,0),(.025,.25),(0,.25)],(bx+x,by+y,z+.38),M['brown'],12); st.rotation_euler=(.2,.2,0)

    # ---- the orange
    d=Vector((math.cos(ANG),math.sin(ANG),0)); axis=Vector((0,0,1)).cross(d).normalized()
    sq=bpy.data.objects.new('squash',None); col.objects.link(sq)
    seg=96;v=[];f=[];K=48
    prof=[]
    for k in range(K+1):
        th=math.pi*k/K; r=R*(1-.075*math.exp(-(th/.2)**2)-.04*math.exp(-((math.pi-th)/.16)**2))
        prof.append((max(1e-5,r*math.sin(th)),r*math.cos(th)))
    prof.reverse()
    og=lathe('orange',prof,(0,0,0),peel(),seg,1)
    # calyx star + stub + leaf, built on the +z pole
    top=R*.925; v=[(0,0,top+.03)]; P=10
    for i in range(P):
        a=2*math.pi*i/P; r=.125 if i%2==0 else .055
        v.append((r*math.cos(a),r*math.sin(a),top+(.022 if i%2==0 else .028)))
    st=add('star',v,[(0,1+i,1+(i+1)%P) for i in range(P)],M['stem'],True); so=st.modifiers.new('s','SOLIDIFY'); so.thickness=.03; so.offset=0
    sb=lathe('stub',[(.04,0),(.034,.07),(0,.075)],(0,0,top+.02),M['brown'],16)
    v=[];f=[];nl=12
    for i in range(nl+1):
        u=i/nl; w=.115*math.sin(math.pi*u**.8)
        x=.03+.4*u; z=top+.06+.13*math.sin(u*2.2)
        v+=[(x,-w,z+.025),(x,0,z),(x,w,z+.025)]
        if i<nl: q=3*i; f+=[(q,q+3,q+4,q+1),(q+1,q+4,q+5,q+2)]
    lf=add('oleaf',v,f,M['leaf'],True,2); so=lf.modifiers.new('s','SOLIDIFY'); so.thickness=.015
    og.parent=sq
    for c in(st,sb,lf): c.parent=og
    og.rotation_mode='QUATERNION'
    # stem pole sits ~35 deg off the spin axis, toward the camera
    pole=(-axis if axis.y>0 else axis); tilt=Quaternion(d,math.radians(-33)); 
    base=(tilt@pole).to_track_quat('Z','Y')
    og.location=(0,0,R)
    pq=None
    for f_ in range(0,N+2):
        s,z,a,vz=motion(f_)
        p=Vector((X0,.55,0))+d*s
        k=1+min(.14,abs(vz)*.011) if z>0 else 1
        for i,im in enumerate(IMP):
            amp=[.27,.19,.12,.07,.04,.02][i]
            if f_==im: k=1-amp
            if f_==im+1: k=1-amp*.25
        q=Quaternion(axis,a)@base
        if pq and pq.dot(q)<0: q.negate()
        pq=q
        sq.location=(p.x,p.y,z); sq.scale=(k**-.5,k**-.5,k); og.rotation_quaternion=q
        sq.keyframe_insert('location',frame=f_); sq.keyframe_insert('scale',frame=f_); og.keyframe_insert('rotation_quaternion',frame=f_)
    for o in(sq,og):
        ac=o.animation_data.action
        for la in ac.layers:
            for strip in la.strips:
                for cb in strip.channelbags:
                    for fc in cb.fcurves:
                        for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    # ---- light
    def area(name,loc,tgt,size,pw,c):
        L=bpy.data.lights.new(name,'AREA'); L.size=size; L.energy=pw; L.color=lin(c)[:3]
        o=bpy.data.objects.new(name,L); col.objects.link(o); o.location=loc
        o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
    area('key',(-5,-4,11),(0,.5,0),1.6,2900,'#fff0da')
    area('fill',(9,-9,6),(0,1,1),7,260,'#dbe9ff')
    area('back',(2,4,10),(-.5,9.5,2),6,1000,'#fff1da')
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value=lin('#dfeaf5'); bg.inputs[1].default_value=.3
    cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); col.objects.link(co); sc.camera=co
    co.location=(-.1,-11,2.9); tg=Vector((-.1,.5,1.55)); co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler()
    cam.lens=42; cam.dof.use_dof=True; cam.dof.focus_distance=11.3; cam.dof.aperture_fstop=.28
    r=sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=H; r.fps=FPS; sc.frame_start=1; sc.frame_end=N
    c=sc.cycles; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=3; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=4
    r.use_motion_blur=True; r.motion_blur_shutter=.25; r.use_persistent_data=True; r.image_settings.file_format='PNG'
    sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=-.8
    print('VT',sc.view_settings.view_transform,sc.view_settings.look)
    return sc
