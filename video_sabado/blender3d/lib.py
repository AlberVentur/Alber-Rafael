"""
Utilidades de Blender (API de datos, sin operadores) para construir escenas:
primitivas, materiales procedurales, luces, cámara y animación.
Se ejecuta DENTRO de Blender (bpy).
"""
import math

import bmesh
import bpy
from mathutils import Vector

SCN = None


def reset_scene():
    """Vacía la escena por defecto y la deja lista para construir un plano."""
    global SCN
    SCN = bpy.context.scene
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    _MATS.clear()
    return SCN


def link(obj, parent=None):
    SCN.collection.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


# ------------------------------------------------------------------ materiales
_MATS = {}


def _bsdf_set(b, name, value):
    aliases = {"Specular": ["Specular IOR Level", "Specular"],
               "Emission": ["Emission Color", "Emission"]}
    for n in aliases.get(name, [name]):
        if n in b.inputs:
            b.inputs[n].default_value = value
            return


def rgb(h, a=1.0):
    """'#rrggbb' (sRGB) -> RGBA lineal para Blender."""
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*lin, a)


def mat(color, rough=0.55, spec=0.35, metal=0.0, emit=0.0, coat=0.0, name=None):
    key = name or f"{color}_{rough}_{spec}_{metal}_{emit}_{coat}"
    if key in _MATS:
        return _MATS[key]
    m = bpy.data.materials.new(key)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = rgb(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    _bsdf_set(b, "Specular", spec)
    if coat:
        _bsdf_set(b, "Coat Weight", coat)
    if emit:
        _bsdf_set(b, "Emission", rgb(color))
        _bsdf_set(b, "Emission Strength", emit)
    _MATS[key] = m
    return m


def _proc(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    mapn = nt.nodes.new("ShaderNodeMapping")
    nt.links.new(coord.outputs["Object"], mapn.inputs["Vector"])
    return m, nt, b, mapn


def mat_planks(c1="#b98352", c2="#a9744a", mortar="#7d5534", scale=(1, 1, 1), plank=0.32, length=1.6):
    """Suelo de madera: Brick Texture como tablones + veta con ruido."""
    key = f"planks{c1}{scale}"
    if key in _MATS:
        return _MATS[key]
    m, nt, b, mp = _proc(key)
    mp.inputs["Scale"].default_value = scale
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = 0.37
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Color1"].default_value = rgb(c1)
    br.inputs["Color2"].default_value = rgb(c2)
    br.inputs["Mortar"].default_value = rgb(mortar)
    br.inputs["Mortar Size"].default_value = 0.008
    br.inputs["Brick Width"].default_value = length
    br.inputs["Row Height"].default_value = plank
    br.inputs["Bias"].default_value = 0.0
    nt.links.new(mp.outputs["Vector"], br.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 3.0
    nz.inputs["Detail"].default_value = 6.0
    sep = nt.nodes.new("ShaderNodeMapping")
    sep.inputs["Scale"].default_value = (0.6, 14, 1)
    nt.links.new(mp.outputs["Vector"], sep.inputs["Vector"])
    nt.links.new(sep.outputs["Vector"], nz.inputs["Vector"])
    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs["Fac"].default_value = 0.25
    nt.links.new(br.outputs["Color"], mix.inputs["Color1"])
    nt.links.new(nz.outputs["Color"], mix.inputs["Color2"])
    nt.links.new(mix.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.42
    _bsdf_set(b, "Specular", 0.45)
    _MATS[key] = m
    return m


def mat_tiles(color="#f7f8fb", grout="#c9ced8", w=0.3, h=0.14):
    """Azulejo tipo metro (pared del baño) con brillo."""
    key = f"tiles{color}{w}{h}"
    if key in _MATS:
        return _MATS[key]
    m, nt, b, mp = _proc(key)
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = 0.5
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Color1"].default_value = rgb(color)
    br.inputs["Color2"].default_value = rgb(color)
    br.inputs["Mortar"].default_value = rgb(grout)
    br.inputs["Mortar Size"].default_value = 0.006
    br.inputs["Brick Width"].default_value = w
    br.inputs["Row Height"].default_value = h
    nt.links.new(mp.outputs["Vector"], br.inputs["Vector"])
    nt.links.new(br.outputs["Color"], b.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.4
    nt.links.new(br.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = 0.18
    _bsdf_set(b, "Specular", 0.6)
    _MATS[key] = m
    return m


def mat_textured(color, rough=0.7, bump=0.15, scale=40.0, name=None):
    """Color liso con relieve sutil de ruido (tela, pared, alfombra)."""
    key = name or f"tex{color}{rough}{bump}{scale}"
    if key in _MATS:
        return _MATS[key]
    m, nt, b, mp = _proc(key)
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = scale
    nz.inputs["Detail"].default_value = 8
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = bump
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Base Color"].default_value = rgb(color)
    b.inputs["Roughness"].default_value = rough
    _bsdf_set(b, "Specular", 0.25)
    _MATS[key] = m
    return m


def mat_hair(color="#a8774a"):
    """Pelo rizado: relieve fuerte con Voronoi para simular rizos."""
    key = f"hair{color}"
    if key in _MATS:
        return _MATS[key]
    m, nt, b, mp = _proc(key)
    vo = nt.nodes.new("ShaderNodeTexVoronoi")
    vo.feature = "DISTANCE_TO_EDGE" if hasattr(vo, "feature") else vo.feature
    vo.inputs["Scale"].default_value = 28.0
    nt.links.new(mp.outputs["Vector"], vo.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.9
    bp.inputs["Distance"].default_value = 0.02
    nt.links.new(vo.outputs["Distance"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = rgb("#6e4a2c")
    ramp.color_ramp.elements[1].color = rgb(color)
    ramp.color_ramp.elements[1].position = 0.35
    nt.links.new(vo.outputs["Distance"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.75
    _MATS[key] = m
    return m


def mat_image(path, emit=1.0):
    key = f"img{path}"
    if key in _MATS:
        return _MATS[key]
    m = bpy.data.materials.new(key)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path)
    nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    _bsdf_set(b, "Emission", (1, 1, 1, 1))
    for n in ("Emission Color", "Emission"):
        if n in b.inputs:
            nt.links.new(tex.outputs["Color"], b.inputs[n])
            break
    _bsdf_set(b, "Emission Strength", emit)
    b.inputs["Roughness"].default_value = 0.15
    _MATS[key] = m
    return m


# ------------------------------------------------------------------ primitivas
def _obj(name, bm, material, loc, rot, scale, parent, smooth):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if smooth:
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if material:
        me.materials.append(material)
    o = bpy.data.objects.new(name, me)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = scale
    return link(o, parent)


def box(name, size, loc=(0, 0, 0), material=None, bevel=0.0, rot=(0, 0, 0), parent=None, segs=3):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    o = _obj(name, bm, material, loc, rot, (1, 1, 1), parent, False)
    if bevel:
        md = o.modifiers.new("bevel", "BEVEL")
        md.width = bevel
        md.segments = segs
        md.limit_method = "NONE"
        if hasattr(o.data, "use_auto_smooth"):
            o.data.use_auto_smooth = True
            o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons))
            md.harden_normals = True
    return o


def sphere(name, r, loc=(0, 0, 0), material=None, scale=(1, 1, 1), parent=None, segs=40, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=segs // 2, radius=r)
    return _obj(name, bm, material, loc, rot, scale, parent, True)


def ico(name, r, loc=(0, 0, 0), material=None, subdiv=2, scale=(1, 1, 1), parent=None, smooth=False):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=r)
    return _obj(name, bm, material, loc, (0, 0, 0), scale, parent, smooth)


def cyl(name, r, depth, loc=(0, 0, 0), material=None, rot=(0, 0, 0), parent=None, r2=None,
        verts=32, offset_z=0.0, smooth=True):
    """Cilindro/cono a lo largo de Z local; offset_z desplaza la malla (pivote)."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts,
                          radius1=r, radius2=r if r2 is None else r2, depth=depth)
    if offset_z:
        for v in bm.verts:
            v.co.z += offset_z
    return _obj(name, bm, material, loc, rot, (1, 1, 1), parent, smooth)


def plane(name, sx, sy, loc=(0, 0, 0), material=None, rot=(0, 0, 0), parent=None):
    bm = bmesh.new()
    bm.loops.layers.uv.new("UVMap")
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5, calc_uvs=True)
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
    return _obj(name, bm, material, loc, rot, (1, 1, 1), parent, False)


def tube(name, pts, radius, material, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    """Tubo a lo largo de una polilínea (arcos de ojos, cuadro de bici...)."""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 4
    cu.use_fill_caps = True
    sp = cu.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for p, c in zip(sp.points, pts):
        p.co = (*c, 1)
    cu.materials.append(material)
    o = bpy.data.objects.new(name, cu)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return link(o, parent)


def arc_pts(rx, rz, a0, a1, n=16, y=0.0):
    return [(rx * math.cos(math.radians(a0 + (a1 - a0) * i / (n - 1))), y,
             rz * math.sin(math.radians(a0 + (a1 - a0) * i / (n - 1)))) for i in range(n)]


def text3d(name, body, size, loc, material, extrude=0.03, rot=(90, 0, 0)):
    import os
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body
    for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
              "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"):
        if os.path.exists(f):
            cu.font = bpy.data.fonts.load(f)
            break
    cu.size = size
    cu.extrude = extrude
    cu.bevel_depth = 0.006
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    cu.materials.append(material)
    o = bpy.data.objects.new(name, cu)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return link(o)


def empty(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, None)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return link(o, parent)


# ------------------------------------------------------------------ luces / mundo
def light(name, kind, loc, energy, color="#ffffff", size=1.0, rot=(0, 0, 0), angle=None):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = rgb(color)[:3]
    if kind == "AREA":
        ld.size = size
    elif kind in ("POINT", "SPOT"):
        ld.shadow_soft_size = size
    elif kind == "SUN":
        ld.angle = math.radians(angle or 8)
    o = bpy.data.objects.new(name, ld)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return link(o)


def world(color="#dfe9f5", strength=0.8):
    w = bpy.data.worlds.new("world")
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = rgb(color)
    bg.inputs["Strength"].default_value = strength
    SCN.world = w


def render_settings(width, height, fps, samples=24, ssr=True, shadow="1024", soft=True):
    s = SCN
    s.render.engine = "BLENDER_EEVEE"
    s.render.resolution_x, s.render.resolution_y = width, height
    s.render.resolution_percentage = 100
    s.render.fps = fps
    e = s.eevee
    e.taa_render_samples = samples
    e.use_gtao = True
    e.gtao_distance = 0.9
    e.gtao_factor = 1.2
    e.use_soft_shadows = soft
    e.use_ssr = ssr
    e.use_bloom = True
    e.bloom_intensity = 0.03
    e.bloom_threshold = 1.2
    e.shadow_cube_size = shadow
    e.shadow_cascade_size = str(int(shadow) * 2)
    e.use_shadow_high_bitdepth = True
    s.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in
        s.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    s.view_settings.look = "None"
    s.view_settings.exposure = 0.35
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGB"


# ------------------------------------------------------------------ cámara y animación
def camera(keys, lens=28):
    """
    keys: lista de (frame, (x,y,z) posición, (x,y,z) objetivo, lente)
    Interpolación suave entre claves consecutivas; dos claves en frames
    contiguos producen un corte seco.
    """
    cd = bpy.data.cameras.new("cam")
    cd.lens = lens
    cd.clip_start = 0.05
    cam = link(bpy.data.objects.new("cam", cd))
    tgt = empty("cam_target")
    c = cam.constraints.new("TRACK_TO")
    c.target = tgt
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"
    for f, pos, look, ln in keys:
        cam.location = pos
        tgt.location = look
        cd.lens = ln
        cam.keyframe_insert("location", frame=f)
        tgt.keyframe_insert("location", frame=f)
        cd.keyframe_insert("lens", frame=f)
    SCN.camera = cam
    return cam


def set_interp(obj, kind="CONSTANT", data_path=None):
    ad = obj.animation_data
    if not ad or not ad.action:
        return
    for fc in ad.action.fcurves:
        if data_path is None or fc.data_path == data_path:
            for k in fc.keyframe_points:
                k.interpolation = kind


def key(obj, path, value, frame):
    setattr(obj, path, value)
    obj.keyframe_insert(path, frame=frame)
