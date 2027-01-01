from base import *
import bmesh
R0 = .25
def eul(p=0, y=0, r=0):  # huesos verticales: inclinar, girar, ladear (grados)
    return (math.radians(p), math.radians(y), math.radians(r))

# estilo de pelo -> (color, funcion linea del pelo(lon en grados con signo) -> lat)
def _lerp(x, xs, ys): return float(np.interp(x, xs, ys))
HL = {
 'puas':   lambda a: _lerp(abs(a), [0, 25, 48, 62, 85, 105, 180], [40, 36, 18, 2, -10, -25, -30])+(3*math.sin(a*.2) if abs(a) < 50 else 0),
 'chica':  lambda a: _lerp(abs(a), [0, 12, 30, 52, 66, 80, 100, 180], [62, 47, 30, 14, -12, -14, -30, -34])+(9*abs(((a/15) % 1)-.5)*2 if abs(a) > 104 else 0),
 'lateral':lambda a: _lerp(a, [-180, -115, -95, -70, -45, 0, 40, 65, 90, 115, 180], [-32, -28, -16, 0, 22, 44, 34, 8, -14, -28, -32]),
 'largo':  lambda a: _lerp(abs(a), [0, 35, 60, 75, 100, 180], [30, 28, 10, -30, -55, -62]),
 'corto':  lambda a: _lerp(abs(a), [0, 35, 60, 80, 105, 180], [40, 37, 10, -10, -26, -30]),
 'gorra':  lambda a: _lerp(abs(a), [0, 35, 55, 80, 105, 180], [24, 22, 2, -16, -28, -32]),
 'visera': lambda a: _lerp(a, [-180, -110, -80, -60, -40, 0, 35, 55, 72, 95, 120, 180], [-34, -34, -18, 6, 28, 38, 32, 12, -10, -28, -32, -34]),
 'coleta': lambda a: _lerp(a, [-180, -110, -88, -66, -40, 0, 30, 58, 74, 92, 112, 180], [-30, -24, -12, 8, 30, 46, 40, 16, -4, -14, -24, -30]),
}
def casco(b, style, C, m, mline, R=R0, k=1.07):
    f = HL[style]; seg = 96 if style == 'chica' else 48; w = [('head', 1.0)]; P = []
    n = 9
    def pt(a, la, r): 
        a = math.radians(a); la = math.radians(la)
        return (C[0]+r*math.sin(a)*math.cos(la), C[1]-r*math.cos(a)*math.cos(la), C[2]+r*math.sin(la))
    A = [360*j/seg-180 for j in range(seg)]
    for i in range(n+1): P.append([pt(a, 89-(89-f(a))*i/n, R*(k if i < n else k-.015)) for a in A])
    P.append([pt(a, f(a)-1.0, R*.985) for a in A])
    b.grid(P, m, w)
    for a0, l0, a1, l1 in ((-20, 80, -28, 54), (25, 78, 34, 50), (75, 80, 78, 30), (-75, 80, -78, 30), (115, 84, 120, 0), (-115, 84, -120, 0), (150, 86, 152, -14), (-150, 86, -152, -14), (180, 86, 180, -18)):
        if style == 'lateral' and a0 in (-20, 25): l1 += 6
        g = []
        for i in range(9):
            t = i/8; a = a0+(a1-a0)*t; l = l0+(l1-l0)*t; h = .5*math.sin(pi*t)+.1
            g.append([pt(a-h/max(.25, math.cos(math.radians(l)))*1.6, l, R*(k+.004)), pt(a+h/max(.25, math.cos(math.radians(l)))*1.6, l, R*(k+.004))])
        b.grid(g, mline, w, closed=False)
    if style in ('chica', 'lateral'):   # reflejos dibujados
        for a0, a1, l in ((-42, -14, 66), (16, 34, 70), (130, 160, 58), (-160, -130, 58)):
            q = [(a0+(a1-a0)*i/10, l+5*math.sin(pi*i/10), .3+1.5*math.sin(pi*i/10)) for i in range(11)]
            b.grid([[pt(a, z-h*.8, R*(k+.004)), pt(a, z+h*.8, R*(k+.004))] for a, z, h in q], plano('Reflejo '+mline.name, '#D98A50'), w, closed=False)
    return pt

def s_corte(cx, cy, rx, ry, top, inc=0., suelo=None):
    """ovalo con el parpado de arriba recto: top = altura del parpado sobre el centro, inc = inclinacion."""
    o = []
    for i in range(M_):
        t = pi*(1-i/(M_-1)); x, y = rx*math.cos(t), ry*math.sin(t); L = top+inc*x; d = -y if suelo is None else max(-y, suelo); a = max(min(y, L), d); o.append([(cx+x, cy+a), (cx+x, cy+d)])
    return np.array(o)
def cara_comic(sp, ma_):
    """cara de tebeo: ojos blancos grandes con aro negro, pupila pequena, parpados rectos, cejas gruesas y boca con dientes."""
    ma_.update(N=plano('Tinta cara', '#160A12'), W=plano('Blanco cara', '#FFFFFF'), B=plano('Boca dentro', '#3D1216'), T=plano('Lengua comic', '#FF7C7C'), R=plano('Rubor', '#FAC3D8')); F = []; ex, ey, rx, ry, g = .375, -.045, .270, .290, .036; mira = sp.get('mira', .10); la = sp.get('pestanas')
    for s in (-1, 1):
        x = s*ex; ni = s_nil((x, ey)); arco = lambda w: s_str([(x-.23, ey-.10), (x, ey+.13), (x+.23, ey-.10)], w); t0 = .165; an = -s*-.55
        F.append((s_corte(x, ey, rx+g, ry+g, t0+g*1.3), 'N', .010, dict(half=s_corte(x, ey, rx+g, ry+g, .035+g*1.5), closed=arco(.095), slit=s_corte(x, ey, rx+g, ry+g, .11+g*1.4, -s*.42), angry=s_corte(x, ey, rx+g, ry+g, .06+g*1.4, s*.55), susto=s_corte(x, ey+.02, rx+g+.025, ry+g+.055, 9))))
        F.append((s_corte(x, ey, rx, ry, t0), 'W', .016, dict(half=s_corte(x, ey, rx, ry, .035), closed=ni, slit=s_corte(x, ey, rx, ry, .11, -s*.42), angry=s_corte(x, ey, rx, ry, .06, s*.55), susto=s_corte(x, ey+.02, rx+.025, ry+.055, 9))))
        px = x+mira; F.append((s_ell(px, ey-.015, .082, .118), 'N', .022, dict(half=s_corte(px, ey-.030, .082, .112, .062), closed=s_nil((px, ey)), slit=s_ell(px-.02, ey-.075, .098, .122), angry=s_corte(px-s*.03, ey-.045, .080, .105, .09), susto=s_ell(px-.02, ey+.01, .052, .074))))
        F.append((s_ell(px-.024, ey+.035, .022, .030), 'W', .027, dict(half=s_ell(px-.024, ey-.010, .018, .020), closed=s_nil((px, ey)), slit=s_ell(px-.052, ey-.030, .036, .042), angry=s_ell(px-s*.03-.02, ey-.01, .020, .024), susto=s_ell(px-.034, ey+.03, .014, .020))))
        if la:
            for q, (dx, dy) in enumerate(((.10, .135), (.145, .085), (.15, .02))):
                y0 = ey+(.170, .115, .03)[q]; x0 = x+s*(rx+g*.6)*(.76, .92, 1.0)[q]; F.append((s_str([(x0, y0), (x0+s*dx*.55, y0+dy*.25), (x0+s*dx, y0+dy)], .046), 'N', .012, dict(half=s_str([(x0, y0-.10*(q < 2)), (x0+s*dx*.55, y0+dy*.25-.10*(q < 2)), (x0+s*dx, y0+dy-.10*(q < 2))], .046), closed=s_str([(x+s*(.15+.05*q), ey-.0-.045*q), (x+s*(.21+.05*q), ey+.01-.045*q), (x+s*(.27+.05*q), ey+.03-.045*q)], .036))))
        if sp.get('rubor'): F.append((s_ell(s*.66, -.44, .125, .070), 'R', .007, {}))
    F.append((s_str([(-.62, .235), (-.42, .300), (-.16, .275)], .098), 'N', .034, dict(angry=s_str([(-.64, .36), (-.40, .24), (-.10, .10)], .112), susto=s_str([(-.62, .30), (-.40, .43), (-.17, .50)], .088), closed=s_str([(-.62, .27), (-.40, .39), (-.17, .36)], .098), half=s_str([(-.62, .20), (-.42, .225), (-.14, .17)], .098), slit=s_str([(-.64, .21), (-.40, .31), (-.16, .47)], .092))))
    F.append((s_str([(.13, .275), (.35, .455), (.62, .335)], .098), 'N', .034, dict(angry=s_str([(.10, .10), (.40, .24), (.64, .36)], .112), susto=s_str([(.17, .50), (.40, .43), (.62, .30)], .088), closed=s_str([(.17, .36), (.40, .39), (.62, .27)], .098), half=s_str([(.12, .235), (.34, .420), (.62, .315)], .098), slit=s_str([(.16, .47), (.40, .31), (.64, .21)], .092))))
    # boca: tinta, fondo, dientes, lengua
    y = -.50; bo = lambda k: s_mou(.02, y+.03+.0*k, .285+k, .055, .36+k*1.9); ab = lambda k: s_mou(.0, y-.36-k, .285+k, -.09, -.335-k*2)
    son = lambda k: np.array([[(.02+t*(.245+k), y-.035+.055*t+.085*t*t+(.022+k)*(1-t*t)**.5), (.02+t*(.245+k), y-.035+.055*t+.085*t*t-(.062+k)*max(0, 1-t*t)**.5)] for t in np.linspace(-1, 1, M_)])
    rec = lambda k, a=.21, h=.052, i=.03: np.array([[(.02+t*(a+k), y-.03+i*t+(h+k)*(1-t**6)**.5), (.02+t*(a+k), y-.03+i*t-(h+k)*(1-t**6)**.5)] for t in np.linspace(-1, 1, M_)])
    pen = lambda h: np.array([[(.02+t*.18, y-.02-.085*t*t+h*(1-t**4)**.5), (.02+t*.18, y-.02-.085*t*t-h*(1-t**4)**.5)] for t in np.linspace(-1, 1, M_)])   # boca de pena
    F.append((son(.030), 'N', .012, dict(pena=pen(.030), open=bo(.032), susto=ab(.034), flat=rec(.030, .15, .030), frown=rec(.032, .20, .062, -.02))))
    F.append((son(-.01), 'B', .017, dict(pena=pen(.0004), open=bo(0), susto=ab(0), flat=rec(-.01, .15, .030), frown=rec(-.01, .20, .062, -.02))))
    F.append((son(0), 'W', .024, dict(pena=pen(.0004), open=s_mou(.02, y+.030, .262, .050, .085), susto=s_mou(0, y-.085, .175, -.045, -.045), flat=rec(0, .15, .030), frown=rec(0, .20, .062, -.02))))
    F.append((s_nil((.03, y-.12)), 'T', .022, dict(open=s_ell(.04, y-.235, .150, .075), susto=s_ell(0, y-.315, .185, .062))))
    F.append((s_nil((.02, y-.03)), 'N', .030, dict(frown=s_str([(-.16, y-.027), (.02, y-.030), (.20, y-.035)], .018))))
    for x in (-.08, .02, .12): F.append((s_nil((x, y-.03)), 'N', .030, dict(frown=s_str([(x, y+.025), (x, y-.03), (x, y-.085)], .016))))
    ma_['A'] = plano('Lagrima', '#9ADFFF')
    for x, y_, e in ((-.50, -.42, 1.), (.52, -.40, 1.), (-.42, -.60, .62)):   # lagrimas
        for k, mt, h in ((.020, 'N', .030), (0, 'A', .036)): q = s_ell(x, y_, .052*e+k, .080*e+k); q[:, 0, :] = [(x+(a-x)*max(.12, 1-(b-y_)/(.105*e+k)), y_+(b-y_)*1.4) for a, b in q[:, 0, :]]; F.append((s_nil((x, y_)), mt, h, dict(lagr=q)))
    if sp.get('pecas'):
        for dx, dy in ((0, 0), (.075, .035), (.07, -.05), (.145, -.01)): F.append((s_ell(.64+dx, -.335+dy, .017, .017), 'N', .012, {}))
    for x, y_ in ((-.86, -.26), (.90, -.12), (-.70, .33)):   # gotas de susto
        for k, mt, h in ((.022, 'N', .014), (0, 'W', .020)): q = s_ell(x, y_, .036+k, .062+k); q[:, 0, :] = [(x+(a-x)*max(.12, 1-(b-y_)/(.085+k)), y_+(b-y_)*1.35) for a, b in q[:, 0, :]]; F.append((s_nil((x, y_)), mt, h, dict(susto=q)))
    return F
def personaje(name, sp, col, G, sub=1):
    """sp: H altura de cadera, colores y estilo. Devuelve objeto Pers."""
    H = sp.get('H', .6); C = (0, 0, H+.73+(.030 if sp.get('chaqueta') else 0)); hd = [('head', 1.0)]
    b = MB(); shirt = sp['shirt']; skin = tela('Piel', '#E4D8F2', '#BFB0DD', '#F1E9F8', uvn=False) if not sp.get('blanca') else tela('Piel blanca lila', '#FCF9FE', uvn=False) if sp.get('face') == 'comic' else tela('Piel blanca', '#F6F0FB', '#CDBFE6', '#FFFDFF', uvn=False)
    hand = tela('Mano', '#F1E8F8', '#C9BAE2', '#FBF6FD', uvn=False) if sp.get('face') != 'comic' else tela('Mano lila', '#FCF9FE', uvn=False)
    mshirt = tela('Tela '+shirt[0], *shirt) if isinstance(shirt, tuple) else tela('Tela '+shirt, shirt)
    base = shirt[0] if isinstance(shirt, tuple) else shirt
    if sp.get('banda_torso'): mshirt = tela('Torso con reflejo '+(shirt[0] if isinstance(shirt, tuple) else shirt), *(shirt if isinstance(shirt, tuple) else (shirt,)), **({'stripe': (sp['hi'], sp['banda_torso'])}))
    st = sp.get('stripe'); hi = sp.get('hi', mixh(base, '#FFFFFF', .28))
    msl = tela('Manga '+base, base, shirt[1] if isinstance(shirt, tuple) else None, None, (hi, ((.10, .035, .22, .74), (.93, .012, .34, .60))+tuple(sp.get('bandas', ()))))
    if sp.get('sleevecol'): msl = tela('Manga '+sp['sleevecol'], sp['sleevecol'])
    cha = sp.get('chaqueta')
    vr = sp.get('varsity'); mja = None
    if cha: msl = mja = tela('Chaqueta '+cha, cha, mixh(cha, '#0B0B34', .55), mixh(cha, '#5A6BC0' if not vr else '#F6FF9A', .25))
    if vr: msl = tela('Manga '+vr, vr)
    pants = tela('Pantalon '+sp['pants'], sp['pants'], None, None, (mixh(sp['pants'], '#FFFFFF', .22), ((.08, .025, .2, .85), (.9, .012, .3, .7))))
    def wt(z):
        xs = [H+.04, H+.16, H+.30]; 
        if z <= xs[0]: return [('pelvis', 1.0)]
        if z < xs[1]: t = (z-xs[0])/(xs[1]-xs[0]); return [('pelvis', 1-t), ('spine', t)]
        if z < xs[2]: t = (z-xs[1])/(xs[2]-xs[1]); return [('spine', 1-t), ('chest', t)]
        return [('chest', 1.0)]
    # torso
    lo = sp.get('low', 0); wb, wtp = sp.get('w', (.185, .150)); dep = .115
    zs = [H-.05-lo, H-.04-lo, H+.02, H+.09, H+.15, H+.20, H+.255, H+.31, H+.37, H+.42, H+.455, H+.475]
    ws = [.80, 1, .99, .97, .95, .93, .91, .89, .87, .80, .55, .25]
    if sp.get('skirt'): zs = [H-.33, H-.32, H-.18, H-.06, H+.06, H+.13, H+.20, H+.27, H+.36, H+.42, H+.455, H+.475]; ws = [1.0, 1.12, 1.05, .95, .78, .72, .74, .78, .82, .78, .55, .25]
    sud = sp.get('sudadera')
    if sud: dep = .132; zs = [H-.080, H-.076, H-.040, H-.028, H+.02, H+.09, H+.16, H+.23, H+.30, H+.37, H+.42, H+.455, H+.475]; ws = [.92, 1.02, 1.03, 1.12, 1.14, 1.10, 1.05, 1.0, .97, .93, .84, .58, .25]
    seg = 20; P = []
    for z, k in zip(zs, ws):
        rx = (wb+(wtp-wb)*0)*k; P.append([(rx*math.copysign(abs(math.cos(a))**.8, math.cos(a)), -dep*(k if k < .7 else max(k, .86))*math.copysign(abs(math.sin(a))**.85, math.sin(a)), z) for a in [-2*pi*j/seg for j in range(seg)]])
    sm = {}
    if st:
        for i0, i1, c in st:
            for i in range(i0, i1): sm[i] = tela('Tela '+c, c)
    b.grid(P, lambda i: sm.get(i, mshirt), lambda i, p: wt(p[2]))
    fw = [('chest', 1.0)]
    # cuello
    cm = tela('Cuello '+sp.get('collar', base), sp.get('collar', base)) 
    None if sp.get('varsity') else b.ell((0, 0, H+.468), (.085, .072, .034), cm, [('neck', 1.0)]); b.ell((0, 0, H+.50), (.05, .045, .05), skin, [('neck', 1.0)])
    if sp.get('hood'):   # capucha recogida: rollo azul con borde indigo y cordones celestes
        ind = tela('Capucha borde', '#0A2B9C'); 
        for s in (1, -1):
            b.tube([(s*.02, .085, H+.44), (s*.09, .07, H+.455), (s*.115, .0, H+.45), (s*.085, -.07, H+.425), (s*.03, -.105, H+.385)], [.046, .054, .050, .040, .022], mshirt, fw, seg=10, ref=(0, 0, 1))
            b.tube([(s*.052, -.118, H+.375), (s*.066, -.130, H+.31), (s*.056, -.130, H+.25), (s*.062, -.128, H+.20)], [.008, .009, .009, .013], cm, fw, seg=8)
    fy2 = lambda x, z, o=.004: -dep*max(.86, float(np.interp(z, zs, ws)))*max(0, 1-(abs(x)/(wb*float(np.interp(z, zs, ws))))**2.5)**.425-o
    if cha:   # chaqueta abierta: cascaron alrededor del torso, cremalleras, bolsillos curvos, elastico acanalado y capucha caida
        ti = plano('Contorno plano', OUT); ac = plano('Contorno plano canale', mixh(cha, '#0C0A3A', .62)); pl_ = plano('Contorno plano cremallera', '#D5D3E2'); pg = plano('Contorno plano dientes', '#77738F'); wj, dj = .214, .152
        zj = [H-.070, H-.078, H-.062, H-.030, H-.022, H-.010, H+.04, H+.10, H+.17, H+.24, H+.31, H+.37, H+.415, H+.45]; kj = [.90, .95, .965, .965, .975, 1.03, 1.04, 1.02, .99, .965, .94, .89, .79, .52]
        AP = lambda z: float(np.interp(z, [H-.08, H+.10, H+.30, H+.45], [.104, .106, .106, .078]))
        def pj(a, k, z, o=0.): return (wj*k*math.copysign(abs(math.cos(a))**.8, math.cos(a))*(1+o/wj), -(dj+o)*max(k, .80)*math.copysign(abs(math.sin(a))**.85, math.sin(a)), z)
        def a0(z): return math.acos(min(1., (AP(z)/(wj*float(np.interp(z, zj[1:], kj[1:])))))**1.25)   # angulo donde empieza la abertura
        P = []
        for z, k in zip(zj, kj):
            q0 = a0(z); an = np.linspace(q0, q0-(2*q0+pi)+0, 2)[0:1]; an = np.linspace(q0, -pi-(q0), 41); R_ = [pj(a, k, z) for a in an]; x, y = R_[0][:2]; P.append([(x*.93, y+.050, z), (x*.95, y+.012, z)]+R_+[(-x*.95, y+.012, z), (-x*.93, y+.050, z)])
        b.grid(P, mja, lambda i, p: wt(p[2]), closed=False)
        sup = lambda x, z, o=.004: (x, -(dj+o)*max(float(np.interp(z, zj[1:], kj[1:])), .80)*max(0, 1-min(1., abs(x)/(wj*float(np.interp(z, zj[1:], kj[1:]))))**2.5)**.425, z)
        def lin_(Q, r_, m, o=.004): b.tube([sup(x, z, o) for x, z in Q], [r_]*len(Q), m, lambda i, p: wt(p[2]), seg=6)
        z = H-.022; q0 = a0(z); b.tube([pj(a, float(np.interp(z, zj[1:], kj[1:])), z, .002) for a in np.linspace(q0, -pi-q0, 41)], [.0045]*41, ti, wt(z), seg=6, ref=(0, 0, 1))
        if vr:
            for z_, r_, mt in ((H-.050, (.022, .006), tela('Canale', '#241A1E')), (H-.060, (.0052, .0100), tela('Canale crema', '#FBEFD8')), (H-.041, (.0052, .0100), tela('Canale crema', '#FBEFD8'))): b.tube([pj(a, .965, z_, .001) for a in np.linspace(q0, -pi-q0, 41)], [r_]*41, mt, wt(H-.05), seg=8, ref=(0, 0, 1))
        else:
          for a in np.linspace(q0-.10, -pi-q0+.10, 46): b.tube([pj(a, .965, z_, .0012) for z_ in (H-.064, H-.030)], [.0021]*2, ac, wt(z), seg=5, ref=(0, 1, 0))   # canale del bajo
        for s in (1, -1):
            zz = np.linspace(H-.066, H+.375, 24); X_ = [(s*(AP(z_)-.002), z_) for z_ in zz]; lin_(X_, .0105 if not vr else .0052, ti, .000)
            if vr:
                for z_ in (H+.015, H+.105, H+.195, H+.285): p_ = Vector(sup(s*(AP(z_)+.022), z_, .004)); b.ell(p_, (.0135, .0050, .0135), ti, wt(z_), seg=14, rings=8); b.ell(p_+Vector((0, -.004, 0)), (.0098, .0040, .0098), plano('Boton', '#FFFFFF'), wt(z_), seg=14, rings=8)
                lin_([(s*.128, H+.030), (s*.168, H+.105)], .0125, ti, .001); lin_([(s*.129, H+.033), (s*.167, H+.102)], .0085, tela('Canale crema', '#FBEFD8'), .006); continue
            lin_(X_, .0062, pl_, .0062)
            for z_ in np.arange(H-.060, H+.372, .0125): p_ = sup(s*(AP(z_)-.002), z_, .0125); b.box(p_, (.0095, .0020, .0036), pg, None, wt(z_))
            p_ = Vector(sup(s*(AP(H-.06)-.002), H-.062, .016)); b.ell(p_, (.0150, .0060, .0190), ti, wt(H-.06), seg=14, rings=8); b.ell(p_+Vector((0, -.0035, 0)), (.0105, .0045, .0145), pl_, wt(H-.06), seg=14, rings=8); b.ell(p_+Vector((0, -.0080, -.003)), (.0050, .0020, .0050), ti, wt(H-.06), seg=10, rings=6)
            for d_, r_ in ((0, .0046), (.016, .0026)):
                t_ = np.linspace(0, 1, 14); lin_([(s*x, z_) for x, z_ in [(AP(H+.13)+.012, H+.132-d_*.6), (.142-d_, H+.132-d_*.6)]], r_, ti if d_ == 0 else ac)
                lin_([(s*float((1-t)**2*(.142-d_)+2*t*(1-t)*(.150-d_*.7)+t*t*.2005), H+float((1-t)**2*(.132-d_*.6)+2*t*(1-t)*(.052-d_)+t*t*(.030-d_))) for t in t_], r_, ti if d_ == 0 else ac)
            None if vr else b.tube([(s*.02, .128, H+.470), (s*.110, .100, H+.468), (s*.152, .008, H+.452), (s*.140, -.072, H+.428), (s*.106, -.118, H+.388)], [.046, .053, .050, .040, .024], msl, fw, seg=12, ref=(0, 0, 1))
        if vr:   # cuello de canale a rayas
            K_c = [(s_*x, y, z_) for s_, L_ in ((-1, 1), (1, -1)) for x, y, z_ in ((.080, -.142, H+.345), (.100, -.112, H+.400), (.118, -.050, H+.442), (.108, .030, H+.468), (.060, .088, H+.482))[::L_]]
            b.tube(K_c, [(.030, .016)]*10, tela('Canale', '#241A1E'), fw, seg=12, ref=(0, 0, 1))
            for dz in (-.011, .011): b.tube([(x*1.02, y*1.02-.004 if y < 0 else y+.002, z_+dz) for x, y, z_ in K_c], [(.0045, .0165)]*10, tela('Canale crema', '#FBEFD8'), fw, seg=8, ref=(0, 0, 1))
        else: b.ell((0, .150, H+.375), (.170, .085, .115), msl, fw, seg=22, rings=14); b.tube([(-.11, .230, H+.41), (0, .240, H+.38), (.11, .230, H+.41)], [.0035]*3, ti, fw, seg=6)
        b.tube([(0, 0, H+.43), (0, 0, H+.55)], [.066, .062], skin, [('neck', 1.0)], seg=18); b.ell((0, -.004, H+(.438 if not vr else .420)), (.108, .102, .036), mshirt, fw, seg=24, rings=12); b.tube([(.103*math.cos(a), -.004-.099*math.sin(a), H+.426) for a in np.linspace(-.3, pi+.3, 25)], [.0036]*25, ti, fw, seg=6, ref=(0, 0, 1))
    if sud:   # sudadera gruesa: capucha caida, cuello cruzado, cordones, bolsillo con pespunte y costuras de tinta
        ti = plano('Contorno plano', OUT); cc = tela('Cordon '+sud, sud); pes = plano('Pespunte '+sud, sud)
        b.ell((0, .135, H+.395), (.185, .095, .125), mshirt, fw, seg=22, rings=14); b.tube([(0, .150, H+.30), (0, .185, H+.24)], [(.10, .055), (.05, .03)], mshirt, fw, seg=14, ref=(1, 0, 0)); b.tube([(-.12, .222, H+.43), (0, .234, H+.40), (.12, .222, H+.43)], [.0035]*3, ti, fw, seg=6)
        for s in (1, -1):
            b.tube([(s*.02, .115, H+.485), (s*.12, .085, H+.482), (s*.158, -.005, H+.462), (s*.115, -.098, H+.425), (s*.018, -.132, H+.355)], [.052, .060, .057, .047, .030], mshirt, fw, seg=12, ref=(0, 0, 1))
            b.tube([(s*.050, -.158, H+.385), (s*.074, -.168, H+.335), (s*.052, -.166, H+.285), (s*.068, -.163, H+.235)], [.0105]*4, cc, fw, seg=10); b.tube([(s*.068, -.163, H+.235), (s*.070, -.161, H+.200)], [.0165, .0155], cc, fw, seg=10)
        def linea(Q, r_, m, o=.004): b.tube([(x, fy2(x, z, o), z) for x, z in Q], [r_]*len(Q), m, lambda i, p: wt(p[2]), seg=6)
        den = lambda Q, n=26: [(float(np.interp(u, np.linspace(0, 1, len(Q)), [q[0] for q in Q])), float(np.interp(u, np.linspace(0, 1, len(Q)), [q[1] for q in Q]))) for u in np.linspace(0, 1, n)]
        for s in (1, -1):
            linea(den([(s*.118, H-.022), (s*.112, H+.050), (s*.072, H+.140)]), .0046, ti)
            Q = den([(s*.103, H-.010), (s*.098, H+.048), (s*.064, H+.126)], 31)
            for i in range(0, 28, 5): linea(Q[i:i+4], .0038, pes, .005)
        linea(den([(-.072, H+.140), (.072, H+.140)]), .0046, ti)
        z = H-.034; k = 1.075; b.tube([(wb*k*math.copysign(abs(math.cos(a))**.8, math.cos(a)), -(dep*k+.001)*math.copysign(abs(math.sin(a))**.85, math.sin(a)), z) for a in np.linspace(0, 2*pi, 41)], [.0046]*41, ti, wt(z), seg=6, ref=(0, 0, 1))
    if sp.get('mochila'):
        mo = tela('Mochila '+sp['mochila'], sp['mochila']); mo2 = tela('Mochila2 '+sp['mochila'], mixh(sp['mochila'], '#1B1040', .35)); y0 = .235 if sud else .20
        b.ell((0, y0, H+.20), (.165, .105, .215), mo, fw, seg=22, rings=14); b.ell((0, y0+.075, H+.10), (.115, .060, .095), mo2, fw, seg=18); b.tube([(-.04, y0, H+.42), (0, y0, H+.46), (.04, y0, H+.42)], [.010]*3, mo2, fw, seg=8)
        if cha:
            for s in (1, -1): b.tube([(s*.115, .16, H+.41), (s*.138, .05, H+.482), (s*.144, -.07, H+.452), (s*.146, -.150, H+.360), (s*.150, -.176, H+.26), (s*.160, -.166, H+.16), (s*.205, -.06, H+.08), (s*.17, .14, H+.08)], [(.028, .011)]*8, tela('Tirante '+sp['mochila'], sp['mochila'], None, mixh(sp['mochila'], '#FFFFFF', .2)), fw, seg=10, ref=(1, 0, 0)); b.box((s*.153, -.190, H+.235), (.066, .012, .026), mo2, w=fw)
        else:
          for s in (1, -1): b.tube([(s*.12, .15, H+.40), (s*.150, .04, H+.462), (s*.150, -.075, H+.415), (s*.140, -.128, H+.31), (s*.150, -.112, H+.18), (s*.178, .05, H+.10)], [(.020, .011)]*6, mo2, fw, seg=10, ref=(1, 0, 0))
    if sp.get('zip'):
        wz = tela('Cierre', '#EDE6F6'); 
        zz = [H-.05-lo+(.50+lo)*i/16 for i in range(17)]; yz = [-dep*float(np.interp(z, zs, [max(k, .86) if k >= .7 else k for k in ws]))-.003 for z in zz]
        b.tube([(0, y, z) for y, z in zip(yz, zz)], [(.013, .004)]*17, wz, lambda i, p: wt(p[2]), seg=8, ref=(1, 0, 0)); ln = plano('Costura', '#5A4F86')
        for i in range(34):
            z = zz[0]+(zz[-1]-zz[0])*(i+.5)/34; y = float(np.interp(z, zz, yz))-.0045; b.poly([(-.008, y, z-.002), (.008, y, z-.002), (.008, y, z+.002), (-.008, y, z+.002)], ln, wt(z))
        b.tube([(0, -.119, H+.385), (0, -.122, H+.33)], [(.008, .006), (.010, .006)], tela('Tirador', '#8D84B8'), fw, seg=8, ref=(1, 0, 0))
        for s in (1, -1): b.tube([(s*.075, -.108, H+.06), (s*.10, -.106, H-.04)], [.004, .004], plano('Contorno plano', OUT), wt(H+.02), seg=6)
    if sp.get('sun'):
        so = tela('Sol', '#C8402E'); cz = H+.29
        b.poly([(math.sin(i*pi/9)*(.05 if i % 2 == 0 else .032), -.118, cz+math.cos(i*pi/9)*(.05 if i % 2 == 0 else .032)) for i in range(18)], so, wt(cz))
    # brazos
    arms = {}
    for S, s in (('L', 1), ('R', -1)):
        sh = Vector((s*.172, -.012, H+.365)); u = Vector((s*math.sin(.62), .12, -math.cos(.62))).normalized(); el = sh+u*.225
        v = Vector((s*math.sin(.62), -.12, -math.cos(.62))).normalized(); wr = el+v*.22; arms[S] = (sh, el, wr)
        ts = [0, .25, .5, .75, .9, 1.0, 1.1, 1.25, 1.5, 1.75, 2.0]; pts = [sh+(el-sh)*t if t <= 1 else el+(wr-el)*(t-1) for t in ts]
        def wa(i, p, S=S, ts=ts):
            t = ts[i]
            if t < .2: return [('chest', .35), ('uparm.'+S, .65)]
            k = min(max((t-.84)/.32, 0), 1); return [('uparm.'+S, 1-k), ('fore.'+S, k)]
        # antebrazo y brazo son piezas rigidas que se solapan en una bola: el codo dobla limpio, sin arrugas
        wu = [('uparm.'+S, 1.0)]; wf = [('fore.'+S, 1.0)]; hom = lambda i, p, S=S: [('chest', .35), ('uparm.'+S, .65)] if i == 0 else [('uparm.'+S, 1.0)]
        P_ = lambda t: sh+(el-sh)*t if t <= 1 else el+(wr-el)*(t-1)
        if sud or cha:
            ti = plano('Contorno plano', OUT); ro = v.to_track_quat('Z', 'Y').to_matrix(); b.tube([wr-v*.075, wr-v*.03, wr+v*.005], [.034, .033, .032], skin, wf, seg=12)
            b.tube([P_(t) for t in (0, .25, .5, .75, 1.)], [.070, .078, .076, .072, .068], msl, hom, seg=16); b.ell(el, (.0675,)*3, msl, wf, seg=18, rings=12)
            b.tube([P_(t) for t in (1., 1.2, 1.45, 1.70)], [.068, .073, .072, .054], msl, wf, seg=16, round_ends=(True, True)); b.tube([wr-v*.050, wr-v*.026], [.0465, .0455], msl, wf, seg=16, round_ends=(True, True)); b.ell(wr-v*.050, (.0520, .0520, .0050), ti, wf, rot=ro, seg=20, rings=6)
            if vr:
                b.tube([wr-v*.052, wr-v*.022], [.0485, .0475], tela('Canale', '#241A1E'), wf, seg=18, round_ends=(True, True))
                for q_ in (.046, .030): b.ell(wr-v*q_, (.0510, .0510, .0042), tela('Canale crema', '#FBEFD8'), wf, rot=ro, seg=20, rings=6)
            elif cha:
                e1 = v.cross(Vector((0, 1, 0))).normalized(); e2 = v.cross(e1); ac = plano('Contorno plano canale', '#000000')
                for j in range(18): h_ = e1*math.cos(2*pi*j/18)+e2*math.sin(2*pi*j/18); b.tube([wr-v*.047+h_*.0470, wr-v*.029+h_*.0462], [.0021]*2, ac, wf, seg=5)
        elif sp.get('sleeve') == 'long':
            b.tube([wr-v*.085, wr-v*.04, wr+v*.005], [.032, .031, .030], skin, wf, seg=12)
            b.tube([P_(t) for t in (0, .25, .5, .75, 1.)], [.064, .069, .066, .062, .058], msl, hom, seg=14); b.ell(el, (.0575,)*3, msl, wf, seg=16, rings=10)
            b.tube([P_(t) for t in (1., 1.2, 1.45, 1.66)], [.058, .056, .053, .050], msl, wf, seg=14, round_ends=(True, False))
            cu = tela('Puno '+base, mixh(base, '#0A3A40', .25)); b.tube([wr-v*.090, wr-v*.050], [.054, .054], cu, wf, seg=14, round_ends=(False, False))
        else:
            b.tube([P_(t) for t in (.3, .5, .75, 1.)], [.036, .036, .036, .0355], skin, wu, seg=14); b.ell(el, (.0350,)*3, skin, wf, seg=16, rings=10)
            b.tube([P_(t) for t in (1., 1.25, 1.5, 1.75, 2.)], [.0355, .0350, .0335, .0315, .0300], skin, wf, seg=14)
            b.tube([P_(t) for t in (0, .25, .5, .66)], [.062, .069, .070, .070], msl, hom, seg=14, round_ends=(True, False))
    # piernas
    legs = {}
    for S, s in (('L', 1), ('R', -1)):
        hp = Vector((s*.078, 0, H)); an = Vector((s*.085, 0, .065)); kn = (hp+an)/2+Vector((0, -.012, 0)); legs[S] = (hp, kn, an)
        ts = [.0, .3, .6, .85, 1.0, 1.15, 1.4, 1.7, 1.96]; pts = [hp+(kn-hp)*t if t <= 1 else kn+(an-kn)*(t-1) for t in ts]
        def wl(i, p, S=S, ts=ts):
            t = ts[i]
            if t < .2: return [('pelvis', .5), ('thigh.'+S, .5)]
            k = min(max((t-.82)/.36, 0), 1); return [('thigh.'+S, 1-k), ('shin.'+S, k)]
        if sp.get('long'): b.tube(pts, [.076, .076, .073, .070, .068, .066, .064, .064, .066], pants, wl, seg=14, round_ends=(True, False))
        else:
            b.tube(pts, [.043]*9, skin, wl, seg=12)
            if sp.get('cargo'):
                li = plano('Contorno plano', OUT); b.tube(pts[:7], [.080, .086, .088, .089, .090, .091, .090], pants, wl, seg=16, round_ends=(True, False)); w_ = [('thigh.'+S, 1.0)]; c_ = hp+(kn-hp)*.70+Vector((s*.074, -.030, 0)); m2 = tela('Bolsillo cargo', mixh(sp['pants'], '#FFFFFF', .07))
                b.box(c_, (.050, .078, .078), m2, w=w_); b.box(c_+Vector((s*.002, -.001, .036)), (.056, .086, .022), pants, w=w_); b.ell(c_+Vector((s*.012, -.043, .034)), (.007, .005, .007), plano('Boton cargo', '#B9AEB6'), w_, seg=8); b.ell(pts[6], (.0915, .0915, .0045), li, [('shin.'+S, 1.0)], seg=20, rings=6)
            elif not sp.get('skirt'): b.tube(pts[:6], [.078, .080, .079, .077, .076, .076], pants, wl, seg=14, round_ends=(True, False))
        fo = [('foot.'+S, 1.0)]; sc = sp.get('shoe', '#A9A0BE'); ms = tela('Zapato '+sc, sc); so = tela('Suela', '#EFE9F6')
        x = an.x
        if sp.get('bota'):   # zapatilla alta de dos colores con calcetin
            v1, ne, bl, ti = tela('Bota '+sp['bota'], sp['bota']), tela('Bota negra', '#2A2026'), tela('Bota blanca', '#FFFFFF'), plano('Contorno plano', OUT); u_ = (kn-an).normalized(); sh_ = [('shin.'+S, 1.0)]
            b.tube([an+u_*.050, an+u_*.075, an+u_*.100, an+u_*.122], [.052, .057, .053, .056], tela('Calcetin', '#F4EAF2'), sh_, seg=14)
            b.ell((x, -.040, .050), (.066, .110, .048), ne, fo, seg=16); b.ell((x, -.108, .046), (.062, .056, .042), bl, fo, seg=16); b.ell((x, .026, .066), (.060, .054, .058), v1, fo, seg=14)
            b.tube([(x, .008, .070), (x, .006, .110), (x, .004, .124)], [.056, .060, .063], v1, fo, seg=16, round_ends=(False, True)); b.tube([(x, -.052, .080), (x, -.058, .125), (x, -.064, .160)], [(.036, .013), (.036, .014), (.030, .012)], ne, fo, seg=10, ref=(1, 0, 0))
            for k_ in (1, -1): b.tube([(x+k_*.060, .030, .046), (x+k_*.066, -.012, .042), (x+k_*.066, -.050, .058)], [.017, .014, .006], v1, fo, seg=8)
            for j in range(4): b.tube([(x-.036, -.082+.018*j, .086+.013*j), (x, -.094+.018*j, .097+.013*j), (x+.036, -.082+.018*j, .086+.013*j)], [.0062]*3, bl, fo, seg=8)
            b.tube([(x, .066, .016), (x, .0, .016), (x, -.09, .016), (x, -.142, .016)], [(.060, .019), (.066, .019), (.070, .019), (.052, .018)], bl, fo, seg=12, ref=(1, 0, 0))
        else: b.ell((x, -.035, .046), (.058, .102, .042), ms, fo, seg=14); b.ell((x, .012, .062), (.047, .05, .045), ms, fo)
        None if sp.get('bota') else b.tube([(x, .058, .016), (x, .0, .016), (x, -.09, .016), (x, -.112, .016)], [(.050, .015), (.054, .015), (.060, .015), (.048, .014)], so, fo, seg=12, ref=(1, 0, 0))
        if sp.get('zapa'):
            for y in (-.03, -.055, -.08): b.box((x, y, .083+y*.10), (.05, .009, .010), so, w=fo)
    # manos: punos y manos abiertas (ejes: Y = eje de agarre, Z = dedos/arriba, X = palma)
    hb = {'puno': MB(), 'mano': MB()}
    for S, s in (('L', 1), ('R', -1)):
        w = [('hand.'+S, 1.0)]; W = arms[S][2]; q = hb['puno']
        for i in range(4): q.ell(W+Vector((0, -.039+.026*i, 0)), (.047, .0148, .056-.003*abs(i-1.3)), hand, w, seg=12, rings=8)
        for i in range(3): q.ell(W+Vector((0, -.026+.026*i, 0)), (.0445, .0035, .0530), plano('Linea dedos', OUT), w, seg=14, rings=8)
        q.ell(W+Vector((.012, 0, .047)), (.024, .040, .017), hand, w)
        q = hb['mano']; q.ell(W+Vector((0, 0, .030)), (.026, .046, .046), hand, w)
        for i, (y, l, an) in enumerate(((-.034, .046, .28), (.0, .056, .0), (.034, .050, -.28))):
            r = Matrix.Rotation(an, 3, 'X'); c = W+Vector((0, y, .068))+r@Vector((0, 0, l*.62)); q.ell(c, (.0165, .0165, l*.80), hand, w, rot=r, seg=10)
        r = Matrix.Rotation(-s*1.0, 3, 'X'); q.ell(W+Vector((0, s*.050, .040)), (.0165, .0165, .038), hand, w, rot=r, seg=10)
    # cabeza
    hm = rostro(('Rostro' if sp.get('face') != 'comic' else 'Rostro lila') if not sp.get('dim') else 'Rostro fila', *(() if not sp.get('dim') else ('#F3EAF8', '#DCCBEA', '#C3B0E0')))
    b.ell(C, (R0, R0*.97, R0), hm, hd, seg=32, rings=20)
    hs = sp.get('hair')
    if hs:
        hc = sp['hc']; m = tela('Pelo '+hc, hc, mixh(hc, '#140638', .35), mixh(hc, '#FFFFFF', .05), uvn=False); dark = hs[0] in ('puas', 'largo', 'corto') and hc < '#3'
        ml = plano('Mechon '+hc, mixh(hc, '#FFB070', .35) if dark is False else mixh(hc, '#B9A8E0', .35))
        ml2 = plano('Trazo '+hc, mixh(hc, '#1E0A55', .6)); pt = casco(b, hs[0], C, m, ml2 if hs[0] in ('chica', 'lateral') else ml)
        def spike(a, l, ln, r=.045, tilt=(0, 0, 0)):
            p = Vector(pt(a, l, R0*1.0)); d = ((p-Vector(C)).normalized()+Vector(tilt)).normalized(); side = Vector((.35, .30, 0)); b.tube([p, p+d*ln*.45, p+d*ln*.75+side*ln*.35, p+d*ln*.85+side*ln*.8], [(r*1.25, r*.75), (r*1.1, r*.6), (r*.7, r*.4), (r*.12, r*.1)], m, hd, seg=8)
        if 'puas' in hs:
            for a, l, n in ((-60, 60, .11), (-25, 62, .13), (12, 64, .14), (50, 60, .12), (90, 62, .11), (-95, 62, .11), (160, 66, .10), (-140, 64, .10), (0, 86, .12), (-68, 40, .08), (66, 40, .07)): spike(a, l, n)
        if 'copete' in hs:
            for a, l, n in ((-50, 52, .10), (-20, 54, .12), (15, 56, .12), (48, 52, .10), (0, 80, .10), (120, 60, .08), (-120, 60, .08)): spike(a, l, n, .042, (.25, -.15, .1))
        if 'rizos' in hs:
            rn = random.Random(4)
            for i in range(46):
                z = 1-1.15*(i+.5)/46; a = i*137.5 % 360-180; l = math.degrees(math.asin(z))
                if l > HL[hs[0]](a)+4: b.ell(pt(a, l, R0*1.09), (.047+.012*rn.random(),)*3, m, hd, seg=8, rings=6)
        if 'afro' in hs:
            for i in range(60):
                z = 1-1.4*(i+.5)/60; a = i*137.5 % 360-180; l = math.degrees(math.asin(z))
                if l > HL[hs[0]](a): b.ell(pt(a, l, R0*1.17), (.075,)*3, m, hd, seg=8, rings=6)
        if 'coleta' in hs:   # coleta alta de rizos, con liga y mechones sueltos a los lados
            rn = random.Random(7); X = lambda *q: (q[0], q[1], C[2]+q[2]); Q = [X(.04, .10, .30), X(.14, .15, .42), X(.29, .18, .42), X(.41, .20, .27), X(.45, .20, .06), X(.43, .18, -.14), X(.38, .16, -.27)]; Rq = [.07, .125, .150, .150, .130, .095, .045]
            b.tube(Q, Rq, m, hd, seg=14); lz = tela('Liga coleta', sp.get('liga', '#FF3D9A'))
            for i in range(74):
                u = rn.uniform(.10, 1)*(len(Q)-1); j = min(int(u), len(Q)-2); p = Vector(Q[j]).lerp(Vector(Q[j+1]), u-j); r_ = Rq[j]+(Rq[j+1]-Rq[j])*(u-j); d = Vector((rn.gauss(0, 1), rn.gauss(-.4, 1), rn.gauss(0, 1))).normalized(); b.ell(p+d*r_*.92, (rn.uniform(.040, .066),)*3, m, hd, seg=10, rings=7)
            b.ell(X(.055, .112, .325), (.118, .108, .052), lz, hd, rot=Matrix.Rotation(.55, 3, 'Y'), seg=20, rings=10)
            for s in (1, -1):
                for i in range(6): b.ell(X(s*(.262+.014*(i % 2)), -.10+.012*i, .06-.062*i), (.036-.002*i, .032, .038), m, hd, seg=10, rings=7)
            for i in range(9): a_ = -52+13*i; b.ell(pt(a_, HL['coleta'](a_)+7, R0*1.05), (.050, .032, .044), m, hd, seg=10, rings=7)
        if sp.get('aros'):
            for s in (1, -1): b.tube([(s*.292, -.045+.050*math.sin(t_), C[2]-.165+.055*math.cos(t_)) for t_ in np.linspace(0, 2*pi, 17)], [.0105]*17, tela('Aro', '#FFC52E'), hd, seg=8, ref=(1, 0, 0))
        if 'visera' in hs:   # gorra girada: abertura con cinta delante a la izquierda, visera hacia atras a la derecha, rizos por debajo
            gc = sp.get('gorra', '#8FD400'); mg = tela('Gorra '+gc, gc, mixh(gc, sp.get('gorra_s', '#1F5A00'), .55), mixh(gc, '#FFFFFF' if 'gorra_s' in sp else '#F6FF9A', .30)); mgo = plano('Gorra visera '+gc, mixh(gc, sp.get('gorra_s', '#3F7A00'), .48)); ti = plano('Contorno plano', OUT); ci = tela('Cinta gorra', '#4A434A'); RG = lambda l: R0*(1.17+.27*max(0., math.sin(math.radians(l)))**2.2)
            AO, LO = -24, 31   # centro de la abertura
            bor = lambda a: 25+11*math.cos(math.radians(a+15)); abre = lambda a: LO+22*math.sqrt(max(0, 1-((a-AO)/29)**2)) if abs(a-AO) < 29 else 0
            P = [[pt(a, l, RG(l)) for a, l in [(a, 89.5-(89.5-max(bor(a), abre(a)))*i/11) for a in [360*j/72-180 for j in range(72)]]] for i in range(12)]; P.append([pt(a, max(bor(a), abre(a))-.6, R0*1.10) for a in [360*j/72-180 for j in range(72)]]); b.grid(P, mg, hd)
            b.tube([pt(a, bor(a)+3.2, RG(bor(a))+.026) for a in np.linspace(AO-33, AO+31, 22)], [(.029, .010)]*22, ci, hd, seg=10, ref=(0, 0, 1))
            for a in np.linspace(AO-21, AO+21, 6): b.ell(pt(a, bor(a)+3.4, RG(bor(a))+.0365), (.0070, .0070, .0070), ti, hd, seg=8, rings=6)
            b.ell(pt(0, 90, RG(90)+.002), (.022, .022, .012), mg, hd, seg=14)
            for a0 in (35, 95, 155, -90, -150): b.tube([pt(a0, l, RG(l)+.0012) for l in np.linspace(88, bor(a0)+2, 14)], [.0032]*14, ti, hd, seg=6)
            av = math.radians(104); D_ = Vector((math.sin(av), -math.cos(av), 0)); T_ = Vector((math.cos(av), math.sin(av), 0)); c0 = Vector(C)+Vector((0, 0, .085))   # visera
            for dz, mt, k in ((.0, mg, 1.), (-.013, mgo, .97)):
                G_ = []
                for i in range(9):
                    u = i/8; fila = []
                    for j in range(17):
                        w_ = (j/16-.5)*2; an_ = w_*.92; r_ = R0*1.08+u*.240*k*max(.004, 1-abs(w_)**3.2)**.5; q = c0+D_*(r_*math.cos(an_*.80))+T_*(r_*math.sin(an_*.80)); q.z += dz-u*.110-.030*w_*w_-.62*r_*math.sin(an_*.80)*(.35+.65*u); fila.append(tuple(q))
                    G_.append(fila)
                b.grid(G_, mt, hd, closed=False)
                if dz == 0: b.tube([Vector(q)+Vector((0, -.004, .002)) for q in G_[8][1:16]], [.003+.0075*math.sin(pi*i_/14) for i_ in range(15)], tela('Canto visera', mixh(gc, '#F6FF9A', .45)), hd, seg=8)
            es = Vector(pt(36, bor(36)+9, RG(bor(36)+9)+.010)); n_ = (es-Vector(C)).normalized(); e1 = Vector((0, 0, 1)).cross(n_).normalized(); e2 = n_.cross(e1); ro_ = Matrix((e1, n_, e2)).transposed(); me_ = plano('Estrella gorra', '#FFCB1F')   # estrella de cuatro puntas
            for k_ in (.050, .036, .022):   # puntas que se afilan
                b.ell(es+n_*(.050-k_)*.12, (.62*(.066-k_)+.004, .010, k_*1.12+.010), me_, hd, rot=ro_, seg=16, rings=10); b.ell(es+n_*(.050-k_)*.12, (k_*1.0+.008, .010, .62*(.066-k_)+.004), me_, hd, rot=ro_, seg=16, rings=10)
            mp = pelo_comic('Pelo comic '+hc, hc, sp.get('hbri', '#A06B50'))
            def X(px, py, y):   # pelo corto: se recoge hacia la cabeza por los lados y por abajo
                px = 490-(490-px)*.86 if px < 330 else px; py = 470+(py-470)*.45 if py > 470 else py
                return Vector(((px-490)*.000954, y, C[2]+(420-py)*.000954))   # posicion medida sobre el dibujo del personaje
            def mechon(Q, rr, mt=None):   # mechon grueso: camino suave con radios
                Q = [Vector(q) for q in Q]; rr = [q*(.90 if q > .02 else 1) for q in rr]; n_ = 4*(len(Q)-1)+1; u = np.linspace(0, len(Q)-1, n_); P_ = []
                for t in u:
                    i_ = min(int(t), len(Q)-2); w_ = t-i_; a_, b_, c_, d_ = Q[max(0, i_-1)], Q[i_], Q[i_+1], Q[min(len(Q)-1, i_+2)]; P_.append(.5*(2*b_+(c_-a_)*w_+(2*a_-5*b_+4*c_-d_)*w_*w_+(3*b_-a_-3*c_+d_)*w_**3))
                R_ = [float(np.interp(t, range(len(rr)), rr)) for t in u]
                if rr[-1] < .02: b.tube(P_, R_, mt or mp, hd, seg=18); return   # punta afilada
                b.tube(P_, [q*(.80 if i_ < len(R_)-1 else .55) for i_, q in enumerate(R_)], mt or mp, hd, seg=18); e_ = rr[-1]; ax = (P_[-1]-P_[-4]).normalized(); b.ell(P_[-1]-ax*e_*.10, (e_*1.0, e_*1.0, e_*1.10), mt or mp, hd, rot=ax.to_track_quat('Z', 'Y').to_matrix(), seg=26, rings=16)
            k_ = .000954
            # lado izquierdo del dibujo: mechones grandes que caen hacia fuera
            for Q, rr in (([X(330, 290, -.02), X(285, 215, -.05), X(262, 150, -.05)], (.050, .080, .092)), ([X(270, 330, -.03), X(190, 290, -.05), X(130, 262, -.045)], (.050, .064, .074)), ([X(285, 330, -.12), X(235, 285, -.135), X(212, 252, -.130)], (.044, .055, .058)),
                ([X(265, 400, -.03), X(170, 395, -.045), X(105, 405, -.045), X(72, 372, -.055)], (.040, .054, .055, .012)), ([X(290, 385, -.115), X(235, 365, -.130), X(192, 360, -.125)], (.036, .052, .056)), ([X(262, 470, -.03), X(205, 478, -.055), X(160, 488, -.05)], (.036, .050, .053)),
                ([X(330, 330, -.165), X(290, 318, -.170), X(262, 318, -.160)], (.036, .048, .050)),
                # por la abertura de la gorra
                ([X(345, 225, -.120), X(355, 190, -.130), X(366, 163, -.130)], (.050, .066, .072)), ([X(455, 225, -.150), X(452, 190, -.165), X(450, 172, -.165)], (.046, .054, .056)), ([X(405, 225, -.130), X(408, 190, -.130), X(410, 170, -.120)], (.046, .054, .056)),
                # mechon de la frente, con la punta vuelta
                ([X(338, 235, -.215), X(338, 270, -.215), X(356, 300, -.222), X(390, 306, -.238), X(414, 284, -.246)], (.036, .040, .036, .022, .005)),
                # lado derecho: melena ondulada bajo la gorra
                ([X(600, 238, -.200), X(618, 262, -.212), X(640, 272, -.205)], (.024, .030, .028)), ([X(650, 262, -.185), X(676, 300, -.185), X(690, 335, -.165)], (.034, .046, .046)), ([X(700, 325, -.13), X(728, 375, -.125), X(722, 408, -.125)], (.042, .056, .046)), ([X(752, 390, -.06), X(772, 440, -.06), X(770, 490, -.05)], (.050, .056, .042)),
                # nuca y costados
                ([X(700, 380, .05), X(765, 430, .06), X(760, 500, .06)], (.055, .066, .052)), ([X(640, 420, .17), X(690, 470, .17), X(690, 545, .15)], (.060, .072, .054)), ([X(540, 420, .21), X(560, 490, .23), X(555, 560, .20)], (.062, .074, .056)), ([X(430, 420, .22), X(420, 490, .23), X(425, 570, .20)], (.062, .076, .056)), ([X(330, 400, .18), X(290, 470, .19), X(300, 550, .16)], (.062, .074, .054)),
                ([X(300, 370, .12), X(215, 400, .13), X(185, 450, .11)], (.060, .076, .066)), ([X(320, 280, .10), X(225, 270, .11), X(165, 305, .09)], (.060, .080, .078))): mechon(Q, rr)
        if 'cola' in hs: b.tube([(.02, .22, C[2]+.13), (.02, .31, C[2]+.08), (.02, .33, C[2]-.06), (.02, .29, C[2]-.18)], [.035, .055, .05, .015], m, hd, seg=10)
        def trenza(x, y, z0, n):
            tie = tela('Liga', '#3FB79A')
            for i in range(n):
                z = z0-.043*i; k = 1-.022*i
                for s in (1, -1): b.ell((x+s*.020, y-.012*(i % 2), z-(.02 if s > 0 else 0)), (.034*k, .030*k, .0175*k), m, hd, rot=Matrix.Rotation(s*.75, 3, 'Y'), seg=10, rings=6)
            b.tube([(x, y-.004, z0+.01), (x, y-.004, z0-.043*n)], [(.036, .026), (.030, .022)], plano('Trazo trenza', mixh(hc, '#1E0A55', .75)), hd, seg=10, ref=(1, 0, 0))
            z = z0-.043*n; b.ell((x, y, z), (.030, .028, .014), tie, hd)
            for s in (-1, 0, 1): b.ell((x+s*.014, y, z-.035), (.013, .014, .034), m, hd, rot=Matrix.Rotation(-s*.3, 3, 'Y'), seg=8, rings=6)
        if 'trenzas' in hs:
            for s in (1, -1): trenza(s*.262, .015, C[2]-.115, 8)
        if 'trenza' in hs: trenza(.0, .27, C[2]-.10, 6); trenza(-.20, .12, C[2]-.12, 4)
        if 'gorra' in hs:
            mg = tela('Gorra', '#7C4FB8'); P = [[pt(360*j/32-180, l, R0*1.12) for j in range(32)] for l in (89, 78, 64, 50, 38, 28, 22)]; b.grid(P, mg, hd)
            b.ell((0, -.27, C[2]+.105), (.17, .15, .020), mg, hd, rot=Matrix.Rotation(.12, 3, 'X'), seg=16); b.ell((0, 0, C[2]+.285), (.02, .02, .015), mg, hd)
        if 'mono' in hs: b.ell((0, .10, C[2]+.27), (.075, .07, .065), m, hd)
    if (hs and 'visera' not in hs) or sp.get('orejas'):
        me = tela('Oreja', '#F3E4F6', '#CDBCE2', '#FBF3FC', uvn=False); mi = plano('Oreja interior', '#E3C7E8')
        for s in (1, -1): b.ell((s*.268, .012, C[2]-.045), (.026, .044, .058), me, hd, rot=Matrix.Rotation(s*.12, 3, 'Y')); b.ell((s*.287, .004, C[2]-.045), (.012, .024, .036), mi, hd)
    body = b.obj(name+' malla', col); objs = [body]
    pu = hb['puno'].obj(name+' punos', col); ma = hb['mano'].obj(name+' manos abiertas', col); objs += [pu, ma]
    for o in objs:
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    if sp.get('rayo'):   # rayo amarillo de la camiseta (malla aparte, sigue la curva del pecho)
        q = np.array([(560, 687), (637, 671), (583, 744), (640, 737), (510, 882), (553, 778), (502, 786), (560, 687)], float); q = np.stack([(q[:, 0]-565)*.00132, H-.07+(980-q[:, 1])*.00132], 1)
        bd = np.concatenate([q[i]+(q[i+1]-q[i])*np.linspace(0, 1, 500)[:, None] for i in range(7)]); rb = MB()
        if sud: q = np.stack([.100+(q[:, 0]-q[:, 0].mean())*.42, H+.262+(q[:, 1]-q[:, 1].mean())*.42], 1); bd = np.concatenate([q[i]+(q[i+1]-q[i])*np.linspace(0, 1, 500)[:, None] for i in range(7)])
        fy = lambda x, z: -dep*max(.86, float(np.interp(z, zs, ws)))*max(0, 1-(abs(x)/(wb*float(np.interp(z, zs, ws))))**2.5)**.425
        for r_, off, mt in ((.0046 if sud else .0075, .0035, plano('Contorno rayo', OUT)), (.0010, .0085, tela('Rayo', '#FFC20E', '#F2A900', '#FFD23C', uvn=False))):
            Z = np.linspace(bd[:, 1].min()-r_*.9, bd[:, 1].max()+r_*.9, 64); G_ = []
            for z in Z:
                d2 = r_**2-(bd[:, 1]-z)**2; ok = d2 > 0
                if ok.sum() == 0: d2 = -np.abs(bd[:, 1]-z); ok = d2 >= np.sort(d2)[-2]; ex_ = 0
                else: ex_ = np.sqrt(d2[ok])
                a_, c_ = (bd[ok, 0]-ex_).min(), (bd[ok, 0]+ex_).max(); G_.append([(x, fy(x, z)-off, z) for x in np.linspace(a_, c_, 9)])
            rb.grid(G_, mt, lambda i, p: wt(p[2]), closed=False)
        rayo = rb.obj(name+' rayo', col); 
    else: rayo = None
    # rasgos
    eye = plano('Ojo', '#210062'); wh = plano('Brillo ojo', '#FFFFFF'); iris = plano('Iris', '#4A22A8'); ch = plano('Rubor', '#FAC3D8'); br = plano('Ceja', '#1C0850'); tg = plano('Lengua', '#C93A78'); pe = plano('Peca', '#F08FA8')
    ma_ = {'o': eye, 'w': wh, 'i': iris, 'c': ch, 'b': br, 't': tg, 'p': pe, 'z': plano('Ojera', '#A78FCB')}; F = []; fs = sp.get('face', 'boy')
    ex, ey, rx, ry = {'azul': (.425, -.125, .215, .275), 'chica': (.385, -.10, .20, .315)}.get(fs, (.415, -.05, .175, .24))
    if fs == 'comic': F += cara_comic(sp, ma_)
    for s in (-1, 1) if fs != 'comic' else ():
        x = s*ex
        def arc(cx=x, k=rx*1.0): return s_str([(cx-k, ey-.02), (cx, ey-.02-.115), (cx+k, ey-.02)], .050)
        if sp.get('ojeras'): F.append((s_str([(x-.19, ey-ry-.045), (x, ey-ry-.115), (x+.19, ey-ry-.045)], .050), 'z', .006, {})); F.append((s_str([(x-.12, ey-ry-.135), (x, ey-ry-.180), (x+.12, ey-ry-.135)], .034), 'z', .006, {}))
        F.append((s_ell(x, ey, rx, ry), 'o', .010, {'half': s_ell(x, ey-.05, rx, ry*.66), 'closed': arc(), 'slit': s_ell(x, ey-.10, rx*.95, ry*.26)}))
        nl = lambda c: {'closed': s_nil(c), 'slit': s_nil(c)}
        if fs == 'chica': F.append((s_ell(x, ey-ry*.42, rx*.72, ry*.42), 'i', .014, nl((x, ey))))
        a = (x-rx*.18, ey+ry*.40); c = (x+rx*.32, ey-ry*.45); big = 1.35 if fs == 'chica' else 1
        F.append((s_ell(*a, rx*.32*big, ry*.24*big), 'w', .022, {**nl(a), 'half': s_ell(a[0], a[1]-.09, rx*.28*big, ry*.18*big)}))
        F.append((s_ell(*c, rx*.17*big, ry*.12*big), 'w', .022, nl(c)))
        if fs == 'chica':
            c = (x-rx*.15, ey-ry*.62); F.append((s_ell(*c, rx*.12, ry*.09), 'w', .022, nl(c)))
        if fs in ('azul', 'chica') and fs == 'azul': F.append((s_str([(x+rx*.55, ey+ry*.72), (x+rx*.95, ey+ry*.62)], .055), 'o', .011, nl((x, ey))))
        if fs in ('chica', 'mujer') or sp.get('pestanas'):
            for q, (dx, dy) in enumerate(((.10, .13), (.15, .07), (.15, .0))):
                p0 = (x+s*rx*(.62+.14*q), ey+ry*(.72-.26*q)); p1 = (p0[0]+s*dx*.95, p0[1]+dy)
                c0 = (x+s*rx*(.7+.12*q), ey-.05-.01*q); c1 = (c0[0]+s*.09, c0[1]-.05+.02*q)
                F.append((s_str([p0, p1], .036), 'o', .012, {'closed': s_str([c0, c1], .03), 'slit': s_str([c0, c1], .03)}))
        if fs == 'chica' or sp.get('rubor'):
            F.append((s_ell(s*.60, -.42, .13, .075), 'c', .008, {}))
            for d in (-.05, .02, .08): F.append((s_ell(s*(.60+d), -.42+(.02 if d else -.03), .013, .013), 'p', .014, {}))
        # cejas
        if fs == 'azul':
            if s < 0: F.append((s_str([(-.68, .165), (-.42, .205), (-.13, .19)], .085), 'b', .016, {'angry': s_str([(-.68, .21), (-.42, .21), (-.13, .14)], .085), 'susto': s_str([(-.68, .22), (-.44, .34), (-.17, .40)], .08)}))
            else: F.append((s_str([(.17, .17), (.28, .27), (.42, .375), (.53, .385), (.62, .33), (.66, .285)], .085), 'b', .016, {'angry': s_str([(.15, .125), (.27, .24), (.42, .355), (.53, .375), (.62, .325), (.66, .285)], .085), 'susto': s_str([(.17, .40), (.27, .385), (.40, .35), (.52, .30), (.62, .245), (.68, .21)], .08)}))
        elif fs == 'chica': F.append((s_str([(s*.16, .30), (s*.36, .40), (s*.58, .33)], .068), 'b', .016, {'angry': s_str([(s*.14, .24), (s*.36, .33), (s*.58, .33)], .068), 'closed': s_str([(s*.16, .33), (s*.36, .43), (s*.58, .36)], .068)}))
        elif fs == 'rojo': F.append((s_str([(s*.12, .235), (s*.38, .33), (s*.64, .36)], .105), 'b', .016, {'angry': s_str([(s*.11, .16), (s*.38, .29), (s*.64, .37)], .11), 'susto': s_str([(s*.13, .40), (s*.38, .40), (s*.62, .31)], .10)}))
        else: F.append((s_str([(s*.15, .25), (s*.36, .31), (s*.58, .29)], .062), 'b', .016, {'angry': s_str([(s*.12, .19), (s*.36, .27), (s*.60, .33)], .075), 'susto': s_str([(s*.14, .38), (s*.36, .37), (s*.58, .28)], .062)}))
    mx = 0.0; my = -.50 if fs in ('azul', 'chica') else -.46
    if fs == 'azul': sm_ = s_str([(-.18, -.505), (-.06, -.575), (.07, -.56), (.17, -.485), (.19, -.42)], .072); fl = s_str([(-.12, -.52), (0, -.525), (.13, -.51)], .068)
    elif fs == 'chica': sm_ = s_mou(0, -.50, .19, .055, .13); fl = s_str([(-.10, -.52), (0, -.54), (.10, -.52)], .06)
    else: sm_ = s_str([(-.14, my), (0, my-.055), (.14, my+.01)], .058); fl = s_str([(-.10, my-.02), (0, my-.015), (.10, my-.02)], .058)
    op = s_mou(0, my-.0, .165, .05, .27); fr = s_mou(.02, my-.10, .105, -.05, -.06)
    if fs != 'comic': F.append((sm_, 'o', .013, {'open': op, 'susto': s_ell(.0, my-.10, .085, .12), 'flat': fl, 'frown': s_str([(-.10, my-.09), (0, my-.02), (.10, my-.09)], .085)}))
    if fs != 'comic': F.append((s_nil((0, my-.1)), 't', .020, {'open': s_ell(.01, my-.17, .062, .052)}))
    ma_['v'] = plano('Curita', '#F3B98C'); ma_['x'] = plano('Curita gasa', '#FFE3C4')
    if fs == 'rojo':
        F.append((s_str([(.42, -.44), (.72, -.31)], .155), 'o', .012, {})); F.append((s_str([(.44, -.43), (.70, -.32)], .115), 'v', .016, {})); F.append((s_ell(.57, -.375, .05, .05), 'x', .02, {}))
    if sp.get('pecas') and fs != 'comic':
        for s in (-1, 1):
            for dx, dy in ((0, 0), (.07, .03), (.03, -.05)): F.append((s_ell(s*(.50+dx), -.33+dy, .014, .014), 'p', .012, {}))
    if sp.get('gafas'):
        for s in (-1, 1): F.append((s_str([(s*.415+.24*math.cos(t), -.06+.26*math.sin(t)) for t in np.linspace(0, 2*pi, 15)], .035), 'b', .03, {}))
        F.append((s_str([(-.17, -.02), (.17, -.02)], .035), 'b', .03, {}))
    keys = ['half', 'closed', 'slit', 'open', 'flat', 'frown', 'angry', 'susto', 'pena', 'lagr']
    fc = cara(name+' cara', col, F, keys, C, R0, ma_); fc.scale = (1, 1, 1)
    # ---------------- armature
    ad = bpy.data.armatures.new(name+' rig'); ar = bpy.data.objects.new(name+' rig', ad); col.objects.link(ar); bpy.context.view_layer.objects.active = ar
    ar.show_in_front = True; bpy.ops.object.mode_set(mode='EDIT'); eb = ad.edit_bones
    def bo(n, h, t, p=None, deform=True):
        e = eb.new(n); e.head = h; e.tail = t; e.roll = 0; e.use_deform = deform
        if p: e.parent = eb[p]
        return e
    Yv = Vector((0, .1, 0)); bo('root', (0, 0, 0), Yv, None, False)
    for n, a, z, p in (('pelvis', H, H+.1, 'root'), ('spine', H+.1, H+.22, 'pelvis'), ('chest', H+.22, H+.4, 'spine'), ('neck', H+.4, H+.5, 'chest'), ('head', H+.5, H+.95, 'neck')): bo(n, (0, 0, a), (0, 0, z), p)
    bo('head_ctrl', (0, 0, H+.5), (0, 0, H+.8), 'root', False)
    for S, s in (('L', 1), ('R', -1)):
        sh, el, wr = arms[S]; hp, kn, an = legs[S]
        bo('clav.'+S, (s*.03, 0, H+.38), sh, 'chest'); bo('uparm.'+S, sh, el, 'clav.'+S); bo('fore.'+S, el, wr, 'uparm.'+S); bo('hand.'+S, wr, wr+Yv*.6, 'fore.'+S)
        bo('thigh.'+S, hp, kn, 'pelvis'); bo('shin.'+S, kn, an, 'thigh.'+S); bo('foot.'+S, an, an+Yv*.6, 'shin.'+S)
        bo('hand_ik.'+S, wr, wr+Yv, 'root', False); bo('foot_ik.'+S, an, an+Yv, 'root', False)
        bo('codo.'+S, el+Vector((0, .5, 0)), el+Vector((0, .6, 0)), 'root', False); bo('rodilla.'+S, kn+Vector((0, -.6, 0)), kn+Vector((0, -.5, 0)), 'root', False)
    bpy.ops.object.mode_set(mode='OBJECT')
    def pole_angle(bb, tip, pole):
        n = (tip-bb.head_local).cross(pole-bb.head_local); ax = bb.tail_local-bb.head_local; pr = n.cross(ax); x = bb.x_axis
        a = x.angle(pr); return -a if x.cross(pr).angle(ax) < 1 else a
    for q in ar.pose.bones: q.rotation_mode = 'QUATERNION' if q.name.startswith('hand_ik') else 'ZXY'
    for S in 'LR':
        for base_, tip, ik, po in (('uparm.', 'fore.', 'hand_ik.', 'codo.'), ('thigh.', 'shin.', 'foot_ik.', 'rodilla.')):
            c = ar.pose.bones[tip+S].constraints.new('IK'); c.target = ar; c.subtarget = ik+S; c.pole_target = ar; c.pole_subtarget = po+S; c.chain_count = 2; c.use_stretch = False
            B = ad.bones; c.pole_angle = pole_angle(B[base_+S], B[tip+S].tail_local, B[po+S].head_local)
        for a, k in (('hand.', 'hand_ik.'), ('foot.', 'foot_ik.')):
            c = ar.pose.bones[a+S].constraints.new('COPY_ROTATION'); c.target = ar; c.subtarget = k+S
    c = ar.pose.bones['head'].constraints.new('COPY_ROTATION'); c.target = ar; c.subtarget = 'head_ctrl'
    ar.data.display_type = 'STICK'
    if rayo: rayo.parent = ar; md = rayo.modifiers.new('Armature', 'ARMATURE'); md.object = ar; md.use_deform_preserve_volume = True
    for o in objs+[fc]:
        o.parent = ar; md = o.modifiers.new('Armature', 'ARMATURE'); md.object = ar; md.use_deform_preserve_volume = True
        if o is not fc:
            if sub: ss = o.modifiers.new('Subdivision', 'SUBSURF'); ss.levels = ss.render_levels = sub
            gm = o.modifiers.new('Contorno', 'NODES'); gm.node_group = G
    # forma correctiva en el codo: engorda la manga cuando el antebrazo se dobla (driver por angulo)
    body.shape_key_add(name='Basis')
    for S in 'LR':
        k = body.shape_key_add(name='codo_'+S); el = arms[S][1]
        for v in body.data.vertices:
            d = 9   # el codo rigido ya no necesita correccion
            if d < .13: k.data[v.index].co = v.co+(v.co-el).normalized()*.010*(1-d/.13)
        k.value = .0; dr = k.driver_add('value').driver; dr.type = 'SCRIPTED'; va = dr.variables.new(); va.name = 'a'; va.type = 'ROTATION_DIFF'
        va.targets[0].id = ar; va.targets[0].bone_target = 'uparm.'+S; va.targets[1].id = ar; va.targets[1].bone_target = 'fore.'+S; dr.expression = 'min(1,max(0,a/1.6))'
    p_ = Pers(name, ar, body, pu, ma, fc, H, arms, legs); p_.rayo = rayo; return p_

class Pers:
    def __init__(s, name, ar, body, pu, ma, fc, H, arms, legs):
        s.name = name; s.ar = ar; s.body = body; s.pu = pu; s.ma = ma; s.fc = fc; s.H = H; s.arms = arms; s.legs = legs; s.shown = {}
        s.st = {}
    # --- control
    def visible(s, f, on):
        for o in (s.body, s.pu, s.ma, s.fc)+((s.rayo,) if getattr(s, 'rayo', None) else ()):
            o.hide_render = o.hide_viewport = not on; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
        s.on = on
    def start(s, f, loc, rz):
        """loc = suelo (x,y); rz = giro en grados (0 mira a -Y)."""
        s.ar.location = (loc[0], loc[1], 0); s.ar.rotation_euler = (0, 0, math.radians(rz)); s.ar.keyframe_insert('location', frame=f); s.ar.keyframe_insert('rotation_euler', frame=f)
        s.M = Matrix.Translation((loc[0], loc[1], 0))@Matrix.Rotation(math.radians(rz), 4, 'Z'); s.rz = rz; s.visible(f, True)
        s.st = dict(pel=(0, 0, 0), pelr=(0, 0, 0), spine=(0, 0, 0), chest=(0, 0, 0), head=(0, 0, 0), fL=(0, 0, 0), fR=(0, 0, 0), eL=(0, 0, 0), eR=(0, 0, 0), abierta=0)
        for S, k in (('L', 1), ('R', -1)): s.st['h'+S] = ((k*.245, -.03, s.H-.02), (.9, k*.5, 0), (0, 0, 1))
        for k in s.fc.data.shape_keys.key_blocks[1:]: s.st['k_'+k.name] = 0.0
        s.qprev = {}
    def loc(s, W): return s.M.inverted()@Vector(W)
    def dir(s, D): return s.M.to_3x3().inverted()@Vector(D)
    def key(s, f, **d):
        s.st.update(d); st = s.st; pb = s.ar.pose.bones
        def up(n, r=None, l=None):
            if l is not None: pb[n].location = (l[0], l[2], -l[1]); pb[n].keyframe_insert('location', frame=f)
            if r is not None: pb[n].rotation_euler = eul(*r); pb[n].keyframe_insert('rotation_euler', frame=f)
        up('pelvis', st['pelr'], st['pel']); up('spine', st['spine']); up('chest', st['chest']); up('head_ctrl', st['head'])
        for S in 'LR':
            p, y, z = st['h'+S]; b = pb['hand_ik.'+S]; b.location = Vector(p)-s.arms[S][2]; b.keyframe_insert('location', frame=f)
            y = Vector(y).normalized(); z = Vector(z); z = (z-y*z.dot(y)).normalized(); x = y.cross(z); q = Matrix((x, y, z)).transposed().to_quaternion()
            if S in s.qprev and q.dot(s.qprev[S]) < 0: q.negate()
            s.qprev[S] = q; b.rotation_quaternion = q; b.keyframe_insert('rotation_quaternion', frame=f)
            pb['foot_ik.'+S].location = st['f'+S]; pb['foot_ik.'+S].keyframe_insert('location', frame=f)
            pb['codo.'+S].location = st['e'+S]; pb['codo.'+S].keyframe_insert('location', frame=f)
        for o, v in ((s.pu, not st['abierta']), (s.ma, bool(st['abierta']))):
            o.hide_render = o.hide_viewport = not v; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
        s.cara(f, **{k[2:]: v for k, v in st.items() if k.startswith('k_')})
    def cara(s, f, **d):
        for k, v in d.items():
            s.st['k_'+k] = v; b = s.fc.data.shape_keys.key_blocks[k]; b.value = v; b.keyframe_insert('value', frame=f)
