"""YSI en 3D con contorno de dibujo (Blender/Cycles). Uso: python ysi3d.py SALIDA ANCHO MUESTRAS fotograma[,fotograma|a-b[:paso]]"""
import sys, math, random
import numpy as np, bpy
from mathutils import Vector
OUT, ANCHO, MUES = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); FPS, N = 24, 240
V = lambda *a: np.array(a, float)
lin = lambda h: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]) + (1,)
bpy.ops.wm.read_factory_settings(use_empty=True); esc = bpy.context.scene; random.seed(4)
SOL = V(-.62, -.45, .64); SOL /= np.linalg.norm(SOL); LINEA = "#1b0d42"

# ---------- materiales ----------
def nodos(n):
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); return m, t, lambda k, **p: (lambda x: ([setattr(x, a, b) for a, b in p.items()], x)[1])(t.nodes.new(k))
def dibujo(n, claro, sombra, luz=None, tela=0.0, ao=.55, borde=.35):
    """Pintura de dibujo: color plano, sombra suave de un lado, textura y luz de borde."""
    m, t, N_ = nodos(n); L = t.links.new; g = N_("ShaderNodeNewGeometry"); d = N_("ShaderNodeVectorMath", operation="DOT_PRODUCT"); d.inputs[1].default_value = SOL; L(g.outputs["Normal"], d.inputs[0])
    uv = N_("ShaderNodeUVMap"); no = N_("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 5; no.inputs["Detail"].default_value = 4; L(uv.outputs[0], no.inputs[0])
    su = N_("ShaderNodeMath", operation="MULTIPLY_ADD"); su.inputs[1].default_value = .34; su.inputs[2].default_value = -.17; L(no.outputs[0], su.inputs[0]); ad = N_("ShaderNodeMath", operation="ADD"); L(d.outputs["Value"], ad.inputs[0]); L(su.outputs[0], ad.inputs[1])
    r = N_("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position, e[0].color = .0, lin(sombra); e[1].position, e[1].color = 1, lin(luz or claro); a = e.new(.36); a.color = tuple(.55 * p + .45 * q for p, q in zip(lin(sombra), lin(claro))); b = e.new(.50); b.color = lin(claro); c = e.new(.80); c.color = lin(claro)
    mp = N_("ShaderNodeMapRange"); mp.inputs[1].default_value = -1; L(ad.outputs[0], mp.inputs[0]); L(mp.outputs[0], r.inputs[0]); col = r.outputs[0]
    if tela:
        f = N_("ShaderNodeTexNoise"); f.inputs["Scale"].default_value = 130; f.inputs["Detail"].default_value = 2; L(uv.outputs[0], f.inputs[0]); mr = N_("ShaderNodeMapRange"); mr.inputs[1].default_value = .3; mr.inputs[2].default_value = .7; mr.inputs[3].default_value = 1 - tela; mr.inputs[4].default_value = 1 + tela * .6; L(f.outputs[0], mr.inputs[0])
        x = N_("ShaderNodeVectorMath", operation="SCALE"); L(col, x.inputs[0]); L(mr.outputs[0], x.inputs["Scale"]); col = x.outputs[0]
    if ao:
        o = N_("ShaderNodeAmbientOcclusion", samples=3); o.inputs["Distance"].default_value = .32; q = N_("ShaderNodeMapRange"); q.inputs[1].default_value = .25; q.inputs[2].default_value = .95; q.inputs[3].default_value = ao; q.inputs[4].default_value = 0; L(o.outputs["AO"], q.inputs[0]); mx = N_("ShaderNodeMix", data_type="RGBA"); L(q.outputs[0], mx.inputs[0]); L(col, mx.inputs[6]); mx.inputs[7].default_value = tuple(v * .62 for v in lin(sombra)[:3]) + (1,); col = mx.outputs[2]
    w = N_("ShaderNodeLayerWeight"); w.inputs[0].default_value = .22; bo = N_("ShaderNodeMath", operation="MULTIPLY"); L(w.outputs["Facing"], bo.inputs[0]); mm = N_("ShaderNodeMapRange"); mm.inputs[1].default_value = .15; mm.inputs[2].default_value = .9; mm.inputs[4].default_value = borde; L(d.outputs["Value"], mm.inputs[0]); L(mm.outputs[0], bo.inputs[1]); m2 = N_("ShaderNodeMix", data_type="RGBA"); L(bo.outputs[0], m2.inputs[0]); L(col, m2.inputs[6]); m2.inputs[7].default_value = lin("#fff3cf")
    em = N_("ShaderNodeEmission"); L(m2.outputs[2], em.inputs[0]); s = N_("ShaderNodeOutputMaterial"); lp = N_("ShaderNodeLightPath"); df = N_("ShaderNodeBsdfDiffuse"); df.inputs[0].default_value = lin(claro); mix = N_("ShaderNodeMixShader"); mxr = N_("ShaderNodeMath", operation="MAXIMUM"); L(lp.outputs["Is Camera Ray"], mxr.inputs[0]); L(lp.outputs["Is Glossy Ray"], mxr.inputs[1]); L(mxr.outputs[0], mix.inputs[0]); L(df.outputs[0], mix.inputs[1]); L(em.outputs[0], mix.inputs[2]); L(mix.outputs[0], s.inputs[0]); return m
def plano(n, c, alfa=1, fuerza=1):
    m, t, N_ = nodos(n); e = N_("ShaderNodeEmission"); e.inputs[0].default_value = lin(c); e.inputs[1].default_value = fuerza; s = N_("ShaderNodeOutputMaterial")
    if alfa < 1: x = N_("ShaderNodeMixShader"); x.inputs[0].default_value = alfa; t.links.new(N_("ShaderNodeBsdfTransparent").outputs[0], x.inputs[1]); t.links.new(e.outputs[0], x.inputs[2]); e = x
    t.links.new(e.outputs[0], s.inputs[0]); return m
def contorno():
    m, t, N_ = nodos("contorno"); g = N_("ShaderNodeNewGeometry"); x = N_("ShaderNodeMixShader"); e = N_("ShaderNodeEmission"); e.inputs[0].default_value = lin(LINEA); tr = N_("ShaderNodeBsdfTransparent"); s = N_("ShaderNodeOutputMaterial"); t.links.new(g.outputs["Backfacing"], x.inputs[0]); t.links.new(tr.outputs[0], x.inputs[1]); t.links.new(e.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], s.inputs[0]); return m
def real(n, c, c2=None, esc_=3, rug=.6, relieve=.0, espec=.3):
    m, t, N_ = nodos(n); L = t.links.new; b = N_("ShaderNodeBsdfPrincipled"); b.inputs["Roughness"].default_value = rug; b.inputs["Specular IOR Level"].default_value = espec; o = N_("ShaderNodeTexCoord"); no = N_("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = esc_; no.inputs["Detail"].default_value = 6; L(o.outputs["Object"], no.inputs[0]); r = N_("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position, e[1].position = .3, .7; e[0].color = lin(c2 or c); e[1].color = lin(c); L(no.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs["Base Color"])
    if relieve: bu = N_("ShaderNodeBump"); bu.inputs[0].default_value = relieve; n2 = N_("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 60; L(o.outputs["Object"], n2.inputs[0]); L(n2.outputs[0], bu.inputs["Height"]); L(bu.outputs[0], b.inputs["Normal"])
    s = N_("ShaderNodeOutputMaterial"); L(b.outputs[0], s.inputs[0]); return m
ABR = dibujo("abrigo", "#a8ee18", "#4f9a1c", "#c9fb4a", tela=.10); ABR2 = dibujo("abrigo2", "#8fd816", "#418618", "#b2f03a", tela=.13); PIEL = dibujo("piel", "#f7ebe4", "#b7a3d6", "#fffaf0", tela=.015, ao=.35, borde=.5); PANT = dibujo("pantalon", "#3a3158", "#1c1538", "#4c4170", tela=.14); PELO = dibujo("pelo", "#2f1c66", "#170b3d", "#5b40a8", ao=.2, borde=.6)
ZAP = dibujo("zapato", "#2b2347", "#150d2e", "#453a6b", ao=.3); SUELA = dibujo("suela", "#f4eef8", "#b3a4d4", ao=.2); CORD = dibujo("cordon", "#fbfff0", "#b9d98a", ao=.25); TINTA = plano("tinta", "#1f0c50"); IRIS = plano("iris", "#3a1f86"); BRILLO = plano("brillo", "#ffffff"); LENG = plano("lengua", "#f2708c"); RUBOR = plano("rubor", "#ff8f7f", .32); CONT = contorno(); TRAZO = plano("trazo", "#e9ffb0", .8)

# ---------- mallas que se rehacen en cada fotograma ----------
OBJ = {}
def malla(n, v, f, mat, uv=None, linea=0.0):
    v = np.asarray(v, float)
    def pon(nm, vv, mt):
        if nm not in OBJ:
            me = bpy.data.meshes.new(nm); me.from_pydata(vv.tolist(), [], [list(map(int, q)) for q in f]); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.materials.append(mt); ob = bpy.data.objects.new(nm, me); esc.collection.objects.link(ob); OBJ[nm] = ob
            if uv is not None:
                l = me.uv_layers.new(name="UVMap"); ix = np.empty(len(me.loops), int); me.loops.foreach_get("vertex_index", ix); l.data.foreach_set("uv", np.asarray(uv)[ix].ravel())
        else: OBJ[nm].data.vertices.foreach_set("co", vv.ravel())
        OBJ[nm].data.update(); return OBJ[nm]
    pon(n, v, mat)
    if linea:
        F = np.asarray(f); nn = np.zeros_like(v); a, b, c, d = (v[F[:, i]] for i in range(4)); q = np.cross(c - a, d - b)
        for i in range(4): np.add.at(nn, F[:, i], q)
        nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9; h = pon(n + "_l", v + nn * linea, CONT)
        for k in ("visible_shadow", "visible_diffuse", "visible_glossy"): setattr(h, k, False)
def rejilla(n, m, cierra): return [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(n - 1) for j in range(m if cierra else m - 1)]
def curva(P, n):
    P = np.asarray(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); s = np.linspace(0, len(P) - 1 - 1e-6, n); i = s.astype(int); u = (s - i)[:, None]; a, b, c, d = Q[i], Q[i + 1], Q[i + 2], Q[i + 3]
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3)
W = .0195
def tubo(n, P, R, mat, anillos=28, lados=20, linea=W, achata=None, romo=1.0, cerrado=False):
    C = curva(P, anillos); r = np.interp(np.linspace(0, 1, anillos), np.linspace(0, 1, len(R)), R); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9
    if not cerrado:  # puntas redondas
        k = 6; e = np.linspace(0, 1, k)[1:]; a = np.sin(e[::-1] * math.pi / 2); ci = [C[0] - T[0] * r[0] * romo * x for x in a]; cf = [C[-1] + T[-1] * r[-1] * romo * x for x in a[::-1]]; ri = [r[0] * max(.02, math.cos(x * math.pi / 2)) for x in e[::-1]]; rf = [r[-1] * max(.02, math.cos(x * math.pi / 2)) for x in e]
        C = np.vstack([ci, C, cf]); r = np.concatenate([ri, r, rf]); T = np.vstack([[T[0]] * (k - 1), T, [T[-1]] * (k - 1)])
    x = np.cross(T[0], V(0, 1, .13)); x /= np.linalg.norm(x); A = np.linspace(0, 2 * math.pi, lados, endpoint=False); vs, uv, lg = [], [], 0
    for i, (c, t) in enumerate(zip(C, T)):
        x = x - t * np.dot(x, t); x /= np.linalg.norm(x); y = np.cross(t, x); lg += np.linalg.norm(c - C[i - 1]) if i else 0
        q = np.outer(np.cos(A), x) + np.outer(np.sin(A), y)
        if achata is not None: q = q - np.outer(q @ achata[0], achata[0]) * (1 - achata[1])
        vs.append(c + q * r[i]); uv += [(lg, abs(a - math.pi) / math.pi) for a in A]
    malla(n, np.vstack(vs), rejilla(len(C), lados, True), mat, uv, linea); return C
def rot(e, a):
    c, s = math.cos(a), math.sin(a); return {"x": V([1, 0, 0], [0, c, -s], [0, s, c]), "y": V([c, 0, s], [0, 1, 0], [-s, 0, c]), "z": V([c, -s, 0], [s, c, 0], [0, 0, 1])}[e]
RC = .62
def cara(uv, alto=.004):  # del plano de la cara a la esfera
    uv = np.asarray(uv, float); y = -np.sqrt(np.maximum(.01, RC ** 2 - (uv ** 2).sum(1))); return np.column_stack([uv[:, 0], y, uv[:, 1]]) * (1 + alto / RC)
def ovalo(cx, cy, rx, ry, g=0.0, corta=None, anillos=5, m=28):
    a = np.linspace(0, 2 * math.pi, m, endpoint=False); p = []
    for k in range(anillos):
        q = max(.02, k / (anillos - 1)); x, y = rx * q * np.cos(a), ry * q * np.sin(a)
        if corta is not None: y = np.minimum(y, corta[0] * ry + corta[1] * x)
        p.append(np.column_stack([cx + x * math.cos(g) - y * math.sin(g), cy + x * math.sin(g) + y * math.cos(g)]))
    return np.vstack(p), rejilla(anillos, m, True)
def banda(xs, ar, ab, m=5): return np.vstack([np.column_stack([xs, ar + (ab - ar) * k / (m - 1)]) for k in range(m)]), rejilla(m, len(xs), False)

# ---------- actuación ----------
def s(t, a, b, x=0.0, y=1.0): u = min(1, max(0, (t - a) / (b - a))); return x + (y - x) * u * u * u * (u * (6 * u - 15) + 10)
def pasa(t, a, b, x, y, ex=.10):  # llega, se pasa un poco y asienta
    d = b - a; return s(t, a, b, x, y) + (y - x) * ex * math.sin(math.pi * min(1, max(0, (t - b + d * .25) / (d * .9)))) * (1 - s(t, b, b + d * .7) * .2)
def pose(t):
    p = {}; p["resp"] = math.sin(t * 2.4) * .012
    p["cad"] = math.radians(s(t, 1.35, 2.05, 38, 6)); p["pecho"] = math.radians(pasa(t, 1.2, 1.85, 50, 4, .08)); p["cabeza"] = math.radians(s(t, 0, .8, 62, 68) + pasa(t, 1.0, 1.5, 0, -66, .09) + 6 * math.sin(t * 1.7) * s(t, 2, 2.6)); p["nod"] = math.radians(3 * math.sin(t * 1.3) + 11 * math.sin(math.pi * s(t, .98, 1.52)) - 6 * s(t, 1.9, 2.3) * (1 - s(t, 3.4, 3.9)) + 5 * s(t, 3.7, 4.2)); p["lado"] = math.radians(-9 * s(t, 1.95, 2.4) * (1 - s(t, 3.3, 3.8)) + 10 * s(t, 3.7, 4.2) + 2 * math.sin(t * 2.1))
    p["agacha"] = .05 * math.sin(math.pi * s(t, .85, 1.45)) + .035 * math.sin(math.pi * s(t, 1.8, 2.25)) + .012 * (1 + math.sin(t * 2.4)); p["cargo"] = .05 * s(t, 1.2, 1.9) - .10 * s(t, 3.3, 4.0); p["incl"] = math.radians(3 * s(t, 1.8, 2.4) + 5 * s(t, 3.5, 4.2)); p["paso"] = s(t, 1.45, 1.95)
    u = s(t, 1.8, 2.35) * (1 - s(t, 3.35, 3.95)); p["mano"] = u; p["ola"] = math.sin((t - 2.2) * 11.5) * s(t, 2.15, 2.45) * (1 - s(t, 3.2, 3.5)); p["ola2"] = math.sin((t - 2.2) * 11.5 - .9) * s(t, 2.15, 2.45) * (1 - s(t, 3.2, 3.5)); p["bolsa"] = s(t, 3.4, 4.05)
    b = 1
    for a in (.35, 1.12, 2.95, 4.25, 5.48, 6.42, 8.1, 8.95): b = min(b, abs(t - a - .07) / .085)
    p["ojo"] = min(1, max(.06, b)); p["ceja"] = s(t, 1.4, 1.65) * (1 - s(t, 3.2, 3.5)); p["picara"] = s(t, 3.6, 4.0); p["abre"] = s(t, 1.95, 2.2) * (1 - s(t, 3.2, 3.55)) * (.75 + .25 * math.sin(t * 9)); p["son"] = s(t, 1.5, 2.0); p["mx"] = .05 * (1 - s(t, 1.1, 1.5)) + .012 * math.sin(t * 3); p["my"] = .02 * math.sin(t * .9)
    # segundos 5-10: oye algo, se sorprende, baila y guiña
    q = s(t, 6.75, 7.2) * (1 - s(t, 8.85, 9.3)); w = 2 * math.pi * 1.55 * (t - 6.8); mira = s(t, 5.25, 5.45) * (1 - s(t, 6.2, 6.4)); giro = (s(t, 5.5, 5.95) - s(t, 6.35, 6.85)) if t > 5 else 0; p["baile"], p["w"] = q, w
    p["cabeza"] += math.radians(-40 * giro - 7 * math.sin(w - .5) * q); p["pecho"] += math.radians(-13 * giro + 15 * math.sin(w) * q); p["cad"] += math.radians(-12 * math.sin(w + .5) * q); p["nod"] += math.radians(-7 * giro + 6 * math.sin(2 * w - .6) * q); p["lado"] += math.radians(-9 * s(t, 5.2, 5.6) + 9 * math.sin(w - .3) * q - 9 * s(t, 9.2, 9.6))
    p["agacha"] += .05 * math.sin(math.pi * s(t, 5.35, 5.8)) * (-.6) + .045 * (1 - math.cos(2 * w)) * q + .05 * math.sin(math.pi * s(t, 6.4, 6.95)); p["cargo"] += .13 * math.sin(w) * q + .06 * s(t, 6.4, 7) * (1 - q) ; p["bolsa"] *= 1 - s(t, 6.45, 6.95); p["mano"] += s(t, 9.0, 9.5); p["ola"] += .5 * math.sin((t - 9.4) * 9) * s(t, 9.3, 9.6); p["ola2"] += .5 * math.sin((t - 9.4) * 9 - .9) * s(t, 9.3, 9.6)
    p["mx"] += -.06 * mira; p["ceja"] += s(t, 5.3, 5.5) * (1 - s(t, 6.7, 7)) * 1.3 + .7 * q + .5 * s(t, 9.2, 9.5); p["picara"] *= 1 - s(t, 5.2, 5.4); p["son"] -= .9 * mira; p["abre"] += .45 * s(t, 5.6, 5.8) * (1 - s(t, 6.3, 6.6)) + (.75 + .2 * math.sin(2 * w)) * q + .75 * s(t, 9.0, 9.4)
    p["guino"] = s(t, 9.36, 9.46) * (1 - s(t, 9.86, 9.96)); return p
def muelle(f, k, c, sub=8):  # arrastre físico del rizo y los cordones
    x, v, r = f(0), 0.0, []; h = 1 / FPS / sub
    for i in range(N):
        for j in range(sub): v += (k * (f((i + j / sub) / FPS) - x) - c * v) * h; x += v * h
        r.append(f(i / FPS) - x)
    return r
RZ, RX = muelle(lambda t: pose(t)["cabeza"], 150, 7), muelle(lambda t: pose(t)["nod"] - pose(t)["agacha"] * 5, 150, 7); CZ = muelle(lambda t: pose(t)["pecho"], 90, 5)

def personaje(i):
    t = i / FPS; p = pose(t); base = V(p["cargo"], 0, -p["agacha"])
    def D(q):  # deforma el tronco: gira de la cadera al pecho, se inclina y respira
        q = np.atleast_2d(np.asarray(q, float)); k = np.clip((q[:, 2] - .95) / 1.1, 0, 1.15); a = p["cad"] + (p["pecho"] - p["cad"]) * k; x, y = q[:, 0] * (1 + p["resp"] * k), q[:, 1] * (1 + p["resp"] * 2.4 * k); X, Y = x * np.cos(a) - y * np.sin(a), x * np.sin(a) + y * np.cos(a)
        return np.column_stack([X - p["cargo"] * .7 * k, Y - np.sin(p["incl"]) * (q[:, 2] - .95) * k, q[:, 2]]) + base
    Zs = V(.90, .93, 1.0, 1.05, 1.10, 1.2, 1.4, 1.6, 1.78, 1.93, 2.03, 2.1); RXs = V(.30, .40, .425, .425, .47, .485, .47, .45, .44, .40, .30, .12); RYs = V(.22, .29, .31, .31, .355, .365, .345, .325, .305, .27, .22, .10)
    def tr(z): return np.interp(z, Zs, RXs), np.interp(z, Zs, RYs)
    def piel(a, z, sale=0.0):
        rx, ry = tr(z); c, d = np.cos(a), np.sin(a); e = 2 / 2.5; ar = .012 * np.sin(a * 7 + z * 9) * np.exp(-((z - 1.17) / .10) ** 2) + .008 * np.sin(a * 4 - z * 16); return np.column_stack([(rx + sale + ar) * np.sign(c) * np.abs(c) ** e, (ry + sale + ar) * np.sign(d) * np.abs(d) ** e, z])
    zz = np.concatenate([np.linspace(.90, 1.12, 12), np.linspace(1.14, 2.1, 34)]); aa = np.linspace(0, 2 * math.pi, 56, endpoint=False); vs = np.vstack([piel(aa, np.full(56, z)) for z in zz]); malla("tronco", D(vs), rejilla(len(zz), 56, True), ABR, [(z, abs(a - math.pi) / math.pi) for z in zz for a in aa], W)
    def frente(x, z, sale): rx, ry = tr(z); return np.column_stack([x, -(ry + sale) * (1 - np.minimum(.98, np.abs(x) / rx) ** 2.5) ** .4, z])
    b = piel(np.linspace(0, 2 * math.pi, 40), np.full(40, 1.075), .004); tubo("cintura", D(b), [.009] * 4, TINTA, 80, 6, 0)
    # bolsillo canguro
    gx, gz = np.meshgrid(np.linspace(-1, 1, 21), np.linspace(0, 1, 9)); an = .31 - .11 * np.clip((gz - .25) / .75, 0, 1) ** 1.2; bx, bz = (gx * an).ravel(), (1.115 + gz * .30).ravel(); malla("bolsillo", D(frente(bx, bz, .026)), [q[::-1] for q in rejilla(9, 21, False)], ABR2, list(zip(bx, bz)))
    bor = [(-.31, 1.115), (-.30, 1.2), (-.20, 1.415), (0, 1.42), (.20, 1.415), (.30, 1.2), (.31, 1.115)]; q = curva([(a, 0, b_) for a, b_ in bor], 60); tubo("bolsillo_l", D(frente(q[:, 0], q[:, 2], .03)), [.0095] * 3, TINTA, 90, 6, 0)
    for l in (-1, 1): q = curva([(l * .285, 0, 1.22), (l * .262, 0, 1.30), (l * .215, 0, 1.385)], 12); tubo(f"costura{l}", D(frente(q[:, 0] * .87, q[:, 2], .031)), [.004] * 2, TRAZO, 16, 5, 0)
    # pliegues y brillos pintados
    for k, (pts, mt, g) in enumerate([([(-.36, 1.62), (-.33, 1.52), (-.345, 1.44)], TRAZO, .009), ([(-.365, 1.38), (-.36, 1.33)], TRAZO, .008), ([(.10, 1.72), (.20, 1.68), (.29, 1.60)], ABR2, .02), ([(-.12, 1.62), (-.22, 1.55), (-.27, 1.47)], ABR2, .017), ([(.33, 1.45), (.27, 1.41), (.22, 1.43)], TINTA, .006), ([(-.36, 1.17), (-.31, 1.20), (-.30, 1.26)], TINTA, .006)]):
        q = curva([(a, 0, b_) for a, b_ in pts], 12); tubo(f"pliegue{k}", D(frente(q[:, 0], q[:, 2], .002)), [g * .3, g, g * .3], mt, 16, 6, 0)
    # capucha
    cu = [(math.cos(a) * (.385 - .02 * math.sin(a)), math.sin(a) * .33 + .03, 2.10 + .115 * math.sin(a) - .05 * (math.sin(a) < 0) * abs(math.sin(a)) ** 3) for a in np.linspace(-math.pi / 2, 1.5 * math.pi, 17)]; rr = [.115 + .075 * max(0, math.sin(a)) + .012 * abs(math.cos(a)) for a in np.linspace(-math.pi / 2, 1.5 * math.pi, 17)]; tubo("capucha", D(cu), rr, ABR, 72, 20, W, cerrado=True)
    for l in (-1, 1):
        o = -CZ[i] * .55; q = [(l * .115, -.385, 2.02), (l * .15 + o * .02, -.43, 1.93), (l * .155 + o * .10, -.415, 1.80), (l * .145 + o * .22, -.40, 1.66), (l * .15 + o * .30, -.395, 1.56)]; tubo(f"cordon{l}", D(q), [.021] * 5, CORD, 26, 10, W * .75); tubo(f"punta{l}", D([q[-1], V(*q[-1]) + V(o * .05, 0, -.065)]), [.031, .033], CORD, 6, 12, W * .75, romo=.5); tubo(f"ojal{l}", D([V(l * .115, -.395, 2.03), V(l * .115, -.42, 2.02)]), [.03, .03], ABR2, 4, 12, W * .6, romo=.4)
    # piernas y zapatos
    for l in (-1, 1):
        ay = math.radians(38 - 34 * (p["paso"] if l > 0 else s(t, 1.65, 2.1)) + l * 9); pi = rot("z", math.radians(38 - 34 * (p["paso"] if l > 0 else s(t, 1.65, 2.1)))) @ V(l * .20, 0, 0); alza = .10 * math.sin(math.pi * p["paso"]) if l > 0 else .06 * math.sin(math.pi * s(t, 1.65, 2.1)); f = rot("z", ay) @ V(0, -1, 0); to = pi + V(0, 0, .14 + alza); ca = D([(l * .19, .0, .99)])[0]; m = (ca + to) / 2; d = np.linalg.norm(ca - to); do = math.sqrt(max(0, .43 ** 2 - (d / 2) ** 2)); ro = m + f * do
        tubo(f"pierna{l}", [ca, (ca + ro) / 2 + f * do * .12, ro, (ro + to) / 2 + f * do * .1, to + V(0, 0, .03)], [.215, .20, .185, .175, .18, .172, .185], PANT, 34, 24); tubo(f"zapato{l}", [to - f * .10 + V(0, 0, -.045), to + V(0, 0, -.03), to + f * .13 + V(0, 0, -.055), to + f * .25 + V(0, 0, -.07)], [.10, .125, .118, .092], ZAP, 20, 20, W, romo=.8); tubo(f"suela{l}", [to - f * .11 + V(0, 0, -.115), to + f * .06 + V(0, 0, -.115), to + f * .27 + V(0, 0, -.115)], [.108, .128, .10], SUELA, 16, 22, W, achata=(V(0, 0, 1), .26), romo=.9)
    # brazos
    Rp = rot("z", p["pecho"])
    for l in (-1, 1):
        h = D([(l * .385, .0, 1.90)])[0]; w0 = D([(l * .60, -.05, 1.12)])[0] + V(0, 0, .012 * math.sin(t * 2.4 + 1))
        if l < 0:  # la mano que saluda (a la izquierda de la imagen)
            al = D([(-.70 + .06 * p["ola"], -.40, 2.02)])[0]; bo = D([(-.27, -.47, 1.27)])[0]; w = w0 + (al - w0) * p["mano"] + V(-.16, -.10, 0) * math.sin(math.pi * p["mano"]); w = w + (bo - w) * p["bolsa"]; pol = Rp @ V(-.75, .25, -.75)
        else: bo = D([(.27, -.47, 1.27)])[0]; w = w0 + (bo - w0) * s(t, 3.55, 4.2) * (1 - s(t, 6.5, 7.0)) + V(.1, -.1, 0) * math.sin(math.pi * s(t, 3.55, 4.2)); pol = Rp @ V(.8, .55, -.35)
        if p["baile"]:  # puños que suben y bajan alternados
            pu = D([(l * (.60 + .05 * math.sin(p["w"])), -.40, 1.66 + .24 * math.sin(p["w"] + (0 if l > 0 else math.pi)))])[0]; w = w + (pu - w) * p["baile"]; pol = pol + (Rp @ V(l * .8, .35, -.6) - pol) * p["baile"]
        d = w - h; L_ = min(np.linalg.norm(d), .845); d /= np.linalg.norm(d); w = h + d * L_; pol = pol - d * np.dot(pol, d); pol /= np.linalg.norm(pol); co = h + d * L_ / 2 + pol * math.sqrt(max(0, .43 ** 2 - (L_ / 2) ** 2)); dob = 1 - L_ / .86
        ss = np.linspace(0, 1, 40); R = np.interp(ss, [0, .12, .5, .82, .93, 1], [.150, .165, .158, .150, .162, .120]) + .010 * np.sin(ss * 46) * np.exp(-((ss - .5) / .10) ** 2) * (.4 + dob * 1.6) + .010 * np.sin(ss * 60) * np.exp(-((ss - .88) / .07) ** 2)
        eje = (w - co) / np.linalg.norm(w - co); C = tubo(f"brazo{l}", [h, h + (co - h) * .55, co + (h - co) * .13 + (w - co) * .13, co + (w - co) * .5, w - eje * .03], R, ABR, 46, 24)
        tubo(f"puno{l}", [w - eje * .055, w + eje * .035], [.112, .108], ABR2, 8, 22, W, romo=.35)
        ex = V(-1, 0, 0) * (1 if l < 0 else -1); la = C[14:20] + (V(-.45, -.80, .25)) * .150; tubo(f"brillo{l}", la, [.003, .010, .003], TRAZO, 12, 6, 0)
        # mano: palma, cuatro dedos y pulgar con arrastre
        dr = eje.copy(); no_ = Rp @ V(0, -1, 0)
        if l < 0: up = rot("y", -.10 + .38 * p["ola2"]) @ V(0, -.05, 1); dr = dr + (Rp @ up - dr) * p["mano"] * (1 - p["bolsa"]); ab = p["mano"] * (1 - p["bolsa"])
        else: ab = 0
        dr /= np.linalg.norm(dr); no_ = no_ + (Rp @ V(-l * .9, -.45, 0) - no_) * (1 - ab); no_ -= dr * np.dot(no_, dr); no_ /= np.linalg.norm(no_); lat = np.cross(dr, no_); c0 = w + eje * .05
        tubo(f"palma{l}", [c0, c0 + dr * .07, c0 + dr * .135], [.066, .096, .098], PIEL, 12, 20, W, achata=(no_, .62), romo=.55)
        pg = 1 if l < 0 else -1
        for k in range(4):
            ra = (k - 1.5); q0 = c0 + dr * (.155 - .010 * ra * ra) + lat * ra * .047; di = dr + lat * ra * (.17 * ab + .02) + lat * p["ola2"] * .16 * ab; di /= np.linalg.norm(di); lar = [.125, .15, .145, .115][k if pg > 0 else 3 - k]; cu_ = .25 + .85 * (1 - ab) + .05 * math.sin(t * 3 + k)
            if l < 0: cu_ -= .2 * ab
            q1 = q0 + di * lar * .5; q2 = q1 + (di * math.cos(cu_) + no_ * math.sin(cu_)) * lar * .55; tubo(f"dedo{l}{k}", [q0 - di * .03, q0 + di * lar * .2, q1, q2], [.037, .038, .036, .034], PIEL, 12, 12, W * .8)
        q0 = c0 + dr * .05 + lat * pg * .075; di = dr * .55 + lat * pg * (.55 + .35 * ab) + no_ * .25; di /= np.linalg.norm(di); tubo(f"pulgar{l}", [q0 - di * .03, q0 + di * .06, q0 + di * .115 + dr * .03], [.040, .041, .036], PIEL, 10, 12, W * .8)
    # cabeza
    cu = D([(0, -.0, 2.02)])[0]; H = rot("z", p["cabeza"]) @ rot("x", p["nod"]) @ rot("y", p["lado"]); ce = cu + H @ V(0, -.02, .665); M = lambda q: (np.asarray(q, float) @ H.T) + ce
    a1, a2 = np.linspace(.001, math.pi - .001, 36), np.linspace(0, 2 * math.pi, 56, endpoint=False); vs = np.vstack([np.column_stack([RC * math.sin(a) * np.cos(a2), RC * math.sin(a) * np.sin(a2), np.full(56, RC * math.cos(a))]) for a in a1]); malla("cabeza", M(vs), [q[::-1] for q in rejilla(36, 56, True)], PIEL, [(a, abs(b - math.pi) / math.pi) for a in a1 for b in a2], W * 1.1)
    def rasgo(n, uvf, mat, al): malla(n, M(cara(uvf[0], al)), uvf[1], mat)
    ry = .128
    for l in (-1, 1):
        cx, cy = l * .195 + p["mx"], -.045 + p["my"]; pic = p["picara"] * (1 if l > 0 else .45); g = max(.06, p["ojo"] * (1 - .95 * p["guino"] * (l > 0))); cor = (1.2 - .75 * pic, -l * .25 * pic); rasgo(f"ojo{l}", ovalo(cx, cy - ry * .15 * (1 - g), .080 + .012 * (1 - g), ry * g, -l * .06, cor), TINTA, .004); v = g if g > .3 else .01
        rasgo(f"iris{l}", ovalo(cx, cy - ry * .50 * v, .046 * v, ry * .30 * v, 0), IRIS, .0055); rasgo(f"luz{l}", ovalo(cx - .024, cy + ry * (.36 - .22 * pic) * v, .027 * v, .033 * v, 0), BRILLO, .007); rasgo(f"luzb{l}", ovalo(cx + .026, cy - ry * .42 * v, .012 * v, .014 * v, 0), BRILLO, .007)
        x = np.linspace(-1, 1, 24); gr = .021 * np.sqrt(np.maximum(0, 1 - x ** 8)); bx = l * .20 + p["mx"] + x * .105; sube = .035 * p["ceja"] + (.055 if l > 0 else -.035) * p["picara"]; by = .155 + sube - .030 * x ** 2 * (1 - .5 * pic) + x * l * (.012 * p["ceja"] * -1 + (.018 if l < 0 else -.004) * p["picara"]); rasgo(f"ceja{l}", banda(bx, by + gr, by - gr), TINTA, .005); rasgo(f"rubor{l}", ovalo(l * .36 + p["mx"] * .6, -.185, .070, .044), RUBOR, .003)
    x = np.linspace(-1, 1, 30); an = .055 + .055 * p["son"] + .02 * p["abre"]; e = 1 - x ** 2; md = -.265 - (.012 + .028 * p["son"]) * e + x * .022 * p["picara"] + .01; g = .012 * np.sqrt(np.maximum(0, 1 - x ** 8)); bx = x * an + p["mx"] + .02 * p["picara"]; ba = md - g - .115 * p["abre"] * np.sqrt(e); rasgo("boca", banda(bx, md + g, ba, 7), TINTA, .004); k = .55 * p["abre"] + .001; rasgo("lengua", ovalo(p["mx"], -.268 - .028 * p["son"] - .092 * p["abre"], .050 * k * 1.6, .030 * k * 1.6), LENG, .0055)
    # rizo: el signo de interrogación, con muelle
    g = [(0, .57), (.0, .70), (.075, .83), (.165, .95), (.165, 1.08), (.055, 1.165), (-.075, 1.13), (-.115, 1.03), (-.05, .965)]; q = []; gz_ = -p["cabeza"] * .55
    for x_, z_ in g:
        k = max(0, (z_ - .57) / .6) ** 1.3; v = rot("z", gz_) @ V(x_, 0, z_ - .57); v = rot("y", -RZ[i] * .55 * k * math.cos(p["cabeza"])) @ rot("x", (RX[i] * 1.6 - RZ[i] * .35) * k) @ v; q.append(v + V(0, 0, .57))
    tubo("rizo", M(q), [.050, .056, .066, .072, .072, .066, .056, .046, .034], PELO, 46, 18, W); C = curva(M(q), 60)[17:27]; tubo("rizo_b", C + V(-.4, -.85, .3) * .066, [.003, .012, .003], plano_rizo, 12, 6, 0)
plano_rizo = plano("brillo_rizo", "#8f74e0")

# ---------- pasillo de la escuela ----------
def caja(n, c, d, mat, bisel=.02, r=0):
    x, y, z = np.array(d) / 2; me = bpy.data.meshes.new(n); vs = [(a * x, b * y, c_ * z) for a in (-1, 1) for b in (-1, 1) for c_ in (-1, 1)]; me.from_pydata(vs, [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); me.materials.append(mat); o = bpy.data.objects.new(n, me); o.location = c; o.rotation_euler[2] = r; esc.collection.objects.link(o)
    if bisel: b = o.modifiers.new("b", "BEVEL"); b.width = bisel; b.segments = 2
    return o
def bola(c, r, mat, e=(1, 1, 1)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=r, location=c); o = bpy.context.object; o.scale = e; o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o
def suelo():
    m, t, N_ = nodos("suelo"); L = t.links.new; b = N_("ShaderNodeBsdfPrincipled"); o = N_("ShaderNodeTexCoord"); br = N_("ShaderNodeTexBrick"); br.offset = 0; br.inputs["Color1"].default_value = lin("#d9c7a4"); br.inputs["Color2"].default_value = lin("#cdb68f"); br.inputs["Mortar"].default_value = lin("#93805f"); br.inputs["Scale"].default_value = 1; br.inputs["Mortar Size"].default_value = .012; br.inputs["Brick Width"].default_value = .9; br.inputs["Row Height"].default_value = .9; L(o.outputs["Object"], br.inputs[0]); no = N_("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 9; no.inputs["Detail"].default_value = 8; L(o.outputs["Object"], no.inputs[0]); mx = N_("ShaderNodeMix", data_type="RGBA", blend_type="SOFT_LIGHT"); mx.inputs[0].default_value = .7; L(br.outputs[0], mx.inputs[6]); L(no.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .28; bu = N_("ShaderNodeBump"); bu.inputs[0].default_value = .15; L(br.outputs["Fac"], bu.inputs["Height"]); bu.invert = True; L(bu.outputs[0], b.inputs["Normal"]); s_ = N_("ShaderNodeOutputMaterial"); L(b.outputs[0], s_.inputs[0]); return m
def escenario():
    crema, crema2 = real("pared", "#f6e3bd", "#ecd3a2", 1.2, .9, .12), real("zocalo", "#3f8f86", "#357a75", 2, .7, .1); az = [real(f"taq{k}", a, b, 1.6, .38, .03, .5) for k, (a, b) in enumerate([("#2f7fd6", "#2467b8"), ("#3b8ce0", "#2c72c4"), ("#2a74c8", "#205ca6")])]; osc = real("oscuro", "#1b3f7a", rug=.5); mad = real("madera", "#c98a4d", "#a96c35", 5, .5, .1); bl = real("blanco", "#fbf3df", "#eee2c4", 3, .6); met = real("metal", "#e9d9a8", rug=.25, espec=.8); ver = real("hoja", "#4f9e3c", "#357a30", 3, .6); bar = real("barro", "#d5693f", "#b9512e", 4, .7, .1)
    caja("piso", (0, 5, -.05), (7, 26, .1), suelo(), 0); caja("techo", (0, 5, 4.05), (7, 26, .1), bl, 0); X = 2.9
    # derecha: taquillas
    caja("fondo_t", (X + .30, 5, 1.2), (.3, 26, 2.4), osc, 0); caja("sobre", (X + .25, 5, 3.2), (.3, 26, 1.7), crema, 0)
    for k in range(30):
        y = -5 + k * .74; caja("taq", (X, y, 1.24), (.5, .69, 2.26), az[k * 7 % 3], .035)
        for z in (2.02, 2.10, 2.18): caja("rej", (X - .255, y, z), (.02, .36, .028), osc, .008)
        caja("tir", (X - .275, y - .22, 1.25), (.05, .05, .20), met, .015); caja("num", (X - .258, y, 1.82), (.02, .20, .10), bl, .01)
    caja("cornisa", (X, 5, 2.44), (.58, 26, .10), osc, .02)
    # izquierda: ventanales
    for k in range(7):
        y = -5.2 + k * 3.4; caja("pilar", (-X, y, 2), (.3, .75, 4), crema, .02); caja("bajo", (-X, y + 1.7, .45), (.3, 2.7, .9), crema2, .02); caja("alto", (-X, y + 1.7, 3.6), (.3, 2.7, .8), crema, .0); caja("repisa", (-X + .1, y + 1.7, .93), (.55, 2.75, .07), bl, .02); caja("m1", (-X, y + 1.7, 2.05), (.09, .08, 2.3), bl, .01); caja("m2", (-X, y + 1.7, 2.45), (.09, 2.7, .07), bl, .01)
        for z in (.96, 3.2): caja("m3", (-X, y + 1.7, z), (.12, 2.7, .08), bl, .01)
    # fondo: pared con puerta y reloj
    caja("pf", (0, 15, 2), (7, .3, 4), crema, 0); caja("zf", (0, 14.8, .55), (7, .1, 1.1), crema2, .02); caja("marco", (0, 14.75, 1.4), (2.6, .2, 2.85), bl, .03)
    for l in (-1, 1): caja("puerta", (l * .58, 14.62, 1.33), (1.10, .1, 2.6), real(f"pu{l}", "#d8583f", "#b8432f", 2, .5), .03); caja("vid", (l * .58, 14.55, 1.85), (.6, .06, .9), plano(f"vi{l}", "#ffeeb8", 1, .9), .02); caja("ti", (l * .15, 14.5, 1.2), (.06, .08, .4), met, .02)
    # banca, planta, carteles, lámparas
    caja("banca", (-2.25, 3.4, .48), (.5, 2.2, .09), mad, .03); [caja("pat", (-2.25, 3.4 + q, .22), (.4, .1, .44), osc, .02) for q in (-.9, .9)]
    for (x, y, k) in ((-2.25, 1.5, 1), (2.2, 9.5, 1.1), (-2.2, 8.4, 1.1)):
        bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=.20 * k, radius2=.29 * k, depth=.5 * k, location=(x, y, .25 * k)); bpy.context.object.data.materials.append(bar); bpy.ops.object.shade_smooth()
        for j in range(13):
            a, h_ = j * 2.4, .55 + .35 * random.random(); r_ = .22 + .16 * random.random(); q = bola((x + math.cos(a) * r_ * k, y + math.sin(a) * r_ * k, (.5 + h_ * .7) * k), .20 * k, ver, (.38, .10, 1.55)); q.rotation_euler = (0, .75, a)
    for k, (y, z, c) in enumerate([(2.2, 3.1, "#ff7f5c"), (5.4, 3.15, "#ffd257"), (8.6, 3.1, "#7fd08a")]): caja("cartel", (X + .08, y, z), (.04, 1.25, .8), bl, .01); caja("cart2", (X + .055, y, z), (.03, 1.08, .64), real(f"cc{k}", c, rug=.8), .01); bola((X + .05, y + .1, z), .17, bl, (.1, 1, 1))
    for k in range(5): caja("lamp", (0, -2 + k * 4, 3.96), (1.5, .5, .06), plano(f"la{k}", "#fff2cf", 1, 1.6), .02)
    # exterior
    pas = real("pasto", "#8fcf4a", "#6cb53a", 1, .9); caja("pasto", (-20, 5, -.3), (32, 60, .1), pas, 0); [bola((-9 - random.random() * 9, -6 + k * 2.6, 2.6 + random.random()), 1.5 + random.random() * .6, ver, (1, 1, 1.15)) for k in range(12)]
    # haces de sol y polvo en el aire
    m, tr_, N_ = nodos("haz"); L = tr_.links.new; uv = N_("ShaderNodeTexCoord"); sp = N_("ShaderNodeSeparateXYZ"); L(uv.outputs["Generated"], sp.inputs[0]); e = N_("ShaderNodeEmission"); e.inputs[0].default_value = lin("#ffe2a0"); x = N_("ShaderNodeMixShader"); mu = N_("ShaderNodeMath", operation="MULTIPLY"); mu.inputs[1].default_value = .06; L(sp.outputs["Z"], mu.inputs[0]); L(mu.outputs[0], x.inputs[0]); L(N_("ShaderNodeBsdfTransparent").outputs[0], x.inputs[1]); L(e.outputs[0], x.inputs[2]); s_ = N_("ShaderNodeOutputMaterial"); L(x.outputs[0], s_.inputs[0])
    for k in range(5):
        for j in (0, .8, 1.6): y = -1.2 + k * 3.4 + j; me = bpy.data.meshes.new("haz"); dx, dy = 3.6, 1.6; me.from_pydata([(-2.8, y, 3.1), (-2.8, y, 1.0), (-2.8 + dx * .45, y + dy * .45, 0), (-2.8 + dx, y + dy, .0)], [], [(0, 1, 2, 3)]); me.materials.append(m); o = bpy.data.objects.new("haz", me); esc.collection.objects.link(o); [setattr(o, q, False) for q in ("visible_shadow", "visible_diffuse", "visible_glossy")]
    pol = plano("mota", "#fff0c0", .75, 1.3); return [(bola((random.choice((-1, 1)) * (.95 + 1.3 * random.random()), -2 + 7 * random.random(), .4 + 2.6 * random.random()), .004 + .005 * random.random(), pol), random.random() * 6) for _ in range(38)]
MOTAS = escenario(); BASE = [(o, o.location.copy(), f) for o, f in MOTAS]
for o, _ in MOTAS: o.visible_shadow = False
su = bpy.data.lights.new("sol", "SUN"); su.energy = 9; su.color = lin("#ffe2ae")[:3]; su.angle = .02; so = bpy.data.objects.new("sol", su); so.rotation_euler = Vector((.80, .36, -.62)).to_track_quat("-Z", "Y").to_euler(); esc.collection.objects.link(so)
re_ = bpy.data.lights.new("relleno", "AREA"); re_.energy = 420; re_.size = 5; re_.color = lin("#ffe3c4")[:3]; ro_ = bpy.data.objects.new("relleno", re_); ro_.location = (.5, -4, 3.8); ro_.rotation_euler = (.5, 0, 0); esc.collection.objects.link(ro_)
wo = bpy.data.worlds.new("w"); wo.use_nodes = True; wo.node_tree.nodes["Background"].inputs[0].default_value = lin("#a9dcf7"); wo.node_tree.nodes["Background"].inputs[1].default_value = 1.5; esc.world = wo
cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); esc.collection.objects.link(cam); esc.camera = cam; cd.dof.use_dof = True; cd.dof.aperture_fstop = .55; cd.sensor_width = 36
def camara(t):
    k = s(t, 0, 3.2) * .55 + s(t, 3.1, 5.2) * .45 - .62 * s(t, 6.3, 7.4) + .52 * s(t, 8.8, 9.95); p = V(-1.5, -7.6, 1.55) + (V(.22, -5.35, 2.45) - V(-1.5, -7.6, 1.55)) * k + V(.012 * math.sin(t * 1.9), 0, .010 * math.sin(t * 2.6)); m = V(.30, 0, 1.98) + (V(.0, 0, 2.68) - V(.30, 0, 1.98)) * k
    cam.location = p; cam.rotation_euler = Vector(m - p).to_track_quat("-Z", "Y").to_euler(); cd.lens = 40; cd.dof.focus_distance = float(np.linalg.norm(m - p)) - .35
r = esc.render; r.engine = "CYCLES"; r.resolution_x = ANCHO; r.resolution_y = ANCHO * 9 // 16; r.fps = FPS; r.image_settings.file_format = "PNG"; r.use_persistent_data = True; c = esc.cycles; c.samples = MUES; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 2; c.diffuse_bounces = 1; c.glossy_bounces = 1; c.transparent_max_bounces = 24; c.use_adaptive_sampling = True; c.adaptive_threshold = .04; c.sample_clamp_indirect = 3; esc.view_settings.view_transform = "Standard"
if __name__ == "__main__":
    fs = []
    for q in sys.argv[4].split(","):
        if "-" in q: a, b = q.split("-"); b, *pp = b.split(":"); fs += range(int(a), int(b) + 1, int(pp[0]) if pp else 1)
        else: fs.append(int(q))
    import os, time
    for f in fs:
        d = f"{OUT}/{f:04d}.png"
        if os.path.exists(d): continue
        t0 = time.time(); personaje(f); camara(f / FPS)
        for o, b, fa in BASE: o.location = b + Vector((.10 * math.sin(f / FPS * .7 + fa), .08 * math.cos(f / FPS * .5 + fa), .05 * math.sin(f / FPS * .9 + fa * 2) - .02 * f / FPS))
        r.filepath = d; bpy.ops.render.render(write_still=True); print("F", f, round(time.time() - t0, 1), flush=True)
