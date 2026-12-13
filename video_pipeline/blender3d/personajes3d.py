# -*- coding: utf-8 -*-
"""
personajes3d.py — personajes tipo "muñeco articulado" (cabeza grande, lentes
redondos, sombrero, extremidades cilíndricas) construidos con primitivas.

Cada personaje devuelve un dict con sus pivotes para animarlo:
    raiz, cadera, torso, cabeza, hombro_i/d, codo_i/d, pierna_i/d, ojos, parpados
Mira hacia -Y (hacia la cámara).
"""
import math

import os

from kit3d import caja, cilindro, esfera, mat, mat_emision, mat_imagen, plano, vacio

DIR_CARAS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "caras")

PIEL_MORENA = (0.42, 0.22, 0.12)
PIEL_CLARA = (0.75, 0.5, 0.35)
PIEL_PALIDA = (0.82, 0.8, 0.78)
NEGRO = (0.02, 0.02, 0.025)
BLANCO = (0.9, 0.88, 0.85)


def personaje(nombre="aldeano", pos=(0, 0, 0), cara="aldeano", expresion="normal",
              camisa=(0.8, 0.72, 0.58), pantalon=(0.38, 0.3, 0.24), botas=(0.22, 0.12, 0.06),
              piel=(0.3, 0.16, 0.09), tirantes=(0.28, 0.14, 0.06), chaleco=None, saco=None,
              corbata=None, sombrero="ranchero", color_sombrero=(0.62, 0.5, 0.34),
              banda=(0.2, 0.1, 0.05), vestido=None, rebozo=None, guantes=False, pezunas=False,
              trenzas=False, chongo=None, escala=1.0, borde=0.007):
    """Muñeco estilo "juguete de madera": cuerpo de bloques redondeados mate y
    cabeza-disco con la cara dibujada en 2D (textura de caras/)."""
    P = {}
    raiz = vacio(nombre, pos)
    raiz.scale = (escala, escala, escala)
    P["raiz"] = raiz
    mate = dict(rough=0.75, coat=0.03, spec=0.25)
    m_piel = mat("piel_" + nombre, piel, **mate)
    m_cam = mat("camisa_" + nombre, camisa, **mate)
    m_pan = mat("pant_" + nombre, pantalon, **mate)
    m_bot = mat("botas_" + nombre, botas, rough=0.55, coat=0.1)
    m_saco = mat("saco_" + nombre, saco, rough=0.6, coat=0.05) if saco else None
    m_oro = mat("oro", (0.75, 0.55, 0.12), rough=0.3, coat=0.3, spec=0.8)

    cadera = vacio("cadera", (0, 0, 0.6), raiz)
    P["cadera"] = cadera
    for lado, sx in (("i", -1), ("d", 1)):
        piv = vacio("pierna_" + lado, (sx * 0.095, 0, 0), cadera)
        P["pierna_" + lado] = piv
        if vestido is None:
            caja("pierna", (0, 0, -0.26), (0.13, 0.13, 0.5), m_saco or m_pan, padre=piv,
                 borde=borde, bisel=0.05)
        else:
            caja("pierna", (0, 0, -0.3), (0.08, 0.08, 0.42), m_piel, padre=piv, borde=borde,
                 bisel=0.03)
        if pezunas:
            cilindro("pezuna", (0, -0.01, -0.53), 0.08, 0.13, mat("pezuna", (0.02, 0.015, 0.015),
                                                                   rough=0.25, coat=0.6),
                     padre=piv, borde=borde, radio2=0.06)
            caja("hendidura", (0, -0.075, -0.55), (0.014, 0.06, 0.1),
                 mat("negro", (0.01, 0.01, 0.01)), padre=piv, borde=0, bisel=0)
            esfera("pelaje", (0, 0, -0.46), 0.09, mat("pelaje", (0.07, 0.05, 0.04), rough=0.95),
                   escala=(1, 1, 0.5), padre=piv, borde=borde, seg=12)
        else:
            caja("bota", (0, -0.03, -0.54), (0.14, 0.21, 0.09), m_bot, padre=piv, borde=borde,
                 bisel=0.035)
            caja("suela", (0, -0.03, -0.585), (0.145, 0.215, 0.02),
                 mat("suela", (0.5, 0.35, 0.2), **mate), padre=piv, borde=0, bisel=0.008)

    torso = vacio("torso", (0, 0, 0.0), cadera)
    P["torso"] = torso
    if vestido is not None:
        m_v = mat("vestido_" + nombre, vestido, **mate)
        cilindro("falda", (0, 0, -0.06), 0.25, 0.4, m_v, padre=torso, borde=borde, radio2=0.15,
                 seg=24)
        caja("blusa", (0, 0, 0.3), (0.3, 0.2, 0.36), m_v, padre=torso, borde=borde, bisel=0.06)
        cilindro("bordado", (0, 0, -0.235), 0.24, 0.05, mat("bordado", (0.7, 0.12, 0.12), **mate),
                 padre=torso, borde=0, radio2=0.225, seg=24)
    else:
        caja("torso", (0, 0, 0.22), (0.34, 0.21, 0.46), m_saco or m_cam, padre=torso, borde=borde,
             bisel=0.06)
        caja("cinto", (0, 0, 0.02), (0.345, 0.215, 0.06), mat("cinto", (0.22, 0.11, 0.05), **mate),
             padre=torso, borde=borde, bisel=0.012)
        caja("hebilla", (0, -0.11, 0.02), (0.075, 0.02, 0.055), m_oro, padre=torso, borde=0.005,
             bisel=0.006)
        if saco is not None:
            caja("pechera", (0, -0.1, 0.3), (0.1, 0.02, 0.22), mat("camisa_bl", (0.85, 0.85, 0.82),
                                                                  **mate),
                 padre=torso, borde=0, bisel=0.01)
            if corbata:
                caja("corbata", (0, -0.114, 0.27), (0.04, 0.02, 0.2), mat("corbata", corbata,
                                                                         rough=0.4),
                     padre=torso, borde=0.005, bisel=0.008)
        else:
            for z in (0.12, 0.2, 0.28, 0.36):
                esfera("boton", (0, -0.108, z), 0.012, mat("boton", (0.5, 0.42, 0.32)), padre=torso,
                       borde=0, seg=10)
            if chaleco is not None:
                for sx in (-1, 1):
                    caja("chaleco", (sx * 0.11, -0.004, 0.23), (0.12, 0.22, 0.42),
                         mat("chaleco_" + nombre, chaleco, **mate), padre=torso, borde=borde,
                         bisel=0.04)
            else:
                for sx in (-1, 1):
                    caja("tirante", (sx * 0.085, -0.108, 0.24), (0.035, 0.012, 0.42),
                         mat("tirante_" + nombre, tirantes, **mate), padre=torso, borde=0.004,
                         bisel=0.004)
    if rebozo is not None:
        caja("rebozo", (0, 0, 0.42), (0.38, 0.25, 0.12), mat("rebozo", rebozo, rough=0.9),
             padre=torso, borde=borde, bisel=0.05)

    m_manga = m_saco or (mat("vestido_" + nombre, vestido, **mate) if vestido else m_cam)
    m_mano = mat("guante", (0.92, 0.92, 0.9), rough=0.6) if guantes else m_piel
    for lado, sx in (("i", -1), ("d", 1)):
        hombro = vacio("hombro_" + lado, (sx * 0.225, 0, 0.4), torso)
        P["hombro_" + lado] = hombro
        caja("brazo", (0, 0, -0.13), (0.115, 0.12, 0.3), m_manga, padre=hombro, borde=borde,
             bisel=0.05)
        codo = vacio("codo_" + lado, (0, 0, -0.27), hombro)
        P["codo_" + lado] = codo
        caja("antebrazo", (0, 0, -0.1), (0.105, 0.11, 0.24), m_manga, padre=codo, borde=borde,
             bisel=0.045)
        esfera("mano", (0, -0.005, -0.26), 0.07, m_mano, escala=(1, 0.6, 1.1), padre=codo,
               borde=borde, seg=20)

    # cabeza: el pivote está en la base del cuello (encima del torso) para que gire desde ahí
    cabeza = vacio("cabeza", (0, 0, 0.47), torso)
    P["cabeza"] = cabeza
    caja("cuello", (0, 0, 0.0), (0.09, 0.09, 0.08), m_piel, padre=cabeza, borde=borde, bisel=0.02)
    R_C = 0.245
    D = 0.25               # centro del disco
    cilindro("disco", (0, 0.02, D), R_C * 0.985, 0.1, m_piel, rot=(math.pi / 2, 0, 0),
             padre=cabeza, borde=borde, seg=48)
    for sx in (-1, 1):
        esfera("oreja", (sx * R_C * 0.98, 0.02, D - 0.02), 0.055, m_piel, escala=(0.45, 0.8, 1),
               padre=cabeza, borde=borde, seg=16)
    base = DIR_CARAS + "/%s_%s" % (cara, expresion)
    c_abierta = plano("cara", (0, -0.034, D), (2 * R_C, 2 * R_C, 1), mat_imagen(base + ".png"),
                      rot=(math.pi / 2, 0, 0), padre=cabeza)
    c_cerrada = plano("cara_c", (0, -0.035, D), (2 * R_C, 2 * R_C, 1),
                      mat_imagen(base + "_cerrados.png"), rot=(math.pi / 2, 0, 0), padre=cabeza)
    c_cerrada.scale = (0, 0, 0)
    pelo = {"abuela": (0.6, 0.6, 0.62)}.get(cara, (0.03, 0.022, 0.018))
    cilindro("nuca", (0, 0.075, D + 0.01), R_C * 0.93, 0.012, mat("nuca_" + nombre, pelo, rough=0.6),
             rot=(math.pi / 2, 0, 0), padre=cabeza, borde=0, seg=40)
    P["cara"], P["cara_c"] = c_abierta, c_cerrada
    if trenzas:
        m_pelo = mat("pelo_" + nombre, (0.03, 0.02, 0.015), rough=0.5)
        for sx in (-1, 1):
            for i in range(5):
                esfera("trenza", (sx * 0.23, 0.04, D - 0.13 - i * 0.07), 0.045, m_pelo,
                       padre=cabeza, borde=borde, seg=14)
            esfera("liston", (sx * 0.23, 0.04, D - 0.48), 0.04, mat("liston", (0.75, 0.05, 0.1)),
                   escala=(1.6, 0.6, 0.8), padre=cabeza, borde=borde, seg=14)
    if chongo is not None:
        esfera("chongo", (0, 0.1, D + 0.27), 0.1, mat("chongo", chongo, rough=0.6), padre=cabeza,
               borde=borde)
    if sombrero == "ranchero":
        m_s = mat("sombrero_" + nombre, color_sombrero, rough=0.8, coat=0.02, spec=0.2)
        cilindro("ala", (0, 0.04, D + 0.22), 0.42, 0.03, m_s, padre=cabeza, borde=borde, seg=40)
        cilindro("copa", (0, 0.04, D + 0.32), 0.2, 0.2, m_s, padre=cabeza, borde=borde, radio2=0.16,
                 seg=32)
        caja("hendidura", (0, 0.04, D + 0.425), (0.05, 0.25, 0.03), m_s, padre=cabeza, borde=0,
             bisel=0.01)
        cilindro("banda", (0, 0.04, D + 0.255), 0.199, 0.045, mat("banda_" + nombre, banda, **mate),
                 padre=cabeza, borde=0, radio2=0.19, seg=32)
    elif sombrero == "copa":
        m_s = mat("chistera", (0.03, 0.02, 0.03), rough=0.45, coat=0.2)
        cilindro("ala", (0, 0.04, D + 0.22), 0.3, 0.025, m_s, padre=cabeza, borde=borde, seg=40)
        cilindro("copa", (0, 0.04, D + 0.44), 0.2, 0.44, m_s, padre=cabeza, borde=borde, seg=32)
        cilindro("banda", (0, 0.04, D + 0.27), 0.205, 0.07, mat("banda_morada", (0.45, 0.05, 0.4),
                                                              rough=0.5),
                 padre=cabeza, borde=0, seg=32)
    elif sombrero == "fedora":
        m_s = mat("fedora", (0.02, 0.02, 0.025), rough=0.5, coat=0.15)
        cilindro("ala", (0, 0.04, D + 0.22), 0.36, 0.025, m_s, padre=cabeza, borde=borde, seg=40)
        cilindro("copa", (0, 0.04, D + 0.33), 0.21, 0.22, m_s, padre=cabeza, borde=borde,
                 radio2=0.17, seg=32)
        cilindro("banda", (0, 0.04, D + 0.26), 0.208, 0.05, mat("banda_roja", (0.55, 0.02, 0.03),
                                                              rough=0.5),
                 padre=cabeza, borde=0, radio2=0.2, seg=32)
    return P


# atajos para el reparto de la leyenda -------------------------------------
def forastero(pos=(0, 0, 0), escala=1.0, expresion="diabolico", pezunas=False):
    return personaje("forastero", pos, cara="forastero", expresion=expresion,
                     saco=(0.02, 0.02, 0.025), pantalon=(0.02, 0.02, 0.025),
                     botas=(0.01, 0.01, 0.01), piel=(0.75, 0.73, 0.7), corbata=(0.55, 0.02, 0.03),
                     sombrero="fedora", guantes=True, pezunas=pezunas, escala=escala)


def lupita(pos=(0, 0, 0), escala=1.0, expresion="feliz"):
    return personaje("lupita", pos, cara="lupita", expresion=expresion, piel=(0.55, 0.33, 0.2),
                     vestido=(0.85, 0.8, 0.7), sombrero=None, trenzas=True, escala=escala)


def abuela(pos=(0, 0, 0), escala=1.0, expresion="miedo"):
    return personaje("abuela", pos, cara="abuela", expresion=expresion, piel=(0.28, 0.15, 0.08),
                     vestido=(0.55, 0.22, 0.2), rebozo=(0.18, 0.1, 0.16), sombrero=None,
                     chongo=(0.62, 0.62, 0.66), escala=escala)


def aldeano(pos=(0, 0, 0), escala=1.0, variante=0, expresion="feliz"):
    v = variante % 4
    if v == 3:
        return personaje("aldeana%d" % variante, pos, cara="aldeana", expresion=expresion,
                         piel=(0.3, 0.16, 0.09),
                         vestido=[(0.6, 0.18, 0.22), (0.2, 0.4, 0.5)][variante % 2], sombrero=None,
                         trenzas=True, escala=escala)
    camisas = [(0.8, 0.72, 0.58), (0.62, 0.28, 0.12), (0.75, 0.7, 0.6)]
    chalecos = [None, None, (0.3, 0.17, 0.08)]
    return personaje("aldeano%d" % variante, pos, cara="aldeano" if v != 1 else "aldeano2",
                     expresion=expresion, camisa=camisas[v], chaleco=chalecos[v], escala=escala)


# reparto de «La feria de los sábados» ---------------------------------------
def feriante(pos=(0, 0, 0), escala=1.0, expresion="feliz"):
    return personaje("feriante", pos, cara="feriante", expresion=expresion,
                     camisa=(0.85, 0.82, 0.78), chaleco=(0.62, 0.04, 0.1), pantalon=(0.08, 0.06, 0.1),
                     botas=(0.02, 0.02, 0.02), piel=(0.78, 0.68, 0.6), sombrero="copa",
                     guantes=True, escala=escala)


def beto(pos=(0, 0, 0), escala=0.8, expresion="feliz", nombre="beto"):
    return personaje(nombre, pos, cara="beto", expresion=expresion, camisa=(0.2, 0.45, 0.75),
                     pantalon=(0.35, 0.28, 0.2), piel=(0.5, 0.3, 0.18), tirantes=(0.55, 0.1, 0.08),
                     sombrero=None, escala=escala)


# reparto de «El túnel de la feria» ----------------------------------------------
def paco(pos=(0, 0, 0), escala=0.78, expresion="feliz"):
    return personaje("paco", pos, cara="paco", expresion=expresion, camisa=(0.85, 0.55, 0.1),
                     pantalon=(0.2, 0.25, 0.4), piel=(0.62, 0.42, 0.28), tirantes=(0.2, 0.3, 0.55),
                     sombrero=None, escala=escala)


def viejo(pos=(0, 0, 0), escala=1.0, expresion="normal"):
    P = personaje("viejo", pos, cara="viejo", expresion=expresion, camisa=(0.78, 0.74, 0.66),
                  pantalon=(0.3, 0.26, 0.22), piel=(0.36, 0.22, 0.14),
                  chaleco=(0.18, 0.12, 0.08), sombrero="ranchero",
                  color_sombrero=(0.55, 0.45, 0.3), escala=escala)
    # bastón en la mano izquierda
    cilindro("baston", (0, -0.03, -0.5), 0.018, 0.85,
             mat("baston", (0.25, 0.14, 0.06), rough=0.6), padre=P["codo_i"], borde=0.004, seg=8)
    return P


def sombra(pos=(0, 0, 0), escala=1.0, nombre="sombra"):
    """Figura negra alta y delgada con ojos blancos tenues."""
    P = {}
    raiz = vacio(nombre, pos)
    raiz.scale = (escala, escala, escala)
    P["raiz"] = raiz
    negro = mat("sombra", (0.004, 0.004, 0.006), rough=1.0, coat=0, spec=0.0)
    cilindro("cuerpo", (0, 0, 1.05), 0.2, 1.9, negro, padre=raiz, borde=0, seg=16, radio2=0.12)
    cabeza = vacio("cabeza", (0, 0, 2.05), raiz)
    P["cabeza"] = cabeza
    esfera("craneo", (0, 0, 0.05), 0.2, negro, escala=(0.9, 0.9, 1.15), padre=cabeza, borde=0, seg=16)
    ojos = mat_emision("ojos_sombra", (0.9, 0.92, 1.0), 6)
    for sx in (-1, 1):
        esfera("ojo", (sx * 0.075, -0.17, 0.07), 0.025, ojos, escala=(1.4, 0.5, 0.7), padre=cabeza,
               borde=0, seg=8)
    for sx in (-1, 1):   # brazos largos colgando
        h = vacio("hombro", (sx * 0.2, 0, 1.85), raiz)
        P["hombro_" + ("d" if sx > 0 else "i")] = h
        cilindro("brazo", (0, 0, -0.55), 0.05, 1.1, negro, padre=h, borde=0, seg=8, radio2=0.025)
    return P
