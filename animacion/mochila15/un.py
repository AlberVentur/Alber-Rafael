"""Lenguaje corto para escribir la historia (ver historia.py): junta tomas en frases de voz y parrafos."""
T, PAR, _e = [], [], dict(set=None, luz=None)
def W(n, x, y, z=.3, tam=.8, **k): return dict(n=n, w=(x, y, z), tam=tam, **k)
def G(n, tam=.55, xy=(0, 0), d=1.3, **k): return dict(n=n, tam=tam, cam=(xy[0], xy[1], d), **k)
def M(n, en='h', tam=.24, **k): return dict(n=n, en=en, tam=tam, **k)
def N(s, tam=.95, xy=(0, .55), col='#FFD23C', **k):   # rotulo: arriba o abajo, sin tapar la cara
    if len(s) == 1: return dict(n=f'txt:{s}|{col}', tam=.34, cam=(.60, .34, 1.4), **k)
    if xy[0]: return dict(n=f'txt:{s}|{col}', tam=tam*.8, cam=(*xy, 1.6), **k)
    a = xy[1] > 0; return dict(n=f'txt:{s}|{col}', tam=tam*min(1, len(s)/7)**.7*(.80 if a else .58), cam=(0, .77 if a else -.70, 1.6 if a else 1.1), **k)
def cel(n, **k): return dict(G(n, .95, (.05, -.30), **k), cam=(.05, -.30, 1.16))
def BO_(a, b, x, y, z, tam, **k): return dict(n=a, n2=b, w=(x, y, z), tam=tam, pop=0, yaw=0, **k)   # objeto con boca: cambia de forma con la voz
def LANZA(x, y, x2, y2): return [W('mochilon', x, y, 2.1, 1.25, pop=0, yaw=8, rot=6, va=[(0, x, y, 2.10), (.18, x, y, 2.04), (.36, x, y, 2.12), ('F-.55', x, y, 2.08), ('F-.38', x+.15, y, 2.24), ('F-.24', x+.45, y, 2.32), ('F-.12', x+.71, y, 2.22), ('F+.02', x+.93, y, 1.88), ('F+.13', x2-.05, y2, 1.12), ('F+.22', x2, y2, .42)]), W('crater', x2, y2, .03, 2.6, t0='F+.22', yaw=0)]+[dict(n='piedra', w=(x2, y2, .2), tam=.10+.02*(k % 3), t0='F+.22', t1='F+1.0', pop=0, gira=400, yaw=0, va=[(0, x2, y2, .2), (.2, x2+.5*c, y2+.4*s, 1.0+.2*(k % 3)), (.4, x2+c, y2+.8*s, 1.25+.25*(k % 3)), (.6, x2+1.5*c, y2+1.2*s, .9), (.8, x2+2*c, y2+1.6*s, .05)]) for k in range(7) for c, s in [(__import__('math').cos(k*.9), __import__('math').sin(k*.9))]]
def ESC(s, luz=None): _e.update(set=s, luz=luz); PAR.append([])
def SET(s, luz=None): _e.update(set=s, luz=luz)
def B(q, t, cam, act='', obj=(), op=None, s='', p=None):
    if isinstance(obj, dict): obj, op = (), obj
    nuevo = not PAR[-1] or PAR[-1][-1]['q'] != q or t[0] == '|' or p is not None
    b = dict(q=q, t=t.lstrip('|'), cam=cam, act=act, obj=list(obj), op=dict(op or {}), s=s, set=_e['set'], luz=_e['luz'], nuevo=nuevo, p=p if p is not None else (.22 if t[0] == '|' else .16) if nuevo else 0); PAR[-1].append(b); T.append(b)
def frases():
    """[(parrafo, quien, pausa, texto)] una por locucion"""
    R = []
    for i, P in enumerate(PAR):
        for b in P:
            if b['nuevo']: R.append([i, b['q'], b['p'], b['t']])
            else: R[-1][3] += ' '+b['t']
    return R
