# -*- coding: utf-8 -*-
"""
escena_8min.py — El Silbón, versión horizontal larga (16:9), con los muñecos del cementerio.
Usa los personajes y planos de ../silbon/escena_silbon.py y el llano de entorno_silbon.py,
y agrega la madre, el ganado, los perros, la fiesta, Ramón, la sombra larga, el amanecer...

    blender -b --python escena_8min.py -- PLANO N SALIDA [ancho alto muestras paso] [frame_prueba]

La animación está en frames de 30 fps; con paso=2 se renderiza uno de cada dos.
"""
import math
import os
import random
import sys

import bpy
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
SIL = os.path.join(AQUI, "..", "silbon")
sys.path.insert(0, SIL)
for sub in ("blender3d", "tormenta", "pedro"):
    sys.path.insert(0, os.path.join(AQUI, "..", sub))
import kit3d as K  # noqa: E402

# encuadre horizontal: el sensor manda a lo ancho
_camara = K.camara


def camara_h(pos, objetivo, lente=35, fstop=2.2):
    c = _camara(pos, objetivo, lente, fstop)
    c.data.sensor_fit = "HORIZONTAL"
    c.data.sensor_width = 36
    return c


K.camara = camara_h
import escena_silbon as S  # noqa: E402
import escena_tormenta as T  # noqa: E402
import escena_pedro as EP  # noqa: E402
import entorno_silbon as E  # noqa: E402

PI = math.pi
CARGA = S.CARGA
caminar, pose, reposo, poner_cara, parpadeos, relleno = (S.caminar, S.pose, S.reposo, S.poner_cara, S.parpadeos,
                                                          S.relleno)


# ---------------------------------------------------------------------------
# personajes nuevos
# ---------------------------------------------------------------------------
def madre(pos, rot_z=0.0, cara="normal"):
    P = S.muneco("madre", pos, rot_z, piel=(0.3, 0.14, 0.075), camisa=(0.55, 0.16, 0.12), pantalon=(0.3, 0.1, 0.08),
                 pelo=(0.03, 0.02, 0.015), caras="madre", cara=cara, con_sombrero=False, alto=0.95, flaco=0.95)
    falda = K.mat("falda_madre", (0.62, 0.5, 0.3), rough=0.85, coat=0)
    K.cilindro("falda", (0, 0, P["cadera"] - 0.12), 0.34, 0.42, falda, padre=P["cuerpo"], borde=0.01, seg=40,
               radio2=0.2)
    K.esfera("mono", (0, 0.2, 0.08), 0.12, bpy.data.materials["pelo_madre"], padre=P["cabeza"], borde=0, seg=24)
    return P


def llanero(nombre, pos, rot_z=0.0, camisa=(0.5, 0.5, 0.45), caras="padre", cara="normal", sombrero=True, pelo=None):
    kw = {}
    if pelo:
        kw["pelo"] = pelo
    return S.muneco(nombre, pos, rot_z, piel=(0.3, 0.15, 0.08), camisa=camisa, pantalon=(0.18, 0.16, 0.14),
                    caras=caras, cara=cara, con_sombrero=sombrero, color_sombrero=(0.45, 0.36, 0.2), **kw)


def ramon(pos, rot_z=0.0, cara="feliz", con_farol=True, viejo=False):
    P = S.muneco("ramon", pos, rot_z, piel=(0.32, 0.15, 0.08), camisa=(0.25, 0.32, 0.45),
                 pantalon=(0.14, 0.14, 0.17), caras="viejo" if viejo else "viajero", cara=cara,
                 pelo=(0.78, 0.77, 0.74) if viejo else (0.04, 0.025, 0.02), con_sombrero=not viejo,
                 color_sombrero=(0.48, 0.38, 0.22))
    if con_farol:
        P["farol"], P["luz"] = S.farol(P["mano_d"])
    return P


def escopeta(P, lado="d"):
    mm = K.mat("canon", (0.03, 0.03, 0.035), rough=0.3, coat=0.3)
    mc = K.mat("culata", (0.12, 0.06, 0.03), rough=0.5)
    piv = P["brazo_" + lado]
    raiz = K.vacio("escopeta", (0, 0, -P["largo_brazo"]), piv)
    K.cilindro("canon", (0, 0, 0.35), 0.014, 0.8, mm, padre=raiz, borde=0, seg=8)
    K.caja("culata", (0, 0, -0.12), (0.04, 0.07, 0.26), mc, padre=raiz, borde=0, bisel=0.01)
    return raiz


def cuadrupedo(nombre, pos, rot_z=0.0, largo=0.5, alto=0.32, grosor=0.12, color=(0.3, 0.2, 0.1),
               color2=None, cuernos=False, orejas=True, cola=0.25):
    """Perro o vaca de muñeco: cuerpo de cápsula acostada, patas de palito, cabeza redonda. Mira hacia +X."""
    P = {"nombre": nombre}
    raiz = K.vacio(nombre, pos)
    raiz.rotation_euler = (0, 0, rot_z)
    P["raiz"], P["pos"] = raiz, tuple(pos)
    if color2:
        m = K.mat_textura("pelaje_" + nombre, color, color2, escala=3, bump=0.1, rough=0.8, detalle=1)
    else:
        m = K.mat("pelaje_" + nombre, color, rough=0.8, coat=0)
    mo = K.mat("ojo_" + nombre, (0.01, 0.01, 0.01), rough=0.2, coat=0.5)
    cuerpo = K.vacio("cuerpo", (0, 0, alto), raiz)
    P["cuerpo"] = cuerpo
    K.cilindro("lomo", (0, 0, 0), grosor, largo, m, rot=(0, PI / 2, 0), padre=cuerpo, borde=0.02, seg=24)
    for sx in (-1, 1):
        K.esfera("anca", (sx * largo / 2, 0, 0), grosor, m, padre=cuerpo, borde=0, seg=24)
    for i, (px, py) in enumerate(((1, 1), (1, -1), (-1, 1), (-1, -1))):
        piv = K.vacio("pata%d" % i, (px * largo * 0.45, py * grosor * 0.55, 0), cuerpo)
        K.cilindro("pata", (0, 0, -alto / 2), grosor * 0.22, alto, m, padre=piv, borde=0, seg=8)
        P["pata%d" % i] = piv
    cab = K.vacio("cabeza", (largo / 2 + grosor * 0.6, 0, grosor * 1.1), cuerpo)
    P["cabeza"] = cab
    rc = grosor * 1.05
    K.esfera("craneo", (0, 0, 0), rc, m, padre=cab, borde=0, seg=24)
    K.esfera("hocico", (rc * 0.9, 0, -rc * 0.3), rc * 0.55, m, escala=(1.2, 0.9, 0.8), padre=cab, borde=0, seg=16)
    K.esfera("nariz", (rc * 1.55, 0, -rc * 0.2), rc * 0.16, mo, padre=cab, borde=0, seg=10)
    for sy in (-1, 1):
        K.esfera("ojo", (rc * 0.72, sy * rc * 0.42, rc * 0.3), rc * 0.13, mo, padre=cab, borde=0, seg=10)
        if orejas:
            K.esfera("oreja", (-rc * 0.1, sy * rc * 0.85, rc * 0.55), rc * 0.4, m, escala=(0.5, 0.35, 1.0),
                     padre=cab, borde=0, seg=12)
        if cuernos:
            mh = K.mat("cuerno", (0.75, 0.7, 0.6), rough=0.4)
            K.cilindro("cuerno", (0, sy * rc * 0.9, rc * 0.7), rc * 0.1, rc * 0.7, mh, rot=(-sy * 0.9, 0, 0),
                       padre=cab, borde=0, seg=8, radio2=rc * 0.02)
    if cola:
        piv = K.vacio("cola", (-largo / 2 - grosor * 0.8, 0, grosor * 0.3), cuerpo)
        K.cilindro("cola", (0, 0, cola / 2), grosor * 0.15, cola, m, padre=piv, borde=0, seg=8)
        piv.rotation_euler = (0, -0.6, 0)
        P["cola"] = piv
    return P


def perro(nombre, pos, rot_z=0.0, color=(0.25, 0.16, 0.08), color2=None):
    return cuadrupedo(nombre, pos, rot_z, largo=0.42, alto=0.28, grosor=0.11, color=color, color2=color2)


def vaca(nombre, pos, rot_z=0.0, semilla=0):
    random.seed(semilla)
    c = random.choice((((0.05, 0.04, 0.035), (0.75, 0.72, 0.66)), ((0.25, 0.1, 0.04), (0.6, 0.5, 0.38)),
                       ((0.7, 0.68, 0.62), (0.8, 0.78, 0.72))))
    return cuadrupedo(nombre, pos, rot_z, largo=1.0, alto=0.55, grosor=0.3, color=c[0], color2=c[1], cuernos=True,
                      cola=0.45)


def correr4(P, f0, f1, desde, hacia, paso=6, salto=0.04, amplitud=0.7):
    for f in range(f0, f1 + 1, 2):
        k = (f - f0) / max(1, f1 - f0)
        p = Vector(desde).lerp(Vector(hacia), k)
        fase = (f - f0) / paso * PI
        K.clave(P["raiz"], f, location=(p.x, p.y, p.z + abs(math.sin(fase)) * salto))
        for i in range(4):
            s = 1 if i in (0, 3) else -1
            K.clave(P["pata%d" % i], f, rotation_euler=(0, s * math.sin(fase) * amplitud, 0))
        if "cola" in P:
            K.clave(P["cola"], f, rotation_euler=(math.sin(fase * 1.5) * 0.5, -0.6, 0))


def ladrar(P, f0, f1, ritmo=8):
    for f in range(f0, f1 + 1, 2):
        u = (f - f0) % ritmo
        a = -0.35 if u < 3 else 0.05
        K.clave(P["cabeza"], f, rotation_euler=(0, a, 0))
        K.clave(P["cuerpo"], f, location=(0, 0, P["cuerpo"].location.z), rotation_euler=(0, a * 0.2, 0))


def pastar(P, f0, f1, semilla=0):
    random.seed(semilla)
    f = f0
    while f < f1:
        a = random.choice((0.55, 0.1, 0.6))
        K.clave(P["cabeza"], f, rotation_euler=(0, a, random.uniform(-0.2, 0.2)))
        f += random.randint(25, 50)
    if "cola" in P:
        for f in range(f0, f1, 10):
            K.clave(P["cola"], f, rotation_euler=(math.sin(f * 0.3) * 0.5, -0.6, 0))


def respira(P, f0, f1, cada=60, z=0.012):
    for f in range(f0, f1 + 1, cada // 2):
        k = ((f - f0) // (cada // 2)) % 2
        K.clave(P["cuerpo"], f, location=(0, 0, z * k))


def mira_mueve(P, f0, f1, amp=0.35, vel=0.03):
    for f in range(f0, f1 + 1, 10):
        pose(P, f, cabeza=(0, 0, amp * math.sin(f * vel)))


def fogon(pos, luz=40, N=300):
    """Tres piedras, leña, llamitas y una olla negra; la luz parpadea."""
    x, y, z = pos
    mp = K.mat_textura("piedra", (0.12, 0.11, 0.1), (0.25, 0.23, 0.2), escala=6, bump=0.8)
    for i in range(3):
        a = i / 3 * 2 * PI
        K.esfera("piedra", (x + 0.2 * math.cos(a), y + 0.2 * math.sin(a), z + 0.08), 0.11, mp, escala=(1, 1, 0.8),
                 borde=0, seg=12)
    ml = K.mat("lena", (0.08, 0.05, 0.03), rough=0.9, coat=0)
    for a in (0.3, 1.4, 2.6):
        K.cilindro("lena", (x, y, z + 0.06), 0.03, 0.5, ml, rot=(PI / 2, 0, a), borde=0, seg=8)
    fu = K.mat_emision("fuego", (1.0, 0.45, 0.1), 12.0)
    for i in range(4):
        a = i / 4 * 2 * PI
        K.cilindro("llama", (x + 0.05 * math.cos(a), y + 0.05 * math.sin(a), z + 0.14), 0.05, 0.16, fu, borde=0,
                   seg=8, radio2=0.0)
    mo = K.mat("olla", (0.02, 0.02, 0.02), rough=0.4, coat=0.2)
    K.cilindro("olla", (x, y, z + 0.32), 0.17, 0.22, mo, borde=0, seg=24, radio2=0.15)
    l = K.luz("POINT", (x, y, z + 0.3), luz, (1.0, 0.5, 0.18), radio=0.1)
    random.seed(9)
    for f in range(0, N, 3):
        l.data.energy = luz * random.uniform(0.75, 1.15)
        l.data.keyframe_insert("energy", frame=f)
    return l


def cielo_dia_tarde():
    return EP.cielo_atardecer(1.0, bajo=(1.0, 0.5, 0.18), alto=(0.32, 0.25, 0.4))


def cielo_amanecer():
    K.mundo((1.0, 0.6, 0.45), 0.9, color_alto=(0.35, 0.42, 0.65))
    s = K.luz("SUN", (0, 0, 20), 2.0, (1.0, 0.7, 0.5), rot=(math.radians(80), 0, math.radians(20)),
              angulo=math.radians(3))
    K.niebla(0.012, (0.85, 0.6, 0.55), fin=120)
    return s


def morichal(x0, y, n=7, semilla=12):
    random.seed(semilla)
    for i in range(n):
        E.palma((x0 + i * random.uniform(2.0, 3.5), y + random.uniform(-1.5, 1.5), 0), alto=random.uniform(6, 9),
                semilla=semilla + i)


def cano(y, ancho=2.5, x0=-40, x1=40):
    ma = T.mat_agua()
    ma.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.25
    K.plano("cano", ((x0 + x1) / 2, y, 0.01), (x1 - x0, ancho), ma)


def suelo_tarde():
    m = K.mat_textura("sabana_t", (0.12, 0.1, 0.03), (0.3, 0.26, 0.09), escala=0.25, bump=0.4, rough=0.95,
                      detalle=10)
    K.plano("suelo", (0, 0, 0), (400, 400), m)


def llano_tarde(n_pasto=600, zona=(-6, -2, 6, 10), palmas=((-7, 16), (9, 26), (-16, 40))):
    suelo_tarde()
    if n_pasto:
        EP.hierba_simple(zona, n_pasto, semilla=4, colores=((0.15, 0.13, 0.04), (0.45, 0.4, 0.15)), alto=(0.3, 0.8))
    for i, (x, y) in enumerate(palmas):
        E.palma((x, y, 0), alto=random.uniform(7, 10), semilla=i + 3)
    E.chaparros()


def luces_fiesta(x0, x1, y, z=2.6, n=14):
    mm = K.mat("cable", (0.02, 0.02, 0.02), rough=0.5)
    colores = ((1.0, 0.3, 0.2), (1.0, 0.8, 0.2), (0.3, 1.0, 0.4), (0.3, 0.5, 1.0))
    for xp in (x0, x1):
        K.cilindro("poste", (xp, y, z / 2), 0.05, z, mm, borde=0, seg=8)
    K.cilindro("cable", ((x0 + x1) / 2, y, z - 0.15), 0.006, x1 - x0, mm, rot=(0, PI / 2, 0), borde=0, seg=6)
    for i in range(n):
        k = (i + 0.5) / n
        xb = x0 + (x1 - x0) * k
        zb = z - 0.15 - 0.35 * math.sin(k * PI)
        K.esfera("bombillo", (xb, y, zb), 0.05, K.mat_emision("bombillo%d" % (i % 4), colores[i % 4], 14.0),
                 borde=0, seg=10)
    K.luz("POINT", ((x0 + x1) / 2, y, z - 0.6), 120, (1.0, 0.7, 0.4), radio=1.0)


def baile(P, f0, f1, vel=9, semilla=0):
    random.seed(semilla)
    fase0 = random.uniform(0, 6)
    for f in range(f0, f1 + 1, 3):
        a = f / vel + fase0
        K.clave(P["raiz"], f, location=(P["pos"][0], P["pos"][1], abs(math.sin(a)) * 0.06))
        K.clave(P["cuerpo"], f, rotation_euler=(0, math.sin(a) * 0.12, math.sin(a * 0.5) * 0.3))
        K.clave(P["brazo_i"], f, rotation_euler=(-1.2 + math.sin(a) * 0.5, 0.4, 0))
        K.clave(P["brazo_d"], f, rotation_euler=(-1.2 - math.sin(a) * 0.5, -0.4, 0))
        K.clave(P["pierna_i"], f, rotation_euler=(math.sin(a) * 0.3, 0, 0))
        K.clave(P["pierna_d"], f, rotation_euler=(-math.sin(a) * 0.3, 0, 0))


def acostado(P, z=0.22):
    x, y, _ = P["pos"]
    K.clave(P["raiz"], 0, location=(x, y, z))
    P["raiz"].rotation_euler.x = -PI / 2


def noche(luna_pos=(-30, 160, 26), radio=5, luz=1.0, niebla=0.012, fuerza=1.0):
    E.cielo_noche(fuerza)
    return E.luna(luna_pos, radio=radio, luz=luz, niebla=niebla)


def bg():
    return bpy.context.scene.world.node_tree.nodes["Background"]


def mover_cam(cam, N, desde, hacia, mira0, mira1, temblor=0.006):
    E.empuje(cam, 0, N - 1, desde, hacia, mira0, mira1)
    if temblor:
        K.temblor_camara(cam, temblor, 35)


def cam(desde, hacia, mira0, mira1, N, lente=35, fstop=4, temblor=0.006):
    c = K.camara(desde, mira0, lente=lente, fstop=fstop)
    mover_cam(c, N, desde, hacia, mira0, mira1, temblor)
    return c


# ---------------------------------------------------------------------------
# planos nuevos (los tiempos en frames de 30 fps)
# ---------------------------------------------------------------------------
def p_camino_noche(N):
    """Un llanero camina callado por el camino de tierra con su farol; la boca cerrada."""
    noche((25, 170, 20), radio=5, luz=0.9)
    E.llano(n_pasto=1000, zona=(-7, -2, 7, 16), palmas=((-6, 12), (9, 24)))
    E.camino()
    R = llanero("llanero1", (0, 0, 0), 0, camisa=(0.45, 0.42, 0.35), caras="padre")
    R["farol"], R["luz"] = S.farol(R["mano_d"])
    caminar(R, 0, N - 1, (0, 4, 0), (0, -1.0, 0), paso=10, fijos={"brazo_d": (-0.35, -0.12, 0)})
    parpadeos(R, "normal", range(40, N, 90), N)
    relleno((2, -3, 3), (0, 1, 1.2), 25)
    c = K.camara((0.6, -5.0, 1.3), (0, 2.0, 1.2), lente=40, fstop=4)
    K.clave(c, 0, location=(0.6, -5.0, 1.3))
    K.clave(c, N - 1, location=(0.5, -4.2, 1.3))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(0, 4, 1.2))
    K.clave(foco, N - 1, location=(0, -1, 1.2))
    K.temblor_camara(c, 0.006, 35)


def p_rancho_tarde(N):
    """La casita perdida en medio del llano, al atardecer; humo, palmas y vacas lejos."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=900, zona=(-8, -6, 8, 10))
    E.rancho((0, 9, 0), rot=0.25, luz=True)
    for i, (x, y) in enumerate(((-6, 14), (-8.5, 17), (7, 18))):
        vv = vaca("vaca%d" % i, (x, y, 0), rot_z=random.uniform(0, 6), semilla=i)
        pastar(vv, 0, N, semilla=i)
    cam((-1.5, -6.0, 1.2), (-0.5, -3.5, 1.3), (0, 9, 1.8), (0, 9, 1.8), N, lente=32, fstop=8)


def p_ganado(N):
    """El padre arrea el ganado junto a la cerca, al sol de la tarde."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=500, zona=(-6, -1, 6, 8))
    T.cerca(-6, 3.0, 6, 3.0, n=8)
    Pa = S.padre((-2.5, 1.0, 0), rot_z=PI / 2)
    caminar(Pa, 0, N - 1, (-2.8, 1.0, 0), (0.2, 1.0, 0), paso=10)
    for i, (x, y) in enumerate(((-0.5, 1.8), (1.2, 0.6), (2.6, 1.6))):
        vv = vaca("vaca%d" % i, (x, y, 0), rot_z=0.1 * i, semilla=i + 4)
        correr4(vv, 0, N - 1, (x, y, 0), (x + 2.2, y, 0), paso=14, salto=0.01, amplitud=0.3)
    relleno((-2, -4, 3), (0, 1, 1), 60, (1.0, 0.7, 0.45))
    cam((-3.5, -4.5, 1.4), (-1.5, -4.5, 1.4), (-1.5, 1.2, 1.0), (0.5, 1.2, 1.0), N, lente=30, fstop=5.6)


def p_fogon(N):
    """La madre cocina en el fogón de leña bajo el alero; la llama le alumbra la cara."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=300, zona=(-5, 2, 5, 8))
    E.rancho((0.5, 3.5, 0), rot=0.0)
    fogon((0, 0.4, 0), luz=35, N=N)
    M = madre((-0.5, 0.55, 0), rot_z=PI / 2 - 0.7, cara="normal")
    reposo(M, 0)
    for f in range(0, N, 30):
        k = (f // 30) % 2
        pose(M, f, brazo_d=(-1.2 - 0.3 * k, -0.2, 0.3 * k), brazo_i=(-0.3, 0.12, 0), cuerpo=(0.12, 0, 0),
             cabeza=(0.25, 0, 0))
    parpadeos(M, "normal", range(25, N, 70), N)
    relleno((-2, -3, 2), (0, 0.5, 0.9), 30, (1.0, 0.7, 0.5))
    cam((0.9, -2.2, 0.9), (0.7, -1.7, 0.95), (-0.2, 0.5, 0.75), (-0.25, 0.5, 0.85), N, lente=32, fstop=2.8)


def p_abuelo_banco(N):
    """El abuelo, de pelo blanco, sentado en un banquito frente a la casa, mirando el llano."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=300, zona=(-5, -2, 5, 3))
    E.rancho((0, 3.2, 0), rot=0.0)
    mm = K.mat_textura("banco", (0.1, 0.06, 0.03), (0.2, 0.13, 0.07), escala=3, bump=0.4)
    K.caja("banco", (-0.6, 0.6, 0.3), (0.8, 0.35, 0.06), mm, borde=0, bisel=0.01)
    for sx in (-1, 1):
        K.caja("pata", (-0.6 + sx * 0.32, 0.6, 0.15), (0.05, 0.3, 0.3), mm, borde=0, bisel=0)
    A = S.abuelo((-0.6, 0.55, 0), rot_z=0.2, cara="normal")
    pose(A, 0, pierna_i=(-1.5, 0, 0.1), pierna_d=(-1.5, 0, -0.1), brazo_i=(-0.6, 0.15, 0), brazo_d=(-0.6, -0.15, 0),
         cuerpo=(0.1, 0, 0), baja=0.42 * 0.95 + 0.06)
    pose(A, N - 1, cabeza=(0.05, 0, 0.15))
    parpadeos(A, "normal", range(30, N, 75), N)
    relleno((-1, -3, 2), (-0.6, 0.5, 0.9), 40, (1.0, 0.75, 0.55))
    cam((0.8, -2.6, 0.95), (0.5, -2.0, 0.95), (-0.5, 0.5, 0.95), (-0.55, 0.5, 0.95), N, lente=32, fstop=2.8)


def p_hijo(N):
    """El hijo, muchacho fuerte, levanta un saco de maíz sin esfuerzo; mira a cámara con aire de dueño."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=400, zona=(-5, 0, 5, 7))
    T.cerca(-5, 2.5, 5, 2.5, n=7)
    J = S.joven((0, 0.5, 0), rot_z=-0.2, cara="normal")
    reposo(J, 0)
    pose(J, 0, brazo_i=(0, 0.6, 0), brazo_d=(0, -0.6, 0))
    pose(J, 40, brazo_i=(0, 0.6, 0), brazo_d=(0, -0.6, 0), cuerpo=(-0.05, 0, 0), cabeza=(-0.1, 0, 0))
    pose(J, N - 1, cabeza=(-0.15, 0, 0.1))
    poner_cara(J, "normal", 0)
    poner_cara(J, "parpadeo", 30)
    poner_cara(J, "normal", 34)
    poner_cara(J, "feliz", 60)
    relleno((-2, -3, 3), (0, 0.5, 1.1), 60, (1.0, 0.7, 0.45))
    cam((0.3, -3.0, 0.7), (0.25, -2.4, 0.75), (0, 0.5, 1.1), (0, 0.5, 1.25), N, lente=34, fstop=2.8)


def p_rabieta(N):
    """Rabieta: grita y tira la totuma al suelo; la totuma vuela y rebota."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=300, zona=(-5, 1, 5, 7))
    E.rancho((0.8, 3.6, 0), rot=0.0)
    J = S.joven((0, 0.4, 0), rot_z=-0.1, cara="enojado")
    reposo(J, 0)
    mt = K.mat("totuma", (0.35, 0.25, 0.1), rough=0.5)
    tot = K.esfera("totuma", (0, 0, 0), 0.09, mt, escala=(1, 1, 0.6), borde=0, seg=16)
    F = 70
    pose(J, F - 20, brazo_d=(-0.9, -0.12, 0))
    pose(J, F - 8, brazo_d=(-2.9, -0.1, 0), cuerpo=(-0.08, 0, 0), cabeza=(-0.1, 0, 0))
    pose(J, F, brazo_d=(-0.4, -0.25, 0), cuerpo=(0.18, 0, 0), cabeza=(0.15, 0, 0))
    pose(J, F + 40, brazo_d=(-0.2, -0.15, 0), cuerpo=(0.05, 0, 0), cabeza=(0.0, 0, 0))
    c = tot.constraints.new("COPY_LOCATION")
    c.target = J["mano_d"]
    c.influence = 1.0
    c.keyframe_insert("influence", frame=F - 1)
    c.influence = 0.0
    c.keyframe_insert("influence", frame=F)
    K.clave(tot, F, location=(0.25, 0.1, 1.0))
    K.clave(tot, F + 8, location=(0.5, -0.4, 0.05), rotation_euler=(2, 1, 0))
    K.clave(tot, F + 14, location=(0.7, -0.7, 0.25), rotation_euler=(4, 2, 0))
    K.clave(tot, F + 20, location=(0.85, -0.95, 0.05), rotation_euler=(5, 2.5, 0))
    K.clave(tot, N - 1, location=(0.9, -1.0, 0.05), rotation_euler=(5, 2.5, 0))
    poner_cara(J, "enojado", 0)
    poner_cara(J, "grito", F - 25)
    poner_cara(J, "enojado", F + 20)
    poner_cara(J, "grito", F + 90)
    poner_cara(J, "enojado", F + 120)
    for f in (F + 85, F + 100, F + 115):
        pose(J, f, brazo_i=(-0.3, 0.6, 0), brazo_d=(-0.3, -0.6, 0), cuerpo=(0.1, 0, 0.1))
        pose(J, f + 7, brazo_i=(0, 0.3, 0), brazo_d=(0, -0.3, 0), cuerpo=(0.1, 0, -0.1))
    relleno((-2, -3, 3), (0, 0.4, 1.1), 60, (1.0, 0.7, 0.45))
    cam((0.6, -3.4, 1.0), (0.45, -2.6, 1.05), (0.2, 0.2, 0.95), (0.2, 0.2, 1.0), N, lente=30, fstop=4,
        temblor=0.01)


def p_familia(N):
    """La madre le pasa la mano al hijo; el padre, a un lado, se queda callado."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=200, zona=(-5, 1.5, 5, 7))
    E.rancho((0.5, 3.6, 0), rot=0.0)
    J = S.joven((0, 0.4, 0), rot_z=0.3, cara="enojado")
    M = madre((-0.65, 0.45, 0), rot_z=-0.9, cara="feliz")
    Pa = S.padre((1.3, 0.6, 0), rot_z=0.5, cara="triste")
    for P in (J, M, Pa):
        reposo(P, 0)
    for f in range(0, N, 20):
        k = (f // 20) % 2
        pose(M, f, brazo_d=(-2.3 - 0.15 * k, -0.6, 0.2))
    pose(J, 0, brazo_i=(-0.3, 0.6, 0), brazo_d=(-0.3, -0.6, 0), cabeza=(-0.1, 0, 0.2))
    pose(Pa, 30, cabeza=(0.2, 0, 0))
    parpadeos(M, "feliz", [50], N)
    parpadeos(Pa, "triste", [20, 80], N)
    relleno((-2, -3, 3), (0, 0.4, 1.1), 50, (1.0, 0.7, 0.45))
    cam((0.3, -3.6, 1.2), (0.3, -3.1, 1.2), (0.2, 0.5, 1.0), (0.2, 0.5, 1.05), N, lente=32, fstop=5.6)


def p_abuelo_cabeza(N):
    """El abuelo lo ve todo y mueve la cabeza: «Ese muchacho va a traer una desgracia a esta casa»."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=200, zona=(-5, -2, 5, 3))
    E.rancho((0, 3.2, 0), rot=0.0)
    mm = K.mat_textura("banco", (0.1, 0.06, 0.03), (0.2, 0.13, 0.07), escala=3, bump=0.4)
    K.caja("banco", (-0.6, 0.6, 0.3), (0.8, 0.35, 0.06), mm, borde=0, bisel=0.01)
    A = S.abuelo((-0.6, 0.55, 0), rot_z=0.1, cara="triste")
    pose(A, 0, pierna_i=(-1.5, 0, 0.1), pierna_d=(-1.5, 0, -0.1), brazo_i=(-0.6, 0.15, 0), brazo_d=(-0.6, -0.15, 0),
         cuerpo=(0.1, 0, 0), baja=0.42 * 0.95 + 0.06)
    for i, f in enumerate(range(10, 110, 12)):
        pose(A, f, cabeza=(0.1, 0, 0.3 * (1 if i % 2 else -1)))
    pose(A, 120, cabeza=(0.2, 0, 0))
    pose(A, N - 1, cabeza=(0.25, 0, 0))
    parpadeos(A, "triste", [100, 170], N)
    relleno((-1, -3, 2), (-0.6, 0.5, 0.9), 40, (1.0, 0.75, 0.55))
    cam((-0.3, -1.6, 0.95), (-0.35, -1.25, 0.95), (-0.6, 0.5, 0.97), (-0.6, 0.5, 0.97), N, lente=40, fstop=2.0)


def p_antojo(N):
    """«Tráeme un venado, papá. Hoy mismo.» El hijo señala el monte; el padre, cansado, baja la cabeza."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=200, zona=(-5, 1.5, 5, 7))
    E.rancho((0.5, 3.6, 0), rot=0.0)
    J = S.joven((-0.55, 0.5, 0), rot_z=PI / 2 - 0.4, cara="enojado")
    Pa = S.padre((0.6, 0.5, 0), rot_z=-PI / 2 + 0.4, cara="triste")
    reposo(J, 0)
    reposo(Pa, 0)
    F = 130  # «Tráeme un venado, papá»
    pose(J, F - 10, brazo_d=(-0.2, -0.12, 0))
    pose(J, F, brazo_d=(-1.5, -0.12, 0.0), cabeza=(-0.1, 0, 0))
    pose(J, N - 1, brazo_d=(-1.5, -0.12, 0.0))
    poner_cara(J, "normal", 0)
    poner_cara(J, "enojado", F - 30)
    poner_cara(J, "grito", F)
    poner_cara(J, "enojado", F + 30)
    poner_cara(J, "grito", F + 45)
    poner_cara(J, "enojado", F + 60)
    pose(Pa, F + 40, cabeza=(0.3, 0, 0))
    parpadeos(Pa, "triste", [40, F + 70], N)
    relleno((-2, -3, 3), (0, 0.5, 1.1), 50, (1.0, 0.7, 0.45))
    cam((0.0, -2.8, 1.1), (0.0, -2.2, 1.15), (0, 0.5, 1.15), (0, 0.5, 1.15), N, lente=32, fstop=4)


def p_sale_caza(N):
    """El padre toma la escopeta, se pone el sombrero y se va al monte mientras cae el sol."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=900, zona=(-6, -1, 6, 14))
    E.rancho((-5.5, 2.5, 0), rot=0.3)
    Pa = S.padre((-1.5, -0.5, 0), rot_z=PI * 0.85)
    escopeta(Pa, "d")
    caminar(Pa, 0, N - 1, (-1.5, -0.5, 0), (1.0, 8.0, 0), paso=11, fijos={"brazo_d": (-2.9, -0.2, 0)})
    relleno((-2, -4, 3), (0, 2, 1), 40, (1.0, 0.7, 0.45))
    cam((0.6, -3.6, 1.3), (0.8, -3.2, 1.4), (-1.2, 0.5, 1.1), (0.8, 7.0, 1.2), N, lente=32, fstop=8)


def p_chaparral(N):
    """Busca entre los chaparrales y por la orilla del caño y del morichal; anochece."""
    EP.cielo_atardecer(0.6, bajo=(0.7, 0.3, 0.2), alto=(0.1, 0.1, 0.25))
    suelo_tarde()
    EP.hierba_simple((-7, -1, 7, 2.5), 700, semilla=4, colores=((0.1, 0.09, 0.03), (0.3, 0.27, 0.1)),
                     alto=(0.3, 0.8))
    cano(4.2, ancho=3.0)
    morichal(-12, 8.5, n=10)
    E.chaparros(n=8, radio=(14, 30))
    Pa = S.padre((-2.5, 1.2, 0), rot_z=PI / 2)
    escopeta(Pa, "d")
    caminar(Pa, 0, N - 1, (-3.0, 1.4, 0), (1.5, 1.4, 0), paso=12, fijos={"brazo_d": (-1.0, -0.15, 0)})
    pose(Pa, N // 2, cabeza=(0, 0, 0.5))
    pose(Pa, N - 1, cabeza=(0, 0, -0.4))
    relleno((-2, -3, 3), (0, 1.4, 1.1), 40, (1.0, 0.6, 0.4))
    cam((-2.8, -4.0, 1.1), (1.0, -4.0, 1.1), (-2.5, 1.5, 1.0), (1.2, 1.5, 1.0), N, lente=32, fstop=5.6)


def p_vacio(N):
    """De noche, el llano vacío; el padre se detiene y mira a todos lados. No encontró nada."""
    noche((30, 160, 18), radio=4, luz=0.8)
    E.llano(n_pasto=900, zona=(-7, -3, 7, 12))
    Pa = S.padre((0, 1.5, 0), rot_z=0.0, cara="triste")
    escopeta(Pa, "d")
    reposo(Pa, 0)
    pose(Pa, 0, brazo_d=(-0.6, -0.15, 0))
    for i, f in enumerate(range(0, N, 30)):
        pose(Pa, f, cabeza=(0, 0, (-0.6, 0.6, 0.0)[i % 3]))
    pose(Pa, N - 1, cabeza=(0.35, 0, 0))
    parpadeos(Pa, "triste", [45], N)
    relleno((2, -2, 3), (0, 1.5, 1.2), 60)
    cam((0.3, -4.0, 1.8), (0.2, -3.2, 1.6), (0, 1.5, 0.9), (0, 1.5, 1.0), N, lente=32, fstop=8)


def p_regreso(N):
    """Vuelve a la casa de noche: el farol en una mano y la otra vacía."""
    noche((-30, 160, 22), radio=5, luz=0.9)
    E.llano(n_pasto=900, zona=(-6, -3, 6, 10), palmas=((-6, 12), (8, 18)))
    E.rancho((-4.5, -1.0, 0), rot=0.4)
    Pa = S.padre((0, 6, 0), rot_z=0.0, cara="triste")
    Pa["farol"], Pa["luz"] = S.farol(Pa["mano_d"])
    escopeta(Pa, "i")
    caminar(Pa, 0, N - 1, (-0.3, 7.0, 0), (0.0, 1.5, 0), paso=12,
            fijos={"brazo_d": (-0.35, -0.12, 0), "brazo_i": (-0.1, 0.15, 0)})
    relleno((1, -2, 3), (0, 3, 1.2), 20)
    cam((0.5, -2.0, 0.6), (0.4, -1.8, 0.7), (0, 5, 1.1), (0, 2, 1.2), N, lente=34, fstop=4)


def p_puerta(N):
    """El hijo lo espera en la puerta. «¿Y el venado?» — «No conseguí nada, hijo. Mañana salgo otra vez.»"""
    noche((-50, 150, 30), radio=5, luz=0.9)
    E.llano(n_pasto=500, zona=(-6, -6, 6, 1), palmas=((-7, 6), (8, 10)))
    E.rancho((0, 2.0, 0), rot=0.0, luz=True)
    J = S.joven((-1.2, -0.3, 0), rot_z=PI / 2 - 0.5, cara="enojado")
    Pa = S.padre((0.2, -0.6, 0), rot_z=-PI / 2 + 0.5, cara="triste")
    Pa["farol"], Pa["luz"] = S.farol(Pa["mano_d"])
    reposo(J, 0)
    reposo(Pa, 0)
    pose(Pa, 0, brazo_d=(-0.35, -0.12, 0))
    pose(J, 0, brazo_i=(-0.3, 0.6, 0), brazo_d=(-0.3, -0.6, 0))
    pose(J, 50, brazo_i=(-0.3, 0.6, 0), brazo_d=(-1.2, -0.3, 0), cabeza=(-0.1, 0, 0))
    pose(J, 80, brazo_d=(-0.3, -0.6, 0))
    poner_cara(J, "enojado", 0)
    poner_cara(J, "grito", 50)
    poner_cara(J, "enojado", 70)
    pose(Pa, 70, cabeza=(0.25, 0, 0), brazo_i=(-0.8, 0.5, 0))
    pose(Pa, 130, cabeza=(0.1, 0, 0), brazo_i=(0, 0.12, 0))
    parpadeos(Pa, "triste", [95, 150], N)
    relleno((0, -4, 3), (-0.5, -0.4, 1.1), 30)
    cam((-0.4, -3.6, 1.2), (-0.45, -3.2, 1.2), (-0.5, -0.4, 1.15), (-0.5, -0.4, 1.15), N, lente=32, fstop=4)


def p_rabia(N):
    """Primer plano: la rabia le sube por el pecho como un fuego; el farol del padre le alumbra la cara."""
    noche((-50, 150, 30), radio=5, luz=0.6)
    E.llano(n_pasto=200, zona=(-4, -1, 4, 2), palmas=((-7, 8),))
    E.rancho((0.5, 3.5, 0), rot=0.0, luz=True)
    J = S.joven((0, 0, 0), rot_z=0.15, cara="enojado")
    reposo(J, 0)
    pose(J, 0, brazo_i=(0, 0.25, 0), brazo_d=(0, -0.25, 0))
    for f in range(0, N, 16):
        pose(J, f, cuerpo=(0.04 * ((f // 16) % 2), 0, 0))
    poner_cara(J, "enojado", 0)
    poner_cara(J, "grito", N - 40)
    fu = K.luz("POINT", (0.5, -0.8, 0.9), 30, (1.0, 0.4, 0.12), radio=0.2)
    random.seed(3)
    for f in range(0, N, 3):
        fu.data.energy = 25 + f / N * 50 * random.uniform(0.7, 1.2)
        fu.data.keyframe_insert("energy", frame=f)
    cam((0.15, -2.2, 1.32), (0.1, -1.4, 1.3), (0, 0, 1.32), (0, 0, 1.3), N, lente=40, fstop=2.0, temblor=0.004)


def p_casa_lejos(N):
    """Plano general: la casa en la noche; dos sombras forcejean frente a la puerta; relámpagos secos."""
    sol = noche((-50, 150, 30), radio=5, luz=0.7)
    E.llano(n_pasto=900, zona=(-8, -8, 8, 0), palmas=((-9, 8), (10, 12)))
    E.rancho((0, 3.0, 0), rot=0.0, luz=True)
    J = S.joven((-0.3, 0.2, 0), rot_z=PI / 2 - 0.2)
    Pa = S.padre((0.35, 0.2, 0), rot_z=-PI / 2 + 0.2)
    for i, f in enumerate(range(0, N, 12)):
        s = 1 if i % 2 else -1
        pose(J, f, brazo_i=(-1.5, 0, 0), brazo_d=(-1.5, 0, 0), cuerpo=(0.2 + 0.05 * s, 0.05 * s, 0))
        pose(Pa, f, brazo_i=(-1.5, 0.3, 0), brazo_d=(-1.2, -0.3, 0), cuerpo=(-0.15 - 0.05 * s, -0.05 * s, 0))
    E.relampagos(sol, bg(), (40, 100), base_bg=1.0, base_sol=0.7)
    relleno((0, -4, 3), (0, 0.2, 1.1), 15)
    cam((1.5, -9.0, 1.4), (1.2, -7.5, 1.35), (0, 1.5, 1.2), (0, 1.5, 1.2), N, lente=30, fstop=8)


def p_caido(N):
    """En el pasto, el sombrero del padre y su mano quieta; la luz se ha ido."""
    noche((40, 150, 30), radio=4, luz=0.4)
    E.suelo_llano()
    E.pasto((-2, -0.5, 2, 3), 500, alto=(0.15, 0.4))
    sb = S.sombrero(None, 0, color=(0.33, 0.26, 0.15), nombre="sb_suelto")
    sb.location = (-0.45, -0.1, 0.02)
    sb.rotation_euler = (0.05, 0.1, 0.6)
    raiz, l = S.farol(K.vacio("nada", (0, 0, 0)))
    raiz.constraints.clear()
    raiz.location, raiz.rotation_euler = (-0.1, -0.35, 0.12), (PI / 2, 0.3, 0.5)
    l.data.energy = 0
    for n in bpy.data.materials["llama"].node_tree.nodes:
        if n.type == "EMISSION":
            n.inputs["Strength"].default_value = 0.0
    relleno((-1.5, -1, 2), (0, 0.3, 0.1), 12, (0.6, 0.7, 1.0))
    cam((-0.3, -1.8, 0.6), (-0.25, -1.6, 0.55), (-0.2, 0.0, 0.1), (-0.2, 0.0, 0.1), N, lente=36, fstop=2.8,
        temblor=0.003)


def p_madre_grito(N):
    """La madre sale por la puerta y grita; el grito se oye en todo el llano."""
    noche((-50, 150, 30), radio=5, luz=0.8)
    E.llano(n_pasto=500, zona=(-6, -6, 6, 1), palmas=((-7, 6), (8, 10)))
    E.rancho((1.2, 2.0, 0), rot=0.0, luz=True)
    M = madre((0.0, -0.4, 0), rot_z=0.1, cara="miedo")
    caminar(M, 0, 40, (0.0, 0.1, 0), (0.0, -0.4, 0), paso=8)
    reposo(M, 42)
    pose(M, 60, brazo_i=(-2.2, 0.5, 0.3), brazo_d=(-2.2, -0.5, -0.3), cuerpo=(-0.12, 0, 0), cabeza=(-0.3, 0, 0))
    pose(M, N - 1, brazo_i=(-2.3, 0.5, 0.3), brazo_d=(-2.3, -0.5, -0.3), cuerpo=(-0.15, 0, 0), cabeza=(-0.35, 0, 0))
    poner_cara(M, "miedo", 0)
    poner_cara(M, "grito", 55)
    relleno((0, -3, 2.5), (0, -0.4, 1.3), 35)
    c = K.camara((0.0, -2.6, 1.3), (0, -0.4, 1.25), lente=34, fstop=2.8)
    K.clave(c, 55, location=(0.0, -2.6, 1.3))
    K.clave(c, N - 1, location=(0.3, -6.5, 2.6))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 55, location=(0, -0.4, 1.25))
    K.clave(foco, N - 1, location=(0, -0.4, 1.0))
    K.temblor_camara(c, 0.008, 30)


def p_abuelo_sale(N):
    """El abuelo sale detrás de ella y mira hacia el suelo, al cuerpo de su hijo."""
    noche((-50, 150, 30), radio=5, luz=0.8)
    E.llano(n_pasto=500, zona=(-6, -6, 6, 1), palmas=((-7, 6), (8, 10)))
    E.rancho((1.2, 2.0, 0), rot=0.0, luz=True)
    A = S.abuelo((0, -0.4, 0), rot_z=0.0, cara="triste")
    caminar(A, 0, 50, (0.0, 0.1, 0), (0.0, -0.6, 0), paso=10)
    reposo(A, 52)
    pose(A, 70, cabeza=(0.5, 0, 0), cuerpo=(0.1, 0, 0))
    pose(A, N - 1, cabeza=(0.55, 0, 0), cuerpo=(0.1, 0, 0))
    M = madre((-0.9, -0.9, 0), rot_z=0.5, cara="grito")
    pose(M, 0, brazo_i=(-2.3, 0.5, 0.3), brazo_d=(-2.3, -0.5, -0.3), cuerpo=(0.3, 0, 0), cabeza=(0.3, 0, 0))
    poner_cara(M, "triste", 0)
    relleno((0, -3, 2.5), (0, -0.4, 1.0), 30)
    cam((0.2, -3.5, 0.3), (0.15, -3.0, 0.35), (0, -0.5, 1.0), (0, -0.5, 1.05), N, lente=30, fstop=4)


def p_abuelo_mira(N):
    """Primer plano del abuelo: mira el cuerpo, mira al nieto; no llora, los ojos duros como piedra."""
    noche((-50, 150, 30), radio=5, luz=0.6)
    E.llano(n_pasto=200, zona=(-4, -1, 4, 2))
    E.rancho((1.5, 3.0, 0), rot=0.0, luz=True)
    A = S.abuelo((0, 0, 0), rot_z=0.0, cara="triste")
    reposo(A, 0)
    pose(A, 0, cabeza=(0.45, 0, 0))
    pose(A, 40, cabeza=(0.45, 0, 0))
    pose(A, 55, cabeza=(0.0, 0, -0.5))
    pose(A, 80, cabeza=(0.0, 0, -0.5))
    pose(A, 95, cabeza=(0.0, 0, 0.0))
    pose(A, N - 1, cabeza=(-0.05, 0, 0.0))
    poner_cara(A, "triste", 0)
    poner_cara(A, "parpadeo", 70)
    poner_cara(A, "normal", 74)
    poner_cara(A, "enojado", 110)
    relleno((1.2, -1.5, 1.6), (0, 0, 1.45), 25, (1.0, 0.6, 0.3), radio=0.6)
    relleno((-1.5, 1.5, 2.5), (0, 0, 1.4), 40)
    cam((0.1, -2.1, 1.26), (0.08, -1.4, 1.25), (0, 0, 1.25), (0, 0, 1.25), N, lente=40, fstop=2.0, temblor=0.003)


def p_tormenta(N):
    """Esa misma noche se desata la tormenta: el llano entero bajo los relámpagos."""
    T.luz_tormenta(N, rayos=(15, 55, 80))
    E.llano(n_pasto=1200, zona=(-8, -6, 8, 12), palmas=((-7, 12), (9, 20), (-15, 34)))
    E.rancho((3.5, 14, 0), rot=0.3, luz=True)
    T.arbol((-3, 10, 0), alto=6.0, radio=2.6, semilla=3)
    cam((0, -6, 1.0), (0, -4.5, 1.1), (0, 12, 2.5), (0, 12, 2.7), N, lente=26, fstop=8, temblor=0.01)


def p_arrastra(N):
    """El abuelo agarra al muchacho del brazo y lo arrastra hasta el árbol bajo la lluvia."""
    T.luz_tormenta(N, rayos=(30, 110))
    E.llano(n_pasto=700, zona=(-6, -2, 6, 8), palmas=((-9, 20),))
    T.arbol((3.0, 3.0, 0), alto=6.0, radio=2.6, semilla=3)
    A = S.abuelo((0, 0, 0), rot_z=-PI / 2 + 0.3, cara="enojado")
    J = S.joven((0, 0, 0), rot_z=-PI / 2 + 0.3, cara="miedo", sombrero_si=False)
    caminar(A, 0, N - 1, (-2.0, 0.5, 0), (1.6, 2.0, 0), paso=10, fijos={"brazo_i": (0.9, 0.2, 0)})
    caminar(J, 0, N - 1, (-2.8, 0.3, 0), (0.9, 1.8, 0), paso=8, fijos={"brazo_d": (-1.4, -0.2, 0)})
    for f in range(0, N, 10):
        pose(J, f, cuerpo=(-0.25, 0, 0.1 * math.sin(f)))
    relleno((-2, -3, 3), (0, 1, 1.0), 50)
    cam((-2.0, -3.5, 1.3), (0.6, -3.0, 1.3), (-2.0, 0.5, 1.0), (1.3, 1.9, 1.0), N, lente=28, fstop=5.6,
        temblor=0.012)


def p_perros(N):
    """Suelta a los perros, que lo persiguen ladrando por el llano bajo la lluvia."""
    T.luz_tormenta(N, rayos=(25,))
    E.llano(n_pasto=500, zona=(-7, -1, 7, 6), palmas=((-9, 20), (12, 26)))
    J = S.joven((0, 0, 0), rot_z=-PI / 2, cara="grito", sombrero_si=False)
    caminar(J, 0, N - 1, (-2.5, 1.0, 0), (4.0, 1.0, 0), paso=5)
    for f in range(0, N, 5):
        pose(J, f, brazo_i=(-1.0 if (f // 5) % 2 else 1.0, 0.3, 0), brazo_d=(1.0 if (f // 5) % 2 else -1.0, -0.3, 0))
    for i, (dy, atraso) in enumerate(((0.5, 1.6), (1.4, 2.4), (0.9, 3.0))):
        d = perro("perro%d" % i, (0, 0, 0), color=((0.25, 0.16, 0.08), (0.1, 0.08, 0.06), (0.6, 0.55, 0.45))[i])
        correr4(d, 0, N - 1, (-2.5 - atraso, dy, 0), (4.0 - atraso + 0.3, dy, 0), paso=4, salto=0.06)
    relleno((-2, -3, 3), (0, 1, 0.8), 50)
    cam((-2.5, -4.5, 0.9), (2.0, -4.5, 0.9), (-2.0, 1.0, 0.6), (2.5, 1.0, 0.7), N, lente=30, fstop=5.6,
        temblor=0.012)


def _arbol_amarrado(J, rot=0.0):
    T.arbol((0, 1.0, 0), alto=6.0, radio=2.6, semilla=3)
    mc = K.mat_textura("soga", (0.25, 0.2, 0.12), (0.42, 0.35, 0.22), escala=40, bump=0.6)
    for z in (0.75, 0.95):
        K.toro("soga", (0, 0.8, z), 0.3, 0.02, mc, escala=(1.0, 0.85, 1))
    pose(J, 0, brazo_i=(0.5, 0.3, 0), brazo_d=(0.5, -0.3, 0))


def p_oido(N):
    """El abuelo se le acerca y le habla al oído; el muchacho, amarrado, ya no puede ni gritar."""
    T.luz_tormenta(N, rayos=(60,))
    E.llano(n_pasto=300, zona=(-4, -2, 4, 4), palmas=((-9, 20),))
    J = S.joven((0, 0.6, 0), rot_z=0.0, cara="triste", sombrero_si=False)
    _arbol_amarrado(J)
    for f in range(0, N, 10):
        pose(J, f, cabeza=(0.35 + 0.05 * math.sin(f * 0.2), 0, 0.15))
    A = S.abuelo((0.55, 0.1, 0), rot_z=PI / 2 + 0.3, cara="enojado")
    caminar(A, 0, 45, (1.3, -0.3, 0), (0.45, 0.2, 0), paso=10)
    reposo(A, 47)
    pose(A, 70, cuerpo=(0.25, 0, 0), cabeza=(0.1, 0, 0.3))
    pose(A, N - 1, cuerpo=(0.28, 0, 0), cabeza=(0.1, 0, 0.3))
    parpadeos(J, "triste", [40, 90], N)
    relleno((-2, -3, 3), (0.2, 0.5, 1.3), 50)
    cam((-0.2, -2.2, 1.45), (-0.1, -1.7, 1.45), (0.2, 0.5, 1.4), (0.2, 0.5, 1.45), N, lente=36, fstop=2.8,
        temblor=0.008)


def p_maldicion2(N):
    """Contrapicado amplio: el abuelo, de pie bajo la tormenta, señala al muchacho amarrado al árbol."""
    T.luz_tormenta(N, rayos=(50, 120, 160))
    E.llano(n_pasto=500, zona=(-5, -2, 5, 6), palmas=((-9, 20), (12, 26)))
    J = S.joven((0, 0.6, 0), rot_z=0.0, cara="miedo", sombrero_si=False)
    _arbol_amarrado(J)
    A = S.abuelo((1.0, -0.6, 0), rot_z=PI / 2 + 0.6, cara="enojado")
    reposo(A, 0)
    pose(A, 20, brazo_d=(-1.5, -0.3, 0), cuerpo=(0.1, 0, 0))
    pose(A, N - 1, brazo_d=(-1.55, -0.3, 0), cuerpo=(0.12, 0, 0))
    poner_cara(A, "grito", 0)
    poner_cara(A, "enojado", 60)
    poner_cara(A, "grito", 90)
    relleno((-2, -3, 3), (0.4, 0.2, 1.0), 50)
    cam((-1.6, -2.8, 0.25), (-1.4, -2.4, 0.3), (0.4, 0.2, 1.3), (0.4, 0.2, 1.4), N, lente=24, fstop=5.6,
        temblor=0.01)


def p_maldicion3(N):
    """La cara del muchacho, amarrado, bajo la lluvia; los perros, el látigo y el ají."""
    T.luz_tormenta(N, rayos=(70,))
    E.llano(n_pasto=200, zona=(-4, -1, 4, 4))
    J = S.joven((0, 0.6, 0), rot_z=0.0, cara="miedo", sombrero_si=False)
    _arbol_amarrado(J)
    for f in range(0, N, 10):
        pose(J, f, cabeza=(0.15 + 0.06 * math.sin(f * 0.3), 0, 0.15 * math.sin(f * 0.17)))
    parpadeos(J, "miedo", [50, 110], N)
    relleno((-1.5, -2, 2.5), (0, 0.6, 1.5), 50)
    cam((0.05, -0.75, 1.32), (0.05, -0.5, 1.3), (0, 0.6, 1.3), (0, 0.6, 1.3), N, lente=40, fstop=2.0,
        temblor=0.006)


def p_calma(N):
    """El viento deja de soplar; la tormenta se abre y sale la luna; muy lejos, un silbido."""
    noche((10, 170, 16), radio=6, luz=0.9, niebla=0.018)
    E.llano(n_pasto=1200, zona=(-8, -6, 8, 14), palmas=((-7, 12), (9, 20), (-15, 34), (14, 40)))
    T.arbol((-2.5, 4, 0), alto=6.0, radio=2.6, semilla=3)
    cam((0.5, -6, 0.6), (0.3, -4.5, 0.9), (0, 20, 2.0), (0, 20, 2.6), N, lente=28, fstop=8, temblor=0.003)


def p_se_va(N):
    """El muchacho se va por la sabana, de espaldas, hasta perderse; nunca más volvió."""
    noche((5, 170, 14), radio=7, luz=0.9, niebla=0.02)
    E.llano(n_pasto=1200, zona=(-7, -3, 7, 14))
    J = S.joven((0, 0, 0), rot_z=PI, cara="triste", sombrero_si=False)
    caminar(J, 0, N - 1, (0, 1.0, 0), (0.3, 7.0, 0), paso=14)
    for f in range(0, N, 20):
        pose(J, f, cabeza=(0.3, 0, 0))
    cam((0.3, -3.0, 1.0), (0.3, -2.6, 1.1), (0.1, 3, 1.0), (0.3, 6, 1.2), N, lente=30, fstop=8)


def p_llaneros(N):
    """Años después: llaneros alrededor de una fogata cuentan que lo han visto."""
    noche((-40, 150, 30), radio=4, luz=0.5)
    E.llano(n_pasto=500, zona=(-6, -2, 6, 6), palmas=((-6, 10), (8, 14)))
    fogon((0, 0, 0), luz=60, N=N)
    gente = []
    for i, (a, cam_, car) in enumerate(((PI * 0.15, (0.6, 0.3, 0.25), "padre"), (PI * 0.6, (0.3, 0.35, 0.5), "viajero"),
                                       (PI * 1.0, (0.55, 0.5, 0.4), "joven"))):
        x, y = 1.0 * math.cos(a), 1.0 * math.sin(a)
        P = llanero("llanero%d" % i, (x, y, 0), rot_z=a - PI / 2, camisa=cam_, caras=car)
        pose(P, 0, pierna_i=(-1.5, 0, 0.1), pierna_d=(-1.5, 0, -0.1), brazo_i=(-0.7, 0.15, 0),
             brazo_d=(-0.7, -0.15, 0), cuerpo=(0.1, 0, 0), baja=0.5 * 0.85)
        gente.append(P)
    H = gente[1]
    for f in range(0, N, 14):
        k = (f // 14) % 2
        pose(H, f, brazo_d=(-1.2 - 0.6 * k, -0.4, 0), cabeza=(0, 0, 0.2 * k))
    poner_cara(gente[0], "miedo", 0)
    poner_cara(gente[2], "miedo", 0)
    poner_cara(H, "normal", 0)
    parpadeos(gente[0], "miedo", [40, 110], N)
    cam((0.3, -2.8, 1.1), (0.2, -2.4, 1.05), (0, 0.2, 0.5), (0, 0.2, 0.55), N, lente=30, fstop=4)


def p_vaga2(N):
    """El Silbón camina junto a una palma: altísimo, más alto que las palmas, desde los pies a la cabeza."""
    noche((-20, 160, 40), radio=6, luz=1.0)
    E.llano(n_pasto=900, zona=(-6, 0.5, 6, 14), palmas=((1.8, 5.5), (-8, 16)))
    Sb = S.silbon((0, 0, 0), rot_z=-PI / 2 + 0.2)
    Sb["raiz"].scale = (1.6, 1.6, 1.6)
    caminar(Sb, 0, N - 1, (-2.5, 5.0, 0), (0.6, 4.4, 0), paso=18, fijos={"brazo_d": CARGA})
    relleno((2, -1, 4), (0, 4.5, 2), 60, radio=3)
    relleno((-1, 9, 4), (0, 4.5, 2.5), 90)
    cam((0.0, -2.5, 0.3), (0.0, -2.7, 0.5), (-1.5, 5, 0.6), (0.3, 5, 4.5), N, lente=24, fstop=5.6)


def p_saco_cerca(N):
    """Primer plano del saco al hombro: los huesos suenan, clac... clac... clac."""
    noche((-60, 120, 30), radio=6, luz=1.0)
    E.llano(n_pasto=500, zona=(-4, -0.5, 4, 6), palmas=((-5, 16),))
    Sb = S.silbon((0, 1.5, 0), rot_z=PI / 2 + 0.6)
    caminar(Sb, 0, N - 1, (-0.4, 1.4, 0), (0.6, 1.4, 0), paso=16, fijos={"brazo_d": CARGA})
    sac = Sb["saco"]
    for f in range(0, N, 8):
        K.clave(sac, f, rotation_euler=(0.12 * math.sin(f / 16 * PI), 0.08 * math.cos(f / 16 * PI), 0))
    relleno((-1, -1, 3), (0, 1.6, 1.9), 60, radio=2)
    relleno((1, 4, 3), (0, 1.6, 2.0), 90)
    c = K.camara((-0.9, -0.3, 1.5), (-0.5, 1.6, 1.5), lente=38, fstop=2.8)
    K.clave(c, 0, location=(-0.9, -0.3, 1.5))
    K.clave(c, N - 1, location=(0.1, -0.3, 1.55))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(-0.55, 1.6, 1.5))
    K.clave(foco, N - 1, location=(0.45, 1.6, 1.55))


def p_silueta2(N):
    """Camina y silba por el horizonte, a contraluz, con la luna enorme detrás: do, re, mi..."""
    E.cielo_noche(0.8)
    E.luna((8, 190, 9.0), radio=13, luz=0.8, niebla=0.0)
    K.niebla(0.006, (0.3, 0.38, 0.6), fin=60)
    E.llano(n_pasto=500, zona=(-5, -6, 5, 2), palmas=((-12, 40), (15, 60), (25, 70)), lejos=False)
    E.chaparros(n=7, lado=(math.radians(100), math.radians(150)))
    E.chaparros(n=6, semilla=9, lado=(math.radians(25), math.radians(78)))
    Sb = S.silbon((0, 40, 0), rot_z=-PI / 2)
    caminar(Sb, 0, N - 1, (6, 40, 0), (-0.5, 40, 0), paso=16, fijos={"brazo_d": CARGA})
    for f in range(0, N, 30):
        pose(Sb, f, cabeza=(-0.25 if (f // 30) % 2 else -0.1, 0, 0))
    cam((1.5, -8, 0.6), (0.5, -7, 0.6), (1.5, 40, 2.6), (0.5, 40, 2.8), N, lente=110, fstop=16, temblor=0)


def p_horizonte(N):
    """Allá donde se pierde la sabana: un llanero chiquito camina por el camino y no se da la vuelta."""
    noche((-30, 160, 26), radio=5, luz=0.9, niebla=0.015)
    E.llano(n_pasto=1400, zona=(-9, -6, 9, 10))
    E.camino(y0=-10, y1=80, x=0.0)
    R = llanero("llanero_h", (0, 0, 0), rot_z=0.0, camisa=(0.5, 0.45, 0.38), caras="padre")
    R["farol"], R["luz"] = S.farol(R["mano_d"])
    caminar(R, 0, N - 1, (0, 22, 0), (0, 16, 0), paso=8, fijos={"brazo_d": (-0.35, -0.12, 0)})
    R["luz"].data.energy = 60
    relleno((3, 10, 4), (0, 18, 1), 150, radio=3)
    cam((1.2, -2, 2.6), (1.0, -1.0, 2.5), (0, 18, 0.9), (0, 16, 0.9), N, lente=55, fstop=11, temblor=0.004)


def p_aprieta(N):
    """El llanero aprieta el paso, con las manos juntas, rezando."""
    noche((-30, 160, 26), radio=5, luz=0.9)
    E.llano(n_pasto=1000, zona=(-7, -3, 7, 12))
    E.camino()
    R = llanero("llanero_h", (0, 0, 0), rot_z=0.0, camisa=(0.5, 0.45, 0.38), caras="padre", cara="miedo")
    caminar(R, 0, N - 1, (0, 4.0, 0), (0, 0.0, 0), paso=6,
            fijos={"brazo_d": (-1.0, -0.5, 0.0), "brazo_i": (-1.0, 0.5, 0.0)})
    parpadeos(R, "miedo", [30, 80], N)
    relleno((2, -3, 3), (0, 1.5, 1.2), 30)
    c = K.camara((0.3, -2.0, 1.4), (0, 4, 1.5), lente=42, fstop=2.8)
    K.clave(c, 0, location=(0.3, -2.0, 1.4))
    K.clave(c, N - 1, location=(0.3, -3.4, 1.4))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(0, 4, 1.5))
    K.clave(foco, N - 1, location=(0, 0, 1.5))
    K.temblor_camara(c, 0.01, 30)


def p_llega_casa(N):
    """El Silbón llega a una casa con la ventana encendida y se para frente a la puerta."""
    noche((-50, 150, 30), radio=5, luz=0.9)
    E.llano(n_pasto=700, zona=(-8, -6, 8, 1), palmas=((-7, 6), (8, 10)))
    E.rancho((0, 2.0, 0), rot=0.0, luz=True)
    Sb = S.silbon((0, 0, 0), rot_z=PI / 2 - 0.2)
    caminar(Sb, 0, N - 1, (-4.5, -1.2, 0), (-0.6, -0.8, 0), paso=16, fijos={"brazo_d": CARGA})
    relleno((1.5, -4, 3), (-1, -1, 1.5), 40, radio=2.5)
    cam((2.5, -7.5, 1.0), (2.2, -6.8, 1.0), (-1.5, 0, 1.5), (-0.5, 0, 1.6), N, lente=28, fstop=5.6)


def p_ventana(N):
    """En la ventana encendida se asoma una silueta que lo oye contar; el Silbón se levanta y se va."""
    sol, casa = S._casa_noche()
    E.huesos_suelo((S.SX - 0.05, S.SY - 0.75))
    Sb = S.silbon((S.SX, S.SY, 0), rot_z=-0.35)
    F = 60
    sil = K.mat("silueta", (0, 0, 0), rough=1, coat=0)
    cab = K.esfera("asoma", (0.9, 0.0 - 2.0 + 2.0, 1.45), 0.17, sil, borde=0, seg=16)
    cab.location = (0.9, -0.03, 1.5)
    hom = K.esfera("asoma_h", (0.9, -0.03, 1.18), 0.26, sil, escala=(1, 0.4, 0.5), borde=0, seg=16)
    for o in (cab, hom):
        E.mostrar([o], F, True)
    for f in range(0, F + 20, 16):
        k = (f // 16) % 2
        S.sentado(Sb, f, brazo=(-1.0 - 0.3 * k, 0.1 + 0.4 * k, 0))
    reposo(Sb, F + 50)
    pose(Sb, F + 50, brazo_d=CARGA, cabeza=(0.1, 0, 0.3), baja=0.0)
    caminar(Sb, F + 60, N - 1, (S.SX, S.SY, 0), (S.SX - 3.0, S.SY - 1.0, 0), paso=16, fijos={"brazo_d": CARGA})
    Sb["raiz"].rotation_euler.z = -0.35
    K.clave(Sb["raiz"], F + 58, rotation_euler=(0, 0, -0.35))
    K.clave(Sb["raiz"], F + 62, rotation_euler=(0, 0, PI / 2 + 0.3))
    relleno((1.5, -4, 3), (S.SX, S.SY, 1.0), 35, radio=2.5)
    cam((2.9, -4.8, 1.0), (2.6, -4.3, 1.0), (0.2, -0.3, 1.2), (-0.4, -0.5, 1.2), N, lente=28, fstop=5.6)


def p_amanecer_casa(N):
    """Amanece sobre la casa con la ventana apagada; nadie despierta."""
    cielo_amanecer()
    llano_tarde(n_pasto=900, zona=(-8, -6, 8, 1))
    E.rancho((0, 2.0, 0), rot=0.0, luz=False)
    E.huesos_suelo((S.SX - 0.05, S.SY - 0.75))
    cam((-2.5, -7.0, 1.0), (-2.2, -6.3, 1.1), (0, 1, 1.4), (0, 1, 1.6), N, lente=28, fstop=8, temblor=0.003)


def p_fiesta(N):
    """Fiesta en el pueblo: bombillos de colores, gente bailando; Ramón se despide y se va con su farol."""
    noche((-40, 150, 30), radio=4, luz=0.6)
    E.llano(n_pasto=200, zona=(-8, 4, 8, 8), palmas=((-7, 9), (8, 12)))
    E.rancho((-3.5, 4.0, 0), rot=0.1, luz=True)
    E.rancho((3.5, 4.5, 0), rot=-0.1, luz=True)
    luces_fiesta(-3.2, 3.2, 1.8, n=16)
    cols = ((0.7, 0.2, 0.25), (0.25, 0.55, 0.3), (0.8, 0.7, 0.2), (0.5, 0.3, 0.6))
    for i, (x, y) in enumerate(((-1.6, 1.4), (-0.7, 2.0), (0.9, 1.7), (1.8, 1.2))):
        if i % 2:
            P = madre((x, y, 0), rot_z=random.uniform(-0.6, 0.6), cara="feliz")
            bpy.data.materials["falda_madre"].node_tree.nodes["Principled BSDF"].inputs[0].default_value = (
                0.7, 0.25, 0.3, 1)
        else:
            P = llanero("baila%d" % i, (x, y, 0), random.uniform(-0.6, 0.6), camisa=cols[i], caras="padre",
                        cara="feliz")
        baile(P, 0, N - 1, vel=random.uniform(6, 9), semilla=i)
    R = ramon((0, 0, 0), rot_z=0, cara="feliz")
    caminar(R, 0, N - 1, (0.2, 0.6, 0), (0.6, -2.6, 0), paso=10, fijos={"brazo_d": (-0.35, -0.12, 0)})
    for f in (30, 40, 50, 60):
        pose(R, f, brazo_i=(-2.6, 0.5 if f % 20 else 0.1, 0))
    pose(R, 70, brazo_i=(0, 0.12, 0))
    parpadeos(R, "feliz", [100], N)
    cam((1.0, -5.0, 1.3), (0.9, -4.6, 1.3), (0.2, 0.5, 1.2), (0.4, -1.5, 1.2), N, lente=30, fstop=4)


def p_ramon_camino(N, silba=200):
    """Ramón vuelve solo por el camino con su farol, contento; empieza a silbar."""
    noche((25, 170, 20), radio=5, luz=0.9)
    E.llano(n_pasto=1000, zona=(-7, -2, 7, 16), palmas=((-6, 12), (9, 24)))
    E.camino()
    R = ramon((0, 0, 0), rot_z=0.0, cara="feliz")
    caminar(R, 0, N - 1, (0.1, 4.5, 0), (0.0, -0.5, 0), paso=11, fijos={"brazo_d": (-0.35, -0.12, 0)})
    for f in range(0, N, 22):
        pose(R, f, cabeza=(0, 0, 0.12 * math.sin(f * 0.1)))
    parpadeos(R, "feliz", range(50, N, 80), N)
    # boca de silbido (la «o»)
    mo = K.mat("boca_o", (0.08, 0.04, 0.03), rough=0.6)
    o = K.esfera("silbido", (0, -0.24, -0.08), 0.03, mo, padre=R["cabeza"], borde=0, seg=10)
    o.hide_render = True
    o.keyframe_insert("hide_render", frame=0)
    o.hide_render = False
    o.keyframe_insert("hide_render", frame=silba)
    relleno((2, -3, 3), (0, 1, 1.2), 25)
    c = K.camara((0.5, -2.8, 1.5), (0, 2.0, 1.5), lente=34, fstop=2.8)
    K.clave(c, 0, location=(0.6, -1.0, 1.55))
    K.clave(c, N - 1, location=(0.45, -2.3, 1.5))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(0.1, 4.5, 1.5))
    K.clave(foco, N - 1, location=(0, -0.5, 1.5))
    K.temblor_camara(c, 0.006, 35)


def p_respuesta(N):
    """Desde muy, muy lejos, alguien le respondió: la silueta diminuta en el horizonte."""
    E.cielo_noche(0.9)
    E.luna((-22, 190, 7), radio=9, luz=0.8, niebla=0.0)
    K.niebla(0.008, (0.3, 0.38, 0.6), fin=70)
    E.llano(n_pasto=1000, zona=(-6, -6, 6, 4), palmas=((-10, 40), (12, 55)))
    Sb = S.silbon((-7, 60, 0), rot_z=PI / 2)
    caminar(Sb, 0, N - 1, (-8.2, 60, 0), (-6.8, 60, 0), paso=18, fijos={"brazo_d": CARGA})
    cam((0, -6, 1.0), (0, -4.5, 1.0), (-6.5, 60, 2.2), (-6.8, 60, 2.2), N, lente=60, fstop=16, temblor=0.003)


def p_se_detiene(N):
    """Ramón se detiene; se le quita la alegría de golpe; mira hacia el horizonte."""
    noche((25, 170, 20), radio=5, luz=0.9)
    E.llano(n_pasto=700, zona=(-6, -1, 6, 10), palmas=((-6, 12), (9, 24)))
    E.camino()
    R = ramon((0, 0.5, 0), rot_z=0.0, cara="feliz")
    caminar(R, 0, 18, (0, 0.8, 0), (0, 0.5, 0), paso=9, fijos={"brazo_d": (-0.35, -0.12, 0)})
    reposo(R, 22)
    pose(R, 22, brazo_d=(-0.35, -0.12, 0))
    pose(R, 60, cabeza=(-0.1, 0, 0.6))
    pose(R, N - 1, cabeza=(-0.1, 0, 0.7))
    poner_cara(R, "feliz", 0)
    poner_cara(R, "normal", 20)
    poner_cara(R, "miedo", 45)
    relleno((1.5, -2, 3), (0, 0.5, 1.2), 25)
    cam((0.4, -2.0, 1.3), (0.35, -1.6, 1.3), (0, 0.5, 1.25), (0, 0.5, 1.25), N, lente=38, fstop=2.8)


def p_recuerda(N):
    """«Si lo oyes lejos... está a tu lado.» Ramón, pálido, no se da la vuelta; siente el frío en la nuca."""
    noche((25, 170, 20), radio=5, luz=0.8)
    E.llano(n_pasto=400, zona=(-4, -1, 4, 6))
    E.camino()
    R = ramon((0, 0.5, 0), rot_z=0.0, cara="miedo")
    reposo(R, 0)
    pose(R, 0, brazo_d=(-0.35, -0.12, 0))
    for f in range(0, N, 6):
        pose(R, f, cuerpo=(0, 0.015 * (1 if (f // 6) % 2 else -1), 0))
    parpadeos(R, "miedo", [60, 140], N)
    relleno((1.5, -2, 3), (0, 0.5, 1.5), 25)
    relleno((-1, 3, 3), (0, 0.5, 1.6), 60, radio=1.0)
    cam((0.05, -1.15, 1.32), (0.05, -0.9, 1.3), (0, 0.5, 1.3), (0, 0.5, 1.3), N, lente=40, fstop=2.0,
        temblor=0.004)


def _sol_detras(intensidad=3.0):
    """Luna baja detrás de Ramón: las sombras se estiran hacia la cámara."""
    l = K.luz("SUN", (0, 0, 20), intensidad, (0.65, 0.75, 1.0), rot=(-1.33, 0, 0), angulo=math.radians(0.6))
    return l


def p_sombra(N):
    """La sombra larga, muy larga, se estira sobre el camino delante de los pies de Ramón."""
    E.cielo_noche(0.6)
    K.luz("SUN", (0, 0, 20), 0.15, (0.4, 0.5, 0.8), rot=(math.radians(120), 0, math.radians(160)), sombra=False)
    _sol_detras(3.5)
    E.suelo_llano()
    E.pasto((-5, -6, -1.0, 6), 500)
    E.pasto((1.0, -6, 5, 6), 500, semilla=7)
    E.camino(y0=-20, y1=40, ancho=2.0)
    R = ramon((0, 0, 0), rot_z=0.0, cara="miedo")
    reposo(R, 0)
    pose(R, 0, brazo_d=(-0.35, -0.12, 0))
    R["luz"].data.energy = 8
    Sb = S.silbon((0, 0, 0), rot_z=0.0)
    Sb["raiz"].scale = (1.2, 1.2, 1.2)
    K.clave(Sb["raiz"], 0, location=(0.1, 9.0, 0))
    K.clave(Sb["raiz"], int(N * 0.7), location=(0.1, 1.0, 0))
    K.clave(Sb["raiz"], N - 1, location=(0.1, 0.9, 0))
    c = K.camara((0.5, -4.5, 1.1), (0, -2.5, 0.0), lente=26, fstop=5.6)
    K.clave(c, 0, location=(0.6, -4.8, 1.0))
    K.clave(c, N - 1, location=(0.4, -5.6, 1.6))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(0, -1.5, 0.2))
    K.clave(foco, N - 1, location=(0, -2.5, 0.5))


def p_detras(N, cierra=220):
    """Justo detrás de él, el saco se mueve; Ramón cierra los ojos. El Silbón, enorme y borroso, atrás."""
    noche((25, 170, 20), radio=5, luz=0.7)
    E.llano(n_pasto=400, zona=(-4, -1, 4, 6))
    E.camino()
    R = ramon((0, 0.5, 0), rot_z=0.0, cara="miedo")
    reposo(R, 0)
    pose(R, 0, brazo_d=(-0.35, -0.12, 0))
    Sb = S.silbon((0.35, 1.5, 0), rot_z=0.1)
    pose(Sb, 0, cabeza=(0.5, 0, 0))
    sac = Sb["saco"]
    for f in range(0, N, 10):
        K.clave(sac, f, rotation_euler=(0.1 * math.sin(f * 0.4), 0, 0))
    poner_cara(R, "miedo", 0)
    poner_cara(R, "parpadeo", cierra)
    relleno((1.5, -2, 3), (0, 0.5, 1.5), 25)
    relleno((0.5, 3.5, 3), (0.35, 1.5, 2.3), 40, radio=1.0)
    cam((0.0, -1.5, 1.4), (0.0, -1.15, 1.4), (0, 0.5, 1.45), (0, 0.5, 1.45), N, lente=34, fstop=2.0,
        temblor=0.003)


def p_perros_casa(N):
    """Desde una casa cercana empiezan a ladrar los perros: primero uno, después todos."""
    noche((-40, 160, 25), radio=5, luz=0.9)
    E.llano(n_pasto=400, zona=(-7, 1.8, 7, 3.5), palmas=((-8, 10),))
    E.rancho((0.5, 4.5, 0), rot=0.0, luz=True)
    T.cerca(-5, 1.6, 5, 1.6, n=8)
    perros = []
    for i, x in enumerate((-1.5, 0.0, 1.4, 2.6)):
        d = perro("perro%d" % i, (x, 0.9, 0), rot_z=-PI / 2 + random.uniform(-0.3, 0.3),
                  color=((0.25, 0.16, 0.08), (0.1, 0.08, 0.06), (0.6, 0.55, 0.45), (0.35, 0.25, 0.15))[i])
        perros.append(d)
    ladrar(perros[1], 0, N - 1, ritmo=10)
    for i, d in enumerate((perros[0], perros[2], perros[3])):
        ladrar(d, 25 + i * 6, N - 1, ritmo=8 + i)
    relleno((0, -3, 3), (0.5, 0.9, 0.5), 90)
    relleno((0.5, 3.0, 2.5), (0.5, 0.9, 0.5), 60, radio=1.0)
    cam((0.3, -2.8, 1.0), (0.3, -2.3, 0.9), (0.4, 0.9, 0.4), (0.4, 0.9, 0.45), N, lente=30, fstop=4,
        temblor=0.006)


def p_mira_atras(N):
    """Ramón por fin mira atrás: no hay nadie. Solo el camino, el pasto y la luna."""
    noche((-10, 170, 16), radio=7, luz=0.9)
    E.llano(n_pasto=1000, zona=(-7, -1, 7, 14), palmas=((-6, 12), (9, 24)))
    E.camino()
    R = ramon((0.0, -0.6, 0), rot_z=PI, cara="miedo")
    reposo(R, 0)
    pose(R, 0, brazo_d=(-0.35, -0.12, 0))
    parpadeos(R, "miedo", [80, 170], N)
    relleno((1, -3, 3), (0, -0.6, 1.2), 20)
    c = K.camara((0.5, -2.5, 1.5), (0, -0.6, 1.4), lente=34, fstop=4)
    K.clave(c, 0, location=(0.5, -2.5, 1.5))
    K.clave(c, N - 1, location=(0.4, -3.8, 1.6))
    foco = bpy.data.objects[c["foco"]]
    K.clave(foco, 0, location=(0, 0, 1.4))
    K.clave(foco, N - 1, location=(0, 8, 1.6))


def p_hueso(N):
    """En la tierra, junto a sus botas, un hueso pequeño. Blanco. Viejo."""
    noche((-10, 170, 16), radio=7, luz=0.8)
    E.suelo_llano()
    E.camino()
    E.pasto((-2, -1, -0.75, 2), 300, alto=(0.15, 0.45))
    E.pasto((0.75, -1, 2, 2), 300, alto=(0.15, 0.45), semilla=6)
    R = ramon((0.0, 0.3, 0), rot_z=PI, cara="miedo")
    reposo(R, 0)
    mh = K.mat_textura("hueso_p", (0.6, 0.56, 0.47), (0.85, 0.8, 0.7), escala=8, bump=0.3, rough=0.6)
    K.cilindro("hueso", (0.15, -0.05, 0.02), 0.012, 0.16, mh, rot=(PI / 2, 0, 0.7), borde=0, seg=8)
    for s in (-1, 1):
        K.esfera("cabo", (0.15 + s * 0.08 * math.sin(0.7) * -1, -0.05 + s * 0.08 * math.cos(0.7), 0.02), 0.02, mh,
                 borde=0, seg=10)
    relleno((-0.8, -1.0, 1.0), (0.15, -0.05, 0.0), 10, radio=0.5)
    cam((0.35, -0.75, 0.25), (0.3, -0.6, 0.2), (0.15, -0.05, 0.02), (0.15, -0.05, 0.02), N, lente=40, fstop=2.0,
        temblor=0.002)


def p_amanecer_ramon(N):
    """Ramón llega a su casa con el amanecer."""
    cielo_amanecer()
    llano_tarde(n_pasto=900, zona=(-8, -4, 8, 8))
    E.camino()
    E.rancho((-1.5, 6.0, 0), rot=0.2, luz=False)
    R = ramon((0, 0, 0), rot_z=PI, cara="triste", con_farol=True)
    R["luz"].data.energy = 3
    caminar(R, 0, N - 1, (0.1, 0.5, 0), (-0.3, 4.0, 0), paso=12, fijos={"brazo_d": (-0.2, -0.12, 0)})
    cam((1.2, -3.5, 1.2), (1.0, -3.0, 1.3), (0, 2, 1.2), (-0.4, 4.5, 1.3), N, lente=30, fstop=8)


def p_viejo(N):
    """Meses después, Ramón tiene el pelo blanco; el viento sopla fuerte y él se queda callado, escuchando."""
    cielo_dia_tarde()
    llano_tarde(n_pasto=500, zona=(-5, -2, 5, 6))
    E.rancho((0, 3.2, 0), rot=0.0, luz=False)
    mm = K.mat_textura("banco", (0.1, 0.06, 0.03), (0.2, 0.13, 0.07), escala=3, bump=0.4)
    K.caja("banco", (-0.6, 0.6, 0.3), (0.8, 0.35, 0.06), mm, borde=0, bisel=0.01)
    R = ramon((-0.6, 0.55, 0), rot_z=0.15, cara="triste", con_farol=False, viejo=True)
    pose(R, 0, pierna_i=(-1.5, 0, 0.1), pierna_d=(-1.5, 0, -0.1), brazo_i=(-0.6, 0.15, 0), brazo_d=(-0.6, -0.15, 0),
         cuerpo=(0.1, 0, 0), baja=0.42 + 0.06)
    pose(R, 60, cabeza=(0, 0, 0))
    pose(R, 110, cabeza=(-0.05, 0, 0.5))
    pose(R, N - 1, cabeza=(-0.05, 0, 0.55))
    parpadeos(R, "triste", [40, 160], N)
    relleno((-1, -3, 2), (-0.6, 0.5, 0.9), 40, (1.0, 0.75, 0.55))
    cam((0.6, -2.6, 1.0), (0.2, -1.8, 1.0), (-0.5, 0.5, 1.0), (-0.6, 0.5, 1.05), N, lente=34, fstop=2.8)


def p_sigue(N):
    """El Silbón sigue ahí: camina por la sabana con su saco al hombro, buscando a quien lo llame."""
    noche((-30, 160, 30), radio=6, luz=1.0)
    E.llano(n_pasto=1200, zona=(-7, -1, 7, 12), palmas=((-6, 14), (9, 22)))
    Sb = S.silbon((0, 0, 0), rot_z=-PI / 2 + 0.3)
    caminar(Sb, 0, N - 1, (3.5, 4.0, 0), (-1.5, 3.0, 0), paso=16, fijos={"brazo_d": CARGA})
    relleno((2, -1, 4), (0, 3.5, 1.8), 50, radio=3)
    relleno((-1, 8, 3), (0, 3.5, 2.0), 80)
    cam((1.0, -3.5, 1.0), (0.2, -3.5, 1.1), (2.5, 4, 1.9), (-1.0, 3.2, 2.0), N, lente=30, fstop=5.6)


def p_noche_llano(N):
    """El llano de noche, en silencio: si oyes un silbido muy lejos... no te des la vuelta."""
    noche((-25, 170, 12), radio=8, luz=1.0, niebla=0.018)
    E.llano(n_pasto=1400, zona=(-9, -6, 9, 14), palmas=((-6, 14), (7, 22), (-14, 40), (18, 55)))
    E.rancho((10, 40, 0), rot=0.4)
    Sb = S.silbon((0, 0, 0), rot_z=PI / 2)
    Sb["raiz"].scale = (1.5, 1.5, 1.5)
    caminar(Sb, 0, N - 1, (-14, 70, 0), (-11, 70, 0), paso=18, fijos={"brazo_d": CARGA})
    cam((0, -6, 0.7), (0, -3.0, 0.9), (-4, 30, 2.0), (-4, 30, 2.3), N, lente=28, fstop=8, temblor=0.003)


PLANOS = {
    "llano": S.plano_llano, "camino_noche": p_camino_noche, "silueta": S.plano_silueta, "vaga": S.plano_vaga,
    "rancho_tarde": p_rancho_tarde, "ganado": p_ganado, "fogon": p_fogon, "abuelo_banco": p_abuelo_banco,
    "hijo": p_hijo, "rabieta": p_rabieta, "familia": p_familia, "abuelo_cabeza": p_abuelo_cabeza,
    "antojo": p_antojo, "sale_caza": p_sale_caza, "chaparral": p_chaparral, "vacio": p_vacio,
    "regreso": p_regreso, "puerta": p_puerta, "rabia": p_rabia, "pelea": S.plano_pelea, "casa_lejos": p_casa_lejos,
    "farol": S.plano_farol, "caido": p_caido, "madre_grito": p_madre_grito, "abuelo_sale": p_abuelo_sale,
    "abuelo_mira": p_abuelo_mira, "tormenta": p_tormenta, "arrastra": p_arrastra, "arbol": S.plano_arbol,
    "perros": p_perros, "oido": p_oido, "maldicion": S.plano_maldicion, "maldicion2": p_maldicion2,
    "maldicion3": p_maldicion3, "calma": p_calma, "se_va": p_se_va, "llaneros": p_llaneros, "vaga2": p_vaga2,
    "saco": S.plano_saco, "saco_cerca": p_saco_cerca, "silueta2": p_silueta2, "cerca": S.plano_cerca,
    "lejos": S.plano_lejos, "horizonte": p_horizonte, "aprieta": p_aprieta, "llega_casa": p_llega_casa,
    "casa": S.plano_casa, "ventana": p_ventana, "nadie": S.plano_nadie, "amanecer_casa": p_amanecer_casa,
    "fiesta": p_fiesta, "ramon_camino": p_ramon_camino, "respuesta": p_respuesta, "se_detiene": p_se_detiene,
    "recuerda": p_recuerda, "sombra": p_sombra, "detras": p_detras, "perros_casa": p_perros_casa,
    "mira_atras": p_mira_atras, "hueso": p_hueso, "amanecer_ramon": p_amanecer_ramon, "viejo": p_viejo,
    "sigue": p_sigue, "noche_llano": p_noche_llano, "final": S.plano_final,
}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    nombre, N, out = argv[0], int(argv[1]), argv[2]
    ancho, alto, muestras, paso = (int(a) for a in argv[3:7]) if len(argv) >= 7 else (960, 540, 6, 2)
    prueba = float(argv[7]) if len(argv) >= 8 else None
    s = K.escena_nueva(ancho, alto, 30, muestras)
    s.view_settings.look = "Medium High Contrast"
    random.seed(11)
    PLANOS[nombre](N)
    s.frame_start, s.frame_end, s.frame_step = 0, N - 1, paso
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
