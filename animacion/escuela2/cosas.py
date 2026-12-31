import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'crush', 'cosas.py')).read().replace('__file__', "os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'crush', 'x')"))
def hoyo(b, c): b.ell((0, 0, 0), (1, .62, .010), plano('Hoyo', '#1B0C44'), seg=48); b.ell((0, 0, .006), (.86, .50, .010), plano('Hoyo2', '#0B0424'), seg=48)
OBJS['hoyo'] = hoyo
_h = lambda c, cor, pa, **k: dict(dict(H=.46, shirt=c, pants=pa, long=1, sudadera=cor), **k)
PERS['heroe'] = (dict(H=.46, shirt=('#0B3BD6', '#062DA5', '#0F46E4'), chaqueta='#252C60', pants='#20265A', long=1, face='azul', shoe='#1F66D0', zapa=1, w=(.172, 0), low=.02, blanca=1, rayo=1, ojeras=1), 1.)
for i, (c, cor, pa, ha, hc, fa, mo) in enumerate([('#E4572E', '#FFE3C4', '#3B3F63', ['corto', 'copete'], '#C8641E', 'boy', '#6A3FA0'), ('#2F8F5B', '#CFF3D0', '#4A3326', ['corto', 'rizos'], '#3A2016', 'boy', '#D9A227'), ('#F2B632', '#7A3B1E', '#3D5C96', ['largo'], '#2A1B2E', 'mujer', '#D9577B'), ('#8E4FC0', '#F0D9FF', '#2C2C48', ['puas', 'puas'], '#1B1526', 'boy', '#2F9A9C'), ('#D8486E', '#FFE3EA', '#33405E', ['lateral', 'cola'], '#7A3B1E', 'mujer', '#3F6FD0'), ('#6B7F99', '#FFFFFF', '#33304A', ['corto', 'afro'], '#2B1A14', 'boy', '#C8302E'), ('#2F9A9C', '#D8FFF8', '#4A3326', ['corto'], '#DDA23A', 'boy', '#8A5A34'), ('#B5432F', '#FFD9A8', '#2C2C48', ['largo'], '#C98A3A', 'mujer', '#4F7F3A')]):
    PERS[f'alum{i}'] = (_h(c, cor, pa, hair=ha, hc=hc, face=fa, mochila=mo, rubor=fa == 'mujer', pecas=i == 0, gafas=i == 1), 1.)
