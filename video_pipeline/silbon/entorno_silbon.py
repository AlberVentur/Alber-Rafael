# -*- coding: utf-8 -*-
"""
entorno_silbon.py — el llano de noche para El Silbón: cielo con estrellas, luna, sabana, palmas,
pasto alto, chaparros, camino, rancho con techo de palma y huesos en el suelo.
"""
import math
import os
import random
import sys

import bpy
from mathutils import Euler, Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
for sub in ("blender3d", "tormenta", "pedro"):
    sys.path.insert(0, os.path.join(AQUI, "..", sub))
import kit3d as K  # noqa: E402
import escena_tormenta as T  # noqa: E402
import escena_pedro as EP  # noqa: E402

FPS = 30


def cielo_noche(fuerza=1.0, estrellas=True):
    """Cielo nocturno: degradado azul profundo y estrellas."""
    w = bpy.data.worlds.new("noche")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes["Background"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    grad = nt.nodes.new("ShaderNodeValToRGB")
    e = grad.color_ramp.elements
    e[0].position, e[0].color = 0.5, (0.05, 0.07, 0.14, 1)
    e[1].position, e[1].color = 0.75, (0.006, 0.01, 0.03, 1)
    nt.links.new(sep.outputs["Z"], grad.inputs["Fac"])
    if estrellas:
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = 900
        nz.inputs["Detail"].default_value = 0
        nt.links.new(tc.outputs["Generated"], nz.inputs["Vector"])
        r = nt.nodes.new("ShaderNodeValToRGB")
        r.color_ramp.elements[0].position = 0.8
        r.color_ramp.elements[1].position = 0.86
        nt.links.new(nz.outputs["Fac"], r.inputs["Fac"])
        sm = nt.nodes.new("ShaderNodeMixRGB")
        sm.blend_type = "ADD"
        sm.inputs["Fac"].default_value = 0.8
        nt.links.new(grad.outputs["Color"], sm.inputs[1])
        nt.links.new(r.outputs["Color"], sm.inputs[2])
        nt.links.new(sm.outputs["Color"], bg.inputs["Color"])
    else:
        nt.links.new(grad.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = fuerza
    return bg


def luna(pos=(-40, 160, 30), radio=6.0, fuerza=1.6, luz=1.0, niebla=0.012):
    """Luna llena (esfera que brilla) y su luz azulada."""
    m = K.mat_emision("luna", (0.95, 0.93, 0.85), 5.0)
    tx = m.node_tree
    em = [n for n in tx.nodes if n.type == "EMISSION"][0]
    nz = tx.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 3.5
    nz.inputs["Detail"].default_value = 6
    rmp = tx.nodes.new("ShaderNodeValToRGB")
    rmp.color_ramp.elements[0].color = (0.55, 0.55, 0.52, 1)
    rmp.color_ramp.elements[1].color = (1.0, 0.98, 0.9, 1)
    tx.links.new(nz.outputs["Fac"], rmp.inputs["Fac"])
    tx.links.new(rmp.outputs["Color"], em.inputs["Color"])
    em.inputs["Strength"].default_value = 5.0 * fuerza
    o = K.esfera("luna", pos, radio, m, borde=0, seg=32)
    o.visible_shadow = False
    d = Vector(pos).normalized()
    rot = Vector((0, 0, 1)).rotation_difference(d).to_euler()
    sol = K.luz("SUN", (0, 0, 20), luz, (0.6, 0.7, 1.0), rot=rot, angulo=math.radians(1))
    # la luz del sol va en la dirección contraria a la que apunta: apunta desde la luna
    sol.rotation_euler = Vector((0, 0, 1)).rotation_difference(d).to_euler()
    K.luz("SUN", (0, 0, 20), luz * 0.25, (0.4, 0.5, 0.8), rot=(math.radians(120), 0, math.radians(160)),
          sombra=False)
    if niebla:
        K.niebla(niebla, (0.3, 0.38, 0.6), fin=70)
    return sol


def suelo_llano(tam=400, color=((0.05, 0.055, 0.025), (0.13, 0.12, 0.05))):
    m = K.mat_textura("sabana", color[0], color[1], escala=0.25, bump=0.4, rough=0.95, detalle=10)
    K.plano("suelo", (0, 0, 0), (tam, tam), m)


def camino(y0=-20, y1=60, ancho=1.4, x=0.0):
    m = K.mat_textura("tierra", (0.09, 0.07, 0.05), (0.18, 0.14, 0.1), escala=2, bump=0.5, rough=0.95)
    o = K.plano("camino", (x, (y0 + y1) / 2, 0.004), (ancho, y1 - y0), m)
    return o


def pasto(zona, n, semilla=4, alto=(0.35, 0.9)):
    return EP.hierba_simple(zona, n, semilla=semilla, colores=((0.05, 0.06, 0.02), (0.32, 0.28, 0.12)), alto=alto)


def palma(pos, alto=8.0, semilla=1, inclina=0.08):
    """Palma llanera: tronco alto algo inclinado y penacho de hojas caídas."""
    random.seed(semilla)
    x, y, z = pos
    mt = K.mat_textura("tronco_palma", (0.1, 0.08, 0.06), (0.22, 0.19, 0.15), escala=6, bump=0.8)
    raiz = K.vacio("palma", pos)
    raiz.rotation_euler = (inclina * random.uniform(-1, 1), inclina * random.uniform(-1, 1), 0)
    K.cilindro("tronco", (0, 0, alto / 2), 0.2, alto, mt, padre=raiz, borde=0, seg=10, radio2=0.15)
    mh = K.mat_textura("hoja_palma", (0.02, 0.05, 0.015), (0.07, 0.13, 0.04), escala=12, bump=0.5, rough=0.7)
    for i in range(16):
        a = i / 16 * 2 * math.pi + random.uniform(-0.15, 0.15)
        caida = random.uniform(0.2, 1.1)
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.28, depth=3.0)
        h = bpy.context.active_object
        h.scale = (1.0, 0.08, 1.0)
        h.data.materials.append(mh)
        h.parent = raiz
        sd = h.modifiers.new("caida", "SIMPLE_DEFORM")
        sd.deform_method = "BEND"
        sd.angle = -0.9
        sd.deform_axis = "Y"
        e = -caida * 0.45
        h.rotation_euler = (0, math.pi / 2 - e, a)
        h.location = (1.45 * math.cos(e) * math.cos(a), 1.45 * math.cos(e) * math.sin(a), alto + 1.45 * math.sin(e))
    return raiz


def chaparros(n=14, semilla=5, radio=(60, 110), lado=None):
    """Arbolitos lejanos en el horizonte (siluetas)."""
    random.seed(semilla)
    for i in range(n):
        a = random.uniform(math.radians(40), math.radians(140)) if lado is None else random.uniform(*lado)
        r = random.uniform(*radio)
        T.arbol((r * math.cos(a), r * math.sin(a), 0), alto=random.uniform(3, 6), radio=random.uniform(1.5, 3),
                semilla=semilla + i)


def llano(n_pasto=900, zona=(-8, -8, 8, 20), palmas=((-6, 14), (7, 22), (-14, 40), (18, 55)), lejos=True):
    suelo_llano()
    if n_pasto:
        pasto(zona, n_pasto)
    for i, (x, y) in enumerate(palmas):
        palma((x, y, 0), alto=random.uniform(7, 10), semilla=i + 3)
    if lejos:
        chaparros()


def rancho(pos=(0, 0, 0), rot=0.0, luz=True):
    """Casa de campo encalada con techo de palma y la ventana encendida."""
    c = T.casa(pos, rot=rot, rota=False, luz_ventana=luz)
    mt = K.mat_textura("palma_techo", (0.1, 0.075, 0.04), (0.24, 0.18, 0.1), escala=25, bump=0.9, rough=0.95,
                       detalle=3)
    for o in list(c.children):
        if o.name.startswith("techo"):
            o.data.materials.clear()
            o.data.materials.append(mt)
            o.scale.z = 1.6
            o.rotation_euler.y = -o.rotation_euler.y     # dos aguas hacia arriba (no en V)
            o.location.z += 0.05
        elif o.name.startswith("postigo"):
            bpy.data.objects.remove(o, do_unlink=True)
    return c


def huesos_suelo(centro, n=9, semilla=2):
    random.seed(semilla)
    mh = K.mat_textura("hueso_s", (0.5, 0.46, 0.38), (0.75, 0.7, 0.6), escala=8, bump=0.3, rough=0.6)
    out = []
    for i in range(n):
        x = centro[0] + random.uniform(-0.45, 0.45)
        y = centro[1] + random.uniform(-0.3, 0.3)
        a = random.uniform(0, math.pi)
        L = random.uniform(0.18, 0.38)
        o = K.cilindro("hueso", (x, y, 0.02), 0.018, L, mh, rot=(math.pi / 2, 0, a), borde=0, seg=8)
        for s in (-1, 1):
            K.esfera("cabo", (x + s * L / 2 * math.sin(a) * -1, y + s * L / 2 * math.cos(a), 0.025), 0.03, mh,
                     borde=0, seg=10)
        out.append(o)
    K.esfera("craneo", (centro[0] + 0.2, centro[1] - 0.1, 0.08), 0.09, mh, escala=(0.85, 1.0, 0.85), borde=0,
             seg=16)
    return out


def relampagos(sol, bg, frames, base_bg=1.0, base_sol=1.0):
    T.relampago(bg, sol, frames, base_bg=base_bg, base_sol=base_sol)


def empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0=None, lente1=None):
    T.empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0, lente1)


def mostrar(objs, f, visible):
    """Aparece/desaparece de golpe en el frame f."""
    for o in objs:
        if o.name.startswith("corte"):
            continue
        for v, fr in ((not visible, f - 1), (visible, f)):
            o.hide_render = not v
            o.hide_viewport = not v
            o.keyframe_insert("hide_render", frame=fr)
            o.keyframe_insert("hide_viewport", frame=fr)
