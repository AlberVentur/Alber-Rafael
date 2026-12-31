"""python veloz.py carpeta i n [a,b,c | a-b/paso | claves]   dibuja (claves: solo el decorado de los cuadros clave, con su profundidad; si no, todo) publico (c) y protagonistas (p) de carpeta/escena.blend con un rasterizador propio:
los mismos nodos de Blender traducidos a GLSL, sol con mapa de sombras y 2x2 muestras por pixel. Unas 20 veces mas rapido que EEVEE."""
import bpy, sys, os, json, time, math, numpy as np, cv2, moderngl
from mathutils import Matrix, Vector
__import__('os').environ.setdefault('LP_NUM_THREADS', '1')   # un hilo por proceso: igual de rapido y deja sitio a los demas
cv2.setNumThreads(1); W, H, SS, SM = 1920, 1080, 2, 2048
sal, I_, N_ = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); A_ = sys.argv[4] if len(sys.argv) > 4 else ''
bpy.ops.wm.open_mainfile(filepath=sal+'/escena.blend'); sc = bpy.context.scene; J = json.load(open(sal+'/datos.json')); [(setattr(m, 'levels', min(m.levels, 1)), setattr(m, 'render_levels', min(m.render_levels, 1))) for o in bpy.data.collections['Publico'].objects for m in o.modifiers if m.type == 'SUBSURF']; FO = A_ in ('', 'claves'); DECO = list(bpy.data.collections['Decorado'].objects)
if not A_: L = list(range(J['NF']))
elif A_ == 'claves': L = []
elif '-' in A_: q, pa = (A_.split('/')+['1'])[:2]; a, b = map(int, q.split('-')); L = list(range(a, b, int(pa)))
else: L = [int(x) for x in A_.split(',')]
L = L[I_::N_]; KL = J['claves'][I_::N_] if FO else []; os.makedirs(sal+'/c', exist_ok=True)
gl = moderngl.create_standalone_context(backend='egl'); gl.enable(moderngl.DEPTH_TEST)
# ------------------------------------------------------------ nodos -> GLSL
VS = '''#version 330
uniform mat4 VP; in vec3 P; in vec3 Nn; in vec2 T; out vec3 wP; out vec3 wN; out vec2 uv; void main(){ wP=P; wN=Nn; uv=T; gl_Position=VP*vec4(P,1.); }'''
CAB = '''#version 330
uniform mat3 VR; uniform mat4 SVP; uniform vec3 SOL; uniform float NOF; uniform sampler2D SH; in vec3 wP; in vec3 wN; in vec2 uv; out vec4 C;
float luz(vec3 n){ float d=dot(n,SOL); if(d<=0.) return 0.; vec4 q=SVP*vec4(wP+n*NOF,1.); vec3 s=q.xyz*.5+.5; float v=0.; vec2 px=vec2(1.)/textureSize(SH,0);
 for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) v+=step(s.z-.0007,texture(SH,s.xy+vec2(i,j)*px).r); return d*v/9.; }
float mr(float v,float a,float b,float c,float d){ return c+clamp((v-a)/(b-a),0.,1.)*(d-c); }
float pw(float a,float b){ if(a>=0.) return pow(max(a,1e-9),b); if(b!=floor(b)) return 0.; float r=pow(-a,b); return mod(b,2.)>.5?-r:r; }
float mu(float v,float a,float b,float c,float d){ return c+(v-a)/(b-a)*(d-c); }
float ms(float v,float a,float b,float c,float d){ float t=clamp((v-a)/(b-a),0.,1.); return c+t*t*(3.-2.*t)*(d-c); }
uint rot(uint x,int k){ return (x<<k)|(x>>(32-k)); }
uint h3(ivec3 p){ uint a,b,c; a=b=c=0xdeadbeefu+(3u<<2)+13u; c+=uint(p.z); b+=uint(p.y); a+=uint(p.x); c^=b; c-=rot(b,14); a^=c; a-=rot(c,11); b^=a; b-=rot(a,25); c^=b; c-=rot(b,16); a^=c; a-=rot(c,4); b^=a; b-=rot(a,14); c^=b; c-=rot(b,24); return c; }
float gr(ivec3 i,vec3 p){ uint h=h3(i)&15u; float u=h<8u?p.x:p.y; float w=(h==12u||h==14u)?p.x:p.z; float v=h<4u?p.y:w; return ((h&1u)!=0u?-u:u)+((h&2u)!=0u?-v:v); }
float per(vec3 p){ ivec3 i=ivec3(floor(p)); vec3 f=fract(p); vec3 t=f*f*f*(f*(f*6.-15.)+10.); float r[8]; for(int k=0;k<8;k++){ ivec3 o=ivec3(k&1,(k>>1)&1,k>>2); r[k]=gr(i+o,f-vec3(o)); }
 return .982*mix(mix(mix(r[0],r[1],t.x),mix(r[2],r[3],t.x),t.y),mix(mix(r[4],r[5],t.x),mix(r[6],r[7],t.x),t.y),t.z); }
float fbm(vec3 p,float e,float det,float ro,float la){ p*=e; float a=1.,m=0.,s=0.,fr=1.; for(int i=0;i<=int(det);i++){ s+=per(p*fr)*a; m+=a; a*=ro; fr*=la; } return .5*s/m+.5; }
vec3 vor(vec3 p,float e){ p*=e; ivec3 c=ivec3(floor(p)); vec3 f=fract(p); float d=9.; ivec3 b=c; for(int k=0;k<27;k++){ ivec3 o=ivec3(k%3,(k/3)%3,k/9)-1; ivec3 q=c+o; uint h=h3(q); vec3 j=vec3(h&1023u,(h>>10)&1023u,(h>>20)&1023u)/1023.; float l=length(vec3(o)+j-f); if(l<d){ d=l; b=q; } } uint h=h3(b+77); return vec3(h&1023u,(h>>10)&1023u,(h>>20)&1023u)/1023.; }
vec3 sal(vec3 c){ c=clamp(c,0.,1.); return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c)); }
void main(){ if(wP.z<-.012) discard; vec3 N=normalize(wN); if(!gl_FrontFacing) N=-N;
'''
def glsl(M):
    U, B, V = [], [], {}
    def cte(v): U.append(v); return f'U{len(U)-1}'   # los numeros van como uniformes: un solo programa por tipo de material
    def ent(s):   # valor de una entrada, con su tipo ('f' o 'v')
        if s.links: return sale(s.links[0].from_socket)
        v = s.default_value; return (cte(tuple(v)[:3]), 'v') if hasattr(v, '__len__') else (cte(float(v)), 'f')
    F = lambda s: (lambda x: x[0] if x[1] == 'f' else f'dot({x[0]},vec3(.2126,.7152,.0722))')(ent(s)); X = lambda s: (lambda x: x[0] if x[1] == 'v' else f'vec3({x[0]})')(ent(s))
    def pon(t, e): n = f'x{len(B)}'; B.append(f'{"float" if t == "f" else "vec3"} {n}={e};'); return n, t
    def sale(so):
        n = so.node; k = (n.name, so.identifier)
        if k in V: return V[k]
        ty = n.type; i = n.inputs
        if ty == 'NEW_GEOMETRY': r = {'Normal': ('N', 'v'), 'Position': ('wP', 'v')}[so.name]
        elif ty == 'VECT_TRANSFORM': r = pon('v', f'VR*{X(i[0])}')
        elif ty == 'SEPXYZ': r = pon('f', X(i[0])+'.'+so.name.lower())
        elif ty == 'TEX_NOISE': r = pon('f', f"fbm({X(i['Vector'])},{F(i['Scale'])},{F(i['Detail'])},{F(i['Roughness'])},{F(i['Lacunarity'])})")
        elif ty == 'TEX_VORONOI': r = pon('v', f"vor({X(i['Vector'])},{F(i['Scale'])})")
        elif ty == 'COMBINE_COLOR': r = pon('v', f'vec3({F(i[0])},{F(i[1])},{F(i[2])})')
        elif ty == 'VECT_MATH': r = pon('v', {'NORMALIZE': f'normalize({X(i[0])})', 'MULTIPLY': f'{X(i[0])}*{X(i[1])}'}[n.operation])
        elif ty == 'UVMAP': r = ('vec3(uv,0.)', 'v')
        elif ty == 'RGBTOBW': r = pon('f', F(i[0]))
        elif ty == 'SHADERTORGB': assert i[0].links[0].from_node.type == 'BSDF_DIFFUSE'; r = pon('v', f'vec3(luz(N))*{X(i[0].links[0].from_node.inputs[0])}')
        elif ty == 'MAP_RANGE': it = n.interpolation_type; assert it in ('LINEAR', 'SMOOTHSTEP'); r = pon('f', ('ms' if it[0] == 'S' else 'mr' if n.clamp else 'mu')+'(%s)' % ','.join(F(i[q]) for q in range(5)))
        elif ty == 'MATH':
            a = F(i[0]); b = F(i[1]) if n.operation not in ('SQRT', 'ABSOLUTE', 'FRACT', 'FLOOR', 'CEIL', 'ROUND', 'SINE', 'COSINE') else ''
            e = dict(ADD=f'{a}+{b}', SUBTRACT=f'{a}-{b}', MULTIPLY=f'{a}*{b}', SQRT=f'sqrt(max({a},0.))', ABSOLUTE=f'abs({a})', LESS_THAN=f'float({a}<{b})', GREATER_THAN=f'float({a}>{b})', MAXIMUM=f'max({a},{b})', MINIMUM=f'min({a},{b})', POWER=f'pw({a},{b})', FRACT=f'fract({a})', FLOOR=f'floor({a})', CEIL=f'ceil({a})', ROUND=f'floor({a}+.5)', SINE=f'sin({a})', COSINE=f'cos({a})', DIVIDE=f'({a}/(abs({b})<1e-9?1e-9:{b}))', MODULO=f'mod({a},{b})', MULTIPLY_ADD=f'{a}*{b}')[n.operation]; r = pon('f', f'clamp({e},0.,1.)' if n.use_clamp else e)
        elif ty == 'MIX': assert n.data_type == 'RGBA'; f, a, b = F(i['Factor']), X(i[6]), X(i[7]); r = pon('v', f'mix({a},{b if n.blend_type == "MIX" else a+"*"+b},clamp({f},0.,1.))'); assert n.blend_type in ('MIX', 'MULTIPLY')
        else: raise SystemExit(f'nodo sin traducir {ty} en {M.name}')
        V[k] = r; return r
    o = next(n for n in M.node_tree.nodes if n.type == 'OUTPUT_MATERIAL'); e = o.inputs[0].links[0].from_node; assert e.type == 'EMISSION', M.name; c = X(e.inputs[0]); f = F(e.inputs[1])
    d = ''.join(f'uniform {"vec3" if isinstance(u, tuple) else "float"} U{i};\n' for i, u in enumerate(U)); return CAB.replace('void main', d+'void main')+'\n'.join(B)+f'\nC=vec4(sal({c}*{f}),1.); }}', U
PR, MA = {}, {}
def mat(M):
    if M.name not in MA:
        s, U = glsl(M)
        if s not in PR: PR[s] = gl.program(vertex_shader=VS, fragment_shader=s)
        MA[M.name] = (PR[s], U, M.use_backface_culling)
    return MA[M.name]
SOMP = gl.program(vertex_shader='#version 330\nuniform mat4 VP; in vec3 P; void main(){ gl_Position=VP*vec4(P,1.); }', fragment_shader='#version 330\nvoid main(){}')
sht = gl.depth_texture((SM, SM)); sht.compare_func = ''; sht.repeat_x = sht.repeat_y = False; sht.filter = (moderngl.NEAREST, moderngl.NEAREST); shf = gl.framebuffer(depth_attachment=sht)
FB = gl.framebuffer(gl.texture((W*SS, H*SS), 4), gl.depth_texture((W*SS, H*SS)))
sin_som = lambda n: n.startswith(('Contorno', 'Sombra', 'Txt', 'Mano'))
# ------------------------------------------------------------ mallas evaluadas de un cuadro
TOP = {}
def malla(o, dg):
    ev = o.evaluated_get(dg); me = ev.to_mesh() if o.type != 'MESH' else ev.data; nv, nl = len(me.vertices), len(me.loops)
    if not nl: return []
    v = np.empty(nv*3, 'f'); me.attributes['position'].data.foreach_get('vector', v); v = v.reshape(-1, 3); no = np.empty(nl*3, 'f'); me.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3); k = (o.name, nv, nl)
    if k not in TOP:
        me.calc_loop_triangles(); nt = len(me.loop_triangles); tl = np.empty(nt*3, 'i'); me.loop_triangles.foreach_get('loops', tl); mi = np.empty(nt, 'i'); me.loop_triangles.foreach_get('material_index', mi); lv = np.empty(nl, 'i'); me.loops.foreach_get('vertex_index', lv); uv = np.zeros(nl*2, 'f')
        u = me.uv_layers.get('UV') or (me.uv_layers[0] if len(me.uv_layers) else None)
        if u: u.data.foreach_get('uv', uv)
        ms = [m.name if m else None for m in me.materials]; tl = tl.reshape(-1, 3); uv = uv.reshape(-1, 2)
        K_ = np.column_stack([lv, np.round(no*500).astype('i')+0, np.round(uv*8192).astype('i')]).astype(np.int64); h = (K_*np.array([73856093, 19349663, 83492791, 1299709, 15485863, 32452843], np.int64)).sum(1); _, rep, inv = np.unique(h, return_index=True, return_inverse=True); GG = []   # cada vertice una sola vez, con indices
        for j in np.unique(mi):
            u_, t_ = np.unique(inv[tl[mi == j].ravel()], return_inverse=True); GG.append((ms[j] if j < len(ms) else None, rep[u_], t_.astype('i4').ravel()))
        TOP[k] = (lv, uv, GG)
    lv, uv, G = TOP[k]; Mw = np.array(ev.matrix_world, 'f'); R = Mw[:3, :3]; p = v@R.T+Mw[:3, 3]; Ri = np.linalg.inv(R)
    if np.linalg.det(R) < 0: G = [(m, e, t.reshape(-1, 3)[:, ::-1].ravel()) for m, e, t in G]
    if o.type != 'MESH': ev.to_mesh_clear()
    return [(m, p[lv[e]], no[e]@Ri, uv[e], t) for m, e, t in G if m]
def persp(cam):   # misma camara que Blender (sensor horizontal de 36 mm)
    c = cam.data; n, f = max(c.clip_start, .02), c.clip_end; a = 2*c.lens/c.sensor_width; P = np.zeros((4, 4), 'f'); P[0, 0] = a; P[1, 1] = a*W/H; P[2, 2] = -(f+n)/(f-n); P[2, 3] = -2*f*n/(f-n); P[3, 2] = -1; P[0, 2] = 2*c.shift_x; P[1, 2] = 2*c.shift_y*W/H; return P
def dibuja(TR, VP, VR, sol):
    D = [(m, t) for m, t in TR.items()]; FB.use(); gl.viewport = (0, 0, W*SS, H*SS); FB.clear(0, 0, 0, 0, 1)
    if not D: return np.zeros((H, W, 4), np.uint8)
    J_ = {m: np.concatenate([np.hstack(x[:3]) for x in t]).astype('f') for m, t in D}; vb = {m: gl.buffer(d.tobytes()) for m, d in J_.items()}; ib = {}
    for m, t in D: of = np.cumsum([0]+[len(x[0]) for x in t]); ib[m] = gl.buffer(np.concatenate([x[3]+o for x, o in zip(t, of)]).astype('i4').tobytes())
    so = [d[:, :3] for m, d in J_.items() if not sin_som(m)]; z = np.array(sol, 'f')
    if so:   # mapa de sombras ajustado a lo que se ve
        a = np.concatenate(so); ay = np.array([0, 0, 1.] if abs(z[2]) < .9 else [0, 1., 0], 'f'); x = np.cross(ay, z); x /= np.linalg.norm(x); y = np.cross(z, x); R = np.stack([x, y, z]); s = a@R.T; clip = a@VP[:3, :3].T+VP[:3, 3]; w = a@VP[3, :3]+VP[3, 3]; vis = (w > .05) & (np.abs(clip[:, 0]) < 1.6*w) & (np.abs(clip[:, 1]) < 1.6*w); s_ = s[vis] if vis.sum() > 50 else s; lo, hi = s_.min(0)-.1, s_.max(0)+.1; zl, zh = s[:, 2].min()-.5, s[:, 2].max()+.5
        S = np.eye(4, dtype='f'); S[0, :3] = R[0]*2/(hi[0]-lo[0]); S[0, 3] = -(hi[0]+lo[0])/(hi[0]-lo[0]); S[1, :3] = R[1]*2/(hi[1]-lo[1]); S[1, 3] = -(hi[1]+lo[1])/(hi[1]-lo[1]); S[2, :3] = -R[2]*2/(zh-zl); S[2, 3] = (zh+zl)/(zh-zl); shf.use(); gl.viewport = (0, 0, SM, SM); shf.clear(depth=1.); SOMP['VP'].write(S.T.astype('f').tobytes())
        gl.disable(moderngl.CULL_FACE)
        for m in vb:
            if not sin_som(m): va = gl.vertex_array(SOMP, [(vb[m], '3f 20x', 'P')], index_buffer=ib[m]); va.render(); va.release()
    else: S = np.eye(4, dtype='f')
    FB.use(); gl.viewport = (0, 0, W*SS, H*SS); sht.use(0)
    for m, b in vb.items():
        p, U, cu = mat(bpy.data.materials[m]); (gl.enable if cu else gl.disable)(moderngl.CULL_FACE)
        for n, v in (('VP', VP.T), ('SVP', S.T), ('VR', VR.T)):
            if n in p: p[n].write(np.ascontiguousarray(v, 'f').tobytes())
        if 'SOL' in p: p['SOL'].value = tuple(float(q) for q in z)
        if 'NOF' in p: p['NOF'].value = .012
        if 'SH' in p: p['SH'].value = 0
        for i, u in enumerate(U):
            if f'U{i}' in p: p[f'U{i}'].value = u
        n = [q for q in ('P', 'Nn', 'T') if q in p]; fm = ' '.join({'P': '3f', 'Nn': '3f', 'T': '2f'}[q] if q in p else {'P': '12x', 'Nn': '12x', 'T': '8x'}[q] for q in ('P', 'Nn', 'T')); va = gl.vertex_array(p, [(b, fm, *n)], index_buffer=ib[m]); va.render(); va.release()
    x0, y0, x1, y1 = 0, 0, W, H; a = np.concatenate([d[:, :3] for d in J_.values()]); w = a@VP[3, :3]+VP[3, 3]; R_ = np.zeros((H, W, 4), np.uint8)   # solo se lee el rectangulo donde hay algo
    if w.min() > .05: u = (a@VP[0, :3]+VP[0, 3])/w; v = (a@VP[1, :3]+VP[1, 3])/w; x0, x1 = [int(min(W, max(0, k))) for k in ((u.min()+1)*W/2-3, (u.max()+1)*W/2+4)]; y0, y1 = [int(min(H, max(0, k))) for k in ((v.min()+1)*H/2-3, (v.max()+1)*H/2+4)]
    if x1 <= x0 or y1 <= y0: gl.finish(); [b.release() for b in (*vb.values(), *ib.values())]; return R_
    q = np.frombuffer(FB.read(viewport=(x0*SS, y0*SS, (x1-x0)*SS, (y1-y0)*SS), components=4, alignment=1), np.uint8).reshape((y1-y0)*SS, (x1-x0)*SS, 4)[::-1]; [b.release() for b in (*vb.values(), *ib.values())]
    q = cv2.resize(q, (x1-x0, y1-y0), interpolation=cv2.INTER_AREA).astype(np.float32); q[..., :3] /= np.maximum(q[..., 3:]/255, 1e-3); R_[H-y1:H-y0, x0:x1] = np.clip(q[..., [2, 1, 0, 3]]+.5, 0, 255).astype(np.uint8); return R_   # recto (sin premultiplicar), como los PNG de Blender
SM2 = 4096; sh2 = gl.depth_texture((SM2, SM2)); sh2.compare_func = ''; sh2.repeat_x = sh2.repeat_y = False; sh2.filter = (moderngl.NEAREST, moderngl.NEAREST); sf2 = gl.framebuffer(depth_attachment=sh2); FIJO = {}
def orto(sol, w, prof):   # mapa de sombras para los puntos w (lo visible); prof: rango a lo largo del sol
    z = np.array(sol, 'f'); ay = np.array([0, 0, 1.] if abs(z[2]) < .9 else [0, 1., 0], 'f'); x = np.cross(ay, z); x /= np.linalg.norm(x); y = np.cross(z, x); R = np.stack([x, y, z]); s = w@R.T; lo, hi = s.min(0)-.2, s.max(0)+.2; S = np.eye(4, dtype='f')
    for i in (0, 1): S[i, :3] = R[i]*2/(hi[i]-lo[i]); S[i, 3] = -(hi[i]+lo[i])/(hi[i]-lo[i])
    c = float(z@w.mean(0)); S[2, :3] = -z/prof; S[2, 3] = c/prof; return S, float(max(hi[0]-lo[0], hi[1]-lo[1]))/SM2
def decorado(f):
    sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get(); cam = sc.camera.evaluated_get(dg); V = np.array(cam.matrix_world.normalized().inverted(), 'f'); P = persp(cam); VP = P@V; sol = (next(o for o in sc.objects if o.type == 'LIGHT').evaluated_get(dg).matrix_world.to_3x3()@Vector((0, 0, 1))).normalized()
    if not FIJO:
        TR = {}
        for o in DECO:
            if o.type in ('MESH', 'FONT', 'CURVE'):
                for m, p, n, u, t in malla(o, dg): TR.setdefault(m, []).append((p[t], n[t], u[t]))
        for m, t in TR.items(): FIJO[m] = gl.buffer(np.concatenate([np.hstack(x) for x in t]).astype('f').tobytes())
        TOP.clear()
    Ci = np.linalg.inv(VP); w = []; C = np.array(cam.matrix_world.translation, 'f')
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            q = Ci@np.array([a, b, 1, 1], 'f'); d = q[:3]/q[3]-C; d /= np.linalg.norm(d); t = 30. if d[2] > -.02 else min(30., C[2]/-d[2]); w += [C, C+d*t, C+d*t*.5]
    w = np.array(w, 'f'); w[:, 2] = np.clip(w[:, 2], 0, 9); S, tx = orto(sol, w, 90.)
    sf2.use(); gl.viewport = (0, 0, SM2, SM2); sf2.clear(depth=1.); SOMP['VP'].write(S.T.astype('f').tobytes()); gl.disable(moderngl.CULL_FACE)
    for m, b in FIJO.items():
        if not any(k in m.lower() for k in ('cielo', 'nube', 'contorno')): va = gl.vertex_array(SOMP, [(b, '3f 20x', 'P')]); va.render(); va.release()
    FB.use(); gl.viewport = (0, 0, W*SS, H*SS); FB.clear(0, 0, 0, 0, 1); sh2.use(0)
    for m, b in FIJO.items():
        p, U, cu = mat(bpy.data.materials[m]); (gl.enable if cu else gl.disable)(moderngl.CULL_FACE)
        for n, v in (('VP', VP.T), ('SVP', S.T), ('VR', V[:3, :3].T)):
            if n in p: p[n].write(np.ascontiguousarray(v, 'f').tobytes())
        for n, v in (('SOL', tuple(sol)), ('SH', 0), ('NOF', max(.012, 2.2*tx))):
            if n in p: p[n].value = v
        for i, u in enumerate(U):
            if f'U{i}' in p: p[f'U{i}'].value = u
        n = [q for q in ('P', 'Nn', 'T') if q in p]; fm = ' '.join({'P': '3f', 'Nn': '3f', 'T': '2f'}[q] if q in p else {'P': '12x', 'Nn': '12x', 'T': '8x'}[q] for q in ('P', 'Nn', 'T')); va = gl.vertex_array(p, [(b, fm, *n)]); va.render(); va.release()
    q = np.frombuffer(FB.read(components=3, alignment=1), np.uint8).reshape(H*SS, W*SS, 3)[::-1, :, ::-1]; z = np.frombuffer(FB.depth_attachment.read(alignment=1), 'f').reshape(H*SS, W*SS)[::-1][2::4, 2::4]*2-1; z = P[2, 3]/(z+P[2, 2]); z = np.where(z > 200, 200, z)
    cv2.imwrite(f'{sal}/c/f{f:04d}.png', cv2.resize(q, (W, H), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_PNG_COMPRESSION, 1]); np.save(f'{sal}/c/tmz{I_}.npy', z.astype(np.float16)); os.rename(f'{sal}/c/tmz{I_}.npy', f'{sal}/c/z{f:04d}.npy')
def _curva_v(o):   # la animacion de visibilidad de un objeto
    a = o.animation_data
    if not a or not a.action: return None
    try: L_ = [c for l in a.action.layers for s_ in l.strips for b in s_.channelbags if b.slot == a.action_slot for c in b.fcurves]
    except AttributeError: L_ = a.action.fcurves
    return next((c for c in L_ if c.data_path == 'hide_render'), None)
VIS = None
def solo_visibles(f):
    """lo que no sale en esta toma se apaga antes de calcular el cuadro."""
    global VIS
    if VIS is None: VIS = [(o, c) for n in ('Publico', 'Actores') for o in bpy.data.collections[n].objects if o.type in ('MESH', 'FONT', 'CURVE') for c in [_curva_v(o)] if c]
    for o, c in VIS:
        h = c.evaluate(f) > .5
        if o.hide_viewport != h: o.hide_viewport = h
def cuadro(f):
    solo_visibles(f); sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get(); cam = sc.camera.evaluated_get(dg); V = np.array(cam.matrix_world.normalized().inverted(), 'f'); VP = persp(cam)@V; sol = next(o for o in sc.objects if o.type == 'LIGHT').evaluated_get(dg).matrix_world.to_3x3()@Vector((0, 0, 1)); R = {}
    for col, k in (('Publico', 'c'), ('Actores', 'p')):
        TR = {}
        for o in bpy.data.collections[col].objects:
            if o.type not in ('MESH', 'FONT', 'CURVE') or o.hide_viewport or o.evaluated_get(dg).hide_render: continue
            for m, p, n, u, t in malla(o, dg): TR.setdefault(m, []).append((p, n, u, t))
        if TR or k == 'p': R[k] = dibuja(TR, VP, V[:3, :3], sol.normalized())
    return R
if __name__ == '__main__':
    PUB = len(bpy.data.collections['Publico'].objects) > 0; T = time.time(); N = 0
    for f in KL:
        if not os.path.exists(f'{sal}/c/z{f:04d}.npy'): decorado(f)
    if KL: print('decorado', len(KL), round((time.time()-T)/len(KL), 2), flush=True); T = time.time()
    [b.release() for b in FIJO.values()]; [bpy.data.objects.remove(o) for o in DECO]
    for f in L:
        if os.path.exists(f'{sal}/c/p{f:04d}.png') and not A_: continue
        for k, q in cuadro(f).items():
            if k == 'c' or q is not None: cv2.imwrite(f'{sal}/c/tmp{I_}.png', q, [cv2.IMWRITE_PNG_COMPRESSION, 1]); os.rename(f'{sal}/c/tmp{I_}.png', f'{sal}/c/{k}{f:04d}.png')
        N += 1
    print('FIN', N, 'cuadros', round((time.time()-T)/max(N, 1), 3), 's/cuadro', flush=True)
