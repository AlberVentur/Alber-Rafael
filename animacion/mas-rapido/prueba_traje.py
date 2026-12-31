"""El protagonista de frente, de lado y de espaldas.   ESTILO=2 python prueba_traje.py salida.png"""
import sys
from elenco import *
from manos import manos_nuevas
sc, col = escena_vacia(); G = grupo_contorno(6, .017, 'C', sombra=False)
for i, g in enumerate((0, 38, 180, -80)):
    p = manos_nuevas(personaje(f'P{i}', dict(HEROE), col, G, 1)); H = p.H; p.start(0, (i*1.0, 0), g)
    p.key(0, hR=((-.265, -.03, H-.075), (-.62, .78, 0), (-.2, 0, -1)), mR=(0, .5, 0, 0), hL=((.42, -.16, H+.44), (.9, -.1, 0), (.25, 0, 1)), mL=(0, 0, 0, 0), head=(0, 0, 0))
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cam.rotation_euler = (pi/2, 0, 0); cam.location = (1.5, -9, H+.27); cd.lens = 36*9/4.1; G.nodes['px_por_distancia'].outputs[0].default_value = .0095/9
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(sol); a = math.radians(-38); sol.rotation_mode = 'QUATERNION'; sol.rotation_quaternion = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70)).to_track_quat('-Z', 'Y')
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'Standard'; sc.view_layers[0].samples = 6; rd.resolution_x, rd.resolution_y = 2560, 1000; w_ = bpy.data.worlds.new('w'); sc.world = w_; w_.color = (.45, .33, .22); rd.filepath = sys.argv[1]; bpy.ops.render.render(write_still=True)
