"""Hoja de manos: la misma mano en varias poses, de cerca.   ESTILO=2 python prueba_manos.py salida.png"""
import sys
from elenco import *
from manos import manos_nuevas
sc, col = escena_vacia(); G = grupo_contorno(6, .017, 'C', sombra=False)
sp = dict(H=.46, shirt=('#0F4FE8', '#0A36B8', '#2A6BFF'), pants='#22336E', long=1, sudadera='#35D3DC', face='azul', shoe='#1D5FC4', zapa=1, w=(.178, 0), blanca=1)
P = [((0, 0, 0, 0), (1, 0, 0)), ((0, 0, 0, 0), (-1, 0, 0)), ((0, 0, 0, 0), (.3, 1, 0)), ((0, .5, .3, 0), (.6, .7, 0)), ((0, 1, 0, 0), (1, .3, 0)), ((1, 0, 0, 0), (1, 0, 0)), ((1, 0, 0, 0), (-1, .3, 0)), ((.55, 0, 0, 0), (.8, .5, 0)), ((0, 0, 0, 1), (-1, 0, 0)), ((0, .6, .2, 0), (0, 0, 0))]
for i, (m, x) in enumerate(P):
    p = manos_nuevas(personaje(f'P{i}', sp, col, G, 1)); H = p.H; p.start(0, (i*1.0, 0), 0)
    if any(x): p.key(0, hR=((-.33, -.25, H+.40), x, (-.12, 0, 1)), mR=m, hL=((.33, -.25, H+.40), (x[0], -x[1], 0), (.12, 0, 1)), mL=m)
    else: p.key(0, hR=((-.245, -.03, H-.02), (-.55, .85, 0), (-.1, -.05, -1)), mR=m, hL=((.245, -.03, H-.02), (-.55, -.85, 0), (.1, -.05, -1)), mL=m)
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cam.rotation_euler = (pi/2, 0, 0)
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(sol); a = math.radians(-38); sol.rotation_mode = 'QUATERNION'; sol.rotation_quaternion = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70)).to_track_quat('-Z', 'Y')
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'Standard'; sc.view_layers[0].samples = 4; rd.resolution_x, rd.resolution_y = 4600, 560; w_ = bpy.data.worlds.new('w'); sc.world = w_; w_.color = (.35, .25, .15)
import cv2, numpy as np; X = []
for r in (0, 5):
    cam.location = (r+2, -9, H+.44); cd.lens = 36*9/5; G.nodes['px_por_distancia'].outputs[0].default_value = .0095/9; rd.filepath = sys.argv[1]; bpy.ops.render.render(write_still=True); X.append(cv2.imread(sys.argv[1]))
cv2.imwrite(sys.argv[1], np.vstack([np.hstack([x[:, 0:400], x[:, 700:1300], x[:, 1600:2250], x[:, 2550:3150], x[:, 3450:4100]]) for x in X]))
