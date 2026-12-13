# -*- coding: utf-8 -*-
"""
escenas_casa.py — «El túnel de la feria», la historia completa: además de los
planos de escenas_tunel.py (parte 1), lo que pasa dentro de la casa sola
(sala de las fotos, pasillo, comedor de Don Sabás), la huida por el monte y el
amanecer en el terreno vacío.

    blender -b --python escenas_casa.py -- plan.json <indice_toma>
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
from personajes3d import beto, feriante, lupita, paco, sombra, viejo  # noqa
import escenas_feria as EF  # noqa
import escenas_leyenda as EL  # noqa
import escenas_tunel as ET  # noqa
from escenas_leyenda import caminar, pose, respirar  # noqa

R = math.radians
OBJ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "objetos")
VELAS = []          # (luz, energía base) que titilan


def ev(e, nombre, defecto):
    return e.get(nombre, defecto)


def hablar(P, quien, cara, base, abierta="habla", cerrada=None):
    ET.hablar(P, quien, cara, base, abierta, cerrada)


def girar(P, f, grados):
    clave(P["raiz"], f, rotation_euler=(0, 0, R(grados)))


def cara_nueva(P, cara, expresion, f):
    """Cambia la cara en f y deja la nueva como base para hablar()."""
    P["cara"] = EF.cambiar_cara(P, cara, expresion, f)
    return P["cara"]


def apagar(L, f, factor=0.0, dur=3):
    """Baja una luz (aunque titile) a partir de f."""
    ad = L.data.animation_data
    if ad and ad.action:
        for fc in ad.action.fcurves:
            while True:
                ks = [k for k in fc.keyframe_points if k.co[0] >= f]
                if not ks:
                    break
                fc.keyframe_points.remove(ks[0])
    e0 = L.data.energy
    clave(L.data, f, energy=e0)
    clave(L.data, f + dur, energy=e0 * factor)


def deslizar(P, f0, f1, a, b):
    clave(P["raiz"], f0, location=a)
    clave(P["raiz"], f1, location=b)
    EF._lineal(P["raiz"])


def linterna(P, energia=14.0, semilla=5):
    """Luz cálida que acompaña al personaje (como una vela en la mano)."""
    L = luz("POINT", (0, 0, 0), energia, (1.0, 0.6, 0.3), radio=0.08)
    L.parent = P["raiz"]
    L.location = (-0.35, -0.55, 1.45)
    titilar(L, energia, semilla=semilla, rango=(0.85, 1.1))
    return L


def titilar(L, base, f1=900, semilla=0, rango=(0.75, 1.15), paso=3):
    rnd = random.Random(semilla)
    for f in range(0, f1, paso):
        L.data.energy = base * rnd.uniform(*rango)
        L.data.keyframe_insert("energy", frame=f)


# ---------------------------------------------------------------------------
# materiales de interior
# ---------------------------------------------------------------------------
def mat_tablas(nombre="tablas", c1=(0.09, 0.055, 0.035), c2=(0.2, 0.13, 0.08), ancho=0.22, eje="X"):
    """Piso de tablas: bandas (wave) + vetas de ruido."""
    m = mat_textura(nombre, c1, c2, escala=1.2, bump=0.35)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = [n for n in nt.nodes if n.type == "TEX_COORD"][0]
    w = nt.nodes.new("ShaderNodeTexWave")
    w.bands_direction = eje
    w.inputs["Scale"].default_value = 1.0 / ancho / 3.2
    w.inputs["Distortion"].default_value = 1.5
    w.inputs["Detail"].default_value = 3
    nt.links.new(tc.outputs["Object"], w.inputs["Vector"])
    ramp = [n for n in nt.nodes if n.type == "VALTORGB"][0]
    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs["Fac"].default_value = 0.55
    nt.links.new(ramp.outputs["Color"], mix.inputs[1])
    nt.links.new(w.outputs["Color"], mix.inputs[2])
    nt.links.new(mix.outputs["Color"], b.inputs["Base Color"])
    return m


def mat_papel(nombre, c1, c2):
    return mat_textura(nombre, c1, c2, escala=3.0, bump=0.15, rough=0.9)


def cuarto(ox, oy, ancho, fondo, alto, m_pared, m_piso, m_techo=None, puerta_frente=True,
           hueco_fondo=False):
    """Cuarto cerrado: piso, techo y 4 paredes (frente en y=oy, con hueco de puerta)."""
    x0, x1 = ox - ancho / 2, ox + ancho / 2
    caja("piso", (ox, oy + fondo / 2, -0.05), (ancho + 0.4, fondo + 0.4, 0.1), m_piso, borde=0, bisel=0)
    caja("techo", (ox, oy + fondo / 2, alto + 0.05), (ancho + 0.4, fondo + 0.4, 0.1),
         m_techo or m_pared, borde=0, bisel=0)
    for x in (x0 - 0.1, x1 + 0.1):
        caja("pared", (x, oy + fondo / 2, alto / 2), (0.2, fondo + 0.4, alto), m_pared, borde=0, bisel=0)
    for y, hueco in ((oy - 0.1, puerta_frente), (oy + fondo + 0.1, hueco_fondo)):
        if hueco:
            lado = (ancho - 1.1) / 2
            caja("pared", (x0 + lado / 2, y, alto / 2), (lado, 0.2, alto), m_pared, borde=0, bisel=0)
            caja("pared", (x1 - lado / 2, y, alto / 2), (lado, 0.2, alto), m_pared, borde=0, bisel=0)
            caja("dintel", (ox, y, (alto + 2.15) / 2), (1.1, 0.2, alto - 2.15), m_pared, borde=0, bisel=0)
        else:
            caja("pared", (ox, y, alto / 2), (ancho + 0.4, 0.2, alto), m_pared, borde=0, bisel=0)
    # zoclo y moldura
    m_z = mat("zoclo", (0.07, 0.04, 0.025), rough=0.6, coat=0.1)
    for x, s in ((x0 + 0.02, 1), (x1 - 0.02, -1)):
        caja("zoclo", (x, oy + fondo / 2, 0.08), (0.04, fondo, 0.16), m_z, borde=0, bisel=0)


def marco_foto(img, pos, tam, rot, m_marco):
    w, h = tam
    plano("foto", pos, (w, h), mat_imagen(os.path.join(OBJ, img)), rot=rot)
    # marco: un poco detrás de la foto
    dx = -math.sin(rot[2]) * 0.012
    dy = math.cos(rot[2]) * 0.012
    caja("marco", (pos[0] + dx, pos[1] + dy, pos[2]),
         (w + 0.07 if abs(math.sin(rot[2])) < 0.5 else 0.02, 0.02 if abs(math.sin(rot[2])) < 0.5 else w + 0.07,
          h + 0.07), m_marco, borde=0, bisel=0.008)


def pared_de_fotos(x, y0, y1, mirando, z0=0.95, z1=2.35, cols=8, filas=3, extra=None, semilla=1):
    """Fotos colgadas en una pared lateral (x fija).  mirando=+1 → hacia +X."""
    rnd = random.Random(semilla)
    m_marco = mat("marco", (0.12, 0.07, 0.03), rough=0.45, coat=0.3)
    rot = (R(90), 0, R(90) if mirando > 0 else R(-90))
    k = 0
    for i in range(cols):
        for j in range(filas):
            y = y0 + (y1 - y0) * (i + 0.5) / cols + rnd.uniform(-0.08, 0.08)
            z = z0 + (z1 - z0) * (j + 0.5) / filas + rnd.uniform(-0.06, 0.06)
            img = "foto_%02d.png" % ((k + semilla * 7) % 40)
            if extra and (i, j) in extra:
                img = extra[(i, j)]
            w = rnd.uniform(0.26, 0.34)
            marco_foto(img, (x + mirando * 0.02, y, z), (w, w * 1.3), (rot[0], rnd.uniform(-0.05, 0.05), rot[2]),
                       m_marco)
            k += 1


def vela(pos, base=6.0, semilla=0, con_luz=True):
    cilindro("vela", (pos[0], pos[1], pos[2] + 0.08), 0.025, 0.16,
             mat("cera", (0.9, 0.86, 0.75), rough=0.5), borde=0.003, seg=10)
    esfera("llama", (pos[0], pos[1], pos[2] + 0.19), 0.018, mat_emision("llama", (1.0, 0.6, 0.2), 30),
           escala=(1, 1, 1.8), borde=0, seg=8)
    if con_luz:
        L = luz("POINT", (pos[0], pos[1], pos[2] + 0.25), base, (1.0, 0.55, 0.22), radio=0.05)
        titilar(L, base, semilla=semilla)
        VELAS.append(L)
        return L


def candelabro(pos, base=7.0, semilla=0):
    oro = mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8)
    cilindro("pie", (pos[0], pos[1], pos[2] + 0.12), 0.06, 0.24, oro, borde=0.004, seg=12, radio2=0.02)
    caja("brazo", (pos[0], pos[1], pos[2] + 0.25), (0.34, 0.03, 0.03), oro, borde=0.003, bisel=0.01)
    for dx in (-0.16, 0, 0.16):
        vela((pos[0] + dx, pos[1], pos[2] + 0.26), base / 3, semilla + int(dx * 100), con_luz=(dx == 0))
    VELAS[-1].data.energy = base
    titilar(VELAS[-1], base, semilla=semilla)


def caja_musical(pos, rot_z=0.0, N=300, girando=True, nombre="cajita"):
    """Cajita musical dorada con un caballito de carrusel girando arriba."""
    raiz = vacio(nombre, pos)
    raiz.rotation_euler = (0, 0, rot_z)
    madera = mat("caja_mus", (0.3, 0.06, 0.07), rough=0.35, coat=0.5)
    oro = mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8)
    caja("base", (0, 0, 0.06), (0.24, 0.17, 0.12), madera, padre=raiz, borde=0.004, bisel=0.01)
    caja("filo", (0, 0, 0.125), (0.25, 0.18, 0.012), oro, padre=raiz, borde=0, bisel=0.004)
    tapa = vacio("bis_tapa", (0, 0.085, 0.13), raiz)
    tapa.rotation_euler = (R(-105), 0, 0)
    caja("tapa", (0, -0.085, 0.012), (0.24, 0.17, 0.025), madera, padre=tapa, borde=0.004, bisel=0.008)
    plat = vacio("plataforma", (0, 0, 0.135), raiz)
    cilindro("disco", (0, 0, 0.005), 0.06, 0.01, oro, padre=plat, borde=0.002, seg=20)
    cilindro("tubo", (0, 0, 0.07), 0.004, 0.13, oro, padre=plat, borde=0, seg=6)
    blanco = mat("caballito", (0.92, 0.88, 0.82), rough=0.4, coat=0.4)
    caja("cuerpo", (0.0, 0, 0.07), (0.07, 0.025, 0.03), blanco, padre=plat, borde=0.002, bisel=0.008)
    caja("cuello", (0.035, 0, 0.095), (0.02, 0.02, 0.045), blanco, padre=plat, borde=0.002, bisel=0.006,
         rot=(0, R(-25), 0))
    caja("cabeza", (0.05, 0, 0.115), (0.035, 0.018, 0.018), blanco, padre=plat, borde=0.002, bisel=0.005)
    for dx in (-0.025, 0.025):
        caja("pata", (dx, 0, 0.042), (0.008, 0.008, 0.035), blanco, padre=plat, borde=0, bisel=0.002)
    if girando:
        clave(plat, 0, rotation_euler=(0, 0, 0))
        clave(plat, N, rotation_euler=(0, 0, N * 0.06))
        EF._lineal(plat)
    return {"raiz": raiz, "plataforma": plat, "tapa": tapa}


def romper(obj_raiz, f, centro, piezas=16, semilla=3):
    """Oculta la cajita en f y lanza pedazos desde `centro`."""
    clave(obj_raiz, f - 1, scale=(1, 1, 1))
    clave(obj_raiz, f, scale=(0.0001, 0.0001, 0.0001))
    EF._constante(obj_raiz)
    rnd = random.Random(semilla)
    mats = [mat("caja_mus", (0.3, 0.06, 0.07), rough=0.35, coat=0.5),
            mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8),
            mat("caballito", (0.92, 0.88, 0.82), rough=0.4, coat=0.4)]
    for i in range(piezas):
        p = caja("pedazo", centro, (rnd.uniform(0.02, 0.07), rnd.uniform(0.02, 0.06), rnd.uniform(0.01, 0.03)),
                 mats[i % 3], borde=0.002, bisel=0.003)
        ang = rnd.uniform(0, 2 * math.pi)
        dist = rnd.uniform(0.25, 0.9)
        clave(p, 0, scale=(0, 0, 0))
        clave(p, f - 1, scale=(0, 0, 0))
        clave(p, f, scale=(1, 1, 1))
        EF._constante(p)
        # trayectoria: salta y cae al piso
        x1, y1 = centro[0] + math.cos(ang) * dist, centro[1] + math.sin(ang) * dist
        clave(p, f, location=centro, rotation_euler=(0, 0, 0))
        clave(p, f + 5, location=((centro[0] + x1) / 2, (centro[1] + y1) / 2, centro[2] + rnd.uniform(0.1, 0.3)),
              rotation_euler=(rnd.uniform(-3, 3), rnd.uniform(-3, 3), rnd.uniform(-3, 3)))
        clave(p, f + 11, location=(x1, y1, 0.015), rotation_euler=(R(90) * rnd.randint(0, 1), 0, rnd.uniform(0, 6)))


# ---------------------------------------------------------------------------
# ESCENARIO A: la sala de las fotos (origen, puerta en y=0 que da al monte)
# ---------------------------------------------------------------------------
SALA = {}


def sala(N, puerta_abierta=0.0):
    random.seed(31)
    mundo((0.002, 0.003, 0.01), 0.6)
    niebla(0.035, (0.6, 0.5, 0.45), fin=20)
    papel = mat_papel("papel_sala", (0.13, 0.05, 0.045), (0.26, 0.12, 0.08))
    cuarto(0, 0, 5.2, 7.0, 2.9, papel, mat_tablas(), mat("techo", (0.06, 0.045, 0.035), rough=0.9),
           puerta_frente=True, hueco_fondo=True)
    # puerta de entrada (bisagra a la izquierda, se ve desde dentro)
    bis = vacio("bis_sala", (-0.5, 0.02, 0))
    caja("puerta_s", (0.5, 0, 1.05), (1.0, 0.07, 2.1),
         mat_textura("puerta_i", (0.08, 0.045, 0.03), (0.18, 0.1, 0.06), escala=4, bump=0.5), padre=bis,
         bisel=0.015)
    esfera("manija_s", (0.88, 0.07, 1.0), 0.04, mat("oro", (0.7, 0.5, 0.15), rough=0.3), padre=bis,
           borde=0.004, seg=10)
    bis.rotation_euler = (0, 0, R(puerta_abierta))
    # afuera: luz de luna que entra por la puerta
    luz("SPOT", (0, -2.5, 2.4), 260, (0.5, 0.6, 1.0), radio=0.4, rot=(R(60), 0, 0))
    caja("monte_fuera", (0, -6, 1.5), (12, 0.2, 6), mat("noche", (0.01, 0.015, 0.04), rough=1), borde=0, bisel=0)
    # fotos en ambas paredes
    pared_de_fotos(-2.58, 0.6, 6.4, +1, cols=9, filas=3, semilla=1,
                   extra={(6, 1): "foto_paco.png", (7, 1): "foto_lupita.png"})
    pared_de_fotos(2.58, 0.6, 6.4, -1, cols=9, filas=3, semilla=2)
    # carteles viejos de feria en el fondo
    for x, img in ((-1.7, "cartel_1.png"), (1.7, "cartel_2.png")):
        plano("cartel", (x, 6.88, 1.6), (0.75, 1.05), mat_imagen(os.path.join(OBJ, img)), rot=(R(90), 0, R(180)))
    # pasillo oscuro al fondo con brillo rojo lejano
    luz("POINT", (0, 9.5, 1.2), 15, (1.0, 0.08, 0.05), radio=0.2)
    caja("pasillo_fondo", (0, 10.5, 1.4), (1.4, 0.2, 2.8), mat("negro", (0.01, 0.005, 0.005), rough=1),
         borde=0, bisel=0)
    for sx in (-1, 1):
        caja("pasillo_lado", (sx * 0.75, 8.5, 1.4), (0.1, 3.4, 2.8), papel, borde=0, bisel=0)
    # muebles: sillón, caballito de carrusel, mesita con lámpara
    tela = mat("tela", (0.2, 0.07, 0.08), rough=0.85, coat=0)
    caja("sillon", (1.7, 3.6, 0.25), (0.8, 1.8, 0.5), tela, borde=0.006, bisel=0.06)
    caja("respaldo", (2.05, 3.6, 0.65), (0.2, 1.8, 0.7), tela, borde=0.006, bisel=0.06)
    poste = mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8)
    cilindro("poste_cab", (-1.6, 4.6, 1.45), 0.03, 2.9, poste, borde=0.003, seg=12)
    blanco = mat("caballo_g", (0.85, 0.8, 0.72), rough=0.5, coat=0.3)
    caja("cab_cuerpo", (-1.6, 4.6, 1.05), (0.25, 0.75, 0.3), blanco, borde=0.006, bisel=0.08)
    caja("cab_cuello", (-1.6, 4.15, 1.35), (0.16, 0.2, 0.45), blanco, borde=0.006, bisel=0.05,
         rot=(R(-25), 0, 0))
    caja("cab_cabeza", (-1.6, 3.98, 1.55), (0.15, 0.35, 0.16), blanco, borde=0.006, bisel=0.05)
    esfera("cab_ojo", (-1.68, 3.85, 1.6), 0.02, mat("negro_b", (0.01, 0.01, 0.01), rough=0.2), borde=0)
    for dy in (-0.25, 0.25):
        caja("cab_pata", (-1.6, 4.6 + dy, 0.75), (0.06, 0.06, 0.4), blanco, borde=0.004, bisel=0.02,
             rot=(R(20 if dy < 0 else -20), 0, 0))
    caja("mesita", (-1.6, 1.8, 0.35), (0.6, 0.5, 0.7), mat("madera_m", (0.12, 0.07, 0.04), rough=0.5),
         borde=0.005, bisel=0.02)
    vela((-1.6, 1.8, 0.7), 10.0, semilla=1)
    vela((1.7, 6.3, 0.0), 0, con_luz=False)
    # foco colgando (apagado) y polvo
    cilindro("cable", (0.3, 3.5, 2.6), 0.005, 0.6, mat("negro", (0.01, 0.005, 0.005), rough=1), borde=0, seg=6)
    luz("POINT", (0.3, 3.5, 2.25), 28, (1.0, 0.7, 0.4), radio=0.08)
    esfera("foco", (0.3, 3.5, 2.27), 0.05, mat_emision("foco_s", (1.0, 0.75, 0.45), 6), borde=0)
    SALA.update(bisagra=bis)
    return SALA


# ---------------------------------------------------------------------------
# ESCENARIO B: el pasillo (x = -30) con la puerta roja al fondo
# ---------------------------------------------------------------------------
PAS = {}


def pasillo(N):
    mundo((0.002, 0.002, 0.006), 0.5)
    niebla(0.05, (0.7, 0.4, 0.35), fin=15)
    ox = -30
    papel = mat_papel("papel_pas", (0.1, 0.045, 0.04), (0.22, 0.1, 0.07))
    caja("piso", (ox, 5, -0.05), (2, 12, 0.1), mat_tablas(eje="Y"), borde=0, bisel=0)
    caja("techo", (ox, 5, 2.65), (2, 12, 0.1), mat("techo", (0.06, 0.045, 0.035), rough=0.9), borde=0, bisel=0)
    for sx in (-1, 1):
        caja("pared", (ox + sx * 0.8, 5, 1.3), (0.1, 12, 2.6), papel, borde=0, bisel=0)
    pared_de_fotos(ox - 0.74, 0.5, 8.5, +1, cols=8, filas=2, z0=1.1, z1=2.1, semilla=3)
    pared_de_fotos(ox + 0.74, 0.5, 8.5, -1, cols=8, filas=2, z0=1.1, z1=2.1, semilla=4)
    caja("pared_fondo", (ox, 10.1, 1.3), (1.6, 0.1, 2.6), papel, borde=0, bisel=0)
    # puerta roja que se abre (bisagra a la izquierda, se abre hacia adentro +Y)
    bis = vacio("bis_roja", (ox - 0.45, 10.0, 0))
    caja("puerta_roja", (0.45, 0, 1.0), (0.9, 0.06, 2.0), mat("roja", (0.35, 0.02, 0.02), rough=0.5, coat=0.3),
         padre=bis, bisel=0.012)
    esfera("manija_r", (0.8, -0.05, 1.0), 0.035, mat("oro", (0.7, 0.5, 0.15), rough=0.3), padre=bis,
           borde=0.004, seg=10)
    # luz roja que se cuela por las rendijas y del otro lado
    roja = luz("POINT", (ox, 11.2, 1.2), 20, (1.0, 0.06, 0.04), radio=0.3)
    caja("rendija", (ox, 10.0, 0.01), (0.9, 0.08, 0.015), mat_emision("rendija", (1.0, 0.1, 0.05), 25),
         borde=0, bisel=0)
    caja("cuarto_rojo", (ox, 12.5, 1.3), (3, 0.1, 2.6), mat("rojo_osc", (0.2, 0.02, 0.02), rough=1),
         borde=0, bisel=0)
    # foco que parpadea
    bombilla = luz("POINT", (ox, 4.0, 2.4), 30, (1.0, 0.7, 0.4), radio=0.05)
    titilar(bombilla, 30, semilla=9, rango=(0.3, 1.2), paso=4)
    esfera("foco_p", (ox, 4.0, 2.45), 0.05, mat_emision("foco_p", (1.0, 0.75, 0.45), 6), borde=0)
    PAS.update(bisagra=bis, roja=roja, ox=ox)
    return PAS


# ---------------------------------------------------------------------------
# ESCENARIO C: el comedor de Don Sabás (x = 30)
# ---------------------------------------------------------------------------
COM = {}


def comedor(N, cajita_girando=True, rojo=1.0):
    VELAS.clear()
    mundo((0.002, 0.002, 0.006), 0.5)
    niebla(0.03, (0.7, 0.45, 0.4), fin=22)
    ox = 30
    papel = mat_papel("papel_com", (0.12, 0.03, 0.035), (0.25, 0.07, 0.06))
    cuarto(ox, 0, 6.0, 9.0, 3.2, papel, mat_tablas(eje="Y"), mat("techo", (0.06, 0.045, 0.035), rough=0.9))
    # puerta roja abierta en el frente
    bis = vacio("bis_com", (ox - 0.5, 0.0, 0))
    caja("puerta_c", (0.5, 0, 1.0), (0.95, 0.06, 2.05), mat("roja", (0.35, 0.02, 0.02), rough=0.5, coat=0.3),
         padre=bis, bisel=0.012)
    bis.rotation_euler = (0, 0, R(100))
    # mesa larga con mantel
    m_mesa = mat("mesa", (0.1, 0.05, 0.03), rough=0.4, coat=0.4)
    caja("mesa", (ox, 4.8, 0.76), (1.3, 4.4, 0.06), m_mesa, borde=0.006, bisel=0.01)
    caja("mantel", (ox, 4.8, 0.795), (1.0, 4.2, 0.01), mat("mantel", (0.7, 0.66, 0.6), rough=0.8, coat=0),
         borde=0, bisel=0)
    for dx in (-0.55, 0.55):
        for dy in (-2.0, 2.0):
            caja("pata", (ox + dx, 4.8 + dy, 0.37), (0.08, 0.08, 0.74), m_mesa, borde=0.004, bisel=0.01)
    # sillas
    m_silla = mat("silla", (0.14, 0.07, 0.04), rough=0.5, coat=0.2)
    for x, y, rz in ((ox - 0.95, 3.5, 0), (ox + 0.95, 3.5, 0), (ox - 0.95, 5.8, 0), (ox + 0.95, 5.8, 0)):
        caja("asiento", (x, y, 0.45), (0.45, 0.45, 0.05), m_silla, borde=0.004, bisel=0.01)
        caja("resp", (x + (-0.22 if x < ox else 0.22), y, 0.85), (0.05, 0.45, 0.8), m_silla, borde=0.004,
             bisel=0.01)
        for ddx in (-0.18, 0.18):
            for ddy in (-0.18, 0.18):
                caja("pata_s", (x + ddx, y + ddy, 0.22), (0.04, 0.04, 0.44), m_silla, borde=0, bisel=0.005)
    # silla de Don Sabás (alta)
    caja("trono", (ox, 7.55, 0.5), (0.7, 0.55, 0.08), m_silla, borde=0.004, bisel=0.01)
    caja("trono_r", (ox, 7.85, 1.3), (0.75, 0.08, 1.7), mat("trono", (0.3, 0.03, 0.04), rough=0.6, coat=0.3),
         borde=0.004, bisel=0.03)
    # platos vacíos, copas y candelabros
    porc = mat("plato", (0.85, 0.82, 0.76), rough=0.3, coat=0.5)
    for x, y in ((ox - 0.35, 3.5), (ox + 0.35, 3.5), (ox - 0.35, 5.8), (ox + 0.35, 5.8), (ox, 6.75)):
        cilindro("plato", (x, y, 0.81), 0.13, 0.015, porc, borde=0.003, seg=24)
    candelabro((ox, 2.9, 0.8), 6.0, semilla=1)
    candelabro((ox, 4.3, 0.8), 6.0, semilla=2)
    # cajita musical junto a la cabecera
    cm = caja_musical((ox + 0.3, 6.6, 0.8), rot_z=R(200), N=N, girando=cajita_girando)
    luz("POINT", (ox + 0.3, 6.3, 1.25), 2.0, (1.0, 0.7, 0.3), radio=0.05)
    # reloj de péndulo en la esquina del fondo
    m_rel = mat("reloj", (0.12, 0.06, 0.03), rough=0.4, coat=0.4)
    rx, ry = ox + 2.4, 8.75
    caja("reloj", (rx, ry, 1.1), (0.55, 0.4, 2.2), m_rel, borde=0.005, bisel=0.02)
    cilindro("esfera_r", (rx, ry - 0.21, 1.85), 0.2, 0.02, mat("esfera_r", (0.85, 0.8, 0.65), rough=0.4),
             rot=(R(90), 0, 0), borde=0.004, seg=32)
    negro = mat("negro_b", (0.01, 0.01, 0.01), rough=0.2)
    for ang, largo in ((R(0), 0.15), (R(-60), 0.1)):     # las doce menos ... casi
        caja("aguja", (rx + math.sin(ang) * largo / 2, ry - 0.23, 1.85 + math.cos(ang) * largo / 2),
             (0.012, 0.005, largo), negro, rot=(0, ang, 0), borde=0, bisel=0)
    caja("vidrio_r", (rx, ry - 0.205, 0.95), (0.35, 0.01, 1.0), mat("vidrio_r", (0.02, 0.02, 0.03), rough=0.1,
                                                                     coat=1.0), borde=0, bisel=0)
    pend = vacio("pendulo", (rx, ry - 0.22, 1.5))
    cilindro("vara", (0, 0, -0.35), 0.006, 0.7, mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8),
             padre=pend, borde=0, seg=6)
    cilindro("disco_p", (0, 0, -0.72), 0.07, 0.015, mat("oro_c", (0.55, 0.4, 0.12), rough=0.3, coat=0.4, spec=0.8),
             rot=(R(90), 0, 0), padre=pend, borde=0, seg=20)
    for f in range(0, N + 24, 12):
        clave(pend, f, rotation_euler=(0, R(14 if (f // 12) % 2 else -14), 0))
    # ventana con luna
    caja("ventana", (ox + 2.98, 2.5, 1.7), (0.05, 1.0, 1.3), mat_emision("ventana_luna", (0.35, 0.45, 0.8), 1.2),
         borde=0, bisel=0)
    for dz in (-0.33, 0.0, 0.33):
        caja("barrote", (ox + 2.94, 2.5, 1.7 + dz), (0.04, 1.05, 0.04), negro, borde=0, bisel=0)
    luz("SPOT", (ox + 3.6, 2.5, 2.4), 180, (0.45, 0.55, 1.0), radio=0.3, rot=(R(55), 0, R(90)))
    # fotos también aquí
    pared_de_fotos(ox - 2.98, 1.0, 8.0, +1, cols=8, filas=2, z0=1.3, z1=2.6, semilla=5)
    # luz roja detrás de Don Sabás y relleno general
    roja = luz("POINT", (ox - 0.6, 8.6, 2.6), 60 * rojo, (1.0, 0.08, 0.05), radio=0.4)
    rel = luz("POINT", (ox, 1.5, 2.6), 14, (1.0, 0.6, 0.35), radio=0.5)
    COM.update(ox=ox, cajita=cm, roja=roja, relleno=rel, pendulo=pend, reloj=(rx, ry))
    return COM


def ninos_mesa(expresion="vacio"):
    ox = COM["ox"]
    P = paco((ox - 0.95, 3.5, 0.12), escala=0.78, expresion=expresion)
    Lu = lupita((ox + 0.95, 5.8, 0.12), escala=0.85, expresion=expresion)
    girar(P, 0, 90)
    girar(Lu, 0, -90)
    ET.sentado(P, 0)
    ET.sentado(Lu, 0)
    for X in (P, Lu):
        pose(X, 0, hombro_i=(-60, 0, -5), hombro_d=(-60, 0, 5), codo_i=(-30, 0, 0), codo_d=(-30, 0, 0))
    return P, Lu


def don_sabas(pos=None, expresion="feliz"):
    ox = COM.get("ox", 30)
    p = pos or (ox, 7.35, 0)
    S = feriante(p, escala=1.12, expresion=expresion)
    luz("POINT", (p[0] + 0.3, p[1] - 1.1, 1.75), 9, (1.0, 0.62, 0.4), radio=0.15)   # relleno en la cara
    return S


def marioneta(P, f0, f1, semilla=0, fuerza=1.0):
    """Movimientos secos de muñeco de cuerda."""
    rnd = random.Random(semilla)
    f = f0
    while f < f1:
        pose(P, f, cabeza=(rnd.uniform(-15, 10) * fuerza, rnd.uniform(-20, 20) * fuerza, rnd.uniform(-35, 35) * fuerza),
             hombro_i=(rnd.uniform(-120, -40), 0, rnd.uniform(-30, 0)),
             hombro_d=(rnd.uniform(-120, -40), 0, rnd.uniform(0, 30)))
        f += rnd.choice((6, 8, 10))
    for k in ("cabeza", "hombro_i", "hombro_d"):
        fcs = P[k].animation_data.action.fcurves
        for fc in fcs:
            for kp in fc.keyframe_points:
                kp.interpolation = "CONSTANT"


# ---------------------------------------------------------------------------
# ESCENARIO D: amanecer en el terreno donde estaba la feria
# ---------------------------------------------------------------------------
def amanecer(N, k_luz=1.0):
    random.seed(17)
    mundo((0.5, 0.28, 0.16), 1.0, color_alto=(0.22, 0.28, 0.5))
    niebla(0.02, (1.0, 0.7, 0.5), fin=60)
    caja("suelo", (0, 0, -0.05), (120, 120, 0.1),
         mat_textura("tierra_a", (0.12, 0.09, 0.06), (0.28, 0.21, 0.13), escala=0.5, bump=0.6), borde=0, bisel=0)
    sol = esfera("sol", (12, 95, 4), 5, mat_emision("sol", (1.0, 0.62, 0.3), 8), borde=0)
    luz("SUN", (0, 0, 10), 2.6 * k_luz, (1.0, 0.62, 0.38), rot=(R(80), 0, R(170)), angulo=0.05)
    for i in range(7):
        esfera("cerro", (-60 + i * 20, 100, -6), 18 + random.uniform(-4, 6),
               mat("cerro_a", (0.2, 0.12, 0.14), rough=1), escala=(1.6, 0.6, 0.7), borde=0, seg=24)
    m_pasto = mat("pasto_a", (0.42, 0.33, 0.14), rough=0.9, coat=0, spec=0.1)
    proto = [cilindro("hoja", (0, -300, 0), 0.012, 0.35, m_pasto, borde=0, radio2=0.0, seg=4) for _ in range(3)]
    for i in range(170):
        cx, cy = random.uniform(-14, 14), random.uniform(-14, 30)
        for j in range(5):
            o = proto[j % 3].copy()
            bpy.context.collection.objects.link(o)
            h = random.uniform(0.5, 1.3)
            o.location = (cx + random.uniform(-0.1, 0.1), cy + random.uniform(-0.1, 0.1), 0.17 * h)
            o.scale = (1, 1, h)
            o.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), 0)
    # restos de la feria: postes, boletos tirados
    madera = mat("poste_a", (0.18, 0.12, 0.07), rough=0.8)
    for x, y, h, inc in ((-3.5, 6, 1.4, 8), (4.2, 9, 1.0, -14), (-6, 14, 1.8, 4), (2, 16, 0.8, 20)):
        cilindro("poste", (x, y, h / 2), 0.07, h, madera, rot=(R(inc), 0, 0), seg=8, borde=0.004)
    for i in range(10):
        plano("boleto_suelo", (random.uniform(-4, 4), random.uniform(-2, 8), 0.01), (0.16, 0.07),
              mat_imagen(os.path.join(OBJ, "boleto_uno.png")), rot=(0, 0, random.uniform(0, 6)))


# ---------------------------------------------------------------------------
# PLANOS — parte 2: la casa
# ---------------------------------------------------------------------------
def plano_entra(N, e):
    """La puerta se cierra sola detrás de Beto."""
    sala(N, puerta_abierta=-95)
    f_c = ev(e, "cerro", int(N * 0.45))
    b = SALA["bisagra"]
    clave(b, 0, rotation_euler=(0, 0, R(-95)))
    clave(b, f_c - 4, rotation_euler=(0, 0, R(-85)))
    clave(b, f_c, rotation_euler=(0, 0, 0))
    B = beto((0, 1.0, 0), escala=0.75, expresion="miedo")
    girar(B, 0, 180)
    caminar(B, 0, f_c - 8, (0, 0.2, 0), (0, 1.3, 0), paso=10)
    girar(B, f_c + 2, 180)
    girar(B, f_c + 9, 20)          # voltea hacia la puerta al oír el golpe
    cara_nueva(B, "beto", "susto", f_c + 2)
    linterna(B)
    cam = camara((0.9, 4.2, 1.3), (0, 0.8, 1.0), lente=26)
    camara_movimiento(cam, 0, N, (1.0, 4.4, 1.35), (0.6, 3.0, 1.15), (0, 0.6, 1.1), (0, 1.1, 0.95))
    temblor_camara(cam, 0.015, escala=16)


def plano_fotos(N, e):
    """Paneo por la pared de fotos."""
    sala(N)
    B = beto((-1.2, 2.6, 0), escala=0.75, expresion="susto")
    girar(B, 0, -90)               # mira hacia la pared izquierda (-X)
    caminar(B, 0, N, (-1.3, 1.6, 0), (-1.3, 3.8, 0), paso=14)
    for f in range(0, N, 40):
        pose(B, f, cabeza=(-10, 0, random.uniform(-15, 15)))
    linterna(B)
    cam = camara((-1.0, 1.0, 1.7), (-2.6, 2.5, 1.6), lente=24)
    camara_movimiento(cam, 0, N, (-0.6, 0.9, 1.75), (-0.5, 3.2, 1.6), (-2.6, 1.6, 1.7), (-2.6, 4.6, 1.5))
    temblor_camara(cam, 0.012, escala=18)


def plano_amigos(N, e):
    """Beto descubre las fotos de Paco y Lupita."""
    sala(N)
    B = beto((-1.75, 5.45, 0), escala=0.75, expresion="miedo")
    girar(B, 0, -60)
    hablar(B, "beto", "beto", "miedo", abierta="miedo")
    pose(B, 0, hombro_d=(0, 0, 10))
    pose(B, int(N * 0.4), hombro_d=(-80, 0, 60), codo_d=(-10, 0, 0))
    # cámara desde la pared, por encima del hombro, enfocando las dos fotos nuevas
    yf = 0.6 + (6.4 - 0.6) * 6.5 / 9
    linterna(B)
    cam = camara((-1.2, yf - 1.6, 1.7), (-2.58, yf, 1.65), lente=34, fstop=1.6)
    camara_movimiento(cam, 0, N, (-1.0, yf - 1.9, 1.75), (-1.75, yf - 0.95, 1.65), (-2.58, yf, 1.65),
                      (-2.58, yf, 1.65))
    temblor_camara(cam, 0.01, escala=14)


def plano_cajita(N, e):
    """Suena una cajita musical en el fondo: el pasillo rojo."""
    sala(N)
    B = beto((0, 5.2, 0), escala=0.75, expresion="miedo")
    girar(B, 0, 180)
    respirar(B, 0, N, amp=3)
    for f, g in ((0, -20), (int(N * 0.4), 20), (int(N * 0.7), 0)):
        pose(B, f, cabeza=(0, 0, g))
    linterna(B)
    cam = camara((0.5, 3.0, 1.0), (0, 9.5, 1.2), lente=30)
    camara_movimiento(cam, 0, N, (0.6, 2.8, 0.95), (0.3, 4.1, 1.05), (0, 9.5, 1.2), (0, 9.5, 1.15))
    temblor_camara(cam, 0.012, escala=18)


def plano_pasillo(N, e):
    pasillo(N)
    ox = PAS["ox"]
    f_a = ev(e, "abrio", int(N * 0.8))
    B = beto((ox, 2, 0), escala=0.75, expresion="miedo")
    girar(B, 0, 180)
    caminar(B, 0, max(10, f_a - 14), (ox, 1.0, 0), (ox, 8.9, 0), paso=13)
    pose(B, f_a - 10, hombro_d=(0, 0, 10))
    pose(B, f_a - 2, hombro_d=(-70, 0, -10), codo_d=(-10, 0, 0))
    b = PAS["bisagra"]
    clave(b, 0, rotation_euler=(0, 0, 0))
    clave(b, f_a, rotation_euler=(0, 0, 0))
    clave(b, f_a + 26, rotation_euler=(0, 0, R(100)))
    r = PAS["roja"]
    r.data.keyframe_insert("energy", frame=f_a)
    r.data.energy = 140
    r.data.keyframe_insert("energy", frame=f_a + 20)
    linterna(B)
    cam = camara((ox + 0.3, -0.5, 1.2), (ox, 9, 1.1), lente=30)
    camara_movimiento(cam, 0, N, (ox + 0.3, -1.0, 1.25), (ox + 0.25, 6.0, 1.15), (ox, 9, 1.1), (ox, 11, 1.0))
    temblor_camara(cam, 0.015, escala=16)


def plano_mesa(N, e):
    """Plano general del comedor: los amigos inmóviles y Don Sabás en la punta."""
    comedor(N)
    ox = COM["ox"]
    ninos_mesa()
    S = don_sabas(expresion="feliz")
    pose(S, 0, hombro_i=(-20, 0, -10), hombro_d=(-20, 0, 10), codo_i=(-50, 0, 0), codo_d=(-50, 0, 0))
    respirar(S, 0, N, amp=1.5)
    cam = camara((ox + 0.6, 0.2, 1.5), (ox, 6, 1.1), lente=28)
    camara_movimiento(cam, 0, N, (ox + 0.6, -0.2, 1.55), (ox + 0.3, 1.8, 1.35), (ox, 5.5, 1.0), (ox, 6.8, 1.35))
    temblor_camara(cam, 0.01, escala=20)


def plano_sabas(N, e):
    """Primer plano de Don Sabás: «Bienvenido, Beto...»"""
    comedor(N)
    ox = COM["ox"]
    ninos_mesa()
    S = don_sabas(expresion="feliz")
    hablar(S, "sabas", "feriante", "feliz", abierta="habla")
    pose(S, 0, hombro_d=(-20, 0, 10), codo_d=(-50, 0, 0))
    pose(S, int(N * 0.5), hombro_d=(-70, 0, 40), codo_d=(-40, 0, 0))   # gesto de bienvenida
    cam = camara((ox + 0.2, 5.2, 1.45), (ox, 7.3, 1.45), lente=34, fstop=1.8)
    camara_movimiento(cam, 0, N, (ox + 0.3, 4.8, 1.4), (ox + 0.1, 5.7, 1.5), (ox, 7.3, 1.45), (ox, 7.3, 1.5))
    temblor_camara(cam, 0.008, escala=22)


# ---------------------------------------------------------------------------
# parte 3: Don Sabás
# ---------------------------------------------------------------------------
def plano_sonrisa(N, e):
    comedor(N)
    ox = COM["ox"]
    S = don_sabas(expresion="feliz")
    f_s = ev(e, "sonrio", int(N * 0.35))
    cara_nueva(S, "feriante", "diabolico", f_s + 6)
    pose(S, 0, cabeza=(0, 0, 0))
    pose(S, f_s + 6, cabeza=(-8, R(0), 0))
    pose(S, N, cabeza=(-12, 6, 0))
    cam = camara((ox, 6.2, 1.5), (ox, 7.35, 1.5), lente=40, fstop=1.6)
    camara_movimiento(cam, 0, N, (ox + 0.1, 5.9, 1.48), (ox, 6.45, 1.52), (ox, 7.35, 1.5), (ox, 7.35, 1.52))
    temblor_camara(cam, 0.006, escala=24)


def plano_sabas_habla(N, e):
    comedor(N)
    ox = COM["ox"]
    ninos_mesa()
    S = don_sabas(expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    pose(S, 0, hombro_i=(-20, 0, -10), hombro_d=(-20, 0, 10))
    pose(S, int(N * 0.3), hombro_i=(-60, 0, -60), hombro_d=(-60, 0, 60), codo_i=(-20, 0, 0),
         codo_d=(-20, 0, 0))   # abre los brazos: «mi feria»
    pose(S, int(N * 0.8), hombro_i=(-40, 0, -45), hombro_d=(-40, 0, 45))
    cam = camara((ox - 1.6, 4.8, 1.2), (ox, 7.3, 1.4), lente=28)
    camara_movimiento(cam, 0, N, (ox - 1.8, 4.4, 1.1), (ox - 1.0, 5.4, 1.25), (ox, 7.0, 1.3), (ox, 7.3, 1.5))
    temblor_camara(cam, 0.01, escala=20)


def plano_beto_grita(N, e):
    comedor(N)
    ox = COM["ox"]
    B = beto((ox, 1.6, 0), escala=0.75, expresion="enojo")
    girar(B, 0, 180)
    hablar(B, "beto", "beto", "enojo", abierta="miedo")
    pose(B, 0, hombro_i=(-10, 0, -20), hombro_d=(-10, 0, 20), codo_i=(-90, 0, 0), codo_d=(-90, 0, 0))
    pose(B, 8, torso=(10, 0, 0))
    cam = camara((ox + 0.1, 3.0, 1.05), (ox, 1.6, 0.95), lente=30)
    camara_movimiento(cam, 0, N, (ox + 0.25, 3.2, 1.1), (ox + 0.05, 2.6, 1.0), (ox, 1.6, 0.95), (ox, 1.6, 0.95))
    temblor_camara(cam, 0.03, escala=10)


def plano_sabas_rie(N, e):
    comedor(N)
    ox = COM["ox"]
    ninos_mesa()
    S = don_sabas(expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    for f in range(0, int(N * 0.3), 6):
        pose(S, f, cabeza=(-18 if (f // 6) % 2 else -10, 0, 0), torso=(-6, 0, 0))
    pose(S, int(N * 0.6), hombro_d=(-80, 0, -30), codo_d=(-20, 0, 0))   # señala a los niños
    cam = camara((ox + 0.45, 5.4, 1.25), (ox, 7.35, 1.5), lente=30)
    camara_movimiento(cam, 0, N, (ox + 0.5, 5.1, 1.2), (ox + 0.3, 5.9, 1.3), (ox, 7.35, 1.55), (ox, 7.35, 1.5))
    temblor_camara(cam, 0.012, escala=18)


def plano_vacios(N, e):
    comedor(N)
    ox = COM["ox"]
    P, Lu = ninos_mesa()
    cam = camara((ox + 0.2, 3.5, 1.12), (ox - 0.95, 3.5, 1.05), lente=36, fstop=1.6)
    # de la cara de Paco a la de Lupita
    camara_movimiento(cam, 0, int(N * 0.5), (ox + 0.3, 3.5, 1.12), (ox + 0.1, 3.75, 1.1), (ox - 0.95, 3.5, 1.05),
                      (ox - 0.95, 3.5, 1.05), pasos=3)
    camara_movimiento(cam, int(N * 0.5), N, (ox - 0.2, 5.6, 1.12), (ox - 0.1, 5.85, 1.1), (ox + 0.95, 5.8, 1.08),
                      (ox + 0.95, 5.8, 1.08), pasos=3)
    temblor_camara(cam, 0.006, escala=22)


def plano_boleto(N, e):
    comedor(N)
    ox = COM["ox"]
    f_p = ev(e, "puso", int(N * 0.45))
    S = don_sabas(pos=(ox, 6.2, 0), expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    pose(S, 0, hombro_d=(-20, 0, 10))
    pose(S, f_p - 10, hombro_d=(-70, 0, 0), codo_d=(-30, 0, 0), torso=(15, 0, 0))
    pose(S, f_p + 6, hombro_d=(-50, 0, 5), codo_d=(-15, 0, 0), torso=(20, 0, 0))
    b = plano("boleto", (ox, 5.2, 0.81), (0.3, 0.133), mat_imagen(os.path.join(OBJ, "boleto_uno.png")),
              rot=(0, 0, R(186)))
    clave(b, 0, scale=(0, 0, 0))
    clave(b, f_p - 1, scale=(0, 0, 0))
    clave(b, f_p, scale=(1, 1, 1), location=(ox, 5.55, 0.86))
    clave(b, f_p + 8, location=(ox, 5.2, 0.81))
    EF._constante(b)
    luz("POINT", (ox + 0.3, 4.8, 1.3), 6, (1.0, 0.6, 0.3), radio=0.1)
    cam = camara((ox + 0.45, 4.7, 1.45), (ox, 5.6, 0.9), lente=30)
    camara_movimiento(cam, 0, f_p + 8, (ox + 0.5, 4.6, 1.55), (ox + 0.45, 4.7, 1.45), (ox, 6.1, 1.4), (ox, 5.4, 0.85))
    camara_movimiento(cam, f_p + 8, N, (ox + 0.45, 4.7, 1.45), (ox + 0.12, 4.95, 1.15), (ox, 5.4, 0.85),
                      (ox, 5.2, 0.81), pasos=3)
    temblor_camara(cam, 0.006, escala=22)


def plano_reloj(N, e):
    comedor(N)
    ox = COM["ox"]
    rx, ry = COM["reloj"]
    S = don_sabas(expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    cam = camara((rx - 1.4, ry - 2.6, 1.5), (rx, ry - 0.2, 1.6), lente=30)
    f_d = ev(e, "doce", int(N * 0.3))
    camara_movimiento(cam, 0, f_d, (rx - 1.2, ry - 2.4, 1.6), (rx - 0.5, ry - 1.4, 1.75), (rx, ry - 0.2, 1.75),
                      (rx, ry - 0.2, 1.85))
    camara_movimiento(cam, f_d + 20, min(N, f_d + 60), (rx - 0.5, ry - 1.4, 1.75), (ox + 0.4, 5.8, 1.5),
                      (rx, ry - 0.2, 1.85), (ox, 7.35, 1.5), pasos=4)
    temblor_camara(cam, 0.01, escala=16)
    for L in VELAS:          # las velas bajan con las campanadas
        apagar(L, f_d, 0.4, dur=40)


# ---------------------------------------------------------------------------
# parte 4: la cajita
# ---------------------------------------------------------------------------
def plano_beto_mira(N, e):
    comedor(N)
    ox = COM["ox"]
    B = beto((ox - 1.6, 1.9, 0), escala=0.75, expresion="miedo")
    girar(B, 0, 160)
    linterna(B, 8)
    for f, g in ((0, -25), (int(N * 0.35), 25), (int(N * 0.7), 0)):
        pose(B, f, cabeza=(-5, 0, g))
    cara_nueva(B, "beto", "susto", int(N * 0.72))
    cam = camara((ox - 1.9, 3.2, 1.05), (ox - 1.6, 1.9, 0.98), lente=34, fstop=1.8)
    camara_movimiento(cam, 0, N, (ox - 1.95, 3.4, 1.08), (ox - 1.8, 2.8, 1.0), (ox - 1.6, 1.9, 0.98),
                      (ox - 1.6, 1.9, 0.98))
    temblor_camara(cam, 0.008, escala=20)


def plano_marionetas(N, e):
    comedor(N)
    ox = COM["ox"]
    P, Lu = ninos_mesa()
    marioneta(P, 6, N, semilla=1)
    marioneta(Lu, 9, N, semilla=2)
    cam = camara((ox + 0.4, 1.3, 1.6), (ox + 0.2, 5.2, 0.9), lente=26)
    camara_movimiento(cam, 0, N, (ox + 0.5, 1.0, 1.7), (ox + 0.35, 2.4, 1.4), (ox + 0.3, 6.6, 0.9), (ox, 4.6, 0.95))
    temblor_camara(cam, 0.01, escala=18)


def plano_descubre(N, e):
    comedor(N)
    ox = COM["ox"]
    B = beto((ox - 1.35, 6.6, 0), escala=0.75, expresion="susto")
    girar(B, 0, 90)
    hablar(B, "beto", "beto", "susto", abierta="habla")
    pose(B, 0, hombro_d=(0, 0, 10))
    pose(B, int(N * 0.25), hombro_d=(-95, 0, 40), codo_d=(-5, 0, 0))   # señala la cajita
    linterna(B, 8)
    cam = camara((ox - 0.55, 5.75, 1.1), (ox - 1.35, 6.6, 0.98), lente=30)
    camara_movimiento(cam, 0, N, (ox - 0.5, 5.6, 1.12), (ox - 0.7, 6.0, 1.05), (ox - 1.35, 6.6, 0.98),
                      (ox - 1.35, 6.6, 0.98))
    temblor_camara(cam, 0.014, escala=14)


def plano_no_toques(N, e):
    comedor(N, rojo=2.0)
    ox = COM["ox"]
    S = don_sabas(expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    caminar(S, 0, 14, (ox, 7.35, 0), (ox - 0.2, 6.9, 0), paso=7)
    pose(S, 14, hombro_i=(-110, 0, -20), hombro_d=(-110, 0, 20), codo_i=(-10, 0, 0), codo_d=(-10, 0, 0),
         torso=(15, 0, 0))
    cam = camara((ox - 0.15, 5.6, 1.2), (ox, 7.2, 1.5), lente=24)
    camara_movimiento(cam, 0, N, (ox - 0.15, 5.8, 1.15), (ox - 0.1, 5.4, 1.1), (ox, 7.2, 1.5), (ox, 7.0, 1.5))
    temblor_camara(cam, 0.04, escala=8)


def plano_rompe(N, e):
    comedor(N, cajita_girando=True)
    ox = COM["ox"]
    f_r = ev(e, "estrello", int(N * 0.6))
    B = beto((ox + 0.85, 6.6, 0), escala=0.75, expresion="enojo")
    girar(B, 0, -90)
    cm = COM["cajita"]["raiz"]
    # Beto agarra la cajita y la levanta
    pose(B, 0, hombro_i=(-20, 0, -10), hombro_d=(-20, 0, 10))
    pose(B, f_r - 16, hombro_i=(-160, 0, -10), hombro_d=(-160, 0, 10), codo_i=(-20, 0, 0), codo_d=(-20, 0, 0))
    pose(B, f_r, hombro_i=(-20, 0, -10), hombro_d=(-20, 0, 10), codo_i=(-10, 0, 0), codo_d=(-10, 0, 0))
    clave(cm, 0, location=(ox + 0.3, 6.6, 0.8))
    clave(cm, f_r - 20, location=(ox + 0.3, 6.6, 0.8))
    clave(cm, f_r - 12, location=(ox + 0.62, 6.42, 1.35))
    clave(cm, f_r - 3, location=(ox + 1.15, 6.1, 0.3))
    romper(cm, f_r, (ox + 1.2, 6.05, 0.05))
    destello = luz("POINT", (ox + 0.6, 6.0, 0.4), 0, (1.0, 0.8, 0.5), radio=0.2)
    clave(destello.data, f_r - 1, energy=0)
    clave(destello.data, f_r, energy=400)
    clave(destello.data, f_r + 6, energy=0)
    linterna(B, 10)
    luz("POINT", (ox + 0.6, 6.0, 1.6), 12, (1.0, 0.6, 0.35), radio=0.2)
    cam = camara((ox + 0.3, 7.6, 1.3), (ox + 0.75, 6.4, 0.85), lente=26)
    camara_movimiento(cam, 0, N, (ox + 0.25, 7.65, 1.35), (ox + 0.9, 7.4, 0.95), (ox + 0.75, 6.5, 1.0),
                      (ox + 1.2, 6.0, 0.1))
    temblor_camara(cam, 0.02, escala=10)


def plano_despiertan(N, e):
    comedor(N, cajita_girando=False)
    ox = COM["ox"]
    COM["cajita"]["raiz"].scale = (0.0001, 0.0001, 0.0001)
    P, Lu = ninos_mesa()
    f_l = ev(e, "miedo", int(N * 0.6))
    cara_nueva(P, "paco", "susto", 8)
    hablar(P, "paco", "paco", "susto", abierta="miedo")
    cara_nueva(Lu, "lupita", "miedo", max(9, f_l - 22))
    hablar(Lu, "lupita", "lupita", "miedo", abierta="miedo")
    for X, f0 in ((P, 8), (Lu, max(9, f_l - 22))):
        pose(X, f0, cabeza=(0, 0, 0), hombro_i=(-60, 0, -5), hombro_d=(-60, 0, 5))
        pose(X, f0 + 10, cabeza=(-10, 0, 25), hombro_i=(-30, 0, -20), hombro_d=(-30, 0, 20))
    cam = camara((ox, 1.4, 1.5), (ox, 4.6, 0.95), lente=30)
    camara_movimiento(cam, 0, N, (ox + 0.1, 1.0, 1.55), (ox, 2.2, 1.3), (ox, 4.6, 0.95), (ox, 4.7, 0.95))
    temblor_camara(cam, 0.012, escala=16)


def plano_furia(N, e):
    comedor(N, rojo=3.0)
    ox = COM["ox"]
    S = don_sabas(expresion="diabolico")
    hablar(S, "sabas", "feriante", "diabolico", abierta="diablo_habla")
    pose(S, 0, hombro_i=(-30, 0, -70), hombro_d=(-30, 0, 70), codo_i=(-60, 0, 0), codo_d=(-60, 0, 0))
    clave(S["raiz"], 0, scale=(1.12, 1.12, 1.12))
    clave(S["raiz"], N, scale=(1.5, 1.5, 1.5))         # crece
    for i, (x, y) in enumerate(((ox - 1.8, 8.3), (ox + 1.8, 8.3), (ox - 2.4, 6.5), (ox + 2.4, 6.5))):
        Sh = sombra((x, y, 0), escala=1.05, nombre="sombra_c%d" % i)
        clave(Sh["raiz"], 0, scale=(0.0001, 0.0001, 0.0001))
        clave(Sh["raiz"], int(N * 0.3) + i * 4, scale=(1.05, 1.05, 1.05))
        EF._constante(Sh["raiz"])
    for L in VELAS:
        apagar(L, int(N * 0.25), 0.0)
    luz("POINT", (ox, 6.4, 0.9), 45, (1.0, 0.1, 0.05), radio=0.3)
    cam = camara((ox - 0.9, 4.6, 0.95), (ox, 7.35, 1.9), lente=22)
    camara_movimiento(cam, 0, N, (ox - 0.85, 4.9, 1.0), (ox - 0.95, 4.4, 0.9), (ox, 7.35, 1.8), (ox, 7.35, 2.2))
    temblor_camara(cam, 0.03, escala=10)


def plano_corran(N, e):
    comedor(N, rojo=3.0, cajita_girando=False)
    ox = COM["ox"]
    COM["cajita"]["raiz"].scale = (0.0001, 0.0001, 0.0001)
    B = beto((ox + 0.3, 2.4, 0), escala=0.75, expresion="miedo")
    girar(B, 0, 0)
    hablar(B, "beto", "beto", "miedo", abierta="miedo")
    pose(B, 0, hombro_d=(-120, 0, 60), codo_d=(-20, 0, 0))
    P = paco((ox - 1.25, 3.0, 0), escala=0.78, expresion="miedo")
    Lu = lupita((ox + 1.25, 3.3, 0), escala=0.85, expresion="miedo")
    f_c = int(N * 0.35)
    for X, x0, y0, d in ((P, ox - 1.25, 3.0, 0), (Lu, ox + 1.25, 3.3, 3), (B, ox + 0.3, 2.4, 6)):
        caminar(X, f_c + d, N, (x0, y0, 0), (ox + (x0 - ox) * 0.2, -0.8, 0), paso=6)
    for i, (x, y) in enumerate(((ox - 1.8, 8.3), (ox + 1.8, 8.3), (ox - 0.8, 7.6))):
        Sh = sombra((x, y, 0), escala=1.05, nombre="sombra_r%d" % i)
        deslizar(Sh, 0, N, (x, y, 0), (ox + (x - ox) * 0.5, y - 3.0, 0))
    cam = camara((ox - 0.4, 0.4, 1.3), (ox, 3.5, 1.0), lente=24)
    camara_movimiento(cam, 0, N, (ox - 0.4, 0.6, 1.3), (ox - 0.2, -1.4, 1.4), (ox, 3.5, 1.0), (ox, 4.5, 1.2))
    temblor_camara(cam, 0.035, escala=8)


# ---------------------------------------------------------------------------
# parte 5: huida y amanecer
# ---------------------------------------------------------------------------
def ninos_corriendo(N, y0, y1, x=0.0, paso=6):
    out = []
    for P, dx, dy in ((beto((x, y0, 0), escala=0.75, expresion="miedo"), 0, 0),
                      (paco((x - 0.6, y0 + 0.6, 0), escala=0.78, expresion="miedo"), -0.6, 0.6),
                      (lupita((x + 0.6, y0 + 1.0, 0), escala=0.85, expresion="miedo"), 0.6, 1.0)):
        caminar(P, 0, N, (x + dx, y0 + dy, 0), (x + dx, y1 + dy, 0), paso=paso)
        out.append(P)
    return out


def plano_huida(N, e):
    ET.bosque(N, casa=False)
    ninos_corriendo(N, 11, 2.5, x=0.1, paso=5)          # corren hacia la cámara (-Y)
    for i, (x, y) in enumerate(((-1.8, 22), (1.6, 23), (-0.4, 25), (2.6, 26.5))):
        Sh = sombra((x, y, 0), escala=1.15, nombre="sombra_h%d" % i)
        deslizar(Sh, 0, N, (x, y - 5, 0), (x * 0.7, y - 13, 0))
    cam = camara((0.6, 4.0, 1.0), (0, 14, 1.1), lente=30)
    camara_movimiento(cam, 0, N, (0.7, 1.0, 0.9), (0.4, -2.5, 1.0), (0, 12, 1.1), (0, 5, 1.0))
    temblor_camara(cam, 0.03, escala=9)


def plano_luces(N, e):
    ET.bosque(N, casa=False, pasto=False)
    EF.rueda_fortuna(centro=(3, 60, 7.2), N=N)
    luz("POINT", (3, 58, 4), 3000, (1.0, 0.5, 0.3), radio=2.0)
    ninos = ninos_corriendo(N, 3.5, 5.5, paso=10)
    for P in ninos:
        girar(P, 0, 180)
    Lu = ninos[2]
    hablar(Lu, "lupita", "lupita", "miedo", abierta="miedo")
    pose(Lu, int(N * 0.2), hombro_d=(-150, 0, -20), codo_d=(-5, 0, 0))
    cam = camara((1.6, 1.0, 1.0), (0.6, 8, 1.2), lente=28)
    camara_movimiento(cam, 0, N, (1.8, 0.6, 0.9), (1.0, 2.0, 1.1), (0.6, 6, 1.0), (2, 40, 4))
    temblor_camara(cam, 0.02, escala=10)


def plano_amanecer(N, e):
    amanecer(N)
    for P in ninos_corriendo(N, -6, 0.5, paso=9):
        girar(P, 0, 180)
    f_d = ev(e, "desaparecido", int(N * 0.7))
    cam = camara((1.5, -10, 1.0), (0, 0, 1.2), lente=26)
    camara_movimiento(cam, 0, N, (1.8, -11, 0.9), (1.0, -7.5, 1.6), (0, -4, 1.0), (0, 20, 3.0))
    temblor_camara(cam, 0.012, escala=20)


def plano_viejo_espera(N, e):
    amanecer(N)
    V = viejo((0, 6.5, 0), escala=1.0, expresion="feliz")
    respirar(V, 0, N, amp=1.5)
    for P, x in zip(ninos_corriendo(N, 1.5, 3.2, paso=14), (0, -0.6, 0.6)):
        girar(P, 0, 180)
    cam = camara((0.6, -1.0, 1.1), (0, 6.5, 1.2), lente=30)
    camara_movimiento(cam, 0, N, (0.8, -1.5, 1.0), (0.4, 1.0, 1.15), (0, 6.5, 1.2), (0, 6.5, 1.3))
    temblor_camara(cam, 0.01, escala=20)


def plano_viejo_habla(N, e):
    amanecer(N)
    V = viejo((0, 6.5, 0), escala=1.0, expresion="feliz")
    hablar(V, "viejo", "viejo", "feliz", abierta="habla")
    pose(V, int(N * 0.3), hombro_d=(-50, 0, 30), codo_d=(-40, 0, 0))
    respirar(V, 0, N, amp=1.2)
    cam = camara((0.2, 4.6, 1.4), (0, 6.5, 1.35), lente=36, fstop=1.8)
    camara_movimiento(cam, 0, N, (0.35, 4.3, 1.35), (0.1, 5.0, 1.4), (0, 6.5, 1.35), (0, 6.5, 1.38))
    temblor_camara(cam, 0.006, escala=22)


def plano_desaparece(N, e):
    amanecer(N, k_luz=1.2)
    V = viejo((0, 6.5, 0), escala=1.0, expresion="feliz")
    f_d = ev(e, "desaparecio", int(N * 0.55))
    # parpadea y se va
    r = V["raiz"]
    for i, f in enumerate(range(max(1, f_d - 16), f_d, 3)):
        v = 1.0 if i % 2 else 0.0001
        clave(r, f, scale=(v, v, v))
    clave(r, f_d, scale=(0.0001, 0.0001, 0.0001))
    EF._constante(r)
    rayo = luz("SPOT", (0, 4.5, 4.0), 0, (1.0, 0.8, 0.5), radio=0.5, rot=(R(-20), 0, 0))
    clave(rayo.data, f_d - 18, energy=0)
    clave(rayo.data, f_d, energy=1500)
    clave(rayo.data, f_d + 30, energy=0)
    for P in ninos_corriendo(N, 3.3, 3.3, paso=1000):
        girar(P, 0, 180)
    cam = camara((1.2, 0.3, 1.3), (0, 6.5, 1.3), lente=28)
    camara_movimiento(cam, 0, N, (1.3, 0.0, 1.3), (0.9, 1.4, 1.3), (0, 6.5, 1.3), (0, 6.5, 1.6))
    temblor_camara(cam, 0.008, escala=22)


def plano_mano(N, e):
    amanecer(N)
    B = beto((0, 3.3, 0), escala=0.75, expresion="susto")
    P = paco((-0.65, 3.1, 0), escala=0.78, expresion="susto")
    girar(P, 0, 40)
    hablar(P, "paco", "paco", "susto", abierta="miedo")
    f_b = ev(e, "boleto", int(N * 0.55))
    pose(B, 0, hombro_i=(-10, 0, -10), hombro_d=(-10, 0, 10))
    f_m = max(1, f_b - 12)
    pose(B, f_m, hombro_i=(-55, 0, 15), hombro_d=(-55, 0, -15), codo_i=(-45, 0, 0), codo_d=(-45, 0, 0))
    b = plano("boleto_m", (0, 3.3 - 0.3, 0.66), (0.22, 0.098), mat_imagen(os.path.join(OBJ, "boleto_sabado.png")),
              rot=(R(60), 0, 0))
    clave(b, 0, scale=(0, 0, 0))
    clave(b, f_m - 1, scale=(0, 0, 0))
    clave(b, f_m, scale=(1, 1, 1))
    EF._constante(b)
    cam = camara((0.9, 1.6, 1.1), (0.05, 3.1, 0.8), lente=32)
    camara_movimiento(cam, 0, f_b, (1.0, 1.4, 1.15), (0.6, 2.0, 1.05), (-0.3, 3.2, 0.9), (0.0, 3.0, 0.75))
    camara_movimiento(cam, f_b, N, (0.6, 2.0, 1.05), (0.25, 2.55, 0.9), (0.0, 3.0, 0.75), (0.02, 3.05, 0.7), pasos=3)
    temblor_camara(cam, 0.008, escala=20)


def plano_cierre(N, e):
    amanecer(N, k_luz=0.8)
    for P, x in zip((beto((0, 3.3, 0), escala=0.75, expresion="susto"),
                     paco((-0.7, 3.4, 0), escala=0.78, expresion="susto"),
                     lupita((0.7, 3.4, 0), escala=0.85, expresion="miedo")), (0, 0, 0)):
        girar(P, 0, 180)
    # al final, por un instante, la feria vuelve a aparecer al fondo
    f_v = int(N * 0.72)
    antes = set(bpy.data.objects.keys())
    EF.rueda_fortuna(centro=(0, 40, 7.2), N=N)
    for o in bpy.data.objects:
        if o.name not in antes and o.parent is None:
            clave(o, 0, scale=(0.0001, 0.0001, 0.0001))
            clave(o, f_v, scale=(1, 1, 1))
            EF._constante(o)
    brillo = luz("POINT", (0, 38, 4), 0, (1.0, 0.3, 0.25), radio=2.0)
    clave(brillo.data, f_v - 1, energy=0)
    clave(brillo.data, f_v, energy=2500)
    EF._constante_data(brillo.data)
    cam = camara((0, -0.5, 1.0), (0, 3.4, 1.0), lente=30)
    camara_movimiento(cam, 0, N, (0, -0.2, 1.0), (0.2, -2.5, 1.6), (0, 3.4, 1.0), (0, 20, 3.5))
    temblor_camara(cam, 0.01, escala=20)


PLANOS = dict(ET.PLANOS)
PLANOS.update({
    "entra": plano_entra, "fotos": plano_fotos, "amigos": plano_amigos, "cajita": plano_cajita,
    "pasillo": plano_pasillo, "mesa": plano_mesa, "sabas": plano_sabas,
    "sonrisa": plano_sonrisa, "sabas_habla": plano_sabas_habla, "beto_grita": plano_beto_grita,
    "sabas_rie": plano_sabas_rie, "vacios": plano_vacios, "boleto": plano_boleto, "reloj": plano_reloj,
    "beto_mira": plano_beto_mira, "marionetas": plano_marionetas, "descubre": plano_descubre,
    "no_toques": plano_no_toques, "rompe": plano_rompe, "despiertan": plano_despiertan,
    "furia": plano_furia, "corran": plano_corran,
    "huida": plano_huida, "luces": plano_luces, "amanecer": plano_amanecer,
    "viejo_espera": plano_viejo_espera, "viejo_habla": plano_viejo_habla, "desaparece": plano_desaparece,
    "mano": plano_mano, "cierre": plano_cierre,
})


def _main():
    import json
    argv = sys.argv[sys.argv.index("--") + 1:]
    plan = json.load(open(argv[0], encoding="utf-8"))
    ET.TOMA.clear()
    ET.TOMA.update(plan["tomas"][int(argv[1])])
    EL.PLANOS.clear()
    EL.PLANOS.update(PLANOS)
    EL.main()


if __name__ == "__main__":
    _main()
