"""Reparto de la historia larga: cada personaje se construye suelto para renderizar sus ciclos."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'juego-cuerda'))
import base; base.OUT = '#220A78'
from base import *
def _cam(t):   # normal vista desde la camara: x derecha, y arriba
    v = t.n('ShaderNodeVectorTransform', {0: t.n('ShaderNodeNewGeometry').outputs['Normal']}, vector_type='NORMAL', convert_from='WORLD', convert_to='CAMERA'); s = t.sep(v.outputs[0])
    return s, t.m('SQRT', t.m('ADD', t.m('MULTIPLY', s[0], s[0]), t.m('MULTIPLY', s[1], s[1])))
def tela(name, base_, shade=None, light=None, stripe=None, uvn=True):
    """tela pintada: luz arriba a la izquierda, degradado suave hacia el borde derecho y abajo, y sombra proyectada neta."""
    if name in MATS: return MATS[name]
    m, t = newmat(name); piel = name.startswith(('Piel', 'Mano', 'Oreja')); c = lin(base_)
    if stripe:
        U = t.sep(t.n('ShaderNodeUVMap', uv_map='UV').outputs[0]); w = None
        for u0, hw, v0, v1 in stripe[1]:
            k = t.m('MULTIPLY', t.m('LESS_THAN', t.m('ABSOLUTE', t.m('SUBTRACT', U[0], u0)), hw), t.m('MULTIPLY', t.m('GREATER_THAN', U[1], v0), t.m('LESS_THAN', U[1], v1))); w = k if w is None else t.m('MAXIMUM', w, k)
        c = t.mix(w, c, lin(stripe[0]))
    s, r = _cam(t); so = lin(('#C3AFE0' if 'lila' not in name else '#CFBFEA') if piel else '#5B4A9C'); cl = lin('#FFFFFF')
    d = t.m('ADD', t.m('MULTIPLY', s[0], .62), t.m('MULTIPLY', s[1], -.78))          # 1 = abajo a la derecha
    lu = t.m('MULTIPLY', t.ss(d, -.15, -.85), .022 if not piel else .35); c = t.mix(lu, c, cl)
    c = t.mix(t.m('MULTIPLY', t.ss(d, .02, .98), .62 if not piel else .72), c, t.mix(1.0, c, so, 'MULTIPLY'))
    c = t.mix(t.m('MULTIPLY', t.ss(r, .72, 1.0), .34), c, t.mix(1.0, c, so, 'MULTIPLY'))
    k = t.m('SUBTRACT', 1.0, t.ss(t.toon(), .10, .34)); c = t.mix(t.m('MULTIPLY', k, .66 if not piel else .80), c, t.mix(1.0, c, so, 'MULTIPLY'))
    t.emit(c); return m
def rostro(name, *a):
    """cara blanca con degradado lila, media luna arriba a la izquierda con filo claro."""
    if name in MATS: return MATS[name]
    lin = globals()['_lin'] if 'lila' in name and '_lin' in globals() else globals()['lin']
    m, t = newmat(name); s, r = _cam(t); dx = t.m('ADD', s[0], .12); dy = t.m('SUBTRACT', s[1], .22); q = t.m('SQRT', t.m('ADD', t.m('MULTIPLY', dx, dx), t.m('MULTIPLY', dy, dy)))
    c = t.mix(t.ss(q, .22, .80), lin('#FFFEFF'), lin('#F1E3F4' if 'lila' not in name else '#F8F2FB')); c = t.mix(t.ss(q, .70, 1.18), c, lin('#CDB9E3'))
    d = t.m('ADD', t.m('MULTIPLY', s[0], -.82), t.m('MULTIPLY', s[1], .57)); e = t.m('SQRT', t.m('ADD', t.m('POWER', t.m('SUBTRACT', s[0], .115), 2.0), t.m('POWER', t.m('ADD', s[1], .085), 2.0)))
    lun = t.m('MULTIPLY', t.ss(e, .925, .945), t.ss(d, .20, .45)); c = t.mix(lun, c, lin('#C3ADE1'))
    c = t.mix(t.m('MULTIPLY', t.ss(r, .955, .97), t.ss(d, .45, .7)), c, lin('#E9DDF5')); t.emit(c); return m
E2 = os.environ.get('ESTILO') == '2'   # segundo acabado: piel calida, sombra rosada y tinta mas gruesa
if E2:
    _lin = lin; _cal = {'#F1E3F4': '#FBEFE6', '#CDB9E3': '#E3C3BE', '#C3ADE1': '#CDABC0', '#E9DDF5': '#F7E6DC', '#C3AFE0': '#D9B6B4', '#5B4A9C': '#4A3C84', '#F1E8F8': '#FFF3E8', '#C9BAE2': '#E9CDC0', '#FBF6FD': '#FFFBF4', '#F3E4F6': '#FFEFE4', '#CDBCE2': '#E9CDC0', '#F6F0FB': '#FFF5EA', '#CDBFE6': '#E9CDC0', '#FFFDFF': '#FFFCF6', '#E4D8F2': '#FBEDE0', '#BFB0DD': '#DDBBB0', '#F1E9F8': '#FFF8F0'}
    lin = lambda c: _lin(_cal.get(c, c))
def pelo_comic(name, base_, bri):
    """pelo de tebeo: color plano, media luna de brillo arriba a la izquierda y sombra neta abajo a la derecha en cada mechon."""
    if name in MATS: return MATS[name]
    m, t = newmat(name); s, r = _cam(t); d = t.m('ADD', t.m('MULTIPLY', s[0], -.70), t.m('MULTIPLY', s[1], .714)); c = lin(base_)
    c = t.mix(t.ss(d, -.22, -.30), c, lin('#120A0D')); e = t.m('SQRT', t.m('ADD', t.m('POWER', t.m('SUBTRACT', s[0], .20), 2.0), t.m('POWER', t.m('ADD', s[1], .20), 2.0)))
    c = t.mix(t.m('MULTIPLY', t.ss(e, .93, .97), t.ss(d, .35, .60)), c, lin(bri)); k = t.m('SUBTRACT', 1.0, t.ss(t.toon(), .10, .34)); c = t.mix(t.m('MULTIPLY', k, .45), c, lin('#120A0D')); t.emit(c); return m
base.tela, base.rostro = tela, rostro
import personajes; personajes.OUT = base.OUT
personajes.tela, personajes.rostro, personajes.pelo_comic = tela, rostro, pelo_comic
from personajes import personaje
HEROE = dict(H=.46, shirt=('#0A39CD', '#062DA5', '#0D41DA'), pants='#1B1F55', long=1, face='azul', shoe='#1D5FC4', zapa=1, w=(.185, 0), low=.02, blanca=1, rayo=1)
# esc = estatura relativa en pantalla (la usa el montaje)
E = {
 'heroe': (HEROE, 1.0),
 'lina': (dict(shirt='#F2B632', pants='#5B3FA6', long=1, hair=['lateral', 'trenzas'], hc='#5A2A18', face='chica', stripe=[(5, 7, '#FFF3D0')], shoe='#D9577B', pecas=0), .97),
 'max': (dict(shirt='#CF3A28', pants='#2B2B52', hair=['puas', 'puas'], hc='#1B1526', stripe=[(5, 7, '#F2CF9A')], face='rojo'), 1.05),
 'theo': (dict(shirt='#2F9A4C', pants='#42281C', hair=['corto', 'copete'], hc='#E2521A', stripe=[(5, 7, '#D8F0D8')], pecas=1, shoe='#3FC45A'), 1.0),
 'maman': (dict(H=.62, shirt='#E0607E', pants='#3D5C96', long=1, hair=['largo'], hc='#7A3B1E', face='mujer', sleeve='long', collar='#FFE3EA'), 1.28),
 'papa': (dict(H=.64, shirt='#3F8F8A', pants='#4A3326', long=1, hair=['corto'], hc='#2A1A14', sleeve='long', gafas=1), 1.34),
 'gardien': (dict(H=.60, shirt='#5E7F9E', pants='#33405E', long=1, hair=['gorra', 'gorra'], hc='#8D8794', sleeve='long'), 1.27),
 'directeur': (dict(H=.64, shirt='#5A3B7A', pants='#2C2C48', long=1, hair=['corto'], hc='#9A8FA8', sleeve='long', gafas=1, collar='#FFFFFF', zip=1), 1.34),
 'rose': (dict(H=.50, shirt='#B48AD0', pants='#6A4F8E', skirt=1, hair=['largo', 'mono'], hc='#D9D2E4', face='mujer', sleeve='long', gafas=1, collar='#FFF3D0', rubor=1), 1.08),
 'frere': (dict(H=.42, shirt='#E9DFC8', pants='#7A5A3C', hair=['corto'], hc='#8A5A30', pecas=1, bandas=()), .84),
 'chauffeur': (dict(H=.60, shirt='#F08A3C', pants='#33405E', long=1, hair=['corto', 'rizos'], hc='#33202A', sleeve='long'), 1.27),
 'speaker': (dict(H=.60, shirt='#E8475E', pants='#FFFFFF', long=1, hair=['corto', 'copete'], hc='#DDA23A', sleeve='long', gafas=1), 1.25),
 'num': (dict(shirt='#F1EAFA', pants='#8E3B4A', hair=['lateral', 'cola'], hc='#2B1A3A', face='mujer', stripe=[(5, 7, '#D9577B')]), .98),
}
col_ = ['#4FA0C8', '#D9A227', '#8E63C0', '#5AA85A', '#D8748F', '#E08A3C', '#2F9A9C', '#A9BC3A']
pel_ = [(['corto'], '#4A2E1E'), (['largo'], '#1B1526'), (['corto', 'copete'], '#DDA23A'), (['corto', 'rizos'], '#D29A34'), (['lateral', 'cola'], '#6E371D'), (['corto', 'afro'], '#33202A'), (['puas', 'puas'], '#33303F'), (['largo'], '#C0561E')]
for i in range(8):
    hh, hc = pel_[i]; E['gente%d' % i] = (dict(shirt=col_[i], pants=['#2C2C48', '#4A3326', '#3D5C96'][i % 3], hair=hh, hc=hc, face='mujer' if hh[0] in ('largo', 'lateral') else 'boy', stripe=[(5, 7, '#F2E6DC')] if i % 3 == 0 else None), .94+.04*(i % 4))
def escena_vacia():
    bpy.ops.wm.read_factory_settings(use_empty=True); base.MATS.clear(); sc = bpy.context.scene; c = bpy.data.collections.new('Actor'); sc.collection.children.link(c); return sc, c
if E2:   # el publico tambien con sudadera y mochila
    for i_, (k_, v_) in enumerate(E.items()):
        if k_.startswith('gente'): v_[0].update(sudadera=['#FFF1DC', '#D8FFF8', '#FFE3EA'][i_ % 3], long=1, stripe=None); i_ % 2 and v_[0].update(mochila=['#6A3FA0', '#D9577B', '#2F9A9C', '#C8302E'][i_//2 % 4])
    HEROE.clear(); HEROE.update(H=.46, shirt=('#0B3BD6', '#062DA5', '#0F46E4'), chaqueta='#252C60', pants='#20265A', long=1, face='azul', shoe='#1F66D0', zapa=1, w=(.172, 0), low=.02, blanca=1, rayo=1)   # chaqueta marino abierta, camiseta azul con el rayo
