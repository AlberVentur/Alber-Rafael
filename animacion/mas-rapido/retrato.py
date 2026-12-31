"""Imagen del personaje principal con su traje.   ESTILO=2  python retrato.py salida.png [porcentaje]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from elenco import *
from manos import manos_nuevas
from decorado import decorado
sal = sys.argv[1]; pct = int(sys.argv[2]) if len(sys.argv) > 2 else 100
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def col(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EX, ACT = col('Decorado'), col('Publico'), col('Actores'); decorado(SET, EX)
G = grupo_contorno(6.0, .017, 'Contorno actores')
p = manos_nuevas(personaje('Chico azul', dict(HEROE), ACT, G, 2))
W, H, mm = 1600, 2000, 85; F = mm/36*W; psi = math.radians(37); D = 3.55
fw = Vector((-math.sin(psi), math.cos(psi), 0)); C = Vector((1.93, -3.56, .82)); pos = C+fw*D
p.start(0, (pos.x, pos.y), 37+10); H0 = p.H
p.key(0, chest=(0, 3, 0), head=(0, -6, 3), fL=(.05, -.03, 0), fR=(-.04, .02, 0), hR=((-.270, -.04, H0-.070), (-.62, .78, 0), (-.18, 0, -1)), mR=(0, .5, 0, 0), hL=((.42, -.17, H0+.44), (1, .1, 0), (.18, 0, 1)), mL=(0, 0, 0, 0))
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); sc.collection.objects.link(cam); sc.camera = cam
cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = mm; cd.clip_end = 400; cam.location = C; cam.rotation_euler = (pi/2, 0, psi); cd.shift_y = -.045
for n, v in (('px_por_distancia', 7.5/F), ('sombra_x', -math.sin(psi+.9)*.75), ('sombra_y', math.cos(psi+.9)*.75)): G.nodes[n].outputs[0].default_value = v
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(sol)
a = psi+math.radians(-38); sol.rotation_mode = 'QUATERNION'; sol.rotation_quaternion = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70)).to_track_quat('-Z', 'Y')
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.resolution_x, rd.resolution_y, rd.resolution_percentage = W, H, pct; rd.film_transparent = True; sc.view_settings.view_transform = 'Standard'
vf = sc.view_layers[0]; vf.name = 'Fondo'; vp = sc.view_layers.new('Personajes'); vf.layer_collection.children['Actores'].exclude = True; vp.layer_collection.children['Decorado'].exclude = True; vf.samples = 12; vp.samples = 24
ng = bpy.data.node_groups.new('Composicion', 'CompositorNodeTree'); sc.compositing_node_group = ng; ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); N = ng.nodes
rf = N.new('CompositorNodeRLayers'); rf.layer = 'Fondo'; rp = N.new('CompositorNodeRLayers'); rp.layer = 'Personajes'; bl = N.new('CompositorNodeBlur'); bl.inputs['Size'].default_value = (6*pct/100,)*2; ao = N.new('CompositorNodeAlphaOver'); go = N.new('NodeGroupOutput')
for x, y in ((rf.outputs['Image'], bl.inputs[0]), (bl.outputs[0], ao.inputs['Background']), (rp.outputs['Image'], ao.inputs['Foreground']), (ao.outputs[0], go.inputs[0])): ng.links.new(x, y)
rd.image_settings.file_format = 'PNG'; rd.filepath = os.path.abspath(sal); bpy.ops.render.render(write_still=True)
