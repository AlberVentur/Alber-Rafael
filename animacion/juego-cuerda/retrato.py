"""Imagen del personaje principal.  python retrato.py salida.png [porcentaje]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
from personajes import personaje
from decorado import decorado
sal = sys.argv[1]; pct = int(sys.argv[2]) if len(sys.argv) > 2 else 100
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def col(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EX, ACT = col('Decorado'), col('Publico'), col('Actores'); decorado(SET, EX)
G = grupo_contorno(6.0, .0125, 'Contorno actores')
p = personaje('Chico azul', dict(H=.42, shirt=('#0A39CD', '#062DA5', '#0D41DA'), hi='#3274FE', pants='#1B1F55', long=1, sleeve='long', collar='#3ECCD0', face='azul', shoe='#1D5FC4', zapa=1, w=(.185, 0), low=.02, hood=1, bandas=((.28, .022, .15, .42), (.60, .022, .15, .45), (.80, .022, .55, .85)), banda_torso=((.605, .008, .28, .55), (.63, .005, .32, .48))), ACT, G)
W, H, mm = 1600, 2000, 85; F = mm/36*W; psi = math.radians(37); D = 3.55
fw = Vector((-math.sin(psi), math.cos(psi), 0)); C = Vector((1.93, -3.56, .82)); pos = C+fw*D
p.start(0, (pos.x, pos.y), 37+10); H0 = p.H
p.key(0, abierta=0, chest=(0, 3, 0), head=(0, -6, 3), fL=(.05, -.03, 0), fR=(-.04, .02, 0),
      hR=((-.300, -.045, H0+.005), (.9, -.5, 0), (0, 0, 1)), eR=(-.3, 0, 0), hL=((.42, -.17, H0+.44), (1, .1, 0), (.15, 0, 1)), eL=(.45, -.25, -.4))
# mano izquierda abierta (saludo), derecha en la cintura: cada malla conserva solo su mano
import bmesh
for o, S_ in ((p.pu, 'L'), (p.ma, 'R')):
    o.animation_data_clear(); o.hide_render = o.hide_viewport = False; gi = o.vertex_groups['hand.'+S_].index
    bm = bmesh.new(); bm.from_mesh(o.data); dl = bm.verts.layers.deform.active; bmesh.ops.delete(bm, geom=[v for v in bm.verts if gi in v[dl]], context='VERTS'); bm.to_mesh(o.data); bm.free()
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
