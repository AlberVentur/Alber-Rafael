"""Laminas de decorado: una imagen grande por punto de camara, sin personajes.  python laminas.py salida [nombre,...] [pct]
Cada lamina guarda f (px), horizonte (px) y altura de camara para colocar despues a los personajes en perspectiva."""
import sys, os, json, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'juego-cuerda'))
import base; base.OUT = '#220A78'
from base import *
import decorado as DE
W, HH = 3200, 1800
def nuevo():
    bpy.ops.wm.read_factory_settings(use_empty=True); base.MATS.clear(); sc = bpy.context.scene; c = bpy.data.collections.new('Set'); sc.collection.children.link(c); return sc, c
def texto(col, s, p, size, c, rx=pi/2, rz=0, ex=.01):
    q = bpy.data.curves.new('T '+s, 'FONT'); q.body = s; q.size = size; q.align_x = q.align_y = 'CENTER'; q.extrude = ex; q.offset = size*.018; o = bpy.data.objects.new('T '+s, q); col.objects.link(o); o.location = p; o.rotation_euler = (rx, 0, rz); o.data.materials.append(plano('Txt '+c, c)); return o
F = lambda c, tex=None: fondo('F '+c+(tex.__name__ if tex else ''), c, tex=tex)
def lama(c2, n):
    def f(t, c): return t.mix(t.m('LESS_THAN', t.m('FRACT', t.m('MULTIPLY', t.sep(t.n('ShaderNodeNewGeometry').outputs['Position'])[0], n)), .05), c, lin(c2))
    f.__name__ = 'lama%s%s' % (c2, n); return f
def papel(c2, n):   # papel pintado a rayas
    def f(t, c): return t.mix(t.m('MULTIPLY', t.m('LESS_THAN', t.m('FRACT', t.m('MULTIPLY', t.sep(t.n('ShaderNodeNewGeometry').outputs['Position'])[0], n)), .5), .6), c, lin(c2))
    f.__name__ = 'papel%s%s' % (c2, n); return f
def loseta(c2, n):
    def f(t, c): s = t.sep(t.n('ShaderNodeNewGeometry').outputs['Position']); q = t.m('ADD', t.m('FLOOR', t.m('MULTIPLY', s[0], n)), t.m('FLOOR', t.m('MULTIPLY', s[1], n))); return t.mix(t.m('GREATER_THAN', t.m('ABSOLUTE', t.m('SUBTRACT', t.m('MODULO', t.m('ABSOLUTE', q), 2.0), 0.0)), .5), c, lin(c2))
    f.__name__ = 'los%s%s' % (c2, n); return f
OSC = '#7A6070'
def cuarto(col, w, d, h, pared, piso, zoc='#FFFFFF', luces=()):
    """habitacion abierta por delante; 'luces' = ventanas (x) cuyo sol cae al suelo."""
    b = MB(); b.box((0, d+.1, h/2), (w+.4, .2, h), pared); b.box((-w/2-.1, d/2-2, h/2), (.2, d+4, h), pared); b.box((w/2+.1, d/2-2, h/2), (.2, d+4, h), pared); b.box((0, d/2-2, -.05), (w+.4, d+4.4, .1), piso)
    b.box((0, d-.03, .09), (w, .06, .18), F(zoc)); b.box((0, d-.04, h-.08), (w, .08, .16), F(zoc)); b.box((-w/2+.03, d/2-2, .09), (.06, d+4, .18), F(zoc)); b.box((w/2-.03, d/2-2, .09), (.06, d+4, .18), F(zoc)); b.obj('Cuarto', col, False)
    b = MB(); b.box((0, d/2-2, h+.05), (w+.4, d+4.4, .1), plano('Techo', '#F3E6EE')); b.obj('Techo', col, False).visible_shadow = False
    b = MB(); so = plano('Sol suelo', '#FFF3CF')
    for x in luces:
        for i in range(2):
            for j in range(2):
                x0, y0 = x-1.6+.62*i, d-3.2+.85*j; b.poly([(x0, y0, .006), (x0+.54, y0, .006), (x0+.54+.35, y0+.75, .006), (x0+.35, y0+.75, .006)], so)
    if luces: b.obj('Sol', col, False)
def ventana(b, x, y, z, w=1.5, h=1.5, cort=None):
    ma = F('#FFFFFF'); b.box((x, y-.03, z), (w+.2, .1, h+.2), ma); b.box((x, y-.09, z), (w, .02, h), plano('Cielo vent', '#9CD3FA')); b.ell((x-.2*w, y-.1, z-h*.32), (w*.33, .01, h*.2), plano('Arbol vent', '#7DBB55'), seg=16); b.ell((x+.26*w, y-.1, z-h*.36), (w*.3, .01, h*.16), plano('Arbol vent2', '#5FA344'), seg=16)
    b.box((x, y-.12, z), (.06, .04, h), ma); b.box((x, y-.12, z), (w, .04, .06), ma); b.box((x, y-.18, z-h/2-.12), (w+.4, .28, .07), ma)
    if cort:
        for s in (1, -1):
            for i in range(4): b.tube([(x+s*(w*.56+.10*i-.12), y-.2, z+h/2+.16), (x+s*(w*.56+.11*i-.10), y-.2, z-h/2-.35)], [.075, .085], F(cort), seg=8)
        b.tube([(x-w*.8, y-.2, z+h/2+.2), (x+w*.8, y-.2, z+h/2+.2)], [.03, .03], F('#C98B52'), seg=8, ref=(0, 0, 1))
def cuadro(b, x, y, z, w, h, c, marco='#C98B52'): b.box((x, y-.03, z), (w, .06, h), F(marco)); b.box((x, y-.07, z), (w-.12, .02, h-.12), F(c))
def planta(b, x, y, k=1, mac='#E0602F'):
    b.tube([(x, y, 0), (x, y, .32*k)], [.14*k, .19*k], F(mac), seg=14, round_ends=(False, False))
    for i in range(11): a = i*2.4; r = .22*k*(i % 3)/2; b.ell((x+r*math.cos(a), y+r*math.sin(a), (.5+.055*i)*k), (.13*k, .13*k, .17*k), fondo('Hojas int', '#4FA03A', '#22466A', '#FFFFD8'), seg=8, rings=6)
def silla(b, x, y, c, s=1):
    for dx in (-.2, .2):
        for dy in (-.18, .18): b.box((x+dx, y+dy, .23), (.05, .05, .46), F('#8A5A34'))
    b.box((x, y, .48), (.5, .46, .06), F(c)); b.box((x, y+s*.21, .82), (.5, .05, .55), F(c))
def lampara(b, x, y, z): b.tube([(x, y, z+.9), (x, y, z+.2)], [.012, .012], F('#5A4060'), seg=6); b.tube([(x, y, z+.22), (x, y, z)], [.08, .30], F('#F2B632'), seg=18, round_ends=(False, False)); b.ell((x, y, z), (.1, .1, .1), plano('Luz calida', '#FFF6D8'))
# ------------------------------------------------------------ sets
def s_dormitorio(col):
    cuarto(col, 6.4, 4.2, 3.0, F('#8FC3E8', papel('#A5D2F0', 2.2)), F('#D9A56C', lama('#B98350', 4)), luces=(1.2,)); b = MB(); ventana(b, 1.2, 4.2, 1.75, cort='#F2B632')
    b.box((-1.6, 2.9, .28), (1.7, 2.4, .36), F('#C98B52')); b.box((-1.6, 2.9, .52), (1.6, 2.3, .22), F('#FFFFFF')); b.box((-1.6, 2.45, .60), (1.72, 1.5, .20), F('#2F6FE0')); b.box((-1.6, 1.72, .60), (1.74, .16, .22), F('#FFD23C')); b.ell((-1.6, 3.75, .74), (.55, .26, .16), F('#FFFFFF')); b.box((-1.6, 4.1, .75), (1.8, .1, 1.3), F('#A8703E'))
    b.box((-.35, 3.7, .3), (.55, .5, .6), F('#C98B52')); b.tube([(-.35, 3.7, .6), (-.35, 3.7, .95)], [.03, .03], F('#5A4060')); b.tube([(-.35, 3.7, 1.18), (-.35, 3.7, .92)], [.09, .19], F('#FF8A5C'), seg=14, round_ends=(False, False))
    b.box((2.6, 3.8, .95), (.9, .6, 1.9), F('#E07A3C')); [b.box((2.6, 3.48, .35+.48*i), (.8, .03, .42), F('#F6A35C')) for i in range(4)]
    cuadro(b, -2.3, 4.2, 2.2, .7, .9, '#FF6B6B'); cuadro(b, -1.3, 4.2, 2.25, .8, .6, '#FFD23C'); b.ell((.35, 1.8, .13), (.13, .13, .13), F('#FF5B4A')); b.ell((-.9, 1.1, .012), (1.3, .8, .012), F('#E9F2FF'), seg=32); b.obj('Dormitorio', col, False)
def s_salon(col):
    cuarto(col, 7.6, 4.6, 3.0, F('#F6D9A8', papel('#F9E3BC', 1.6)), F('#C98B5E', lama('#A96F45', 3.5)), luces=(-1.9,)); b = MB(); ventana(b, -1.9, 4.6, 1.75, 1.7, 1.4, '#E0607E')
    b.box((2.3, 4.2, .45), (2.6, .75, .9), F('#5FB8A6')); b.box((2.3, 4.18, .93), (2.7, .82, .07), F('#FFF6E4')); b.box((2.3, 4.45, 2.05), (2.6, .4, .75), F('#5FB8A6')); [b.box((1.45+.85*i, 3.81, .47), (.76, .03, .74), F('#7CCBBA')) for i in range(3)]; [b.box((1.45+.85*i, 4.23, 2.05), (.76, .03, .62), F('#7CCBBA')) for i in range(3)]
    b.tube([(1.7, 4.1, .97), (1.7, 4.1, 1.25)], [.2, .2], F('#D9577B'), seg=16); b.box((3.1, 4.1, 1.12), (.35, .3, .3), F('#C9CED9'))
    b.box((.1, 2.6, .72), (2.3, 1.05, .08), F('#D98F4E')); [b.box((.1+sx, 2.6+sy, .35), (.09, .09, .7), F('#A8703E')) for sx in (-1.02, 1.02) for sy in (-.4, .4)]; silla(b, -.55, 3.35, '#E07A3C'); silla(b, .75, 3.35, '#E07A3C'); silla(b, -1.5, 2.6, '#E07A3C')
    cuadro(b, .1, 4.6, 1.95, 1.0, .8, '#CFE6F5'); planta(b, -3.3, 4.0, 1.2); lampara(b, .1, 2.6, 2.05); b.ell((.1, 1.9, .012), (2.4, 1.3, .012), F('#B7D9C9'), seg=40); b.obj('Salon', col, False)
def vitrina(b, x, y, col):
    b.box((x, y-.2, 1.25), (3.3, .45, 2.5), F('#A8703E')); b.box((x, y-.40, 1.38), (3.05, .1, 2.0), F('#3B2A5C')); b.box((x, y-.24, .17), (3.4, .56, .34), F('#8A5A34')); b.box((x, y-.24, 2.55), (3.45, .56, .14), F('#8A5A34'))
    for i in range(12):
        u, v = x-1.22+.49*(i % 6), 1.86-.72*(i//6); b.box((u, y-.47, v), (.42, .03, .52), F('#F3C33B')); b.box((u, y-.49, v), (.35, .02, .45), F('#CFE6F5')); b.box((u, y-.505, v-.13), (.32, .02, .14), F('#F3C33B'))
        for s, h, cs in ((-1, .05, '#8E63C0'), (1, .03, '#5AA85A')): b.box((u+s*.095, y-.52, v-.10+h/2), (.09, .02, .10), F(cs)); b.ell((u+s*.095, y-.525, v+.0+h/2), (.05, .012, .05), F('#F6F0FB'))
    texto(col, 'CHAMPIONS', (x, y-.54, 2.55), .13, '#FFE27A')
def s_pasillo(col):
    cuarto(col, 11, 4.4, 3.2, F('#F4E3C1'), F('#D8C7E0', loseta('#C3AFD2', 1.6)), '#5FA8A0'); b = MB(); b.box((0, 4.36, .65), (11, .06, 1.3), F('#7CC6B8')); vitrina(b, -2.6, 4.4, col)
    for i in range(9): x = .1+.52*i; b.box((x, 4.15, 1.05), (.50, .5, 2.1), F(['#4F8FD0', '#4F8FD0', '#5B9BDB'][i % 3])); [b.box((x, 3.89, 1.75+.06*k), (.3, .02, .02), F('#2F5FA0')) for k in range(3)]; b.box((x+.17, 3.88, 1.1), (.04, .03, .14), F('#FFD23C')); b.box((x, 3.885, 1.55), (.2, .02, .11), F('#FFFFFF')); texto(col, str(22+i), (x, 3.87, 1.55), .09, '#33405E', ex=.002)
    b.box((-4.9, 4.33, 1.7), (.75, .05, 1.0), F('#FFD23C')); texto(col, 'GRANDE\nCOURSE', (-4.9, 4.29, 1.93), .15, '#C8302E'); texto(col, 'JEUDI', (-4.9, 4.29, 1.50), .22, '#1C55D8'); b.box((0, 2.4, 3.15), (1.6, .3, .08), plano('Luz calida', '#FFF6D8')); planta(b, 5.0, 3.9, 1.3); b.obj('Pasillo', col, False)
def s_casier(col):   # casillero 27 abierto, de cerca
    cuarto(col, 11, 4.4, 3.2, F('#F4E3C1'), F('#D8C7E0', loseta('#C3AFD2', 1.6)), '#5FA8A0'); b = MB()
    for i in range(-3, 4):
        x = i*.95
        if i: b.box((x, 4.1, 1.15), (.92, .5, 2.3), F('#4F8FD0' if i % 2 else '#5B9BDB')); [b.box((x, 3.84, 1.95+.07*k), (.5, .02, .03), F('#2F5FA0')) for k in range(3)]; b.box((x+.33, 3.83, 1.2), (.06, .04, .2), F('#FFD23C')); b.box((x, 3.835, 1.65), (.3, .02, .17), F('#FFFFFF')); texto(col, str(27+i), (x, 3.82, 1.65), .13, '#33405E', ex=.002)
    b.box((0, 4.33, 1.15), (.92, .05, 2.3), F('#23395F')); [b.box((s*.44, 4.1, 1.15), (.04, .5, 2.3), F('#3F78B4')) for s in (1, -1)]; [b.box((0, 4.1, z), (.9, .5, .04), F('#3F78B4')) for z in (.02, .85, 1.62, 2.28)]
    b.box((-.50, 3.42, 1.15), (.05, .86, 2.3), F('#5B9BDB')); b.box((.03, 4.0, .92), (.42, .3, .09), F('#E8603C')); b.box((.03, 3.99, .985), (.40, .28, .04), F('#FFF6E4'))
    for s in (-1, 1): b.ell((s*.17, 3.95, .11), (.12, .2, .075), F('#3FC45A')); b.ell((s*.17, 4.03, .18), (.09, .11, .08), F('#3FC45A')); b.box((s*.17, 3.95, .05), (.2, .38, .04), F('#FFFFFF'))
    b.poly([(-.2, 3.9, 1.66), (.22, 3.9, 1.66), (.22, 4.2, 1.66)], F('#F2D49A')); b.box((.02, 4.05, 1.68), (.36, .24, .05), F('#F2D49A')); b.box((.02, 4.05, 1.72), (.38, .26, .025), F('#7CC04A')); b.box((.02, 4.05, 1.76), (.36, .24, .05), F('#E5BE7C')); b.obj('Casier', col, False)
def s_cantina(col):
    cuarto(col, 11, 5.4, 3.3, F('#FFE8B8'), F('#F2D9C4', loseta('#E0A58A', 1.3)), '#E07A3C', luces=(-3, .4, 3.8)); b = MB(); [ventana(b, x, 5.4, 1.95, 1.8, 1.3) for x in (-3, .4, 3.8)]; b.box((0, 5.36, .55), (11, .06, 1.1), F('#F6A35C'))
    for x, y in ((-2.9, 3.6), (0, 3.6), (2.9, 3.6), (-4, 1.7), (4, 1.7)):
        b.box((x, y, .72), (2.1, .8, .07), F('#7CC6E8')); [b.box((x+s*.85, y, .35), (.08, .6, .7), F('#8D93A8')) for s in (1, -1)]; b.box((x, y+.68, .44), (2.0, .3, .06), F('#D98F4E'))
        for s in (-.6, 0, .6): b.box((x+s, y-.1, .77), (.42, .32, .03), F('#E8603C')); b.ell((x+s, y-.1, .80), (.12, .12, .02), F('#FFFFFF')); b.ell((x+s, y-.1, .83), (.08, .08, .05), F('#F6D36B'))
    [lampara(b, x, 3.4, 2.4) for x in (-2.8, 0, 2.8)]; b.obj('Cantina', col, False)
def s_oficina(col):   # cabina de madame Rose bajo las gradas
    cuarto(col, 6.8, 4.0, 2.9, F('#C9A7D8', papel('#D3B5E0', 1.8)), F('#A8703E', lama('#8A5A34', 4)), '#FFF3D0', luces=(1.9,)); b = MB(); ventana(b, 1.9, 4.0, 1.7, 1.5, 1.2, '#F6A35C'); b.box((-2.4, 3.7, 1.1), (1.5, .5, 2.2), F('#8A5A34'))
    for i in range(4):
        for j in range(3): b.box((-2.84+.45*j, 3.44, .32+.5*i), (.40, .03, .42), F('#B87F4C')); b.ell((-2.84+.45*j, 3.41, .32+.5*i), (.03, .03, .03), F('#FFD23C'))
    for i in range(6): x = -1.1+.36*i; z = 2.15+.22*(i % 2); b.ell((x, 3.97, z), (.15, .03, .15), F('#F3C33B'), seg=20); b.ell((x, 3.94, z), (.12, .02, .12), F('#FFFFFF'), seg=20); b.box((x, 3.91, z+.045), (.014, .01, .09), F('#33203A')); b.box((x+.03, 3.91, z), (.07, .01, .014), F('#33203A'))
    b.tube([(0, 2.5, 0), (0, 2.5, .68)], [.10, .06], F('#8A5A34'), seg=10); b.ell((0, 2.5, .72), (.75, .55, .035), F('#FFF6E4'), seg=36); b.ell((0, 2.5, .70), (.78, .58, .03), F('#D9577B'), seg=36); silla(b, 1.1, 2.6, '#8E63C0'); silla(b, -1.1, 2.6, '#8E63C0'); planta(b, 3.0, 3.4, 1.1, '#5FA8A0'); lampara(b, 0, 2.5, 2.1); b.ell((0, 1.7, .012), (2.2, 1.2, .012), F('#F6D9A8'), seg=40); b.obj('Oficina', col, False)
def casa(b, x, y, w, h, c, t, puerta=None, n=2):
    R = lambda p: Vector((x+p[0], y+p[1], p[2])); b.box(R((0, 2, h/2)), (w, 4, h), F(c)); te = F(t); b.poly([R((-w/2-.3, -.3, h)), R((w/2+.3, -.3, h)), R((w/2+.3, 2, h+1.7)), R((-w/2-.3, 2, h+1.7))], te); b.poly([R((-w/2, 0, h)), R((-w/2, 4, h)), R((-w/2, 2, h+1.6))], F(c)); b.poly([R((w/2, 0, h)), R((w/2, 4, h)), R((w/2, 2, h+1.6))], F(c)); b.box(R((w*.28, 1.4, h+1.3)), (.5, .5, 1.3), F('#D3512F')); b.box(R((0, -.05, .25)), (w+.1, .14, .5), F('#E8C79C'))
    for z in ((1.7, h-1.1) if h > 4 else (1.7,)):
        for i in range(n):
            u = -w/2+w*(i+.5)/n
            if puerta is not None and z < 2 and i == puerta: b.box(R((u, -.06, 1.05)), (1.1, .12, 2.1), F('#FFF6E4')); b.box(R((u, -.13, 1.02)), (.92, .06, 1.98), F('#D9577B')); b.box(R((u, -.17, 1.5)), (.55, .03, .5), F('#CFE6F5')); b.ell(R((u+.34, -.2, 1.0)), (.05, .05, .05), F('#FFD23C')); b.box(R((u, -.4, .06)), (1.3, .7, .12), F('#E8C79C')); continue
            b.box(R((u, -.04, z)), (1.15, .1, 1.35), F('#FFFFFF')); b.box(R((u, -.1, z)), (.98, .04, 1.18), F('#BFE0F0')); b.box(R((u, -.13, z)), (.05, .03, 1.18), F('#FFFFFF')); b.box(R((u, -.13, z)), (.98, .03, .05), F('#FFFFFF')); [b.box(R((u+s*.80, -.08, z)), (.38, .07, 1.36), F('#4F9C80')) for s in (1, -1)]; b.box(R((u, -.22, z-.76)), (1.15, .24, .17), F('#E0602F'))
            for k in range(7): b.ell(R((u-.48+.16*k, -.24, z-.63)), (.10, .09, .09), F('#4FA03A'), seg=8, rings=6); b.ell(R((u-.48+.16*k, -.33, z-.60)), (.035,)*3, F(['#FF5B8A', '#FFD23C', '#FFFFFF'][k % 3]), seg=6, rings=4)
def arbolito(col, x, y, s, ms=[]):
    hoj = fondo('Hojas', '#3F8F2C', '#22466A', '#FFFFD8', tex=DE.hojas); k = 'Copa set'
    if k not in bpy.data.meshes: m = DE.arbol_mesh(1, col, hoj); m.name = k; [bpy.data.objects.remove(o) for o in list(col.objects) if o.name.startswith('Copa')]
    o = bpy.data.objects.new('Arbol', bpy.data.meshes[k]); col.objects.link(o); o.scale = (s,)*3; o.location = (x, y, 1.7+s*.75); o.rotation_euler = (0, 0, x); b = MB(); b.tube([(x, y, 0), (x, y, 1.7+s*.4)], [.2*s, .15*s], fondo('Tronco', '#7A4B34'), seg=10); b.obj('Tronco', col)
def s_calle(col):
    DE.suelo(col); DE.cielo(col); [bpy.data.objects.remove(o) for o in list(col.objects) if o.name.startswith(('Lineas', 'Grietas'))]; b = MB()
    cs = [('#F0B78F', '#6A7391'), ('#F6D98A', '#D9683C'), ('#B9D9C4', '#6A7391'), ('#F2A9A0', '#D9683C'), ('#CFC0E8', '#6A7391'), ('#F6E3B8', '#D9683C'), ('#A9CDE6', '#6A7391')]
    for i in range(7): casa(b, -21+6.6*i, 9+.4*(i % 2), 5.6, 5.2 if i % 2 else 3.4, *cs[i], puerta=1 if i == 3 else 0, n=3 if i % 2 else 2)
    b.box((0, 7.0, .06), (70, 2.6, .12), F('#E8CDB4')); b.box((0, 3.2, .004), (70, 5.0, .008), F('#8B8296')); [b.box((-30+2.4*i, 3.2, .012), (1.3, .13, .008), F('#FFF6E4')) for i in range(26)]; b.box((0, 5.75, .07), (70, .18, .14), F('#FFF6E4'))
    b.tube([(4.9, 6.2, 0), (4.9, 6.2, 2.6)], [.05, .05], F('#33405E')); b.box((4.9, 6.2, 2.6), (.75, .06, .6), F('#1C55D8')); texto(col, 'BUS', (4.9, 6.15, 2.6), .27, '#FFFFFF')
    for x in (-9.5, 10.6): b.tube([(x, 6.4, 0), (x, 6.4, 3.3)], [.07, .05], F('#24504E')); b.ell((x, 6.4, 3.5), (.18, .18, .24), plano('Luz calida', '#FFF6D8'))
    b.obj('Calle', col, False); [arbolito(col, x, 7.6, s) for x, s in ((-14, 1.5), (-5.2, 1.3), (7.7, 1.45), (15, 1.6))]
def s_lina(col):   # puerta de la casa de Lina, de cerca
    DE.suelo(col); DE.cielo(col); [bpy.data.objects.remove(o) for o in list(col.objects) if o.name.startswith(('Lineas', 'Grietas'))]; b = MB(); casa(b, 0, 6.5, 8.4, 5.4, '#F6D98A', '#D9683C', puerta=1, n=3); casa(b, -9.5, 8, 6, 3.4, '#B9D9C4', '#6A7391', n=2); casa(b, 9.5, 8, 6, 3.4, '#F2A9A0', '#6A7391', n=2); b.box((0, 4.6, .012), (1.5, 3.4, .02), F('#E8CDB4'))
    for i in range(24):
        x = -7+.6*i
        if abs(x) > 1.1: b.box((x, 2.9, .4), (.12, .05, .8), F('#FFFFFF')); b.box((x+.3, 2.9, .55), (.6, .04, .08), F('#FFFFFF')); b.ell((x, 6.1, .25), (.32, .25, .28), F('#4FA03A'), seg=10, rings=7); b.ell((x, 5.85, .4), (.05,)*3, F('#FF5B8A'), seg=6, rings=4)
    b.obj('Casa de Lina', col, False); arbolito(col, -5.6, 5.0, 1.5); arbolito(col, 5.9, 5.4, 1.35)
def s_linain(col):   # cuarto de Lina
    cuarto(col, 6.8, 4.2, 2.9, F('#F2B8C6', papel('#F6C8D3', 1.8)), F('#D9A56C', lama('#B98350', 4)), luces=(-1.8,)); b = MB(); ventana(b, -1.8, 4.2, 1.7, 1.4, 1.3, '#8E63C0'); b.box((1.9, 3.8, .72), (2.0, .7, .07), F('#FFF6E4')); [b.box((1.9+s*.9, 3.8, .35), (.08, .6, .7), F('#D9577B')) for s in (1, -1)]; b.box((2.3, 3.95, 1.08), (.75, .06, .5), F('#33405E')); b.box((2.3, 3.91, 1.08), (.68, .02, .43), plano('Pantalla', '#8FE3FF')); silla(b, 1.5, 3.2, '#8E63C0', -1)
    for i in range(3): b.box((1.6, 4.05, 1.65+.42*i), (1.5, .28, .04), F('#C98B52')); [b.box((1.0+.1*k, 4.05, 1.81+.42*i), (.08, .2, .22+.05*(k*i % 3)), F(['#E8603C', '#4FB3BF', '#FFD23C', '#8E63C0', '#79B84A'][(k+i) % 5])) for k in range(11)]
    b.ell((0, 2.6, .70), (.85, .6, .04), F('#5FB8A6'), seg=36); b.tube([(0, 2.6, 0), (0, 2.6, .66)], [.12, .07], F('#3F8F80')); b.box((-.2, 4.17, 1.75), (1.0, .05, .7), F('#C98B52')); [b.box((-.5+.3*i, 4.13, 1.75+.12*(i % 2)), (.2, .02, .24), F(['#FFFFFF', '#FFD23C', '#8FE3FF'][i])) for i in range(3)]; b.ell((0, 1.8, .012), (2.2, 1.2, .012), F('#E9D9F6'), seg=40); planta(b, -3.0, 3.6, 1.0); b.obj('Cuarto de Lina', col, False)
def pista(b, y0, y1, xa=-60, xb=60, meta=None):
    b.poly([(xa, y0, .006), (xb, y0, .006), (xb, y1, .006), (xa, y1, .006)], plano('Pista', '#D2694C')); n = 8; li = plano('Linea pista', '#FBF3EE'); st = (y1-y0)/n
    for i in range(n+1): y = y0+st*i; b.poly([(xa, y-.035, .010), (xb, y-.035, .010), (xb, y+.035, .010), (xa, y+.035, .010)], li)
    if meta is not None:
        for i in range(4):
            for j in range(24): x, y = meta+.25*i, y0+(y1-y0)*j/24; q = (y1-y0)/24; b.poly([(x, y, .012), (x+.25, y, .012), (x+.25, y+q, .012), (x, y+q, .012)], li if (i+j) % 2 else plano('Cuadro negro', '#2A2440'))
def s_estadio(col, gente=False):
    DE.cielo(col); b = MB(); b.poly([(-90, -40, 0), (90, -40, 0), (90, 40, 0), (-90, 40, 0)], F('#7DB956', lama('#8CC765', .14))); pista(b, -4, 4, meta=8); rn = random.Random(5); cs = ['#4FA0C8', '#D9A227', '#C0392B', '#5AA85A', '#8E63C0', '#D8748F', '#E08A3C', '#F1EAFA', '#A9BC3A']; pl = ['#4A2E1E', '#1B1526', '#DDA23A', '#6E371D', '#C0561E', '#33202A']
    b.box((0, 6.2, .55), (90, .25, 1.1), F('#1C55D8')); [texto(col, s, (-32+8*i, 6.05, .55), .62, '#FFFFFF') for i, s in enumerate(['FINALE', 'VITESSE', 'FINALE', 'CHRONO', 'FINALE', 'VITESSE', 'FINALE', 'CHRONO', 'FINALE'])]
    for r in range(9):
        y, z = 7.6+1.05*r, .9+.62*r; b.box((0, y, z/2), (90, 1.05, z), F('#D9D3E6' if r % 2 else '#C9C1DB'))
        for i in range(110):
            x = -30+.55*i+.27*(r % 2)
            if gente and rn.random() < .86: c = rn.choice(cs); h = rn.choice(pl); u = rn.uniform(0, .10); b.tube([(x, y, z+.0), (x, y, z+.42+u)], [.15, .12], F(c), seg=8); b.ell((x, y-.02, z+.72+u), (.21, .20, .21), F('#F6EDFA'), seg=12, rings=8); b.ell((x, y+.04, z+.78+u), (.225, .21, .19), F(h), seg=12, rings=8); [b.box((x+s*.07, y-.215, z+.70+u), (.035, .02, .07), plano('Ojo f', '#210062')) for s in (1, -1)]; b.ell((x, y-.20, z+.60+u), (.05, .03, .028), plano('Ojo f', '#210062'), seg=8, rings=6)
            if gente and rn.random() < .4: [b.tube([(x+s*.13, y-.05, z+.38), (x+s*.24, y-.08, z+.85+.2*rn.random())], [.04, .045], F('#F6EDFA'), seg=6) for s in (1, -1)]
    b.box((0, 18.2, 7.7), (92, 9.5, .3), F('#F4F0FA')); [b.box((-42+7*i, 17.0, 6.5), (.25, .25, 3.0), F('#8D93A8')) for i in range(13)]
    for i in range(12): x = -38+7*i; b.tube([(x, 13.8, 7.8), (x, 13.8, 10.4)], [.05, .05], F('#8D93A8')); c = ['#E8475E', '#FFD23C', '#38C6F4', '#7BD84F'][i % 4]; b.poly([(x, 13.8, 10.4), (x+1.7, 13.8, 10.1), (x+1.5, 13.8, 9.3), (x, 13.8, 9.5)], F(c))
    b.obj('Estadio', col, False); b = MB()
    for y in (-4.6, 4.6):
        for i in range(14): b.box((8.5, y, .13+.26*i), (.2, .2, .26), F('#E2553A') if i % 2 else F('#FFF6E4'))
    b.box((8.5, 0, 3.4), (.2, 9.6, .95), F('#1C55D8')); [texto(col, 'ARRIVÉE', (8.5+s*.12, 0, 3.4), .95, '#FFD23C', rz=s*pi/2) for s in (1, -1)]; b.obj('Arco', col, False)
def s_patio(col):
    DE.decorado(col, col); bpy.data.objects['Lineas de la cancha'].hide_render = True; b = MB(); b.poly([(-40, -4.0, .006), (40, -4.0, .006), (40, -.5, .006), (-40, -.5, .006)], plano('Pista', '#D2694C')); li = plano('Linea pista', '#FBF3EE')
    for i in range(5): y = -4.0+.875*i; b.poly([(-40, y-.03, .009), (40, y-.03, .009), (40, y+.03, .009), (-40, y+.03, .009)], li)
    for i in range(4):
        for j in range(16): x, y = 12+.22*i, -4.0+3.5*j/16; b.poly([(x, y, .011), (x+.22, y, .011), (x+.22, y+3.5/16, .011), (x, y+3.5/16, .011)], li if (i+j) % 2 else plano('Cuadro negro', '#2A2440'))
    for y in (-4.35, -.15):
        for i in range(12): b.box((12.4, y, .11+.22*i), (.16, .16, .22), F('#E2553A') if i % 2 else F('#FFF6E4'))
    b.box((12.4, -2.25, 2.40), (.16, 4.6, .74), F('#1C55D8')); texto(col, 'ARRIVÉE', (12.3, -2.25, 2.39), .66, '#FFD23C', rz=-pi/2); b.obj('Pista', col, False)
def s_recreo(col):   # patio un dia normal: sin fiesta
    DE.decorado(col, col)
    for o in list(col.objects):
        if o.name.startswith(('Caseta', 'Globos', 'Banderines', 'Texto C', 'Texto B', 'Texto P')): bpy.data.objects.remove(o)
# nombre: (set, x, y, altura, giro en grados, focal mm, horizonte (fraccion desde arriba), desenfoque)
L = {
 'dormitorio': ('dormitorio', 0, -4.2, 1.15, 0, 30, .44, 0.4), 'cama': ('dormitorio', -1.2, -.9, 1.35, 8, 28, .42, 0.4),
 'salon': ('salon', 0, -4.2, 1.2, 0, 29, .43, 0.5), 'foto': ('salon', .1, 1.4, 1.9, 0, 38, .5, 0.3), 'cocina': ('salon', 1.4, -1.4, 1.25, -10, 30, .43, 0.6),
 'pasillo': ('pasillo', -.6, -3.8, 1.2, 0, 27, .43, 0.5), 'vitrina': ('pasillo', -2.6, -.3, 1.35, 0, 34, .47, 0.2), 'affiche': ('pasillo', -4.2, .8, 1.5, 6, 34, .46, 0.3), 'casier': ('casier', 0, .2, 1.2, 0, 30, .47, 0.2),
 'cantina': ('cantina', 0, -4.4, 1.3, 0, 27, .42, 0.6), 'cantina2': ('cantina', 2.4, -1.6, 1.25, 24, 30, .42, 0.7),
 'oficina': ('oficina', 0, -3.9, 1.15, 0, 30, .44, 0.5), 'mesa': ('oficina', 0, .3, 1.15, 0, 34, .42, 0.6), 'cajones': ('oficina', -1.5, .3, 1.2, 14, 32, .45, 0.5),
 'calle': ('calle', 1.5, -4.6, 1.2, 0, 28, .47, 0.7), 'calle2': ('calle', -5, -1.5, 1.1, -52, 26, .47, 0.7), 'calle3': ('calle', 11, -2, 1.3, 40, 30, .47, 0.7),
 'casa_lina': ('lina', 0, -3.2, 1.15, 0, 30, .46, 0.5), 'puerta': ('lina', 0, .6, 1.2, 0, 30, .47, 0.4), 'cuarto_lina': ('linain', 0, -3.9, 1.15, 0, 30, .44, 0.5), 'cuarto_lina2': ('linain', 1.4, -.8, 1.2, 26, 32, .44, 0.7),
 'recreo': ('recreo', 1.0, -5.0, 1.15, 0, 28, .47, 0.7), 'recreo2': ('recreo', -1.0, -4.5, 1.15, 52, 30, .47, 0.7), 'recreo3': ('recreo', 4.0, 0, 1.2, -62, 30, .47, 0.7),
 'patio': ('patio', 2.5, -10.0, 1.3, 0, 28, .47, 0.7), 'patio2': ('patio', -4.5, -8.0, 1.0, 38, 30, .50, 0.7), 'salida': ('patio', -2.0, -2.25, 1.0, 90, 30, .50, 0.7), 'meta': ('patio', 6.2, -2.25, 1.15, -90, 28, .47, 0.6), 'patio3': ('patio', 6, -2, 1.15, 14, 30, .47, 0.7),
 'estadio': ('estadio', 0, -9.5, 1.4, 0, 27, .55, 0.6), 'pista_larga': ('estadio', -6, 0, 1.2, -90, 28, .52, 0.6), 'pista_atras': ('estadio', 4, 0, 1.2, 90, 28, .52, 0.7), 'gradas': ('estadio', -8, .5, 1.3, 10, 34, .62, 0.4), 'estadio_meta': ('estadio', 2.0, -7, 1.3, -40, 28, .52, 0.6),
}
if __name__ == '__main__':
    sal = sys.argv[1]; Q = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] != 'todo' else list(L); pct = int(sys.argv[3]) if len(sys.argv) > 3 else 100; os.makedirs(sal, exist_ok=True); act = None
    for nm in sorted(Q, key=lambda k: L[k][0]):
        st, x, y, hc, gi, mm, hz, bl = L[nm]
        if os.path.exists(f'{sal}/{nm}.json') and pct == 100: continue
        if st != act:
            sc, col = nuevo(); t0 = time.time(); globals()['s_'+st](col); act = st; cd = bpy.data.cameras.new('C'); cam = bpy.data.objects.new('C', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.clip_end = 400; cd.clip_start = .05
            sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(sol); sol.rotation_mode = 'QUATERNION'; rd = sc.render; rd.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'Standard'; sc.view_layers[0].samples = 6; rd.resolution_x, rd.resolution_y, rd.resolution_percentage = W, HH, pct; rd.image_settings.file_format = 'PNG'; rd.image_settings.color_mode = 'RGB'; rd.use_compositing = False; rd.use_persistent_data = True
            for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)): hasattr(sc.eevee, k) and setattr(sc.eevee, k, v)
        psi = math.radians(gi); cam.location = (x, y, hc); cam.rotation_euler = (pi/2, 0, psi); cd.lens = mm; cd.shift_y = -(.5-hz)*HH/W   # verticales rectas
        a = psi+math.radians(-38); sol.rotation_quaternion = Vector((-math.sin(a)*.62, math.cos(a)*.62, -.78)).to_track_quat('-Z', 'Y'); t = time.time(); rd.filepath = f'{sal}/{nm}.png'; bpy.ops.render.render(write_still=True)
        if st == 'estadio':   # arco solo, para ponerlo delante del publico
            oc = {o: o.hide_render for o in sc.objects}; [setattr(o, 'hide_render', not o.name.startswith(('Arco', 'T ARR')) and o.type != 'LIGHT') for o in sc.objects]; rd.film_transparent = True; rd.image_settings.color_mode = 'RGBA'; rd.filepath = f'{sal}/{nm}_arco.png'; bpy.ops.render.render(write_still=True)
            [setattr(o, 'hide_render', v) for o, v in oc.items()]; rd.film_transparent = False; rd.image_settings.color_mode = 'RGB'
        if pct == 100: json.dump(dict(f=mm/36*W, hz=hz*HH, hc=hc, w=W, h=HH, bl=bl, set=st, x=x, y=y, giro=gi), open(f'{sal}/{nm}.json', 'w'))
        print('LAMINA', nm, round(time.time()-t, 1), flush=True)
