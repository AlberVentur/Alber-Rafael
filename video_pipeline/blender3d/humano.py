# -*- coding: utf-8 -*-
"""
humano.py — personaje humano realista con esqueleto, a partir del cuerpo base CC0 de MakeHuman
(carpeta humano/). Ropa pintada por zonas (color por vértice), pelo, barba y ojos.

    P = humano(pos, rot_z, piel=..., camisa=..., pantalon=..., ...)
    rot(P, "lowerleg01.L", f, [((1,0,0), 1.5)])    # rota el hueso en ejes del mundo (pose de reposo)

Mira hacia -Y. Altura ~1.75 m.
"""
import json
import math
import os
import random

import bpy
import bmesh
from mathutils import Matrix, Quaternion, Vector

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "humano")
_CACHE = {}

CARA = ("head", "jaw", "neck", "eye", "oculi", "levator", "oris", "temporalis", "risorius", "special", "tongue",
        "orbicularis", "platysma")
MANOS = ("wrist", "finger", "metacarpal")


def _leer_obj():
    if "obj" in _CACHE:
        return _CACHE["obj"]
    vs, caras, grupo = [], [], None
    with open(os.path.join(DIR, "base.obj")) as f:
        for ln in f:
            if ln.startswith("v "):
                x, y, z = map(float, ln.split()[1:4])
                vs.append([x, y, z])
            elif ln.startswith("g "):
                grupo = ln.split()[1]
            elif ln.startswith("f "):
                caras.append((grupo, [int(p.split("/")[0]) - 1 for p in ln.split()[1:]]))
    _CACHE["obj"] = (vs, caras)
    return vs, caras


def _target(nombre):
    d = {}
    with open(os.path.join(DIR, nombre)) as f:
        for ln in f:
            if ln[0].isdigit():
                p = ln.split()
                d[int(p[0])] = (float(p[1]), float(p[2]), float(p[3]))
    return d


def _pesos():
    if "w" not in _CACHE:
        _CACHE["w"] = json.load(open(os.path.join(DIR, "default_weights.mhw")))["weights"]
        _CACHE["sk"] = json.load(open(os.path.join(DIR, "default.mhskel")))
    return _CACHE["w"], _CACHE["sk"]


def _mat_cuerpo(nombre):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    vc = nt.nodes.new("ShaderNodeVertexColor")
    vc.layer_name = "col"
    # mezcla un poco de ruido para que la tela no se vea lisa
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 180
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 0.18
    nt.links.new(vc.outputs["Color"], mix.inputs[6])
    nt.links.new(nz.outputs["Color"], mix.inputs[7])
    nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    # rugosidad/brillo: la piel brilla un poco más (alfa del color por vértice = brillo)
    nt.links.new(vc.outputs["Alpha"], b.inputs["Specular IOR Level"])
    b.inputs["Roughness"].default_value = 0.62
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.12
    nz2 = nt.nodes.new("ShaderNodeTexNoise")
    nz2.inputs["Scale"].default_value = 420
    nt.links.new(nz2.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Subsurface Weight"].default_value = 0.0
    return m


def _mat_pelo(nombre, color):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = 0.78
    b.inputs["Specular IOR Level"].default_value = 0.25
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wv = nt.nodes.new("ShaderNodeTexWave")
    wv.inputs["Scale"].default_value = 140
    wv.inputs["Distortion"].default_value = 14
    wv.inputs["Detail"].default_value = 6
    wv.bands_direction = "Z"
    nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.35
    nt.links.new(wv.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def humano(pos=(0, 0, 0), rot_z=0.0, nombre="humano", piel=(0.62, 0.42, 0.3), camisa=(0.62, 0.57, 0.46),
           pantalon=(0.05, 0.08, 0.18), botas=(0.07, 0.04, 0.025), cinto=(0.05, 0.03, 0.02),
           pelo=(0.015, 0.011, 0.009), barba=True, musculo=0.5, peso=0.0, alto=0.2, manga_larga=True,
           tunica=None, sandalias=False, pelo_largo=False, color_barba=None):
    """tunica=(r,g,b) en sRGB: túnica hasta los tobillos (torso y mangas del mismo color si camisa=None)."""
    if tunica and camisa is None:
        camisa = tunica
    if tunica and pantalon is None:
        pantalon = tunica
    vs0, caras = _leer_obj()
    vs = [list(v) for v in vs0]
    for t, k in (("universal-male-young-maxmuscle-averageweight.target", musculo),
                 ("universal-male-young-averagemuscle-maxweight.target", peso),
                 ("male-young-averagemuscle-averageweight-maxheight.target", alto),
                 ("pecho-plano.target", 1.0)):
        if k:
            for i, d in _target(t).items():
                vs[i][0] += d[0] * k
                vs[i][1] += d[1] * k
                vs[i][2] += d[2] * k
    V = [Vector((x * 0.1, -z * 0.1, y * 0.1)) for x, y, z in vs]
    piso = min(V[i].z for g, idx in caras if g == "body" for i in idx)
    for v in V:
        v.z -= piso
    pesos, sk = _pesos()

    # hueso dominante por vértice
    dom = {}
    for hueso, lista in pesos.items():
        for i, w in lista:
            if w > dom.get(i, ("", 0))[1]:
                dom[i] = (hueso, w)

    def articulacion(n):
        idx = sk["joints"][n]
        return sum((V[i] for i in idx), Vector()) / len(idx)

    J = {}
    for b, d in sk["bones"].items():
        J[b] = (articulacion(d["head"]), articulacion(d["tail"]))

    # --- referencias de la cara
    ojo_i, ojo_d = J["eye.L"][0], J["eye.R"][0]
    ojos = (ojo_i + ojo_d) / 2
    cabeza_c = J["head"][0]

    # ----------------------------------------------------------------- malla del cuerpo
    usados = {"body"}
    me = bpy.data.meshes.new(nombre + "_cuerpo")
    bm = bmesh.new()
    bv = [bm.verts.new(v) for v in V]
    bm.verts.ensure_lookup_table()
    for g, idx in caras:
        if g in usados:
            try:
                bm.faces.new([bv[i] for i in idx])
            except ValueError:
                pass
    bm.verts.index_update()
    col = bm.loops.layers.color.new("col")
    cint_z = J["spine05"][0].z + 0.035

    def color_vert(i):
        h = dom.get(i, ("spine03", 1))[0]
        v = V[i]
        es_cara = any(h.startswith(c) for c in CARA)
        if es_cara:
            # cejas
            dx = abs(v.x - ojos.x)
            if 0.014 < dx < 0.054 and 0.017 < v.z - ojos.z < 0.027 - (dx - 0.014) * 0.12 and v.y < ojos.y + 0.01:
                return (0.02, 0.015, 0.012, 0.3)
            # labios
            return (*piel, 0.55)
        if h.startswith(MANOS):
            return (*piel, 0.5)
        if sandalias and h.startswith(("foot", "toe")):
            return (*botas, 0.4) if v.z < 0.018 or (0.03 < v.z < 0.045) else (*piel, 0.5)
        if h.startswith(("foot", "toe")) or (h.startswith("lowerleg02") and v.z < 0.2 and not sandalias):
            return (*botas, 0.5)
        if h.startswith(("lowerarm02",)) and not manga_larga:
            return (*piel, 0.5)
        if abs(v.z - cint_z) < 0.028 and h.startswith(("spine05", "root", "pelvis", "spine04")):
            return (*cinto, 0.6)
        if h.startswith(("root", "pelvis", "upperleg", "lowerleg")) or (h.startswith("spine05") and v.z < cint_z):
            return (*pantalon, 0.25)
        return (*camisa, 0.2)

    for f in bm.faces:
        for lp in f.loops:
            lp[col] = color_vert(lp.vert.index)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    cuerpo = bpy.data.objects.new(nombre + "_cuerpo", me)
    bpy.context.scene.collection.objects.link(cuerpo)
    me.materials.append(_mat_cuerpo(nombre + "_piel"))
    sub = cuerpo.modifiers.new("sub", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 1

    piezas = [cuerpo]

    # ----------------------------------------------------------------- pelo (helper-hair, abultado)
    def sub_malla(grupos, nom, desplaza=0.0, filtro=None):
        me2 = bpy.data.meshes.new(nom)
        bm2 = bmesh.new()
        mapa = {}
        for g, idx in caras:
            if g in grupos and (filtro is None or all(filtro(i) for i in idx)):
                vv = []
                for i in idx:
                    if i not in mapa:
                        mapa[i] = bm2.verts.new(V[i])
                    vv.append(mapa[i])
                try:
                    bm2.faces.new(vv)
                except ValueError:
                    pass
        bm2.normal_update()
        if desplaza:
            for v in bm2.verts:
                v.co += v.normal * desplaza
        bm2.to_mesh(me2)
        bm2.free()
        for p in me2.polygons:
            p.use_smooth = True
        o = bpy.data.objects.new(nom, me2)
        bpy.context.scene.collection.objects.link(o)
        return o, mapa

    def cascara(filtro, nom, grosor):
        me4 = bpy.data.meshes.new(nom)
        bm4 = bmesh.new()
        mapa4 = {}
        for g, idx in caras:
            if g == "body" and all(filtro(i) for i in idx):
                vv = []
                for i in idx:
                    if i not in mapa4:
                        mapa4[i] = bm4.verts.new(V[i])
                    vv.append(mapa4[i])
                try:
                    bm4.faces.new(vv)
                except ValueError:
                    pass
        bm4.normal_update()
        for v in bm4.verts:
            v.co += v.normal * grosor
        bm4.to_mesh(me4)
        bm4.free()
        for p in me4.polygons:
            p.use_smooth = True
        o = bpy.data.objects.new(nom, me4)
        bpy.context.scene.collection.objects.link(o)
        return o, mapa4

    mpelo = _mat_pelo(nombre + "_pelo", pelo)
    def en_pelo(i):
        v = V[i]
        h = dom.get(i, ("", 0))[0]
        if not any(h.startswith(c) for c in CARA):
            return False
        atras = v.y - cabeza_c.y
        # frente: desde las cejas hacia arriba; atrás: hasta la nuca (pelo hasta el cuello)
        lim = ojos.z + 0.045 - max(0.0, atras + 0.03) * 2.2
        return v.z > max(lim, ojos.z - 0.1 if atras > 0.0 else ojos.z - 0.02)

    cabello, mapa_pelo = cascara(en_pelo, nombre + "_cabello", 0.012)
    melena = None
    if pelo_largo:
        def detras(i):   # quita los mechones que caen sobre la cara
            v = V[i]
            return v.y > cabeza_c.y - 0.03 or abs(v.x - cabeza_c.x) > 0.095
        melena, mapa_melena = sub_malla({"helper-hair"}, nombre + "_melena", 0.006, filtro=detras)
        melena.data.materials.append(mpelo)
        sm2 = melena.modifiers.new("grosor", "SOLIDIFY")
        sm2.thickness = 0.01
        s2 = melena.modifiers.new("sub", "SUBSURF")
        s2.levels = s2.render_levels = 1
        piezas.append(melena)
    cabello.data.materials.append(mpelo)
    s = cabello.modifiers.new("sub", "SUBSURF")
    s.levels = s.render_levels = 1
    t = bpy.data.textures.new("rizo", "CLOUDS")
    t.noise_scale = 0.025
    d = cabello.modifiers.new("rizo", "DISPLACE")
    d.texture = t
    d.strength = 0.005
    d.mid_level = 0.3
    piezas.append(cabello)

    # ----------------------------------------------------------------- barba: cáscara de la cara baja
    if barba:
        nariz_z = ojos.z - 0.045
        boca_z = ojos.z - 0.072
        me3 = bpy.data.meshes.new(nombre + "_barba")
        bm3 = bmesh.new()
        mapa = {}

        def en_barba(i):
            v = V[i]
            h = dom.get(i, ("", 0))[0]
            if not (any(h.startswith(c) for c in CARA)):
                return False
            if v.z > nariz_z or v.z < ojos.z - 0.135:
                return False
            if v.y > cabeza_c.y + 0.035:       # sólo frente y lados de la quijada
                return False
            dx = abs(v.x - ojos.x)
            # deja libre la boca
            if dx < 0.022 and abs(v.z - boca_z) < 0.0065 and v.y < ojos.y - 0.02:
                return False
            # pómulos altos sin barba
            if v.z > nariz_z - 0.012 and dx > 0.035 and dx < 0.06 and v.y < ojos.y + 0.01:
                return dx > 0.05
            return True

        for g, idx in caras:
            if g == "body" and all(en_barba(i) for i in idx):
                vv = []
                for i in idx:
                    if i not in mapa:
                        mapa[i] = bm3.verts.new(V[i])
                    vv.append(mapa[i])
                try:
                    bm3.faces.new(vv)
                except ValueError:
                    pass
        bm3.normal_update()
        for v in bm3.verts:
            grosor = 0.008 if v.co.z < boca_z else 0.0045
            v.co += v.normal * grosor
        bm3.to_mesh(me3)
        bm3.free()
        for p in me3.polygons:
            p.use_smooth = True
        bar = bpy.data.objects.new(nombre + "_barba", me3)
        bpy.context.scene.collection.objects.link(bar)
        bar.data.materials.append(_mat_pelo(nombre + "_barba", color_barba) if color_barba else mpelo)
        sol = bar.modifiers.new("grosor", "SOLIDIFY")
        sol.thickness = 0.004
        s = bar.modifiers.new("sub", "SUBSURF")
        s.levels = s.render_levels = 1
        d = bar.modifiers.new("rizo", "DISPLACE")
        d.texture = t
        d.strength = 0.003
        d.mid_level = 0.3
        # índice de vértice original -> para pesos
        bar["mapa"] = [i for i in mapa]
        piezas.append(bar)
        mapa_barba = mapa
    # ----------------------------------------------------------------- ojos (iris por color de vértice)
    ojos_obj = []
    for lado, centro in (("l", ojo_i), ("r", ojo_d)):
        o, mp = sub_malla({"helper-%s-eye" % lado}, "%s_ojo_%s" % (nombre, lado))
        cen = sum((v.co for v in o.data.vertices), Vector()) / len(o.data.vertices)
        cl = o.data.color_attributes.new("col", "FLOAT_COLOR", "POINT")
        for v in o.data.vertices:
            dv = (v.co - cen).normalized()
            a = math.degrees(dv.angle(Vector((0, -1, 0))))
            c = (0.0, 0.0, 0.0, 1) if a < 8 else ((0.09, 0.045, 0.02, 1) if a < 19 else (0.7, 0.66, 0.6, 1))
            cl.data[v.index].color = c
        mo = bpy.data.materials.new("ojo")
        mo.use_nodes = True
        nt = mo.node_tree
        vc = nt.nodes.new("ShaderNodeVertexColor")
        vc.layer_name = "col"
        nt.links.new(vc.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])
        nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.05
        nt.nodes["Principled BSDF"].inputs["Coat Weight"].default_value = 1.0
        o.data.materials.append(mo)
        o["mapa"] = list(mp)
        ojos_obj.append(o)
        piezas.append(o)

    # ----------------------------------------------------------------- túnica opcional (helper-skirt)
    if tunica:
        tu, mpt = sub_malla({"helper-skirt"}, nombre + "_tunica", 0.006)
        lin = tuple(c ** 2.2 for c in tunica)
        mt = bpy.data.materials.new("tunica")
        mt.use_nodes = True
        nt = mt.node_tree
        bt = nt.nodes["Principled BSDF"]
        bt.inputs["Base Color"].default_value = (*lin, 1)
        bt.inputs["Roughness"].default_value = 0.9
        wv = nt.nodes.new("ShaderNodeTexWave")      # pliegues verticales de la tela
        wv.inputs["Scale"].default_value = 9
        wv.inputs["Distortion"].default_value = 3
        wv.bands_direction = "X"
        bpt = nt.nodes.new("ShaderNodeBump")
        bpt.inputs["Strength"].default_value = 0.35
        nt.links.new(wv.outputs["Fac"], bpt.inputs["Height"])
        nt.links.new(bpt.outputs["Normal"], bt.inputs["Normal"])
        mt.use_backface_culling = False
        tu.data.materials.append(mt)
        sol = tu.modifiers.new("grosor", "SOLIDIFY")
        sol.thickness = 0.005
        tu["mapa"] = list(mpt)
        piezas.append(tu)

    # ----------------------------------------------------------------- esqueleto
    arm_d = bpy.data.armatures.new(nombre + "_esq")
    arm = bpy.data.objects.new(nombre, arm_d)
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    for b, d in sk["bones"].items():
        eb = arm_d.edit_bones.new(b)
        h, tl = J[b]
        if (tl - h).length < 1e-4:
            tl = h + Vector((0, 0, 0.01))
        eb.head, eb.tail = h, tl
    for b, d in sk["bones"].items():
        if d["parent"]:
            arm_d.edit_bones[b].parent = arm_d.edit_bones[d["parent"]]
    bpy.ops.object.mode_set(mode="OBJECT")
    arm_d.display_type = "STICK"

    def enlazar(o, mapa=None):
        if mapa is None:
            for hueso, lista in pesos.items():
                vg = o.vertex_groups.new(name=hueso)
                for i, w in lista:
                    vg.add([i], w, "REPLACE")
        else:
            inv = {orig: k for k, orig in enumerate(mapa)}
            for hueso, lista in pesos.items():
                sel = [(inv[i], w) for i, w in lista if i in inv]
                if sel:
                    vg = o.vertex_groups.new(name=hueso)
                    for k, w in sel:
                        vg.add([k], w, "REPLACE")
        m = o.modifiers.new("esqueleto", "ARMATURE")
        m.object = arm
        # el armature va antes del resto de modificadores
        while o.modifiers[0].name != "esqueleto":
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_move_up(modifier="esqueleto")
        o.parent = arm

    enlazar(cuerpo)
    # tela: suaviza la anatomía bajo la ropa y la separa un poco del cuerpo
    tela = cuerpo.vertex_groups.new(name="tela")
    ids = [i for i in range(len(V)) if not any(dom.get(i, ("", 0))[0].startswith(c) for c in CARA + MANOS)
           and not dom.get(i, ("", 0))[0].startswith(("foot", "toe"))]
    tela.add(ids, 1.0, "REPLACE")
    sm = cuerpo.modifiers.new("tela_suave", "SMOOTH")
    sm.vertex_group = "tela"
    sm.factor = 0.9
    sm.iterations = 12
    dp = cuerpo.modifiers.new("tela_holgura", "DISPLACE")
    dp.vertex_group = "tela"
    dp.strength = 0.007
    dp.mid_level = 0.0
    bpy.context.view_layer.objects.active = cuerpo
    for nom in ("tela_holgura", "tela_suave"):
        while cuerpo.modifiers.find(nom) > 1:
            bpy.ops.object.modifier_move_up(modifier=nom)
    enlazar(cabello, list(mapa_pelo))
    if melena is not None:
        enlazar(melena, list(mapa_melena))
    if barba:
        enlazar(bar, list(mapa_barba))
    for o in ojos_obj:
        enlazar(o, list(o["mapa"]))
    if tunica:
        enlazar(tu, list(tu["mapa"]))
    arm.location = pos
    arm.rotation_euler = (0, 0, rot_z)
    for pb in arm.pose.bones:
        pb.rotation_mode = "QUATERNION"
    return {"arm": arm, "piezas": piezas, "J": J, "pos": tuple(pos)}


def rot(P, hueso, f, giros):
    """Rota un hueso con giros [(eje, ángulo), ...]; los ejes son del personaje (X a su izquierda, -Y al frente,
    Z arriba) y se aplican sobre la pose actual del hueso padre (como girar una articulación real)."""
    pb = P["arm"].pose.bones[hueso]
    if pb.parent:
        B = pb.parent.matrix @ pb.parent.bone.matrix_local.inverted() @ pb.bone.matrix_local
    else:
        B = pb.bone.matrix_local
    m = B.to_3x3().normalized().inverted()
    q = Quaternion()
    for eje, ang in giros:
        q = Quaternion((m @ Vector(eje)).normalized(), ang) @ q
    pb.rotation_quaternion = q
    pb.keyframe_insert("rotation_quaternion", frame=f)


def _prof(pb):
    n = 0
    while pb.parent:
        pb, n = pb.parent, n + 1
    return n


def pose(P, f, **giros):
    """pose(P, f, upperleg01_L=[((1,0,0), -1.2)], ...) — usa _L/_R en lugar de .L/.R.
    baja=metros: baja todo el cuerpo (para arrodillarse). Los huesos se procesan de padre a hijo."""
    arm = P["arm"]
    esc = bpy.context.scene
    esc.frame_set(f)
    if "baja" in giros:
        x, y, z = P.get("pos", arm.location)
        arm.location = (x, y, z - giros.pop("baja"))
        arm.keyframe_insert("location", frame=f)
    nombres = [(k.replace("_L", ".L").replace("_R", ".R"), g) for k, g in giros.items()]
    nombres.sort(key=lambda kg: _prof(arm.pose.bones[kg[0]]))
    for n, g in nombres:
        bpy.context.view_layer.update()
        rot(P, n, f, g)
    bpy.context.view_layer.update()
