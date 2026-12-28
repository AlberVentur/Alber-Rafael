"""Escenarios de E02 en Blender/Cycles. Uso: python fondos.py SALIDA MUESTRAS lugar[,lugar...]
Medidas en píxeles del episodio: la pared está a 100 px por unidad y el suelo empieza en y=760."""
import sys, os, math, random, time
import numpy as np, bpy
from mathutils import Vector
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ysi3d.py")).read()
OUT, MUES, LUG = sys.argv[1], int(sys.argv[2]), sys.argv[3].split(",")
V = lambda *a: np.array(a, float); LINEA = "#1b0d42"
exec(_src[_src.index("lin = lambda"):_src.index("bpy.ops.wm")]); esc = None
exec(_src[_src.index("def nodos"):_src.index("def dibujo")]); exec(_src[_src.index("def plano"):_src.index("def contorno")]); exec(_src[_src.index("def real"):_src.index("ABR =")]); exec(_src[_src.index("def caja"):_src.index("def escenario")])
R = random.Random(5); _m = {}
def M(c, c2=None, e=2, rug=.6, rel=.05, esp=.3):
    k = (c, c2, e, rug, rel, esp)
    if k not in _m:
        if not c2: h = [int(c[i:i + 2], 16) for i in (1, 3, 5)]; c2 = "#%02x%02x%02x" % tuple(int(v * .84) for v in h)
        _m[k] = real(f"m{len(_m)}", c, c2, e, rug, rel, esp)
    return _m[k]
_l = {}
def LUZ(c, f=1):
    if (c, f) not in _l: _l[(c, f)] = plano(f"l{len(_l)}", c, 1, f)
    return _l[(c, f)]
X = lambda px: (px - 960) / 100; Z = lambda py: (760 - py) / 100
def panel(x, y, w, h, d, mat, y0=0., b=.03): return caja("p", (X(x + w / 2), y0 - d / 2, Z(y + h / 2)), (w / 100, d, h / 100), mat, b)  # rectángulo del dibujo con fondo d, apoyado en la pared
def cil(c, r, h, mat, r2=None, rot_=None):
    bpy.ops.mesh.primitive_cone_add(vertices=40, radius1=r, radius2=r if r2 is None else r2, depth=h, location=c); o = bpy.context.object; o.data.materials.append(mat); bpy.ops.object.shade_smooth()
    if rot_: o.rotation_euler = rot_
    b = o.modifiers.new("b", "BEVEL"); b.width = .02; b.segments = 2; b.limit_method = "ANGLE"; return o
def prisma(pts, y0, y1, mat, b=.02):  # polígono del dibujo (x,z en unidades) extruido en profundidad
    n = len(pts); me = bpy.data.meshes.new("pr"); me.from_pydata([(a, y0, c) for a, c in pts] + [(a, y1, c) for a, c in pts], [], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]); me.materials.append(mat); o = bpy.data.objects.new("pr", me); esc.collection.objects.link(o); bpy.context.view_layer.objects.active = o; me.validate()
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    if b: q = o.modifiers.new("b", "BEVEL"); q.width = b; q.segments = 2
    return o
def texto(t, x, y, tam, mat, y0=-.02):
    c = bpy.data.curves.new("t", "FONT"); c.body = t; c.size = tam / 100; c.align_x = "CENTER"; c.align_y = "CENTER"; c.extrude = .02; o = bpy.data.objects.new("t", c); o.location = (X(x), y0, Z(y)); o.rotation_euler = (math.pi / 2, 0, 0); c.materials.append(mat); esc.collection.objects.link(o); return o
def planta(x, y, k=1.):
    cil((x, y, .25 * k), .2 * k, .5 * k, M("#d5693f", "#b9512e"), .29 * k)
    for j in range(13):
        a, h_ = j * 2.4, .55 + .35 * R.random(); r_ = .22 + .16 * R.random(); q = bola((x + math.cos(a) * r_ * k, y + math.sin(a) * r_ * k, (.5 + h_ * .7) * k), .2 * k, M("#5bb04a", "#357a30"), (.38, .10, 1.55)); q.rotation_euler = (0, .75, a)
def arbol(x, y, k=1., v=("#5cb84e", "#2f8038")):
    cil((x, y, .9 * k), .2 * k, 1.9 * k, M("#9c6236", "#74451f", 5), .13 * k)
    for dx, dy, dz, r in ((0, 0, 2.75, .95), (-.7, .1, 2.35, .68), (.72, 0, 2.4, .7), (-.35, -.3, 3.2, .62), (.4, -.2, 3.25, .6), (.05, -.6, 2.45, .65)): o = bola((x + dx * k, y + dy * k, dz * k), r * k, M(*v, 2.2, .85, .5)); t = bpy.data.textures.new("n", "CLOUDS"); t.noise_scale = .35; m = o.modifiers.new("d", "DISPLACE"); m.texture = t; m.strength = .22 * k
def pasto(x0, x1, y0, y1, n, z=0., k=1.):
    v, f = [], []
    for _ in range(n):
        a, b = R.uniform(x0, x1), R.uniform(y0, y1); h = R.uniform(.07, .17) * k; d = R.uniform(-.06, .06); i = len(v); v += [(a - .012 * k, b, z), (a + .012 * k, b, z), (a + d, b + R.uniform(-.03, .03), z + h)]; f.append((i, i + 1, i + 2))
    me = bpy.data.meshes.new("pasto"); me.from_pydata(v, [], f); me.materials.append(M("#86d052", "#5dae3a", 1, .8)); esc.collection.objects.link(bpy.data.objects.new("pasto", me))
def ventana(x, y, w, h, cort="#ff9d5c", noche=False):
    panel(x - 14, y - 14, w + 28, h + 28, .12, M("#fff8ea", "#efe2cc")); panel(x, y, w, h, .02, LUZ("#2a3a86" if noche else "#bfeaff", .8 if noche else 1.25), -.125, 0); panel(x + w / 2 - 6, y, 12, h, .06, M("#fff8ea"), -.13); panel(x, y + h / 2 - 6, w, 12, .06, M("#fff8ea"), -.13); panel(x - 24, y + h + 8, w + 48, 16, .35, M("#fff8ea"), 0)
    if not noche: [bola((X(x + w * q), -.14, Z(y + h * .86)), w / 100 * .17, LUZ("#8fd067", .9), (1, .03, 1)) for q in (.12, .3, .52, .74, .9)]
    cil((X(x + w / 2), -.32, Z(y - 26)), .045, (w + 110) / 100, M("#8a5a34"), None, (0, math.pi / 2, 0)); c = M(cort, None, 3, .85, .1)
    for l in (-1, 1):
        for k in range(5): cil((X(x + w / 2 + l * (w / 2 + 34 - k * 17)), -.30 + .03 * (k % 2), Z(y + h * .5 + 4)), .10, (h + 50) / 100, c, .085)
def tablas(c, c2, y0=-14, y1=0, w=26, paso=.62):  # suelo de madera
    n = int(w / paso)
    for i in range(n + 1):
        y, k = y0 - R.random() * 3, 0
        while y < y1: l = R.uniform(2.5, 4.5); caja("tb", (-w / 2 + i * paso, y + l / 2, -.05), (paso - .02, l - .02, .1), M(*R.choice([(c, c2), (c2, c), (c, c)]), 3 + i % 3, .42, .06, .4), .012); y += l
def cuarto_base(pared, pared2, zoc, raya=1.6):
    caja("pared", (0, .1, 4), (28, .2, 9.5), M(pared, pared2, .8, .92, .10), 0); caja("zoc", (0, -.04, .16), (28, .1, .34), M(zoc), .02)
    if raya: [caja("ry", (-13 + i * raya, -.004, 4), (raya / 2, .012, 9), M(pared2, pared, .9, .92, .10), 0) for i in range(int(26 / raya) + 1)]
def camara_p(D=15., alto=2.7, W=2320, H=1290, x0=-200, y0=-100, fs=1.1, foco=8.):  # perspectiva sin pico: 100 px por unidad en la pared
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; o.location = (0, -D, alto); o.rotation_euler = (math.pi / 2, 0, 0); c.sensor_width = 36; c.sensor_fit = "HORIZONTAL"; c.lens = 36 * D / (W / 100); c.shift_x = ((x0 + W / 2) - 960) / W; c.shift_y = -((y0 + H / 2) - (760 - 100 * alto)) / W; c.dof.use_dof = True; c.dof.aperture_fstop = fs; c.dof.focus_distance = foco; return W, H
E_ = math.radians(22)
def camara_o(W, H, x0, y0):  # ortográfica inclinada: se puede repetir en horizontal
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; c.type = "ORTHO"; c.ortho_scale = max(W, H) / 100; k = (760 - (y0 + H / 2)) / 100; d = Vector((0, math.cos(E_), -math.sin(E_))); up = Vector((0, math.sin(E_), math.cos(E_))); o.location = Vector(((x0 + W / 2 - 960) / 100, 0, 0)) + up * k - d * 60; o.rotation_euler = (math.pi / 2 - E_, 0, 0); c.clip_end = 300; return W, H
def luces(sol=5, dir_=(.62, .62, -.75), col="#ffe2ae", cielo="#a9dcf7", fc=1., relleno=0, ang=.012):
    s = bpy.data.lights.new("sol", "SUN"); s.energy = sol; s.color = lin(col)[:3]; s.angle = ang; o = bpy.data.objects.new("sol", s); o.rotation_euler = Vector(dir_).to_track_quat("-Z", "Y").to_euler(); esc.collection.objects.link(o)
    if relleno: a = bpy.data.lights.new("r", "AREA"); a.energy = relleno; a.size = 9; a.color = lin("#ffe3c4")[:3]; q = bpy.data.objects.new("r", a); q.location = (2, -11, 7.5); q.rotation_euler = (.85, 0, .1); esc.collection.objects.link(q)
    w = bpy.data.worlds.new("w"); w.use_nodes = True; b = w.node_tree.nodes["Background"]; b.inputs[0].default_value = lin(cielo); b.inputs[1].default_value = fc; esc.world = w
def gobo(px=-6.5, w=2.1, h=2.7, n=2):  # recorta el sol en forma de ventana sobre la pared y el suelo
    d = np.array((.62, .62, -.75)); nm = "gobo"; t = 22.
    def tapa(x0, x1, z0, z1):
        q = [(x0, 0, z0), (x1, 0, z0), (x1, 0, z1), (x0, 0, z1)]; p = [tuple(np.array(v) - d * t) for v in q]; me = bpy.data.meshes.new(nm); me.from_pydata(p, [], [(0, 1, 2, 3)]); me.materials.append(M("#000000")); o = bpy.data.objects.new(nm, me); esc.collection.objects.link(o); o.visible_camera = False; o.visible_diffuse = False; o.visible_glossy = False
    z0, z1 = 1.2, 1.2 + h; tapa(-60, 60, z1, 60); tapa(-60, 60, -60, z0); x = px; tapa(-60, x, z0, z1)
    for i in range(n * 2): tapa(x + w / 2 - .07, x + w / 2 + .07, z0, z1); tapa(x, x + w, (z0 + z1) / 2 - .06, (z0 + z1) / 2 + .06); tapa(x + w, x + w + (1.0 if i < n * 2 - 1 else 60), z0, z1); x += w + 1.0
# ---------- lugares ----------
def cuarto():
    cuarto_base("#86aef2", "#78a2ea", "#fff6e4"); tablas("#e0a566", "#cc8d4e"); ventana(1370, 170, 300, 280); caja("alf", (.6, -5.2, .02), (9, 3.4, .05), M("#ffd98a", "#f5c76c", 6, .95, .6), .02); caja("alf2", (.6, -5.2, .03), (8.2, 2.7, .05), M("#ff9d6c", "#f08a58", 6, .95, .6), .02)
    md = M("#a86c39", "#8a5228", 4, .5, .1); panel(820, 300, 400, 22, .55, md); [panel(1020 + i * 38, 206 + (i % 2) * 14, 32, 94 - (i % 2) * 14, .34, M(c), -.08) for i, c in enumerate(["#e8423f", "#3f97ef", "#58b847", "#ffb52e"])]; tr = M("#ffc93c", "#e8a21f", 2, .25, 0, .8); cil((X(910), -.3, Z(286)), .16, .10, md); cil((X(910), -.3, Z(262)), .05, .4, tr); cil((X(910), -.3, Z(222)), .14, .42, tr, .27)
    panel(560, 210, 190, 220, .06, M("#fff8ea")); panel(574, 224, 162, 192, .02, M("#6cc36b"), -.06); bola((X(655), -.09, Z(314)), .55, M("#ffffff", "#e8e8f2"), (1, .05, 1)); bola((X(655), -.12, Z(314)), .2, M("#33285c"), (1, .05, 1))
    panel(-70, 440, 40, 420, 3.2, md, 0, .06); panel(-40, 700, 640, 90, 3, md, -.05, .05); bola((X(270), -1.6, Z(655)), 1, M("#f4f0ff"), (3.2, 1.5, .52)); q = bola((X(330), -1.65, Z(640)), 1, M("#5f92f0", "#4a7ddc", 1.2, .9, .3), (2.75, 1.62, .62)); bola((X(70), -1.4, Z(590)), 1, M("#ffffff", "#e6e6f4", 2, .9, .2), (.85, .8, .36)); panel(590, 590, 40, 270, 3.2, md, 0, .06)
    panel(1730, 520, 400, 26, 1.6, md); panel(1750, 546, 30, 214, 1.5, md); panel(2060, 546, 30, 214, 1.5, md); cil((X(1880), -.7, Z(508)), .22, .08, M("#e8423f")); cil((X(1880), -.7, Z(460)), .035, .9, M("#e8423f")); cil((X(1905), -.8, Z(392)), .34, .36, M("#ffc93c"), .16, (0, .5, 0)); bola((X(1915), -.8, Z(380)), .13, LUZ("#fff2c0", 3)); [bola((X(700 + i * 46), -3.4 - (i % 2) * .4, .2), .2, M(c, None, 2, .3, 0, .6)) for i, c in enumerate(["#e8423f", "#ffc93c"])]
    gobo(-4.4); luces(8, relleno=884, fc=.75); return camara_p()
def cocina():
    cuarto_base("#ffe6b8", "#ffdca2", "#ffffff"); [caja("ls", (-12 + i * 1.3, -13.4 + j * 1.3, -.05), (1.28, 1.28, .1), M("#fbf6ea" if (i + j) % 2 else "#ffb98f", None, 2, .22, .02, .6), .01) for i in range(20) for j in range(11)]; ventana(800, 170, 340, 250, "#ff6f7d"); v, v2 = M("#4fb8a8", "#3fa493"), M("#6dd0c0", "#5bc0b0"); la = M("#ffd75a", None, 2, .25, 0, .9)
    for x in (60, 300, 540): panel(x, 110, 220, 240, .8, v); panel(x + 18, 130, 184, 200, .05, v2, -.8); bola((X(x + 186), -.9, Z(290)), .07, la)
    [caja("az", (X(20 + i * 58), -.02, Z(385 + j * 58)), (.55, .05, .55), M("#fffdf4" if (i * 3 + j) % 4 else "#ffd9a0", None, 2, .2, 0, .7), .01) for i in range(20) for j in range(3)]
    for x in (0, 230, 460, 690, 930):
        if x == 460: panel(x, 570, 230, 190, 1.35, M("#e4e8f2", None, 2, .3, 0, .7)); panel(490, 630, 170, 110, .04, M("#2b2f48", None, 2, .1, 0, .9), -1.35); panel(490, 600, 170, 10, .06, la, -1.4); [cil((X(500 + k * 38), -1.4, Z(584)), .07, .08, M("#e8423f"), None, (math.pi / 2, 0, 0)) for k in range(5)]
        else: panel(x, 570, 240, 190, 1.3, v); panel(x + 20, 594, 200, 150, .05, v2, -1.3); bola((X(x + 200), -1.4, Z(620)), .06, la)
    panel(-10, 540, 1200, 28, 1.5, M("#fffaf0", "#eee4d0", 6, .25, 0, .7)); cil((X(570), -.7, Z(500)), .48, .7, M("#d8dce8", None, 2, .15, 0, 1)); cil((X(650), -.7, Z(482)), .05, .7, M("#33285c"), None, (0, math.pi / 2, 0)); [bola((X(890 + k * 34), -.7, Z(516 - (k == 1) * 26)), .19, M("#ff7a3c" if k else "#e8423f", None, 2, .4)) for k in range(3)]; planta(X(1100), -.7, .01)
    panel(1420, 150, 330, 610, 1.6, M("#f2f5fb", "#dfe5f0", 1, .25, 0, .7), 0, .12); panel(1424, 388, 322, 8, .02, M("#8a93a8"), -1.6); [panel(1446, a, 14, b, .12, la, -1.6, .04) for a, b in ((250, 100), (430, 140))]; panel(1560, 210, 70, 80, .02, M("#ffe14d"), -1.62); panel(1648, 236, 26, 26, .05, M("#e8423f"), -1.62); planta(9.6, -1.2, 1.7); gobo(-3); luces(7, relleno=816, fc=.8); return camara_p()
def sala():
    cuarto_base("#f9bfaa", "#f5b09a", "#fff3ea"); tablas("#cf935c", "#b97c46"); ventana(180, 150, 330, 300, "#7d6bd6"); panel(720, 150, 250, 190, .08, M("#8a5a34")); panel(734, 164, 222, 162, .02, M("#bfe4ff"), -.08); prisma([(X(740), Z(320)), (X(810), Z(230)), (X(860), Z(285)), (X(900), Z(245)), (X(950), Z(320))], -.12, -.10, M("#6cc36b"), 0); cil((X(1420), -.9, Z(570)), .04, 3.8, M("#8a5a34")); cil((X(1420), -.9, .04), .5, .08, M("#8a5a34")); cil((X(1420), -.9, Z(315)), .85, 1.3, M("#ffe08a", "#ffd268"), .5); bola((X(1420), -1, Z(370)), .3, LUZ("#fff0b8", 3)); panel(1640, 180, 300, 580, .3, M("#fff3ea")); panel(1668, 206, 244, 554, .1, M("#b06a3b", "#96552b", 3), -.25); bola((X(1690), -.45, Z(480)), .09, M("#ffd75a", None, 2, .2, 0, 1)); o = cil((0, -5.6, .03), 5.6, .06, M("#8a78e0", "#7665cc", 6, .95, .6)); o.scale = (1, .55, 1); o = cil((0, -5.6, .06), 4.6, .04, M("#b3a6f0", "#a093e4", 6, .95, .6)); o.scale = (1, .55, 1); planta(-9.6, -1, 2); planta(5.9, -.8, 1.6); gobo(-4); luces(7, relleno=816, fc=.75); return camara_p()
def taller():
    caja("pared", (0, .1, 4), (28, .2, 9.5), M("#a9b7c9"), 0); [caja("bl", (-13 + i * 1.85 - (r % 2) * .9, -.03, .45 + r * .92), (1.8, .1, .88), M(*R.choice([("#b7c4d6", "#a5b3c8"), ("#adbbd0", "#9ba9c0")]), 2, .9, .15), .03) for r in range(10) for i in range(16)]; caja("s", (0, -7, -.05), (28, 14, .1), M("#9aa3b6", "#8790a6", 1.2, .45, .05, .4), 0); md = M("#d29454", "#b87b3e", 4, .5, .1); me = M("#d8dde8", "#b9c0d0", 2, .2, 0, 1)
    panel(140, 130, 620, 330, .1, md); panel(222, 190, 26, 190, .08, me, -.12); panel(198, 180, 74, 50, .1, me, -.12); q = panel(330, 230, 24, 150, .08, M("#e8a21f"), -.12); q.rotation_euler = (0, .5, 0); panel(480, 180, 140, 46, .1, M("#e8423f"), -.12); panel(480, 220, 34, 80, .1, M("#33285c"), -.12); [cil((X(680), -.16, Z(260)), r, .08, m, None, (math.pi / 2, 0, 0)) for r, m in ((.44, me), (.16, md))]; panel(60, 560, 760, 34, 1.9, md, 0, .04); [panel(x, 594, 36, 166, 1.7, M("#8a5a2f")) for x in (90, 754)]; panel(150, 490, 130, 70, .8, M("#e8423f", None, 2, .3), -.4); panel(520, 510, 60, 50, .4, me, -.5); cil((X(640), -.8, Z(530)), .2, .6, M("#3f97ef")); panel(1500, 90, 300, 210, .12, M("#fff8ea")); panel(1514, 104, 272, 182, .02, LUZ("#cdeeff", 1.4), -.12); panel(1644, 104, 12, 182, .05, M("#fff8ea"), -.13); panel(1514, 190, 272, 12, .05, M("#fff8ea"), -.13); [cil((X(1480 + k * 150), -1, .55), .55, 1.1, M(c, None, 2, .35, .03, .5)) for k, c in enumerate(["#3f7fd6", "#e8823c"])]; [cil((X(1810), -1.1, .16 + k * .3), .58, .28, M("#33304a", None, 5, .8, .3)) for k in range(4)]
    gobo(-3.5); luces(7, relleno=816, fc=.8); return camara_p()
def aula():
    cuarto_base("#ffe6b8", "#ffdfa8", "#ffffff"); tablas("#e0a566", "#cc8d4e"); panel(400, 90, 1040, 480, .12, M("#a86c39", "#8a5228", 4)); panel(422, 112, 996, 436, .02, M("#2f7a5e", "#286b52", 1, .85, .05), -.12); panel(500, 552, 700, 14, .3, M("#a86c39")); [panel(560 + k * 60, 540, 34, 10, .06, M(c), -.2) for k, c in enumerate(["#ffffff", "#ffd75a", "#ff8fb8"])]; ventana(1560, 150, 290, 280, "#7fc4f0"); panel(60, 170, 220, 260, .05, M("#fff8ea")); [panel(76, 190 + k * 76, 188, 60, .02, M(c), -.05) for k, c in enumerate(["#ff9d6c", "#7fd08a", "#7fb8ff"])]; panel(1480, 640, 420, 120, 1.0, M("#c98a4d", "#a96c35", 4)); [panel(1500 + k * 44, 560 - (k % 3) * 10, 36, 80 + (k % 3) * 10, .5, M(c), -.2) for k, c in enumerate(["#e8423f", "#3f97ef", "#58b847", "#ffb52e", "#8a63d2", "#ff7fa8", "#4fb8c9"])]; bola((X(1845), -.5, Z(590)), .45, M("#3f97ef", "#58b847", 1.2, .3)); planta(-8.6, -1, 1.7); gobo(-3.6); luces(7, relleno=850, fc=.8); return camara_p()
def entrada():
    caja("pared", (1, .1, 3.4), (17, .2, 7.2), M("#f6cc98", "#eabb82", .8, .9, .15), 0); [caja("ld", (-7.2 + i * 1.62 - (r % 2) * .8, -.02, .3 + r * .62), (1.2, .06, .3), M("#eebd86", None, 2, .9, .2), .02) for r in range(11) for i in range(11) if (i * 7 + r * 5) % 4 == 0]; panel(150, 10, 1820, 66, .7, M("#cf6446", "#b04c30"), .2); [(panel(x - 10, y - 10, 150, 160, .14, M("#fff8ea")), panel(x, y, 130, 140, .02, M("#bfe8ff", "#98d4f8", .6, .08, 0, .9), -.14), panel(x + 60, y, 10, 140, .05, M("#fff8ea"), -.14), panel(x - 18, y + 148, 166, 14, .3, M("#fff8ea"))) for x in (200, 420, 1400, 1620) for y in (170, 430)]
    panel(740, 370, 440, 390, .2, M("#fff8ea")); [(panel(764 + k * 200, 392, 192, 368, .1, M("#3f7fd6", "#2f68b8"), -.2), panel(796 + k * 200, 430, 126, 170, .02, M("#d6f0ff", "#b4e0fa", .7, .08, 0, .9), -.3), panel(934 + k * 32, 620, 12, 70, .1, M("#ffd75a", None, 2, .2, 0, 1), -.3)) for k in (0, 1)]; md = M("#cf6446", "#b04c30"); caja("te", (0, -1.5, Z(293)), (8.2, 3.2, .86), md, .06); texto("ESCUELA", 960, 296, 74, M("#ffffff"), -3.13); [cil((X(x), -2.6, 2.1), .19, 4.2, M("#fffaf0", "#eee2cc")) for x in (610, 1310)]
    caja("ac", (0, -4, -.05), (60, 8.2, .1), M("#e6dfd0", "#d6cdb9", .9, .8, .1), 0); [caja("j", (-14 + i * 1.5, -4, .002), (.03, 8, .004), M("#b3a894"), 0) for i in range(20)]; caja("ca", (0, -11, -.12), (60, 6, .1), M("#6f7590", "#636983", 3, .8, .2), 0); caja("ps", (0, 14, -.1), (90, 28, .1), M("#8fd05a", "#74ba42", .5, .9), 0); arbol(-9.6, -.6, 1.7); arbol(10.3, -.8, 1.6); [bola((X(x), -.6, .4), .62, M("#5bb04a", "#357a30", 3, .8, .5), (1.2, .8, .9)) for x in (150, 280, 400, 520, 1420, 1540, 1660)]; luces(5.5, relleno=0, fc=1.0); return camara_p(fs=1.6)
def patio():
    caja("pared", (0, .1, 2.9), (16.8, .2, 5.8), M("#b9a998", "#a3937f", .8, .9, .15), 0); panel(100, 160, 1720, 40, .5, M("#7a6a78")); [(panel(x - 10, 260, 220, 190, .12, M("#e4dccf")), panel(x, 270, 200, 170, .02, M("#8fb4d9", "#7399c4", .6, .1, 0, .9), -.12), panel(x + 95, 270, 10, 170, .05, M("#e4dccf"), -.13)) for x in (220, 520, 1200, 1500)]; panel(815, 385, 300, 375, .15, M("#e4dccf")); panel(830, 400, 270, 360, .1, M("#3f6fc4", "#2f58a4"), -.12); bola((X(1070), -.3, Z(590)), .09, M("#ffd75a", None, 2, .2, 0, 1)); caja("s", (0, -7, -.05), (60, 14.2, .1), M("#8a93b2", "#727b9c", .7, .18, .1, .7), 0)
    for i in range(26): o = cil((R.uniform(-12, 12), R.uniform(-11, -.8), .002 + i * .0012), R.uniform(.4, 1.2), .002, M("#66719a", "#5b668e", 1, .04, 0, 1)); o.modifiers.clear(); o.scale = (1.5, .8, 1)
    luces(1.2, (.4, .8, -.6), "#b9c8ff", "#7486b8", .95, 160, .5); return camara_p(fs=1.6)
def jardin():
    caja("ps", (0, 4, -.05), (90, 40, .1), M("#7fcf52", "#66b83e", .6, .9, .2), 0); pasto(-14, 14, -12.5, 0, 90000); cw = M("#ffdcaa", "#f3c88e", .8, .9, .12); caja("casa", (X(410), 2.2, 2.3), (7, 4.4, 4.6), cw, .03); [caja("tb", (X(410), -.02, .2 + k * .42), (7.02, .05, .38), cw, .03) for k in range(11)]; tj = M("#dd6044", "#b9442c", 3, .8, .4); prisma([(X(-10), Z(305)), (X(410), Z(50)), (X(830), Z(305)), (X(790), Z(322)), (X(410), Z(92)), (X(30), Z(322))], -.7, 4.6, tj); prisma([(X(40), Z(318)), (X(410), Z(92)), (X(780), Z(318))], -.05, .1, cw)
    panel(136, 416, 198, 188, .12, M("#fff8ea")); panel(150, 430, 170, 160, .02, M("#bfe8ff", "#98d4f8", .6, .08, 0, .9), -.12); panel(230, 430, 10, 160, .05, M("#fff8ea"), -.13); panel(130, 600, 210, 34, .4, M("#a86c39")); [bola((X(150 + k * 28), -.35, Z(592)), .15, M(c, None, 2, .8)) for k, c in enumerate(["#ff6f9d", "#ffd23f", "#ff6f9d", "#ffffff", "#ff6f9d", "#ffd23f", "#ffffff"])]; panel(446, 436, 198, 324, .12, M("#fff8ea")); panel(460, 450, 170, 310, .1, M("#a8693a", "#8a5228", 3), -.1); bola((X(610), -.28, Z(610)), .08, M("#ffd75a", None, 2, .2, 0, 1)); panel(430, 748, 230, 22, .9, M("#d8cfc0"))
    [prisma([(X(842 + i * 74), 0), (X(842 + i * 74), Z(560)), (X(870 + i * 74), Z(526)), (X(898 + i * 74), Z(560)), (X(898 + i * 74), 0)], .3, .42, M("#fffdf6", "#efe8da", 3, .6, .1)) for i in range(22)]; [panel(830, y, 1700, 20, .08, M("#fffdf6"), .5) for y in (600, 690)]; arbol(6.2, 4.5, 1.5); arbol(10.6, 3.5, 1.8); arbol(-10.6, 1, 1.9); [bola((X(x), .1, .35), .5, M("#5bb04a", "#357a30", 3, .8, .5), (1.2, .7, .8)) for x in (-60, 700, 790)]; [(bola((x, y, .16), .07, M(c)), 0) for x, y, c in [(R.uniform(-11, 11), R.uniform(-9, -.6), R.choice(["#ffffff", "#ffd23f", "#ff8fb8"])) for _ in range(46)]]; [bola((-16 + i * 4.2, 22, 1.2), 3.2, M("#7cc46a", "#5da84c", 1, .9, .4)) for i in range(9)]; luces(5.5, fc=1.05); return camara_p(fs=1.4)
def playa():
    m, t, N_ = nodos("mar"); L = t.links.new; e = N_("ShaderNodeEmission"); g = N_("ShaderNodeNewGeometry"); sp = N_("ShaderNodeSeparateXYZ"); L(g.outputs["Position"], sp.inputs[0]); mr = N_("ShaderNodeMapRange"); mr.inputs[1].default_value = 0; mr.inputs[2].default_value = 60; L(sp.outputs[1], mr.inputs[0]); cr = N_("ShaderNodeValToRGB"); cr.color_ramp.elements[0].color = lin("#4aa6c8"); cr.color_ramp.elements[1].color = lin("#e8a69a"); q = cr.color_ramp.elements.new(.35); q.color = lin("#7f9fc0"); L(mr.outputs[0], cr.inputs[0]); L(cr.outputs[0], e.inputs[0]); L(e.outputs[0], N_("ShaderNodeOutputMaterial").inputs[0])
    caja("mar", (0, 130, -.12), (500, 260, .1), m, 0); ar = M("#f7d79c", "#e8bf7c", .7, .95, .35); bpy.ops.mesh.primitive_grid_add(x_subdivisions=160, y_subdivisions=90, size=1, location=(0, -7, 0)); o = bpy.context.object; o.scale = (34, 14.6, 1); o.data.materials.append(ar); bpy.ops.object.shade_smooth()
    for v in o.data.vertices: x, y = v.co.x * 34, v.co.y * 14.6; v.co.z = .05 * math.sin(x * 1.1 + y * .7) + .04 * math.sin(y * 2.3 - x * .4) + (.5 - v.co.y) * .0 - max(0, (v.co.y - .44)) * 3
    [bola((R.uniform(-11, 11), R.uniform(-11, -1), .06), R.uniform(.05, .10), M(R.choice(["#fff3e0", "#ff9d8a", "#e8c08a"])), (1.2, 1, .6)) for _ in range(40)]; x, y = 6.6, -2.6; q = cil((x, y, 2), .06, 4.2, M("#fffaf0")); q.rotation_euler = (0, -.14, 0)
    for k in range(12): a0, a1 = k * math.pi / 6, (k + 1) * math.pi / 6; pr = [(r * math.cos(a), r * math.sin(a), h) for r, h in ((0.02, 1.15), (.8, .98), (1.5, .62), (2.0, .1)) for a in (a0, (a0 + a1) / 2, a1)]; me = bpy.data.meshes.new("s"); me.from_pydata(pr, [], [(i * 3 + j, i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3) for i in range(3) for j in range(2)]); me.materials.append(M("#ff6070" if k % 2 else "#fffaf0", None, 2, .8)); o = bpy.data.objects.new("s", me); o.location = (x - .3, y, 3.2); o.rotation_euler = (0, -.14, 0); esc.collection.objects.link(o)
    caja("toalla", (x - .5, y - .6, .1), (1.7, 3, .05), M("#4fb8c9", "#3aa0b2", 5, .95, .4), .02); [caja("ry", (x - .5, y - .6 + k * .7, .13), (1.7, .22, .02), M("#fffaf0"), 0) for k in (-1.5, -.5, .5, 1.5)]
    for px, py in ((-9.5, -1.2),):
        C = [(px + .35 * math.sin(k * .16), py, k * .5) for k in range(12)]
        for k in range(11): w = cil(((C[k][0] + C[k + 1][0]) / 2, py, C[k][2] + .25), .24 - k * .010, .54, M("#b07a48", "#8a5a30", 5), .20 - k * .008)
        for j in range(10):
            a = j * 2 * math.pi / 10; vs = []; fs = []
            for i in range(9): u = i / 8; r = 2.9 * u; z = C[-1][2] + .75 * math.sin(u * 2.6) - 1.4 * u * u; w = .42 * math.sin(math.pi * min(1, u * .92 + .06)); c, s_ = math.cos(a), math.sin(a); vs += [(C[-1][0] + r * c - w * s_, py + r * s_ + w * c, z - .14), (C[-1][0] + r * c, py + r * s_, z), (C[-1][0] + r * c + w * s_, py + r * s_ - w * c, z - .14)]; fs += [(i * 3 - 3, i * 3 - 2, i * 3 + 1, i * 3), (i * 3 - 2, i * 3 - 1, i * 3 + 2, i * 3 + 1)] if i else []
            me = bpy.data.meshes.new("h"); me.from_pydata(vs, [], fs); me.materials.append(M("#5bb04a", "#357a30", 2, .6)); esc.collection.objects.link(bpy.data.objects.new("h", me))
    luces(5, (.45, -.62, -.42), "#ffc98a", "#ffbf8e", 1.05, 700); return camara_p(fs=2, alto=3.0)
def pasillo():
    global MOTAS; g = dict(globals()); exec(_src[_src.index("def escenario"):_src.index("MOTAS = ")], g); g["random"].seed(4); g["escenario"]()
    for o in bpy.data.objects:
        if o.name.startswith("banca") or o.name.startswith("pat"): o.hide_render = True
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; k = 2.9 / 1040; o.location = (0, -6.2, 580 * k); o.rotation_euler = (math.pi / 2, 0, 0); W, H = 2320, 1290; c.lens = 36 * 1000 / W; c.sensor_width = 36; c.shift_x = 0; c.shift_y = -((-100 + H / 2) - 400) / W; c.dof.use_dof = True; c.dof.aperture_fstop = .9; c.dof.focus_distance = 3.2
    luces(9, (-.0, 0, -1)); s = bpy.data.objects["sol"]; s.rotation_euler = Vector((.80, .36, -.62)).to_track_quat("-Z", "Y").to_euler(); a = bpy.data.lights.new("r", "AREA"); a.energy = 420; a.size = 5; a.color = lin("#ffe3c4")[:3]; q = bpy.data.objects.new("r", a); q.location = (.5, -4, 3.8); q.rotation_euler = (.5, 0, 0); esc.collection.objects.link(q); esc.world.node_tree.nodes["Background"].inputs[1].default_value = 1.5; return W, H
def madera():
    caja('b', (0, 0, -.2), (40, 40, .1), M('#6b3f1c'), 0); [caja("t", (0, -8 + i * 1.9, 0), (40, 1.87, .2), M(*[("#dda165", "#c4864a"), ("#d5975a", "#bd7e42")][i % 2], .8 + .3 * (i % 3), .45, .1, .4), .03) for i in range(12)]; c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; c.type = "ORTHO"; c.ortho_scale = 23.2; o.location = (0, 0, 20); luces(4, fc=.9); return 2320, 1290
def losa():  # baldosas del pasillo vistas desde arriba
    caja("b", (0, 0, -.2), (40, 40, .1), M("#b39a74"), 0); [caja("t", (x * 5.4, y * 5.4, 0), (5.3, 5.3, .2), M(*[("#f6e3bd", "#e6cd9d"), ("#f1dcb2", "#e0c593")][(x + y) % 2], .5, .5, .06, .35), .05) for x in range(-3, 4) for y in range(-2, 3)]; c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; c.type = "ORTHO"; c.ortho_scale = 23.2; o.location = (0, 0, 20); luces(4, fc=.9); return 2320, 1290
def cielo():  # el pueblo visto desde arriba, se desplaza hacia abajo
    caja("p", (0, 0, -.1), (120, 120, .2), M("#86cf5a", "#6bb846", .15, .9, .1), 0); o = cil((-1, 6, 0), 6.5, .06, M("#3f9fd8", "#2f88c4", .6, .06, 0, .9)); o.scale = (1.3, .8, 1); o = cil((-1, 6, -.02), 6.9, .06, M("#f0dca8")); o.scale = (1.3, .8, 1); [caja("v", (0, y, .01), (120, 1.0, .03), M("#8a90a8"), 0) for y in (-3, 15)]; [caja("v", (x, 0, .012), (1.0, 120, .03), M("#8a90a8"), 0) for x in (-13, 11)]
    for _ in range(300):
        x, y = R.uniform(-28, 28), R.uniform(-14, 40)
        if ((x + 1) / 9.6) ** 2 + ((y - 6) / 6.2) ** 2 < 1 or min(abs(y + 3), abs(y - 15), abs(x + 13), abs(x - 11)) < 1.6: continue
        if R.random() < .42: caja("c", (x, y, .6), (1.7, 1.5, 1.2), M(R.choice(["#ffd9a0", "#ffb3a7", "#fff3d8", "#bcd3ff"])), .03); o = prisma([(-1.05, 1.15), (0, 2.0), (1.05, 1.15)], -.95, .95, M(R.choice(["#d9583f", "#8a5a9a", "#c0763a", "#3f6fc4"]))); o.location = (x, y, 0)
        else: bola((x, y, .8), R.uniform(.6, 1.0), M("#5bb04a", "#357a30", 1.5, .85, .5)); 
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); esc.collection.objects.link(o); esc.camera = o; o.location = (0, -26, 34); o.rotation_euler = Vector((0, 32, -34)).to_track_quat("-Z", "Y").to_euler(); c.lens = 34; luces(5, fc=1.0); return 2320, 1290
# --- lugares que se desplazan (vista ortográfica repetible) ---
def gimnasio():  # se repite cada 540 px
    g, g2 = M("#c98f5e", "#b67c4b", 1.2, .6, .08), M("#bd8453", "#a97142", 1.2, .6, .08)
    for f in range(4): caja("gr", (4, .9 + f * .88 + 1.5, 1.0 + (f + 1) * .85 - 1.5), (60, 3, 3), g if f % 2 else g2, .04); [caja("bk", (X(-430 + i * 108), .9 + f * .88 + .55, 1.0 + (f + 1) * .85 + .02), (.92, .5, .12), M(["#3f8fe0", "#ffc93c"][f % 2]), .04) for i in range(36)]
    caja("fd", (4, 5.4, 5), (60, .3, 8.4), M("#ffe3b0", "#f7d596", .8, .9, .08), 0); caja("ff", (4, 5.2, 4.55), (60, .06, .34), M("#e8623f"), 0)
    for i in range(7): x = X(-300 + i * 540); caja("v", (x + 1.3, 5.2, 5.9), (2.9, .14, 1.35), M("#fffaf0"), .03); caja("v2", (x + 1.3, 5.12, 5.9), (2.65, .06, 1.1), LUZ("#cdeeff", 1.5), 0); [caja("v3", (x + 1.3 + k, 5.07, 5.9), (.08, .06, 1.1), M("#fffaf0"), 0) for k in (-.7, 0, .7)]; caja("pl", (x - 1.35, 5.1, 5), (.42, .4, 8.4), M("#f2b56a", "#e0a052"), .04)
    caja("va", (4, .3, .46), (60, .3, .96), M("#2f5fc4", "#2650ac", .8, .5), .03); caja("vb", (4, .3, .97), (60, .4, .08), M("#fffaf0"), .02)
    for k in range(26):
        y = .1 - (k + .5) * .62; c = [("#e6ad6c", "#d89c5a"), ("#dfa462", "#d09352"), ("#ebb575", "#dda463")][k * 7 % 3]
        for i in range(24): caja("t", (X(-840 + (k % 3) * 90 + i * 180) + .9, y, -.05), (1.785, .605, .1), M(*c, 2.2, .3, .03, .5), .01)
    caja("l1", (4, -1.5, .003), (60, .12, .012), M("#ffffff"), 0); caja("l2", (4, -9.6, .003), (60, .2, .012), M("#ffffff"), 0); caja("l3", (4, -5.2, .003), (60, .16, .012), M("#e8423f"), 0)
    luces(4.6, dir_=(.5, .7, -.8), fc=.95); return camara_o(3200, 1290, -300, -100)
def grada():  # la última fila, de cerca
    caja("fd", (0, .1, 4), (30, .2, 10), M("#ffe3b0", "#f7d596", .8, .9, .08), 0); caja("ff", (0, -.03, 1.55), (30, .08, .5), M("#e8623f"), 0)
    for x in (-60, 700, 1460): panel(x, 40, 560, 380, .2, M("#fffaf0")); panel(x + 24, 64, 512, 332, .03, LUZ("#cdeeff", 1.4), -.2); [panel(x + 24 + k * 170, 64, 14, 332, .06, M("#fffaf0"), -.22) for k in (1, 2)]; panel(x + 24, 220, 512, 14, .06, M("#fffaf0"), -.24)
    [panel(x, -100, 70, 870, .4, M("#f2b56a", "#e0a052")) for x in (590, 1350)]
    caja("s", (0, -5, -.1), (30, 10, .2), M("#c98f5e", "#b67c4b", 1.2, .5, .06, .4), 0); [caja("j", (0, -.9 - i * .9, .003), (30, .03, .01), M("#9a6538"), 0) for i in range(10)]
    [caja("bk", (-11 + i * 2.2, -1.5, .75), (1.9, .9, .18), M("#3f8fe0", None, 2, .3, 0, .5), .07) for i in range(11)]; [caja("br", (-11 + i * 2.2, -1.1, 1.45), (1.9, .16, 1.0), M("#3f8fe0", None, 2, .3, 0, .5), .07) for i in range(11)]; [caja("pt", (-11 + i * 2.2, -1.5, .35), (.2, .3, .7), M("#4a5568")) for i in range(11)]
    gobo(-3); luces(7, relleno=900, fc=.9); return camara_p()
def escalera():  # recibidor con escalera de perfil
    cuarto_base("#a9dcc8", "#9ad1bb", "#fffaf0"); tablas("#cf935c", "#b97c46"); md = M("#b8743f", "#9c5c2c", 3, .45, .06, .4); bl = M("#fffaf0", "#eee4d0")
    for i in range(9): x = 900 + i * 105; h = (i + 1) * .58; w = 1.05 if i < 8 else 8; caja("e", (X(x) + w / 2, -1.3, h / 2), (w, 2.6, h), bl, 0); caja("h", (X(x) + w / 2 - .05, -1.3, h + .05), (w + .1, 2.76 + i * .004, .11), md, .02); caja("a", (X(x) + w / 2 - .05, -1.3, h + .115), (w + .1, 1.3, .03), M("#e8623f", "#c94c2c", 5, .95, .5), .01)
    [cil((X(950 + i * 105), -2.45, (i + 1) * .58 + .75), .05, 1.4, bl) for i in range(9)]; q = caja("pa", (X(1370), -2.45, 4.38), (9.75, .2, .14), md, .05); q.rotation_euler = (0, -math.atan2(58, 105), 0); caja("po", (X(870), -2.45, .95), (.26, .26, 1.9), md, .04); bola((X(870), -2.45, 2.0), .2, md)
    o = cil((-4.4, -4.2, .03), 3.2, .06, M("#8a63d2", "#7450bc", 6, .95, .6)); o.scale = (1.1, .62, 1); o = cil((-4.4, -4.2, .05), 2.6, .05, M("#ffc93c", "#eab52c", 6, .95, .6)); o.scale = (1.1, .62, 1)
    for k, (x, c) in enumerate(((300, "#ff9d6c"), (520, "#7fb8ff"))): panel(x, 190 - k * 20, 170, 210, .08, M("#8a5a34")); panel(x + 14, 204 - k * 20, 142, 182, .02, M(c), -.08); bola((X(x + 85), -.1, Z(290 - k * 20)), .42, M("#fff6e8"), (1, .06, 1))
    planta(-9.4, -.9, 1.7); gobo(-6); luces(7, relleno=880, fc=.8); return camara_p()
def estadio():
    W = 3200; g, g2 = M("#d9d3e0", "#c6bfd2", .8, .85, .1), M("#c9c2d6", "#b6aec6", .8, .85, .1)
    for f in range(4): caja("gr", (4, 1.5 + (3 - f) * .88 if False else .9 + f * .88 + 1.5, 1.0 + (f + 1) * .85 - 1.5), (60, 3, 3), g if f % 2 else g2, .04); [caja("bk", (X(-430 + i * 108), .9 + f * .88 + .55, 1.0 + (f + 1) * .85 + .02), (.92, .5, .12), M(["#ff8a5c", "#ffc93c"][f % 2]), .04) for i in range(36)]
    caja("fd", (4, 5.4, 3), (60, .3, 4.1), M("#8f7fc4", "#7d6db4"), 0); [cil((X(-300 + i * 540), 5.1, 4.6), .09, 3.2, M("#fffaf0")) for i in range(7)]; [prisma([(X(-300 + i * 540), 6.1), (X(-150 + i * 540), 5.8), (X(-300 + i * 540), 5.5)], 5.05, 5.12, M(["#a4f411", "#ff8a3c"][0])) for i in range(7)]
    caja("va", (4, .3, .46), (60, .3, .96), M("#2f5fc4", "#2650ac", .8, .5), .03); caja("vb", (4, .3, .97), (60, .4, .08), M("#fffaf0"), .02); caja("ce", (4, -.75, -.05), (60, 1.8, .1), M("#7fcf52", "#66b83e", .8, .9), 0); pasto(-14, 26, -1.55, .1, 26000); caja("pi", (4, -11, -.06), (60, 18.8, .1), M("#d4643e", "#bb5230", 9, .9, .35), 0)
    for i in range(4): y = -(16 + i * 62 + i * i * 14) / 37.5 - 1.05 + .6; caja("li", (4, y - .9, -.005), (60, .13 + i * .05, .02), M("#fffaf0", "#f0e4d4"), 0)
    luces(5.2, fc=.95); return camara_o(W, 1290, -300, -100)
def _calle_suelo():
    caja("c", (4, .6, -.02), (60, 3.4, .1), M("#7fcf52", "#66b83e", .6, .9), 0); pasto(-14, 26, -.05, 1.6, 26000); caja("a", (4, -2.55, -.05), (60, 5.2, .18), M("#eadfcb", "#d9ccb4", .9, .8, .1), .03); [caja("j", (X(-400 + i * 220), -2.55, .042), (.035, 5.1, .006), M("#b5a78e"), 0) for i in range(17)]; caja("j2", (4, -2.5, .042), (60, .035, .006), M("#b5a78e"), 0); caja("b", (4, -5.25, -.06), (60, .3, .24), M("#fffaf0", "#e6dcc8"), .04); caja("r", (4, -12, -.2), (60, 13.3, .1), M("#6f7590", "#636983", 4, .85, .3), 0); [caja("d", (X(-290 + i * 560), -7.9, -.145), (2.2, .32, .012), M("#ffe14d", "#f0cc30"), 0) for i in range(8)]
def calle_suelo(): _calle_suelo(); luces(5, fc=.95); return camara_o(3200, 1290, -300, -100)
def calle_casas():
    for i, (c, t) in enumerate(zip(["#ffd9a0", "#ffb3a7", "#cfeaa4", "#c4d8ff", "#f3c6ef"], ["#d9583f", "#7a559c", "#c0763a", "#3f6fc4", "#c04a7c"])):
        x = X(190 + 90 + i * 560); w = M(c, None, .8, .9, .12); te = M(t, None, 3, .8, .4); o0 = 1.7; caja("k", (x, o0 + 1.6, 1.9), (3.8, 3.2, 3.8), w, .03); [caja("tb", (x, o0 - .01, .2 + k * .4), (3.82, .05, .36), w, .03) for k in range(9)]; prisma([(x - 2.35, 3.65), (x, 5.45), (x + 2.35, 3.65), (x + 2.15, 3.5), (x, 5.12), (x - 2.15, 3.5)], o0 - .5, o0 + 3.4, te); prisma([(x - 2.05, 3.55), (x, 5.12), (x + 2.05, 3.55)], o0 - .02, o0 + .1, w); caja("ch", (x + 1.2, o0 + 1.6, 5.0), (.5, .5, 1.3), M("#c0705a"), .03)
        caja("pm", (x, o0 - .06, 1.05), (1.06, .1, 2.1), M("#fff8ea"), .02); caja("pu", (x, o0 - .1, 1.0), (.86, .1, 2.0), M(["#8a5a2f", "#3f8f86", "#d9583f", "#8a5a2f", "#5b3bb0"][i], None, 3), .03); bola((x + .3, o0 - .18, 1.0), .05, M("#ffd75a", None, 2, .2, 0, 1)); caja("es", (x, o0 - .4, .06), (1.5, .8, .14), M("#e2d8c6"), .03)
        for dx in (-1.25, 1.25): caja("vm", (x + dx, o0 - .06, 2.2), (1.0, .1, 1.1), M("#fff8ea"), .02); caja("vi", (x + dx, o0 - .1, 2.2), (.82, .06, .92), M("#bfe8ff", "#98d4f8", .6, .08, 0, .9), 0); caja("vc", (x + dx, o0 - .14, 2.2), (.05, .05, .92), M("#fff8ea"), 0); caja("vc", (x + dx, o0 - .14, 2.2), (.82, .05, .05), M("#fff8ea"), 0); caja("j", (x + dx, o0 - .25, 1.55), (1.0, .3, .2), M("#a86c39"), .03); [bola((x + dx - .36 + k * .18, o0 - .28, 1.72), .11, M(["#ff6f9d", "#ffd23f", "#ffffff"][(k + i) % 3], None, 2, .8)) for k in range(5)]
        [bola((x + d, o0 - .3, .3), .42, M("#5bb04a", "#357a30", 3, .8, .5), (1.1, .8, .85)) for d in (-1.75, 1.75)]; arbol(x + 2.8, o0 + 2.4, 1.05, ("#74c45a", "#44934a"))
    esc.render.film_transparent = True; luces(5, fc=1.0); return camara_o(2800, 860, 0, -60)
def calle_arbol(): arbol(0, 0, 1.55); [bola((d, -.1, .16), .26, M("#6cc04e", "#3f8f3a", 3, .8, .5), (1.2, .8, .7)) for d in (-.4, .4)]; esc.render.film_transparent = True; luces(5, fc=1.0); return camara_o(560, 760, 680, 80)
def _agua(c="#3f9fd8"):
    m, t, N_ = nodos("agua"); L = t.links.new; b = N_("ShaderNodeBsdfPrincipled"); b.inputs["Base Color"].default_value = lin(c); b.inputs["Roughness"].default_value = .10; n = N_("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 1.6; n.inputs["Detail"].default_value = 4; mp = N_("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.4, 1, 1); g = N_("ShaderNodeNewGeometry"); L(g.outputs["Position"], mp.inputs[0]); L(mp.outputs[0], n.inputs[0]); bu = N_("ShaderNodeBump"); bu.inputs[0].default_value = .55; L(n.outputs[0], bu.inputs["Height"]); L(bu.outputs[0], b.inputs["Normal"]); r = N_("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position, e[1].position = .38, .66; e[0].color = lin("#2b86c4"); e[1].color = lin("#74cdf2"); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs["Base Color"]); L(b.outputs[0], N_("ShaderNodeOutputMaterial").inputs[0]); return m
def lago_agua(): caja("a", (4, -14, 1.1), (80, 40, .1), _agua(), 0); luces(4, fc=1.0); return camara_o(3200, 700, -300, 595)
def _montes(n, col, y):
    for i in range(n):
        x, r, h = X(i * 2880 / n + R.uniform(-60, 60)), R.uniform(2.3, 3.1), R.uniform(1.2, 1.9)
        for v in (-28.8, 0, 28.8): bola((x + v, y + i % 3 * .6, -2.0), 1, M(*col, .8, .9, .4), (r, 1.6, h))
def lago_montes(): _montes(9, ("#9ad28e", "#7fbf78"), 9); esc.render.film_transparent = True; luces(4.6, fc=1.05); return camara_o(2880, 420, 0, 190)
def lago_pinos():
    for i in range(24):
        x, y, k = X(i * 120 + 60 + R.uniform(-22, 22)), 2 + (i % 3) * .5, R.uniform(.75, 1.2); cil((x, y, 1.1), .09 * k, .6, M("#8a5a30")); [cil((x, y, 1.25 + j * .42 * k + .3 * k), (.62 - j * .13) * k, .75 * k, M("#4a9a5a", "#2c7040", 3, .85, .5), .03) for j in range(4)]
    caja("o", (X(1440), 2.2, .98), (28.8, 2.4, .3), M("#8fce62", "#70b548", 1, .9, .3), .1); esc.render.film_transparent = True; luces(5, fc=1.0); return camara_o(2880, 460, 0, 210)
def orilla():
    caja("t", (4, -11, -.05), (60, 16, .3), M("#c99a62", "#b08048", 1.2, .95, .5), .1); caja("p", (4, -3.4, .0), (60, .9, .36), M("#86cc58", "#68b040", 2, .9, .5), .15); pasto(-14, 26, -3.8, -2.95, 16000, .17, 1.5); [bola((R.uniform(-13, 25), R.uniform(-9, -3.6), .12), R.uniform(.08, .26), M(R.choice(["#c9c2d6", "#a89fb8", "#e4dccf"]), None, 2, .7, .2), (1.3, 1, .7)) for _ in range(60)]; esc.render.film_transparent = True; luces(5, fc=1.0); return camara_o(2600, 500, -300, 790)
def pista():
    caja("c", (4, 3, -.02), (80, 6, .1), M("#7fcf52", "#66b83e", .6, .9), 0); pasto(-14, 30, 0, 3.2, 26000); caja("r", (4, -11, -.05), (80, 22, .1), M("#6f7590", "#5f6580", 5, .85, .3), 0); [caja("l", (4, y, .004), (80, .18, .01), M("#fffaf0"), 0) for y in (-.35,)]; [caja("d", (X(-310 + i * 340), -3.4, .004), (1.8, .24, .012), M("#fffaf0"), 0) for i in range(12)]; [caja("p", (X(-390 + i * 220), .5, .5), (.14, .14, 1.0), M("#d8dce8", None, 2, .3, 0, .8), .02) for i in range(17)]; caja("g", (4, .4, .95), (80, .1, .3), M("#f2f5fb", "#d8dce8", 2, .25, 0, .8), .04); caja("g2", (4, .34, .95), (80, .05, .06), M("#e8423f"), .01); luces(5, fc=.95); return camara_o(3300, 1290, -300, -100)
# --- episodio 04 ---
def _pino(x, y, k, nieve, z=0.):
    cil((x, y, z + .5 * k), .16 * k, 1.1 * k, M("#8a5a30", "#6b4322", 4))
    for j in range(4):
        cil((x, y, z + (1.25 + j * .72) * k), (1.15 - j * .25) * k, 1.25 * k, M("#3f8f62" if nieve else "#4a9a5a", "#256a4a" if nieve else "#2c7040", 3, .85, .5), .04)
        if nieve: cil((x, y - .02, z + (1.47 + j * .72) * k), (.86 - j * .19) * k, .86 * k, M("#ffffff", "#dfe8ff", 2, .7, .2), .03)
def _monte(nieve):
    a, b = ("#f4f8ff", "#dbe6fb") if nieve else ("#7fcf52", "#66b83e"); su = M(a, b, .5, .8, .15); caja("s", (0, -2, -.1), (60, 34, .2), su, 0)
    if not nieve: pasto(-14, 14, -11.5, 6, 52000)
    for x, y, r, h in ((-15, 34, 9, 11), (-4, 40, 11, 15), (9, 36, 10, 12.5), (20, 40, 11, 14)):
        cil((x, y, h / 2 - .5), r, h, M("#9aa6d6" if nieve else "#8aa0c8", "#7d89c0" if nieve else "#6f86b4", 1.2, .9, .5), .15); cil((x, y - .25, h * .80 - .5), r * .43, h * .43, M("#ffffff", "#e4ecff", 2, .8, .3), .12)
    for i in range(12): bola((-22 + i * 4 + R.uniform(-1, 1), 14 + R.uniform(-2, 3), -1.2), 1, su, (3.6, 2.4, R.uniform(1.7, 2.7)))
    for x, y, k in ((-10.2, 3, 1.75), (-7.3, 5.5, 1.5), (-12.6, 6, 1.9), (9.6, 3.4, 1.8), (7.2, 6, 1.45), (12.6, 6, 2.0), (-4.6, 9.5, 1.3), (4.4, 10, 1.25), (1.2, 12, 1.1), (-1.8, 12, 1.0)): _pino(x, y, k, nieve)
    for _ in range(9): x = R.uniform(-11, 11); bola((x, R.uniform(.5, 2.5) if abs(x) < 6 else -1, .05), R.uniform(.25, .5), M("#a9b2cc", "#8d96b4", 2, .8, .3) if not nieve else su, (1.3, 1, .75))
    luces(4.2 if nieve else 5, cielo="#cfe2ff" if nieve else "#a9dcf7", col="#fff1dc" if nieve else "#ffe2ae", fc=.85 if nieve else 1.); esc.render.film_transparent = True; return camara_p(fs=2.4)
def bosque(): return _monte(False)
def nevada(): return _monte(True)
def callejon():  # de noche, con un farol
    la, lb = M("#8a5a78", "#74486a", 1.2, .85, .15), M("#9a6684", "#7f5072", 1.2, .85, .15)
    caja("f", (0, .3, 4), (30, .3, 12), M("#5a3a5a", "#4a2e4c"), 0)
    for r in range(22): [caja("la", (-12.2 + i * .92 + (r % 2) * .46, .1, .2 + r * .42), (.88, .16, .38), la if (i * 7 + r * 3) % 5 else lb, .03) for i in range(27)]
    caja("s", (0, -8, -.1), (40, 16.2, .2), M("#4b4a72", "#3d3c62", 1.5, .28, .12, .7), 0); [caja("j", (0, -1.4 - i * 1.5, .004), (40, .05, .01), M("#33315a"), 0) for i in range(8)]
    for x, y, r in ((-3.5, -5, 1.6), (5.4, -3.6, 1.2), (2, -7.6, 1.9)): o = cil((x, y, .008), r, .012, M("#5f6fb0", "#5262a4", 1, .04, 0, 1)); o.scale = (1, .42, 1)
    ventana(340, 120, 260, 250, "#d9583f", True); ventana(1330, 90, 260, 250, "#3f8f86", True)
    caja("cb", (6.6, -.9, .85), (2.6, 1.5, 1.5), M("#3f8f86", "#2f746c", 3, .5, .1), .07); q = caja("ct", (6.6, -.9, 1.68), (2.8, 1.7, .14), M("#2f746c"), .05); q.rotation_euler = (.07, 0, 0); [bola((5.6 + i * .75, -1.0, .1), .3, M("#2f2c4a"), (.8, .8, .8)) for i in range(3)]
    for x, y, z, w in ((-7.6, -.8, .5, 1.1), (-6.4, -.9, .4, .9), (-7.3, -.8, 1.4, .8)): caja("cj", (x, y, z), (w, .9, w * .86), M("#c9955a", "#b07f46", 3, .8, .1), .03)
    caja("tu", (-9.6, -.1, 4.5), (.3, .3, 9), M("#6f7590", None, 2, .3, 0, .6), .06); caja("br", (3.9, -.75, 5.12), (.1, 1.6, .1), M("#2f2c4a")); cil((3.9, -.75, 5.1), .07, 1.4, M("#2f2c4a"), None, (math.pi / 2, 0, 0)); cil((3.9, -1.5, 4.85), .42, .5, M("#2f2c4a"), .12); bola((3.9, -1.5, 4.6), .24, LUZ("#ffe08a", 6))
    l = bpy.data.lights.new("fa", "SPOT"); l.energy = 9000; l.color = lin("#ffc46a")[:3]; l.spot_size = 1.9; l.spot_blend = .8; l.shadow_soft_size = .25; o = bpy.data.objects.new("fa", l); o.location = (3.9, -1.9, 4.6); o.rotation_euler = Vector((-.22, -.36, -1)).to_track_quat("-Z", "Y").to_euler(); esc.collection.objects.link(o)
    luces(1.8, dir_=(.5, .6, -.8), col="#8fa8ff", cielo="#5f6fc4", fc=1.7); return camara_p()
def plaza():  # la torre del reloj va aparte (torre)
    caja("s", (0, 6, -.12), (70, 50, .2), M("#eadfcb", "#d9ccb4", .9, .8, .1), 0)
    for i in range(14): caja("j", (0, 5 - i * 1.5, -.018), (60, .05, .01), M("#b5a78e"), 0); caja("j", (-14 + i * 2.2, -4, -.018), (.05, 24, .01), M("#b5a78e"), 0)
    for i, (x, c, t, w, h) in enumerate(((-11.2, "#ffb3a7", "#7a559c", 4.4, 5.6), (-6.4, "#ffd9a0", "#d9583f", 4.4, 4.6), (6.6, "#cfeaa4", "#c0763a", 4.4, 4.8), (11.4, "#c4d8ff", "#3f6fc4", 4.4, 5.8))):
        ww = M(c, None, .8, .9, .12); te = M(t, None, 3, .8, .4); caja("k", (x, 7.6, h / 2), (w, 3.2, h), ww, .03); prisma([(x - w / 2 - .4, h - .1), (x, h + 2.1), (x + w / 2 + .4, h - .1)], 5.6, 9.4, te); caja("pm", (x, 5.95, 1.05), (1.3, .12, 2.2), M("#fff8ea")); caja("pu", (x, 5.9, 1.0), (1.05, .12, 2.0), M(["#8a5a2f", "#3f8f86", "#d9583f", "#5b3bb0"][i], None, 3), .03)
        for k in range(8): caja("to", (x - w / 2 + (k + .5) * w / 8, 5.3, 2.62), (w / 8, 1.3, .1), M(["#ffffff", "#e8423f", "#ffffff", "#2f7bf0"][(k % 2) * (1 + i % 2 * 2)]), .02).rotation_euler = (.42, 0, 0)
        for dx in (-1.3, 1.3): caja("vm", (x + dx, 5.95, 3.7), (1.05, .12, 1.15), M("#fff8ea")); caja("vi", (x + dx, 5.9, 3.7), (.85, .08, .95), M("#bfe8ff", "#98d4f8", .6, .08, 0, .9), 0); caja("vc", (x + dx, 5.86, 3.7), (.06, .06, .95), M("#fff8ea"), 0)
    for i in range(9): bola((-18 + i * 4.6, 16, -.4), 1, M("#7fcf72", "#62b45a", 1.5, .9, .4), (3.4, 1.6, 3.4))
    for x in (-8.9, 9.1): arbol(x, 4.2, 1.15); caja("ja", (x, 4.2, .15), (1.9, 1.9, .5), M("#c9beb0"), .05)
    for x in (-4.1, 4.1): cil((x, 2.4, 1.7), .07, 3.4, M("#33407a", None, 2, .4)); bola((x, 2.4, 3.55), .3, M("#fff6cf", None, 2, .3)); cil((x, 2.4, .12), .26, .3, M("#33407a"))
    esc.render.film_transparent = True; luces(3.7, fc=.8); return camara_p(fs=2.4)
def torre():
    p, q = M("#f0c98a", "#e0b472", 1, .85, .15), M("#fff3dc", "#eadcc0"); caja("b", (0, 9, .6), (3.6, 3.2, 1.4), q, .05); caja("t", (0, 9, 4.6), (2.9, 2.7, 7.4), p, .04); [caja("r", (0, 7.62, 1.6 + i * .7), (2.92, .05, .05), M("#c79a58"), 0) for i in range(6)]
    caja("c", (0, 9, 8.35), (3.5, 3.2, .3), q, .05); caja("k", (0, 9, 9.7), (3.0, 2.8, 2.6), p, .04); caja("c2", (0, 9, 11.05), (3.6, 3.3, .28), q, .05); prisma([(-2, 11.15), (0, 13.4), (2, 11.15)], 7.3, 10.7, M("#d9583f", None, 3, .8, .4)); cil((0, 7.5, 9.7), 1.12, .2, M("#8a5a34"), None, (math.pi / 2, 0, 0)); cil((0, 7.42, 9.7), .98, .2, M("#fffdf4"), None, (math.pi / 2, 0, 0)); caja("h1", (0, 7.28, 10.0), (.1, .06, .66), M("#2f2c4a")); caja("h2", (-.2, 7.27, 9.62), (.5, .06, .1), M("#2f2c4a"))
    [caja("n", (math.sin(a * math.pi / 6) * .8, 7.3, 9.7 + math.cos(a * math.pi / 6) * .8), (.07, .04, .07), M("#2f2c4a"), 0) for a in range(12)]; caja("pu", (0, 7.35, 1.2), (1.1, .1, 2.2), M("#8a5a2f"), .03); esc.render.film_transparent = True; luces(4.2, fc=.85); return camara_p(fs=8)
def veterinaria():
    cuarto_base("#bfe6e2", "#aedbd6", "#fffaf0", 0); caja("fr", (0, -.02, 1.55), (28, .06, .22), M("#4fb8c9"), .01)
    for i in range(20): [caja("lo", (-11.9 + i * 1.25, -.62 - j * 1.25, -.05), (1.23, 1.23, .1), M("#f4f7fb", None, 1, .2, .02, .7) if (i + j) % 2 else M("#cfe3ee", None, 1, .2, .02, .7), .01) for j in range(9)]
    ventana(140, 150, 330, 290, "#ff9d5c"); panel(1420, 110, 460, 330, .5, M("#fffaf0", "#eee4d0")); [panel(1434 + i * 220, 124, 206, 302, .05, M("#d8f0f4", None, 1, .1, 0, .8), -.5) for i in range(2)]
    for i in range(8): cil((X(1480 + (i % 4) * 105), -.62, Z(408 - (i // 4) * 150)), .17, .52, M(["#ff8a5c", "#8a63d2", "#6cc36b", "#ffc93c"][(i * 3) % 4], None, 2, .3))
    panel(640, 120, 230, 300, .06, M("#fffdf4")); [bola((X(755 + a), -.09, Z(300 + b)), r, M("#ff9a3d"), (1, .06, 1)) for a, b, r in ((0, 30, .5), (-62, -36, .22), (-22, -72, .22), (24, -72, .22), (64, -36, .22))]
    panel(1010, 150, 230, 230, .08, M("#e8423f"), 0, .06); panel(1100, 172, 50, 186, .06, M("#ffffff"), -.08); panel(1032, 240, 186, 50, .062, M("#ffffff"), -.082); planta(-9.6, -.9, 1.6)
    gobo(-7); luces(6.4, relleno=900, fc=.9); return camara_p()
for nombre in LUG:
    d = f"{OUT}/{nombre}.png"
    if os.path.exists(d): continue
    t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); esc = bpy.context.scene; _m.clear(); _l.clear(); random.seed(4); R.seed(5); W, H = globals()[nombre](); r = esc.render; r.engine = "CYCLES"; k = .72; r.resolution_x, r.resolution_y = round(W * k), round(H * k); r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA" if r.film_transparent else "RGB"; c = esc.cycles; c.samples = MUES; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 3; c.transparent_max_bounces = 32; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.sample_clamp_indirect = 3; esc.view_settings.view_transform = "Standard"; r.filepath = d; bpy.ops.render.render(write_still=True); print("F", nombre, round(time.time() - t0, 1), flush=True)
