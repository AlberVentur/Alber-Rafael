# -*- coding: utf-8 -*-
"""
kit3d.py — utilidades de Blender (bpy) para el estilo "muñeco 3D":
materiales brillantes, contorno negro (casco invertido), personajes
articulados construidos con primitivas y animación por fotogramas clave.

Se usa DENTRO de Blender:  blender -b --python escenas_leyenda.py -- ...
"""
import math
import random

import os

import bpy
from mathutils import Vector

# ---------------------------------------------------------------------------
# escena / render
# ---------------------------------------------------------------------------


def escena_nueva(ancho=720, alto=1280, fps=30, muestras=16):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "BLENDER_EEVEE"
    s.render.resolution_x, s.render.resolution_y = ancho, alto
    s.render.resolution_percentage = 100
    s.render.fps = fps
    s.render.image_settings.file_format = "PNG"
    s.render.film_transparent = False
    e = s.eevee
    e.taa_render_samples = muestras
    e.use_bloom = True
    e.bloom_intensity = 0.06
    e.bloom_threshold = 0.9
    e.bloom_radius = 5.5
    e.use_gtao = True
    e.gtao_distance = 0.6
    e.use_soft_shadows = True
    e.shadow_cube_size = "1024"
    e.shadow_cascade_size = "2048"
    if os.environ.get("KIT3D_RAPIDO"):   # renders largos: sombras y niebla más ligeras
        e.shadow_cube_size = "512"
        e.shadow_cascade_size = "1024"
    s.view_settings.view_transform = "Filmic"
    s.view_settings.look = "Medium High Contrast"
    return s


def mundo(color=(0.01, 0.015, 0.04), fuerza=1.0, color_alto=None):
    w = bpy.data.worlds.new("Mundo")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes["Background"]
    if color_alto is None:
        bg.inputs["Color"].default_value = (*color, 1)
    else:  # degradado vertical del cielo
        tc = nt.nodes.new("ShaderNodeTexCoord")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.0
        ramp.color_ramp.elements[0].color = (*color, 1)
        ramp.color_ramp.elements[1].position = 0.6
        ramp.color_ramp.elements[1].color = (*color_alto, 1)
        nt.links.new(tc.outputs["Window"], sep.inputs[0])
        nt.links.new(sep.outputs["Y"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = fuerza
    return w


# ---------------------------------------------------------------------------
# materiales
# ---------------------------------------------------------------------------
_MATS = {}


def mat(nombre, color, rough=0.45, emision=0.0, color_em=None, coat=0.25, spec=0.5):
    clave = (nombre, tuple(color), rough, emision)
    if clave in _MATS:
        return _MATS[clave]
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.15
    b.inputs["Specular IOR Level"].default_value = spec
    if emision > 0:
        b.inputs["Emission Color"].default_value = (*(color_em or color), 1)
        b.inputs["Emission Strength"].default_value = emision
    _MATS[clave] = m
    return m


def mat_emision(nombre, color, fuerza=5.0):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    em.inputs["Strength"].default_value = fuerza
    nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs[0])
    return m


def mat_contorno():
    if "Contorno" in bpy.data.materials:
        return bpy.data.materials["Contorno"]
    m = bpy.data.materials.new("Contorno")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.005, 0.003, 0.008, 1)
    nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs[0])
    m.use_backface_culling = True
    return m


def contorno(obj, grosor=0.012):
    """Contorno negro tipo cómic: casco invertido (solidify + normales volteadas)."""
    if obj.type != "MESH":
        return
    if len(obj.data.materials) == 0:
        obj.data.materials.append(mat("gris", (0.5, 0.5, 0.5)))
    obj.data.materials.append(mat_contorno())
    mod = obj.modifiers.new("contorno", "SOLIDIFY")
    mod.thickness = grosor
    mod.offset = 1.0
    mod.use_flip_normals = True
    mod.use_rim = False
    mod.material_offset = len(obj.data.materials) - 1


# ---------------------------------------------------------------------------
# primitivas
# ---------------------------------------------------------------------------


def _fin(obj, material, padre=None, suave=True, borde=0.012, bisel=0.0):
    if material is not None:
        obj.data.materials.append(material)
    if suave:
        for p in obj.data.polygons:
            p.use_smooth = True
    if bisel > 0:
        b = obj.modifiers.new("bisel", "BEVEL")
        b.width = bisel
        b.segments = 3
    if borde:
        contorno(obj, borde)
    if padre is not None:
        obj.parent = padre
    return obj


def esfera(nombre, pos, radio, material, escala=(1, 1, 1), padre=None, borde=0.012, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=radio,
                                         location=pos)
    o = bpy.context.active_object
    o.name = nombre
    o.scale = escala
    return _fin(o, material, padre, True, borde)


def cilindro(nombre, pos, radio, alto, material, rot=(0, 0, 0), escala=(1, 1, 1), padre=None,
             borde=0.012, seg=32, radio2=None):
    if radio2 is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=seg, radius=radio, depth=alto, location=pos,
                                            rotation=rot)
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=radio, radius2=radio2, depth=alto,
                                        location=pos, rotation=rot)
    o = bpy.context.active_object
    o.name = nombre
    o.scale = escala
    return _fin(o, material, padre, True, borde, bisel=min(radio, alto) * 0.15)


def caja(nombre, pos, dims, material, rot=(0, 0, 0), padre=None, borde=0.012, bisel=0.02):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos, rotation=rot)
    o = bpy.context.active_object
    o.name = nombre
    o.scale = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return _fin(o, material, padre, False, borde, bisel=bisel)


def toro(nombre, pos, r1, r2, material, rot=(0, 0, 0), padre=None, borde=0.0, escala=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r1, minor_radius=r2, location=pos, rotation=rot,
                                     major_segments=40, minor_segments=12)
    o = bpy.context.active_object
    o.name = nombre
    o.scale = escala
    return _fin(o, material, padre, True, borde)


def plano(nombre, pos, tam, material, rot=(0, 0, 0), padre=None):
    bpy.ops.mesh.primitive_plane_add(size=1, location=pos, rotation=rot)
    o = bpy.context.active_object
    o.name = nombre
    o.scale = (*tam, 1) if len(tam) == 2 else tam
    # la escala se aplica a la malla: así escala (1,1,1) = tamaño real (cambios de cara, parpadeo)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return _fin(o, material, padre, False, 0)


def vacio(nombre, pos, padre=None):
    o = bpy.data.objects.new(nombre, None)
    bpy.context.scene.collection.objects.link(o)
    o.location = pos
    if padre is not None:
        o.parent = padre
    return o


def luz(tipo, pos, energia, color=(1, 1, 1), radio=0.1, rot=(0, 0, 0), angulo=None, sombra=True):
    d = bpy.data.lights.new("luz", tipo)
    d.energy = energia
    d.color = color
    d.use_shadow = sombra
    if tipo in ("POINT", "SPOT"):
        d.shadow_soft_size = radio
    if tipo == "SUN" and angulo is not None:
        d.angle = angulo
    if tipo == "SPOT":
        d.spot_size = math.radians(60)
        d.spot_blend = 0.6
    o = bpy.data.objects.new("luz", d)
    bpy.context.scene.collection.objects.link(o)
    o.location = pos
    o.rotation_euler = rot
    return o


def apuntar(obj, objetivo):
    d = Vector(objetivo) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def camara(pos, objetivo, lente=35, fstop=2.2):
    c = bpy.data.cameras.new("cam")
    c.lens = lente
    foco = bpy.data.objects.new("foco", None)
    bpy.context.scene.collection.objects.link(foco)
    foco.location = objetivo
    c.dof.use_dof = True
    c.dof.focus_object = foco
    c.dof.aperture_fstop = fstop
    c.sensor_fit = "VERTICAL"   # mismo encuadre vertical en 9:16 y 16:9 (el horizontal se abre a los lados)
    c.sensor_height = 36
    c.clip_end = 400
    o = bpy.data.objects.new("cam", c)
    bpy.context.scene.collection.objects.link(o)
    o.location = pos
    o["foco"] = foco.name
    apuntar(o, objetivo)
    bpy.context.scene.camera = o
    return o


# ---------------------------------------------------------------------------
# animación
# ---------------------------------------------------------------------------


def clave(obj, frame, **kw):
    """clave(obj, 10, location=(..), rotation_euler=(..), scale=(..))"""
    for prop, val in kw.items():
        setattr(obj, prop, val)
        obj.keyframe_insert(data_path=prop, frame=frame)


def suavizar(obj, interp="BEZIER"):
    ad = obj.animation_data
    if ad and ad.action:
        for fc in ad.action.fcurves:
            for k in fc.keyframe_points:
                k.interpolation = interp


def temblor_camara(cam, fuerza=0.02, escala=40.0):
    """Cámara en mano: ruido en las curvas de posición y rotación."""
    for i in range(3):
        cam.keyframe_insert("location", index=i, frame=0)
        cam.keyframe_insert("rotation_euler", index=i, frame=0)
    for fc in cam.animation_data.action.fcurves:
        n = fc.modifiers.new("NOISE")
        n.scale = escala
        n.strength = fuerza * (0.6 if fc.data_path == "rotation_euler" else 1.0)
        n.phase = random.uniform(0, 100)


def camara_movimiento(cam, f0, f1, desde, hacia, mira0, mira1, pasos=6):
    """Mueve la cámara de `desde` a `hacia` mirando de mira0 a mira1 (ease)."""
    for i in range(pasos + 1):
        k = i / pasos
        e = k * k * (3 - 2 * k)
        p = Vector(desde).lerp(Vector(hacia), e)
        m = Vector(mira0).lerp(Vector(mira1), e)
        cam.location = p
        apuntar(cam, m)
        f = round(f0 + (f1 - f0) * k)
        cam.keyframe_insert("location", frame=f)
        cam.keyframe_insert("rotation_euler", frame=f)
        if "foco" in cam:
            fo = bpy.data.objects[cam["foco"]]
            fo.location = m
            fo.keyframe_insert("location", frame=f)


def niebla(densidad=0.015, color=(0.5, 0.6, 0.9), fin=60.0):
    """Niebla volumétrica en el mundo (EEVEE)."""
    w = bpy.context.scene.world
    nt = w.node_tree
    v = nt.nodes.new("ShaderNodeVolumePrincipled")
    v.inputs["Density"].default_value = densidad
    v.inputs["Color"].default_value = (*color, 1)
    nt.links.new(v.outputs[0], nt.nodes["World Output"].inputs["Volume"])
    e = bpy.context.scene.eevee
    e.volumetric_end = fin
    e.volumetric_tile_size = "16" if os.environ.get("KIT3D_RAPIDO") else "8"
    e.use_volumetric_lights = True
    return v


def mat_imagen(ruta, rough=0.8):
    """Material con textura PNG con transparencia (caras 2D)."""
    clave_m = ("img", ruta)
    if clave_m in _MATS:
        return _MATS[clave_m]
    m = bpy.data.materials.new("img")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(ruta, check_existing=True)
    tex.interpolation = "Cubic"
    nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(tex.outputs["Alpha"], b.inputs["Alpha"])
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = 0.2
    m.blend_method = "CLIP"
    m.shadow_method = "CLIP"
    m.alpha_threshold = 0.5
    m.use_backface_culling = True
    _MATS[clave_m] = m
    return m


def mat_textura(nombre, c1, c2, escala=30.0, bump=0.25, rough=0.85, detalle=8.0):
    """Material procedural con variación de color (ruido) y relieve: tierra, adobe, piedra."""
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = escala
    nz.inputs["Detail"].default_value = detalle
    nz.inputs["Roughness"].default_value = 0.65
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[0].color = (*c1, 1)
    ramp.color_ramp.elements[1].position = 0.7
    ramp.color_ramp.elements[1].color = (*c2, 1)
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = bump
    nz2 = nt.nodes.new("ShaderNodeTexNoise")
    nz2.inputs["Scale"].default_value = escala * 6
    nz2.inputs["Detail"].default_value = 4
    nt.links.new(tc.outputs["Object"], nz2.inputs["Vector"])
    nt.links.new(nz2.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = 0.2
    return m
