# -*- coding: utf-8 -*-
"""
escenas_leyenda.py — escenario 3D "plaza del pueblo de noche" y los planos de
la leyenda "El forastero del baile del sábado".

Se ejecuta dentro de Blender (lo llama generar_leyenda.py):
    blender -b --python escenas_leyenda.py -- plan.json <indice_toma>

plan.json: {"ancho":720,"alto":1280,"fps":30,"muestras":8,"salida":"dir",
            "tomas":[{"plano":"plaza","frames":120,"eventos":{"detuvo":95}}, ...]}
"""
import json
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit3d import (apuntar, caja, camara, camara_movimiento, cilindro, clave, escena_nueva,  # noqa
                   esfera, luz, mat, mat_emision, mat_textura, mundo, niebla, plano, temblor_camara, vacio)
from personajes3d import abuela, aldeano, forastero, lupita  # noqa

R = math.radians


# ---------------------------------------------------------------------------
# ANIMACIONES DE PERSONAJE
# ---------------------------------------------------------------------------
def pose(P, f, **rots):
    """pose(P, frame, hombro_i=(x,y,z), codo_d=(..), ...) en grados"""
    for k, v in rots.items():
        clave(P[k], f, rotation_euler=tuple(R(a) for a in v))


def bailar(P, f0, f1, ritmo=14, fase=0, fuerza=1.0):
    raiz = P["raiz"]
    base = raiz.location.copy()
    f = f0
    i = fase
    while f <= f1 + ritmo:
        s = 1 if i % 2 == 0 else -1
        clave(raiz, f, location=(base.x, base.y, base.z + (0.05 * fuerza if i % 2 else 0)))
        pose(P, f, torso=(0, s * 6 * fuerza, s * 10 * fuerza),
             hombro_i=(-40 * fuerza if s > 0 else 10, 0, -70 * fuerza if s > 0 else -20),
             hombro_d=(10 if s > 0 else -40 * fuerza, 0, 20 if s > 0 else 70 * fuerza),
             codo_i=(-50 * fuerza if s > 0 else -10, 0, 0),
             codo_d=(-10 if s > 0 else -50 * fuerza, 0, 0),
             pierna_i=(25 * fuerza if s > 0 else -5, 0, 0),
             pierna_d=(-5 if s > 0 else 25 * fuerza, 0, 0),
             cabeza=(0, s * 8 * fuerza, 0))
        f += ritmo // 2
        i += 1


def caminar(P, f0, f1, desde, hasta, paso=10):
    raiz = P["raiz"]
    clave(raiz, f0, location=desde)
    clave(raiz, f1, location=hasta)
    for fc in raiz.animation_data.action.fcurves:
        if fc.data_path == "location":
            for k in fc.keyframe_points:
                k.interpolation = "LINEAR"
    f, i = f0, 0
    while f <= f1:
        s = 1 if i % 2 == 0 else -1
        pose(P, f, pierna_i=(s * 28, 0, 0), pierna_d=(-s * 28, 0, 0),
             hombro_i=(-s * 25, 0, -8), hombro_d=(s * 25, 0, 8),
             torso=(0, 0, s * 4))
        f += paso
        i += 1
    pose(P, f1 + 4, pierna_i=(0, 0, 0), pierna_d=(0, 0, 0), hombro_i=(0, 0, -8),
         hombro_d=(0, 0, 8), torso=(0, 0, 0))


def parpadeo(P, frames):
    for f in frames:
        for a, b in ((f - 1, 0), (f, 1), (f + 3, 1), (f + 4, 0)):
            clave(P["cara_c"], a, scale=(b, b, b))
            clave(P["cara"], a, scale=(1 - b, 1 - b, 1 - b) if b else (1, 1, 1))
        for o in (P["cara"], P["cara_c"]):
            for fc in o.animation_data.action.fcurves:
                for k in fc.keyframe_points:
                    k.interpolation = "CONSTANT"


def respirar(P, f0, f1, amp=2.0):
    f, i = f0, 0
    while f <= f1:
        s = 1 if i % 2 == 0 else -1
        pose(P, f, torso=(s * amp * 0.5, 0, 0), cabeza=(-s * amp, 0, s * amp * 0.6))
        f += 24
        i += 1


def brazos_reposo(P, f):
    pose(P, f, hombro_i=(0, 0, -8), hombro_d=(0, 0, 8), codo_i=(-8, 0, 0), codo_d=(-8, 0, 0))


# ---------------------------------------------------------------------------
# ESCENARIO: plaza del pueblo de noche
# ---------------------------------------------------------------------------
LUCES_PLAZA = []


def plaza(detalle=True):
    random.seed(4)
    mundo((0.006, 0.01, 0.035), 1.0, color_alto=(0.03, 0.05, 0.14))
    niebla(0.012, (0.45, 0.55, 0.9))
    # suelo de piedra con charcos de luz
    suelo = mat_textura("tierra", (0.09, 0.065, 0.05), (0.2, 0.15, 0.11), escala=0.6, bump=0.6)
    caja("suelo", (0, 0, -0.05), (70, 70, 0.1), suelo, borde=0, bisel=0)
    cilindro("plaza", (0, 6, 0.01), 6.5, 0.04,
             mat_textura("loseta", (0.16, 0.12, 0.1), (0.3, 0.24, 0.2), escala=2.5, bump=0.4),
             borde=0, seg=48)
    # matas de pasto seco (instancias enlazadas)
    m_pasto = mat("pasto", (0.32, 0.24, 0.1), rough=0.9, coat=0, spec=0.1)
    proto = []
    for j in range(5):
        o = cilindro("hoja", (0, -200, 0), 0.012, 0.35, m_pasto, borde=0, radio2=0.0, seg=4)
        proto.append(o)
    if detalle:
        for i in range(140):
            a = random.uniform(0, 2 * math.pi)
            r = random.uniform(7.0, 16)
            cx, cy = math.cos(a) * r, 6 + math.sin(a) * r
            if cy < -9:
                continue
            for j in range(6):
                o = proto[j % 5].copy()
                bpy.context.collection.objects.link(o)
                h = random.uniform(0.5, 1.3)
                o.location = (cx + random.uniform(-0.1, 0.1), cy + random.uniform(-0.1, 0.1),
                              0.17 * h)
                o.scale = (1, 1, h)
                o.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), 0)
    # luna y cerros
    esfera("luna", (-14, 70, 26), 4.0, mat_emision("luna", (0.85, 0.9, 1.0), 6), borde=0)
    for i in range(7):
        esfera("cerro", (-60 + i * 20, 85, -6), 18 + random.uniform(-4, 6),
               mat("cerro", (0.02, 0.03, 0.08), rough=1), escala=(1.6, 0.6, 0.7), borde=0, seg=24)
    luz("SUN", (0, 0, 10), 1.6, (0.45, 0.55, 1.0), rot=(R(55), 0, R(155)), angulo=0.03)
    # kiosco
    k = (0, 6, 0)
    cilindro("base", (k[0], k[1], 0.25), 2.3, 0.5, mat("cantera", (0.55, 0.45, 0.38), rough=0.7),
             seg=8)
    for i in range(8):
        a = i * math.pi / 4
        cilindro("columna", (k[0] + math.cos(a) * 2.0, k[1] + math.sin(a) * 2.0, 1.55), 0.09, 2.1,
                 mat("verde_kiosco", (0.08, 0.3, 0.18), rough=0.4), seg=12)
    cilindro("techo", (k[0], k[1], 3.15), 2.7, 1.3, mat("teja", (0.45, 0.09, 0.05), rough=0.6),
             seg=8, radio2=0.15)
    esfera("remate", (k[0], k[1], 3.9), 0.18, mat("oro", (0.8, 0.6, 0.15), rough=0.2))
    LUCES_PLAZA.append(luz("POINT", (0, 6, 2.4), 450, (1.0, 0.55, 0.22), radio=0.6))
    # casas de adobe alrededor
    colores = [(0.55, 0.22, 0.13), (0.75, 0.48, 0.2), (0.65, 0.25, 0.32), (0.2, 0.32, 0.55),
               (0.6, 0.55, 0.42), (0.45, 0.2, 0.12)]
    for i, ang in enumerate(range(-150, 151, 30)):
        if -40 < ang < 40:
            continue  # hueco hacia la cámara (lado -Y)
        a = R(ang - 90)
        r = 12
        x, y = math.cos(a) * r, 6 + math.sin(a) * r * -1
        y = 6 - math.sin(a) * r
        rot = (0, 0, a + math.pi / 2)
        h = random.uniform(3.0, 4.2)
        casa = caja("casa", (x, y, h / 2), (4.6, 3.5, h), mat_textura("adobe%d" % i, tuple(c * 0.6 for c in colores[i % 6]),
                                                                          colores[i % 6], escala=4,
                                                                          bump=0.5), rot=rot, bisel=0.08)
        dx, dy = math.cos(a), -math.sin(a)  # hacia el centro
        caja("puerta", (x - dx * 1.76, y - dy * 1.76, 1.05), (1.1, 0.1, 2.1),
             mat("madera", (0.2, 0.1, 0.05), rough=0.6), rot=rot, bisel=0.03)
        for sgn in (-1, 1):
            px, py = -dy * 1.45 * sgn, dx * 1.45 * sgn
            caja("ventana", (x - dx * 1.77 + px, y - dy * 1.77 + py, 1.9), (0.7, 0.08, 0.8),
                 mat_emision("ventana", (1.0, 0.62, 0.25), 4), rot=rot, bisel=0.01)
    # iglesia al fondo
    caja("iglesia", (0, 26, 4), (8, 5, 8), mat("cal", (0.75, 0.7, 0.62), rough=0.9), bisel=0.1)
    caja("torre", (-3, 26, 8), (2.4, 2.4, 16), mat("cal", (0.75, 0.7, 0.62), rough=0.9), bisel=0.1)
    esfera("cupula", (2, 26, 8.5), 2.2, mat("cupula", (0.6, 0.25, 0.12), rough=0.5), escala=(1, 1, 0.9))
    caja("cruz_v", (-3, 26, 17.2), (0.2, 0.2, 1.6), mat("negro", (0.02, 0.02, 0.025)), borde=0)
    caja("cruz_h", (-3, 26, 17.5), (0.9, 0.2, 0.2), mat("negro", (0.02, 0.02, 0.025)), borde=0)
    caja("rosetón", (0, 23.45, 5.5), (1.2, 0.1, 1.2), mat_emision("vitral", (1, 0.5, 0.2), 6), borde=0)
    # árboles secos
    for (x, y) in ((-9, -2), (9.5, 0)):
        cilindro("tronco", (x, y, 2.0), 0.22, 4.0, mat("tronco", (0.1, 0.06, 0.04), rough=0.9), seg=10,
                 radio2=0.12)
        for j in range(5):
            ang = j * 72 + random.uniform(-20, 20)
            cilindro("rama", (x + math.cos(R(ang)) * 0.7, y + math.sin(R(ang)) * 0.7, 3.6 + j * 0.15),
                     0.06, 1.8, mat("tronco", (0.1, 0.06, 0.04), rough=0.9), seg=8, radio2=0.02,
                     rot=(R(55), 0, R(ang + 90)))
    # papel picado y focos
    if detalle:
        colores_pp = [(0.9, 0.1, 0.4), (0.1, 0.6, 0.9), (1.0, 0.75, 0.05), (0.2, 0.75, 0.3),
                      (0.6, 0.2, 0.85), (1.0, 0.4, 0.1)]
        foco = mat_emision("foco", (1.0, 0.7, 0.3), 9)
        for i, ang in enumerate((-150, -110, -70, 70, 110, 150)):
            a = R(ang - 90)
            x1, y1 = math.cos(a) * 10, 6 - math.sin(a) * 10
            x0, y0 = 0, 6
            n = 14
            for j in range(1, n):
                t = j / n
                x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
                z = 3.6 - 1.1 * math.sin(math.pi * t) + 0.6 * t
                rot = (0, 0, math.atan2(y1 - y0, x1 - x0))
                c = colores_pp[(i + j) % len(colores_pp)]
                plano("papel", (x, y, z - 0.2), (0.34, 0.42, 1),
                      mat("pp%d" % ((i + j) % 6), c, rough=0.6, emision=0.6, coat=0),
                      rot=(R(90), 0, rot[2]))
                if j % 2 == 0:
                    esfera("foco", (x, y, z + 0.05), 0.06, foco, borde=0, seg=8)
            LUCES_PLAZA.append(luz("POINT", (x1 * 0.5, y0 + (y1 - y0) * 0.5, 3.0), 160,
                                   (1.0, 0.6, 0.28), radio=0.5))
    return k


def aldeanos_bailando(f0, f1, radio=4.2, centro=(0, 6), n=8, omitir=()):
    gente = []
    for i in range(n):
        if i in omitir:
            continue
        a = i * 2 * math.pi / n + 0.3
        pos = (centro[0] + math.cos(a) * radio, centro[1] + math.sin(a) * radio, 0)
        P = aldeano(pos, escala=1.0, variante=i)
        P["raiz"].rotation_euler = (0, 0, a + math.pi / 2 + random.uniform(-0.4, 0.4))
        bailar(P, f0, f1, ritmo=random.choice((12, 14, 16)), fase=i, fuerza=0.8)
        gente.append(P)
    return gente


# ---------------------------------------------------------------------------
# PLANOS
# ---------------------------------------------------------------------------
def plano_plaza(N, ev):
    plaza()
    aldeanos_bailando(0, N, radio=4.2, n=9)
    aldeanos_bailando(0, N, radio=6.0, n=7)
    cam = camara((0, -12, 6.5), (0, 6, 1.5), lente=28)
    camara_movimiento(cam, 0, N, (2.5, -13, 7.5), (0, -6.5, 3.2), (0, 6, 1.2), (0, 6, 1.8))
    temblor_camara(cam, 0.03)


def plano_forastero(N, ev):
    plaza()
    aldeanos_bailando(0, N, radio=4.2, n=9)
    P = forastero((0, -3.5, 0), escala=1.15)
    fin = int(N * 0.65)
    caminar(P, 0, fin, (0.6, -1.0, 0), (0, -4.6, 0), paso=12)
    brazos_reposo(P, fin + 6)
    pose(P, fin + 10, cabeza=(8, 0, 0))
    parpadeo(P, (int(N * 0.85),))
    luz("POINT", (0, -2.0, 2.2), 260, (1.0, 0.1, 0.05), radio=0.4)       # contraluz roja
    luz("SPOT", (1.5, -8.5, 1.2), 400, (0.6, 0.7, 1.0), radio=0.3,
        rot=(R(85), 0, R(10)))
    cam = camara((0, -8, 0.6), (0, -3, 1.4), lente=32)
    camara_movimiento(cam, 0, N, (0.4, -9.0, 0.45), (0, -6.4, 1.45), (0.3, -2, 1.5), (0, -4.6, 1.6))
    temblor_camara(cam, 0.02)


def plano_baile(N, ev):
    plaza()
    aldeanos_bailando(0, N, radio=5.0, centro=(0, -1.0), n=10)
    eje = vacio("eje_baile", (0, -1.0, 0))
    F = forastero((-0.42, 0, 0), escala=1.1)
    L = lupita((0.42, 0, 0), escala=1.0)
    F["raiz"].parent = eje
    L["raiz"].parent = eje
    F["raiz"].rotation_euler = (0, 0, R(-70))
    L["raiz"].rotation_euler = (0, 0, R(70))
    bailar(F, 0, N, ritmo=12, fase=0, fuerza=1.1)
    bailar(L, 0, N, ritmo=12, fase=1, fuerza=1.0)
    clave(eje, 0, rotation_euler=(0, 0, 0))
    clave(eje, N, rotation_euler=(0, 0, R(220)))
    for fc in eje.animation_data.action.fcurves:
        for k in fc.keyframe_points:
            k.interpolation = "LINEAR"
    luz("POINT", (0, -2.6, 2.6), 300, (1.0, 0.6, 0.3), radio=0.5)
    cam = camara((0, -5, 1.4), (0, -1, 1.1), lente=30)
    pasos = 8
    for i in range(pasos + 1):
        a = R(-120 + 60 * i / pasos)
        cam.location = (math.cos(a) * 3.6, -1.0 + math.sin(a) * 3.6, 1.5 - 0.3 * i / pasos)
        apuntar(cam, (0, -1.0, 1.05))
        cam.keyframe_insert("location", frame=round(N * i / pasos))
        cam.keyframe_insert("rotation_euler", frame=round(N * i / pasos))
    temblor_camara(cam, 0.025)


def plano_abuela(N, ev):
    plaza()
    aldeanos_bailando(0, N, radio=3.5, centro=(0, 1.5), n=6)
    P = abuela((-1.2, -3.0, 0), escala=1.0, expresion="miedo")
    P["raiz"].rotation_euler = (0, 0, R(-15))
    # manos a la boca
    pose(P, 0, hombro_i=(0, 0, -8), hombro_d=(0, 0, 8), codo_i=(-8, 0, 0), codo_d=(-8, 0, 0))
    pose(P, int(N * 0.25), hombro_i=(-95, 0, -25), hombro_d=(-95, 0, 25), codo_i=(-95, 0, 35),
         codo_d=(-95, 0, -35), cabeza=(-12, 0, 0))
    pose(P, N, hombro_i=(-100, 0, -22), hombro_d=(-100, 0, 22), codo_i=(-100, 0, 35),
         codo_d=(-100, 0, -35), cabeza=(-18, 0, 4))
    luz("POINT", (-1.0, -4.3, 0.9), 120, (1.0, 0.5, 0.2), radio=0.2)   # vela
    luz("POINT", (-2.3, -2.0, 2.0), 150, (0.4, 0.5, 1.0), radio=0.4)
    cam = camara((-1.2, -6, 1.3), (-1.2, -3, 1.2), lente=35)
    camara_movimiento(cam, 0, int(N * 0.35), (-0.9, -6.2, 1.5), (-1.05, -4.3, 1.35),
                      (-1.2, -3, 1.2), (-1.2, -3, 1.3))
    camara_movimiento(cam, int(N * 0.35), N, (-1.05, -4.3, 1.35), (-1.1, -4.05, 1.38),
                      (-1.2, -3, 1.3), (-1.2, -3, 1.32), pasos=3)
    temblor_camara(cam, 0.035, escala=12)


def plano_pezunas(N, ev):
    plaza(detalle=False)
    F = forastero((0, 0, 0), escala=1.1, pezunas=True)
    L = lupita((0.55, 0.15, 0), escala=1.0)
    bailar(F, 0, N, ritmo=12, fase=0, fuerza=0.5)
    bailar(L, 0, N, ritmo=12, fase=1, fuerza=0.5)
    # grietas de lava bajo las pezuñas
    m = bpy.data.materials.new("lava")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.feature = "DISTANCE_TO_EDGE"
    vor.inputs["Scale"].default_value = 2.5
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (1, 0.35, 0.03, 1)
    ramp.color_ramp.elements[1].position = 0.025
    ramp.color_ramp.elements[1].color = (0, 0, 0, 1)
    nt.links.new(vor.outputs["Distance"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Emission Color"])
    bsdf.inputs["Base Color"].default_value = (0.05, 0.04, 0.04, 1)
    bsdf.inputs["Roughness"].default_value = 0.9
    s = bsdf.inputs["Emission Strength"]
    s.default_value = 0.0
    s.keyframe_insert("default_value", frame=0)
    s.default_value = 3.0
    s.keyframe_insert("default_value", frame=int(N * 0.6))
    s.default_value = 7.0
    s.keyframe_insert("default_value", frame=N)
    cilindro("grieta", (0, 0, 0.012), 1.6, 0.01, m, borde=0, seg=48)
    lava = luz("POINT", (0, -0.7, 0.06), 0, (1.0, 0.3, 0.05), radio=0.3)
    clave(lava, 0, **{})
    lava.data.energy = 5
    lava.data.keyframe_insert("energy", frame=0)
    lava.data.energy = 35
    lava.data.keyframe_insert("energy", frame=N)
    # brasas que suben
    brasa = mat_emision("brasa", (1.0, 0.45, 0.1), 25)
    random.seed(9)
    for i in range(26):
        x, y = random.uniform(-0.9, 0.9), random.uniform(-0.8, 0.5)
        o = esfera("brasa", (x, y, 0.02), random.uniform(0.008, 0.02), brasa, borde=0, seg=8)
        f0 = random.randint(0, max(1, N - 30))
        clave(o, f0, location=(x, y, 0.0))
        clave(o, min(N, f0 + random.randint(25, 50)),
              location=(x + random.uniform(-0.2, 0.2), y, random.uniform(0.5, 1.3)))
    cam = camara((0.3, -1.6, 0.15), (0, 0, 0.12), lente=35)
    camara_movimiento(cam, 0, N, (0.55, -1.7, 0.1), (0.1, -1.05, 0.16), (0.1, 0, 0.14),
                      (0, 0, 0.1))
    temblor_camara(cam, 0.02, escala=10)


def plano_cara(N, ev):
    plaza(detalle=True)
    P = forastero((0, 0, 0), escala=1.1)
    brazos_reposo(P, 0)
    pose(P, 0, cabeza=(0, 0, 40), torso=(0, 0, 15))
    pose(P, int(N * 0.35), cabeza=(-6, 0, 0), torso=(0, 0, 0))
    pose(P, N, cabeza=(-10, 0, 0), torso=(0, 0, 0))
    roja = luz("POINT", (0.6, -0.6, 1.0), 15, (1.0, 0.05, 0.02), radio=0.2)
    # al final las luces del baile se apagan (la música se detuvo)
    f_apagon = ev.get("detuvo", int(N * 0.7))
    for L in LUCES_PLAZA:
        e = L.data.energy
        L.data.keyframe_insert("energy", frame=max(0, f_apagon - 4))
        L.data.energy = 0
        L.data.keyframe_insert("energy", frame=f_apagon + 2)
        L.data.energy = e
    w = bpy.context.scene.world.node_tree.nodes["Background"].inputs["Strength"]
    w.keyframe_insert("default_value", frame=max(0, f_apagon - 4))
    w.default_value = 0.15
    w.keyframe_insert("default_value", frame=f_apagon + 2)
    roja.data.keyframe_insert("energy", frame=max(0, f_apagon - 4))
    roja.data.energy = 160
    roja.data.keyframe_insert("energy", frame=f_apagon + 2)
    cam = camara((0, -2.2, 1.45), (0, 0, 1.4), lente=40)
    camara_movimiento(cam, 0, N, (0.35, -2.6, 1.35), (0, -1.55, 1.48), (0, 0, 1.35), (0, 0, 1.45))
    temblor_camara(cam, 0.015)


PLANOS = {"plaza": plano_plaza, "forastero": plano_forastero, "baile": plano_baile,
          "abuela": plano_abuela, "pezunas": plano_pezunas, "cara": plano_cara}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    plan = json.load(open(argv[0], encoding="utf-8"))
    idx = int(argv[1])
    toma = plan["tomas"][idx]
    s = escena_nueva(plan["ancho"], plan["alto"], plan.get("fps", 30), plan.get("muestras", 8))
    N = int(toma["frames"])
    PLANOS[toma["plano"]](N, toma.get("eventos", {}))
    s.frame_start, s.frame_end = 0, N - 1
    out = os.path.join(plan["salida"], "toma_%02d" % idx)
    os.makedirs(out, exist_ok=True)
    s.render.filepath = os.path.join(out, "f_")
    s.render.use_overwrite = False      # reanudar tomas a medias
    if plan.get("solo_frame") is not None:
        s.frame_set(int(plan["solo_frame"] * N))
        s.render.filepath = os.path.join(out, "prueba.png")
        bpy.ops.render.render(write_still=True)
        return
    bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
