# -*- coding: utf-8 -*-
"""
escena_silbon.py — leyenda venezolana de El Silbón, corto vertical de 50 s en Blender (EEVEE).
Llano de noche con luna, palmas y pasto alto; personajes humanos realistas con esqueleto
(blender3d/humano.py): el joven llanero, su padre, el abuelo, un viajero y el Silbón
(altísimo, flaco, sombrero y saco de huesos al hombro).

    blender -b --python escena_silbon.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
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
import humano as Hm  # noqa: E402
import escena_tormenta as T  # noqa: E402
import escena_pedro as EP  # noqa: E402

X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
FPS = 30
DE_PIE = EP.DE_PIE


# ---------------------------------------------------------------------------
# accesorios pegados a huesos
# ---------------------------------------------------------------------------
def pegar(P, o, hueso, desplaza=(0, 0, 0), rot=(0, 0, 0), origen=0):
    """Pega el objeto o al hueso (en pose de reposo): desplaza es relativo a la cabeza/cola del hueso."""
    arm = P["arm"]
    bpy.context.view_layer.update()
    base = P["J"][hueso][origen]
    o.parent = arm
    o.parent_type = "BONE"
    o.parent_bone = hueso
    bpy.context.view_layer.update()
    o.matrix_world = arm.matrix_world @ Matrix.Translation(base + Vector(desplaza)) @ \
        Euler(rot).to_matrix().to_4x4()


def sombrero(P, color=(0.42, 0.33, 0.18), ala=0.2, alto=0.11, inclina=0.0, cinta=(0.05, 0.03, 0.02)):
    """Sombrero llanero (de cogollo): ala ancha, copa y cinta; pegado a la cabeza."""
    mp = K.mat_textura("paja_%s" % P["arm"].name, tuple(c * 0.6 for c in color), color, escala=60, bump=0.6,
                       rough=0.85, detalle=4)
    mc = K.mat("cinta", cinta, rough=0.6, coat=0)
    raiz = K.vacio("sombrero", (0, 0, 0))
    K.cilindro("ala", (0, 0, 0), ala, 0.012, mp, padre=raiz, borde=0, seg=40)
    K.cilindro("copa", (0, 0, alto / 2), 0.1, alto, mp, padre=raiz, borde=0, seg=32, radio2=0.088)
    K.cilindro("cinta", (0, 0, 0.018), 0.102, 0.026, mc, padre=raiz, borde=0, seg=32)
    # el ala se curva un poco hacia abajo por delante y por detrás
    top = P["J"]["head"][1]
    base = P["J"]["head"][0]
    alto_cabeza = top.z - base.z
    pegar(P, raiz, "head", desplaza=(0, 0.01, -(top.z - base.z) + alto_cabeza * 0.78 - 0.07),
          rot=(inclina, 0, 0), origen=1)
    raiz.location.z += 0.0
    return raiz


def farol(P, hueso="wrist.R"):
    """Farol de kerosén colgando de la mano, con su luz."""
    mm = K.mat("lata", (0.12, 0.1, 0.07), rough=0.4, coat=0.2)
    raiz = K.vacio("farol", (0, 0, 0))
    K.cilindro("base", (0, 0, -0.16), 0.06, 0.03, mm, padre=raiz, borde=0, seg=16)
    K.cilindro("tapa", (0, 0, -0.02), 0.05, 0.04, mm, padre=raiz, borde=0, seg=16, radio2=0.02)
    vid = K.mat_emision("llama", (1.0, 0.6, 0.25), 9.0)
    K.cilindro("vidrio", (0, 0, -0.09), 0.045, 0.11, vid, padre=raiz, borde=0, seg=16)
    l = K.luz("POINT", (0, 0, 0), 25, (1.0, 0.6, 0.28), radio=0.05)
    l.parent = raiz
    l.location = (0, 0, -0.09)
    raiz.scale = (0.8, 0.8, 0.8)
    c = raiz.constraints.new("COPY_LOCATION")
    c.target = P["arm"]
    c.subtarget = hueso
    c.head_tail = 1.0
    raiz.location = (0, 0, 0)
    raiz.delta_location = (0, 0, -0.06)
    return raiz, l


def saco(P):
    """Saco de huesos al hombro derecho (cuelga por la espalda), con huesos asomando."""
    mt = K.mat_textura("arpillera", (0.17, 0.13, 0.08), (0.3, 0.24, 0.15), escala=90, bump=0.9, rough=0.95,
                       detalle=3)
    mh = K.mat_textura("hueso", (0.55, 0.5, 0.4), (0.75, 0.7, 0.6), escala=8, bump=0.3, rough=0.6)
    raiz = K.vacio("saco", (0, 0, 0))
    s = K.esfera("bolsa", (0, 0.05, -0.28), 0.2, mt, escala=(1.05, 0.9, 1.55), padre=raiz, borde=0, seg=24)
    d = s.modifiers.new("arrugas", "DISPLACE")
    tx = bpy.data.textures.new("arrugas", "CLOUDS")
    tx.noise_scale = 0.08
    d.texture = tx
    d.strength = 0.04
    K.cilindro("boca", (0, 0.0, 0.03), 0.06, 0.12, mt, padre=raiz, borde=0, seg=12, radio2=0.04)
    for i, (dx, dz, a, b) in enumerate(((0.05, 0.08, 0.3, 0.2), (-0.04, 0.1, -0.4, 0.1), (0.0, 0.12, 0.1, -0.3))):
        h = K.cilindro("hueso%d" % i, (dx, 0.02, dz), 0.014, 0.22, mh, rot=(a, b, 0), padre=raiz, borde=0, seg=8)
        K.esfera("nudo%d" % i, (dx + 0.11 * math.sin(b), 0.02 - 0.11 * math.sin(a), dz + 0.1), 0.024, mh,
                 padre=raiz, borde=0, seg=10)
    pegar(P, raiz, "shoulder01.R", desplaza=(-0.02, 0.1, 0.06), rot=(0.25, 0, 0), origen=1)
    return raiz


# ---------------------------------------------------------------------------
# personajes
# ---------------------------------------------------------------------------
CARGA = dict(upperarm01_R=[(Y, -0.85), (X, -0.5)], lowerarm01_R=[(X, -2.3)])  # mano al hombro (agarra el saco)


def joven(pos, rot_z=0.0, sombrero_si=True):
    P = Hm.humano(pos, rot_z, nombre="joven", piel=(0.6, 0.41, 0.28), camisa=(0.66, 0.62, 0.53),
                  pantalon=(0.32, 0.27, 0.2), botas=(0.12, 0.08, 0.05), cinto=(0.08, 0.05, 0.03),
                  pelo=(0.02, 0.015, 0.012), barba=False, musculo=0.55)
    if sombrero_si:
        P["sombrero"] = sombrero(P)
    Hm.pose(P, 0, **DE_PIE)
    return P


def padre(pos, rot_z=0.0):
    P = Hm.humano(pos, rot_z, nombre="padre", piel=(0.56, 0.37, 0.25), camisa=(0.55, 0.5, 0.42),
                  pantalon=(0.2, 0.17, 0.13), botas=(0.1, 0.06, 0.04), cinto=(0.06, 0.04, 0.02),
                  pelo=(0.1, 0.09, 0.08), color_barba=(0.12, 0.1, 0.09), musculo=0.4, peso=0.3)
    P["sombrero"] = sombrero(P, color=(0.36, 0.28, 0.16))
    Hm.pose(P, 0, **DE_PIE)
    return P


def abuelo(pos, rot_z=0.0):
    P = Hm.humano(pos, rot_z, nombre="abuelo", piel=(0.55, 0.38, 0.27), camisa=(0.55, 0.52, 0.46),
                  pantalon=(0.25, 0.22, 0.18), botas=(0.1, 0.06, 0.04), cinto=(0.06, 0.04, 0.02),
                  pelo=(0.62, 0.6, 0.56), color_barba=(0.7, 0.68, 0.64), musculo=0.25, peso=0.1)
    Hm.pose(P, 0, **DE_PIE)
    return P


def viajero(pos, rot_z=0.0):
    P = Hm.humano(pos, rot_z, nombre="viajero", piel=(0.62, 0.43, 0.3), camisa=(0.3, 0.33, 0.4),
                  pantalon=(0.13, 0.14, 0.18), botas=(0.1, 0.06, 0.04), cinto=(0.06, 0.04, 0.02),
                  pelo=(0.03, 0.02, 0.015), barba=True, musculo=0.45)
    P["farol"], P["luz"] = farol(P)
    Hm.pose(P, 0, **DE_PIE)
    return P


def silbon(pos, rot_z=0.0, con_saco=True, alto=1.3):
    """El Silbón: flaquísimo y altísimo (~2.4 m), ropa vieja oscura, sombrero grande caído sobre la cara."""
    P = Hm.humano(pos, rot_z, nombre="silbon", piel=(0.36, 0.28, 0.23), camisa=(0.22, 0.19, 0.15),
                  pantalon=(0.14, 0.12, 0.1), botas=(0.05, 0.04, 0.03), cinto=(0.04, 0.03, 0.02),
                  pelo=(0.01, 0.01, 0.01), color_barba=(0.02, 0.02, 0.02), pelo_largo=True, musculo=0.0,
                  peso=0.0)
    P["sombrero"] = sombrero(P, color=(0.2, 0.16, 0.1), ala=0.26, alto=0.13, inclina=0.22)
    if con_saco:
        P["saco"] = saco(P)
    P["arm"].scale = (0.8, 0.8, alto)
    for o in todo(P):
        if o.type == "MESH" and "cuerpo" in o.name:
            o.data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.55
    Hm.pose(P, 0, **dict(DE_PIE, **(CARGA if con_saco else {})))
    return P


# ---------------------------------------------------------------------------
# entorno
# ---------------------------------------------------------------------------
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
    for o in c.children:
        if o.name.startswith("techo"):
            o.data.materials.clear()
            o.data.materials.append(mt)
            o.scale.z = 1.6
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
        for v, fr in ((not visible, f - 1), (visible, f)):
            o.hide_render = not v
            o.hide_viewport = not v
            o.keyframe_insert("hide_render", frame=fr)
            o.keyframe_insert("hide_viewport", frame=fr)


def todo(P):
    """Todos los objetos de un personaje (para mostrar/ocultar)."""
    res = [P["arm"]]
    pila = list(P["arm"].children)
    while pila:
        o = pila.pop()
        res.append(o)
        pila += list(o.children)
    return res


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def plano_llano(N):
    """Gancho: el llano de noche, luna, palmas y una casita lejana con la ventana encendida."""
    cielo_noche(1.0)
    luna((-30, 170, 26), radio=5, luz=1.1)
    llano(n_pasto=1400, zona=(-7, -6, 7, 16))
    rancho((6, 34, 0), rot=0.4)
    cam = K.camara((0.3, -6, 0.55), (0, 20, 2.2), lente=28, fstop=8)
    empuje(cam, 0, N - 1, (0.3, -6, 0.55), (0.1, -2.5, 0.8), (0, 20, 2.2), (0, 20, 2.6))
    K.temblor_camara(cam, 0.006, 40)


def plano_silueta(N):
    """El Silbón camina por el horizonte, recortado contra una luna enorme."""
    cielo_noche(0.8)
    luna((-0.5, 190, 7.0), radio=11, luz=0.8, niebla=0.0)
    K.niebla(0.006, (0.3, 0.38, 0.6), fin=60)
    llano(n_pasto=500, zona=(-4, -6, 4, 2), palmas=((-9, 40), (12, 60)), lejos=True)
    S = silbon((-2.5, 40, 0), rot_z=-math.pi / 2)
    EP.caminar(S, 0, N - 1, (-3.5, 40, 0), (1.5, 40, 0), paso=32, extra=CARGA)
    cam = K.camara((0, -8, 0.7), (0, 40, 2.4), lente=120, fstop=16)
    empuje(cam, 0, N - 1, (0, -8, 0.7), (0, -6, 0.7), (0, 40, 2.4), (0, 40, 2.5))


def plano_joven(N):
    """Atardecer en el corral: el joven llanero, con rabia, golpea el poste de la cerca."""
    EP.cielo_atardecer(1.0, bajo=(1.0, 0.45, 0.12), alto=(0.35, 0.2, 0.25))
    llano(n_pasto=500, zona=(-5, -3, 5, 8), palmas=((-8, 18), (10, 30)))
    T.cerca(-4, 0.8, 4, 0.8, n=6)
    P = joven((0.2, 0, 0), rot_z=0.25)
    tenso = dict(DE_PIE, head=[(X, 0.25)], spine03=[(X, 0.1)], lowerarm01_L=[(X, -0.6)],
                 lowerarm01_R=[(X, -0.6)])
    Hm.pose(P, 0, **tenso)
    Hm.pose(P, 30, **dict(tenso, head=[(X, -0.05), (Z, 0.3)]))
    alza = dict(tenso, head=[(X, 0.0), (Z, 0.5)], upperarm01_R=[(Y, -0.85), (X, -2.4)], lowerarm01_R=[(X, -1.2)],
                spine03=[(X, -0.05), (Z, 0.2)])
    Hm.pose(P, 58, **alza)
    golpe = dict(tenso, head=[(X, 0.3), (Z, 0.45)], upperarm01_R=[(Y, -0.85), (X, -0.9), (Z, 0.3)],
                 lowerarm01_R=[(X, -0.3)], spine03=[(X, 0.25), (Z, 0.35)])
    Hm.pose(P, 66, **golpe)
    Hm.pose(P, N - 1, **dict(golpe, head=[(X, 0.15), (Z, 0.0)]))
    K.luz("AREA", (-2.5, -2.5, 2.5), 60, (1.0, 0.7, 0.45), radio=2, rot=(math.radians(55), 0, math.radians(-40)))
    cam = K.camara((-0.6, -3.2, 1.55), (0.2, 0, 1.45), lente=40, fstop=2.8)
    empuje(cam, 0, N - 1, (-0.6, -3.3, 1.55), (-0.45, -2.4, 1.6), (0.2, 0, 1.45), (0.2, 0, 1.5))
    K.temblor_camara(cam, 0.006, 30)


def plano_pelea(N):
    """De noche, frente a la casa: el hijo se le viene encima al padre (siluetas contra la ventana)."""
    cielo_noche(0.9)
    sol = luna((40, 150, 30), radio=4, luz=0.6)
    llano(n_pasto=300, zona=(-6, -2, 6, 1.5), palmas=((-7, 14),))
    rancho((0.6, 4.6, 0), rot=0.0)
    Pa = padre((0.4, 1.4, 0), rot_z=math.pi / 2)
    lleva = dict(upperarm01_R=[(Y, -0.85), (X, -0.3)], lowerarm01_R=[(X, -0.6)])
    Hm.pose(Pa, 0, **dict(DE_PIE, **lleva))
    P = joven((-1.4, 1.4, 0), rot_z=-math.pi / 2)
    EP.caminar(P, 0, 44, (-1.7, 1.4, 0), (-0.35, 1.4, 0), paso=16,
               extra=dict(lowerarm01_L=[(X, -0.9)], lowerarm01_R=[(X, -0.9)], spine03=[(X, 0.15)]))
    agarra = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -1.35)], lowerarm01_R=[(X, -0.3)],
                  upperarm01_L=[(Y, 0.85), (X, -1.35)], lowerarm01_L=[(X, -0.3)], spine03=[(X, 0.25)],
                  head=[(X, 0.1)])
    Hm.pose(P, 54, **agarra)
    Hm.pose(P, N - 1, **dict(agarra, spine03=[(X, 0.35)]))
    Hm.pose(Pa, 36, **dict(DE_PIE, **lleva))
    defensa = dict(DE_PIE, **lleva, upperarm01_L=[(Y, 0.85), (X, -1.3)], lowerarm01_L=[(X, -1.4)],
                   spine03=[(X, -0.2)], head=[(X, -0.15)])
    Hm.pose(Pa, 56, **defensa)
    Hm.pose(Pa, N - 1, **dict(defensa, spine03=[(X, -0.3)]))
    farol(Pa)
    K.luz("AREA", (0, -3, 3), 25, (0.6, 0.7, 1.0), radio=3, rot=(math.radians(50), 0, 0))
    cam = K.camara((0.0, -2.3, 1.25), (0.0, 1.4, 1.4), lente=30, fstop=4)
    empuje(cam, 0, N - 1, (0.05, -2.5, 1.25), (0.0, -1.8, 1.3), (0.0, 1.4, 1.4), (0.0, 1.4, 1.45))
    relampagos(sol, bpy.context.scene.world.node_tree.nodes["Background"], (N - 14,), base_bg=0.9, base_sol=0.6)
    K.temblor_camara(cam, 0.01, 25)


def plano_farol(N):
    """El farol cae al suelo, rueda y la llama tiembla; el sombrero del padre cae al lado."""
    cielo_noche(0.9)
    luna((40, 150, 30), radio=4, luz=0.5)
    suelo_llano()
    pasto((-3, 0.5, 3, 4), 500, alto=(0.15, 0.45))
    rancho((0.5, 7, 0), rot=0.0)
    mm = K.mat("lata2", (0.12, 0.1, 0.07), rough=0.4, coat=0.2)
    raiz = K.vacio("farol", (0, 0, 0))
    K.cilindro("base", (0, 0, 0.015), 0.06, 0.03, mm, padre=raiz, borde=0, seg=16)
    K.cilindro("tapa", (0, 0, 0.16), 0.05, 0.04, mm, padre=raiz, borde=0, seg=16, radio2=0.02)
    vid = K.mat_emision("llama2", (1.0, 0.6, 0.25), 9.0)
    K.cilindro("vidrio", (0, 0, 0.085), 0.045, 0.11, vid, padre=raiz, borde=0, seg=16)
    l = K.luz("POINT", (0, 0, 0.09), 30, (1.0, 0.6, 0.28), radio=0.05)
    l.parent = raiz
    K.clave(raiz, 0, location=(0.1, 0.4, 0.95), rotation_euler=(0.2, 0, 0))
    K.clave(raiz, 14, location=(0.05, 0.25, 0.06), rotation_euler=(0.9, 0.2, 0))
    K.clave(raiz, 18, location=(0.0, 0.2, 0.1), rotation_euler=(1.3, 0.3, 0))
    K.clave(raiz, 26, location=(-0.1, 0.1, 0.06), rotation_euler=(math.pi / 2, 0.3, 0.4))
    K.clave(raiz, N - 1, location=(-0.14, 0.08, 0.06), rotation_euler=(math.pi / 2, 0.3, 0.5))
    for f in range(0, N, 3):
        l.data.energy = 30 * random.uniform(0.6, 1.1) * (1 if f < 26 else max(0.25, 1 - (f - 26) / 70))
        l.data.keyframe_insert("energy", frame=f)
    # sombrero del padre (sin cuerpo): cae y queda boca arriba
    falso = {"arm": K.vacio("tmp", (0, 0, 0)), "J": {"head": (Vector((0, 0, 0)), Vector((0, 0, 0.2)))}}
    falso["arm"].name = "sombrero_suelto"
    mp = K.mat_textura("paja_s", (0.22, 0.17, 0.1), (0.36, 0.28, 0.16), escala=60, bump=0.6, rough=0.85)
    sb = K.vacio("sombrero", (0, 0, 0))
    K.cilindro("ala", (0, 0, 0), 0.2, 0.012, mp, padre=sb, borde=0, seg=40)
    K.cilindro("copa", (0, 0, 0.055), 0.1, 0.11, mp, padre=sb, borde=0, seg=32, radio2=0.088)
    K.clave(sb, 0, location=(0.6, 0.6, 1.6), rotation_euler=(0.3, 0.4, 0))
    K.clave(sb, 24, location=(0.45, 0.35, 0.02), rotation_euler=(0.05, 0.1, 0.6))
    K.clave(sb, N - 1, location=(0.45, 0.35, 0.02), rotation_euler=(0.05, 0.1, 0.7))
    # las botas del hijo, quietas, al fondo
    P = joven((-0.3, 1.1, 0), rot_z=math.pi * 0.95, sombrero_si=False)
    cam = K.camara((0.25, -1.3, 0.22), (0, 0.3, 0.15), lente=30, fstop=2.0)
    empuje(cam, 0, N - 1, (0.25, -1.35, 0.22), (0.15, -0.95, 0.2), (0, 0.3, 0.15), (-0.1, 0.2, 0.1))


def plano_arbol(N):
    """Tormenta: el abuelo amarra al joven a un árbol y lo azota con el látigo."""
    sol = T.luz_tormenta(N, rayos=(30, 70, 104))
    llano(n_pasto=500, zona=(-5, -3, 5, 6), palmas=((-9, 20), (12, 26)))
    T.arbol((0, 1.0, 0), alto=6.0, radio=2.6, semilla=3)
    P = joven((0, 0.62, 0), rot_z=0.0, sombrero_si=False)
    atado = dict(DE_PIE, upperarm01_L=[(Y, 0.9), (X, 0.7)], upperarm01_R=[(Y, -0.9), (X, 0.7)],
                 lowerarm01_L=[(X, 0.0)], lowerarm01_R=[(X, 0.0)], head=[(X, 0.35)], spine03=[(X, 0.1)])
    for f in range(0, N, 10):
        dolor = 0.15 * math.sin(f * 0.35)
        Hm.pose(P, f, **dict(atado, head=[(X, 0.35 + dolor), (Z, 0.2 * math.sin(f * 0.21))]))
    mc = K.mat_textura("soga", (0.25, 0.2, 0.12), (0.42, 0.35, 0.22), escala=40, bump=0.6)
    for z in (1.05, 1.25):
        K.toro("soga", (0, 0.85, z), 0.32, 0.018, mc, escala=(1.0, 0.85, 1))
    A = abuelo((1.0, -0.35, 0), rot_z=0.6)
    arriba = dict(DE_PIE, upperarm01_R=[(Y, 2.1)], lowerarm01_R=[(X, -0.3)], spine03=[(X, -0.1)], head=[(X, -0.1)])
    abajo = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -0.9)], lowerarm01_R=[(X, -0.1)], spine03=[(X, 0.2)],
                 head=[(X, 0.1)])
    for i, f in enumerate((0, 34, 74)):
        Hm.pose(A, f + 2, **arriba)
        Hm.pose(A, f + 26, **arriba)
        Hm.pose(A, f + 32, **abajo)
    Hm.pose(A, N - 1, **abajo)
    # látigo: curva que sale de la mano
    cu = bpy.data.curves.new("latigo", "CURVE")
    cu.dimensions = "3D"
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(2)
    for bp, co in zip(sp.bezier_points, ((0, 0, 0), (0.1, -0.15, -0.5), (0.05, -0.05, -1.1))):
        bp.co = co
        bp.handle_left_type = bp.handle_right_type = "AUTO"
    cu.bevel_depth = 0.007
    lat = bpy.data.objects.new("latigo", cu)
    bpy.context.scene.collection.objects.link(lat)
    lat.data.materials.append(K.mat("cuero", (0.06, 0.035, 0.02), rough=0.5))
    pegar(A, lat, "wrist.R", desplaza=(0, 0, -0.06), origen=1)
    K.luz("AREA", (-2, -3, 3), 50, (0.65, 0.75, 1.0), radio=2.5, rot=(math.radians(50), 0, math.radians(-30)))
    cam = K.camara((-0.9, -3.6, 1.5), (0.5, 0.1, 1.3), lente=26, fstop=4)
    empuje(cam, 0, N - 1, (-1.0, -3.8, 1.5), (-0.6, -3.0, 1.45), (0.5, 0.1, 1.3), (0.5, 0.1, 1.35))
    K.temblor_camara(cam, 0.012, 25)


def plano_maldicion(N):
    """El abuelo lo señala y lo maldice; contrapicado, relámpagos y viento."""
    sol = T.luz_tormenta(N, rayos=(40, 100, 128))
    llano(n_pasto=300, zona=(-4, -2, 4, 6), palmas=((-6, 12), (9, 20)))
    T.arbol((-2.5, 3, 0), alto=6.0, radio=2.6, semilla=3)
    A = abuelo((0, 0, 0), rot_z=0.0)
    serio = dict(DE_PIE, head=[(X, 0.15)])
    Hm.pose(A, 0, **serio)
    senala = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -1.3)], lowerarm01_R=[(X, -0.1)], head=[(X, 0.2)],
                  spine03=[(X, 0.12)])
    Hm.pose(A, 24, **senala)
    Hm.pose(A, N - 1, **dict(senala, upperarm01_R=[(Y, -0.85), (X, -1.35)]))
    K.luz("AREA", (0.8, -1.6, 0.3), 45, (1.0, 0.6, 0.3), radio=0.8, rot=(math.radians(-60), 0, math.radians(25)))
    K.luz("AREA", (-1.5, 1.5, 2.8), 60, (0.6, 0.7, 1.0), radio=1.5, rot=(math.radians(-40), 0, math.radians(-140)))
    cam = K.camara((-1.3, -1.9, 1.35), (-0.15, -0.2, 1.5), lente=32, fstop=2.8)
    empuje(cam, 0, N - 1, (-1.45, -2.1, 1.3), (-0.95, -1.4, 1.4), (-0.15, -0.2, 1.5), (-0.1, -0.2, 1.58))
    K.temblor_camara(cam, 0.01, 25)


def plano_vaga(N):
    """Desde los pies a la cabeza: el Silbón camina hacia la cámara por la sabana. «Flaco. Altísimo.»"""
    cielo_noche(1.0)
    luna((-20, 160, 40), radio=6, luz=1.0)
    llano(n_pasto=1000, zona=(-6, 0.5, 6, 14))
    S = silbon((0, 6, 0), rot_z=0.0)
    EP.caminar(S, 0, N - 1, (0, 6.5, 0), (0, 3.2, 0), paso=34, extra=CARGA)
    K.luz("AREA", (2, -1, 4), 50, (0.6, 0.7, 1.0), radio=3, rot=(math.radians(50), 0, math.radians(30)))
    K.luz("AREA", (-1, 9, 3), 80, (0.6, 0.7, 1.0), radio=2, rot=(math.radians(-50), 0, math.radians(180)))
    cam = K.camara((0.2, -1.0, 0.25), (0, 5, 0.5), lente=30, fstop=4)
    empuje(cam, 0, N - 1, (0.2, -1.0, 0.25), (0.15, -1.2, 0.35), (0, 5.5, 0.4), (0, 3.6, 2.6))


def plano_saco(N):
    """De lado: el saco de huesos al hombro, el sombrero tapando la cara; camina y silba."""
    cielo_noche(1.0)
    luna((-60, 120, 30), radio=6, luz=1.0)
    llano(n_pasto=900, zona=(-6, -2, 6, 8), palmas=((-5, 16), (8, 26)))
    S = silbon((0, 1.5, 0), rot_z=-math.pi / 2)
    EP.caminar(S, 0, N - 1, (-1.2, 1.5, 0), (0.6, 1.5, 0), paso=34, extra=CARGA)
    K.luz("AREA", (-2, -1, 4), 60, (0.6, 0.7, 1.0), radio=2.5, rot=(math.radians(45), 0, math.radians(-40)))
    K.luz("AREA", (1, 4, 3), 90, (0.6, 0.7, 1.0), radio=2, rot=(math.radians(-50), 0, math.radians(180)))
    cam = K.camara((-0.9, -1.4, 1.75), (-0.6, 1.5, 1.8), lente=34, fstop=2.8)
    empuje(cam, 0, N - 1, (-1.0, -1.4, 1.75), (0.5, -1.4, 1.8), (-0.7, 1.5, 1.85), (0.45, 1.5, 1.85))


def plano_cerca(N):
    """Un viajero con su farol se detiene en el camino y escucha; muy lejos, la silueta del Silbón."""
    cielo_noche(1.0)
    luna((30, 170, 22), radio=5, luz=0.9)
    llano(n_pasto=900, zona=(-6, -4, 6, 14), palmas=((-6, 12), (9, 24)))
    camino()
    V = viajero((0, 1.2, 0), rot_z=0.0)
    EP.caminar(V, 0, 40, (0, 2.2, 0), (0, 1.2, 0), paso=18,
               extra=dict(upperarm01_R=[(Y, -0.85), (X, -0.5)], lowerarm01_R=[(X, -0.8)]))
    escucha = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -0.5)], lowerarm01_R=[(X, -0.8)], head=[(Z, 0.5), (X, 0.05)])
    Hm.pose(V, 52, **escucha)
    Hm.pose(V, N - 1, **dict(escucha, head=[(Z, 0.75), (X, 0.0)]))
    S = silbon((-6, 42, 0), rot_z=-math.pi / 2)
    EP.caminar(S, 0, N - 1, (-6, 42, 0), (-4.5, 42, 0), paso=34, extra=CARGA)
    K.luz("AREA", (1.5, -2, 3), 30, (0.6, 0.7, 1.0), radio=2, rot=(math.radians(50), 0, math.radians(30)))
    cam = K.camara((0.5, -2.2, 1.55), (-0.5, 10, 1.4), lente=32, fstop=5.6)
    empuje(cam, 0, N - 1, (0.6, -2.4, 1.55), (0.45, -1.6, 1.6), (-0.4, 10, 1.4), (-0.6, 10, 1.5))
    K.temblor_camara(cam, 0.006, 30)


def plano_lejos(N):
    """El viajero mira hacia el horizonte... y el Silbón aparece justo detrás de él."""
    cielo_noche(1.0)
    sol = luna((30, 170, 22), radio=5, luz=0.9)
    llano(n_pasto=900, zona=(-6, -4, 6, 14), palmas=((-6, 12), (9, 24)))
    camino()
    V = viajero((0, 0, 0), rot_z=0.0)
    base = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -0.5)], lowerarm01_R=[(X, -0.8)])
    Hm.pose(V, 0, **dict(base, head=[(Z, 0.75)]))
    Hm.pose(V, 40, **dict(base, head=[(Z, 0.9), (X, -0.05)]))
    Hm.pose(V, 64, **dict(base, head=[(Z, 0.85)]))
    Hm.pose(V, 74, **dict(base, head=[(Z, 0.1), (X, 0.05)], spine03=[(X, -0.05)]))
    Hm.pose(V, N - 1, **dict(base, head=[(Z, 0.0), (X, 0.1)], spine03=[(X, -0.08)]))
    F = 67  # «está a tu lado»
    S = silbon((0.35, 0.85, 0), rot_z=0.15)
    Hm.pose(S, 0, **dict(DE_PIE, **CARGA, head=[(X, 0.35)]))
    mostrar(todo(S), F, True)
    K.luz("AREA", (1.0, -2.0, 2.6), 14, (0.6, 0.7, 1.0), radio=1.5, rot=(math.radians(50), 0, math.radians(25)))
    K.luz("AREA", (0.8, 2.6, 2.8), 70, (0.6, 0.7, 1.0), radio=1.0, rot=(math.radians(-55), 0, math.radians(165)))
    rel = K.luz("POINT", (0.3, 0.5, 3.4), 0, (0.7, 0.8, 1.0), radio=0.5)
    for f, e in ((F - 1, 0), (F, 400), (F + 2, 120), (F + 5, 40), (N - 1, 30)):
        rel.data.energy = e
        rel.data.keyframe_insert("energy", frame=f)
    relampagos(sol, bpy.context.scene.world.node_tree.nodes["Background"], (F,), base_bg=1.0, base_sol=0.9)
    cam = K.camara((0.15, -1.25, 1.62), (0.1, 0, 1.68), lente=34, fstop=2.8)
    empuje(cam, 0, F - 1, (0.15, -1.3, 1.62), (0.13, -1.12, 1.64), (0.1, 0, 1.68), (0.1, 0, 1.7))
    K.clave(cam, F + 6, location=(0.2, -1.6, 1.7))
    K.clave(cam, N - 1, location=(0.22, -1.7, 1.72))
    foco = bpy.data.objects[cam["foco"]]
    K.clave(foco, F, location=(0.1, 0, 1.7))
    K.clave(foco, F + 6, location=(0.25, 0.6, 2.1))
    K.temblor_camara(cam, 0.008, 25)


def _casa_noche(N, luz=True):
    cielo_noche(1.0)
    sol = luna((-50, 150, 30), radio=5, luz=0.9)
    llano(n_pasto=700, zona=(-6, -6, 6, 1), palmas=((-7, 6), (8, 10)))
    casa = rancho((0, 2.0, 0), rot=0.0, luz=luz)
    return sol, casa


AGACHA = dict(DE_PIE, lowerleg01_L=[(X, 1.55)], lowerleg01_R=[(X, 1.55)], upperleg01_L=[(X, -0.05)],
              upperleg01_R=[(X, -0.05)], foot_L=[(X, 0.5)], foot_R=[(X, 0.5)], spine03=[(X, 0.35)],
              head=[(X, 0.4)], **CARGA)
SX, SY = -0.1, -0.75   # el Silbón, contra la pared blanca entre la puerta y la ventana


def plano_casa(N):
    """El Silbón, agachado frente a la casa, cuenta los huesos uno por uno (silueta contra la pared)."""
    _casa_noche(N)
    huesos_suelo((SX - 0.05, SY - 0.5))
    S = silbon((SX, SY, 0), rot_z=-0.35)
    for f in range(0, N, 16):
        k = (f // 16) % 2
        Hm.pose(S, f, **dict(AGACHA, upperarm01_L=[(Y, 0.85), (X, -0.9 - 0.25 * k)], lowerarm01_L=[(X, -0.3)]),
                baja=0.58)
    K.luz("AREA", (1.5, -4, 3), 30, (0.6, 0.7, 1.0), radio=2.5, rot=(math.radians(50), 0, math.radians(20)))
    cam = K.camara((1.4, -4.3, 1.0), (SX, SY, 0.85), lente=30, fstop=4)
    empuje(cam, 0, N - 1, (1.6, -4.6, 1.0), (0.9, -3.1, 0.9), (SX, SY, 0.85), (SX, SY - 0.2, 0.75))
    K.temblor_camara(cam, 0.006, 30)


def plano_nadie(N):
    """Nadie lo escucha: la luz de la ventana se apaga y el Silbón se levanta frente a la casa."""
    sol, casa = _casa_noche(N)
    huesos_suelo((SX - 0.05, SY - 0.5))
    S = silbon((SX, SY, 0), rot_z=-0.35)
    Hm.pose(S, 0, **AGACHA, baja=0.58)
    Hm.pose(S, 30, **AGACHA, baja=0.58)
    Hm.pose(S, 62, **dict(DE_PIE, **CARGA, head=[(X, 0.1), (Z, 0.3)]), baja=0.0)
    Hm.pose(S, N - 1, **dict(DE_PIE, **CARGA, head=[(X, 0.1), (Z, 0.4)]), baja=0.0)
    # se apaga la ventana
    mv = bpy.data.materials.get("ventana")
    em = [n for n in mv.node_tree.nodes if n.type == "EMISSION"]
    for f, v in ((0, 6.0), (20, 6.0), (24, 0.0), (N - 1, 0.0)):
        for n in em:
            n.inputs["Strength"].default_value = v
            n.inputs["Strength"].keyframe_insert("default_value", frame=f)
    for o in casa.children:
        if o.type == "LIGHT":
            for f, v in ((0, 60), (20, 60), (24, 0), (N - 1, 0)):
                o.data.energy = v
                o.data.keyframe_insert("energy", frame=f)
    K.luz("AREA", (1.5, -4, 3), 40, (0.6, 0.7, 1.0), radio=2.5, rot=(math.radians(50), 0, math.radians(20)))
    cam = K.camara((-2.6, -5.0, 0.6), (SX, SY, 1.3), lente=28, fstop=5.6)
    empuje(cam, 0, N - 1, (-2.7, -5.2, 0.6), (-2.3, -4.4, 0.55), (SX, SY, 1.2), (SX, SY, 1.9))


def plano_final(N):
    """El Silbón se aleja por el llano hacia la luna y se pierde en la neblina."""
    cielo_noche(1.0)
    luna((5, 180, 14), radio=9, luz=0.9, niebla=0.02)
    llano(n_pasto=1000, zona=(-7, -6, 7, 10), palmas=((-8, 14), (10, 22), (-16, 38)))
    S = silbon((0, 6, 0), rot_z=math.pi)
    EP.caminar(S, 0, N - 1, (0.3, 6, 0), (0.6, 12, 0), paso=34, extra=CARGA)
    cam = K.camara((0.6, -3, 0.9), (0.5, 20, 2.2), lente=30, fstop=8)
    empuje(cam, 0, N - 1, (0.6, -3, 0.9), (0.4, -4.2, 2.0), (0.5, 20, 2.2), (0.5, 20, 3.4))


PLANOS = {"llano": plano_llano, "silueta": plano_silueta, "joven": plano_joven, "pelea": plano_pelea,
          "farol": plano_farol, "arbol": plano_arbol, "maldicion": plano_maldicion, "vaga": plano_vaga,
          "saco": plano_saco, "cerca": plano_cerca, "lejos": plano_lejos, "casa": plano_casa,
          "nadie": plano_nadie, "final": plano_final}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    nombre, N, out = argv[0], int(argv[1]), argv[2]
    ancho, alto, muestras = (int(a) for a in argv[3:6]) if len(argv) >= 6 else (720, 1280, 16)
    prueba = float(argv[6]) if len(argv) >= 7 else None
    s = K.escena_nueva(ancho, alto, FPS, muestras)
    s.view_settings.look = "Medium High Contrast"
    random.seed(11)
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
