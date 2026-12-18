# -*- coding: utf-8 -*-
"""
escena_tormenta.py — noche de tormenta en el campo (Blender, EEVEE) para el corto vertical de 10 s.
Milpa que se mece con el viento, casita de tejas con el techo roto, escombros, cielo de nubes
y relámpagos, y Tomás: campesino barbudo, camisa crema, pañuelo rojo y pantalón de mezclilla.
(La lluvia y el rayo dibujado se agregan al componer.)

    blender -b --python escena_tormenta.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
"""
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "blender3d"))
import kit3d as K  # noqa: E402
import humano as Hm  # noqa: E402


# ---------------------------------------------------------------------------
# cielo, luz y relámpagos
# ---------------------------------------------------------------------------
def cielo(N, fuerza=1.0):
    """Nubes de tormenta (ruido 4D animado sobre la dirección de vista)."""
    w = bpy.data.worlds.new("cielo")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes["Background"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.0, 1.0, 2.2)
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.noise_dimensions = "4D"
    nz.inputs["Scale"].default_value = 2.6
    nz.inputs["Detail"].default_value = 10
    nz.inputs["Roughness"].default_value = 0.62
    nz.inputs["Distortion"].default_value = 0.9
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    nz.inputs["W"].default_value = 0.0
    nz.inputs["W"].keyframe_insert("default_value", frame=0)
    nz.inputs["W"].default_value = 0.0025 * N
    nz.inputs["W"].keyframe_insert("default_value", frame=N)
    for fc in w.node_tree.animation_data.action.fcurves:
        for k in fc.keyframe_points:
            k.interpolation = "LINEAR"
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0.36, (0.02, 0.03, 0.07, 1)
    e[1].position, e[1].color = 0.66, (0.32, 0.4, 0.62, 1)
    mid = ramp.color_ramp.elements.new(0.52)
    mid.color = (0.08, 0.12, 0.24, 1)
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = fuerza
    return bg


def relampago(bg, sol, frames, base_bg=1.0, base_sol=0.35):
    """Destellos: el cielo y la luna-sol se encienden 2-3 frames."""
    def k(f, vb, vs):
        bg.inputs["Strength"].default_value = vb
        bg.inputs["Strength"].keyframe_insert("default_value", frame=f)
        sol.data.energy = vs
        sol.data.keyframe_insert("energy", frame=f)
    k(0, base_bg, base_sol)
    for f in frames:
        k(f - 1, base_bg, base_sol)
        k(f, base_bg * 3.2, 4.5)
        k(f + 1, base_bg * 1.6, 1.8)
        k(f + 2, base_bg * 2.8, 3.6)
        k(f + 5, base_bg, base_sol)
    for ad in (bpy.context.scene.world.node_tree.animation_data, sol.data.animation_data):
        for fc in ad.action.fcurves:
            if "Strength" in fc.data_path or fc.data_path == "energy":
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"


def luz_tormenta(N, rayos=()):
    bg = cielo(N, 1.5)
    sol = K.luz("SUN", (0, 0, 20), 0.7, (0.62, 0.72, 1.0), rot=(math.radians(55), 0, math.radians(-25)),
                angulo=math.radians(10))
    K.luz("SUN", (0, 0, 20), 0.3, (0.5, 0.6, 0.9), rot=(math.radians(120), 0, math.radians(160)),
          sombra=False)
    K.niebla(0.018, (0.35, 0.45, 0.7), fin=80)
    relampago(bg, sol, rayos, base_bg=1.5, base_sol=0.7)
    return sol


# ---------------------------------------------------------------------------
# materiales
# ---------------------------------------------------------------------------
def mat_vcol(nombre, rough=0.65, brillo=0.35):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    at = nt.nodes.new("ShaderNodeVertexColor")
    at.layer_name = "col"
    nt.links.new(at.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = brillo
    m.use_backface_culling = False
    return m


def mat_lodo():
    m = K.mat_textura("lodo", (0.06, 0.04, 0.025), (0.14, 0.1, 0.06), escala=0.8, bump=0.5,
                      rough=0.45, detalle=10)
    return m


def mat_agua():
    m = bpy.data.materials.new("charco")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.02, 0.025, 0.035, 1)
    b.inputs["Roughness"].default_value = 0.04
    b.inputs["Specular IOR Level"].default_value = 1.0
    return m


# ---------------------------------------------------------------------------
# entorno
# ---------------------------------------------------------------------------
def suelo(tam=160, surcos=None):
    K.plano("suelo", (0, 30, 0), (tam, tam), mat_lodo())
    if surcos:   # caballones de tierra bajo cada hilera de maíz
        x0, x1, y0, y1, paso = surcos
        m = K.mat_textura("surco", (0.04, 0.03, 0.02), (0.1, 0.075, 0.05), escala=1.5, bump=0.6, rough=0.7)
        x = x0
        while x <= x1:
            if abs(x) > 0.3:
                K.cilindro("surco", (x, (y0 + y1) / 2, 0), 0.22, y1 - y0, m, rot=(math.pi / 2, 0, 0),
                           escala=(1, 0.45, 1), borde=0, seg=10)
            x += paso


def _agita(o, fuerza=0.18, escala=3.0, vel=0.12, N=300):
    """Viento: desplazamiento con textura nube que se mueve, ponderado por la altura (grupo 'alto')."""
    tex = bpy.data.textures.new("viento", "CLOUDS")
    tex.noise_scale = escala
    em = K.vacio("viento_mov", (0, 0, 0))
    K.clave(em, 0, location=(0, 0, 0))
    K.clave(em, N, location=(vel * N, vel * N * 0.4, 0))
    K.suavizar(em, "LINEAR")
    for eje, f in (("X", fuerza), ("Y", fuerza * 0.4)):
        d = o.modifiers.new("viento" + eje, "DISPLACE")
        d.texture = tex
        d.texture_coords = "OBJECT"
        d.texture_coords_object = em
        d.direction = eje
        d.strength = f
        d.mid_level = 0.5
        d.vertex_group = "alto"
    return em


def milpa(zonas, semilla=3, paso_x=0.9, paso_y=0.42, alto=(1.7,2.5), N=300, fuerza=0.22, pasillo=0.45):
    """Maizal: una malla con tallos y hojas largas que cuelgan (color por vértice) + viento."""
    random.seed(semilla)
    me = bpy.data.meshes.new("milpa")
    bm = bmesh.new()
    col = bm.loops.layers.color.new("col")
    dl = bm.verts.layers.deform.new()

    def vert(p, h_tot):
        v = bm.verts.new(p)
        v[dl][0] = max(0.0, p[2] / h_tot) ** 1.5
        return v

    for x0, x1, y0, y1 in zonas:
        x = x0
        while x <= x1 + 1e-6:
            if abs(x) < pasillo:
                x += paso_x
                continue
            y = y0
            while y <= y1:
                px, py = x + random.uniform(-0.12, 0.12), y + random.uniform(-0.1, 0.1)
                h = random.uniform(*alto)
                g = random.uniform(0.65, 1.0)
                seca = random.random() < 0.15
                cb = (0.04 * g, 0.12 * g, 0.03 * g, 1) if not seca else (0.12 * g, 0.1 * g, 0.05 * g, 1)
                cp = (0.2 * g, 0.48 * g, 0.08 * g, 1) if not seca else (0.4 * g, 0.34 * g, 0.16 * g, 1)
                inc = (random.uniform(-0.15, 0.15), random.uniform(-0.15, 0.15))
                # tallo (prisma de 3 lados)
                r = 0.022
                anillo0 = [vert((px + r * math.cos(a), py + r * math.sin(a), 0), h) for a in (0, 2.1, 4.2)]
                anillo1 = [vert((px + inc[0] * h + r * 0.5 * math.cos(a), py + inc[1] * h + r * 0.5 * math.sin(a),
                                 h), h) for a in (0, 2.1, 4.2)]
                for i in range(3):
                    f = bm.faces.new((anillo0[i], anillo0[(i + 1) % 3], anillo1[(i + 1) % 3], anillo1[i]))
                    for lp, c in zip(f.loops, (cb, cb, cp, cp)):
                        lp[col] = c
                # hojas: tiras curvas que salen y caen
                nh = random.randint(6, 9)
                for j in range(nh):
                    zf = h * (0.25 + 0.7 * j / nh)
                    bx, by = px + inc[0] * zf, py + inc[1] * zf
                    a = random.uniform(0, 2 * math.pi)
                    dx, dy = math.cos(a), math.sin(a)
                    largo = random.uniform(0.55, 0.95) * (1.1 - 0.4 * j / nh)
                    ancho = random.uniform(0.05, 0.075)
                    caida = random.uniform(0.6, 1.3)
                    pts = []
                    seg = 5
                    for s in range(seg + 1):
                        k = s / seg
                        d = largo * k
                        z = zf + 0.35 * largo * math.sin(k * math.pi * 0.6) - caida * largo * k * k * 0.8
                        w = ancho * math.sin(min(1.0, k * 1.6 + 0.15) * math.pi * 0.95) * (1 - k * 0.6)
                        pts.append(((bx + dx * d, by + dy * d, z), w))
                    filas = []
                    for (p, w) in pts:
                        filas.append((vert((p[0] - dy * w, p[1] + dx * w, p[2]), h),
                                      vert((p[0] + dy * w, p[1] - dx * w, p[2]), h)))
                    for s in range(seg):
                        a1, b1 = filas[s]
                        a2, b2 = filas[s + 1]
                        f = bm.faces.new((a1, b1, b2, a2))
                        k0, k1 = s / seg, (s + 1) / seg
                        c0 = tuple(cb[i] + (cp[i] - cb[i]) * (0.4 + 0.6 * k0) for i in range(4))
                        c1 = tuple(cb[i] + (cp[i] - cb[i]) * (0.4 + 0.6 * k1) for i in range(4))
                        for lp, c in zip(f.loops, (c0, c0, c1, c1)):
                            lp[col] = c
                # espiga dorada en la punta
                tx, ty = px + inc[0] * h, py + inc[1] * h
                for j in range(5):
                    a2 = random.uniform(0, 2 * math.pi)
                    l2 = random.uniform(0.18, 0.3)
                    v1 = vert((tx - 0.01, ty, h - 0.02), h)
                    v2 = vert((tx + 0.01, ty, h - 0.02), h)
                    v3 = vert((tx + math.cos(a2) * l2 * 0.5, ty + math.sin(a2) * l2 * 0.5, h + l2), h)
                    f = bm.faces.new((v1, v2, v3))
                    for lp in f.loops:
                        lp[col] = (0.5 * g, 0.42 * g, 0.2 * g, 1)
                # mazorca de vez en cuando
                if random.random() < 0.35:
                    zc = h * 0.55
                    bpy_pts = (px + inc[0] * zc + 0.05, py + inc[1] * zc, zc)
                    q = [vert((bpy_pts[0] + 0.035 * math.cos(a), bpy_pts[1] + 0.035 * math.sin(a), zc), h)
                         for a in (0, 2.1, 4.2)]
                    top = vert((bpy_pts[0] + 0.05, bpy_pts[1], zc + 0.22), h)
                    for i in range(3):
                        f = bm.faces.new((q[i], q[(i + 1) % 3], top))
                        for lp in f.loops:
                            lp[col] = (0.25 * g, 0.28 * g, 0.1 * g, 1)
                y += paso_y
            x += paso_x
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("milpa", me)
    bpy.context.scene.collection.objects.link(o)
    vg = o.vertex_groups.new(name="alto")
    vg.add([0], 0.0, "ADD")   # crea el grupo; los pesos ya vienen de la capa deform
    o.data.materials.append(mat_vcol("maiz", rough=0.5, brillo=0.55))
    _agita(o, fuerza=fuerza, N=N)
    return o


def arbol(pos, alto=5.0, radio=2.0, semilla=1):
    random.seed(semilla)
    x, y, z = pos
    mt = K.mat_textura("tronco", (0.04, 0.03, 0.02), (0.09, 0.07, 0.05), escala=4, bump=0.5)
    K.cilindro("tronco", (x, y, z + alto * 0.3), 0.18, alto * 0.6, mt, borde=0, seg=10, radio2=0.12)
    mh = K.mat_textura("copa", (0.015, 0.035, 0.012), (0.05, 0.1, 0.03), escala=3, bump=0.9, rough=0.7)
    for i in range(9):
        a = random.uniform(0, 2 * math.pi)
        r = random.uniform(0, radio * 0.6)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=radio * random.uniform(0.5, 0.75),
                                              location=(x + r * math.cos(a), y + r * math.sin(a),
                                                        z + alto * 0.7 + random.uniform(-0.6, 0.8)))
        o = bpy.context.active_object
        o.data.materials.append(mh)
        d = o.modifiers.new("d", "DISPLACE")
        t = bpy.data.textures.new("copa", "CLOUDS")
        t.noise_scale = 0.6
        d.texture = t
        d.strength = 0.5


def casa(pos=(0, 0, 0), rot=0.0, rota=True, luz_ventana=True):
    """Casita de bloques encalados viejos con techo de tejas rojas; con un hueco en el techo si 'rota'."""
    raiz = K.vacio("casa", pos)
    raiz.rotation_euler = (0, 0, rot)
    mp = K.mat_textura("pared", (0.5, 0.48, 0.44), (0.66, 0.64, 0.6), escala=1.2, bump=0.12, rough=0.9)
    mz = K.mat_textura("zocalo", (0.1, 0.08, 0.06), (0.2, 0.15, 0.1), escala=2, bump=0.5)
    mt = K.mat_textura("tejas", (0.28, 0.06, 0.04), (0.42, 0.12, 0.07), escala=2.2, bump=0.4, rough=0.5)
    # ondas de las tejas
    nt = mt.node_tree
    wv = nt.nodes.new("ShaderNodeTexWave")
    wv.inputs["Scale"].default_value = 9
    wv.wave_profile = "SAW"
    bpn = [n for n in nt.nodes if n.type == "BUMP"][0]
    nt.links.new(wv.outputs["Fac"], bpn.inputs["Height"])
    bpn.inputs["Strength"].default_value = 0.8
    mmad = K.mat_textura("madera", (0.06, 0.04, 0.025), (0.14, 0.09, 0.05), escala=3, bump=0.5)
    an, fo, al = 5.0, 4.0, 2.6
    K.caja("muros", (0, 0, al / 2), (an, fo, al), mp, padre=raiz, borde=0, bisel=0.02)
    K.caja("zocalo", (0, 0, 0.2), (an + 0.04, fo + 0.04, 0.4), mz, padre=raiz, borde=0, bisel=0.01)
    # hastial
    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=1.0, depth=fo, location=(0, 0, 0))
    hs = bpy.context.active_object
    hs.rotation_euler = (math.pi / 2, 0, 0)
    hs.scale = (an / 1.73 * 1.0, 0.9, 1)
    hs.location = (0, 0, al + 0.45)
    hs.data.materials.append(mp)
    hs.parent = raiz
    # techo: dos aguas
    pend = math.atan2(0.9, an / 2)
    largo = math.hypot(0.9, an / 2) + 0.45
    for sx in (-1, 1):
        if rota and sx == 1:
            # agua derecha rota: dos pedazos con un hueco y vigas a la vista
            K.caja("techo", (sx * (an / 4 + 0.1) - 0.0, -1.25, al + 0.48), (largo, 1.7, 0.08), mt, padre=raiz,
                   rot=(0, -sx * pend, 0), borde=0, bisel=0)
            K.caja("techo", (sx * (an / 4 + 0.1), 1.6, al + 0.48), (largo, 1.1, 0.08), mt, padre=raiz,
                   rot=(0, -sx * pend + 0.06, 0.03), borde=0, bisel=0)
            for yv in (-0.2, 0.45):
                K.caja("viga", (sx * (an / 4 + 0.1), yv, al + 0.4), (largo, 0.1, 0.1), mmad, padre=raiz,
                       rot=(0, -sx * pend, 0), borde=0, bisel=0)
        else:
            K.caja("techo", (sx * (an / 4 + 0.1), 0, al + 0.48), (largo, fo + 0.7, 0.08), mt, padre=raiz,
                   rot=(0, -sx * pend, 0), borde=0, bisel=0)
    # puerta y ventanas (cara -Y)
    K.caja("puerta", (-1.2, -fo / 2 - 0.03, 1.0), (0.9, 0.08, 2.0), mmad, padre=raiz, borde=0, bisel=0.01)
    mv = K.mat_emision("ventana", (1.0, 0.55, 0.2), 6.0 if luz_ventana else 0.0)
    for xv in (0.9,):
        K.caja("ventana", (xv, -fo / 2 - 0.01, 1.4), (1.0, 0.04, 0.8), mv, padre=raiz, borde=0, bisel=0)
        K.caja("marco", (xv, -fo / 2 - 0.05, 1.4), (1.15, 0.05, 0.08), mmad, padre=raiz, borde=0, bisel=0)
        for k in (-0.25, 0.0, 0.25):
            K.caja("barra", (xv + k, -fo / 2 - 0.05, 1.4), (0.05, 0.05, 0.85), mmad, padre=raiz, borde=0, bisel=0)
    if luz_ventana:
        l = K.luz("POINT", (0.9, -fo / 2 + 0.6, 1.5), 60, (1.0, 0.55, 0.22), radio=0.4)
        l.parent = raiz
    # postigo suelto y tablas contra la pared
    K.caja("postigo", (2.0, -fo / 2 - 0.25, 1.1), (0.6, 0.05, 0.9), mmad, padre=raiz, rot=(0.2, 0.3, 0.4),
           borde=0, bisel=0)
    return raiz


def escombros(centro, radio, n=60, semilla=4):
    """Tejas rotas, tablas y charcos alrededor."""
    random.seed(semilla)
    cx, cy = centro
    mt = K.mat_textura("teja_rota", (0.2, 0.06, 0.035), (0.36, 0.12, 0.07), escala=3, bump=0.4, rough=0.6)
    mm = K.mat_textura("tabla", (0.07, 0.05, 0.03), (0.16, 0.11, 0.06), escala=3, bump=0.5)
    for i in range(n):
        a = random.uniform(0, 2 * math.pi)
        r = radio * math.sqrt(random.random())
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        if random.random() < 0.65:
            K.caja("teja", (x, y, 0.03), (random.uniform(0.15, 0.3), random.uniform(0.1, 0.2), 0.03), mt,
                   rot=(random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), random.uniform(0, 3.14)),
                   borde=0, bisel=0)
        else:
            K.caja("tabla", (x, y, 0.06), (random.uniform(0.8, 1.8), 0.12, 0.04), mm,
                   rot=(random.uniform(-0.25, 0.25), random.uniform(-0.25, 0.25), random.uniform(0, 3.14)),
                   borde=0, bisel=0)
    ma = mat_agua()
    for i in range(7):
        a = random.uniform(0, 2 * math.pi)
        r = radio * random.uniform(0.2, 1.0)
        K.cilindro("charco", (cx + r * math.cos(a), cy + r * math.sin(a), 0.006), random.uniform(0.4, 0.9),
                   0.004, ma, escala=(1, random.uniform(0.5, 0.9), 1), borde=0, seg=24)


def cerca(x0, y0, x1, y1, n=8):
    mm = K.mat_textura("cerca", (0.06, 0.05, 0.035), (0.14, 0.11, 0.08), escala=3, bump=0.5)
    for i in range(n + 1):
        k = i / n
        x, y = x0 + (x1 - x0) * k, y0 + (y1 - y0) * k
        K.cilindro("poste", (x, y, 0.6), 0.06, 1.2, mm, rot=(random.uniform(-0.08, 0.08), 0, 0), borde=0, seg=8)
    L = math.hypot(x1 - x0, y1 - y0)
    ang = math.atan2(y1 - y0, x1 - x0)
    for z in (0.5, 0.95):
        K.caja("travesano", ((x0 + x1) / 2, (y0 + y1) / 2, z), (L, 0.06, 0.1), mm, rot=(0, 0, ang), borde=0,
               bisel=0)


# ---------------------------------------------------------------------------
# Tomás
# ---------------------------------------------------------------------------
def tomas(pos=(0, 0, 0), rot_z=0.0):
    """Campesino estilizado: barba negra, pelo ondulado, camisa crema, pañuelo rojo, mezclilla."""
    P = {}
    piel = K.mat("piel_t", (0.33, 0.17, 0.09), rough=0.55, coat=0.05)
    camisa = K.mat_textura("camisa", (0.3, 0.27, 0.2), (0.38, 0.34, 0.26), escala=5, bump=0.04, rough=0.85)
    jean = K.mat_textura("jean", (0.035, 0.05, 0.12), (0.07, 0.1, 0.2), escala=6, bump=0.05, rough=0.85)
    bota = K.mat("bota", (0.05, 0.03, 0.02), rough=0.5, coat=0.1)
    pelo = K.mat_textura("pelo_t", (0.012, 0.009, 0.007), (0.035, 0.027, 0.02), escala=10, bump=0.12, rough=0.5)
    rojo = K.mat("panuelo", (0.4, 0.03, 0.02), rough=0.6, coat=0.0)
    blanco = K.mat("ojo_bl", (0.75, 0.72, 0.68), rough=0.3, coat=0.3)
    iris = K.mat("iris", (0.03, 0.015, 0.01), rough=0.2, coat=0.6)

    raiz = K.vacio("tomas", pos)
    raiz.rotation_euler = (0, 0, rot_z)
    P["raiz"] = raiz
    cadera = K.vacio("cadera", (0, 0, 0.92), raiz)
    P["cadera"] = cadera
    # piernas: muslo y canilla con rodilla
    for lado, sx in (("i", -1), ("d", 1)):
        mu = K.vacio("muslo_" + lado, (sx * 0.1, 0, 0), cadera)
        K.cilindro("muslo", (0, 0, -0.23), 0.085, 0.48, jean, padre=mu, borde=0, seg=16, radio2=0.068)
        ro = K.vacio("rodilla_" + lado, (0, 0, -0.46), mu)
        K.esfera("rodilla", (0, 0, 0), 0.07, jean, padre=ro, borde=0, seg=14)
        K.cilindro("canilla", (0, 0, -0.2), 0.066, 0.4, jean, padre=ro, borde=0, seg=16, radio2=0.06)
        K.caja("bota", (0, -0.05, -0.42), (0.12, 0.26, 0.1), bota, padre=ro, borde=0, bisel=0.035)
        P["muslo_" + lado], P["rodilla_" + lado] = mu, ro
    # torso
    torso = K.vacio("torso", (0, 0, 0.02), cadera)
    P["torso"] = torso
    K.cilindro("cinturon", (0, 0, 0.0), 0.165, 0.07, K.mat("cinto", (0.04, 0.025, 0.015)), padre=torso,
               escala=(1, 0.75, 1), borde=0, seg=24)
    K.cilindro("pecho", (0, 0, 0.27), 0.16, 0.52, camisa, padre=torso, escala=(1, 0.66, 1), borde=0, seg=28,
               radio2=0.2)
    K.esfera("espalda", (0, 0, 0.5), 0.2, camisa, padre=torso, escala=(1, 0.66, 0.35), borde=0, seg=28)
    for sx in (-1, 1):
        K.esfera("hombro", (sx * 0.19, 0, 0.49), 0.062, camisa, padre=torso, borde=0, seg=18)
    K.cilindro("cuello", (0, 0, 0.62), 0.05, 0.16, piel, padre=torso, borde=0, seg=14)
    # pañuelo: rosca al cuello + pico triangular al frente
    K.toro("panuelo", (0, 0, 0.565), 0.062, 0.022, rojo, padre=torso, escala=(1, 0.9, 1))
    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.09, depth=0.02, location=(0, -0.105, 0.51),
                                    rotation=(math.pi / 2, 0, 0))
    pico = bpy.context.active_object
    pico.rotation_euler = (math.pi / 2, math.pi / 2, 0)
    pico.scale = (1.0, 1.25, 1)
    pico.data.materials.append(rojo)
    pico.parent = torso
    # brazos: hombro -> codo
    for lado, sx in (("i", -1), ("d", 1)):
        hb = K.vacio("hombro_" + lado, (sx * 0.2, 0, 0.5), torso)
        K.cilindro("brazo", (0, 0, -0.14), 0.056, 0.3, camisa, padre=hb, borde=0, seg=16, radio2=0.05)
        co = K.vacio("codo_" + lado, (0, 0, -0.29), hb)
        K.esfera("codo", (0, 0, 0), 0.05, camisa, padre=co, borde=0, seg=12)
        K.cilindro("antebrazo", (0, 0, -0.13), 0.049, 0.26, camisa, padre=co, borde=0, seg=16, radio2=0.043)
        K.esfera("mano", (0, 0, -0.3), 0.055, piel, padre=co, escala=(0.75, 0.5, 1.15), borde=0, seg=16)
        K.esfera("pulgar", (-sx * 0.0 + 0.0, -0.035, -0.27), 0.022, piel, padre=co, escala=(1, 1, 1.6), borde=0,
                 seg=10)
        P["hombro_" + lado], P["codo_" + lado] = hb, co
    # cabeza
    cab = K.vacio("cabeza", (0, 0, 0.71), torso)
    cab.scale = (1.3, 1.3, 1.3)
    P["cabeza"] = cab
    K.esfera("craneo", (0, 0, 0.1), 0.125, piel, padre=cab, escala=(0.86, 0.95, 1.12), borde=0, seg=36)
    K.esfera("nariz", (0, -0.112, 0.082), 0.02, piel, padre=cab, escala=(0.85, 1.0, 1.35), borde=0, seg=14)
    for sx in (-1, 1):
        K.esfera("oreja", (sx * 0.105, 0.0, 0.09), 0.03, piel, padre=cab, escala=(0.4, 0.8, 1.2), borde=0, seg=12)
    # ojos con iris que se pueden mover (vacío 'mirada')
    mir = K.vacio("mirada", (0, 0, 0), cab)
    P["mirada"] = mir
    P["parpados"] = []
    for sx in (-1, 1):
        K.esfera("ojo", (sx * 0.042, -0.094, 0.115), 0.019, blanco, padre=cab, borde=0, seg=14)
        K.esfera("iris", (sx * 0.042, -0.108, 0.115), 0.011, iris, padre=mir, escala=(1, 0.5, 1), borde=0, seg=12)
        pa = K.esfera("parpado", (sx * 0.042, -0.094, 0.121), 0.0215, piel, padre=cab, escala=(1, 1, 0.35),
                      borde=0, seg=14)
        P["parpados"].append(pa)
        K.caja("ceja", (sx * 0.045, -0.108, 0.148), (0.052, 0.016, 0.014), pelo, padre=cab,
               rot=(0, sx * 0.18, 0), borde=0, bisel=0.004)
    # barba y bigote
    K.esfera("barba", (0, -0.04, -0.005), 0.1, pelo, padre=cab, escala=(0.86, 0.78, 0.72), borde=0, seg=28)
    K.esfera("barba_punta", (0, -0.07, -0.05), 0.06, pelo, padre=cab, escala=(0.85, 0.7, 1.0), borde=0, seg=20)
    K.esfera("bigote", (0, -0.112, 0.045), 0.035, pelo, padre=cab, escala=(1.25, 0.45, 0.4), borde=0, seg=14)
    K.esfera("boca", (0, -0.117, 0.022), 0.015, K.mat("labio", (0.12, 0.04, 0.03)), padre=cab,
             escala=(1.4, 0.5, 0.45), borde=0, seg=10)
    # pelo: casquete + ondas detrás hasta la nuca
    K.esfera("pelo", (0, 0.012, 0.14), 0.132, pelo, padre=cab, escala=(0.9, 0.98, 1.05), borde=0, seg=32)
    pel = [o for o in bpy.data.objects if o.name.startswith("pelo")][-1]
    bis = pel.modifiers.new("corte", "BOOLEAN")
    corte = K.caja("corte_frente", (0, -0.16, 0.075), (0.4, 0.2, 0.2), None, padre=cab, borde=0, bisel=0)
    corte.hide_render = corte.hide_viewport = True
    bis.object = corte
    bis.operation = "DIFFERENCE"
    for i in range(7):
        a = math.pi * (0.15 + 0.7 * i / 6)
        K.esfera("onda", (0.095 * math.cos(a), 0.08 + 0.04 * math.sin(a), 0.02 + 0.02 * (i % 2)), 0.028, pelo,
                 padre=cab, escala=(1, 1, 1.4), borde=0, seg=14)
    # pose de reposo: brazos un poco separados
    P["hombro_i"].rotation_euler = (0, -0.08, 0)
    P["hombro_d"].rotation_euler = (0, 0.08, 0)
    P["codo_i"].rotation_euler = (-0.15, 0, 0)
    P["codo_d"].rotation_euler = (-0.15, 0, 0)
    return P


X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
DE_PIE = dict(upperarm01_L=[(Y, 0.85)], upperarm01_R=[(Y, -0.85)], lowerarm01_L=[(X, -0.2)],
              lowerarm01_R=[(X, -0.2)], head=[(X, 0.0)], neck02=[(X, 0.0)], spine03=[(X, 0.0)],
              upperleg01_L=[(X, 0.0)], upperleg01_R=[(X, 0.0)], lowerleg01_L=[(X, 0.0)], lowerleg01_R=[(X, 0.0)],
              foot_L=[(X, 0.0)], foot_R=[(X, 0.0)], eye_L=[(X, 0.0)], eye_R=[(X, 0.0)])


def tomas_real(pos=(0, 0, 0), rot_z=0.0):
    """Tomás con cuerpo humano realista (MakeHuman CC0): camisa crema, mezclilla, barba, pañuelo rojo."""
    P = Hm.humano(pos, rot_z, nombre="tomas", piel=(0.6, 0.4, 0.27), camisa=(0.66, 0.6, 0.48),
                  pantalon=(0.07, 0.11, 0.24), botas=(0.09, 0.05, 0.03), cinto=(0.06, 0.035, 0.02))
    arm = P["arm"]
    bpy.context.view_layer.update()
    # pañuelo rojo al cuello, pegado al hueso del cuello
    rojo = K.mat("panuelo", (0.45, 0.03, 0.025), rough=0.75, coat=0.0)
    cuello = P["J"]["neck01"][0]
    mw = arm.matrix_world
    t = K.toro("panuelo", (0, 0, 0), 0.06, 0.012, rojo, escala=(1.05, 0.95, 1))
    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.05, depth=0.01)
    pico = bpy.context.active_object
    pico.data.materials.append(rojo)
    for o, off, r in ((t, Vector((0, 0.005, 0.03)), (0.2, 0, 0)),
                      (pico, Vector((0, -0.068, 0.005)), (math.pi / 2 + 0.3, math.pi / 2, 0))):
        o.parent = arm
        o.parent_type = "BONE"
        o.parent_bone = "neck01"
        bpy.context.view_layer.update()
        o.matrix_world = mw @ Matrix.Translation(cuello + off) @ Euler(r).to_matrix().to_4x4()
    pose(P, 0, **DE_PIE)
    return P


def pose(P, f, **piezas):
    """pose(P, f, hombro_i=(x,y,z), cadera_z=..., ...) — rotaciones en radianes."""
    if "arm" in P:
        Hm.pose(P, f, **piezas)
        return
    for nombre, val in piezas.items():
        if nombre == "cadera_z":
            K.clave(P["cadera"], f, location=(0, 0, val))
        elif nombre == "mirada":
            K.clave(P["mirada"], f, location=val)
        else:
            K.clave(P[nombre], f, rotation_euler=val)


def parpadeos(P, frames):
    for pa in P["parpados"]:
        K.clave(pa, 0, scale=(1, 1, 0.35))
        for f in frames:
            K.clave(pa, f, scale=(1, 1, 0.35))
            K.clave(pa, f + 2, scale=(1, 1, 1.0))
            K.clave(pa, f + 4, scale=(1, 1, 0.35))


def respira(P, f0, f1):
    for f in range(f0, f1 + 1, 15):
        s = 1 + 0.01 * math.sin(f / 15 * math.pi)
        P["torso"].scale = (s, s, 1)
        P["torso"].keyframe_insert("scale", frame=f)


def empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0=None, lente1=None, lineal=True):
    K.camara_movimiento(cam, f0, f1, desde, hacia, mira0, mira1, pasos=8)
    if lente0:
        cam.data.lens = lente0
        cam.data.keyframe_insert("lens", frame=f0)
        cam.data.lens = lente1
        cam.data.keyframe_insert("lens", frame=f1)
    if lineal:
        for ad in (cam.animation_data, cam.data.animation_data):
            if ad and ad.action:
                for fc in ad.action.fcurves:
                    for k in fc.keyframe_points:
                        k.interpolation = "LINEAR"


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def fondo_arboles(semilla=2):
    random.seed(semilla)
    for i in range(14):
        x = random.uniform(-40, 40)
        y = random.uniform(38, 60)
        arbol((x, y, 0), alto=random.uniform(5, 8), radio=random.uniform(2.2, 3.5), semilla=i + semilla)


def plano_campo(N):
    """Cámara baja avanzando entre los surcos del maizal; relámpago al fondo."""
    suelo(surcos=(-12.6, 12.6, -6, 30, 0.9))
    milpa([(-12.6, 12.6, -6, 26)], semilla=3, N=N, fuerza=0.28)
    casa((7, 34, 0), rot=0.4, rota=True)
    fondo_arboles()
    luz_tormenta(N, rayos=(26,))
    cam = K.camara((0.05, -3.0, 0.95), (0, 20, 2.6), lente=24, fstop=5.6)
    empuje(cam, 0, N - 1, (0.05, -3.0, 0.95), (0.0, -0.6, 1.05), (0, 20, 2.8), (0, 20, 2.4))
    K.temblor_camara(cam, 0.012, 30)


def plano_casa(N):
    """La casita bajo la tormenta, con un pedazo de techo volando."""
    suelo()
    casa((0, 0, 0), rot=-0.35, rota=True)
    milpa([(-14, -4.5, -3, 16), (6.5, 14, -3, 16), (-4.5, 6.5, 4, 16)], semilla=7, N=N, fuerza=0.3, pasillo=0.0)
    escombros((0.5, -3.5), 2.5, n=30)
    fondo_arboles(5)
    arbol((-6, 8, 0), alto=6, radio=3, semilla=31)
    luz_tormenta(N, rayos=(44,))
    # lámina de techo que vuela
    ml = K.mat_textura("lamina", (0.05, 0.05, 0.055), (0.12, 0.12, 0.13), escala=4, bump=0.3, rough=0.4)
    lam = K.caja("lamina", (0, 0, 0), (1.4, 0.9, 0.03), ml, borde=0, bisel=0)
    for i, f in enumerate(range(0, N, 3)):
        k = f / N
        K.clave(lam, f, location=(-1.2 + 5.5 * k, -4.0 - 2.0 * k, 3.6 + 1.6 * k - 2.5 * (k - 0.5) ** 2),
                rotation_euler=(0.6 + 3.5 * k, 1.2 * k, 0.4 + 2.0 * k))
    cam = K.camara((3.0, -9.0, 1.4), (0, 0, 1.7), lente=30, fstop=5.6)
    empuje(cam, 0, N - 1, (3.0, -9.0, 1.4), (2.3, -7.2, 1.3), (0, 0, 2.0), (0, 0, 1.9))
    K.temblor_camara(cam, 0.01, 30)


def plano_tomas(N):
    """Tomás de espaldas en medio del maizal, manos a la cabeza; el rayo cae al fondo."""
    suelo(surcos=(-12.6, 12.6, -6, 30, 0.9))
    milpa([(-12.6, 12.6, -2, 26)], semilla=11, N=N, fuerza=0.28)
    casa((-6, 36, 0), rot=0.2, rota=False)
    fondo_arboles(9)
    luz_tormenta(N, rayos=(50, 56))
    P = tomas_real((0, 6.0, 0), rot_z=math.pi)
    pose(P, 0, **DE_PIE)
    manos = dict(upperarm01_L=[(Y, -2.0), (X, -0.25)], upperarm01_R=[(Y, 2.0), (X, -0.25)],
                 lowerarm01_L=[(Y, -2.0)], lowerarm01_R=[(Y, 2.0)])
    pose(P, 16, **manos, head=[(X, 0.2)], spine03=[(X, 0.1)])
    pose(P, 60, **manos, head=[(X, -0.15), (Z, 0.15)], spine03=[(X, 0.0)])
    pose(P, N - 1, **manos, head=[(X, -0.05), (Z, -0.2)], spine03=[(X, 0.05), (Z, -0.08)])
    cam = K.camara((0.45, 3.2, 1.35), (0, 9, 1.6), lente=30, fstop=4.0)
    empuje(cam, 0, N - 1, (0.45, 3.0, 1.3), (0.3, 4.0, 1.4), (0, 9, 1.7), (-0.1, 9, 1.8))
    K.temblor_camara(cam, 0.01, 30)


def plano_rodillas(N):
    """Frente a la casa en ruinas, Tomás cae de rodillas, junta las manos y mira al cielo."""
    suelo()
    casa((0.5, 6.0, 0), rot=0.15, rota=True)
    escombros((0, 2.5), 4.0, n=70, semilla=6)
    milpa([(-14, -5, -4, 16), (5.5, 14, -4, 16)], semilla=13, N=N, fuerza=0.28, pasillo=0.0)
    arbol((-4.5, 10, 0), alto=6, radio=3.2, semilla=41)
    arbol((6.5, 12, 0), alto=5.5, radio=2.6, semilla=42)
    cerca(-6, 1, -4, 9, n=6)
    fondo_arboles(3)
    luz_tormenta(N, rayos=(92,))
    K.luz("AREA", (1.5, -2.5, 2.5), 25, (0.6, 0.7, 1.0), radio=2.0, rot=(math.radians(55), 0, math.radians(20)))
    P = tomas_real((0, 0, 0), rot_z=0.85)
    abajo = dict(DE_PIE, head=[(X, 0.35)], neck02=[(X, 0.1)], spine03=[(X, 0.1)])
    pose(P, 0, **abajo, baja=0.0)
    pose(P, 22, **abajo, baja=0.0)
    # baja: primero una rodilla, luego la otra
    pose(P, 34, **dict(abajo, upperleg01_L=[(X, -1.2)], lowerleg01_L=[(X, 1.25)], upperleg01_R=[(X, -0.1)],
                       lowerleg01_R=[(X, 1.3)], foot_R=[(X, 0.4)], spine03=[(X, 0.3)]), baja=0.3)
    rodillas = dict(abajo, upperleg01_L=[(X, -0.05)], upperleg01_R=[(X, -0.05)], lowerleg01_L=[(X, 1.55)],
                    lowerleg01_R=[(X, 1.55)], foot_L=[(X, 0.5)], foot_R=[(X, 0.5)], spine03=[(X, 0.15)])
    pose(P, 48, **rodillas, baja=0.45)
    rezo = dict(upperarm01_L=[(Y, 0.85), (X, -0.35), (Z, -0.12)], upperarm01_R=[(Y, -0.85), (X, -0.35), (Z, 0.12)],
                lowerarm01_L=[(X, -1.1), (Z, -0.5)], lowerarm01_R=[(X, -1.1), (Z, 0.5)])
    pose(P, 64, **dict(rodillas, **rezo, head=[(X, 0.3)]), baja=0.45)
    pose(P, 76, **dict(rodillas, **rezo, head=[(X, 0.25)]), baja=0.45)
    arriba = dict(rodillas, **rezo, head=[(X, -0.45)], neck02=[(X, -0.15)], spine03=[(X, 0.05)],
                  eye_L=[(X, -0.25)], eye_R=[(X, -0.25)])
    pose(P, 92, **arriba, baja=0.45)
    pose(P, N - 1, **dict(arriba, head=[(X, -0.5), (Z, 0.04)]), baja=0.45)
    cam = K.camara((1.1, -3.4, 1.0), (0, 0, 0.95), lente=32, fstop=2.8)
    empuje(cam, 0, N - 1, (1.15, -3.6, 1.05), (0.8, -2.2, 0.95), (0, 0, 1.0), (0, 0, 1.0))
    K.temblor_camara(cam, 0.006, 40)


def plano_retrato(N):
    """Prueba del personaje (no va en el video)."""
    suelo()
    luz_tormenta(N)
    K.luz("AREA", (1.5, -2.5, 2.5), 40, (0.8, 0.85, 1.0), radio=2.0, rot=(math.radians(55), 0, math.radians(20)))
    tomas_real((0, 0, 0), rot_z=0.3)
    if os.environ.get("CERCA"):
        K.camara((0.15, -1.0, 1.62), (0, 0, 1.55), lente=50, fstop=8)
    else:
        K.camara((0.3, -2.6, 1.3), (0, 0, 1.0), lente=35, fstop=8)


PLANOS = {"campo": plano_campo, "casa": plano_casa, "tomas": plano_tomas, "rodillas": plano_rodillas,
          "retrato": plano_retrato}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    nombre, N, out = argv[0], int(argv[1]), argv[2]
    ancho, alto, muestras = (int(a) for a in argv[3:6]) if len(argv) >= 6 else (720, 1280, 16)
    prueba = float(argv[6]) if len(argv) >= 7 else None
    s = K.escena_nueva(ancho, alto, 30, muestras)
    s.view_settings.look = "Medium High Contrast"
    s.eevee.use_motion_blur = False
    PLANOS[nombre](N)
    s.frame_start, s.frame_end = 0, N - 1
    os.makedirs(out, exist_ok=True)
    if prueba is not None:
        s.frame_set(int(prueba * (N - 1)))
        s.render.filepath = os.path.join(out, "prueba_%s.png" % nombre)
        bpy.ops.render.render(write_still=True)
        return
    s.render.filepath = os.path.join(out, "f_")
    s.render.use_overwrite = False
    bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
