import sys,os;sys.path.insert(0,os.path.dirname(__file__));import bpy
bpy.ops.wm.read_factory_settings(use_empty=True)
from sanson import *
D='/tmp/claude-0/s/647673753828/scratchpad/sanson'
rig,tr=sansón(D+'/mh')
for s,x in(('L',1),('R',-1)):apunta(rig,'upperarm01.'+s,(x,-.1,.0));apunta(rig,'upperarm02.'+s,(x,-.1,.0));apunta(rig,'lowerarm01.'+s,(x,-.15,.05));apunta(rig,'lowerarm02.'+s,(x,-.15,.05));apunta(rig,'wrist.'+s,(x*.2,-.1,1))
hb=rig.pose.bones['head']
for o,p in tr:o.location=p
sc=bpy.context.scene;w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.06,.08,1)
def luz(p,e,c,s=1):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.color=c;l.size=s;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(V((0,0,1.2))-V(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
luz((-2.5,-3,2.6),150,(1,.55,.28));luz((2.5,2.5,3),260,(1,.4,.15));luz((-2.5,2.5,2.5),200,(.5,.5,1))
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=True;sc.cycles.max_bounces=3;sc.cycles.transparent_max_bounces=12;sc.view_settings.view_transform='AgX'
sc.render.resolution_x,sc.render.resolution_y=540,720
for n,p,t,l in(('a',(0,-3.6,1.15),(0,0,1.0),36),('b',(.35,-1.25,1.72),(0,0,1.62),42),('c',(2.4,-1.6,1.6),(0,0,1.4),50)):
    co.location=p;co.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler();c.lens=l;sc.render.filepath=f'{D}/pr_{n}.png';bpy.ops.render.render(write_still=True)
