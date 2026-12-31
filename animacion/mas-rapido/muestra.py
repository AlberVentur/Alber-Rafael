"""python muestra.py carpeta...   dos cuadros pequenos por plano (todo junto, sin montaje) -> carpeta/mu/"""
import bpy, sys, json, os
for sal in sys.argv[1:]:
    if os.path.exists(sal+'/mu/ok'): continue
    bpy.ops.wm.open_mainfile(filepath=sal+'/escena.blend'); sc = bpy.context.scene; rd = sc.render; J = json.load(open(sal+'/datos.json')); I = J['INI']; sc.view_layers[0].samples = 1; rd.resolution_percentage = 22; rd.image_settings.file_format = 'JPEG'; os.makedirs(sal+'/mu', exist_ok=True)
    [setattr(m, 'levels', 0) or setattr(m, 'render_levels', 0) for o in sc.objects for m in o.modifiers if m.type == 'SUBSURF']
    for a, b in zip(I, I[1:]):
        for k in (.3, .82): f = int(a+(b-a)*k); sc.frame_set(f); rd.filepath = f'{sal}/mu/{f:04d}.jpg'; bpy.ops.render.render(write_still=True)
    open(sal+'/mu/ok', 'w').write('')
    print('OK', sal, flush=True)
