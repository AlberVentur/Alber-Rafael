# modes: plate | frames a,b,c | full f
import sys,time,bpy,math,os
import numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
import scene
B=os.path.dirname(os.path.abspath(__file__))+'/'; W,H=1280,720
mode=sys.argv[1]
def load(p):
    im=bpy.data.images.load(p,check_existing=False); im.colorspace_settings.name='Non-Color'
    a=np.empty(W*H*4,np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im); return a.reshape(H,W,4)[:,:,:3].copy()
def save(a,p):
    im=bpy.data.images.new('o',W,H); im.colorspace_settings.name='Non-Color'
    a=np.dstack([np.clip(a,0,1),np.ones((H,W),np.float32)]).astype(np.float32); im.pixels.foreach_set(a.ravel()); im.filepath_raw=p; im.file_format='PNG'; im.save(); bpy.data.images.remove(im)
if mode=='plate':
    sc=scene.build(W,H,80); sc.frame_set(1)
    for n in('orange','oleaf','star','stub'): bpy.data.objects[n].hide_render=True
    sc.render.filepath=B+'plate.png'; bpy.ops.render.render(write_still=True); sys.exit()
fs=eval(sys.argv[2]); sc=scene.build(W,H,32); os.makedirs(B+'f',exist_ok=True)
if mode=='full':
    sc.frame_set(fs[0]); sc.render.filepath=B+'full.png'; t=time.time(); bpy.ops.render.render(write_still=True); print('FULL',time.time()-t); sys.exit()
plate=load(B+'plate.png'); L=Vector((-5,-4,11)); R=scene.R; cam=sc.camera
for f in fs:
    out=B+f'f/{f:04d}.png'
    t=time.time(); sc.frame_set(f)
    pts=[]; rects=[]
    for g in(f-.3,f,f+.3):
        sc.frame_set(int(math.floor(g)),subframe=g-math.floor(g)); p=sc.objects['squash'].matrix_world.translation.copy()
        c=p+Vector((0,0,R)); q=L+(c-L)*(L.z/(L.z-c.z))
        for a in range(0,360,20):
            u=Vector((math.cos(math.radians(a)),math.sin(math.radians(a)),0))
            pts+=[(c+u*R*1.25+Vector((0,0,k*R*1.25))) for k in(-.8,0,1)]+[q+u*R*1.25*(L.z/(L.z-c.z))*1.15]
            pts.append(Vector((p.x,p.y,0))+u*R*1.3)
    sc.frame_set(f); co=[w2c(sc,cam,p) for p in pts]
    m=36; x0=max(0,int(min(c.x for c in co)*W)-m); x1=min(W,int(max(c.x for c in co)*W)+m); y0=max(0,int(min(c.y for c in co)*H)-m); y1=min(H,int(max(c.y for c in co)*H)+m)
    r=sc.render; r.use_border=True; r.use_crop_to_border=False
    r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=x0/W,x1/W,y0/H,y1/H
    r.filepath=B+'crop.png'; bpy.ops.render.render(write_still=True); a=load(B+'crop.png')
    yy,xx=np.mgrid[0:H,0:W]; inf=9999
    d=np.minimum.reduce([xx-x0-2 if x0>0 else xx*0+inf, x1-3-xx if x1<W else xx*0+inf, yy-y0-2 if y0>0 else yy*0+inf, y1-3-yy if y1<H else yy*0+inf])
    k=np.clip(d/28,0,1)[...,None]; k=k*k*(3-2*k)
    save(plate*(1-k)+a*k,out); print('TIME',f,(x1-x0,y1-y0),round(time.time()-t,1),flush=True)
