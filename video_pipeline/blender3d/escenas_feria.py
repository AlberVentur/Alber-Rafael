# -*- coding: utf-8 -*-
"""
escenas_feria.py — escenario 3D "feria de noche" y los planos de
«La feria de los sábados» (parte 1).

    blender -b --python escenas_feria.py -- plan.json <indice_toma>

Mismo formato de plan que escenas_leyenda.py.
"""
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit3d import (apuntar, caja, camara, camara_movimiento, cilindro, clave, esfera, luz,  # noqa
                   mat, mat_emision, mat_imagen, mat_textura, mundo, niebla, plano,
                   temblor_camara, vacio)
from personajes3d import DIR_CARAS, aldeano, beto, feriante, lupita  # noqa
import escenas_leyenda as EL  # noqa  (animaciones y main)
from escenas_leyenda import brazos_reposo, caminar, parpadeo, pose, respirar  # noqa

R = math.radians
LUCES = []          # luces que se apagan
FOCOS = []          # materiales emisivos que se apagan (focos, letreros)
PATOS = []
GIROS = {}          # objetos que giran: rueda, carrusel


def _lineal(obj):
    if obj.animation_data and obj.animation_data.action:
        for fc in obj.animation_data.action.fcurves:
            for k in fc.keyframe_points:
                k.interpolation = "LINEAR"


def _constante(obj):
    if obj.animation_data and obj.animation_data.action:
        for fc in obj.animation_data.action.fcurves:
            for k in fc.keyframe_points:
                k.interpolation = "CONSTANT"


def angulo_giro(f, vel, f_stop=None, frenado=36):
    """Ángulo acumulado de algo que gira a `vel` rad/fotograma y frena en f_stop."""
    if f_stop is None or f <= f_stop:
        return vel * f
    x = min(f - f_stop, frenado)
    return vel * f_stop + vel * (x - x * x / (2 * frenado))


def foco_mat(nombre, color, fuerza):
    m = mat_emision(nombre, color, fuerza)
    FOCOS.append((m, fuerza))
    return m


# ---------------------------------------------------------------------------
# ESCENARIO
# ---------------------------------------------------------------------------
def suelo_y_cielo(pasto=True):
    random.seed(7)
    mundo((0.006, 0.008, 0.03), 1.0, color_alto=(0.03, 0.04, 0.13))
    niebla(0.012, (0.5, 0.5, 0.85))
    caja("suelo", (0, 0, -0.05), (90, 90, 0.1),
         mat_textura("tierra", (0.08, 0.06, 0.045), (0.2, 0.15, 0.1), escala=0.5, bump=0.6),
         borde=0, bisel=0)
    esfera("luna", (-16, 80, 30), 4.5, mat_emision("luna", (0.85, 0.9, 1.0), 6), borde=0)
    for i in range(7):
        esfera("cerro", (-60 + i * 20, 90, -6), 18 + random.uniform(-4, 6),
               mat("cerro", (0.02, 0.03, 0.08), rough=1), escala=(1.6, 0.6, 0.7), borde=0, seg=24)
    luz("SUN", (0, 0, 10), 1.3, (0.45, 0.55, 1.0), rot=(R(55), 0, R(155)), angulo=0.03)
    if pasto:
        m_pasto = mat("pasto", (0.32, 0.24, 0.1), rough=0.9, coat=0, spec=0.1)
        proto = [cilindro("hoja", (0, -300, 0), 0.012, 0.35, m_pasto, borde=0, radio2=0.0, seg=4)
                 for _ in range(3)]
        for i in range(160):
            cx, cy = random.uniform(-14, 14), random.uniform(-14, 26)
            if abs(cx) < 3.2 and -9 < cy < 3:
                continue
            for j in range(5):
                o = proto[j % 3].copy()
                bpy.context.collection.objects.link(o)
                h = random.uniform(0.5, 1.3)
                o.location = (cx + random.uniform(-0.1, 0.1), cy + random.uniform(-0.1, 0.1), 0.17 * h)
                o.scale = (1, 1, h)
                o.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), 0)


def letrero(texto, pos, tam, color, fuerza=6, rot=(R(90), 0, 0)):
    bpy.ops.object.text_add(location=pos, rotation=rot)
    t = bpy.context.active_object
    t.data.body = texto
    t.data.align_x = "CENTER"
    t.data.align_y = "CENTER"
    t.data.size = tam
    t.data.extrude = 0.015
    t.data.materials.append(foco_mat("letrero", color, fuerza))
    return t


def puesto():
    """Puesto de 'tiro al patito' centrado en el origen, abierto hacia -Y."""
    madera = mat_textura("madera_p", (0.25, 0.1, 0.05), (0.42, 0.2, 0.08), escala=3, bump=0.3)
    rojo = mat("rojo_p", (0.7, 0.05, 0.06), rough=0.6, coat=0.05)
    blanco = mat("blanco_p", (0.85, 0.82, 0.75), rough=0.6, coat=0.05)
    caja("mostrador", (0, -0.35, 0.5), (3.3, 0.6, 1.0), madera, bisel=0.03)
    for i in range(8):   # franjas del frente
        caja("franja", (-1.45 + i * 0.415, -0.66, 0.5), (0.2, 0.02, 0.9), rojo if i % 2 else blanco,
             borde=0, bisel=0.005)
    caja("pared", (0, 1.7, 1.4), (3.5, 0.12, 2.8), mat("pared_p", (0.18, 0.08, 0.25), rough=0.8),
         bisel=0.02)
    for sx in (-1, 1):
        caja("poste", (sx * 1.72, 0.0, 1.45), (0.14, 0.14, 2.9), madera, bisel=0.02)
        caja("lateral", (sx * 1.75, 0.85, 1.4), (0.08, 1.7, 2.8), mat("lat_p", (0.12, 0.06, 0.2)),
             bisel=0.01)
    # toldo a rayas
    for i in range(9):
        caja("toldo", (-1.6 + i * 0.4, -0.2, 2.95), (0.4, 1.0, 0.06), rojo if i % 2 else blanco,
             rot=(R(-14), 0, 0), borde=0.006, bisel=0.01)
        esfera("fleco", (-1.6 + i * 0.4, -0.72, 2.8), 0.12, rojo if i % 2 else blanco,
               escala=(1.6, 0.4, 1), borde=0.006, seg=12)
    # focos en el borde del toldo y en los postes
    foco = foco_mat("foco_p", (1.0, 0.75, 0.35), 12)
    for i in range(11):
        esfera("foco", (-1.7 + i * 0.34, -0.78, 2.66), 0.045, foco, borde=0, seg=8)
    for sx in (-1, 1):
        for j in range(6):
            esfera("foco", (sx * 1.72, -0.09, 0.4 + j * 0.42), 0.04, foco, borde=0, seg=8)
    letrero("TIRO AL PATITO", (0, -0.8, 3.35), 0.38, (1.0, 0.25, 0.55), 8)
    LUCES.append(luz("POINT", (0, -0.5, 2.4), 90, (1.0, 0.7, 0.4), radio=0.4))
    LUCES.append(luz("POINT", (0, 1.2, 2.3), 45, (1.0, 0.5, 0.7), radio=0.3))
    # repisa con muñecos de premio
    caja("repisa", (0, 1.55, 1.75), (3.0, 0.25, 0.05), madera, bisel=0.01)
    colores = [(0.9, 0.4, 0.6), (0.3, 0.6, 0.9), (0.95, 0.8, 0.2), (0.4, 0.8, 0.4), (0.8, 0.3, 0.2)]
    for i in range(7):
        x = -1.3 + i * 0.43
        c = colores[i % len(colores)]
        m = mat("peluche%d" % i, c, rough=0.95, coat=0, spec=0.1)
        esfera("peluche", (x, 1.55, 1.95), 0.15, m, escala=(1, 0.8, 1.1), borde=0.005, seg=16)
        esfera("cabeza_p", (x, 1.5, 2.2), 0.12, m, borde=0.005, seg=16)
        for sx in (-1, 1):
            esfera("oreja_p", (x + sx * 0.09, 1.5, 2.31), 0.045, m, borde=0.005, seg=10)
            esfera("ojo_p", (x + sx * 0.04, 1.39, 2.22), 0.018, mat("negro", (0.01, 0.01, 0.01)),
                   borde=0, seg=8)
    # riel de patitos
    caja("riel", (0, 1.25, 0.98), (3.2, 0.25, 0.06), mat("riel", (0.1, 0.25, 0.55), rough=0.5),
         bisel=0.01)
    caja("agua", (0, 1.25, 1.03), (3.2, 0.2, 0.04), mat("agua", (0.15, 0.4, 0.8), rough=0.2), borde=0)


def pato(nombre, pos):
    piv = vacio(nombre, pos)
    am = mat("pato", (1.0, 0.78, 0.05), rough=0.4, coat=0.2)
    esfera("cuerpo", (0, 0, 0.1), 0.11, am, escala=(1.25, 0.85, 0.8), padre=piv, borde=0.006, seg=16)
    esfera("cabeza", (-0.08, 0, 0.22), 0.07, am, padre=piv, borde=0.006, seg=16)
    cilindro("pico", (-0.16, 0, 0.21), 0.03, 0.07, mat("pico", (1.0, 0.4, 0.05)), rot=(0, R(90), 0),
             padre=piv, borde=0.004, radio2=0.01, seg=8)
    for sy in (-1, 1):
        esfera("ojo", (-0.1, sy * 0.055, 0.25), 0.014, mat("negro", (0.01, 0.01, 0.01)), padre=piv,
               borde=0, seg=8)
    piv.rotation_euler = (0, 0, R(90))  # mira hacia la cámara (-Y)
    return piv


def patos_en_movimiento(N, quietos=False):
    xs = [-1.2, -0.6, 0.0, 0.6, 1.2]
    for i, x in enumerate(xs):
        p = pato("pato%d" % i, (x, 1.25, 1.05))
        p.rotation_euler = (0, 0, 0)  # nadan de lado (de izquierda a derecha)
        if not quietos:   # nadan por el riel y reaparecen por el otro lado
            for f in range(0, N + 2):
                p.location.x = ((x + 1.5 + f * 0.012) % 3.0) - 1.5
                p.keyframe_insert("location", index=0, frame=f)
        PATOS.append(p)
    return PATOS


def rueda_fortuna(centro=(7.5, 17, 7.2), radio=5.5, vel=0.012, N=200, f_stop=None):
    cx, cy, cz = centro
    blanco = mat("rueda_blanca", (0.85, 0.85, 0.9), rough=0.4, coat=0.2)
    eje = vacio("rueda", centro)
    GIROS["rueda"] = eje
    for k in (-0.35, 0.35):
        bpy.ops.mesh.primitive_torus_add(major_radius=radio, minor_radius=0.08, location=(0, k, 0),
                                         rotation=(R(90), 0, 0), major_segments=64, minor_segments=8)
        t = bpy.context.active_object
        t.data.materials.append(blanco)
        t.parent = eje
        for i in range(12):
            a = i * math.pi / 6
            cilindro("rayo", (math.cos(a) * radio / 2, k, math.sin(a) * radio / 2), 0.035, radio,
                     blanco, rot=(0, math.pi / 2 - a, 0), padre=eje, borde=0, seg=6)
    focos_r = [foco_mat("foco_r%d" % j, c, 14) for j, c in
               enumerate([(1, 0.3, 0.5), (0.3, 0.7, 1.0), (1.0, 0.85, 0.3)])]
    for i in range(36):
        a = i * math.pi / 18
        esfera("foco", (math.cos(a) * radio, -0.42, math.sin(a) * radio), 0.09, focos_r[i % 3],
               padre=eje, borde=0, seg=8)
    cilindro("cubo", (0, 0, 0), 0.4, 0.9, mat("cubo", (0.6, 0.05, 0.1)), rot=(R(90), 0, 0), padre=eje)
    for sx in (-1, 1):  # patas
        for sy in (-1, 1):
            cilindro("pata", (cx + sx * 2.1, cy + sy * 0.6, cz / 2), 0.12, cz * 1.08, blanco,
                     rot=(sy * R(5), sx * R(-17), 0), seg=8)
    # góndolas: siguen al aro pero siempre colgando
    colores = [(0.85, 0.1, 0.15), (0.1, 0.45, 0.85), (1.0, 0.7, 0.1), (0.2, 0.7, 0.35)]
    gondolas = []
    for i in range(12):
        g = vacio("gondola%d" % i, centro)
        cilindro("canasta", (0, 0, -0.55), 0.42, 0.5, mat("gond%d" % (i % 4), colores[i % 4],
                                                          rough=0.5, coat=0.2),
                 padre=g, seg=16)
        cilindro("techo_g", (0, 0, 0.15), 0.45, 0.25, mat("gond%d" % (i % 4), colores[i % 4],
                                                         rough=0.5, coat=0.2),
                 padre=g, seg=16, radio2=0.1)
        cilindro("barra", (0, 0, -0.1), 0.02, 0.5, blanco, padre=g, borde=0, seg=6)
        gondolas.append(g)
    for f in range(0, N + 4, 3):
        ang = angulo_giro(f, vel, f_stop)
        eje.rotation_euler = (0, ang, 0)
        eje.keyframe_insert("rotation_euler", index=1, frame=f)
        for i, g in enumerate(gondolas):
            a = i * math.pi / 6 - ang
            g.location = (cx + math.cos(a) * radio, cy - 0.0, cz + math.sin(a) * radio)
            g.keyframe_insert("location", frame=f)
    for o in [eje] + gondolas:
        _lineal(o)
    LUCES.append(luz("POINT", (cx, cy - 2.5, cz), 600, (1.0, 0.45, 0.6), radio=1.5))


def carrusel(centro=(-7, 11, 0), vel=0.02, N=200, f_stop=None):
    cx, cy, _ = centro
    base = vacio("carrusel", centro)
    GIROS["carrusel"] = base
    oro = mat("oro_c", (0.85, 0.6, 0.15), rough=0.3, coat=0.4, spec=0.8)
    cilindro("plataforma", (0, 0, 0.2), 3.2, 0.4, mat("plat_c", (0.6, 0.1, 0.35), rough=0.5),
             padre=base, seg=32)
    cilindro("columna_c", (0, 0, 1.8), 0.5, 3.0, mat("col_c", (0.9, 0.85, 0.7)), padre=base, seg=24)
    for i in range(16):  # techo a gajos
        a = i * math.pi / 8
        caja("gajo", (math.cos(a) * 1.6, math.sin(a) * 1.6, 3.75), (1.6, 0.66, 0.08),
             mat("gajo%d" % (i % 2), (0.85, 0.1, 0.2) if i % 2 else (0.95, 0.9, 0.8), rough=0.5),
             rot=(0, R(22), a), padre=base, borde=0.006, bisel=0.01)
    cilindro("punta", (0, 0, 4.5), 0.25, 0.7, oro, padre=base, seg=12, radio2=0.02)
    foco = foco_mat("foco_c", (1.0, 0.8, 0.4), 14)
    for i in range(24):
        a = i * math.pi / 12
        esfera("foco", (math.cos(a) * 3.2, math.sin(a) * 3.2, 3.3), 0.07, foco, padre=base,
               borde=0, seg=8)
    colores = [(0.95, 0.95, 0.9), (0.4, 0.25, 0.15), (0.9, 0.6, 0.7), (0.3, 0.3, 0.35)]
    caballos = []
    for i in range(8):
        a = i * math.pi / 4
        x, y = math.cos(a) * 2.4, math.sin(a) * 2.4
        cilindro("tubo", (x, y, 2.0), 0.03, 3.2, oro, padre=base, borde=0, seg=6)
        c = vacio("caballo", (x, y, 1.3))
        c.parent = base
        cm = mat("caballo%d" % (i % 4), colores[i % 4], rough=0.4, coat=0.3)
        caja("lomo", (0, 0, 0), (0.25, 0.85, 0.35), cm, rot=(0, 0, 0), padre=c, bisel=0.1)
        caja("cuello", (0, -0.4, 0.3), (0.2, 0.25, 0.5), cm, rot=(R(-25), 0, 0), padre=c, bisel=0.07)
        caja("cabeza", (0, -0.55, 0.55), (0.18, 0.35, 0.18), cm, padre=c, bisel=0.06)
        for k in (-0.25, 0.25):
            for s in (-1, 1):
                caja("pata", (s * 0.08, k, -0.35), (0.07, 0.07, 0.45), cm, padre=c, bisel=0.02)
        c.rotation_euler = (0, 0, a)
        caballos.append((c, i))
    LUCES.append(luz("POINT", (cx, cy, 3.0), 300, (1.0, 0.6, 0.3), radio=1.0))
    for f in range(0, N + 4, 4):
        base.rotation_euler = (0, 0, angulo_giro(f, vel, f_stop))
        base.keyframe_insert("rotation_euler", index=2, frame=f)
        mov = 1.0 if f_stop is None or f < f_stop else max(0.0, 1 - (f - f_stop) / 36)
        for c, i in caballos:
            c.location.z = 1.3 + 0.25 * math.sin(f * 0.15 + i) * mov
            c.keyframe_insert("location", index=2, frame=f)
    _lineal(base)


def carpas():
    for (x, y, c) in ((-13, 22, (0.7, 0.1, 0.2)), (13, 21, (0.15, 0.3, 0.7)), (-3, 26, (0.85, 0.5, 0.1)),
                      (4, 25, (0.5, 0.1, 0.5))):
        cilindro("carpa", (x, y, 1.5), 3.0, 3.0, mat("carpa", c, rough=0.7), seg=12)
        cilindro("techo_c", (x, y, 4.0), 3.3, 2.0, mat("techo_carpa", (0.9, 0.88, 0.8), rough=0.7),
                 seg=12, radio2=0.1)
    # guirnaldas de focos
    foco = foco_mat("foco_g", (1.0, 0.7, 0.35), 12)
    for (x0, y0, x1, y1) in ((-1.7, -0.1, -7, 11), (1.7, -0.1, 7.5, 16), (-7, 11, -3, 26), (7.5, 16, 4, 25),
                             (-1.7, -0.1, -9, -4), (1.7, -0.1, 9, -4)):
        n = 16
        for j in range(n + 1):
            k = j / n
            z = 3.2 + 0.6 * (1 - 4 * (k - 0.5) ** 2) * -1 + 0.6
            esfera("foco", (x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, z), 0.06, foco, borde=0, seg=8)


def feria(N, f_stop=None, detalle=True):
    suelo_y_cielo(pasto=detalle)
    puesto()
    rueda_fortuna(N=N, f_stop=f_stop)
    carrusel(N=N, f_stop=f_stop)
    carpas()


def apagon(f_parpadeo, f_off, f_on=None, rojo=None):
    """Las luces parpadean desde f_parpadeo y se apagan en f_off (opcionalmente vuelven en f_on)."""
    random.seed(3)
    claves = [(f_parpadeo - 1, 1.0)]
    f = f_parpadeo
    while f < f_off - 2:
        claves.append((f, random.choice((0.0, 0.15, 1.0, 0.4))))
        f += random.randint(2, 4)
    claves += [(f_off - 1, 1.0), (f_off, 0.0)]
    if f_on is not None:
        claves += [(f_on - 1, 0.0), (f_on, 0.6)]
    for L in LUCES:
        e0 = L.data.energy
        for fr, k in claves:
            L.data.energy = e0 * k
            L.data.keyframe_insert("energy", frame=max(0, fr))
        _constante_data(L.data)
    for m, e0 in FOCOS:
        nodo = [n for n in m.node_tree.nodes if n.type == "EMISSION"][0].inputs["Strength"]
        for fr, k in claves:
            nodo.default_value = e0 * k
            nodo.keyframe_insert("default_value", frame=max(0, fr))
    w = bpy.context.scene.world.node_tree.nodes["Background"].inputs["Strength"]
    w.keyframe_insert("default_value", frame=max(0, f_off - 1))
    w.default_value = 0.35
    w.keyframe_insert("default_value", frame=f_off)
    if rojo is not None:
        r = luz("POINT", rojo, 0, (1.0, 0.05, 0.03), radio=0.3)
        r.data.keyframe_insert("energy", frame=f_off)
        r.data.energy = 60
        r.data.keyframe_insert("energy", frame=f_off + 1)


def _constante_data(d):
    if d.animation_data and d.animation_data.action:
        for fc in d.animation_data.action.fcurves:
            for k in fc.keyframe_points:
                k.interpolation = "CONSTANT"


def cambiar_cara(P, cara, expresion, frame):
    """Cambia la cara dibujada del personaje en `frame` (corte seco)."""
    vieja = P["cara"]
    nueva = vieja.copy()
    nueva.data = vieja.data.copy()
    nueva.data.materials.clear()
    nueva.data.materials.append(mat_imagen("%s/%s_%s.png" % (DIR_CARAS, cara, expresion)))
    bpy.context.collection.objects.link(nueva)
    nueva.location.y -= 0.002
    clave(nueva, 0, scale=(0, 0, 0))
    clave(nueva, frame, scale=(1, 1, 1))
    clave(vieja, 0, scale=(1, 1, 1))
    clave(vieja, frame, scale=(0, 0, 0))
    _constante(nueva)
    _constante(vieja)
    return nueva


def desaparecer(P, frame):
    r = P["raiz"]
    s = tuple(r.scale)
    clave(r, frame - 1, scale=s)
    clave(r, frame, scale=(0.0001, 0.0001, 0.0001))
    _constante(r)


# ---------------------------------------------------------------------------
# PLANOS
# ---------------------------------------------------------------------------
def ninos_en_puesto():
    L = lupita((-0.4, -1.35, 0), escala=0.85)
    B = beto((0.4, -1.35, 0), escala=0.75)
    for P in (L, B):
        P["raiz"].rotation_euler = (0, 0, math.pi)
    return L, B


def plano_llegada(N, ev):
    feria(N)
    random.seed(2)
    for i in range(5):
        P = aldeano((random.uniform(-2.5, 2.5), -9 + i * 0.8, 0), escala=0.9, variante=i)
        P["raiz"].rotation_euler = (0, 0, math.pi)
        x = P["raiz"].location.x
        caminar(P, 0, N, (x, -9 + i * 0.8, 0), (x * 0.6, -3.5 + i * 0.5, 0), paso=11)
    feriante((0, 0.5, 0), escala=1.1)
    cam = camara((0, -24, 10), (0, 6, 3), lente=26)
    camara_movimiento(cam, 0, N, (2.5, -24, 11), (0.5, -12.5, 2.6), (2, 8, 4.5), (0.5, 4, 2.4))
    temblor_camara(cam, 0.03)


def plano_rueda(N, ev):
    feria(N)
    cam = camara((4, 8, 1), (7.5, 17, 7.2), lente=20)
    pasos = 8
    for i in range(pasos + 1):
        k = i / pasos
        a = R(-130 + 50 * k)
        cam.location = (7.5 + math.cos(a) * 8.5, 17 + math.sin(a) * 8.5, 0.8 + 0.6 * k)
        apuntar(cam, (7.5, 17, 7.2 - 1.2 * k))
        cam.keyframe_insert("location", frame=round(N * k))
        cam.keyframe_insert("rotation_euler", frame=round(N * k))
    cam.data.dof.use_dof = False
    temblor_camara(cam, 0.02)


def plano_entrada(N, ev):
    feria(N)
    F = feriante((0, 0.45, 0), escala=1.1)
    respirar(F, 0, N)
    L = lupita((-0.4, -7, 0), escala=0.85)
    B = beto((0.4, -7.3, 0), escala=0.75)
    llegada = int(N * 0.8)
    for P, x, y0 in ((L, -0.4, -7.0), (B, 0.4, -7.3)):
        P["raiz"].rotation_euler = (0, 0, math.pi)
        caminar(P, 0, llegada, (x, y0, 0), (x, -1.35, 0), paso=9)
    # Beto señala el puesto
    pose(B, llegada + 2, hombro_d=(-120, 0, 10), codo_d=(-10, 0, 0))
    cam = camara((0.6, -10, 1.6), (0, -5, 1.0), lente=30)
    camara_movimiento(cam, 0, N, (1.4, -10.5, 1.9), (1.1, -4.4, 1.45), (0.2, -5, 1.0), (0, 0, 1.4))
    temblor_camara(cam, 0.025)


def plano_feriante(N, ev):
    feria(N, detalle=False)
    F = feriante((0, 0.45, 0), escala=1.1)
    ninos_en_puesto()
    patos_en_movimiento(N)
    respirar(F, 0, N, amp=3)
    f_p = ev.get("premio", int(N * 0.6))
    pose(F, 0, hombro_d=(0, 0, 10), codo_d=(-10, 0, 0))
    pose(F, int(N * 0.35), hombro_d=(-60, 0, 70), codo_d=(-40, 0, 0), cabeza=(0, 0, -8))
    pose(F, f_p, hombro_d=(-50, 0, 75), codo_d=(-30, 0, 0), cabeza=(-8, 0, 6))
    cambiar_cara(F, "feriante", "diabolico", f_p)
    cam = camara((0.1, -1.6, 1.5), (0, 0.45, 1.6), lente=30)
    camara_movimiento(cam, 0, f_p, (0.0, -1.95, 1.45), (0.05, -0.9, 1.6), (0, 0.45, 1.5),
                      (0, 0.45, 1.68))
    camara_movimiento(cam, f_p, N, (0.05, -0.9, 1.6), (0.0, -0.55, 1.66), (0, 0.45, 1.68),
                      (0, 0.45, 1.7), pasos=3)
    temblor_camara(cam, 0.012)


def plano_tiro(N, ev):
    feria(N, detalle=False)
    feriante((1.0, 0.55, 0), escala=1.1)
    L, B = ninos_en_puesto()
    patos = patos_en_movimiento(N, quietos=True)
    pelota_m = mat("pelota", (0.9, 0.9, 0.9), rough=0.4)
    tiros = [ev.get("vez", int(N * 0.15)), ev.get("veces", int(N * 0.45)), ev.get("tumbo", int(N * 0.72))]
    blancos = [1, 2, 3]
    for t, b in zip(tiros, blancos):
        pose(B, max(0, t - 10), hombro_d=(-20, 0, 10), codo_d=(-10, 0, 0))
        pose(B, max(0, t - 4), hombro_d=(-160, 0, 10), codo_d=(-60, 0, 0))
        pose(B, t, hombro_d=(-70, 0, 5), codo_d=(0, 0, 0))
        pose(B, t + 10, hombro_d=(-20, 0, 10), codo_d=(-10, 0, 0))
        bola = esfera("pelota", (0.5, -1.2, 1.1), 0.05, pelota_m, borde=0.004, seg=12)
        clave(bola, 0, scale=(0, 0, 0))
        clave(bola, t, scale=(1, 1, 1), location=(0.5, -1.25, 1.15))
        p = patos[b]
        clave(bola, t + 7, location=(p.location.x, 1.2, 1.18))
        clave(bola, t + 8, scale=(0, 0, 0))
        _lineal(bola)
        clave(p, t + 6, rotation_euler=(0, 0, 0))
        clave(p, t + 10, rotation_euler=(R(-85), 0, 0))
    # Lupita aplaude al final
    pose(L, tiros[-1] + 6, hombro_i=(-60, 0, -30), hombro_d=(-60, 0, 30))
    pose(L, tiros[-1] + 12, hombro_i=(-60, 0, -5), hombro_d=(-60, 0, 5))
    pose(L, tiros[-1] + 18, hombro_i=(-60, 0, -30), hombro_d=(-60, 0, 30))
    cam = camara((1.3, -3.0, 1.5), (0, 1.2, 1.1), lente=32)
    camara_movimiento(cam, 0, N, (1.5, -3.2, 1.55), (1.05, -2.4, 1.45), (0.1, 1.2, 1.1),
                      (0.2, 1.2, 1.1))
    temblor_camara(cam, 0.02)


def muneco(pos, escala=0.3, expresion="normal"):
    M = beto(pos, escala=escala, expresion=expresion, nombre="muneco")
    pose(M, 0, hombro_i=(0, 0, -12), hombro_d=(0, 0, 12))
    return M


def plano_premio(N, ev):
    feria(N, detalle=False)
    F = feriante((0, 0.45, 0), escala=1.1, expresion="diabolico")
    L, B = ninos_en_puesto()
    B["raiz"].rotation_euler = (0, 0, R(118))     # Beto mira hacia la cámara (a la derecha)
    cambiar_cara(B, "beto", "miedo", ev.get("identico", int(N * 0.75)))
    M = muneco((0.1, -0.4, 1.0))
    pose(F, 0, hombro_d=(-70, 0, 15), codo_d=(-40, 0, 0))
    f_r = ev.get("muneco", int(N * 0.5))
    cam = camara((1.7, -0.75, 1.1), (0.4, -1.35, 0.98), lente=38)
    camara_movimiento(cam, 0, f_r, (1.9, -0.7, 1.05), (1.4, -0.9, 1.1), (0.4, -1.35, 0.98),
                      (0.25, -1.0, 1.15))
    camara_movimiento(cam, f_r, N, (1.4, -0.9, 1.1), (0.4, -0.88, 1.52), (0.25, -1.0, 1.15),
                      (0.1, -0.4, 1.4), pasos=4)
    temblor_camara(cam, 0.018)


def plano_apagon(N, ev):
    f_off = ev.get("detuvo", int(N * 0.45))
    feria(N, f_stop=f_off)
    F = feriante((0, 0.45, 0), escala=1.1, expresion="diabolico")
    L, B = ninos_en_puesto()
    M = muneco((0.1, -0.4, 1.0))
    apagon(ev.get("parpadearon", int(N * 0.2)), f_off, f_on=None, rojo=(0.6, -2.4, 1.8))
    desaparecer(B, f_off + 3)
    desaparecer(F, f_off + 3)
    f_v = ev.get("volteo", int(N * 0.7))
    clave(L["raiz"], f_v - 6, rotation_euler=(0, 0, math.pi))
    clave(L["raiz"], f_v + 5, rotation_euler=(0, 0, R(325)))   # se voltea hacia la cámara
    cambiar_cara(L, "lupita", "miedo", f_v)
    pose(L, f_v + 8, hombro_i=(-30, 0, -20), hombro_d=(-30, 0, 20), cabeza=(0, 0, 15))
    cam = camara((-2.6, -4.4, 1.6), (0, -1.3, 1.0), lente=30)
    camara_movimiento(cam, 0, N, (-2.9, -4.8, 1.7), (-1.4, -3.4, 1.25), (0, -1.0, 1.2),
                      (-0.2, -1.3, 1.05))
    temblor_camara(cam, 0.03, escala=14)


def plano_muneco(N, ev):
    feria(N, f_stop=0, detalle=False)
    apagon(0, 1, rojo=(0.5, -4.9, 1.6))
    L = lupita((0, -3.5, 0), escala=0.85, expresion="miedo")
    pose(L, 0, hombro_i=(-70, 0, -10), hombro_d=(-70, 0, 10), codo_i=(-25, 0, 25),
         codo_d=(-25, 0, -25), cabeza=(10, 0, 0))
    M = muneco((0, -3.92, 0.55), escala=0.3, expresion="triste")
    luz("POINT", (0.3, -4.7, 1.0), 12, (0.6, 0.7, 1.0), radio=0.2)
    cam = camara((0, -5.1, 1.0), (0, -3.92, 0.98), lente=40, fstop=1.8)
    camara_movimiento(cam, 0, N, (0.15, -5.1, 0.95), (0.0, -4.5, 1.02), (0, -3.92, 0.97),
                      (0, -3.8, 1.06))
    temblor_camara(cam, 0.012, escala=16)


def plano_final(N, ev):
    feria(N)
    F = feriante((0, 0.45, 0), escala=1.1, expresion="diabolico")
    pose(F, 0, hombro_d=(-150, 0, 20), codo_d=(-10, 0, 0))
    for f in range(0, N, 12):  # saluda (despide)
        pose(F, f, hombro_d=(-150, 0, 20 + (25 if (f // 12) % 2 else -10)))
    M = muneco((0.1, -0.4, 1.0), expresion="triste")
    cam = camara((0, -3, 1.6), (0, 0.4, 1.5), lente=32)
    camara_movimiento(cam, 0, N, (0.2, -3.2, 1.65), (0.6, -14, 4.0), (0, 0.3, 1.6), (0, 3, 2.6))
    temblor_camara(cam, 0.02)


PLANOS = {"llegada": plano_llegada, "rueda": plano_rueda, "entrada": plano_entrada,
          "feriante": plano_feriante, "tiro": plano_tiro, "premio": plano_premio,
          "apagon": plano_apagon, "muneco": plano_muneco, "final": plano_final}

if __name__ == "__main__":
    EL.PLANOS.clear()
    EL.PLANOS.update(PLANOS)
    EL.main()
