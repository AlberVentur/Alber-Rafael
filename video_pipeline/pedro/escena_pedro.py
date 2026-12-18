# -*- coding: utf-8 -*-
"""
escena_pedro.py — "Pedro camina sobre el agua" (Mateo 14), corto vertical de 50 s en Blender (EEVEE).
Mar con el modificador Ocean, barca de madera, multitud en la colina, monte al atardecer y
personajes humanos realistas con esqueleto (blender3d/humano.py): Jesús, Pedro y discípulos con túnica.

    blender -b --python escena_pedro.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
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
sys.path.insert(0, os.path.join(AQUI, "..", "tormenta"))
import kit3d as K  # noqa: E402
import humano as Hm  # noqa: E402
import escena_tormenta as T  # noqa: E402

X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
FPS = 30


# ---------------------------------------------------------------------------
# personajes
# ---------------------------------------------------------------------------
DE_PIE = dict(upperarm01_L=[(Y, 0.85)], upperarm01_R=[(Y, -0.85)], lowerarm01_L=[(X, -0.2)],
              lowerarm01_R=[(X, -0.2)], head=[(X, 0.0)], neck02=[(X, 0.0)], spine03=[(X, 0.0)],
              upperleg01_L=[(X, 0.0)], upperleg01_R=[(X, 0.0)], lowerleg01_L=[(X, 0.0)], lowerleg01_R=[(X, 0.0)],
              foot_L=[(X, 0.0)], foot_R=[(X, 0.0)])


def jesus(pos, rot_z=0.0):
    P = Hm.humano(pos, rot_z, nombre="jesus", piel=(0.62, 0.43, 0.3), camisa=None, pantalon=None,
                  tunica=(0.86, 0.83, 0.76), botas=(0.25, 0.15, 0.08), cinto=(0.5, 0.42, 0.3),
                  pelo=(0.05, 0.03, 0.018), color_barba=(0.05, 0.03, 0.018), pelo_largo=True, sandalias=True,
                  musculo=0.35)
    Hm.pose(P, 0, **DE_PIE)
    return P


def pedro(pos, rot_z=0.0):
    P = Hm.humano(pos, rot_z, nombre="pedro", piel=(0.58, 0.38, 0.25), camisa=None, pantalon=None,
                  tunica=(0.5, 0.38, 0.24), botas=(0.2, 0.12, 0.06), cinto=(0.2, 0.12, 0.06),
                  pelo=(0.03, 0.025, 0.022), color_barba=(0.05, 0.045, 0.04), sandalias=True, musculo=0.6,
                  peso=0.15)
    Hm.pose(P, 0, **DE_PIE)
    return P


COLORES_DISC = [(0.3, 0.38, 0.5), (0.55, 0.3, 0.22), (0.45, 0.45, 0.3), (0.35, 0.28, 0.22)]


def discipulo(pos, rot_z=0.0, i=0):
    P = Hm.humano(pos, rot_z, nombre="disc%d" % i, piel=(0.55 + 0.04 * (i % 2), 0.37, 0.24), camisa=None,
                  pantalon=None, tunica=COLORES_DISC[i % 4], botas=(0.2, 0.12, 0.06), cinto=(0.15, 0.1, 0.06),
                  pelo=(0.02, 0.015, 0.012), sandalias=True, musculo=0.4)
    Hm.pose(P, 0, **DE_PIE)
    return P


SENTADO = dict(DE_PIE, upperleg01_L=[(X, -1.45)], upperleg01_R=[(X, -1.45)], lowerleg01_L=[(X, 1.45)],
               lowerleg01_R=[(X, 1.45)], spine03=[(X, 0.15)])


def caminar(P, f0, f1, desde, hacia, paso=16, brazos=True, extra=None):
    """Ciclo de caminata (piernas, brazos y balanceo) moviendo el esqueleto de desde a hacia."""
    arm = P["arm"]
    for f in range(f0, f1 + 1, 4):
        k = (f - f0) / max(1, f1 - f0)
        p = Vector(desde).lerp(Vector(hacia), k)
        fase = (f - f0) / paso * 2 * math.pi
        sn = math.sin(fase)
        arm.location = (p.x, p.y, p.z + abs(math.cos(fase)) * 0.02)
        arm.keyframe_insert("location", frame=f)
        g = dict(DE_PIE)
        g.update(upperleg01_L=[(X, -0.42 * sn)], upperleg01_R=[(X, 0.42 * sn)],
                 lowerleg01_L=[(X, 0.5 * max(0, sn))], lowerleg01_R=[(X, 0.5 * max(0, -sn))])
        if brazos:
            g.update(upperarm01_L=[(Y, 0.85), (X, 0.3 * sn)], upperarm01_R=[(Y, -0.85), (X, -0.3 * sn)])
        if extra:
            g.update(extra)
        Hm.pose(P, f, **g)


def sin_reflejo():
    """Las luces de relleno no se reflejan en el agua (evita manchas blancas)."""
    for o in bpy.context.scene.objects:
        if o.type == "LIGHT" and o.data.type in ("POINT", "AREA"):
            o.data.specular_factor = 0.0


def anillo_espuma(pos, radio=0.35):
    m = bpy.data.materials.new("espuma")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.8, 0.85, 0.9, 1)
    b.inputs["Alpha"].default_value = 0.55
    m.blend_method = "BLEND"
    m.shadow_method = "NONE"
    return K.toro("espuma", pos, radio, 0.04, m, escala=(1, 1, 0.25))


# ---------------------------------------------------------------------------
# entorno
# ---------------------------------------------------------------------------
def mar(N, ola=1.0, viento=18.0, color=(0.006, 0.03, 0.045), semilla=3, tam=60):
    """Mar con el modificador Ocean animado; la espuma pinta las crestas."""
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
    o = bpy.context.active_object
    o.name = "mar"
    md = o.modifiers.new("oceano", "OCEAN")
    md.geometry_mode = "GENERATE"
    md.resolution = 9
    md.spatial_size = tam
    md.repeat_x = md.repeat_y = 3
    md.wave_scale = ola
    md.choppiness = 1.2
    md.wind_velocity = viento
    md.random_seed = semilla
    md.use_normals = True
    md.use_foam = True
    md.foam_layer_name = "espuma"
    md.foam_coverage = 0.25 if ola > 0.6 else 0.05
    md.time = 0.0
    md.keyframe_insert("time", frame=0)
    md.time = N / FPS * 1.1
    md.keyframe_insert("time", frame=N)
    for fc in o.animation_data.action.fcurves:
        for k in fc.keyframe_points:
            k.interpolation = "LINEAR"
    # el oceano generado empieza en el origen: lo centramos
    o.location = (-tam * 1.5, -tam * 1.5 + 20, 0)
    for p in o.data.polygons:
        p.use_smooth = True
    m = bpy.data.materials.new("agua")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.07
    b.inputs["Specular IOR Level"].default_value = 0.8
    at = nt.nodes.new("ShaderNodeAttribute")
    at.attribute_name = "espuma"
    rp = nt.nodes.new("ShaderNodeValToRGB")
    rp.color_ramp.elements[0].position = 0.25
    rp.color_ramp.elements[0].color = (*color, 1)
    rp.color_ramp.elements[1].position = 0.85
    rp.color_ramp.elements[1].color = (0.55, 0.62, 0.68, 1)
    nt.links.new(at.outputs["Fac"], rp.inputs["Fac"])
    nt.links.new(rp.outputs["Color"], b.inputs["Base Color"])
    o.data.materials.append(m)
    return o


def barca(pos, rot_z=0.0, N=0, mecer=0.0, semilla=1):
    """Barca de pesca de madera con mástil y vela recogida."""
    raiz = K.vacio("barca", pos)
    raiz.rotation_euler = (0, 0, rot_z)
    mm = K.mat_textura("madera_barca", (0.12, 0.07, 0.035), (0.24, 0.15, 0.08), escala=3, bump=0.4, rough=0.7)
    nt = mm.node_tree
    wv = nt.nodes.new("ShaderNodeTexWave")
    wv.inputs["Scale"].default_value = 14
    wv.bands_direction = "Z"
    bpn = [n for n in nt.nodes if n.type == "BUMP"][0]
    nt.links.new(wv.outputs["Fac"], bpn.inputs["Height"])
    # casco: media esfera alargada, hueca
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=20, radius=1.0)
    c = bpy.context.active_object
    c.name = "casco"
    me = c.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0.25),
                           plane_no=(0, 0, 1), clear_outer=True)
    bm.to_mesh(me)
    bm.free()
    c.scale = (1.0, 3.2, 0.75)
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(mm)
    so = c.modifiers.new("grosor", "SOLIDIFY")
    so.thickness = 0.06
    c.location = (0, 0, 0.35)
    c.parent = raiz
    # borda, bancos, mástil, vela
    K.toro("borda", (0, 0, 0.35 + 0.19), 0.97, 0.04, mm, padre=raiz, escala=(1, 3.1, 1))
    for yb in (-1.5, -0.3, 1.0):
        K.caja("banco", (0, yb, 0.32), (1.6 - abs(yb) * 0.25, 0.28, 0.05), mm, padre=raiz, borde=0, bisel=0.01)
    K.cilindro("mastil", (0, -0.6, 2.2), 0.06, 4.2, mm, padre=raiz, borde=0, seg=12)
    K.cilindro("verga", (0, -0.6, 3.9), 0.035, 2.6, mm, rot=(0, math.pi / 2, 0), padre=raiz, borde=0, seg=10)
    mv = K.mat_textura("vela", (0.42, 0.37, 0.29), (0.55, 0.5, 0.4), escala=4, bump=0.3, rough=0.9)
    K.cilindro("vela_recogida", (0, -0.6, 3.78), 0.11, 2.4, mv, rot=(0, math.pi / 2, 0), padre=raiz, borde=0,
               seg=14)
    for sx in (-1, 1):
        K.cilindro("remo", (sx * 1.25, 0.2, 0.45), 0.03, 2.6, mm, rot=(0.15, sx * 1.25, 0.25 * sx), padre=raiz,
                   borde=0, seg=8)
    if mecer and N:
        random.seed(semilla)
        for f in range(0, N + 1, 6):
            K.clave(raiz, f, rotation_euler=(mecer * math.sin(f * 0.11), mecer * 1.4 * math.sin(f * 0.083 + 1),
                                             rot_z),
                    location=(pos[0], pos[1], pos[2] + mecer * 1.5 * math.sin(f * 0.09)))
    return raiz


def cielo_atardecer(fuerza=1.0, bajo=(0.9, 0.42, 0.22), alto=(0.28, 0.2, 0.45)):
    K.mundo(bajo, fuerza, color_alto=alto)
    sol = K.luz("SUN", (0, 0, 20), 2.2, (1.0, 0.6, 0.35), rot=(math.radians(82), 0, math.radians(200)),
                angulo=math.radians(3))
    K.niebla(0.01, (0.7, 0.45, 0.4), fin=120)
    return sol


def cielo_dia():
    K.mundo((0.55, 0.68, 0.85), 1.0, color_alto=(0.25, 0.45, 0.8))
    K.luz("SUN", (0, 0, 20), 4.0, (1.0, 0.95, 0.85), rot=(math.radians(45), 0, math.radians(30)),
          angulo=math.radians(3))
    K.niebla(0.006, (0.7, 0.8, 0.95), fin=150)


def perfil(r):
    """Loma redondeada: 1 en la cima, 0 en el borde."""
    return 0.5 * (1 + math.cos(math.pi * min(1.0, r)))


def colina(pos, tam=60, alto=6, semilla=2, mat=None):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=80, y_subdivisions=80, size=tam, location=pos)
    o = bpy.context.active_object
    random.seed(semilla)
    for v in o.data.vertices:
        r = math.hypot(v.co.x, v.co.y) / (tam / 2)
        v.co.z = alto * perfil(r) + random.uniform(-0.05, 0.05)
    tx = bpy.data.textures.new("lomas", "CLOUDS")
    tx.noise_scale = 6
    d = o.modifiers.new("d", "DISPLACE")
    d.texture = tx
    d.strength = 1.2
    for p in o.data.polygons:
        p.use_smooth = True
    o.data.materials.append(mat)
    return o


def hierba_simple(zona, n, semilla=4, colores=((0.06, 0.16, 0.03), (0.2, 0.38, 0.08)), alto=(0.15, 0.4), z0=None):
    """Matas de hierba (una sola malla) sobre una zona; z0(x,y) da la altura del suelo."""
    random.seed(semilla)
    me = bpy.data.meshes.new("hierba")
    bm = bmesh.new()
    col = bm.loops.layers.color.new("col")
    x0, y0, x1, y1 = zona
    for _ in range(n):
        x, y = random.uniform(x0, x1), random.uniform(y0, y1)
        z = z0(x, y) if z0 else 0.0
        for _k in range(4):
            h = random.uniform(*alto)
            a = random.uniform(0, 2 * math.pi)
            w = 0.012
            dx, dy = math.cos(a), math.sin(a)
            v1 = bm.verts.new((x - dy * w, y + dx * w, z))
            v2 = bm.verts.new((x + dy * w, y - dx * w, z))
            v3 = bm.verts.new((x + dx * h * 0.3, y + dy * h * 0.3, z + h))
            f = bm.faces.new((v1, v2, v3))
            g = random.uniform(0.6, 1.0)
            for lp, c in zip(f.loops, (colores[0], colores[0], colores[1])):
                lp[col] = (c[0] * g, c[1] * g, c[2] * g, 1)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("hierba", me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(T.mat_vcol("hierba_v", rough=0.7, brillo=0.3))
    return o


def gente_lejos(centro, radio, n, semilla=6, z0=None):
    """Multitud lejana: figuritas con túnicas de colores (cuerpo + cabeza)."""
    random.seed(semilla)
    piel = K.mat("piel_lejos", (0.35, 0.2, 0.12), rough=0.6, coat=0)
    mats = [K.mat("tela%d" % i, c, rough=0.9, coat=0) for i, c in enumerate(
        [(0.6, 0.55, 0.45), (0.45, 0.3, 0.18), (0.35, 0.4, 0.5), (0.55, 0.25, 0.18), (0.4, 0.42, 0.3),
         (0.7, 0.68, 0.6), (0.3, 0.22, 0.15)])]
    cx, cy = centro
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.24, radius2=0.14, depth=1.35)
    base_c = bpy.context.active_object
    base_c.data.materials.append(mats[0])
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=0.12)
    base_h = bpy.context.active_object
    base_h.data.materials.append(piel)
    for i in range(n):
        a = random.uniform(0, 2 * math.pi)
        r = radio * math.sqrt(random.random())
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        z = z0(x, y) if z0 else 0.0
        sentado = random.random() < 0.6
        h = 0.75 if sentado else 1.35
        c = bpy.data.objects.new("persona", base_c.data)
        bpy.context.scene.collection.objects.link(c)
        c.location = (x, y, z + h / 2)
        c.scale = (1, 1, h / 1.35)
        c.material_slots[0].link = "OBJECT"
        c.material_slots[0].material = mats[i % len(mats)]
        hd = bpy.data.objects.new("cabeza", base_h.data)
        bpy.context.scene.collection.objects.link(hd)
        hd.location = (x, y, z + h + 0.1)
    bpy.data.objects.remove(base_c)
    bpy.data.objects.remove(base_h)


def en_barca(P, b, x, y, z=-0.5):
    """Sube el personaje a la barca (se mece con ella)."""
    P["arm"].parent = b
    P["arm"].location = (x, y, z)
    P["pos"] = (x, y, z)


def tormenta(N, rayos=(), oscuro=0.55):
    """Cielo de tormenta de escena_tormenta, más oscuro para el mar de noche."""
    sol = T.luz_tormenta(N, rayos=rayos)
    w = bpy.context.scene.world
    for fc in w.node_tree.animation_data.action.fcurves:
        if "Strength" in fc.data_path:
            for k in fc.keyframe_points:
                k.co.y *= oscuro
                k.handle_left.y *= oscuro
                k.handle_right.y *= oscuro
    return sol


def empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0=None, lente1=None):
    T.empuje(cam, f0, f1, desde, hacia, mira0, mira1, lente0, lente1)


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def plano_pedro_agua(N):
    """Gancho: Pedro camina sobre el mar embravecido, de espaldas; la barca a un lado; rayos."""
    mar(N, ola=1.4)
    tormenta(N, rayos=(40, 128))
    barca((3.2, 10, 0), rot_z=0.5, N=N, mecer=0.06)
    P = pedro((0, 3, 0), rot_z=math.pi)
    caminar(P, 0, N - 1, (0, 3.0, 0), (0, 6.0, 0), paso=20,
            extra=None)
    jesus((-1.5, 18, 0), rot_z=math.pi * 0.95)
    cam = K.camara((0.9, -1.8, 1.1), (0, 6, 1.4), lente=26, fstop=5.6)
    empuje(cam, 0, N - 1, (0.9, -1.6, 1.05), (0.6, 1.8, 1.2), (0, 7, 1.4), (0, 9, 1.4))
    K.temblor_camara(cam, 0.01, 30)


def plano_multitud(N):
    """Día: la multitud sentada en la colina junto al mar; cestas y la barca en la orilla."""
    cielo_dia()
    mar(N, ola=0.25, viento=6, color=(0.02, 0.12, 0.16))
    mh = K.mat_textura("pasto", (0.06, 0.16, 0.03), (0.16, 0.3, 0.06), escala=0.4, bump=0.3, rough=0.9)
    co = colina((0, 34, -0.6), tam=60, alto=7, mat=mh)

    def z0(x, y):
        r = math.hypot(x, y - 34) / 30
        return -0.6 + 7 * perfil(r)

    gente_lejos((0, 22), 9, 260, z0=z0)
    hierba_simple((-14, 14, 14, 30), 4000, z0=z0)
    barca((-4, 6.5, 0), rot_z=1.3)
    cam = K.camara((7, 4, 7), (0, 22, 3), lente=30, fstop=11)
    empuje(cam, 0, N - 1, (7.5, 3, 7.5), (6, 7, 6.5), (0, 22, 3), (-1, 23, 3.5))


def plano_orilla(N):
    """Atardecer en la orilla: Jesús señala la barca y los discípulos suben."""
    cielo_atardecer()
    mar(N, ola=0.3, viento=6, color=(0.05, 0.06, 0.09))
    ma = K.mat_textura("arena", (0.42, 0.32, 0.22), (0.6, 0.48, 0.34), escala=1.5, bump=0.25, rough=0.95)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, -18.5, 0.35))
    playa = bpy.context.active_object
    playa.data.materials.append(ma)
    barca((2.5, 3.2, 0), rot_z=0.25)
    J = jesus((-1.2, -1.2, 0.35), rot_z=-2.3)
    Hm.pose(J, 0, **DE_PIE)
    senala = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -1.3), (Z, 0.3)], lowerarm01_R=[(X, -0.15)])
    Hm.pose(J, 30, **senala)
    Hm.pose(J, N - 1, **senala)
    pe = pedro((0.8, 0.8, 0.35), rot_z=0.4)
    caminar(pe, 0, N - 1, (0.6, -0.4, 0.35), (1.4, 1.2, 0.35), paso=20)
    d1 = discipulo((0.0, -0.4, 0.35), rot_z=0.2, i=0)
    caminar(d1, 10, N - 1, (-0.2, -1.4, 0.35), (0.5, 0.2, 0.35), paso=20)
    cam = K.camara((-4.5, -6.5, 1.6), (0.5, 1, 1.2), lente=30, fstop=5.6)
    empuje(cam, 0, N - 1, (-4.5, -6.5, 1.6), (-3.6, -5.2, 1.5), (0.5, 1, 1.2), (0.6, 1.2, 1.2))


def plano_monte(N):
    """Jesús arrodillado orando en el monte; el mar abajo al atardecer morado."""
    cielo_atardecer(1.0, bajo=(0.75, 0.38, 0.3), alto=(0.2, 0.16, 0.38))
    mar(N, ola=0.3, viento=6, color=(0.04, 0.05, 0.1))
    mr = K.mat_textura("roca", (0.08, 0.07, 0.06), (0.18, 0.15, 0.12), escala=1.2, bump=0.6, rough=0.9)
    co = colina((0, 6, -10), tam=50, alto=12.5, semilla=5, mat=mr)
    co.modifiers["d"].strength = 0.25

    def z0(x, y):
        r = math.hypot(x, y - 6) / 25
        return -10 + 12.5 * perfil(r)

    hierba_simple((-5, 1, 5, 11), 2500, colores=((0.1, 0.09, 0.04), (0.35, 0.3, 0.12)), z0=z0)
    zt = z0(0, 6)
    J = jesus((0, 6, zt), rot_z=math.radians(200))
    rod = dict(DE_PIE, upperleg01_L=[(X, -0.05)], upperleg01_R=[(X, -0.05)], lowerleg01_L=[(X, 1.55)],
               lowerleg01_R=[(X, 1.55)], foot_L=[(X, 0.5)], foot_R=[(X, 0.5)], spine03=[(X, 0.1)],
               upperarm01_L=[(Y, 0.85), (X, -0.35), (Z, -0.12)], upperarm01_R=[(Y, -0.85), (X, -0.35), (Z, 0.12)],
               lowerarm01_L=[(X, -1.1), (Z, -0.5)], lowerarm01_R=[(X, -1.1), (Z, 0.5)])
    Hm.pose(J, 0, **dict(rod, head=[(X, 0.35)]), baja=0.45)
    Hm.pose(J, N - 1, **dict(rod, head=[(X, -0.2)]), baja=0.45)
    cam = K.camara((-3.2, 2.0, zt + 0.4), (0, 6, zt + 0.2), lente=32, fstop=4)
    empuje(cam, 0, N - 1, (-3.4, 1.6, zt + 0.3), (-2.6, 2.6, zt + 0.45), (0, 6, zt + 0.3), (0, 6, zt + 0.4))


def plano_barca(N):
    """Noche de tormenta: la barca golpeada por las olas, los discípulos remando con miedo."""
    mar(N, ola=1.8, viento=24)
    tormenta(N, rayos=(30, 104))
    b = barca((0, 0, 0), rot_z=0.0, N=N, mecer=0.12)
    for i, (x, y) in enumerate(((-0.35, -1.5), (0.35, -0.3), (-0.3, 1.0))):
        D = discipulo((x, y + 0.25, 0.32), rot_z=math.pi if i != 1 else 0.0, i=i)
        en_barca(D, b, x, y + 0.25)
        for f in range(0, N, 15):
            s = math.sin(f * 0.21 + i)
            Hm.pose(D, f, **dict(SENTADO, upperarm01_L=[(Y, 0.85), (X, -0.9 - 0.3 * s)],
                                 upperarm01_R=[(Y, -0.85), (X, -0.9 - 0.3 * s)],
                                 lowerarm01_L=[(X, -0.5)], lowerarm01_R=[(X, -0.5)], spine03=[(X, 0.2 + 0.15 * s)],
                                 head=[(X, -0.1 * s)]))
    cam = K.camara((5.5, -6.5, 2.4), (0, 0, 0.9), lente=28, fstop=5.6)
    empuje(cam, 0, N - 1, (5.5, -6.5, 2.4), (4.2, -5.0, 1.9), (0, 0, 0.9), (0, 0.4, 1.0))
    K.temblor_camara(cam, 0.03, 18)


def plano_aparicion(N):
    """De madrugada, desde la barca: una figura camina sobre el mar; los discípulos se asustan."""
    mar(N, ola=1.2, viento=18)
    tormenta(N, rayos=(70,))
    w = bpy.context.scene.world.node_tree.nodes["Background"]
    w.inputs["Strength"].default_value = 1.8
    b = barca((0, 0, 0), rot_z=0.0, N=N, mecer=0.05)
    asust = []
    for i, x in enumerate((-0.4, 0.45)):
        D = discipulo((x, 1.4, 0.32), rot_z=math.pi, i=i + 1)
        en_barca(D, b, x, 1.4)
        Hm.pose(D, 0, **SENTADO)
        Hm.pose(D, 110, **SENTADO)
        Hm.pose(D, 124, **dict(SENTADO, upperarm01_L=[(Y, 0.4), (X, -1.6)], upperarm01_R=[(Y, -0.4), (X, -1.6)],
                               lowerarm01_L=[(X, -1.2)], lowerarm01_R=[(X, -1.2)], spine03=[(X, -0.25)],
                               head=[(X, -0.1)]))
        asust.append(D)
    J = jesus((0.6, 26, 0), rot_z=math.pi)
    caminar(J, 0, N - 1, (0.6, 26, 0), (0.4, 20, 0), paso=24, brazos=False)
    halo = K.luz("POINT", (0.6, 25, 2.2), 600, (0.9, 0.93, 1.0), radio=1.0)
    K.clave(halo, 0, location=(0.6, 25.3, 2.2))
    K.clave(halo, N - 1, location=(0.4, 19.3, 2.2))
    cam = K.camara((0.1, 4.2, 1.75), (0.5, 24, 1.3), lente=35, fstop=4.0)
    empuje(cam, 0, N - 1, (0.1, 4.0, 1.7), (0.1, 3.4, 1.6), (0.5, 24, 1.4), (0.4, 19, 1.3), 35, 48)
    K.temblor_camara(cam, 0.012, 25)


def plano_jesus(N):
    """Jesús sobre el agua, levanta la mano: 'Tengan ánimo, soy yo'."""
    mar(N, ola=1.0, viento=16)
    tormenta(N, rayos=())
    J = jesus((0, 0, 0), rot_z=0.1)
    calma = dict(DE_PIE, upperarm01_R=[(Y, -0.6), (X, -0.75)], lowerarm01_R=[(X, -0.55)],
                 upperarm01_L=[(Y, 0.6), (X, -0.6)], lowerarm01_L=[(X, -0.4)])
    Hm.pose(J, 0, **DE_PIE)
    Hm.pose(J, 26, **calma)
    Hm.pose(J, 80, **dict(calma, head=[(X, -0.08), (Z, 0.08)]))
    Hm.pose(J, N - 1, **dict(calma, head=[(X, 0.05)]))
    K.luz("AREA", (1.2, -3, 2.6), 120, (0.85, 0.9, 1.0), radio=2.0, rot=(math.radians(50), 0, math.radians(20)))
    K.luz("POINT", (0, 1.0, 2.4), 80, (0.9, 0.9, 1.0), radio=0.6)
    anillo_espuma((0, 0, 0.02))
    cam = K.camara((0.4, -4.2, 1.45), (0, 0, 1.4), lente=40, fstop=2.8)
    empuje(cam, 0, N - 1, (0.45, -4.4, 1.4), (0.3, -3.2, 1.5), (0, 0, 1.35), (0, 0, 1.5))
    K.temblor_camara(cam, 0.006, 35)


def plano_pedro_barca(N):
    """Pedro en la proa: 'Señor, si eres tú…'; al oír 'Ven' se levanta."""
    mar(N, ola=1.1, viento=17)
    tormenta(N, rayos=(60,))
    b = barca((0, 0, 0), rot_z=math.pi, N=N, mecer=0.05)
    P = pedro((0, -2.0, 0.32), rot_z=math.pi)
    en_barca(P, b, 0, -1.5)
    habla = dict(SENTADO, upperarm01_R=[(Y, -0.85), (X, -0.7)], lowerarm01_R=[(X, -0.6)], head=[(X, -0.15)])
    Hm.pose(P, 0, **SENTADO, baja=0.0)
    Hm.pose(P, 30, **habla)
    Hm.pose(P, 90, **dict(habla, head=[(X, -0.25), (Z, 0.08)]))
    Hm.pose(P, 150, **habla, baja=0.0)
    Hm.pose(P, 175, **DE_PIE, baja=-0.85)
    D = discipulo((0.5, -0.2, 0.32), rot_z=math.pi, i=3)
    en_barca(D, b, 0.5, -0.4)
    Hm.pose(D, 0, **SENTADO)
    cam = K.camara((0.9, -4.6, 1.35), (0, -1.6, 1.15), lente=38, fstop=3.2)
    empuje(cam, 0, N - 1, (1.0, -4.8, 1.3), (0.6, -3.8, 1.35), (0, -1.6, 1.1), (0, -1.6, 1.3))
    K.luz("AREA", (1.2, -4.0, 2.5), 60, (0.75, 0.85, 1.0), radio=2.0, rot=(math.radians(55), 0, math.radians(15)))
    K.temblor_camara(cam, 0.01, 25)


def plano_camina(N):
    """Pedro baja de la barca y camina sobre el agua hacia Jesús."""
    mar(N, ola=1.1, viento=17)
    tormenta(N, rayos=())
    barca((0.5, -1.5, 0), rot_z=0.2, N=N, mecer=0.05)
    P = pedro((0.4, 1.2, 0), rot_z=math.pi)
    caminar(P, 0, N - 1, (0.4, 1.4, 0), (0.2, 4.2, 0), paso=22)
    J = jesus((0, 11, 0), rot_z=math.pi)
    Hm.pose(J, 0, **dict(DE_PIE, upperarm01_R=[(Y, -0.6), (X, -0.6)], upperarm01_L=[(Y, 0.6), (X, -0.6)]))
    K.luz("POINT", (0, 10.3, 2.3), 250, (0.9, 0.93, 1.0), radio=0.8)
    cam = K.camara((-1.6, -2.4, 1.6), (0.3, 5, 1.2), lente=30, fstop=5.6)
    empuje(cam, 0, N - 1, (-1.6, -2.4, 1.6), (-1.0, 0.4, 1.4), (0.3, 5, 1.2), (0.2, 7, 1.2))
    K.temblor_camara(cam, 0.01, 30)


def plano_hunde(N):
    """Pedro mira el viento, tiene miedo y se hunde; grita '¡Señor, sálvame!'."""
    mar(N, ola=1.0, viento=18)
    tormenta(N, rayos=(18, 96))
    P = pedro((0, 0, 0), rot_z=0.3)
    mira = dict(DE_PIE, head=[(Z, 0.5), (X, -0.1)], upperarm01_L=[(Y, 0.5)], upperarm01_R=[(Y, -0.5)])
    Hm.pose(P, 0, **mira)
    Hm.pose(P, 20, **dict(mira, head=[(Z, -0.4), (X, -0.15)]))
    miedo = dict(DE_PIE, upperarm01_L=[(Y, 0.1), (X, -0.6)], upperarm01_R=[(Y, -0.1), (X, -0.6)],
                 lowerarm01_L=[(X, -0.7)], lowerarm01_R=[(X, -0.7)], head=[(X, 0.2)])
    Hm.pose(P, 40, **miedo, baja=0.1)
    Hm.pose(P, 95, **dict(miedo, head=[(X, 0.0)]), baja=0.75)
    grito = dict(DE_PIE, upperarm01_L=[(Y, -1.9), (X, -0.6)], upperarm01_R=[(Y, 1.9), (X, -0.6)],
                 lowerarm01_L=[(X, -0.3)], lowerarm01_R=[(X, -0.3)], head=[(X, -0.45)])
    Hm.pose(P, 122, **grito, baja=0.95)
    Hm.pose(P, N - 1, **grito, baja=1.05)
    anillo_espuma((0, 0, 0.02), radio=0.45)
    K.luz("AREA", (1.5, -3, 2.5), 90, (0.75, 0.85, 1.0), radio=2.0, rot=(math.radians(50), 0, math.radians(25)))
    cam = K.camara((0.9, -3.6, 1.8), (0, 0, 1.0), lente=34, fstop=3.2)
    empuje(cam, 0, N - 1, (0.9, -3.8, 1.9), (0.6, -2.8, 1.6), (0, 0, 1.2), (0, 0, 0.6))
    K.temblor_camara(cam, 0.015, 25)


def plano_mano(N):
    """Jesús extiende su mano y sostiene a Pedro."""
    mar(N, ola=1.3, viento=19)
    tormenta(N, rayos=())
    P = pedro((0.5, 0, 0), rot_z=-math.pi / 2)
    J = jesus((-0.45, 0, 0), rot_z=math.pi / 2)
    alza = dict(DE_PIE, upperarm01_R=[(Y, -0.3), (X, -2.3)], lowerarm01_R=[(X, -0.1)], head=[(X, -0.4)],
                upperarm01_L=[(Y, 0.3), (X, -2.1)], lowerarm01_L=[(X, -0.2)])
    Hm.pose(P, 0, **alza, baja=0.75)
    Hm.pose(P, N - 1, **alza, baja=0.68)
    tiende = dict(DE_PIE, upperarm01_R=[(Y, -0.85), (X, -1.05)], lowerarm01_R=[(X, -0.1)], head=[(X, 0.4)],
                  spine03=[(X, 0.35)], upperarm01_L=[(Y, -0.85), (X, -1.0)], lowerarm01_L=[(X, -0.1)])
    Hm.pose(J, 0, **DE_PIE)
    Hm.pose(J, 26, **dict(DE_PIE, head=[(X, 0.3)], spine03=[(X, 0.12)]))
    Hm.pose(J, 46, **tiende)
    Hm.pose(J, N - 1, **tiende)
    K.luz("POINT", (-0.6, -0.5, 2.4), 120, (0.9, 0.92, 1.0), radio=0.7)
    K.luz("AREA", (0, -3.5, 2.5), 80, (0.75, 0.85, 1.0), radio=2.0, rot=(math.radians(55), 0, 0))
    anillo_espuma((0.55, 0, 0.02), radio=0.45)
    cam = K.camara((0.2, -3.4, 1.0), (0, 0, 0.95), lente=30, fstop=3.2)
    empuje(cam, 0, N - 1, (0.3, -3.6, 1.0), (0.15, -2.7, 1.05), (0, 0, 0.95), (0, 0, 1.0))
    K.temblor_camara(cam, 0.008, 30)


def plano_final(N):
    """Jesús levanta a Pedro; la tormenta se calma y la cámara se aleja hacia la barca."""
    mar(N, ola=0.9, viento=14)
    bg = T.cielo(N, 1.6)
    sol = K.luz("SUN", (0, 0, 20), 0.8, (0.7, 0.78, 1.0), rot=(math.radians(55), 0, math.radians(-25)),
                angulo=math.radians(10))
    K.niebla(0.012, (0.4, 0.48, 0.65), fin=80)
    bg.inputs["Strength"].keyframe_insert("default_value", frame=0)
    bg.inputs["Strength"].default_value = 2.6
    bg.inputs["Strength"].keyframe_insert("default_value", frame=N - 1)
    P = pedro((0.45, 0, 0), rot_z=-math.pi / 2 + 0.3)
    J = jesus((-0.45, 0, 0), rot_z=math.pi / 2 - 0.3)
    Hm.pose(P, 0, **dict(DE_PIE, head=[(X, -0.2)]), baja=0.55)
    Hm.pose(P, 36, **dict(DE_PIE, head=[(X, 0.2)]), baja=0.0)
    Hm.pose(P, N - 1, **dict(DE_PIE, head=[(X, 0.25)]), baja=0.0)
    hombro = dict(DE_PIE, upperarm01_R=[(Y, -0.4), (X, -0.9), (Z, 0.4)], lowerarm01_R=[(X, -0.2)], head=[(X, 0.1)])
    Hm.pose(J, 0, **hombro)
    Hm.pose(J, N - 1, **hombro)
    barca((-1, 9, 0), rot_z=0.9, N=N, mecer=0.04)
    K.luz("POINT", (-0.4, -0.6, 2.4), 120, (0.9, 0.92, 1.0), radio=0.7)
    cam = K.camara((0.3, -3.0, 1.5), (0, 0, 1.4), lente=34, fstop=4)
    empuje(cam, 0, N - 1, (0.3, -3.0, 1.5), (1.2, -7.5, 3.4), (0, 0, 1.4), (0, 2, 1.2))


PLANOS = {"pedro_agua": plano_pedro_agua, "multitud": plano_multitud, "orilla": plano_orilla,
          "monte": plano_monte, "barca": plano_barca, "aparicion": plano_aparicion, "jesus": plano_jesus,
          "pedro_barca": plano_pedro_barca, "camina": plano_camina, "hunde": plano_hunde, "mano": plano_mano,
          "final": plano_final}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    nombre, N, out = argv[0], int(argv[1]), argv[2]
    ancho, alto, muestras = (int(a) for a in argv[3:6]) if len(argv) >= 6 else (720, 1280, 16)
    prueba = float(argv[6]) if len(argv) >= 7 else None
    s = K.escena_nueva(ancho, alto, FPS, muestras)
    s.view_settings.look = "Medium High Contrast"
    PLANOS[nombre](N)
    sin_reflejo()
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
