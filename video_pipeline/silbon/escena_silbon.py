# -*- coding: utf-8 -*-
"""
escena_silbon.py — leyenda venezolana de El Silbón, corto vertical de 50 s en Blender (EEVEE).
Mismos personajes que el corto del cementerio: muñecos de cápsula con brazos y piernas de palito,
cabeza redonda y cara dibujada en 2D (tex/cara_*.png, de texturas_silbon.py).
El llano de noche (luna, palmas, pasto alto, rancho) está en entorno_silbon.py.

    blender -b --python escena_silbon.py -- PLANO N SALIDA [ancho alto muestras] [frame_prueba]
"""
import math
import os
import random
import sys

import bpy
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
for sub in ("blender3d", "tormenta", "pedro"):
    sys.path.insert(0, os.path.join(AQUI, "..", sub))
import kit3d as K  # noqa: E402
import escena_tormenta as T  # noqa: E402
import entorno_silbon as E  # noqa: E402

FPS = 30
TEX = os.path.join(AQUI, "tex")


# ---------------------------------------------------------------------------
# muñecos (estilo de la niña del cementerio)
# ---------------------------------------------------------------------------
def sombrero(padre, z, ala=0.36, color=(0.42, 0.33, 0.18), inclina=0.0, nombre="sombrero"):
    mp = K.mat_textura("paja_" + nombre, tuple(c * 0.6 for c in color), color, escala=60, bump=0.6, rough=0.85,
                       detalle=4)
    mc = K.mat("cinta_" + nombre, (0.05, 0.03, 0.02), rough=0.6, coat=0)
    raiz = K.vacio(nombre, (0, 0, z), padre)
    raiz.rotation_euler = (inclina, 0, 0)
    K.cilindro("ala", (0, 0, 0), ala, 0.018, mp, padre=raiz, borde=0.004, seg=40)
    K.cilindro("copa", (0, 0, 0.08), 0.19, 0.16, mp, padre=raiz, borde=0.006, seg=32, radio2=0.16)
    K.cilindro("cinta", (0, 0, 0.025), 0.188, 0.035, mc, padre=raiz, borde=0, seg=32)
    return raiz


def muneco(nombre, pos, rot_z=0.0, piel=(0.3, 0.13, 0.06), camisa=(0.66, 0.6, 0.45), pantalon=(0.25, 0.2, 0.14),
           zapatos=(0.04, 0.025, 0.02), pelo=(0.04, 0.025, 0.02), caras="joven", cara="normal", alto=1.0,
           flaco=1.0, ala=0.36, color_sombrero=(0.42, 0.33, 0.18), con_sombrero=True, inclina=0.0):
    """Muñeco adulto: piernas y brazos de palito, cuerpo en cápsula, cabeza redonda con cara 2D."""
    P = {"nombre": nombre}
    raiz = K.vacio(nombre, pos)
    raiz.rotation_euler = (0, 0, rot_z)
    P["raiz"], P["pos"] = raiz, tuple(pos)
    m_piel = K.mat("piel_" + nombre, piel, rough=0.7, coat=0.05)
    m_cam = K.mat("camisa_" + nombre, camisa, rough=0.85, coat=0.0)
    m_pan = K.mat("pantalon_" + nombre, pantalon, rough=0.85, coat=0.0)
    m_zap = K.mat("zapatos_" + nombre, zapatos, rough=0.6, coat=0)
    m_pelo = K.mat("pelo_" + nombre, pelo, rough=0.6, coat=0.1)
    cuerpo = K.vacio("cuerpo", (0, 0, 0), raiz)
    P["cuerpo"] = cuerpo
    cad = 0.5 * alto                 # cadera
    r = 0.2 * flaco                  # radio del torso
    tor = 0.5 * alto                 # alto del torso
    P["cadera"], P["torso"] = cad, tor
    for lado, sx in (("i", -1), ("d", 1)):
        piv = K.vacio("pierna_" + lado, (sx * 0.075 * flaco, 0, cad), cuerpo)
        P["pierna_" + lado] = piv
        K.cilindro("pierna", (0, 0, -cad / 2), 0.03, cad, m_pan, padre=piv, borde=0.006, seg=10)
        K.esfera("pie", (0, -0.035, -cad + 0.015), 0.045, m_zap, escala=(1, 1.7, 0.6), padre=piv, borde=0.006,
                 seg=12)
    K.cilindro("camisa", (0, 0, cad + tor / 2), r, tor, m_cam, padre=cuerpo, borde=0.018, seg=40)
    K.esfera("hombros", (0, 0, cad + tor), r, m_cam, escala=(1, 1, 0.55), padre=cuerpo, borde=0.018, seg=40)
    K.esfera("cadera", (0, 0, cad + 0.02), r * 1.005, m_pan, escala=(1, 1, 0.3), padre=cuerpo, borde=0.018,
             seg=40)
    K.cilindro("cinto", (0, 0, cad + 0.09), r * 1.01, 0.06, m_pan, padre=cuerpo, borde=0.006, seg=40)
    larg = 0.42 * alto
    P["largo_brazo"] = larg
    for lado, sx in (("i", -1), ("d", 1)):
        piv = K.vacio("brazo_" + lado, (sx * (r + 0.015), 0, cad + tor - 0.03), cuerpo)
        P["brazo_" + lado] = piv
        K.cilindro("brazo", (0, 0, -larg / 2), 0.024, larg, m_cam, padre=piv, borde=0.005, seg=8)
        P["mano_" + lado] = K.esfera("mano", (0, 0, -larg - 0.02), 0.042, m_piel, padre=piv, borde=0.008, seg=12)
    P["reposo"] = {"brazo_i": (0, 0.12, 0), "brazo_d": (0, -0.12, 0)}
    for k, v in P["reposo"].items():
        P[k].rotation_euler = v
    cab = K.vacio("cabeza", (0, 0, cad + tor + 0.3), cuerpo)
    P["cabeza"] = cab
    K.esfera("craneo", (0, 0, 0), 0.25, m_piel, escala=(1, 0.86, 0.95), padre=cab, borde=0.02, seg=48)
    pel = K.esfera("pelo", (0, 0.03, 0.05), 0.253, m_pelo, escala=(1.0, 0.86, 0.9), padre=cab, borde=0, seg=48)
    bis = pel.modifiers.new("corte", "BOOLEAN")
    corte = K.caja("corte_cara", (0, -0.21, -0.04), (0.62, 0.31, 0.38), None, padre=cab, borde=0, bisel=0)
    corte.hide_render = True
    corte.hide_viewport = True
    bis.object = corte
    bis.operation = "DIFFERENCE"
    if con_sombrero:
        P["sombrero"] = sombrero(cab, 0.17, ala=ala, color=color_sombrero, inclina=inclina, nombre="sb_" + nombre)
    P["caras"] = {}
    for c in ("normal", "parpadeo", "enojado", "miedo", "grito", "triste", "feliz"):
        ruta = os.path.join(TEX, "cara_%s_%s.png" % (caras, c))
        if not os.path.exists(ruta):
            continue
        mc = K.mat_imagen(ruta, rough=0.7)
        o = K.plano("cara_" + c, (0, -0.221, -0.01), (0.44, 0.44), mc, rot=(math.pi / 2, 0, 0), padre=cab)
        sd = o.modifiers.new("sub", "SUBSURF")
        sd.levels = 2
        sd.subdivision_type = "SIMPLE"
        cv = o.modifiers.new("curva", "SIMPLE_DEFORM")
        cv.deform_method = "BEND"
        cv.angle = 0.9
        cv.deform_axis = "Z"
        o.hide_render = c != cara
        P["caras"][c] = o
    return P


def poner_cara(P, nombre, f):
    for n, o in P["caras"].items():
        o.hide_render = n != nombre
        o.hide_viewport = o.hide_render
        o.keyframe_insert("hide_render", frame=f)
    for o in P["caras"].values():
        fc = o.animation_data.action.fcurves.find("hide_render")
        for k in fc.keyframe_points:
            k.interpolation = "CONSTANT"


def parpadeos(P, base, frames, N):
    poner_cara(P, base, 0)
    for f in frames:
        if f + 4 < N:
            poner_cara(P, "parpadeo", f)
            poner_cara(P, base, f + 4)


def pose(P, f, **piezas):
    """pose(P, f, brazo_d=(x,y,z), cabeza=(..), cuerpo=(..), baja=metros). Brazos: X- adelante, X+ atrás."""
    baja = piezas.pop("baja", None)
    if baja is not None:
        x, y, z = P["pos"]
        K.clave(P["raiz"], f, location=(x, y, z - baja))
    for k, v in piezas.items():
        K.clave(P[k], f, rotation_euler=v)


def reposo(P, f):
    pose(P, f, brazo_i=P["reposo"]["brazo_i"], brazo_d=P["reposo"]["brazo_d"], pierna_i=(0, 0, 0),
         pierna_d=(0, 0, 0), cabeza=(0, 0, 0), cuerpo=(0, 0, 0))


def caminar(P, f0, f1, desde, hacia, paso=10, brazos=True, fijos=None):
    """Caminata del cementerio (saltito, piernas y brazos alternos); fijos={'brazo_d': (x,y,z)} no se mueven."""
    raiz = P["raiz"]
    fijos = fijos or {}
    for f in range(f0, f1 + 1, 3):
        k = (f - f0) / max(1, f1 - f0)
        p = Vector(desde).lerp(Vector(hacia), k)
        fase = (f - f0) / paso * math.pi
        K.clave(raiz, f, location=(p.x, p.y, p.z + abs(math.sin(fase)) * 0.035))
        K.clave(P["cuerpo"], f, rotation_euler=(0, math.sin(fase) * 0.05, 0))
        K.clave(P["pierna_i"], f, rotation_euler=(math.sin(fase) * 0.45, 0, 0))
        K.clave(P["pierna_d"], f, rotation_euler=(-math.sin(fase) * 0.45, 0, 0))
        for b, s in (("brazo_i", -1), ("brazo_d", 1)):
            if b in fijos:
                K.clave(P[b], f, rotation_euler=fijos[b])
            elif brazos:
                K.clave(P[b], f, rotation_euler=(s * math.sin(fase) * 0.35, P["reposo"][b][1], 0))


def todo(P):
    res, pila = [P["raiz"]], list(P["raiz"].children)
    while pila:
        o = pila.pop()
        res.append(o)
        pila += list(o.children)
    return res


# --- los personajes -------------------------------------------------------
def joven(pos, rot_z=0.0, cara="normal", sombrero_si=True):
    return muneco("joven", pos, rot_z, piel=(0.3, 0.14, 0.07), camisa=(0.7, 0.66, 0.55), pantalon=(0.3, 0.24, 0.15),
                  caras="joven", cara=cara, con_sombrero=sombrero_si)


def padre(pos, rot_z=0.0, cara="normal"):
    return muneco("padre", pos, rot_z, piel=(0.28, 0.13, 0.065), camisa=(0.42, 0.45, 0.5),
                  pantalon=(0.18, 0.16, 0.13), pelo=(0.1, 0.09, 0.08), caras="padre", cara=cara,
                  color_sombrero=(0.33, 0.26, 0.15), flaco=1.08)


def abuelo(pos, rot_z=0.0, cara="normal"):
    return muneco("abuelo", pos, rot_z, piel=(0.27, 0.13, 0.07), camisa=(0.6, 0.58, 0.52),
                  pantalon=(0.22, 0.2, 0.17), pelo=(0.75, 0.74, 0.7), caras="abuelo", cara=cara,
                  con_sombrero=False, alto=0.95)


def viajero(pos, rot_z=0.0, cara="normal"):
    P = muneco("viajero", pos, rot_z, piel=(0.32, 0.15, 0.08), camisa=(0.25, 0.32, 0.45),
               pantalon=(0.14, 0.14, 0.17), caras="viajero", cara=cara, color_sombrero=(0.48, 0.38, 0.22))
    P["farol"], P["luz"] = farol(P["mano_d"])
    return P


CARGA = (2.75, 0.0, 0.25)    # brazo derecho por encima del hombro, agarrando el saco a la espalda


def silbon(pos, rot_z=0.0, con_saco=True):
    """El Silbón: altísimo y flaco, ropa oscura y rota, sombrerote caído, ojos hundidos, saco de huesos."""
    P = muneco("silbon", pos, rot_z, piel=(0.34, 0.29, 0.25), camisa=(0.1, 0.09, 0.075), pantalon=(0.07, 0.06, 0.05),
               zapatos=(0.02, 0.015, 0.01), pelo=(0.01, 0.01, 0.01), caras="silbon", cara="normal", alto=1.6,
               flaco=0.72, ala=0.5, color_sombrero=(0.2, 0.15, 0.09), inclina=0.25)
    m = bpy.data.materials["camisa_silbon"]
    for i in range(7):     # jirones de la camisa
        a = i / 7 * 2 * math.pi
        K.caja("jiron", (0.15 * math.sin(a), 0.15 * math.cos(a), P["cadera"] + 0.02), (0.06, 0.012, 0.16), m,
               rot=(0.15, 0, -a), padre=P["cuerpo"], borde=0, bisel=0)
    if con_saco:
        P["saco"] = saco(P)
    reposo(P, 0)
    if con_saco:
        pose(P, 0, brazo_d=CARGA)
    return P


def saco(P):
    mt = K.mat_textura("arpillera", (0.17, 0.13, 0.08), (0.32, 0.25, 0.15), escala=90, bump=0.9, rough=0.95,
                       detalle=3)
    mh = K.mat_textura("hueso", (0.55, 0.5, 0.4), (0.8, 0.75, 0.62), escala=8, bump=0.3, rough=0.6)
    top = P["cadera"] + P["torso"]
    raiz = K.vacio("saco", (0.1, 0.27, top - 0.18), P["cuerpo"])
    s = K.esfera("bolsa", (0, 0, 0), 0.24, mt, escala=(1.0, 0.85, 1.4), padre=raiz, borde=0, seg=24)
    d = s.modifiers.new("arrugas", "DISPLACE")
    tx = bpy.data.textures.new("arrugas", "CLOUDS")
    tx.noise_scale = 0.08
    d.texture = tx
    d.strength = 0.05
    K.cilindro("boca", (0, -0.02, 0.36), 0.07, 0.14, mt, padre=raiz, borde=0, seg=12, radio2=0.045)
    for i, (dx, dz, a, b) in enumerate(((0.06, 0.42, 0.3, 0.25), (-0.05, 0.44, -0.35, -0.15), (0.0, 0.46, 0.1, -0.4))):
        K.cilindro("hueso%d" % i, (dx, -0.02, dz), 0.016, 0.26, mh, rot=(a, b, 0), padre=raiz, borde=0, seg=8)
        K.esfera("nudo%d" % i, (dx + 0.13 * math.sin(b), -0.02 - 0.13 * math.sin(a), dz + 0.12), 0.028, mh,
                 padre=raiz, borde=0, seg=10)
    return raiz


def farol(mano):
    """Farol de kerosén colgando de la mano, con su luz (cuelga siempre vertical)."""
    mm = K.mat("lata", (0.12, 0.1, 0.07), rough=0.4, coat=0.2)
    raiz = K.vacio("farol", (0, 0, 0))
    K.cilindro("asa", (0, 0, 0.0), 0.004, 0.08, mm, padre=raiz, borde=0, seg=6)
    K.cilindro("tapa", (0, 0, -0.06), 0.05, 0.04, mm, padre=raiz, borde=0, seg=16, radio2=0.02)
    vid = K.mat_emision("llama", (1.0, 0.6, 0.25), 8.0)
    K.cilindro("vidrio", (0, 0, -0.14), 0.045, 0.11, vid, padre=raiz, borde=0, seg=16)
    K.cilindro("base", (0, 0, -0.21), 0.06, 0.03, mm, padre=raiz, borde=0, seg=16)
    l = K.luz("POINT", (0, 0, 0), 25, (1.0, 0.6, 0.28), radio=0.05)
    l.parent = raiz
    l.location = (0, 0, -0.14)
    c = raiz.constraints.new("COPY_LOCATION")
    c.target = mano
    return raiz, l


def latigo(mano, largo=1.1):
    cu = bpy.data.curves.new("latigo", "CURVE")
    cu.dimensions = "3D"
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(2)
    for bp, co in zip(sp.bezier_points, ((0, 0, 0), (0.1, -0.2, -largo * 0.45), (0.05, -0.05, -largo))):
        bp.co = co
        bp.handle_left_type = bp.handle_right_type = "AUTO"
    cu.bevel_depth = 0.008
    o = bpy.data.objects.new("latigo", cu)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(K.mat("cuero", (0.06, 0.035, 0.02), rough=0.5))
    o.parent = mano.parent
    o.location = mano.location
    return o


def relleno(pos, objetivo, energia=40, color=(0.6, 0.7, 1.0), radio=2.0):
    l = K.luz("AREA", pos, energia, color, radio=radio)
    K.apuntar(l, objetivo)
    return l


# ---------------------------------------------------------------------------
# planos
# ---------------------------------------------------------------------------
def plano_llano(N):
    """Gancho: el llano de noche, luna, palmas y una casita lejana con la ventana encendida."""
    E.cielo_noche(1.0)
    E.luna((-30, 170, 26), radio=5, luz=1.1)
    E.llano(n_pasto=1400, zona=(-7, -6, 7, 16))
    E.rancho((6, 34, 0), rot=0.4)
    cam = K.camara((0.3, -6, 0.55), (0, 20, 2.2), lente=28, fstop=8)
    E.empuje(cam, 0, N - 1, (0.3, -6, 0.55), (0.1, -2.5, 0.8), (0, 20, 2.2), (0, 20, 2.6))
    K.temblor_camara(cam, 0.006, 40)


def plano_silueta(N):
    """El Silbón camina por el horizonte, recortado contra una luna enorme."""
    E.cielo_noche(0.8)
    E.luna((-0.5, 190, 7.0), radio=11, luz=0.8, niebla=0.0)
    K.niebla(0.006, (0.3, 0.38, 0.6), fin=60)
    E.llano(n_pasto=500, zona=(-4, -6, 4, 2), palmas=((-9, 40), (12, 60)))
    S = silbon((-2.5, 40, 0), rot_z=math.pi / 2)
    caminar(S, 0, N - 1, (-3.5, 40, 0), (1.5, 40, 0), paso=16, fijos={"brazo_d": CARGA})
    cam = K.camara((0, -8, 0.7), (0, 40, 2.4), lente=120, fstop=16)
    E.empuje(cam, 0, N - 1, (0, -8, 0.7), (0, -6, 0.7), (0, 40, 2.4), (0, 40, 2.5))


def plano_joven(N):
    """Atardecer en el corral: el joven llanero, con rabia, golpea el poste de la cerca."""
    import escena_pedro as EP
    EP.cielo_atardecer(1.0, bajo=(1.0, 0.45, 0.12), alto=(0.35, 0.2, 0.25))
    E.llano(n_pasto=500, zona=(-5, 0.3, 5, 8), palmas=((-8, 18), (10, 30)))
    T.cerca(-4, 0.8, 4, 0.8, n=6)
    P = joven((0.2, 0, 0), rot_z=-0.35, cara="enojado")
    poner_cara(P, "enojado", 0)
    poner_cara(P, "parpadeo", 20)
    poner_cara(P, "enojado", 24)
    poner_cara(P, "grito", 56)
    poner_cara(P, "enojado", 80)
    reposo(P, 0)
    pose(P, 30, cabeza=(0.15, 0, -0.1), cuerpo=(0, 0, 0.05))
    pose(P, 50, brazo_d=(-2.6, -0.1, 0), cabeza=(0.0, 0, 0.1), cuerpo=(0, 0, 0.15))
    pose(P, 60, brazo_d=(-0.9, -0.3, 0), cabeza=(0.2, 0, 0.1), cuerpo=(0.15, 0, 0.2))
    pose(P, N - 1, brazo_d=(-0.6, -0.2, 0), cabeza=(0.1, 0, -0.1), cuerpo=(0.1, 0, 0.05))
    relleno((-2.5, -2.5, 2.5), (0.2, 0, 1.2), 60, (1.0, 0.7, 0.45))
    cam = K.camara((-0.6, -3.0, 1.35), (0.2, 0, 1.15), lente=38, fstop=2.8)
    E.empuje(cam, 0, N - 1, (-0.6, -3.1, 1.35), (-0.45, -2.3, 1.35), (0.2, 0, 1.15), (0.2, 0, 1.2))
    K.temblor_camara(cam, 0.006, 30)


def plano_pelea(N):
    """De noche, frente a la casa: el hijo se le viene encima al padre, que levanta el farol."""
    E.cielo_noche(0.9)
    sol = E.luna((40, 150, 30), radio=4, luz=0.6)
    E.llano(n_pasto=300, zona=(-6, -2, 6, 1.5), palmas=((-7, 14),))
    E.rancho((0.6, 4.6, 0), rot=0.0)
    Pa = padre((0.45, 1.4, 0), rot_z=-math.pi / 2 + 0.35, cara="normal")
    reposo(Pa, 0)
    pose(Pa, 0, brazo_d=(-0.4, -0.12, 0))
    farol(Pa["mano_d"])
    P = joven((-1.4, 1.4, 0), rot_z=math.pi / 2 - 0.35, cara="enojado")
    caminar(P, 0, 44, (-1.7, 1.4, 0), (-0.3, 1.4, 0), paso=8)
    pose(P, 52, brazo_i=(-1.5, 0, 0), brazo_d=(-1.5, 0, 0), cuerpo=(0.2, 0, 0), cabeza=(0, 0, 0))
    poner_cara(P, "enojado", 0)
    poner_cara(P, "grito", 48)
    poner_cara(Pa, "normal", 0)
    poner_cara(Pa, "miedo", 40)
    pose(Pa, 36, brazo_d=(-0.4, -0.12, 0), brazo_i=(0, 0.12, 0), cuerpo=(0, 0, 0))
    pose(Pa, 56, brazo_d=(-1.2, -0.12, 0), brazo_i=(-1.6, 0.3, 0), cuerpo=(-0.2, 0, 0))
    pose(Pa, N - 1, brazo_d=(-1.3, -0.12, 0), brazo_i=(-1.7, 0.3, 0), cuerpo=(-0.25, 0, 0))
    relleno((0, -3, 3), (0, 1.4, 1.0), 25)
    cam = K.camara((0.0, -2.3, 1.15), (0.0, 1.4, 1.1), lente=30, fstop=4)
    E.empuje(cam, 0, N - 1, (0.05, -2.5, 1.15), (0.0, -1.8, 1.2), (0.0, 1.4, 1.1), (0.0, 1.4, 1.15))
    E.relampagos(sol, bpy.context.scene.world.node_tree.nodes["Background"], (N - 14,), base_bg=0.9, base_sol=0.6)
    K.temblor_camara(cam, 0.01, 25)


def plano_farol(N):
    """El farol cae al suelo, rueda y la llama tiembla; el sombrero del padre cae al lado."""
    E.cielo_noche(0.9)
    E.luna((40, 150, 30), radio=4, luz=0.5)
    E.suelo_llano()
    E.pasto((-3, 0.5, 3, 4), 500, alto=(0.15, 0.45))
    E.rancho((0.5, 7, 0), rot=0.0)
    raiz, l = farol(K.vacio("nada", (0, 0, 0)))
    raiz.constraints.clear()
    K.clave(raiz, 0, location=(0.1, 0.4, 1.1), rotation_euler=(0.2, 0, 0))
    K.clave(raiz, 14, location=(0.05, 0.25, 0.27), rotation_euler=(0.9, 0.2, 0))
    K.clave(raiz, 18, location=(0.0, 0.2, 0.25), rotation_euler=(1.3, 0.3, 0))
    K.clave(raiz, 26, location=(-0.1, 0.1, 0.12), rotation_euler=(math.pi / 2, 0.3, 0.4))
    K.clave(raiz, N - 1, location=(-0.14, 0.08, 0.12), rotation_euler=(math.pi / 2, 0.3, 0.5))
    random.seed(3)
    for f in range(0, N, 3):
        l.data.energy = 30 * random.uniform(0.6, 1.1) * (1 if f < 26 else max(0.25, 1 - (f - 26) / 70))
        l.data.keyframe_insert("energy", frame=f)
    sb = sombrero(None, 0, color=(0.33, 0.26, 0.15), nombre="sb_suelto")
    K.clave(sb, 0, location=(0.6, 0.6, 1.6), rotation_euler=(0.3, 0.4, 0))
    K.clave(sb, 24, location=(0.5, 0.35, 0.02), rotation_euler=(0.05, 0.1, 0.6))
    K.clave(sb, N - 1, location=(0.5, 0.35, 0.02), rotation_euler=(0.05, 0.1, 0.7))
    P = joven((-0.35, 1.1, 0), rot_z=math.pi * 0.95, sombrero_si=False)
    reposo(P, 0)
    cam = K.camara((0.25, -1.3, 0.22), (0, 0.3, 0.15), lente=30, fstop=2.0)
    E.empuje(cam, 0, N - 1, (0.25, -1.35, 0.22), (0.15, -0.95, 0.2), (0, 0.3, 0.15), (-0.1, 0.2, 0.1))


def plano_arbol(N):
    """Tormenta: el abuelo amarró al joven a un árbol y lo azota con el látigo."""
    T.luz_tormenta(N, rayos=(30, 70, 104))
    E.llano(n_pasto=500, zona=(-5, -2, 5, 6), palmas=((-9, 20), (12, 26)))
    T.arbol((0, 1.0, 0), alto=6.0, radio=2.6, semilla=3)
    P = joven((0, 0.6, 0), rot_z=0.0, cara="miedo", sombrero_si=False)
    pose(P, 0, brazo_i=(0.5, 0.3, 0), brazo_d=(0.5, -0.3, 0))
    for f in range(0, N, 10):
        pose(P, f, cabeza=(0.2 + 0.12 * math.sin(f * 0.35), 0, 0.2 * math.sin(f * 0.21)))
    poner_cara(P, "miedo", 0)
    poner_cara(P, "grito", 64)
    poner_cara(P, "miedo", 76)
    mc = K.mat_textura("soga", (0.25, 0.2, 0.12), (0.42, 0.35, 0.22), escala=40, bump=0.6)
    for z in (0.75, 0.95):
        K.toro("soga", (0, 0.8, z), 0.3, 0.02, mc, escala=(1.0, 0.85, 1))
    A = abuelo((1.0, -0.4, 0), rot_z=0.6, cara="enojado")
    reposo(A, 0)
    for f in (0, 34, 74):
        pose(A, f + 2, brazo_d=(-3.0, -0.1, 0), cuerpo=(-0.1, 0, 0))
        pose(A, f + 26, brazo_d=(-3.0, -0.1, 0), cuerpo=(-0.1, 0, 0))
        pose(A, f + 32, brazo_d=(-0.8, -0.2, 0), cuerpo=(0.15, 0, 0))
    pose(A, N - 1, brazo_d=(-0.8, -0.2, 0), cuerpo=(0.15, 0, 0))
    latigo(A["mano_d"])
    relleno((-2, -3, 3), (0.4, 0.2, 1.0), 50)
    cam = K.camara((-0.9, -3.4, 1.3), (0.5, 0.1, 1.0), lente=26, fstop=4)
    E.empuje(cam, 0, N - 1, (-1.0, -3.6, 1.3), (-0.6, -2.8, 1.25), (0.5, 0.1, 1.0), (0.5, 0.1, 1.05))
    K.temblor_camara(cam, 0.012, 25)


def plano_maldicion(N):
    """El abuelo lo señala y lo maldice; contrapicado, relámpagos y viento."""
    T.luz_tormenta(N, rayos=(40, 100, 128))
    E.llano(n_pasto=300, zona=(-4, -1, 4, 6), palmas=((-6, 12), (9, 20)))
    T.arbol((-2.5, 3, 0), alto=6.0, radio=2.6, semilla=3)
    A = abuelo((0, 0, 0), rot_z=0.0, cara="enojado")
    reposo(A, 0)
    pose(A, 24, brazo_d=(-1.45, -0.3, 0), cuerpo=(0.12, 0, 0), cabeza=(0.1, 0, 0))
    pose(A, N - 1, brazo_d=(-1.55, -0.3, 0), cuerpo=(0.15, 0, 0), cabeza=(0.12, 0, 0))
    poner_cara(A, "enojado", 0)
    poner_cara(A, "grito", 30)
    poner_cara(A, "enojado", 70)
    poner_cara(A, "grito", 95)
    relleno((0.8, -1.6, 0.3), (0, 0, 1.2), 45, (1.0, 0.6, 0.3), radio=0.8)
    relleno((-1.5, 1.5, 2.8), (0, 0, 1.2), 60, radio=1.5)
    cam = K.camara((-1.0, -2.0, 0.9), (-0.1, 0, 1.15), lente=30, fstop=2.8)
    E.empuje(cam, 0, N - 1, (-1.1, -2.2, 0.85), (-0.7, -1.5, 0.95), (-0.1, 0, 1.15), (-0.05, 0, 1.2))
    K.temblor_camara(cam, 0.01, 25)


def plano_vaga(N):
    """Desde los pies a la cabeza: el Silbón camina hacia la cámara por la sabana. «Flaco. Altísimo.»"""
    E.cielo_noche(1.0)
    E.luna((-20, 160, 40), radio=6, luz=1.0)
    E.llano(n_pasto=1000, zona=(-6, 0.5, 6, 14))
    S = silbon((0, 6, 0), rot_z=0.0)
    caminar(S, 0, N - 1, (0, 6.5, 0), (0, 3.2, 0), paso=16, fijos={"brazo_d": CARGA})
    relleno((2, -1, 4), (0, 4.5, 1.5), 50, radio=3)
    relleno((-1, 9, 3), (0, 4.5, 1.8), 80)
    cam = K.camara((0.2, -1.0, 0.25), (0, 5, 0.5), lente=30, fstop=4)
    E.empuje(cam, 0, N - 1, (0.2, -1.0, 0.25), (0.15, -1.2, 0.35), (0, 5.5, 0.4), (0, 3.6, 2.4))


def plano_saco(N):
    """De lado: el saco de huesos al hombro, el sombrero caído y los ojos hundidos; camina y silba."""
    E.cielo_noche(1.0)
    E.luna((-60, 120, 30), radio=6, luz=1.0)
    E.llano(n_pasto=900, zona=(-6, -0.5, 6, 8), palmas=((-5, 16), (8, 26)))
    S = silbon((0, 1.5, 0), rot_z=math.pi / 2 - 0.45)
    caminar(S, 0, N - 1, (-1.2, 1.5, 0), (0.6, 1.5, 0), paso=16, fijos={"brazo_d": CARGA})
    relleno((-2, -1, 4), (0, 1.5, 1.8), 60, radio=2.5)
    relleno((1, 4, 3), (0, 1.5, 1.9), 90)
    cam = K.camara((-0.9, -1.5, 1.7), (-0.6, 1.5, 1.75), lente=34, fstop=2.8)
    E.empuje(cam, 0, N - 1, (-1.0, -1.5, 1.7), (0.5, -1.5, 1.75), (-0.7, 1.5, 1.8), (0.45, 1.5, 1.8))


def plano_cerca(N):
    """Un viajero con su farol se detiene en el camino y escucha; muy lejos, la silueta del Silbón."""
    E.cielo_noche(1.0)
    E.luna((30, 170, 22), radio=5, luz=0.9)
    E.llano(n_pasto=900, zona=(-6, -1, 6, 14), palmas=((-6, 12), (9, 24)))
    E.camino()
    V = viajero((0, 1.2, 0), rot_z=0.0)
    caminar(V, 0, 40, (0, 2.2, 0), (0, 1.2, 0), paso=9, fijos={"brazo_d": (-0.35, -0.12, 0)})
    pose(V, 52, cabeza=(0, 0, 0.5), brazo_i=(0, 0.12, 0), pierna_i=(0, 0, 0), pierna_d=(0, 0, 0),
         cuerpo=(0, 0, 0))
    pose(V, N - 1, cabeza=(0, 0, 0.8))
    parpadeos(V, "normal", [20], N)
    poner_cara(V, "miedo", 56)
    S = silbon((-6, 42, 0), rot_z=math.pi / 2)
    caminar(S, 0, N - 1, (-6, 42, 0), (-4.5, 42, 0), paso=16, fijos={"brazo_d": CARGA})
    relleno((1.5, -2, 3), (0, 1.2, 1.1), 30)
    cam = K.camara((0.5, -2.2, 1.35), (-0.5, 10, 1.3), lente=32, fstop=5.6)
    E.empuje(cam, 0, N - 1, (0.6, -2.4, 1.35), (0.45, -1.6, 1.4), (-0.4, 10, 1.3), (-0.6, 10, 1.4))
    K.temblor_camara(cam, 0.006, 30)


def plano_lejos(N):
    """El viajero mira hacia el horizonte... y el Silbón aparece justo detrás de él."""
    E.cielo_noche(1.0)
    sol = E.luna((30, 170, 22), radio=5, luz=0.9)
    E.llano(n_pasto=900, zona=(-6, -0.5, 6, 14), palmas=((-6, 12), (9, 24)))
    E.camino()
    V = viajero((0, 0, 0), rot_z=0.0, cara="miedo")
    reposo(V, 0)
    pose(V, 0, brazo_d=(-0.35, -0.12, 0), cabeza=(0, 0, 0.8))
    pose(V, 40, cabeza=(-0.05, 0, 0.95))
    pose(V, 64, cabeza=(0, 0, 0.9))
    pose(V, 74, cabeza=(0.05, 0, 0.1), cuerpo=(-0.05, 0, 0))
    pose(V, N - 1, cabeza=(0.1, 0, 0.0), cuerpo=(-0.08, 0, 0))
    F = 67  # «está a tu lado»
    poner_cara(V, "miedo", 0)
    poner_cara(V, "grito", F + 4)
    S = silbon((0.4, 0.9, 0), rot_z=0.15)
    pose(S, 0, cabeza=(0.3, 0, 0))
    E.mostrar(todo(S), F, True)
    relleno((1.0, -2.0, 2.6), (0, 0, 1.2), 14, radio=1.5)
    relleno((0.8, 2.6, 2.8), (0.4, 0.9, 1.8), 70, radio=1.0)
    rel = K.luz("POINT", (0.3, 0.5, 3.4), 0, (0.7, 0.8, 1.0), radio=0.5)
    for f, e in ((F - 1, 0), (F, 400), (F + 2, 120), (F + 5, 40), (N - 1, 30)):
        rel.data.energy = e
        rel.data.keyframe_insert("energy", frame=f)
    E.relampagos(sol, bpy.context.scene.world.node_tree.nodes["Background"], (F,), base_bg=1.0, base_sol=0.9)
    cam = K.camara((0.15, -1.3, 1.3), (0.1, 0, 1.35), lente=34, fstop=2.8)
    E.empuje(cam, 0, F - 1, (0.15, -1.35, 1.3), (0.13, -1.15, 1.32), (0.1, 0, 1.35), (0.1, 0, 1.37))
    K.clave(cam, F + 6, location=(0.2, -2.3, 1.5))
    K.clave(cam, N - 1, location=(0.22, -2.45, 1.52))
    foco = bpy.data.objects[cam["foco"]]
    K.clave(foco, F, location=(0.1, 0, 1.37))
    K.clave(foco, F + 6, location=(0.3, 0.6, 1.7))
    K.temblor_camara(cam, 0.008, 25)


def _casa_noche(luz=True):
    E.cielo_noche(1.0)
    sol = E.luna((-50, 150, 30), radio=5, luz=0.9)
    E.llano(n_pasto=700, zona=(-6, -6, 6, 1), palmas=((-7, 6), (8, 10)))
    casa = E.rancho((0, 2.0, 0), rot=0.0, luz=luz)
    return sol, casa


SX, SY = -0.1, -0.75   # el Silbón, contra la pared blanca entre la puerta y la ventana
SENTADO = 0.8          # cuánto baja al sentarse en el suelo (largo de la pierna)


def sentado(S, f, brazo=None):
    pose(S, f, pierna_i=(-1.5, 0, 0.1), pierna_d=(-1.5, 0, -0.1), cuerpo=(0.25, 0, 0), cabeza=(0.35, 0, 0),
         brazo_i=brazo or (-1.0, 0.1, 0), brazo_d=CARGA, baja=SENTADO)


def plano_casa(N):
    """El Silbón, sentado frente a la casa, cuenta los huesos uno por uno (silueta contra la pared)."""
    _casa_noche()
    E.huesos_suelo((SX - 0.05, SY - 0.75))
    S = silbon((SX, SY, 0), rot_z=-0.35)
    for f in range(0, N, 16):
        k = (f // 16) % 2
        sentado(S, f, brazo=(-1.0 - 0.3 * k, 0.1 + 0.4 * k, 0))
    relleno((1.5, -4, 3), (SX, SY, 0.6), 30, radio=2.5)
    cam = K.camara((1.4, -4.3, 0.9), (SX, SY, 0.75), lente=30, fstop=4)
    E.empuje(cam, 0, N - 1, (1.6, -4.6, 0.9), (0.9, -3.1, 0.8), (SX, SY, 0.75), (SX, SY - 0.2, 0.65))
    K.temblor_camara(cam, 0.006, 30)


def plano_nadie(N):
    """Nadie lo escucha: la luz de la ventana se apaga y el Silbón se levanta frente a la casa."""
    sol, casa = _casa_noche()
    E.huesos_suelo((SX - 0.05, SY - 0.75))
    S = silbon((SX, SY, 0), rot_z=-0.35)
    sentado(S, 0)
    sentado(S, 30)
    reposo(S, 62)
    pose(S, 62, brazo_d=CARGA, cabeza=(0.1, 0, 0.3), baja=0.0)
    pose(S, N - 1, brazo_d=CARGA, cabeza=(0.1, 0, 0.4), baja=0.0)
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
    relleno((1.5, -4, 3), (SX, SY, 1.0), 40, radio=2.5)
    cam = K.camara((-2.6, -5.0, 0.6), (SX, SY, 1.2), lente=28, fstop=5.6)
    E.empuje(cam, 0, N - 1, (-2.7, -5.2, 0.6), (-2.3, -4.4, 0.55), (SX, SY, 1.1), (SX, SY, 1.7))


def plano_final(N):
    """El Silbón se aleja por el llano hacia la luna y se pierde en la neblina."""
    E.cielo_noche(1.0)
    E.luna((5, 180, 14), radio=9, luz=0.9, niebla=0.02)
    E.llano(n_pasto=1000, zona=(-7, -6, 7, 10), palmas=((-8, 14), (10, 22), (-16, 38)))
    S = silbon((0, 6, 0), rot_z=math.pi)
    caminar(S, 0, N - 1, (0.3, 6, 0), (0.6, 12, 0), paso=16, fijos={"brazo_d": CARGA})
    cam = K.camara((0.6, -3, 0.9), (0.5, 20, 2.2), lente=30, fstop=8)
    E.empuje(cam, 0, N - 1, (0.6, -3, 0.9), (0.4, -4.2, 2.0), (0.5, 20, 2.2), (0.5, 20, 3.4))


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
