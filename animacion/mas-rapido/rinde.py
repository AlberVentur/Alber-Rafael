"""python rinde.py carpeta capa i n [porciento] [a,b,c | a-b/paso]   dibuja una capa de carpeta/escena.blend (p protagonistas, c publico, f decorado en cuadros clave + profundidad); reparte y retoma"""
import bpy, sys, os, time, json
sal, cual, I_, N_ = os.path.abspath(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); pct = int(sys.argv[5]) if len(sys.argv) > 5 else 100; A_ = sys.argv[6] if len(sys.argv) > 6 else ''; t0 = time.time()
bpy.ops.wm.open_mainfile(filepath=sal+'/escena.blend'); sc = bpy.context.scene; rd = sc.render; vl = sc.view_layers[0]; J = json.load(open(sal+'/datos.json')); im = rd.image_settings
for n, k in (('Decorado', 'f'), ('Publico', 'c'), ('Actores', 'p')):   # lo que no se dibuja en esta capa ni se carga
    if k != cual: [bpy.data.objects.remove(o) for o in list(bpy.data.collections[n].objects)]
if cual == 'c' or os.environ.get('SUB'): [setattr(m, 'levels', int(os.environ.get('SUB', 0))) or setattr(m, 'render_levels', int(os.environ.get('SUB', 0))) for o in sc.objects for m in o.modifiers if m.type == 'SUBSURF']
rd.film_transparent = cual != 'f'; im.color_mode = 'RGBA' if cual != 'f' else 'RGB'; im.compression = 5; vl.samples = 1 if cual != 'f' else 4; rd.resolution_percentage = pct; os.makedirs(sal+'/c', exist_ok=True)
if not A_: L = J['claves'] if cual == 'f' else list(range(J['NF']))
elif '-' in A_: q, pa = (A_.split('/')+['1'])[:2]; a, b = map(int, q.split('-')); L = list(range(a, b, int(pa)))
else: L = [int(x) for x in A_.split(',')]
if cual == 'f' and A_: L = [f for f in J['claves'] if any(f <= x and x-f < 40 or f > x and f-x < 40 for x in L)]
def tira(o): rd.filepath = o+f'.{I_}'+os.path.splitext(o)[1]; bpy.ops.render.render(write_still=True); os.rename(rd.filepath, o)
if cual != 'f':
    ee = sc.eevee; ee.gi_cubemap_resolution = '128'; ee.gi_irradiance_pool_size = '16'; ee.volumetric_tile_size = '16'; ee.use_fast_gi = False; ee.shadow_pool_size = '32'
print('abierta', round(time.time()-t0, 1), flush=True); L = L[I_::N_]
for f in L:
    o = f'{sal}/c/{cual}{f:04d}.png'
    if os.path.exists(o) and not A_: continue
    t0 = time.time(); sc.frame_set(f); tira(o); print(cual, f, round(time.time()-t0, 1), 'MB', int(open('/proc/self/statm').read().split()[1])//256, flush=True)
if cual == 'f':   # profundidad (distancia a lo largo del eje de la camara)
    m = bpy.data.materials.new('Z'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); a = t.nodes.new('ShaderNodeCameraData'); e = t.nodes.new('ShaderNodeEmission'); q = t.nodes.new('ShaderNodeOutputMaterial'); c = t.nodes.new('ShaderNodeCombineXYZ'); [t.links.new(a.outputs['View Z Depth'], c.inputs[i]) for i in range(3)]; t.links.new(c.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], q.inputs[0])
    vl.material_override = m; vl.samples = 1; sc.view_settings.view_transform = 'Raw'; im.file_format = 'OPEN_EXR'; im.color_depth = '32'; im.color_mode = 'RGB'; rd.resolution_percentage = 50; sc.eevee.use_shadows = False; sc.world = None
    for f in L:
        o = f'{sal}/c/z{f:04d}.exr'
        if not os.path.exists(o) or A_: sc.frame_set(f); tira(o)
print('FIN', flush=True)
