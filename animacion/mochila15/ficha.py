"""Ficha de un personaje: cuerpo entero y caras.   ESTILO=2 HISTORIA=luna_prueba python ficha.py id salida.png"""
import sys, os
A = os.path.dirname(os.path.abspath(__file__)); [sys.path.insert(0, os.path.join(A, q)) for q in ('../juego-cuerda', '../mas-rapido', '.')]
import bpy; from cosas import *; import cosas
from elenco import *; from manos import manos_nuevas
quien, sal = sys.argv[1:3]; bpy.ops.wm.read_factory_settings(use_empty=True); base.MATS.clear(); sc = bpy.context.scene; col = bpy.data.collections.new('A'); sc.collection.children.link(col); G = grupo_contorno(6.0, .017, 'C', sombra=False)
VI = [('normal', {}, 0), ('normal', {}, 40), ('normal', {}, 180), ('pillo', dict(half=.6), 10), ('feliz', dict(open=1), 0), ('risa', dict(open=1, closed=1), 0), ('susto', dict(susto=1), 0), ('enojo', dict(angry=1, frown=.6), 0), ('duda', dict(flat=.8, half=.3), -15)]
p = manos_nuevas(personaje('Q', dict(cosas.PERS[quien][0]), col, G, 1)); H = p.H; p.start(0, (0, 0), 0); f_ = float(1100/36*80); G.nodes['px_por_distancia'].outputs[0].default_value = 5/f_ if 'px_por_distancia' in G.nodes else 0
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; so = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(so); so.rotation_euler = (math.radians(48), 0, math.radians(-38))
cd = bpy.data.cameras.new('K'); cam = bpy.data.objects.new('K', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 80; cam.rotation_euler = (pi/2, 0, 0); rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.eevee.taa_render_samples = 16
import numpy as np, cv2; O = []
for i, (n, c, g) in enumerate(VI):
    k = {'k_'+q: c.get(q, 0) for q in ('half', 'closed', 'slit', 'open', 'flat', 'frown', 'angry', 'susto', 'pena', 'lagr')}
    p.ar.rotation_euler = (0, 0, math.radians(g)); p.ar.keyframe_insert('rotation_euler', frame=i+1); p.key(i+1, fL=(.05, -.02, 0), fR=(-.04, .01, 0), hR=((-.32, -.02, H-.05), (-.6, .78, 0), (-.18, 0, -1)), hL=((.32, -.02, H-.05), (-.6, -.78, 0), (.18, 0, -1)), **k); sc.frame_set(i+1)
    ent = i < 3; rd.resolution_x, rd.resolution_y = (760, 1100) if ent else (760, 620); cam.location = (0, -5.2 if ent else -3.4, H+.29 if ent else H+.70); cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36*760/1100; rd.filepath = f'{sal}.{i}.png'; bpy.ops.render.render(write_still=True); a = cv2.imread(rd.filepath, -1).astype(float); al = a[..., 3:]/255; O.append((a[..., :3]*al+np.array([214, 233, 246.])*(1-al)).astype('uint8')); os.remove(rd.filepath)
cv2.imwrite(sal, np.vstack([np.hstack(O[:3]), np.hstack(O[3:6]), np.hstack(O[6:9])]))
