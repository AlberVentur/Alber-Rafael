# -*- coding: utf-8 -*-
"""
escena50.py — planos nuevos del corto de 50 s (la cruz robada).
Usa el cementerio y la niña de escena_cementerio.py.

    blender -b --python escena50.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
"""
import math
import os
import random
import sys

import bpy
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import escena_cementerio as E  # noqa: E402

K = E.K
MONTICULO = (5.6, 11.4, 0)
OLVIDADA = (-5.6, 26.1)


# ---------------------------------------------------------------------------
# piezas nuevas
# ---------------------------------------------------------------------------
def tumba_olvidada(con_cruz=True, lazo=False):
    """Tumba vieja, ennegrecida y agrietada, cubierta de hierba, con una cruz de hierro grande."""
    x, y = OLVIDADA
    m = K.mat_textura("cal_vieja", (0.16, 0.17, 0.14), (0.42, 0.43, 0.38), escala=1.3, bump=0.8,
                      rough=0.95, detalle=14)
    musgo = K.mat_textura("musgo", (0.06, 0.09, 0.03), (0.14, 0.2, 0.07), escala=4, bump=0.6)
    K.caja("losa", (x, y, 0.22), (1.1, 2.1, 0.44), m, rot=(0.0, 0.03, 0.02), borde=0, bisel=0.04)
    K.caja("losa_rota", (x - 0.2, y - 0.5, 0.5), (0.7, 0.9, 0.1), m, rot=(0.08, -0.12, 0.25), borde=0, bisel=0.02)
    K.caja("musgo", (x + 0.1, y + 0.2, 0.445), (0.9, 1.4, 0.01), musgo, borde=0, bisel=0)
    K.caja("cabecera", (x, y + 0.92, 0.75), (1.0, 0.2, 1.0), m, rot=(0.06, 0, 0.04), borde=0, bisel=0.03)
    cruz = None
    m_h = K.mat_textura("hierro_viejo", (0.05, 0.025, 0.015), (0.2, 0.08, 0.03), escala=25, bump=0.7, rough=0.6)
    if con_cruz:
        cruz = E.cruz_hierro((x + 0.05, y + 0.72, 0.44), 1.25, m_h, rot=0.04)
        if lazo:
            ml = K.mat("lazo", (0.6, 0.06, 0.05), rough=0.5, coat=0.1)
            K.esfera("lazo_rojo", (x + 0.05 + 0.3, y + 0.69, 0.44 + 0.78), 0.035, ml, escala=(1.6, 0.8, 1.0),
                     borde=0.004, seg=14)
            K.cilindro("cinta", (x + 0.05 + 0.3, y + 0.69, 0.44 + 0.68), 0.008, 0.18, ml, borde=0, seg=8)
    return cruz, m_h


def cruz_en_monticulo(m_h=None):
    m_h = m_h or K.mat_textura("hierro_viejo", (0.05, 0.025, 0.015), (0.2, 0.08, 0.03), escala=25, bump=0.7,
                               rough=0.6)
    x, y, z = MONTICULO
    return E.cruz_hierro((x, y + 0.85, 0.05), 1.25, m_h, rot=0.06)


def luz_tarde():
    K.mundo((0.5, 0.45, 0.38), 0.9, color_alto=(0.75, 0.62, 0.48))
    sol = K.luz("SUN", (0, 0, 20), 2.6, (1.0, 0.78, 0.55), rot=(math.radians(68), 0, math.radians(-50)),
                angulo=math.radians(6))
    K.niebla(0.03, (0.75, 0.62, 0.48), fin=70)
    return sol


def alba():
    K.mundo((0.55, 0.42, 0.42), 0.8, color_alto=(0.62, 0.55, 0.7))
    sol = K.luz("SUN", (0, 0, 20), 2.0, (1.0, 0.7, 0.55), rot=(math.radians(80), 0, math.radians(110)),
                angulo=math.radians(8))
    K.niebla(0.04, (0.8, 0.62, 0.6), fin=60)
    return sol


def noche():
    K.mundo((0.02, 0.025, 0.06), 0.8, color_alto=(0.05, 0.06, 0.14))
    luna = K.luz("SUN", (0, 0, 20), 0.35, (0.55, 0.65, 1.0), rot=(math.radians(55), 0, math.radians(30)),
                 angulo=math.radians(3))
    K.niebla(0.02, (0.1, 0.12, 0.25), fin=50)
    return luna


def tablas(nombre, pos, dims, color=(0.32, 0.24, 0.16), rot=(0, 0, 0), vertical=False):
    """Pared de tablas de madera (casita de campo)."""
    m = K.mat_textura("madera_" + nombre, tuple(c * 0.6 for c in color), color, escala=6, bump=0.12, rough=0.85)
    x, y, z = pos
    w, d, h = dims
    p = K.vacio("pared_" + nombre, pos)
    p.rotation_euler = rot
    n = max(1, int((h if not vertical else w) / 0.22))
    for i in range(n):
        if vertical:
            K.caja("tabla", (-w / 2 + (i + 0.5) * w / n, 0, 0), (w / n * 0.96, d, h), m, padre=p, borde=0,
                   bisel=0.008)
        else:
            K.caja("tabla", (0, 0, -h / 2 + (i + 0.5) * h / n), (w, d * (1 + 0.15 * (i % 2)), h / n * 0.97), m,
                   padre=p, borde=0, bisel=0.008)
    return p


def casa(ox=0.0, oy=60.0):
    """Casita de tablas con techo de zinc oxidado, ventana encendida y puerta."""
    E.suelo()
    tablas("frente", (ox, oy - 2, 1.3), (5.0, 0.08, 2.6), (0.36, 0.27, 0.18))
    tablas("fondo", (ox, oy + 2, 1.3), (5.0, 0.08, 2.6))
    for sx in (-1, 1):
        tablas("lado%d" % sx, (ox + sx * 2.5, oy, 1.3), (4.0, 0.08, 2.6), rot=(0, 0, math.pi / 2))
    zinc = K.mat_textura("zinc", (0.22, 0.08, 0.05), (0.45, 0.2, 0.1), escala=3, bump=0.5, rough=0.5)
    for sy, ang in ((-1, 0.32), (1, -0.32)):
        K.caja("techo", (ox, oy + sy * 1.15, 2.95), (5.6, 2.6, 0.04), zinc, rot=(ang * -1 if sy < 0 else -ang, 0, 0),
               borde=0, bisel=0)
    # ventana con luz cálida y barrotes
    K.caja("vidrio", (ox + 1.25, oy - 2.05, 1.45), (0.8, 0.02, 0.75), K.mat_emision("ventana", (1.0, 0.7, 0.35), 3.5),
           borde=0, bisel=0)
    mm = K.mat("marco", (0.12, 0.08, 0.05), rough=0.8, coat=0)
    for k in range(5):
        K.caja("barrote", (ox + 0.9 + k * 0.175, oy - 2.08, 1.45), (0.035, 0.03, 0.78), mm, borde=0, bisel=0)
    K.luz("POINT", (ox + 1.25, oy - 2.6, 1.45), 30, (1.0, 0.68, 0.35), radio=0.4)
    # puerta
    K.caja("puerta", (ox - 0.9, oy - 2.06, 1.0), (0.95, 0.05, 2.0), K.mat("puerta", (0.2, 0.14, 0.09), rough=0.8,
                                                                         coat=0), borde=0, bisel=0.01)
    K.caja("escalon", (ox - 0.9, oy - 2.4, 0.08), (1.4, 0.6, 0.16), E.mat_cal("cal_esc", (0.6, 0.6, 0.6)), borde=0,
           bisel=0.02)
    E.palma((ox - 4.2, oy + 1.0, 0), 6.5, semilla=3, inclina=(0.8, 0))
    E.palma((ox + 4.0, oy + 2.5, 0), 7.0, semilla=5, inclina=(-0.9, 0.3))
    E.hierba([(ox - 9, oy - 9, ox + 9, oy - 2.2, 1.0)], 30000)
    E.tarjetas_fondo()
    # todo el fondo de tarjetas está en y~48-58: lo corremos detrás de la casa
    for o in bpy.data.objects:
        if o.name.startswith(("fondo1", "fondo2")):
            o.location.y += oy - 10


def cuarto(ox=0.0, oy=80.0):
    """Interior: cuarto de tablas con la puerta al fondo y luz por debajo de la puerta."""
    for nombre, pos, dims, rot in (("pf", (ox, oy + 1.5, 1.3), (4.0, 0.08, 2.6), (0, 0, 0)),
                                    ("pi", (ox - 2.0, oy, 1.3), (3.0, 0.08, 2.6), (0, 0, math.pi / 2)),
                                    ("pd", (ox + 2.0, oy, 1.3), (3.0, 0.08, 2.6), (0, 0, math.pi / 2)),
                                    ("pa", (ox, oy - 1.6, 1.3), (4.0, 0.08, 2.6), (0, 0, 0))):
        tablas(nombre, pos, dims, (0.3, 0.22, 0.15), rot=rot)
    K.caja("piso", (ox, oy, 0.0), (4.0, 3.2, 0.04), K.mat_textura("piso", (0.12, 0.08, 0.05), (0.25, 0.17, 0.1),
                                                                    escala=5, bump=0.4), borde=0, bisel=0)
    K.caja("cielo", (ox, oy, 2.6), (4.0, 3.2, 0.04), K.mat("cielo_raso", (0.1, 0.07, 0.05), rough=0.9, coat=0),
           borde=0, bisel=0)
    puerta = K.caja("puerta", (ox + 0.5, oy + 1.43, 1.02), (0.95, 0.06, 2.0),
                    K.mat("puerta_in", (0.22, 0.15, 0.1), rough=0.8, coat=0), borde=0, bisel=0.01)
    # rendija de luz bajo la puerta (afuera hay luz de luna azul fría)
    rend = K.caja("rendija", (ox + 0.5, oy + 1.5, 0.012), (0.95, 0.03, 0.02), K.mat_emision("rendija", (0.6, 0.7, 1.0), 6),
                  borde=0, bisel=0)
    afuera = K.luz("SPOT", (ox + 0.5, oy + 2.5, 0.25), 60, (0.6, 0.7, 1.0), radio=0.1,
                   rot=(math.radians(100), 0, math.radians(180)))
    # cama con sábana blanca y vela
    K.caja("cama", (ox - 1.3, oy + 0.4, 0.3), (1.0, 1.9, 0.5), K.mat("sabana", (0.75, 0.72, 0.66), rough=0.9, coat=0),
           borde=0, bisel=0.06)
    K.caja("mesita", (ox - 1.6, oy - 0.9, 0.3), (0.45, 0.45, 0.6), K.mat("mesita", (0.2, 0.13, 0.08), rough=0.8,
                                                                         coat=0), borde=0, bisel=0.01)
    vela = E.vela((ox - 1.6, oy - 0.9, 0.6), alto=0.14)
    vela.data.energy = 30
    K.luz("POINT", (ox - 1.0, oy - 0.6, 2.0), 45, (1.0, 0.6, 0.32), radio=0.4)
    K.luz("POINT", (ox + 1.2, oy - 1.0, 1.8), 12, (0.5, 0.55, 0.9), radio=0.5)
    K.mundo((0.03, 0.03, 0.05), 0.5)
    return puerta, rend, afuera, vela


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def plano_madre(N):
    """Día nublado: la tumba de tierra sin cruz y la niña triste a su lado."""
    E.ciudad_muertos(hierba_n=90000)
    E.tierra_roja(MONTICULO, velas=False)
    E.nublado(0.95)
    P = E.nina((6.55, 12.3, 0), rot_z=math.radians(-25), cara="triste")
    E.respirar(P, 0, N)
    E.parpadeos(P, "triste", [40, 120], N)
    K.clave(P["cabeza"], 0, rotation_euler=(math.radians(14), 0, math.radians(18)))
    cam = K.camara((4.3, 7.0, 1.6), (5.8, 11.8, 0.5), lente=32, fstop=4)
    E.empuje(cam, 0, N - 1, (4.3, 7.0, 1.6), (4.9, 8.8, 1.35), (5.8, 11.6, 0.45), (6.1, 12.0, 0.65))


def plano_olvidada(N):
    """Tarde dorada: la cruz de hierro de la tumba olvidada en primer plano; la niña se acerca."""
    E.ciudad_muertos(hierba_n=90000)
    tumba_olvidada()
    E.luz_tarde = None
    luz_tarde()
    P = E.nina((-4.55, 30.5, 0), rot_z=0.0, cara="seria")
    E.caminar(P, 0, N - 1, (-4.55, 30.5, 0), (-4.55, 28.2, 0))
    E.parpadeos(P, "seria", [50], N)
    cam = K.camara((-4.2, 24.4, 0.8), (-5.2, 27.0, 1.1), lente=28, fstop=3.2)
    E.empuje(cam, 0, N - 1, (-4.2, 24.4, 0.8), (-4.35, 25.0, 0.9), (-5.0, 27.5, 1.1), (-4.8, 28.5, 0.9))
    bpy.data.objects[cam["foco"]].location = (-5.5, 26.8, 1.2)


def plano_arranca(N):
    """La niña mira a todos lados, arranca la cruz y se la lleva."""
    E.ciudad_muertos(hierba_n=90000)
    cruz, _ = tumba_olvidada()
    luz_tarde()
    pos = (-4.6, 26.75, 0)
    P = E.nina(pos, rot_z=math.radians(-70), cara="seria")
    cab = P["cabeza"]
    # mira a todos lados
    K.clave(cab, 0, rotation_euler=(0, 0, 0))
    K.clave(cab, 12, rotation_euler=(0, 0, math.radians(55)))
    K.clave(cab, 26, rotation_euler=(0, 0, math.radians(55)))
    K.clave(cab, 38, rotation_euler=(0, 0, math.radians(-50)))
    K.clave(cab, 50, rotation_euler=(0, 0, math.radians(-50)))
    K.clave(cab, 58, rotation_euler=(0, 0, 0))
    K.suavizar(cab)
    E.poner_cara(P, "seria", 0)
    E.poner_cara(P, "susurro", 62)
    # brazos hacia la cruz y tirón
    for lado in ("brazo_i", "brazo_d"):
        K.clave(P[lado], 0, rotation_euler=(0, 0.15 if lado == "brazo_d" else -0.15, 0))
        K.clave(P[lado], 58, rotation_euler=(math.radians(-80), 0, 0))
    raiz = P["raiz"]
    K.clave(raiz, 0, location=pos)
    K.clave(raiz, 58, location=pos)
    # la cruz sale de la tierra (tirón con sacudida) y luego se va con ella
    c0 = Vector(cruz.location)
    K.clave(cruz, 0, location=c0, rotation_euler=cruz.rotation_euler)
    K.clave(cruz, 62, location=c0)
    K.clave(cruz, 66, location=c0 + Vector((0.05, 0, 0.05)), rotation_euler=(0.1, 0, 0.04))
    K.clave(cruz, 70, location=c0 + Vector((-0.03, 0, 0.03)), rotation_euler=(-0.05, 0, 0.04))
    K.clave(cruz, 76, location=c0 + Vector((0.2, -0.1, 0.35)), rotation_euler=(0.15, 0, 0.3))
    K.clave(raiz, 76, location=pos, rotation_euler=(0, 0, math.radians(-70)))
    K.clave(raiz, 84, location=pos, rotation_euler=(0, 0, math.radians(180)))
    fin = (-4.55, 24.6, 0)
    E.caminar(P, 84, N - 1, pos, fin)
    for f in range(84, N, 6):
        k = (f - 84) / max(1, N - 1 - 84)
        p = Vector(pos).lerp(Vector(fin), k)
        K.clave(cruz, f, location=p + Vector((0.12, 0.05, 0.55)), rotation_euler=(0.3, 0, 1.4))
    cam = K.camara((-3.3, 24.2, 1.3), (-4.9, 27.0, 0.95), lente=34, fstop=3.5)
    E.empuje(cam, 0, N - 1, (-3.3, 24.2, 1.3), (-3.6, 24.9, 1.25), (-4.9, 27.0, 0.95), (-4.7, 26.2, 0.95))


def plano_regalo(N):
    """Anochecer: la cruz clavada en la tierra de su mamá; la niña al lado."""
    E.ciudad_muertos(hierba_n=90000)
    E.tierra_roja(MONTICULO)
    cruz_en_monticulo()
    E.atardecer_morado(0.6)
    P = E.nina((6.6, 12.1, 0), rot_z=math.radians(-30), cara="normal")
    E.respirar(P, 0, N)
    E.parpadeos(P, "normal", [35, 100], N)
    cam = K.camara((4.0, 7.6, 1.1), (5.7, 12.0, 0.9), lente=32, fstop=3.5)
    E.empuje(cam, 0, N - 1, (4.0, 7.6, 1.1), (4.7, 9.0, 1.05), (5.7, 12.0, 0.95), (5.9, 12.2, 0.95))
    K.luz("POINT", (5.0, 10.3, 1.3), 15, (1.0, 0.62, 0.35), radio=0.2)


def plano_casa(N):
    """Noche: la casita de la niña con la ventana encendida."""
    casa()
    noche()
    cam = K.camara((1.2, 47.0, 1.5), (0.0, 58.0, 1.7), lente=30, fstop=6)
    E.empuje(cam, 0, N - 1, (1.2, 47.0, 1.5), (0.8, 50.0, 1.45), (0.0, 58.0, 1.7), (-0.3, 58.0, 1.5))


def plano_puerta(N):
    """Adentro: tres golpes en la puerta; la niña se despierta asustada; «Devuélveme mi cruz»."""
    ox, oy = 0.0, 80.0
    puerta, rend, afuera, vela = cuarto(ox, oy)
    P = E.nina((ox - 0.15, oy + 0.1, 0), rot_z=math.radians(15), cara="miedo")
    E.respirar(P, 0, N)
    # golpes: la línea pone los golpes a 0.1, 0.45, 0.8 s del inicio del plano (+ fundido)
    g0 = 8 + 3
    golpes = [g0, g0 + 10, g0 + 21]
    p0 = Vector(puerta.location)
    K.clave(puerta, 0, location=p0)
    for g in golpes:
        K.clave(puerta, g - 1, location=p0)
        K.clave(puerta, g, location=p0 + Vector((0, -0.025, 0)))
        K.clave(puerta, g + 3, location=p0)
    # la luz de abajo de la puerta parpadea (alguien está parado afuera)
    d = afuera.data
    K.clave(d, 0, energy=60)
    for f in range(50, N, 7):
        K.clave(d, f, energy=random.Random(f).uniform(8, 60))
    E.poner_cara(P, "miedo", 0)
    cab = P["cabeza"]
    K.clave(cab, 0, rotation_euler=(0, 0, 0))
    K.clave(cab, golpes[0] + 4, rotation_euler=(0.05, 0, math.radians(30)))
    K.suavizar(cab)
    cam = K.camara((ox + 0.35, oy - 1.45, 1.15), (ox + 0.1, oy + 1.0, 0.9), lente=26, fstop=3)
    E.empuje(cam, 0, N - 1, (ox + 0.35, oy - 1.45, 1.15), (ox + 0.5, oy - 0.7, 0.95), (ox + 0.1, oy + 1.0, 0.9),
             (ox + 0.5, oy + 1.45, 0.55))
    K.temblor_camara(cam, fuerza=0.008, escala=25)
    bpy.data.objects[cam["foco"]].location = (ox + 0.5, oy + 1.4, 0.8)


def plano_amanecer(N):
    """Alba: la tumba de tierra otra vez sin cruz; el lazo rojo de la niña tirado en la tierra."""
    E.ciudad_muertos(hierba_n=90000)
    E.tierra_roja(MONTICULO, velas=False)
    alba()
    x, y, z = MONTICULO
    ml = K.mat("lazo", (0.6, 0.06, 0.05), rough=0.5, coat=0.1)
    K.esfera("lazo_rojo", (x + 0.15, y - 0.35, 0.27), 0.045, ml, escala=(1.6, 1.0, 0.6), borde=0.004, seg=16)
    K.cilindro("cinta", (x + 0.25, y - 0.42, 0.26), 0.01, 0.2, ml, rot=(0, 1.4, 0.6), borde=0, seg=8)
    cam = K.camara((4.2, 7.8, 1.8), (5.6, 11.4, 0.2), lente=30, fstop=4)
    E.empuje(cam, 0, N - 1, (4.2, 7.8, 1.8), (5.35, 10.1, 0.85), (5.6, 11.4, 0.2), (5.75, 11.05, 0.25))


def plano_regla(N):
    """'De una tumba no se saca nada': grúa lenta sobre las filas de tumbas."""
    E.ciudad_muertos(hierba_n=70000)
    E.nublado(0.9)
    cam = K.camara((0.0, -1.0, 1.6), (0.0, 20.0, 1.0), lente=24, fstop=8)
    E.empuje(cam, 0, N - 1, (0.0, -1.0, 1.6), (0.2, 1.5, 3.6), (0.0, 20.0, 1.0), (0.0, 20.0, 0.4))


def plano_final(N):
    """La cruz volvió a la tumba olvidada... con el lazo rojo de la niña amarrado."""
    E.ciudad_muertos(hierba_n=90000)
    tumba_olvidada(con_cruz=True, lazo=True)
    E.atardecer_morado(0.5)
    P = E.nina((-4.55, 31.5, 0), rot_z=0.0, cara="seria")
    for o in bpy.data.objects:   # la niña apenas se ve, como un fantasma entre la niebla
        if o.parent is not None and o.type == "MESH" and o.name.startswith(("vestido", "craneo", "hombros", "ruedo")):
            pass
    cam = K.camara((-4.3, 24.6, 1.1), (-5.5, 26.8, 1.15), lente=34, fstop=2.8)
    E.empuje(cam, 0, N - 1, (-4.3, 24.6, 1.1), (-4.9, 25.7, 1.15), (-5.5, 26.8, 1.15), (-5.3, 26.8, 1.18),
             lente0=34, lente1=42)
    K.luz("POINT", (-4.6, 25.6, 1.6), 8, (0.8, 0.75, 1.0), radio=0.3)


PLANOS = {"madre": plano_madre, "olvidada": plano_olvidada, "arranca": plano_arranca, "regalo": plano_regalo,
          "casa": plano_casa, "puerta": plano_puerta, "amanecer": plano_amanecer, "regla": plano_regla,
          "final": plano_final}


def main():
    E.PLANOS.update(PLANOS)
    E.main()


if __name__ == "__main__":
    main()
