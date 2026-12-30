"""Decorados, personajes y objetos propios de la historia del dolar."""
import math, random
import numpy as np
from mathutils import Vector
import base
from base import MB, plano, lin
import decorado as DE
OUT = '#220A78'; pi = math.pi
def T(c): return base.tela('Obj '+c, c, uvn=False)
def L_(): import laminas; return laminas
def txt(c, s, p, size, col, rz=0): return L_().texto(c, s, p, size, col, ex=.004)
# ------------------------------------------------------------ personajes nuevos
PERS = {
 'facteur': (dict(H=.60, shirt='#2E62B8', pants='#27366B', long=1, hair=['gorra', 'gorra'], hc='#F2C230', sleeve='long', stripe=[(5, 7, '#F2C230')]), 1.),
 'boulanger': (dict(H=.60, shirt='#F6EFE4', pants='#8D93A8', long=1, hair=['corto', 'rizos'], hc='#A8623A', sleeve='long', rubor=1), 1.),
 'boulangere': (dict(H=.56, shirt='#F3A9B8', pants='#A8703E', skirt=1, hair=['largo', 'mono'], hc='#C0561E', face='mujer', collar='#FFFFFF', rubor=1), 1.),
 'maire': (dict(H=.62, shirt='#33405E', pants='#22284A', long=1, hair=['corto'], hc='#E4DFEA', sleeve='long', collar='#FFFFFF', stripe=[(5, 7, '#E8475E')], gafas=1), 1.),
 'pompier': (dict(H=.62, shirt='#C8302E', pants='#33304A', long=1, hair=['gorra', 'gorra'], hc='#F2C230', sleeve='long', stripe=[(5, 7, '#FFE27A')]), 1.),
 'vigile': (dict(H=.64, shirt='#33405E', pants='#1B1F35', long=1, hair=['gorra', 'gorra'], hc='#22284A', sleeve='long', stripe=[(5, 7, '#8FE3FF')]), 1.),
 'crepier': (dict(H=.60, shirt='#E8603C', pants='#4A3326', long=1, hair=['corto', 'copete'], hc='#33202A', sleeve='long', stripe=[(5, 7, '#FFF3D0')]), 1.),
 'vendeur': (dict(H=.60, shirt='#5AA85A', pants='#3D5C96', long=1, hair=['puas', 'puas'], hc='#DDA23A'), 1.)}
# ------------------------------------------------------------ decorados
def plaza(col, LA):
    F = LA.F; DE.suelo(col); DE.cielo(col); [base.bpy.data.objects.remove(o) for o in list(col.objects) if o.name.startswith(('Lineas', 'Grietas', 'Sombra', 'Mancha'))]; b = MB()
    for x, y, w, h, c, t, n in ((-17, 9, 6, 5.2, '#F2A9A0', '#6A7391', 3), (-10, 8.4, 6, 3.6, '#F6D98A', '#D9683C', 2), (10, 8.4, 6, 3.6, '#B9D9C4', '#6A7391', 2), (17, 9, 6, 5.2, '#CFC0E8', '#D9683C', 3)): LA.casa(b, x, y, w, h, c, t, puerta=0, n=n)
    b.box((0, 11, 2.7), (11, 4, 5.4), F('#F6E3C0')); b.box((0, 8.9, 5.45), (11.4, .5, .3), F('#FFFFFF')); b.box((0, 10, 6.6), (3.4, 2.4, 2.6), F('#F6E3C0')); b.poly([(-1.9, 8.7, 7.9), (1.9, 8.7, 7.9), (0, 9.9, 9.8)], F('#6A7391')); b.box((0, 8.98, .25), (4.6, 1.4, .5), F('#E8CDB4')); b.box((0, 8.3, .12), (5.6, 1.2, .24), F('#E8CDB4'))
    b.box((0, 8.92, 1.75), (1.7, .16, 2.6), F('#A8703E')); b.box((0, 8.86, 1.75), (.05, .1, 2.5), F('#6E4526'))
    for x in (-4, -2.3, 2.3, 4):
        for z in (1.9, 4.1): b.box((x, 8.95, z), (1.05, .12, 1.4), F('#FFFFFF')); b.box((x, 8.88, z), (.88, .06, 1.22), F('#BFE0F0')); b.box((x, 8.84, z), (.05, .05, 1.22), F('#FFFFFF')); b.box((x, 8.72, z-.8), (1.1, .25, .18), F('#E0602F')); [b.ell((x-.45+.15*k, 8.66, z-.66), (.09, .09, .09), F('#4FA03A' if k % 2 else '#FF5B8A'), seg=8, rings=6) for k in range(7)]
    b.ell((0, 8.72, 6.7), (.98, .10, .98), F('#C98B52'), seg=40); b.ell((0, 8.64, 6.7), (.86, .08, .86), plano('Esfera', '#FFFDF4'), seg=40)
    for i in range(12): a = i*pi/6; b.box((.72*math.sin(a), 8.55, 6.7+.72*math.cos(a)), (.05, .03, .05), plano('Tinta reloj', '#220A78'))
    for a, l, w in ((-.10, .62, .05), (-.02, .42, .08)): b.tube([(0, 8.54, 6.7), (l*math.sin(a), 8.54, 6.7+l*math.cos(a))], [w/2, w/2], plano('Tinta reloj', '#220A78'), seg=6, ref=(0, 1, 0))
    b.tube([(3.6, 3.4, 0), (3.6, 3.4, .5)], [1.35, 1.45], F('#CFC4DA'), seg=30, round_ends=(False, False)); b.ell((3.6, 3.4, .47), (1.25, 1.25, .03), F('#6CC4EE'), seg=30); b.tube([(3.6, 3.4, .4), (3.6, 3.4, 1.35)], [.16, .12], F('#CFC4DA'), seg=12); b.ell((3.6, 3.4, 1.35), (.55, .55, .10), F('#CFC4DA'), seg=24); b.ell((3.6, 3.4, 1.62), (.12, .12, .28), F('#BFE8FF'))
    for x in (-3.6, 6.6): b.box((x, 4.6, .45), (1.7, .5, .08), F('#A8703E')); b.box((x, 4.85, .80), (1.7, .07, .4), F('#A8703E')); [b.box((x+s*.7, 4.6, .22), (.09, .4, .44), F('#33405E')) for s in (1, -1)]
    b.box((-10, 8.0, 2.75), (4.2, 1.1, .1), F('#E8475E')); b.box((-10, 7.5, 3.15), (3.4, .1, .55), F('#8A5A34')); b.obj('Plaza', col, False); txt(col, 'BOULANGERIE', (-10, 7.42, 3.15), .34, '#FFE27A'); txt(col, 'MAIRIE', (0, 8.55, 5.1), .55, '#33405E')
    b = MB()
    for x, y in ((-.62, -.9), (-6.4, 3.2), (6.4, 1.0)): b.tube([(x, y, 0), (x, y, .3)], [.13, .09], F('#24504E'), seg=12, round_ends=(False, False)); b.tube([(x, y, .3), (x, y, 2.9)], [.05, .04], F('#24504E'), seg=10); b.ell((x, y, 3.08), (.17, .17, .22), plano('Luz calida', '#FFF6D8'), seg=14); b.ell((x, y, 3.30), (.20, .20, .06), F('#24504E'), seg=14)
    b.obj('Farolas', col, False); [LA.arbolito(col, x, y, s) for x, y, s in ((-6.2, 6.6, 1.3), (6.6, 6.8, 1.35), (13.5, 7, 1.5), (-14, 7, 1.4))]
def centro(col, LA):   # centro comercial con escalera mecanica
    F = LA.F; LA.cuarto(col, 13, 6.5, 4.6, F('#EAF2F8'), F('#E9DDF0', LA.loseta('#D9C9E6', 1.2)), '#8E63C0'); b = MB()
    for i, (c, s) in enumerate((('#E8475E', 'MODE'), ('#5AA85A', 'JOUETS'), ('#F2B632', 'GLACES'), ('#38A6D8', 'SPORT'))): x = -4.7+3.15*i; b.box((x, 6.42, 1.4), (2.7, .1, 2.4), F('#CFE6F5')); b.box((x, 6.36, 2.85), (2.8, .2, .55), F(c)); txt(col, s, (x, 6.24, 2.85), .34, '#FFFFFF'); [b.box((x-.8+.55*k, 6.3, .55+.25*(k % 2)), (.35, .1, .5+.4*(k % 2)), F(['#FFD23C', '#FF8A5C', '#8E63C0', '#4FB3BF'][k % 4])) for k in range(4)]
    b.obj('Tiendas', col, False); b = MB()
    for i in range(16): b.box((-1.6+.30*i, 3.0, .10+.20*i), (.30, 1.2, .20+.02), F('#8D93A8' if i % 2 else '#A4AABE'))
    for y in (2.35, 3.65): b.poly([(-1.9, y, .75), (3.2, y, 4.1), (3.2, y, 3.2), (-1.9, y, -.1)], F('#BFD9EA')); b.tube([(-2.1, y, .72), (-1.7, y, .95), (3.2, y, 4.2)], [.07]*3, F('#33304A'), seg=8)
    b.obj('Escalera', col, False)
def garaje(col, LA):
    F = LA.F; LA.cuarto(col, 7.0, 4.6, 3.0, F('#D9D3E6'), F('#B9B2C6'), '#8D93A8'); b = MB(); b.box((-2.2, 4.4, 1.3), (1.9, .35, .06), F('#A8703E')); b.box((-2.2, 4.4, 1.9), (1.9, .35, .06), F('#A8703E'))
    for i in range(6): b.box((-2.95+.3*i, 4.35, 1.47+.6*(i % 2)), (.22, .22, .26), F(['#E8603C', '#4FB3BF', '#FFD23C'][i % 3]))
    b.box((2.4, 4.45, 1.5), (1.6, .1, 1.1), F('#A8703E')); [b.box((1.9+.25*i, 4.36, 1.5+.1*(i % 2)), (.06, .05, .5), F('#8D93A8')) for i in range(5)]; b.obj('Garaje', col, False)
def bano(col, LA):
    F = LA.F; LA.cuarto(col, 5.2, 3.6, 2.8, F('#BFE6EA', LA.loseta('#A8DAE0', 3)), F('#FFFFFF', LA.loseta('#CFE0EA', 2)), '#FFFFFF'); b = MB(); b.box((1.0, 3.3, .75), (1.3, .5, .12), F('#FFFFFF')); b.tube([(1.0, 3.3, 0), (1.0, 3.3, .7)], [.14, .11], F('#FFFFFF'), seg=12); b.box((1.0, 3.54, 1.75), (1.1, .05, 1.1), F('#D9A56C')); b.box((1.0, 3.5, 1.75), (.96, .03, .96), F('#DDF2FA')); b.box((-1.3, 3.0, .35), (1.9, .9, .7), F('#FFFFFF')); b.box((-1.3, 3.0, .69), (1.7, .72, .05), F('#8FD8FF')); b.obj('Bano', col, False)
def lago(col, LA):
    F = LA.F; DE.cielo(col); b = MB(); b.poly([(-60, -30, 0), (60, -30, 0), (60, 3.2, 0), (-60, 3.2, 0)], F('#7DB956')); b.poly([(-60, 3.2, -.007), (60, 3.2, -.007), (60, 60, -.007), (-60, 60, -.007)], F('#5DB4E4')); b.poly([(-60, 2.6, .01), (60, 2.6, .01), (60, 3.3, .01), (-60, 3.3, .01)], F('#EBCF9A')); [b.ell((-24+4*i, 34, 0), (4.4, 2, 3+1.2*(i % 3)), F('#4F9C50'), seg=16) for i in range(13)]
    for i in range(26): r = random.Random(i); x, y = r.uniform(-14, 14), r.uniform(5, 26); b.box((x, y, .004), (r.uniform(.8, 2.4), .06, .01), F('#BFE8FF'))
    for x, y in ((-2.2, 6.2), (-1.2, 7.0), (2.6, 6.6), (4.2, 8)): b.ell((x, y, .1), (.36, .2, .17), F('#FFFFFF'), seg=14); b.ell((x-.28, y, .40), (.12, .11, .12), F('#2F8F5B')); b.tube([(x-.26, y, .15), (x-.28, y, .36)], [.07, .06], F('#2F8F5B'), seg=8); b.box((x-.42, y, .38), (.12, .09, .03), F('#F2A03C'))
    b.box((0, 4.2, .12), (1.6, 3.4, .1), F('#C98B52')); [b.tube([(s*.7, y, -.4), (s*.7, y, .35)], [.07, .07], F('#8A5A34'), seg=8) for s in (1, -1) for y in (3.4, 4.6, 5.8)]; b.obj('Lago', col, False); [LA.arbolito(col, x, y, s) for x, y, s in ((-6.5, 2.0, 1.6), (7, 2.3, 1.5), (-11, 4, 1.4))]
def tienda(col, LA):   # cuarto de objetos perdidos / despacho del director
    F = LA.F; LA.cuarto(col, 6.4, 4.0, 2.9, F('#E9D9B8'), F('#B98350', LA.lama('#A06F40', 4)), '#8A5A34', luces=(1.6,)); b = MB(); LA.ventana(b, 1.6, 4.0, 1.7, 1.4, 1.2, '#5FA8A0'); [b.box((-1.9, 3.8, z), (2.2, .45, .06), F('#A8703E')) for z in (.9, 1.5, 2.1)]; [b.box((-2.8+.42*i, 3.75, 1.12+.6*(i % 3)), (.32, .3, .36), F(['#4FB3BF', '#E8603C', '#FFD23C', '#8E63C0'][i % 4])) for i in range(6)]; b.obj('Objetos perdidos', col, False)
CUARTOS = dict(plaza=plaza, centro=centro, garaje=garaje, bano=bano, lago=lago, tienda=tienda)
# ------------------------------------------------------------ objetos (de frente a -Y)
def disco(b, y, R, c, e=.03, seg=40, x=0, z=0): b.ell((x, y, z), (R, e, R), c, seg=seg, rings=10)
def _cara(b, c, quien):
    disco(b, 0, .60, T('#EE9F1C'), .08); disco(b, -.05, .52, plano('Oro cara', '#FFCB35'), .06); hu = plano('Relieve', '#B8690F'); pi_ = plano('Relieve claro', '#FFE08A'); b.ell((0, -.10, -.02), (.29, .04, .30), pi_, seg=28)
    tr = quien == 'max'
    for s in (1, -1):
        b.ell((s*.11, -.15, .03), (.045, .015, .065), hu, seg=12); b.tube([(s*.05, -.15, .14-(.05 if quien == 'rose' else 0)), (s*.18, -.15, .15)], [.014, .014], hu, seg=6, ref=(0, 1, 0))
    if quien == 'facteur': b.ell((0, -.12, .24), (.30, .05, .13), hu, seg=24); b.box((0, -.16, .17), (.50, .04, .06), hu); b.tube([(-.16, -.16, -.10), (-.07, -.16, -.07), (0, -.16, -.10), (.07, -.16, -.07), (.16, -.16, -.10)], [.012, .035, .025, .035, .012], hu, seg=8, ref=(0, 1, 0))
    if quien == 'boulangere': b.ell((0, -.08, .26), (.28, .05, .12), hu, seg=20); b.ell((0, -.08, .42), (.12, .05, .11), hu, seg=16)
    if quien == 'rose': b.ell((0, -.08, .25), (.27, .05, .12), hu, seg=20); [b.tube([(s*.11+.09*math.cos(a), -.16, .03+.09*math.sin(a)) for a in np.linspace(0, 2*pi, 16)], [.012]*16, hu, seg=6, ref=(0, 1, 0)) for s in (1, -1)]
    if tr: [b.tube([(-.2+.1*i, -.12, .22), (-.22+.11*i, -.12, .42)], [.06, .01], hu, seg=8) for i in range(5)]
    if tr or quien == 'lina': b.ell((0, -.15, -.15), (.07, .015, .10), hu, seg=14)
    else: b.tube([(-.08, -.15, -.19), (0, -.15, -.16 if quien == 'rose' else -.21), (.08, -.15, -.19)], [.012]*3, hu, seg=6, ref=(0, 1, 0))
    if quien == 'lina': b.ell((0, -.08, .24), (.29, .05, .13), hu, seg=20); [b.tube([(s*.27, -.1, .1), (s*.31, -.1, -.28)], [.06, .04], hu, seg=8) for s in (1, -1)]
def moneda1(b, c): disco(b, 0, .60, T('#EE9F1C'), .08); disco(b, -.05, .50, plano('Oro cara', '#FFCB35'), .06); txt(c, '$', (0, -.13, -.01), .72, '#B8690F')
def _suela(b, c, L):
    m = T('#F3EEFA'); b.ell((0, 0, .34), (.36, .07, .46), m, seg=30); b.ell((0, 0, -.42), (.27, .07, .32), m, seg=30); b.box((0, 0, -.05), (.50, .13, .62), m); b.ell((0, .10, .3), (.40, .12, .52), T('#1D5FC4'), seg=30); b.ell((0, .10, -.42), (.31, .12, .38), T('#1D5FC4'), seg=30)
    for z, s, q, k in L: txt(c, s, (0, -.10, z), q, k)
def suela0(b, c): _suela(b, c, ()); [b.box((0, -.08, .3-.1*i), (.30, .01, .025), plano('Letra chica', '#8D86B8')) for i in range(5)]
def suela1(b, c): _suela(b, c, ((.50, 'UN PAS GAGNÉ', .082, '#4A3FA0'), (.36, 'EST UN', .082, '#4A3FA0'), (.20, 'PAS VOLÉ', .115, '#D22B3C'), (-.04, '100 pas', .085, '#4A3FA0'), (-.16, 'par personne', .072, '#4A3FA0'), (-.40, 'les 100', .080, '#4A3FA0'), (-.51, 'premiers', .080, '#4A3FA0')))
def suela2(b, c): _suela(b, c, ((.44, 'ÉCHANGE', .095, '#4A3FA0'), (.29, 'POSSIBLE', .095, '#4A3FA0'), (.05, "jusqu'à", .085, '#4A3FA0'), (-.10, 'dimanche', .105, '#D22B3C'), (-.40, 'MIDI', .17, '#D22B3C'))); b.ell((.19, -.09, -.60), (.10, .05, .07), T('#FF8FB8'), seg=14)
def _hoja(b, c, L): b.box((0, 0, 0), (1.15, .05, 1.45), T('#8E63C0')); b.box((.02, -.03, 0), (1.05, .04, 1.36), plano('Papel', '#FFFDF2')); [b.box((.02, -.055, .5-.16*i), (1.0, .004, .008), plano('Raya', '#BFD3F2')) for i in range(8)]; [txt(c, s, (.02, -.065, z), q, k) for z, s, q, k in L]
def cuad_a(b, c): _hoja(b, c, ((.44, '10 000 pas', .15, '#1C3FA8'), (.24, '= 10 000 $', .16, '#1C3FA8'), (-.02, '× 100 jours', .15, '#1C3FA8'), (-.34, '1 000 000 $', .19, '#D22B3C')))
def cuad_b(b, c): _hoja(b, c, ((.50, 'ASSIS :', .15, '#1C3FA8'), (.24, 'lundi  60', .15, '#1C3FA8'), (.00, 'mardi  260', .15, '#1C3FA8'), (-.26, 'mercredi  560', .14, '#D22B3C')))
def cuad_c(b, c): _hoja(b, c, ((.40, '100 000 pas', .15, '#1C3FA8'), (.14, '2 par seconde', .13, '#1C3FA8'), (-.20, '= 14 heures', .17, '#D22B3C')))
def papelito(b, c): b.box((0, 0, 0), (1.3, .03, .95), plano('Papel', '#FFFDF2')); b.box((0, -.02, 0), (.01, .01, .95), plano('Pliegue', '#D9CFE8')); b.box((0, -.02, 0), (1.3, .01, .01), plano('Pliegue', '#D9CFE8')); txt(c, '1 pas seul = 1 $', (0, -.04, .22), .13, '#1C3FA8'); txt(c, '1 pas à deux', (0, -.04, -.06), .14, '#D22B3C'); txt(c, '= pas de prix', (0, -.04, -.25), .14, '#D22B3C')
def _reloj(b, c, h, m):
    disco(b, 0, .60, T('#C98B52'), .10); disco(b, -.06, .52, plano('Esfera', '#FFFDF4'), .06); ti = plano('Tinta reloj', '#220A78')
    for i in range(12): a = i*pi/6; b.box((.43*math.sin(a), -.125, .43*math.cos(a)), (.035, .012, .035) if i % 3 else (.06, .012, .06), ti)
    for a, l, w in ((m*pi/30, .38, .018), ((h % 12+m/60)*pi/6, .25, .028)): b.tube([(0, -.14, 0), (l*math.sin(a), -.14, l*math.cos(a))], [w, w], ti, seg=8, ref=(0, 1, 0))
    b.ell((0, -.14, 0), (.04, .02, .04), T('#E8475E'))
def reloj22(b, c): _reloj(b, c, 22, 0)
def reloj00(b, c): _reloj(b, c, 0, 0)
def reloj03(b, c): _reloj(b, c, 3, 0)
def reloj05(b, c): _reloj(b, c, 5, 0)
def reloj10(b, c): _reloj(b, c, 10, 0)
def reloj11(b, c): _reloj(b, c, 11, 0)
def reloj1130(b, c): _reloj(b, c, 11, 30)
def reloj1158(b, c): _reloj(b, c, 11, 58)
def reloj12(b, c): _reloj(b, c, 12, 0)
def zapatillas(b, c):
    az, bl, am = T('#1D5FC4'), T('#FFFFFF'), T('#FFD23C')
    for s in (-1, 1): x = s*.30; [b.ell((x, y, -.19), (.215, r, .075), bl, seg=26) for y, r in ((-.20, .37), (.10, .40))]; b.ell((x, -.10, -.06), (.20, .46, .16), az, seg=20); b.ell((x, .22, .06), (.19, .24, .20), az, seg=18); b.ell((x, -.50, -.13), (.17, .10, .08), bl, seg=14); [b.box((x, -.28+.13*i, .06+.045*i), (.22, .03, .03), bl) for i in range(4)]; b.ell((x+s*.19, .1, -.03), (.02, .12, .05), am, seg=12)
def zapato_roto(b, c):
    m = T('#A8794F'); [b.ell((0, y, -.20), (.225, r, .07), T('#D9CFE0'), seg=26) for y, r in ((-.18, .40), (.12, .42))]; b.ell((0, -.05, -.05), (.21, .50, .18), m, seg=20); b.ell((0, .28, .10), (.20, .24, .24), m, seg=18); b.ell((0, -.48, -.05), (.13, .06, .10), plano('Hueco', '#3B2030'), seg=16); b.ell((0, -.56, -.05), (.075, .10, .075), T('#F6F0FB'), seg=14); b.ell((0, -.655, -.02), (.04, .01, .035), T('#FFD9E0'), seg=10)
def felpudo(b, c): b.box((0, 0, 0), (1.5, .9, .05), T('#B98350')); b.box((0, 0, .02), (1.35, .75, .04), T('#D9A56C'))
def saco(b, c): m = T('#B98350'); b.ell((0, 0, -.12), (.42, .34, .42), m, seg=24); b.tube([(0, 0, .2), (0, 0, .42)], [.16, .26], m, seg=16, round_ends=(False, False)); b.tube([(.19*math.cos(a), .16*math.sin(a), .24) for a in np.linspace(0, 2*pi, 18)], [.03]*18, T('#E8475E'), seg=6, ref=(0, 0, 1)); [b.ell((.13*math.cos(i*1.9), .10*math.sin(i*1.9), .42+.02*(i % 3)), (.09, .09, .025), plano('Oro cara', '#FFCB35'), seg=14) for i in range(7)]; txt(c, '$', (0, -.36, -.12), .42, '#FFE08A')
def mochila(b, c): m = T('#E8603C'); b.ell((0, 0, 0), (.44, .30, .52), m, seg=24); b.ell((0, -.24, -.14), (.30, .12, .24), T('#C94A2A'), seg=18); b.tube([(-.1, 0, .5), (0, 0, .62), (.1, 0, .5)], [.03]*3, m, seg=8); [b.ell((.2*math.cos(i*2.1), -.1+.12*math.sin(i*2.1), .46+.03*(i % 3)), (.10, .10, .03), plano('Oro cara', '#FFCB35'), seg=14) for i in range(9)]
def crepe(b, c): b.poly([(-.36, -.02, .42), (.36, -.02, .42), (0, -.02, -.55)], T('#F0BE6A')); b.ell((0, 0, .42), (.38, .10, .10), T('#F6D08A'), seg=20); b.tube([(-.3, -.05, .45), (-.1, -.08, .5), (.1, -.08, .45), (.3, -.05, .5)], [.045]*4, T('#6B3A20'), seg=8); b.poly([(-.26, -.05, .05), (.26, -.05, .05), (0, -.05, -.58)], T('#FFFFFF'))
def choco(b, c): m = T('#7A4426'); [b.ell((0, 0, z), (r, r, .07), T('#E9E3F2'), seg=24) or b.ell((0, 0, z+.05), (r*.93, r*.93, .05), m, seg=24) for z, r in ((-.5, .55), (-.1, .38), (.25, .24))]; b.tube([(0, 0, -.6), (0, 0, .55)], [.10, .06], m, seg=12); b.ell((0, 0, .55), (.12, .12, .10), m); [b.tube([(r*math.cos(a), r*math.sin(a), z), (r*1.05*math.cos(a), r*1.05*math.sin(a), z-.33)], [.05, .06], m, seg=8) for z, r in ((-.08, .36), (.27, .22)) for a in np.linspace(0, 5.5, 8)]
def cubo(b, c): m = T('#5A8F6A'); b.tube([(0, 0, 0), (0, 0, .75)], [.24, .30], m, seg=20, round_ends=(False, False)); b.ell((0, 0, .78), (.33, .33, .07), T('#47755A'), seg=20); b.ell((0, 0, .87), (.07, .05, .04), T('#47755A')); [b.box((.27*math.cos(a), .27*math.sin(a), .4), (.03, .03, .55), T('#47755A')) for a in np.linspace(0, 5.6, 9)]
def carrito(b, c):
    g = T('#A9B4CC'); r = T('#E8475E')
    for z in (.45, .65, .85): b.tube([(-.42, -.30, z), (.42, -.30, z), (.42, .30, z), (-.42, .30, z), (-.42, -.30, z)], [.016]*5, g, seg=6, ref=(0, 0, 1))
    for i in range(9): x = -.42+.105*i; [b.tube([(x, y, .42), (x, y, .88)], [.011, .011], g, seg=5) for y in (-.30, .30)]
    b.box((0, 0, .42), (.84, .6, .03), g); b.tube([(-.55, -.30, .98), (-.55, .30, .98)], [.03, .03], r, seg=8); [b.tube([(-.42, y, .85), (-.55, y, .98)], [.02, .02], g, seg=6) for y in (-.3, .3)]; [b.ell((x, y, .08), (.08, .035, .08), T('#33304A'), seg=14) or b.tube([(x, y, .1), (x, y, .42)], [.018, .018], g, seg=6) for x in (-.35, .35) for y in (-.26, .26)]
def megafono(b, c): b.tube([(0, .1, 0), (0, -.15, .02), (0, -.42, .04)], [.08, .13, .30], T('#FFFFFF'), seg=20, round_ends=(True, False)); b.ell((0, -.40, .04), (.27, .03, .27), T('#E8475E'), seg=20); b.box((0, .05, -.17), (.07, .09, .24), T('#E8475E'))
def paraguas(b, c): b.tube([(0, 0, -.6), (0, 0, .35)], [.02, .02], T('#8A5A34'), seg=8); b.tube([(0, 0, -.42), (0, 0, .5)], [.09, .02], T('#8E63C0'), seg=14); b.tube([(0, 0, -.6), (.05, 0, -.68), (.12, 0, -.62)], [.022]*3, T('#8A5A34'), seg=8, ref=(0, 1, 0))
def jabon(b, c): b.ell((0, 0, 0), (.45, .25, .22), T('#FF9FC4'), seg=24); [b.ell((.4*math.cos(i*1.7), -.2, .25+.14*(i % 3)), (.07+.03*(i % 2),)*3, T('#DFF4FF'), seg=14) for i in range(6)]
def mantequilla(b, c): b.box((0, 0, 0), (.9, .45, .36), T('#FFE07A')); b.box((.12, 0, -.01), (.7, .48, .39), T('#F4F1FA')); b.ell((0, 0, -.22), (.65, .38, .05), T('#8FC7E8'), seg=28)
def boton(b, c): disco(b, 0, .5, T('#FFFFFF'), .10); disco(b, -.05, .36, T('#D9CFE8'), .08); [b.ell((x*.10, -.13, z*.10), (.045, .02, .045), plano('Tinta reloj', '#220A78'), seg=12) for x in (1, -1) for z in (1, -1)]
def bolsillo(b, c): m = T('#5B78C8'); b.box((0, 0, -.1), (1.0, .06, .9), m); b.box((0, -.05, .28), (1.06, .06, .28), T('#4A66B4')); [b.box((x, -.04, -.1), (.02, .02, .8), T('#F2D27A')) for x in (-.44, .44)]; b.ell((0, -.10, .24), (.10, .04, .10), T('#FFFFFF'), seg=18)
def bolsillo2(b, c): bolsillo(b, c); disco(b, .02, .26, T('#EE9F1C'), .04, z=.42); disco(b, -.0, .22, plano('Oro cara', '#FFCB35'), .04, z=.42)
def caja(b, c): m = T('#C98B52'); b.box((0, .3, 0), (1.5, .06, .8), m); b.box((0, -.3, -.08), (1.5, .06, .64), m); [b.box((s*.73, 0, 0), (.06, .62, .8), m) for s in (1, -1)]; b.box((0, 0, -.38), (1.5, .62, .05), m); txt(c, 'OBJETS TROUVÉS', (0, -.35, -.06), .15, '#5A3416')
def moufle(b, c): m = T('#E8475E'); b.ell((0, 0, .12), (.26, .13, .34), m, seg=20); b.ell((.26, 0, .02), (.10, .09, .18), m, seg=14); b.box((0, 0, -.26), (.42, .24, .18), T('#FFFFFF'))
def dentier(b, c): r = T('#FF8FA6'); w = T('#FFFFFF'); [b.tube([(.34*math.cos(a), -.25*math.sin(a), z) for a in np.linspace(.1, pi-.1, 12)], [.09]*12, r, seg=10, ref=(0, 0, 1)) for z in (.17, -.17)]; [b.box((.34*math.cos(a), -.28*math.sin(a)-.03, z), (.075, .07, .12), w) for z in (.06, -.07) for a in np.linspace(.25, pi-.25, 9)]
def cajas(b, c): b.box((0, 0, 0), (.8, .55, .4), T('#C8302E')); b.box((0, 0, .22), (.84, .59, .08), T('#8E2020')); b.tube([(-.15, 0, .28), (0, 0, .36), (.15, 0, .28)], [.03]*3, T('#33304A'), seg=8, ref=(0, 1, 0)); txt(c, '$', (0, -.30, -.02), .3, '#FFE08A')
def nevera(b, c): m = T('#DDE8F4'); b.box((0, 0, .95), (.85, .7, 1.9), m); b.box((0, -.36, 1.35), (.8, .04, 1.0), T('#EAF2FA')); b.box((0, -.36, .42), (.8, .04, .78), T('#EAF2FA')); [b.box((.3, -.41, z), (.05, .06, .3), T('#8D93A8')) for z in (1.15, .6)]; [b.box((-.2+.16*i, -.39, 1.5+.1*(i % 2)), (.09, .02, .09), T(['#E8475E', '#FFD23C', '#5AA85A'][i])) for i in range(3)]
def mesa(b, c): b.box((0, 0, .72), (1.5, .9, .08), T('#D98F4E')); [b.box((x*.65, y*.36, .35), (.09, .09, .7), T('#A8703E')) for x in (1, -1) for y in (1, -1)]
def portal(b, c): m = T('#2F7D6B'); [b.box((-.8+.2*i, 0, .9), (.06, .06, 1.7), m) for i in range(9)]; [b.box((0, 0, z), (1.8, .08, .09), m) for z in (.3, 1.5)]
def coche(b, c): m = T('#E8475E'); b.ell((0, 0, .55), (1.45, .62, .38), m, seg=30); b.box((0, 0, .50), (2.5, 1.15, .36), m); b.ell((-.1, 0, .95), (.80, .54, .42), T('#BFE0F0'), seg=26); [b.ell((x, y, .26), (.27, .10, .27), T('#33304A'), seg=20) or b.ell((x, y*1.12, .26), (.13, .08, .13), T('#C9CED9'), seg=14) for x in (-.8, .8) for y in (-.56, .56)]; b.ell((-1.38, -.3, .55), (.08, .12, .1), T('#FFF6C8'))
def escalera(b, c): m = T('#D9A03C'); [b.tube([(s*.25, 0, 0), (s*.18, .9, 3.4)], [.04, .04], m, seg=8) for s in (1, -1)]; [b.tube([(-.24+.006*i, .09*i, .34*i), (.24-.006*i, .09*i, .34*i)], [.028, .028], m, seg=6, ref=(0, 0, 1)) for i in range(1, 10)]
def pan(b, c): b.tube([(-.55, 0, 0), (-.2, 0, .05), (.2, 0, .05), (.55, 0, 0)], [.05, .11, .11, .05], T('#D9964A'), seg=12, ref=(0, 0, 1)); [b.box((-.3+.2*i, -.10, .08), (.03, .03, .10), T('#F6D08A')) for i in range(4)]
def cartas(b, c): [b.box((-.1+.1*i, .03*i, .05*i), (.6, .03, .4), T('#FFFFFF')) or b.box((-.1+.1*i+.2, .03*i-.02, .05*i+.1), (.1, .01, .1), T('#E8475E')) for i in range(3)]
def cana(b, c): b.tube([(0, 0, -.3), (.35, 0, .5), (.8, 0, 1.0)], [.03, .02, .01], T('#A8703E'), seg=8, ref=(0, 1, 0)); b.tube([(.8, 0, 1.0), (.95, 0, .3), (.95, 0, -.2)], [.006]*3, plano('Hilo', '#FFFFFF'), seg=4, ref=(0, 1, 0)); b.ell((.95, 0, -.22), (.05, .05, .06), T('#E8475E'))
def nota(b, c): b.tube([(.1, 0, -.3), (.1, 0, .35)], [.03, .03], plano('Nota', '#FFD23C'), seg=6); b.ell((-.02, 0, -.32), (.15, .05, .11), plano('Nota', '#FFD23C'), seg=16)
# ------------------------------------------------------------ el celular y la cuenta del banco
def _cel(b, c, filas, mano=True, fondo='#F4F7FF'):
    """celular grande de frente, sostenido por una mano como la de los personajes. filas: (z, texto, tamano, color)"""
    m = T('#1B1F35'); b.box((0, 0, 0), (1.0, .10, 1.98), m)
    for x in (-.5, .5): b.tube([(x, 0, -.94), (x, 0, .94)], [.05, .05], m, seg=12)
    for z in (-.99, .99): b.tube([(-.45, 0, z), (.45, 0, z)], [.05, .05], m, seg=12, ref=(0, 0, 1))
    b.box((0, -.052, 0), (.92, .012, 1.86), plano('Pantalla '+fondo, fondo)); b.ell((0, -.062, .86), (.055, .006, .018), plano('Tinta reloj', '#220A78'))
    if len(filas) > 1:
        b.box((0, -.060, .66), (.92, .008, .26), plano('Banco', '#1D5FE0')); txt(c, 'MA BANQUE', (0, -.070, .66), .12, '#FFFFFF')
    for z, s, q, k in filas:
        if s[0] == '|': b.box((0, -.060, z), (.84, .008, .20), plano('Fila', '#DDF6E4')); s = s[1:]
        txt(c, s, (0, -.072, z), q, k)
    if mano:
        p = T('#F6F0FB')
        for i in range(3): b.tube([(-.62, .06, -.30-.21*i), (-.60, -.06, -.29-.21*i), (-.47, -.12, -.28-.21*i)], [.085, .092, .088], p, seg=14)
        b.tube([(.66, .10, -.62), (.63, -.06, -.42), (.50, -.13, -.22)], [.12, .115, .10], p, seg=14); b.ell((.10, .22, -.72), (.60, .16, .44), p, seg=26); b.tube([(.12, .24, -1.0), (.16, .26, -1.9)], [.27, .24], p, seg=18)
VE = '#1E9E57'; AZ_ = '#1C2C6B'
def cel_aviso(b, c): _cel(b, c, ((.36, 'Vous avez reçu', .115, AZ_), (.02, '+1 $', .42, VE), (-.38, '|à l\'instant', .10, VE)))
def _saldo(n, k=3): return lambda b, c: _cel(b, c, ((.42, 'Votre compte', .11, AZ_), (.14, f'{n} $', .34 if n < 100 else .30, AZ_))+tuple((-.18-.25*i, '|un pas  +1 $', .10, VE) for i in range(k)))
cel_12 = lambda b, c: _cel(b, c, ((.42, 'Votre compte', .11, AZ_), (.14, '12 $', .34, AZ_), (-.18, 'hier soir', .10, '#8D93A8')))
cel_14, cel_15, cel_16, cel_17, cel_200 = _saldo(14, 2), _saldo(15), _saldo(16), _saldo(17), _saldo(200)
def cel_suena(b, c): _cel(b, c, ((.30, 'DING !', .26, '#1D5FE0'), (-.05, '|1 nouveau message', .085, AZ_)), mano=False)
def cel_negro(b, c): _cel(b, c, ((0, '0 %', .22, '#FF6B6B'),), fondo='#0B0D18')
def celular(b, c): m = T('#2A3157'); b.box((0, 0, 0), (.50, .07, .98), m); b.ell((-.13, -.04, .33), (.07, .02, .07), T('#8FE3FF')); b.box((0, .037, 0), (.44, .012, .88), plano('Pantalla #F4F7FF', '#F4F7FF'))
def manta(b, c): m = T('#2F6FE0'); b.ell((0, 0, 0), (.40, .66, .20), m, seg=30); b.tube([(-.36, .50, .04), (0, .54, .19), (.36, .50, .04)], [.07, .08, .07], T('#FFD23C'), seg=12, ref=(0, 1, 0))
# ------------------------------------------------------------ la pausa: signos de pausa y play, boton de seguir, pulgar y corazon
def _ficha(b, c, col, cb): b.tube([(0, .09, 0), (0, -.05, 0)], [.62, .62], T(cb), seg=40, ref=(0, 0, 1), round_ends=(False, False)); b.tube([(0, .0, 0), (0, -.08, 0)], [.54, .54], T(col), seg=40, ref=(0, 0, 1), round_ends=(False, False))
def pausa(b, c): _ficha(b, c, '#E8475E', '#FFFFFF'); [b.box((x, -.11, 0), (.15, .08, .52), T('#FFFFFF')) for x in (-.15, .15)]
def seguir_play(b, c): _ficha(b, c, '#3DBB6B', '#FFFFFF'); [b.poly([(-.17, y, .29), (-.17, y, -.29), (.32, y, 0)], T('#FFFFFF')) for y in (-.10, -.12)]
def boton_suivre(b, c):
    for r, y, k in ((.33, .02, '#FFFFFF'), (.27, -.05, '#E8294B')): b.tube([(-.62, y, 0), (.62, y, 0)], [r, r], T(k), seg=26)
    txt(c, '+ SUIS-MOI', (0, -.335, 0), .27, '#FFFFFF')
def pulgar(b, c):
    p = T('#FFFFFF'); _ficha(b, c, '#2F7BF0', '#FFFFFF'); [b.tube([(-.10, -.13, .06-.105*i), (.25-.02*abs(i-1), -.13, .06-.105*i)], [.066, .066], p, seg=14) for i in range(4)]; b.ell((-.02, -.12, -.09), (.16, .07, .23), p, seg=22); b.tube([(-.06, -.13, .06), (.0, -.13, .22), (.03, -.13, .36)], [.10, .085, .068], p, seg=16, ref=(0, 1, 0)); b.box((-.27, -.12, -.10), (.13, .09, .42), T('#CFE2FF'))
def corazon(b, c):
    r = T('#E8294B'); P_ = [(.040*16*math.sin(a)**3, .040*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in np.linspace(0, 2*pi, 48, endpoint=False)]
    b.poly([(x, -.06, z) for x, z in P_], r); b.tube([(x*.93, 0, z*.93) for x, z in P_+P_[:1]], [.085]*49, r, seg=12, ref=(0, 1, 0)); b.ell((-.30, -.075, .30), (.11, .02, .07), T('#FFFFFF'), seg=16)
OBJS = {k: v for k, v in list(globals().items()) if callable(v) and not k.startswith('_') and k not in ('T', 'L_', 'txt', 'plaza', 'centro', 'garaje', 'bano', 'lago', 'tienda', 'disco', 'MB', 'plano', 'lin', 'Vector')}
OBJS = {k: v for k, v in OBJS.items() if not isinstance(v, type)}
for q in ('facteur', 'boulangere', 'rose', 'max', 'lina'): OBJS['cara_'+q] = (lambda k: lambda b, c: _cara(b, c, k))(q)
