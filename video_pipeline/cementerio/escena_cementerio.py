# -*- coding: utf-8 -*-
"""
escena_cementerio.py — cementerio de campo (Blender, EEVEE) para el corto vertical de 10 s.
Entorno realista (tumbas encaladas, palmas, hierba, niebla) y una niña tipo muñeco
(cabeza esférica con cara 2D, cuerpo de cápsula y contorno negro).

    blender -b --python escena_cementerio.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
"""
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "blender3d"))
import kit3d as K  # noqa: E402

TEX = os.path.join(AQUI, "tex")

COL_X = [-10.3, -9.0, -6.9, -5.6, -3.5, -2.2, 2.2, 3.5, 5.6, 6.9, 9.0, 10.3]
FILAS_Y = [2.9 * i for i in range(1, 14)]
HUECO = {(5.6, 11.6), (6.9, 11.6), (-5.6, 26.1)}   # claro de la tumba de tierra y tumba olvidada
ESCALA = 1.0


# ---------------------------------------------------------------------------
# materiales
# ---------------------------------------------------------------------------
def mat_cal(nombre, tinte):
    """Cal vieja: color con manchas de humedad y relieve."""
    tinte = tuple(t * 0.62 for t in tinte)
    c1 = tuple(t * 0.62 for t in tinte)
    m = K.mat_textura(nombre, c1, tinte, escala=1.6, bump=0.45, rough=0.92, detalle=12)
    return m


def mat_hierba():
    m = bpy.data.materials.new("hierba")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    at = nt.nodes.new("ShaderNodeVertexColor")
    at.layer_name = "col"
    nt.links.new(at.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.7
    b.inputs["Specular IOR Level"].default_value = 0.3
    b.inputs["Subsurface Weight"].default_value = 0.0
    return m


def mat_tarjeta(ruta, nombre, emision=0.0):
    m = K.mat_imagen(ruta, rough=0.85)
    m = m.copy()
    m.name = nombre
    m.use_backface_culling = False
    if emision:
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tex = [n for n in nt.nodes if n.type == "TEX_IMAGE"][0]
        nt.links.new(tex.outputs["Color"], b.inputs["Emission Color"])
        b.inputs["Emission Strength"].default_value = emision
    return m


# ---------------------------------------------------------------------------
# entorno
# ---------------------------------------------------------------------------
def suelo():
    m = K.mat_textura("tierra", (0.07, 0.065, 0.04), (0.12, 0.14, 0.07), escala=0.35, bump=0.4,
                      rough=0.95, detalle=12)
    K.plano("suelo", (0, 20, 0), (120, 120), m)
    # camino central de tierra apisonada
    mc = K.mat_textura("camino", (0.08, 0.075, 0.06), (0.15, 0.14, 0.11), escala=1.2, bump=0.5)
    K.plano("camino", (0, 18, 0.004), (2.4, 50), mc)


def hierba(zonas, n_total, semilla=11, alto=(0.12, 0.45)):
    """Hierba como una sola malla de hojitas triangulares con color por vértice."""
    random.seed(semilla)
    me = bpy.data.meshes.new("hierba")
    bm = bmesh.new()
    col = bm.loops.layers.color.new("col")
    area_tot = sum((x1 - x0) * (y1 - y0) for x0, y0, x1, y1, _ in zonas)
    for x0, y0, x1, y1, dens in zonas:
        n = int(n_total * (x1 - x0) * (y1 - y0) / area_tot * dens)
        for _ in range(n):
            x, y = random.uniform(x0, x1), random.uniform(y0, y1)
            if _dentro_tumba(x, y):
                continue
            # mata de 3 hojas
            for _k in range(5):
                h = random.uniform(*alto) * random.uniform(0.6, 1.0)
                a = random.uniform(0, 2 * math.pi)
                w = random.uniform(0.006, 0.012)
                lean = random.uniform(0.05, 0.4) * h
                dx, dy = math.cos(a), math.sin(a)
                px, py = -dy * w, dx * w
                v1 = bm.verts.new((x + px, y + py, 0))
                v2 = bm.verts.new((x - px, y - py, 0))
                v3 = bm.verts.new((x + dx * lean, y + dy * lean, h))
                f = bm.faces.new((v1, v2, v3))
                g = random.uniform(0.5, 1.0)
                seca = random.random() < 0.2
                base = (0.05 * g, 0.08 * g, 0.025 * g, 1) if not seca else (0.16 * g, 0.14 * g, 0.07 * g, 1)
                punta = (0.3 * g, 0.42 * g, 0.13 * g, 1) if not seca else (0.45 * g, 0.4 * g, 0.2 * g, 1)
                f.loops[0][col] = base
                f.loops[1][col] = base
                f.loops[2][col] = punta
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("hierba", me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(mat_hierba())
    return o


def _dentro_tumba(x, y):
    for cx in COL_X:
        if abs(x - cx) < 0.5:
            for cy in FILAS_Y:
                if abs(y - cy) < 1.05 and (cx, cy) not in HUECO:
                    return True
    return False


def cruz_blanca(pos, alto, m, rot=0.0):
    x, y, z = pos
    K.caja("cruz_v", (x, y, z + alto / 2), (0.1, 0.1, alto), m, rot=(0, 0, rot), borde=0, bisel=0.01)
    K.caja("cruz_h", (x, y, z + alto * 0.72), (0.42 * alto / 0.9, 0.1, 0.1), m, rot=(0, 0, rot),
           borde=0, bisel=0.01)


def cruz_hierro(pos, alto, m, rot=0.0):
    """Cruz de hierro forjado con aro y volutas."""
    x, y, z = pos
    p = K.vacio("cruz_hierro", (x, y, z))
    p.rotation_euler = (0, 0, rot)
    K.caja("v", (0, 0, alto / 2), (0.035, 0.035, alto), m, padre=p, borde=0, bisel=0)
    K.caja("h", (0, 0, alto * 0.68), (alto * 0.55, 0.035, 0.035), m, padre=p, borde=0, bisel=0)
    K.toro("aro", (0, 0, alto * 0.68), alto * 0.17, 0.013, m, rot=(math.pi / 2, 0, 0), padre=p)
    for sx in (-1, 1):
        K.toro("voluta", (sx * alto * 0.3, 0, alto * 0.68), 0.045, 0.01, m, rot=(math.pi / 2, 0, 0),
               padre=p)
    K.toro("punta", (0, 0, alto + 0.04), 0.045, 0.01, m, rot=(math.pi / 2, 0, 0), padre=p)
    K.caja("placa", (0, -0.01, alto * 0.38), (0.12, 0.02, 0.14), m, padre=p, borde=0, bisel=0)
    return p


def vela(pos, encendida=True, alto=0.16):
    x, y, z = pos
    mv = K.mat("cera", (0.85, 0.82, 0.72), rough=0.5, coat=0.0)
    K.cilindro("vela", (x, y, z + alto / 2), 0.022, alto, mv, borde=0, seg=12)
    if encendida:
        K.esfera("llama", (x, y, z + alto + 0.03), 0.014, K.mat_emision("llama", (1.0, 0.6, 0.2), 30),
                 escala=(1, 1, 1.9), borde=0, seg=10)
        return K.luz("POINT", (x, y, z + alto + 0.08), 2.5, (1.0, 0.62, 0.3), radio=0.02)


def florero(pos):
    x, y, z = pos
    K.cilindro("florero", (x, y, z + 0.09), 0.05, 0.18, K.mat("loza", (0.9, 0.9, 0.88), rough=0.2,
                                                                      coat=0.6), borde=0, seg=16, radio2=0.03)
    random.seed(int(x * 100 + y * 10))
    colores = [(0.6, 0.15, 0.4), (0.9, 0.8, 0.2), (0.85, 0.3, 0.2), (0.55, 0.45, 0.85)]
    mt = K.mat("tallo", (0.12, 0.22, 0.08), rough=0.8, coat=0)
    for i in range(4):
        dx, dy = random.uniform(-0.06, 0.06), random.uniform(-0.04, 0.04)
        K.cilindro("tallo", (x + dx / 2, y + dy / 2, z + 0.3), 0.004, 0.25, mt, rot=(dy * 3, -dx * 3, 0),
                   borde=0, seg=6)
        K.esfera("flor", (x + dx, y + dy, z + 0.43), 0.03, K.mat("flor%d" % i, colores[i], rough=0.6, coat=0),
                 escala=(1, 1, 0.6), borde=0, seg=10)


def tumba(cx, cy, mats, m_hierro, rnd):
    alto = rnd.uniform(0.45, 0.85)
    m = rnd.choice(mats)
    K.caja("tumba", (cx, cy, alto / 2), (1.1, 2.1, alto), m, borde=0, bisel=0.03)
    if rnd.random() < 0.45:   # segundo nivel
        a2 = rnd.uniform(0.25, 0.4)
        K.caja("tumba2", (cx, cy + 0.15, alto + a2 / 2), (0.85, 1.6, a2), m, borde=0, bisel=0.03)
        alto += a2
    if rnd.random() < 0.35:   # cabecera
        K.caja("cabecera", (cx, cy + 0.9, alto + 0.35), (1.0, 0.18, 0.7), m, borde=0, bisel=0.03)
    r = rnd.random()
    cab_y = cy + 0.75
    if r < 0.45:
        cruz_blanca((cx, cab_y, alto), rnd.uniform(0.6, 1.1), m, rot=rnd.uniform(-0.08, 0.08))
    elif r < 0.85:
        cruz_hierro((cx, cab_y, alto), rnd.uniform(0.7, 1.05), m_hierro, rot=rnd.uniform(-0.1, 0.1))
    if rnd.random() < 0.3:
        florero((cx + rnd.uniform(-0.3, 0.3), cy - 0.8, alto))
    if rnd.random() < 0.18:
        vela((cx + rnd.uniform(-0.3, 0.3), cy - 0.6, alto), encendida=rnd.random() < 0.6)


def tumbas(semilla=5):
    rnd = random.Random(semilla)
    tintes = [(0.82, 0.84, 0.82), (0.72, 0.8, 0.86), (0.86, 0.76, 0.76), (0.86, 0.84, 0.74),
              (0.78, 0.78, 0.8)]
    mats = [mat_cal("cal%d" % i, t) for i, t in enumerate(tintes)]
    m_hierro = K.mat_textura("hierro", (0.02, 0.016, 0.015), (0.07, 0.045, 0.035), escala=20, bump=0.5,
                             rough=0.55)
    for cx in COL_X:
        for cy in FILAS_Y:
            if (cx, cy) in HUECO:
                continue
            tumba(cx, cy, mats, m_hierro, rnd)
    return mats, m_hierro


def muro(mats):
    m = mats[0]
    K.caja("muro_fondo", (0, 41, 1.0), (26, 0.4, 2.0), m, borde=0, bisel=0.03)
    for sx in (-1, 1):
        K.caja("muro_lado", (sx * 12.6, 19, 1.0), (0.4, 44, 2.0), m, borde=0, bisel=0.03)
        K.caja("muro_frente", (sx * 7.4, -3, 1.0), (10, 0.4, 2.0), m, borde=0, bisel=0.03)


def reja(m_hierro, mats):
    """Portón de hierro con pilares encalados; la hoja izquierda abierta."""
    for sx in (-1, 1):
        K.caja("pilar", (sx * 1.6, -3, 1.3), (0.5, 0.5, 2.6), mats[0], borde=0, bisel=0.03)
        K.caja("remate", (sx * 1.6, -3, 2.68), (0.62, 0.62, 0.16), mats[0], borde=0, bisel=0.02)
    for lado, sx, ang in (("i", -1, -1.2), ("d", 1, 0.12)):
        piv = K.vacio("bisagra_" + lado, (sx * 1.33, -3, 0))
        piv.rotation_euler = (0, 0, ang * -sx)
        ancho = 1.3
        for k in range(12):
            x = -sx * (0.06 + k * ancho / 12)
            h = 1.9 + 0.25 * math.sin(math.pi * k / 11)
            K.cilindro("barra", (x, 0, h / 2), 0.012, h, m_hierro, padre=piv, borde=0, seg=8)
            K.esfera("punta", (x, 0, h + 0.02), 0.022, m_hierro, escala=(1, 1, 1.6), padre=piv, borde=0, seg=8)
        for z in (0.35, 1.5):
            K.caja("trav", (-sx * ancho / 2, 0, z), (ancho, 0.03, 0.04), m_hierro, padre=piv, borde=0, bisel=0)
        K.toro("aro", (-sx * ancho / 2, 0, 0.95), 0.25, 0.012, m_hierro, rot=(math.pi / 2, 0, 0), padre=piv)


def palma(pos, alto=6.0, semilla=1, inclina=(0.0, 0.0)):
    rnd = random.Random(semilla)
    mt = K.mat_textura("tronco", (0.22, 0.2, 0.17), (0.38, 0.35, 0.3), escala=8, bump=0.7)
    x, y, z = pos
    p = Vector((x, y, z))
    pasos = 8
    curva = Vector((inclina[0], inclina[1], 0))
    for i in range(pasos):
        k = (i + 0.5) / pasos
        a = p + Vector((0, 0, alto * k)) + curva * (k * k)
        K.cilindro("tronco", a, 0.17 - 0.06 * k, alto / pasos * 1.1, mt,
                   rot=(-inclina[1] * 0.12 * k, inclina[0] * 0.12 * k, 0), borde=0, seg=12)
    copa = p + Vector((0, 0, alto)) + curva
    for i in range(11):
        ruta = os.path.join(TEX, "fronda_seca.png" if rnd.random() < 0.3 else "fronda_verde.png")
        fronda(copa, ang=2 * math.pi * i / 11 + rnd.uniform(-0.2, 0.2), largo=rnd.uniform(2.4, 3.2),
               caida=rnd.uniform(0.6, 1.3), ruta=ruta)


def fronda(base, ang, largo, caida, ruta):
    m = mat_tarjeta(ruta, "fronda")
    me = bpy.data.meshes.new("fronda")
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    n = 10
    ancho = largo * 0.26
    filas = []
    for i in range(n + 1):
        t = i / n
        d = largo * t
        zc = 0.5 * largo * t - caida * largo * t * t
        filas.append((bm.verts.new((-ancho / 2, d, zc + 0.05 * t)), bm.verts.new((ancho / 2, d, zc + 0.05 * t)), t))
    for i in range(n):
        a0, b0, t0 = filas[i]
        a1, b1, t1 = filas[i + 1]
        f = bm.faces.new((a0, b0, b1, a1))
        for lp, (u, v) in zip(f.loops, ((0, t0), (1, t0), (1, t1), (0, t1))):
            lp[uv].uv = (u, 1 - v)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("fronda", me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(m)
    o.location = base
    o.rotation_euler = (0, 0, ang)
    return o


def tarjetas_fondo():
    m1 = mat_tarjeta(os.path.join(TEX, "arboleda.png"), "arboleda")
    m2 = mat_tarjeta(os.path.join(TEX, "arboleda2.png"), "arboleda2")
    K.plano("fondo1", (0, 48, 6), (50, 25), m1, rot=(math.pi / 2, 0, 0))
    K.plano("fondo2", (6, 58, 8), (70, 35), m2, rot=(math.pi / 2, 0, 0))
    for sx in (-1, 1):
        K.plano("lado", (sx * 18, 20, 5), (60, 20), m2, rot=(math.pi / 2, 0, sx * math.pi / 2))
    K.plano("frente", (0, -14, 6), (50, 25), m1, rot=(math.pi / 2, 0, math.pi))


def plantas(semilla=8):
    """Hojas anchas al pie de muros y tumbas."""
    rnd = random.Random(semilla)
    m = mat_tarjeta(os.path.join(TEX, "hoja.png"), "hoja")
    for _ in range(70):
        x = rnd.choice([rnd.uniform(-12, -11), rnd.uniform(11, 12), rnd.uniform(-1.6, 1.6)])
        y = rnd.uniform(-2, 40)
        if abs(x) < 1.6:
            x = rnd.choice([-1, 1]) * rnd.uniform(1.25, 1.55)
        for k in range(3):
            o = K.plano("hoja", (x, y, 0.2), (0.35, 0.45), m,
                        rot=(rnd.uniform(0.6, 1.2), 0, rnd.uniform(0, 6.3)))


def ciudad_muertos(semilla=5, hierba_n=70000):
    suelo()
    mats, m_hierro = tumbas(semilla)
    muro(mats)
    reja(m_hierro, mats)
    tarjetas_fondo()
    plantas()
    for i, (x, y, a, inc) in enumerate([(-12, 6, 6.5, (1.2, 0)), (11.5, 3, 7.0, (-1.5, 0.3)),
                                        (-11.8, 20, 7.5, (1.0, 0.5)), (12, 24, 6.2, (-1.0, 0)),
                                        (-7.95, 30.4, 6.8, (0.6, 0)), (7.8, 17.2, 6.0, (-0.8, 0.4)),
                                        (-7.8, 9.6, 5.5, (0.5, -0.3)), (-12, 36, 7, (0.8, 0)),
                                        (11.2, 37, 6.6, (-0.7, 0)), (3.0, -6, 6.4, (0.5, 0))]):
        palma((x, y, 0), a, semilla=i + 1, inclina=inc)
    hierba([(-12.4, -2.5, 12.4, 40.5, 1.0), (-14, -12, 14, -3.3, 0.6)], hierba_n)
    return mats, m_hierro


def tierra_roja(pos, velas=True):
    x, y, z = pos
    m = K.mat_textura("tierra_roja", (0.28, 0.08, 0.04), (0.45, 0.16, 0.07), escala=9, bump=0.9,
                      rough=0.95, detalle=14)
    o = K.esfera("monticulo", (x, y, -0.05), 1.0, m, escala=(0.55, 1.05, 0.28), borde=0, seg=48)
    d = o.modifiers.new("relieve", "DISPLACE")
    t = bpy.data.textures.new("grumos", "CLOUDS")
    t.noise_scale = 0.12
    d.texture = t
    d.strength = 0.06
    rnd = random.Random(4)
    mp = K.mat("piedra", (0.85, 0.85, 0.82), rough=0.6, coat=0)
    for i in range(22):
        a = 2 * math.pi * i / 22
        px, py = x + math.cos(a) * 0.72, y + math.sin(a) * 1.25
        K.esfera("piedra", (px, py, 0.02), 0.06, mp, escala=(1, 1.2, 0.5), borde=0, seg=10)
    for dx, dy in ((-0.65, -1.0), (0.6, -1.15), (-0.75, 0.6)):
        vela((x + dx, y + dy, 0.0), alto=0.12, encendida=velas)


# ---------------------------------------------------------------------------
# la niña
# ---------------------------------------------------------------------------
def nina(pos, rot_z=0.0, cara="normal"):
    P = {}
    raiz = K.vacio("nina", pos)
    raiz.rotation_euler = (0, 0, rot_z)
    P["raiz"] = raiz
    m_piel = K.mat("piel", (0.3, 0.13, 0.06), rough=0.7, coat=0.05)
    m_vest = K.mat("vestido", (0.72, 0.6, 0.36), rough=0.8, coat=0.0)
    m_neg = K.mat("negro", (0.03, 0.02, 0.02), rough=0.6, coat=0)
    m_rojo = K.mat("lazo", (0.6, 0.06, 0.05), rough=0.5, coat=0.1)
    m_pelo = K.mat("pelo", (0.04, 0.025, 0.02), rough=0.6, coat=0.1)
    cuerpo = K.vacio("cuerpo", (0, 0, 0), raiz)
    P["cuerpo"] = cuerpo
    # piernas finas
    for lado, sx in (("i", -1), ("d", 1)):
        piv = K.vacio("pierna_" + lado, (sx * 0.06, 0, 0.3), cuerpo)
        P["pierna_" + lado] = piv
        K.cilindro("pierna", (0, 0, -0.14), 0.022, 0.3, m_neg, padre=piv, borde=0.006, seg=10)
        K.esfera("pie", (0, -0.03, -0.29), 0.035, m_neg, escala=(1, 1.6, 0.6), padre=piv, borde=0.006, seg=12)
    # cuerpo en cápsula (vestido)
    K.cilindro("vestido", (0, 0, 0.58), 0.19, 0.5, m_vest, padre=cuerpo, borde=0.018, seg=40)
    K.esfera("hombros", (0, 0, 0.83), 0.19, m_vest, escala=(1, 1, 0.55), padre=cuerpo, borde=0.018, seg=40)
    K.esfera("ruedo", (0, 0, 0.33), 0.19, m_vest, escala=(1, 1, 0.25), padre=cuerpo, borde=0.018, seg=40)
    # brazos: palitos negros con manos redondas
    for lado, sx in (("i", -1), ("d", 1)):
        piv = K.vacio("brazo_" + lado, (sx * 0.17, 0, 0.8), cuerpo)
        P["brazo_" + lado] = piv
        K.cilindro("brazo", (0, 0, -0.16), 0.016, 0.32, m_neg, padre=piv, borde=0.005, seg=8)
        K.esfera("mano", (0, 0, -0.33), 0.035, m_piel, padre=piv, borde=0.008, seg=12)
        piv.rotation_euler = (0, sx * 0.15, 0)
    # cabeza
    cab = K.vacio("cabeza", (0, 0, 1.08), cuerpo)
    P["cabeza"] = cab
    K.esfera("craneo", (0, 0, 0), 0.24, m_piel, escala=(1, 0.86, 0.95), padre=cab, borde=0.02, seg=48)
    K.esfera("pelo", (0, 0.03, 0.05), 0.243, m_pelo, escala=(1.0, 0.86, 0.9), padre=cab, borde=0, seg=48)
    # la raya del pelo deja libre la cara: casquete sólo arriba y atrás
    pel = bpy.data.objects[[o.name for o in bpy.data.objects if o.name.startswith("pelo")][-1]]
    bis = pel.modifiers.new("corte", "BOOLEAN")
    corte = K.caja("corte_cara", (0, -0.2, -0.04), (0.6, 0.3, 0.36), None, padre=cab, borde=0, bisel=0)
    corte.hide_render = True
    corte.hide_viewport = True
    bis.object = corte
    bis.operation = "DIFFERENCE"
    for sx in (-1, 1):   # trenzas
        for k in range(4):
            K.esfera("trenza", (sx * 0.25, 0.02, -0.02 - k * 0.075), 0.045 - k * 0.004, m_pelo, padre=cab,
                     borde=0.006, seg=14)
        K.esfera("lazo", (sx * 0.25, 0.02, -0.3), 0.022, m_rojo, escala=(1.4, 1, 0.8), padre=cab, borde=0.006,
                 seg=12)
    # caras 2D (una por expresión, se alternan con hide_render)
    P["caras"] = {}
    for nombre in ("normal", "parpadeo", "seria", "seria_parpadeo", "mira", "susurro", "miedo", "triste",
                   "triste_parpadeo"):
        mc = K.mat_imagen(os.path.join(TEX, "cara_%s.png" % nombre), rough=0.7)
        o = K.plano("cara_" + nombre, (0, -0.212, -0.01), (0.42, 0.42), mc, rot=(math.pi / 2, 0, 0), padre=cab)
        # curvar el plano siguiendo la cabeza
        sd = o.modifiers.new("sub", "SUBSURF")
        sd.levels = 2
        sd.subdivision_type = "SIMPLE"
        cv = o.modifiers.new("curva", "SIMPLE_DEFORM")
        cv.deform_method = "BEND"
        cv.angle = 0.9
        cv.deform_axis = "Z"
        o.hide_render = nombre != cara
        P["caras"][nombre] = o
    return P


def poner_cara(P, nombre, f):
    for n, o in P["caras"].items():
        o.hide_render = n != nombre
        o.keyframe_insert("hide_render", frame=f)
        o.hide_viewport = o.hide_render
    for o in P["caras"].values():
        fc = o.animation_data.action.fcurves.find("hide_render")
        for k in fc.keyframe_points:
            k.interpolation = "CONSTANT"


def parpadeos(P, base, frames, N):
    poner_cara(P, base, 0)
    for f in frames:
        if f + 4 < N:
            poner_cara(P, base + "_parpadeo" if base in ("seria", "triste") else "parpadeo", f)
            poner_cara(P, base, f + 4)


def caminar(P, f0, f1, desde, hacia, paso=9):
    raiz = P["raiz"]
    for f in range(f0, f1 + 1, 3):
        k = (f - f0) / max(1, f1 - f0)
        p = Vector(desde).lerp(Vector(hacia), k)
        fase = (f - f0) / paso * math.pi
        K.clave(raiz, f, location=(p.x, p.y, p.z + abs(math.sin(fase)) * 0.035))
        K.clave(P["cuerpo"], f, rotation_euler=(0, math.sin(fase) * 0.06, 0))
        K.clave(P["pierna_i"], f, rotation_euler=(math.sin(fase) * 0.45, 0, 0))
        K.clave(P["pierna_d"], f, rotation_euler=(-math.sin(fase) * 0.45, 0, 0))
        K.clave(P["brazo_i"], f, rotation_euler=(-math.sin(fase) * 0.35, -0.15, 0))
        K.clave(P["brazo_d"], f, rotation_euler=(math.sin(fase) * 0.35, 0.15, 0))


def respirar(P, f0, f1):
    for f in range(f0, f1 + 1, 12):
        s = 1 + 0.012 * math.sin(f / 12 * math.pi)
        K.clave(P["cuerpo"], f, scale=(s, s, 1 / s))


# ---------------------------------------------------------------------------
# luz y cámara
# ---------------------------------------------------------------------------
def nublado(fuerza=1.0):
    K.mundo((0.42, 0.44, 0.46), fuerza, color_alto=(0.62, 0.64, 0.66))
    sol = K.luz("SUN", (0, 0, 20), 1.6, (0.95, 0.93, 0.9), rot=(math.radians(50), 0, math.radians(30)),
                angulo=math.radians(18))
    K.niebla(0.04, (0.62, 0.64, 0.66), fin=70)
    return sol


def atardecer_morado(fuerza=0.55):
    K.mundo((0.2, 0.17, 0.28), fuerza, color_alto=(0.3, 0.26, 0.42))
    sol = K.luz("SUN", (0, 0, 20), 0.5, (0.55, 0.5, 0.85), rot=(math.radians(70), 0, math.radians(-40)),
                angulo=math.radians(12))
    K.niebla(0.03, (0.32, 0.28, 0.45), fin=60)
    return sol


def empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0=None, lente1=None):
    K.camara_movimiento(cam, f0, f1, desde, hacia, mira0, mira1, pasos=8)
    if lente0:
        cam.data.lens = lente0
        cam.data.keyframe_insert("lens", frame=f0)
        cam.data.lens = lente1
        cam.data.keyframe_insert("lens", frame=f1)
    # movimiento lineal suave (como el "zoom lento" de la referencia)
    for ad in (cam.animation_data, cam.data.animation_data):
        if ad and ad.action:
            for fc in ad.action.fcurves:
                for k in fc.keyframe_points:
                    k.interpolation = "LINEAR"


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def plano_reja(N):
    """Afuera del portón, la cámara avanza lenta hacia el cementerio."""
    ciudad_muertos()
    nublado(1.0)
    cam = K.camara((0.9, -10.5, 1.65), (0, 8, 1.2), lente=24, fstop=8)
    empuje(cam, 0, N - 1, (0.9, -10.5, 1.65), (0.4, -6.4, 1.55), (0.2, 8, 1.3), (0, 10, 1.15))


def plano_cruces(N):
    """Filas de tumbas con cruces y velas; la luz baja (las seis de la tarde)."""
    ciudad_muertos()
    sol = nublado(1.0)
    cam = K.camara((-4.4, 1.0, 2.5), (-2.2, 12, 0.9), lente=28, fstop=6)
    empuje(cam, 0, N - 1, (-4.4, 1.0, 2.5), (-4.0, 3.6, 2.1), (-2.6, 12, 1.0), (-2.2, 13, 0.85))
    w = bpy.context.scene.world.node_tree.nodes["Background"]
    w.inputs["Strength"].default_value = 1.0
    w.inputs["Strength"].keyframe_insert("default_value", frame=0)
    w.inputs["Strength"].default_value = 0.55
    w.inputs["Strength"].keyframe_insert("default_value", frame=N - 1)
    K.clave(sol.data, 0, energy=1.6)
    K.clave(sol.data, N - 1, energy=0.6)


NINA_C1 = ((4.55, 15.8, 0.0), (4.55, 13.2, 0.0))


def plano_camina(N):
    """La niña camina sola entre las tumbas al anochecer."""
    ciudad_muertos(hierba_n=90000)
    tierra_roja((5.6, 11.4, 0))
    atardecer_morado(0.75)
    P = nina(NINA_C1[0], rot_z=0.0, cara="seria")
    caminar(P, 0, N - 1, *NINA_C1)
    parpadeos(P, "seria", [30, 75], N)
    cam = K.camara((4.45, 6.8, 1.25), (4.55, 14, 0.9), lente=40, fstop=3.5)
    empuje(cam, 0, N - 1, (4.45, 6.8, 1.25), (4.5, 8.4, 1.2), (4.55, 15, 0.85), (4.55, 13.5, 0.85))
    bpy.data.objects[cam["foco"]].location = NINA_C1[1]
    K.luz("POINT", (3.6, 11.0, 1.6), 25, (1.0, 0.65, 0.4), radio=0.3)


def plano_cruz(N):
    """Junto a la tumba de tierra sin cruz: la niña voltea a mirarnos."""
    ciudad_muertos(hierba_n=90000)
    tierra_roja((5.6, 11.4, 0))
    atardecer_morado(0.6)
    pos = (6.45, 12.55, 0)
    P = nina(pos, rot_z=math.radians(-35), cara="seria")
    respirar(P, 0, N)
    cab = P["cabeza"]
    t_gira = int(N * 0.45)
    K.clave(cab, 0, rotation_euler=(0, 0, math.radians(35)))
    K.clave(cab, t_gira, rotation_euler=(0, 0, math.radians(35)))
    K.clave(cab, t_gira + 10, rotation_euler=(math.radians(-4), 0, math.radians(30)))
    K.suavizar(cab)
    poner_cara(P, "seria", 0)
    poner_cara(P, "seria_parpadeo", 14)
    poner_cara(P, "seria", 18)
    poner_cara(P, "mira", t_gira + 6)
    cam = K.camara((5.2, 9.0, 1.0), (6.4, 12.5, 0.9), lente=40, fstop=2.8)
    empuje(cam, 0, N - 1, (5.2, 9.0, 1.0), (6.0, 11.2, 1.13), (6.3, 12.5, 0.85), (6.42, 12.55, 1.08),
           lente0=40, lente1=48)
    bpy.data.objects[cam["foco"]].location = (6.45, 12.5, 1.08)
    K.luz("POINT", (5.4, 11.2, 1.4), 12, (1.0, 0.62, 0.35), radio=0.2)
    K.luz("SPOT", (5.6, 10.0, 2.2), 30, (0.7, 0.65, 1.0), radio=0.3,
          rot=(math.radians(55), 0, math.radians(-20)))


PLANOS = {"reja": plano_reja, "cruces": plano_cruces, "camina": plano_camina, "cruz": plano_cruz}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    nombre, N, out = argv[0], int(argv[1]), argv[2]
    ancho, alto, muestras = (int(a) for a in argv[3:6]) if len(argv) >= 6 else (720, 1280, 16)
    prueba = float(argv[6]) if len(argv) >= 7 else None
    s = K.escena_nueva(ancho, alto, 30, muestras)
    s.view_settings.look = "Medium Contrast"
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
