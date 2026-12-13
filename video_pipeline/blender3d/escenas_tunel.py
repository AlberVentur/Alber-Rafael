# -*- coding: utf-8 -*-
"""
escenas_tunel.py — «El túnel de la feria» (parte 1): feria con el juego del
túnel, interior del túnel, monte con sombras y la casa sola.

    blender -b --python escenas_tunel.py -- plan.json <indice_toma>

Cada toma del plan puede traer "bocas": {"beto": [fotogramas con boca abierta], ...}
para mover la boca de quien habla (voces de ElevenLabs).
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
from personajes3d import DIR_CARAS, beto, lupita, paco, sombra, viejo  # noqa
import escenas_feria as EF  # noqa
import escenas_leyenda as EL  # noqa
from escenas_leyenda import brazos_reposo, caminar, pose, respirar  # noqa

R = math.radians
TOMA = {}          # datos de la toma actual (bocas, eventos)


# ---------------------------------------------------------------------------
# utilidades de personaje
# ---------------------------------------------------------------------------
def _plano_cara(P, cara, expresion):
    vieja = P["cara"]
    nueva = vieja.copy()
    nueva.data = vieja.data.copy()
    nueva.data.materials.clear()
    nueva.data.materials.append(mat_imagen("%s/%s_%s.png" % (DIR_CARAS, cara, expresion)))
    bpy.context.collection.objects.link(nueva)
    return nueva


def hablar(P, quien, cara, base, abierta="habla", cerrada=None):
    """Alterna la cara entre boca abierta/cerrada en los fotogramas que da el plan."""
    abiertos = set(TOMA.get("bocas", {}).get(quien, []))
    if not abiertos:
        return
    o_base = P["cara"]
    o_ab = _plano_cara(P, cara, abierta)
    o_ab.location.y -= 0.001
    o_ce = None
    if cerrada:
        o_ce = _plano_cara(P, cara, cerrada)
        o_ce.location.y -= 0.0005
    fin = max(abiertos) + 2
    ini = min(abiertos)
    estado = None
    for f in range(max(0, ini - 1), fin + 1):
        ab = f in abiertos
        habla = ini <= f <= fin
        if (ab, habla) == estado:
            continue
        estado = (ab, habla)
        s_ab = 1 if ab else 0
        s_ce = 1 if (not ab and habla and o_ce) else 0
        s_b = 1 if (not ab and not s_ce) else 0
        for o, v in ((o_ab, s_ab), (o_base, s_b)) + (((o_ce, s_ce),) if o_ce else ()):
            o.scale = (v, v, v)
            o.keyframe_insert("scale", frame=f)
    if o_ce:   # tras hablar se queda con la boca cerrada de la expresión
        for o, v in ((o_ce, 0), (o_base, 1)):
            o.scale = (v, v, v)
            o.keyframe_insert("scale", frame=fin + 1)
    for o in (o_ab, o_base) + ((o_ce,) if o_ce else ()):
        EF._constante(o)


def sentado(P, f=0):
    pose(P, f, pierna_i=(-88, 0, 0), pierna_d=(-88, 0, 0), hombro_i=(-35, 0, -10),
         hombro_d=(-35, 0, 10), codo_i=(-40, 0, 0), codo_d=(-40, 0, 0))


# ---------------------------------------------------------------------------
# ESCENARIO 1: la feria con el juego del túnel (fachada en el origen, abre hacia -Y)
# ---------------------------------------------------------------------------
LAMPARAS_TUNEL = []
FOCOS_TUNEL = []


def tunel_juego(encendido=True):
    pared = mat_textura("pared_t", (0.05, 0.02, 0.06), (0.14, 0.06, 0.13), escala=2.5, bump=0.5)
    madera = mat_textura("madera_t", (0.12, 0.05, 0.03), (0.25, 0.12, 0.06), escala=3, bump=0.3)
    # fachada con hueco de puerta (la "boca")
    caja("fach_i", (-2.15, 0, 2.25), (2.7, 0.3, 4.5), pared, bisel=0.03)
    caja("fach_d", (2.15, 0, 2.25), (2.7, 0.3, 4.5), pared, bisel=0.03)
    caja("dintel", (0, 0, 3.4), (1.6, 0.3, 2.2), pared, bisel=0.03)
    for sx in (-1, 1):
        caja("lado", (sx * 3.5, 4.0, 2.25), (0.2, 8.0, 4.5), pared, borde=0, bisel=0.01)
        caja("muro_int", (sx * 1.15, 4.2, 1.25), (0.12, 7.6, 2.5), pared, borde=0, bisel=0.01)
    caja("techo_t", (0, 4.0, 4.55), (7.2, 8.2, 0.2), pared, borde=0, bisel=0.01)
    caja("techo_int", (0, 4.2, 2.5), (2.4, 7.6, 0.1), mat("negro_t", (0.01, 0.008, 0.012)),
         borde=0, bisel=0)
    caja("fondo_t", (0, 8.0, 2.25), (7.0, 0.2, 4.5), pared, borde=0, bisel=0.01)
    caja("piso_t", (0, 4.0, 0.01), (2.3, 8.0, 0.02), mat("piso_t", (0.03, 0.025, 0.03), rough=0.6),
         borde=0, bisel=0)
    # cara gigante sobre la entrada (la boca es la puerta)
    cilindro("disco_t", (0, -0.12, 3.55), 1.05, 0.12, mat("blanco_t", (0.8, 0.75, 0.7), rough=0.5),
             rot=(R(90), 0, 0), seg=48)
    plano("cara_t", (0, -0.19, 3.55), (2.1, 2.1, 1), mat_imagen(DIR_CARAS + "/feriante_diabolico.png"),
          rot=(R(90), 0, 0))
    # letrero de neón que parpadea
    t = EF.letrero("EL TÚNEL", (0, -0.25, 5.1), 0.75, (1.0, 0.08, 0.1), 9)
    FOCOS_TUNEL.append(EF.FOCOS[-1])
    nodo = [n for n in EF.FOCOS[-1][0].node_tree.nodes if n.type == "EMISSION"][0].inputs["Strength"]
    random.seed(5)
    for f in range(0, 400, 3):
        nodo.default_value = 9 if random.random() > 0.15 else 0.5
        nodo.keyframe_insert("default_value", frame=f)
    # focos alrededor de la puerta (algunos fundidos)
    foco = mat_emision("foco_t", (1.0, 0.25, 0.15), 10)
    FOCOS_TUNEL.append((foco, 10))
    apagado = mat("foco_fundido", (0.15, 0.12, 0.1))
    for i in range(14):
        a = math.pi * i / 13
        x, z = math.cos(a) * 1.05, 2.3 + math.sin(a) * 0.5
        esfera("foco", (x, -0.2, z if i not in (0, 13) else 2.2), 0.05,
               apagado if i in (3, 8) else foco, borde=0, seg=8)
    for sx in (-1, 1):
        for j in range(5):
            esfera("foco", (sx * 0.95, -0.2, 0.3 + j * 0.42), 0.05, foco, borde=0, seg=8)
    LAMPARAS_TUNEL.append(luz("POINT", (0, -1.2, 2.8), 70, (1.0, 0.2, 0.15), radio=0.4))
    # rieles
    riel = mat("riel_t", (0.25, 0.25, 0.28), rough=0.3, coat=0.3, spec=0.8)
    for sx in (-1, 1):
        caja("riel", (sx * 0.38, 1.5, 0.05), (0.06, 13.0, 0.06), riel, borde=0, bisel=0.005)
    for j in range(30):
        caja("durmiente", (0, -5 + j * 0.45, 0.02), (1.0, 0.12, 0.04), madera, borde=0, bisel=0.005)
    # lámparas del interior
    colores = [(1.0, 0.1, 0.1), (0.2, 1.0, 0.3), (0.6, 0.2, 1.0)]
    for j in range(5):
        y = 1.2 + j * 1.5
        c = colores[j % 3]
        sx = -1 if j % 2 else 1
        esfera("lampara", (sx * 1.07, y, 1.9), 0.06, mat_emision("lamp%d" % j, c, 14), borde=0, seg=8)
        LAMPARAS_TUNEL.append(luz("POINT", (sx * 0.9, y, 1.9), 18, c, radio=0.1))
    # telarañas / huesos decorativos dentro
    hueso = mat("hueso", (0.75, 0.72, 0.62), rough=0.6)
    for j in range(4):
        y = 2.0 + j * 1.6
        sx = 1 if j % 2 else -1
        esfera("craneo", (sx * 0.95, y, 1.3), 0.11, hueso, borde=0.005, seg=12)
    if not encendido:
        for L in LAMPARAS_TUNEL:
            L.data.energy = 0
        for m, _ in FOCOS_TUNEL:
            for n in m.node_tree.nodes:
                if n.type == "EMISSION":
                    n.inputs["Strength"].default_value = 0.0
                    if m.node_tree.animation_data:
                        m.node_tree.animation_data_clear()


def feria_tunel(N, encendido=True, pasto=True):
    EF.suelo_y_cielo(pasto=pasto)
    EF.rueda_fortuna(centro=(9.5, 14, 7.2), N=N)
    EF.carrusel(centro=(-8, 8, 0), N=N)
    EF.carpas()
    tunel_juego(encendido)


def carrito(pos=(0, -3, 0)):
    c = vacio("carrito", pos)
    rojo = mat("carrito", (0.55, 0.03, 0.05), rough=0.35, coat=0.4)
    caja("caja_c", (0, 0, 0.42), (1.0, 2.7, 0.55), rojo, padre=c, bisel=0.06)
    caja("asiento", (0, 0, 0.48), (0.86, 2.55, 0.5), mat("asiento", (0.05, 0.03, 0.03), rough=0.8),
         padre=c, borde=0, bisel=0.03)
    caja("nariz", (0, 1.45, 0.45), (0.9, 0.3, 0.45), rojo, padre=c, bisel=0.1)
    plano("ojos_c", (0, 1.61, 0.5), (0.6, 0.6, 1), mat_imagen(DIR_CARAS + "/feriante_diabolico.png"),
          rot=(R(90), 0, R(180)), padre=c)
    for sx in (-1, 1):
        for sy in (-0.9, 0.9):
            cilindro("rueda_c", (sx * 0.5, sy, 0.15), 0.13, 0.08, mat("negro", (0.01, 0.01, 0.01)),
                     rot=(0, R(90), 0), padre=c, borde=0.004, seg=12)
    return c


def ninos_en_carrito(c, quitar=()):
    """Beto adelante, Paco en medio, Lupita atrás (miran hacia +Y)."""
    ninos = {}
    for quien, fn, dy, esc in (("beto", beto, 0.75, 0.72), ("paco", paco, -0.05, 0.74),
                               ("lupita", lupita, -0.85, 0.8)):
        if quien in quitar:
            continue
        P = fn((0, dy, 0.5 - 0.6 * esc + 0.05), escala=esc)
        P["raiz"].parent = c
        P["raiz"].rotation_euler = (0, 0, math.pi)
        sentado(P)
        ninos[quien] = P
    return ninos


# ---------------------------------------------------------------------------
# ESCENARIO 2: el monte con la casa sola (casa en (0, 30), puerta mirando a -Y)
# ---------------------------------------------------------------------------
CASA = {}


def arbol_seco(x, y, h, m):
    cilindro("tronco", (x, y, h / 2), 0.16 * h / 4, h, m, seg=8, radio2=0.05, borde=0.006)
    for j in range(random.randint(3, 6)):
        ang = random.uniform(0, 360)
        z = h * random.uniform(0.45, 0.9)
        largo = h * random.uniform(0.25, 0.45)
        inc = random.uniform(35, 70)
        dx = math.cos(R(ang)) * math.sin(R(inc)) * largo / 2
        dy = math.sin(R(ang)) * math.sin(R(inc)) * largo / 2
        cilindro("rama", (x + dx, y + dy, z + math.cos(R(inc)) * largo / 2), 0.04, largo, m,
                 rot=(R(inc), 0, R(ang + 90)), seg=6, radio2=0.01, borde=0.004)


def bosque(N, casa=True, pasto=True):
    random.seed(21)
    mundo((0.002, 0.004, 0.014), 1.0, color_alto=(0.015, 0.025, 0.07))
    niebla(0.04, (0.45, 0.55, 0.85), fin=45)
    caja("suelo", (0, 15, -0.05), (80, 80, 0.1),
         mat_textura("tierra_m", (0.04, 0.035, 0.03), (0.12, 0.1, 0.08), escala=0.5, bump=0.7),
         borde=0, bisel=0)
    caja("vereda", (0, 12, 0.003), (1.4, 40, 0.01),
         mat_textura("vereda", (0.12, 0.1, 0.08), (0.22, 0.18, 0.13), escala=1.5, bump=0.4),
         borde=0, bisel=0)
    esfera("luna", (-20, 90, 35), 5, mat_emision("luna", (0.85, 0.9, 1.0), 6), borde=0)
    luz("SUN", (0, 0, 10), 0.9, (0.45, 0.55, 1.0), rot=(R(60), 0, R(200)), angulo=0.03)
    m = mat("tronco_m", (0.05, 0.035, 0.03), rough=0.95, coat=0, spec=0.1)
    for i in range(70):
        lado = random.choice((-1, 1))
        x = lado * random.uniform(2.0, 13)
        y = random.uniform(-6, 40)
        if casa and abs(x) < 6 and 25 < y < 35:
            continue
        arbol_seco(x, y, random.uniform(3.5, 7.5), m)
    if pasto:
        m_pasto = mat("pasto_m", (0.22, 0.18, 0.08), rough=0.9, coat=0, spec=0.1)
        proto = [cilindro("hoja", (0, -300, 0), 0.012, 0.4, m_pasto, borde=0, radio2=0.0, seg=4)
                 for _ in range(3)]
        for i in range(150):
            cx, cy = random.uniform(-10, 10), random.uniform(-6, 36)
            if abs(cx) < 0.9:
                continue
            for j in range(5):
                o = proto[j % 3].copy()
                bpy.context.collection.objects.link(o)
                h = random.uniform(0.5, 1.4)
                o.location = (cx + random.uniform(-0.1, 0.1), cy + random.uniform(-0.1, 0.1), 0.2 * h)
                o.scale = (1, 1, h)
                o.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), 0)
    if casa:
        casa_sola()


def casa_sola():
    madera = mat_textura("madera_casa", (0.07, 0.045, 0.03), (0.18, 0.12, 0.07), escala=2.5, bump=0.6)
    cx, cy = 0, 30
    fy = cy - 2.0          # frente
    caja("frente_i", (-1.35, fy, 1.4), (1.7, 0.15, 2.8), madera, bisel=0.02)
    caja("frente_d", (1.35, fy, 1.4), (1.7, 0.15, 2.8), madera, bisel=0.02)
    caja("dintel_c", (0, fy, 2.45), (1.0, 0.15, 0.7), madera, bisel=0.02)
    for sx in (-1, 1):
        caja("pared_c", (sx * 2.1, cy, 1.4), (0.15, 4.0, 2.8), madera, bisel=0.02)
    caja("fondo_c", (0, cy + 2.0, 1.4), (4.3, 0.15, 2.8), madera, bisel=0.02)
    caja("techo_int_c", (0, cy, 2.85), (4.3, 4.2, 0.1), madera, borde=0, bisel=0)
    teja = mat_textura("teja_c", (0.08, 0.03, 0.02), (0.18, 0.07, 0.04), escala=3, bump=0.4)
    for sx in (-1, 1):
        caja("techo_c", (sx * 1.15, cy, 3.45), (2.6, 4.8, 0.12), teja, rot=(0, sx * R(-32), 0),
             bisel=0.02)
    caja("escalon", (0, fy - 0.4, 0.1), (1.6, 0.7, 0.2), madera, bisel=0.02)
    # ventana encendida que titila
    vent = mat_emision("ventana_c", (1.0, 0.55, 0.2), 5)
    caja("ventana_c", (1.3, fy - 0.08, 1.6), (0.65, 0.04, 0.6), vent, borde=0, bisel=0)
    nodo = vent.node_tree.nodes["Emission"].inputs["Strength"]
    random.seed(8)
    for f in range(0, 500, 4):
        nodo.default_value = random.choice((5, 5, 4, 1.5, 5))
        nodo.keyframe_insert("default_value", frame=f)
    luz_v = luz("POINT", (1.3, fy - 0.8, 1.6), 25, (1.0, 0.55, 0.2), radio=0.3)
    # puerta con bisagra a la izquierda
    bis = vacio("bisagra", (-0.5, fy - 0.02, 0))
    caja("puerta_c", (0.5, 0, 1.05), (1.0, 0.07, 2.1), mat_textura("puerta", (0.09, 0.05, 0.03),
                                                                    (0.2, 0.11, 0.06), escala=4,
                                                                    bump=0.5),
         padre=bis, bisel=0.015)
    esfera("manija", (0.88, -0.07, 1.0), 0.04, mat("oro", (0.7, 0.5, 0.15), rough=0.3), padre=bis,
           borde=0.004, seg=10)
    # interior oscuro con un brillo rojo
    caja("piso_c", (0, cy, 0.02), (4.0, 3.8, 0.04), madera, borde=0, bisel=0)
    roja = luz("POINT", (0, cy + 1.0, 1.0), 6, (1.0, 0.05, 0.03), radio=0.2)
    CASA.update(bisagra=bis, frente=fy, roja=roja, ventana=luz_v)
    return CASA


def abrir_puerta(f0, f1, angulo=-100):
    b = CASA["bisagra"]
    clave(b, f0, rotation_euler=(0, 0, 0))
    clave(b, f1, rotation_euler=(0, 0, R(angulo)))


# ---------------------------------------------------------------------------
# PLANOS
# ---------------------------------------------------------------------------
def plano_casa_hook(N, ev):
    bosque(N)
    fy = CASA["frente"]
    clave(CASA["bisagra"], 0, rotation_euler=(0, 0, R(-8)))
    clave(CASA["bisagra"], N, rotation_euler=(0, 0, R(-22)))
    B = beto((0.15, fy - 1.3, 0), escala=0.75)
    B["raiz"].rotation_euler = (0, 0, math.pi)
    pose(B, 0, hombro_d=(-40, 0, 10))
    respirar(B, 0, N)
    cam = camara((2, fy - 8, 1.6), (0, fy, 1.3), lente=32)
    camara_movimiento(cam, 0, N, (2.6, fy - 9, 1.8), (0.7, fy - 3.4, 1.25), (0, fy, 1.5), (0.1, fy, 1.1))
    temblor_camara(cam, 0.02, escala=20)


def plano_llegada(N, ev):
    feria_tunel(N)
    gente = []
    for quien, fn, x, esc in (("lupita", lupita, 5.6, 0.85), ("beto", beto, 6.3, 0.75),
                              ("paco", paco, 7.0, 0.78)):
        P = fn((x, 9, 0), escala=esc, expresion="feliz")
        caminar(P, 0, N, (x, 9.5, 0), (x, 3.2, 0), paso=9)
        gente.append(P)
    cam = camara((6.5, -1, 1.2), (6.3, 6, 1.0), lente=30)
    camara_movimiento(cam, 0, N, (6.6, 0.5, 1.0), (6.4, -0.8, 1.35), (6.3, 8, 1.0), (6.3, 5, 1.1))
    temblor_camara(cam, 0.02)


def plano_tunel(N, ev):
    feria_tunel(N)
    cam = camara((0.5, -9, 0.8), (0, 0, 2.8), lente=26)
    camara_movimiento(cam, 0, N, (1.2, -10, 0.6), (0.1, -4.6, 1.5), (0, 0, 2.6), (0, 0, 3.0))
    temblor_camara(cam, 0.015)


def plano_duda(N, ev):
    feria_tunel(N)
    L = lupita((-0.65, -2.6, 0), escala=0.85, expresion="susto")
    B = beto((0, -2.75, 0), escala=0.75, expresion="susto")
    P = paco((0.65, -2.6, 0), escala=0.78, expresion="feliz")
    for X in (L, B, P):
        X["raiz"].rotation_euler = (0, 0, math.pi + R(0))
    L["raiz"].rotation_euler = (0, 0, math.pi - R(15))
    P["raiz"].rotation_euler = (0, 0, math.pi + R(15))
    hablar(L, "lupita", "lupita", "susto", abierta="miedo", cerrada=None)
    hablar(P, "paco", "paco", "feliz", abierta="habla")
    f_v = ev.get("vamos", int(N * 0.8))
    pose(P, max(0, f_v - 6), hombro_d=(0, 0, 10))
    pose(P, f_v, hombro_d=(-160, 0, 15), codo_d=(-10, 0, 0))
    pose(B, f_v + 4, cabeza=(0, 0, -25))
    respirar(L, 0, N)
    cam = camara((0, -0.4, 1.1), (0, -2.6, 0.95), lente=28)
    camara_movimiento(cam, 0, N, (0.05, -0.3, 1.15), (0.0, -1.1, 1.0), (0, -2.6, 0.95), (0, -2.6, 0.95))
    temblor_camara(cam, 0.012)


def plano_carrito(N, ev):
    feria_tunel(N, pasto=False)
    c = carrito((0, -5.5, 0))
    ninos = ninos_en_carrito(c)
    EF.cambiar_cara(ninos["lupita"], "lupita", "susto", 0)
    clave(c, 0, location=(0, -5.5, 0))
    clave(c, N, location=(0, 0.8, 0))
    EF._lineal(c)
    cam = camara((0.55, 3.4, 1.15), (0, -2, 0.8), lente=28)
    camara_movimiento(cam, 0, N, (0.6, 3.8, 1.2), (0.45, 3.0, 1.05), (0, -4.5, 0.8), (0, 0.5, 0.9))
    temblor_camara(cam, 0.015)


def plano_dentro(N, ev):
    feria_tunel(N, pasto=False)
    f_off = ev.get("apago", int(N * 0.75))
    c = carrito((0, 1.8, 0))
    ninos = ninos_en_carrito(c)
    clave(c, 0, location=(0, 1.8, 0))
    clave(c, N, location=(0, 4.0, 0))
    EF._lineal(c)
    EF.cambiar_cara(ninos["beto"], "beto", "susto", int(N * 0.35))
    EF.cambiar_cara(ninos["lupita"], "lupita", "miedo", 0)
    # sólo se apagan las lámparas del túnel
    EF.LUCES[:] = LAMPARAS_TUNEL
    EF.FOCOS[:] = list(FOCOS_TUNEL)
    EF.apagon(max(1, f_off - 10), f_off, rojo=None)
    EF.desaparecer(ninos["paco"], f_off + 4)
    EF.desaparecer(ninos["lupita"], f_off + 4)
    cam = camara((0.3, 4.0, 1.2), (0, 1.8, 0.9), lente=26)
    for f in range(0, N + 1, max(1, N // 6)):
        k = f / N
        y = 1.8 + 2.2 * k
        cam.location = (0.35 - 0.2 * k, y + 2.0 - 0.5 * k, 1.2)
        apuntar(cam, (0, y, 0.9))
        cam.keyframe_insert("location", frame=f)
        cam.keyframe_insert("rotation_euler", frame=f)
    temblor_camara(cam, 0.02)


def plano_solo(N, ev):
    feria_tunel(N, pasto=False)
    for L in LAMPARAS_TUNEL:
        L.data.energy = 0
    luz("POINT", (0.4, 5.6, 2.0), 22, (1.0, 0.05, 0.03), radio=0.2)
    c = carrito((0, 4.0, 0))
    ninos = ninos_en_carrito(c, quitar=("paco", "lupita"))
    B = ninos["beto"]
    EF.cambiar_cara(B, "beto", "miedo", 0)
    for f, giro in ((0, 0), (int(N * 0.3), 35), (int(N * 0.6), -35), (N, 0)):
        pose(B, f, cabeza=(0, 0, giro))
    cam = camara((0.2, 6.6, 1.1), (0, 4.75, 0.95), lente=32)
    camara_movimiento(cam, 0, N, (0.3, 6.8, 1.15), (0.05, 5.7, 1.0), (0, 4.75, 0.95), (0, 4.75, 0.98))
    temblor_camara(cam, 0.015, escala=14)


def plano_afuera(N, ev):
    feria_tunel(N, encendido=False)
    B = beto((0, -3.2, 0), escala=0.75, expresion="miedo")
    caminar(B, 0, int(N * 0.5), (0.3, -0.8, 0), (0, -3.2, 0), paso=7)   # sale corriendo
    clave(B["raiz"], 0, rotation_euler=(0, 0, 0))
    clave(B["raiz"], int(N * 0.55), rotation_euler=(0, 0, 0))
    clave(B["raiz"], int(N * 0.7), rotation_euler=(0, 0, math.pi))     # voltea a ver el juego
    c = carrito((1.6, -1.8, 0))
    cam = camara((0.9, -7, 1.0), (0, -1, 1.2), lente=28)
    camara_movimiento(cam, 0, N, (1.0, -7.5, 0.9), (0.7, -5.6, 1.05), (0, -2, 1.0), (0, 0, 1.8))
    temblor_camara(cam, 0.02)


def plano_llama(N, ev):
    feria_tunel(N, encendido=False, pasto=False)
    B = beto((0, -3.2, 0), escala=0.75, expresion="susto")
    pose(B, 0, hombro_i=(-110, 0, -30), hombro_d=(-110, 0, 30), codo_i=(-70, 0, 40),
         codo_d=(-70, 0, -40))
    hablar(B, "beto", "beto", "susto", abierta="miedo")
    for f, giro in ((0, -20), (int(N * 0.5), 20), (N, -10)):
        pose(B, f, cabeza=(-8, 0, giro), torso=(0, 0, giro * 0.3))
    luz("POINT", (0.6, -4.6, 1.4), 20, (0.6, 0.7, 1.0), radio=0.3)
    cam = camara((0, -4.9, 0.95), (0, -3.2, 1.0), lente=32)
    camara_movimiento(cam, 0, N, (0.15, -5.2, 0.9), (0.0, -4.4, 1.0), (0, -3.2, 1.0), (0, -3.2, 1.02))
    temblor_camara(cam, 0.03, escala=12)


def plano_viejo(N, ev):
    feria_tunel(N, encendido=False, pasto=False)
    B = beto((-0.4, -3.2, 0), escala=0.75, expresion="susto")
    V = viejo((2.5, -3.4, 0), escala=1.0)
    llega = int(N * 0.35)
    caminar(V, 0, llega, (2.6, -3.0, 0), (0.45, -3.35, 0), paso=12)
    clave(V["raiz"], 0, rotation_euler=(0, 0, R(-90)))
    clave(V["raiz"], llega, rotation_euler=(0, 0, R(-90)))
    clave(V["raiz"], llega + 8, rotation_euler=(0, 0, R(-35)))
    pose(B, llega, cabeza=(0, 0, 30))
    clave(B["raiz"], llega, rotation_euler=(0, 0, 0))
    clave(B["raiz"], llega + 10, rotation_euler=(0, 0, R(30)))
    hablar(V, "viejo", "viejo", "normal", abierta="habla")
    f_m = ev.get("monte", int(N * 0.75))
    pose(V, max(llega + 8, f_m - 10), hombro_d=(0, 0, 10), codo_d=(0, 0, 0))
    pose(V, f_m, hombro_d=(-90, 0, -60), codo_d=(-5, 0, 0))   # señala el monte
    pose(V, N, hombro_d=(-92, 0, -62), codo_d=(-5, 0, 0))
    luz("POINT", (0.2, -4.8, 1.8), 25, (0.6, 0.7, 1.0), radio=0.3)
    cam = camara((0.1, -6.8, 1.25), (0.1, -3.3, 1.1), lente=32)
    camara_movimiento(cam, 0, N, (0.4, -7.2, 1.3), (0.1, -5.6, 1.2), (0.6, -3.3, 1.1), (0.1, -3.3, 1.15))
    temblor_camara(cam, 0.015)


def plano_monte(N, ev):
    bosque(N, casa=False)
    B = beto((0, 2, 0), escala=0.75, expresion="susto")
    B["raiz"].rotation_euler = (0, 0, math.pi)
    caminar(B, 0, N, (0, 1.0, 0), (0, 6.0, 0), paso=10)
    hablar(B, "beto", "beto", "susto", abierta="miedo")
    for f in range(0, N, 30):
        pose(B, f, hombro_i=(-100, 0, -30), hombro_d=(-100, 0, 30), codo_i=(-70, 0, 40),
             codo_d=(-70, 0, -40))
    cam = camara((0.4, 8.5, 1.1), (0, 2, 0.95), lente=30)
    camara_movimiento(cam, 0, N, (0.6, 5.0, 1.0), (0.3, 9.0, 1.15), (0, 1.0, 0.95), (0, 6.0, 0.95))
    temblor_camara(cam, 0.02)


def plano_sombras(N, ev):
    bosque(N, casa=False)
    B = beto((0.6, 8, 0), escala=0.75, expresion="miedo")
    B["raiz"].rotation_euler = (0, 0, math.pi + R(30))
    respirar(B, 0, N, amp=4)
    f_s = ev.get("sombras", int(N * 0.5))
    random.seed(4)
    for i, (x, y) in enumerate(((-2.6, 14), (-0.9, 16.5), (2.2, 15.2), (-4.0, 18))):
        S = sombra((x, y, 0), escala=random.uniform(1.0, 1.25), nombre="sombra%d" % i)
        f = max(0, f_s - 3 + i * 3)
        clave(S["raiz"], 0, location=(x + (1.2 if x > 0 else -1.2), y, 0))
        clave(S["raiz"], f, location=(x + (1.2 if x > 0 else -1.2), y, 0))
        clave(S["raiz"], f + 18, location=(x, y, 0))     # salen de detrás de los árboles
        clave(S["cabeza"], f + 18, rotation_euler=(0, 0, 0))
        clave(S["cabeza"], N, rotation_euler=(0, R(random.uniform(-14, 14)), 0))
    cam = camara((1.6, 5.6, 1.25), (0, 15, 1.4), lente=30)
    camara_movimiento(cam, 0, N, (1.7, 5.2, 1.2), (1.2, 7.0, 1.3), (0, 15, 1.3), (-0.4, 15.5, 1.6))
    temblor_camara(cam, 0.025, escala=14)


def plano_casa(N, ev):
    bosque(N)
    fy = CASA["frente"]
    B = beto((0, fy - 7, 0), escala=0.75, expresion="susto")
    B["raiz"].rotation_euler = (0, 0, math.pi)
    caminar(B, 0, N, (0, fy - 9, 0), (0, fy - 4, 0), paso=11)
    cam = camara((3, fy - 14, 0.6), (0, fy, 2), lente=26)
    camara_movimiento(cam, 0, N, (3.2, fy - 14, 0.5), (1.5, fy - 10.5, 3.2), (0, fy, 1.8), (0, fy, 1.6))
    temblor_camara(cam, 0.015)


def plano_puerta(N, ev):
    bosque(N, pasto=False)
    fy = CASA["frente"]
    B = beto((0.15, fy - 0.75, 0), escala=0.75, expresion="miedo")
    B["raiz"].rotation_euler = (0, 0, math.pi + R(10))
    f_m = ev.get("manija", int(N * 0.3))
    f_a = ev.get("abrio", int(N * 0.7))
    pose(B, max(0, f_m - 8), hombro_d=(0, 0, 10))
    pose(B, f_m, hombro_d=(-75, 0, -15), codo_d=(-15, 0, 0))
    abrir_puerta(f_a, f_a + 30, angulo=-95)
    r = CASA["roja"]
    r.data.keyframe_insert("energy", frame=f_a)
    r.data.energy = 30
    r.data.keyframe_insert("energy", frame=f_a + 20)
    cam = camara((1.3, fy - 2.6, 1.3), (0.2, fy, 1.1), lente=30)
    camara_movimiento(cam, 0, f_a, (1.5, fy - 2.9, 1.35), (0.9, fy - 2.1, 1.25), (0.3, fy, 1.0),
                      (0.1, fy, 1.05))
    camara_movimiento(cam, f_a, N, (0.9, fy - 2.1, 1.25), (0.5, fy - 1.4, 1.2), (0.1, fy, 1.05),
                      (0, fy + 1.5, 1.0), pasos=3)
    temblor_camara(cam, 0.02, escala=14)


def plano_final(N, ev):
    bosque(N, pasto=False)
    fy = CASA["frente"]
    clave(CASA["bisagra"], 0, rotation_euler=(0, 0, R(-95)))
    CASA["roja"].data.energy = 0
    B = beto((0.1, fy - 0.3, 0), escala=0.75, expresion="miedo")   # en el umbral, a contraluz
    respirar(B, 0, N, amp=3)
    S = sombra((-1.0, fy + 1.6, 0), escala=1.15, nombre="sombra_casa")
    S["raiz"].rotation_euler = (0, 0, R(-30))
    clave(S["cabeza"], 0, rotation_euler=(0, 0, 0))
    clave(S["cabeza"], N, rotation_euler=(R(8), 0, R(-25)))
    luz("POINT", (0.1, fy - 2.0, 2.0), 40, (0.5, 0.6, 1.0), radio=0.5)   # luna desde afuera
    cam = camara((0.6, fy + 3.2, 1.2), (0.1, fy - 0.3, 1.0), lente=26)
    camara_movimiento(cam, 0, N, (0.8, fy + 3.4, 1.25), (0.3, fy + 2.4, 1.1), (0.1, fy - 0.3, 1.0),
                      (0.0, fy - 0.3, 1.0))
    temblor_camara(cam, 0.015, escala=18)


PLANOS = {"casa_hook": plano_casa_hook, "llegada": plano_llegada, "tunel": plano_tunel,
          "duda": plano_duda, "carrito": plano_carrito, "dentro": plano_dentro, "solo": plano_solo,
          "afuera": plano_afuera, "llama": plano_llama, "viejo": plano_viejo, "monte": plano_monte,
          "sombras": plano_sombras, "casa": plano_casa, "puerta": plano_puerta, "final": plano_final}


def _main():
    import json
    argv = sys.argv[sys.argv.index("--") + 1:]
    plan = json.load(open(argv[0], encoding="utf-8"))
    TOMA.update(plan["tomas"][int(argv[1])])
    EL.PLANOS.clear()
    EL.PLANOS.update(PLANOS)
    EL.main()


if __name__ == "__main__":
    _main()
