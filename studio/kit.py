"""Use Otto and the kitchen in any shot.   o=load_otto();  face(o,'happy');  arm(o,'L',target);  look(...);  render(...)"""
import bpy, math, os, sys
from mathutils import Vector, Matrix, Quaternion
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from core import lin
FACES=['happy','surprised','scared','sleepy','sneeze']
def _append(blend,cols):
    with bpy.data.libraries.load(os.path.join(HERE,blend)) as (a,b): b.collections=[c for c in a.collections if c in cols]
    for c in b.collections: bpy.context.scene.collection.children.link(c)
def load_otto(loc=(0,0,0),turn=0): return load_hero('Otto',loc,turn)
def load_hero(name,loc=(0,0,0),turn=0):
    _append(name.lower()+'.blend',[name]); o=next(x for x in bpy.data.objects if x.name.startswith(name+'Rig')); o.location=loc; o.rotation_euler=(0,0,math.radians(turn)); stand(o); return o
def load_kitchen(): _append('kitchen.blend',['Kitchen_Room','Kitchen_Props','Kitchen_Light']); bpy.context.scene.world=bpy.context.scene.world or bpy.data.worlds.new('w')
def _set(o,k,v,frame): 
    o[k]=float(v)
    if frame is not None: o.keyframe_insert(f'["{k}"]',frame=frame)
def face(o,name='calm',amount=1,blink=0,look=(0,0),frame=None):
    for f in FACES: _set(o,f,amount if f==name else 0,frame)
    _set(o,'blink',blink,frame); _set(o,'look_x',look[0],frame); _set(o,'look_z',look[1],frame); o.update_tag(); bpy.context.view_layer.update()
def point(o,bone,d,twist=0,frame=None):
    """aim a bone along direction d (Otto's own space: he faces -Y, his left is +X)"""
    bpy.context.view_layer.update(); pb=o.pose.bones[bone]; d=Vector(d).normalized(); rest=pb.bone.matrix_local.to_3x3()
    if pb.parent: rest=pb.parent.matrix.to_3x3()@pb.parent.bone.matrix_local.to_3x3().inverted()@rest
    M=Quaternion(d,math.radians(twist)).to_matrix()@rest.col[1].normalized().rotation_difference(d).to_matrix()@rest
    pb.rotation_mode='QUATERNION'; pb.matrix=Matrix.Translation(pb.head)@M.to_4x4(); pb.location=(0,0,0) if pb.parent else pb.location; bpy.context.view_layer.update()
    if frame is not None: pb.keyframe_insert('rotation_quaternion',frame=frame)
def _two(o,a,b,end,target,pole,frame):
    bpy.context.view_layer.update(); A=o.pose.bones[a]; S=A.head.copy(); l1=A.bone.length; l2=o.pose.bones[b].bone.length
    v=Vector(target)-S; D=min(max(v.length,abs(l1-l2)+.01),l1+l2-.002); u=v.normalized(); p=Vector(pole); p=(p-u*p.dot(u)).normalized()
    c=(l1*l1+D*D-l2*l2)/(2*l1*D); E=S+u*l1*c+p*l1*math.sqrt(max(0,1-c*c)); point(o,a,E-S,0,frame); point(o,b,S+u*D-E,0,frame)
def arm(o,s,target,pole=None,hand=None,twist=0,frame=None):
    """put the wrist at target; elbow bends toward pole; hand = finger direction"""
    k=1 if s=='L' else -1; _two(o,'upperarm.'+s,'forearm.'+s,None,target,pole or (k*.6,.6,-.5),frame)
    f=o.pose.bones['forearm.'+s]; point(o,'hand.'+s,hand or (f.tail-f.head),twist,frame)
def leg(o,s,target,pole=(0,-1,0),foot=None,frame=None):
    _two(o,'thigh.'+s,'shin.'+s,None,target,pole,frame); point(o,'foot.'+s,foot or o.pose.bones['foot.'+s].bone.vector,0,frame)
def fingers(o,s,curl=25,thumb=10,frame=None):
    c=curl if hasattr(curl,'__len__') else [curl]*3
    for n,a in [(f'f{i}{x}.{s}',c[i]) for i in range(3) for x in'ab']+[(f'th{x}.{s}',thumb) for x in'ab']:
        pb=o.pose.bones[n]; pb.rotation_mode='XYZ'; pb.rotation_euler=(-math.radians(a),0,0)
        if frame is not None: pb.keyframe_insert('rotation_euler',frame=frame)
def turn(o,bone,x=0,y=0,z=0,frame=None):
    """nod / lean(x), twist (y), tilt (z) in degrees"""
    pb=o.pose.bones[bone]; pb.rotation_mode='XYZ'; pb.rotation_euler=[math.radians(v) for v in(x,y,z)]; bpy.context.view_layer.update()
    if frame is not None: pb.keyframe_insert('rotation_euler',frame=frame)
def stand(o):
    for s,k in(('L',1),('R',-1)):
        arm(o,s,(k*.335,-.045,.615),(k*.8,.5,0),(k*.10,-.12,-1),twist=k*25); fingers(o,s,18,8)
def line(o,w=.0095): o['line']=w; o.update_tag()
def light(o,d=(-.52,.42,-.74),tint=(1,1,1)):
    """d: where the light comes from, seen by the camera (x right, y up, -z toward camera)"""
    v=Vector(d).normalized()
    for m in bpy.data.materials:
        if m.node_tree:
            n=m.node_tree.nodes
            if 'LIGHT' in n:
                for i in range(3): n['LIGHT'].inputs[i].default_value=v[i]
            if 'TINT' in n: n['TINT'].outputs[0].default_value=(*tint,1)
def camera(loc,target,lens=50,focus=None,fstop=None):
    s=bpy.context.scene; c=s.camera or bpy.data.objects.new('Cam',bpy.data.cameras.new('Cam'))
    if not s.camera: s.collection.objects.link(c); s.camera=c
    c.location=loc; c.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.data.lens=lens; c.data.clip_start=.02
    c.data.dof.use_dof=fstop is not None
    if fstop: c.data.dof.aperture_fstop=fstop; c.data.dof.focus_distance=focus or (Vector(target)-Vector(loc)).length
    return c
def setup(w=1280,h=720,samples=48):
    s=bpy.context.scene; r=s.render; r.engine='CYCLES'; r.resolution_x=w; r.resolution_y=h; r.fps=24; c=s.cycles
    c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=2
    c.transparent_max_bounces=32; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=4; r.use_persistent_data=True; r.image_settings.file_format='PNG'
    s.view_settings.view_transform='Standard'; s.view_settings.look='None'
def backdrop(c='#efe0c8'):
    s=bpy.context.scene; w=s.world or bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree.nodes; b=n.get('Background') or n.new('ShaderNodeBackground'); b.inputs[0].default_value=lin(c); b.inputs[1].default_value=1
def render(path): bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
