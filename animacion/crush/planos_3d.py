"""Planos de «¿Y si tu crush te manda un mensaje a las 3 de la madrugada?».  (frase, decorado, camara, actores, opciones)"""
import os, sys
_a = os.path.dirname(os.path.abspath(__file__)); from cosas import PERS, OBJS, CUARTOS
s_ = open(os.path.join(_a, '..', 'un-dollar', 'planos_3d.py')).read(); exec(s_[:s_.index("P['01_0']")]); exec(next(l for l in s_.split('\n') if l.startswith('def cel(')))
def cel(n, tam=.95, xy=(.05, -.30), **k): return dict(G(n, tam, xy, osc=1.5, **k), cam=(xy[0], xy[1], 1.16))
P = {}; C, S_, E_ = 'cuarto3', 'sala3', 'escuela'; LU = ['luna']; BOR = (-1.6, 1.98); MA = (-1.6, 2.25, .72, 1.15)
manta = lambda **k: W('manta', *MA, pop=0, yaw=0, **k)
def T3(n, x=.3, y=1.5, cam='pm heroe fijo', fx=(), **k): return [H(x, y, '0 telefono')], O(obj=[cel(n, **k)], fx=LU+list(fx))
def tel(f, n, **k): a, o = T3(n, **k); return (f, C, 'pm heroe fijo', a, o)
MC = M('celular', tam=.30, sube=.10)
DORM = '0 z:.62 tumbado duerme yaw:0'
# ================= 1. las tres
P['01_0'] = [
 ('', 'cielo3', 'pg x=0 y=-3 h=3.4 suelo', [], O(obj=[G('reloj03', .62, (0, 0), osc=2)], fx=['rad'])),
 ('tu crush', 'lina3', 'pd lina golpe', [L(0, .9, '0 saluda feliz mira:cam')], O(obj=[G('corazon', .34, (.58, .30), osc=10)], fx=['rad'])),
 ('te manda', C, 'pm x=-.35 y=3.4 in h=.1', [], O(obj=[G('chat_vibra', .86, osc=18)], fx=LU+['rad'])),
 ('tres de la madrugada', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[N('3:00', .95)], fx=LU)),
 ('Estás durmiendo', C, 'pe x=-1.5 y=3.0 grua h=.35 a=38', [H(-1.6, 2.95, DORM)], O(obj=[manta(), N('Zzz', .5, (.45, .5), col='#8FE3FF')], fx=LU)),
 ('Babeando', C, 'pp x=-1.6 y=3.5 in h=-.78 a=30', [H(-1.6, 2.95, DORM)], O(obj=[manta(), G('gota', .13, (.16, -.28))], fx=LU)),
 ('tu celular vibra', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('chat_vibra', .86, osc=18)], fx=LU+['rad'])),
 ('Abres un ojo', C, 'pp heroe in', [H(-1.6, 3.1, '0 z:.50 sienta duerme mira:cam; .5 sueno rasca')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0)], fx=LU)),
 ('Miras la pantalla', C, 'pm heroe in', [H(-1.6, 3.1, '0 z:.50 sienta telefono sueno; .8 susto')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0), MC], fx=LU)),
 ('Es ella', C, 'px heroe golpe', [H(-1.6, 3.1, '0 z:.50 sienta mejillas susto mira:cam')], O(obj=[G('corazon', .30, (.60, .42), t0=.3, osc=12)], fx=LU+['rad']))]
P['01_1'] = [
 ('', E_, 'pd lina in', [L(0, -1.0, '0 saluda feliz mira:cam; 2 jarras sonrie'), *gente(FON, '0 aplaude feliz mira:lina')], O(obj=[N('LINA', .5, (.52, .50), col='#FF8FB8')], barre=1)),
 ('La que te gusta', E_, 'pe heroe+lina in', [H(-1.0, -.6, '0 jarras sueno mira:lina'), L(1.0, .4, '0 saluda feliz mira:cam')], O(obj=[W('corazon', -1.0, -.5, 1.65, .34, osc=10)])),
 ('La que un día', E_, 'pd lina+heroe in', [L(-.42, -1.0, '0 oferta habla mira:heroe'), H(.42, -1.0, '0 cae susto mira:lina')], O()),
 ('un lápiz', E_, 'pm heroe golpe', [H(0, -1.0, '0 da susto mira:cam')], O(obj=[M('lapiz', tam=.34)])),
 ('Todavía guardas', C, 'pm heroe in', [H(.3, 1.5, '0 mano sueno mira:cam')], O(obj=[M('lapiz', tam=.34, osc=4)], fx=LU, barre=1)),
 ('Tiene nombre', C, 'pm heroe golpe', [H(.3, 1.5, '0 oferta feliz')], O(obj=[G('lapiz_vivo', .66, (.50, .12), osc=6), N('ROBERTO', .8, (0, -.6))], fx=['rad']))]
P['01_2'] = [
 ('', C, 'pd heroe in', [H(.3, 1.5, '0 telefono susto')], O(obj=[MC], fx=LU)),
 tel('El mensaje dice', 'chat_lina'),
 ('Dos palabras', C, 'pp heroe in', [H(.3, 1.5, '0 dedo serio dice mira:cam')], O(obj=[N('2', .3, (.6, .45))], fx=LU)),
 ('y ya no vas', C, 'pp heroe golpe', [H(-1.6, 3.1, '0 z:.50 sienta apoya susto mira:cam')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0)], fx=LU+['rad']))]
# ================= 2. la respuesta
P['02_0'] = [
 ('', C, 'pd heroe golpe', [H(0, 1.5, '0 mejillas susto mira:cam; .8 tiembla susto mejillas')], O(fx=LU+['rad'], barre=1)),
 ('Está triste', 'lina3', 'pd lina in', [L(0, 1.0, '0 mejillas llora mira:cam')], O(obj=[N('?', .28, (.6, .4))], fx=LU)),
 ('Está en peligro', 'lina3', 'pd lina golpe', [L(0, 1.0, '0 arriba susto mira:cam')], O(obj=[N('?', .28, (.6, .4))], fx=LU)),
 ('La persigue un oso', 'cielo3', 'pe lina sigue d=1.25', [L(-1.2, -1.0, '0 susto', va=[(0, -1.2, -1.0), (2.4, 2.8, -1.0)], modo='corre')], O(obj=[dict(n='oso', tam=1.35, va=[(0, -2.7, -.8, .72), (2.4, 1.4, -.8, .72)], osc=9, pop=0)], fx=LU)),
 ('O será que', C, 'pp heroe in', [H(0, 1.5, '0 piensa duda mira:cielo; 1.0 mejillas feliz mira:cam')], O(obj=[G('corazon', .26, (.62, .42), t0=.8, osc=10)], fx=LU)),
 ('Das una vuelta', C, 'pe heroe grua', [H(1.6, 1.6, '0 piensa serio', va=[(0, 1.6, 1.6), (.8, .4, .8), (1.7, -.9, 1.1), (2.6, .5, 2.0), (3.4, 1.5, 1.4), (4.4, 0, .8)], manos=1)], O(obj=[N('14 VUELTAS', .75, t0=1.7)], fx=LU))]
P['02_1'] = [
 ('', C, 'pp heroe in', [H(.3, 1.5, '0 arriba duerme mira:cam; .7 oferta sonrie')], O(fx=LU)),
 tel('Escribes', 'chat_si'),
 ('Muy seco', C, 'pp heroe golpe', [H(.3, 1.5, '0 dedo serio mira:cam')], O(fx=LU)),
 tel('Escribes siiiií', 'chat_siii', fx=['rad']),
 ('Muy loco', C, 'pd heroe golpe', [H(.3, 1.5, '0 baila risa mira:cam')], O(fx=LU+['confeti'])),
 tel('Escribes buenas', 'chat_estimada'),
 ('Qué eres', 'cine', 'pd heroe in', [H(0, -.6, '0 jarras serio dice mira:cam')], O(obj=[M('maletin', S='L', tam=.42, sube=-.16)], barre=1)),
 ('También lo borras', C, 'pp heroe in', [H(.3, 1.5, '0 mejillas triste mira:cam')], O(fx=LU))]
P['02_2'] = [
 ('', C, 'pm x=-.35 y=3.4 in h=.1', [], O(obj=[G('reloj0310', .62, gira=360)], fx=LU)),
 ('llevas cuarenta', C, 'pe heroe orb', [H(.3, 1.4, '0 sienta telefono sueno mira:cam')], O(obj=[N('40 ESCRITOS', .75)], fx=LU)),
 ('Y cero', C, 'pd heroe golpe', [H(.3, 1.4, '0 sienta oferta triste mira:cam')], O(obj=[N('0 ENVIADOS', .75, col='#FF8FA3')], fx=LU)),
 ('Pero por fin', C, 'pd heroe golpe', [H(.3, 1.5, '0 dedo feliz mira:cam')], O(fx=LU+['rad'])),
 ('Corto', C, 'pp heroe in', [H(.3, 1.5, '0 cruza pillo mira:cam')], O(fx=LU)),
 tel('Dice hola', 'chat_escribe_hola'),
 ('Cierras los ojos', C, 'px heroe golpe tc=.9', [H(.3, 1.5, '0 telefono duerme mira:cam; 1.1 susto')], O(fx=LU))]
# ================= 3. los tres puntitos
P['03_0'] = [
 tel('', 'chat_hola1'), tel('Dos palomitas', 'chat_hola2'), tel('Azules', 'chat_hola3', fx=['rad']),
 ('Lo ha leído', C, 'pp heroe golpe', [H(.3, 1.5, '0 mejillas susto mira:cam')], O(fx=LU+['rad'])),
 tel('aparecen los tres', 'chat_puntos'),
 ('Lina está', 'lina3', 'pd lina in', [L(0, .9, '0 telefono pillo')], O(obj=[M('celular', en='lina', tam=.30, sube=.10)], fx=LU, barre=1))]
P['03_1'] = [
 ('', C, 'pd heroe in', [H(.3, 1.4, '0 sienta telefono serio')], O(obj=[MC, N('1 MIN', .55)], fx=LU, barre=1)),
 ('Pasan dos', C, 'pd heroe orb', [H(.3, 1.4, '0 sienta telefono sueno')], O(obj=[MC, N('2 MIN', .55)], fx=LU)),
 ('Qué escribe', 'lina3', 'pm lina golpe', [L(0, .9, '0 mano pillo mira:cam')], O(obj=[G('libro', .56, (.12, -.42), osc=3)], fx=LU)),
 tel('Los puntitos', 'chat_sinpuntos'),
 ('Dejas de respirar', C, 'pp heroe in', [H(.3, 1.5, '0 boca susto mira:cam')], O(fx=LU)),
 tel('Los puntitos vuelven', 'chat_puntos'),
 ('Vuelves a respirar', C, 'pp heroe out', [H(.3, 1.5, '0 arriba feliz mira:cam; .6 oferta duerme')], O(fx=LU))]
P['03_2'] = [
 ('', C, 'px heroe in', [H(.3, 1.5, '0 mejillas sueno mira:cielo')], O(fx=LU)),
 ('en el cine', 'cine', 'pd heroe+lina in', [H(-.55, .95, '0 z:.12 sienta feliz mira:lina'), L(.55, .95, '0 z:.12 sienta feliz mira:heroe')], O(obj=[W('palomitas', 0, .55, .62, .42)], barre=1)),
 ('Ya se fueron', 'lago', 'pe heroe+lina in', [H(-.6, -.2, '0 salta victoria risa mira:cam'), L(.6, -.2, '0 arriba risa mira:cam')], O(obj=[W('sombrilla', 1.7, .9, 1.05, 1.9), W('pelota', -1.5, -.4, .27, .52, bota=.6)])),
 ('Ya tienen un perro', 'lago', 'pd heroe+lina fijo', [H(-.75, -.2, '0 rodillas feliz mira:suelo'), L(.75, -.2, '0 aplaude feliz mira:suelo')], O(obj=[W('perro', 0, -.55, .42, .72, osc=5)])),
 ('El perro también', 'lago', 'pm x=0 y=-.5 golpe h=-.95', [], O(obj=[W('perro', 0, -.5, .42, .82, osc=8, pop=0), N('ROBERTO', .75, (0, .7))], fx=['rad']))]
P['03_3'] = [
 ('', C, 'pd heroe in', [H(.3, 1.5, '0 telefono feliz; .9 duda')], O(obj=[MC], fx=LU, barre=1)),
 tel('la pantalla se pone', 'bateria', fx=['rad']),
 ('uno por ciento uno', C, 'px heroe golpe tc=.8', [H(.3, 1.5, '0 boca susto mira:cam; .7 mejillas susto')], O(fx=LU+['rad']))]
# ================= 4. la mision
P['04_0'] = [
 ('', C, 'pd heroe in', [H(.3, 1.5, '0 dedo serio dice mira:cam')], O(obj=[G('cargador', .40, (.62, .10), t0=.4)], fx=LU, barre=1)),
 ('Y entre tu cama', S_, 'pg x=0 y=1.4 grua', [], O(fx=['noche'])),
 ('Sales de puntitas', S_, 'pe heroe sigue', [H(-2.4, .5, '0 equilibrio serio', va=[(0, -2.4, .5), (2.6, -1.2, .5)], modo='puntitas', manos=1)], O(fx=['noche'])),
 ('El piso cruje', S_, 'pm x=-1.2 y=.5 golpe h=-1.28', [H(-1.2, .5, '0 pisa')], O(obj=[N('CRAC', .5, (.45, .5), rot=-8, t0=.4)], fx=['noche'])),
 ('Te congelas', S_, 'pd heroe golpe', [H(-1.2, .5, '0 equilibrio susto mira:cam')], O(fx=['noche'])),
 ('Das otro paso', S_, 'pe heroe suelo', [H(-1.2, .5, '0 pisa equilibrio serio mira:suelo; 1.2 equilibrio susto')], O(obj=[N('¡CRAAAC!', .75, rot=6, t0=1.0)], fx=['noche'])),
 ('Desde cuándo', S_, 'pp heroe in', [H(-1.2, .5, '0 oferta enojo dice mira:cam')], O(fx=['noche']))]
P['04_1'] = [
 ('', S_, 'pm x=1.2 y=.9 in h=-.95', [], O(obj=[W('ojos', 1.2, .9, .50, .42, pop=0)], fx=['noche'])),
 ('Un ladrón', S_, 'pp heroe golpe', [H(-.6, .5, '0 boca susto mira:cam')], O(obj=[N('?', .28, (.6, .4))], fx=['noche'])),
 ('Un fantasma', S_, 'pd heroe in', [H(-.7, .5, '0 mejillas susto mira:der')], O(obj=[W('fantasma', .5, .8, .85, .9, osc=5)], fx=['noche'])),
 ('No Es el gato', S_, 'pm x=1.2 y=.9 golpe h=-1.08', [], O(obj=[W('gato', 1.2, .9, .36, .72, pop=0, osc=2)], fx=['noche'])),
 ('Tú miras', S_, 'pd heroe in', [H(-.45, .5, '0 cae serio mira:der')], O(obj=[W('gato', .55, .5, .36, .72, pop=0, yaw=-50)], fx=['noche'])),
 ('Y sin darte', S_, 'pm x=0 y=.6 golpe h=-1.30', [H(0, .75, '0 pie; .8 pisa')], O(obj=[W('bloque', .02, .32, .09, .30, pop=0, yaw=15)], fx=['noche'])),
 ('No puedes gritar', S_, 'pd heroe golpe', [H(0, .6, '0 boca susto mira:cam; .8 tiembla boca llora')], O(fx=['noche', 'rad'])),
 ('Gritas con los', S_, 'px heroe in', [H(0, .6, '0 boca susto mira:cam')], O(fx=['noche', 'rad'])),
 ('Gritas con las', S_, 'px heroe golpe', [H(0, .6, '0 mejillas susto mira:cam')], O(fx=['noche', 'rad']))]
P['04_2'] = [
 ('', S_, 'pm heroe in', [H(.6, .8, '0 arriba feliz mira:cam')], O(obj=[M('cargador', tam=.42)], fx=['noche'])),
 ('Lo conectas', S_, 'pm heroe fijo', [H(.6, .8, '0 telefono')], O(obj=[cel('carga')], fx=['noche', 'rad'])),
 ('Y entonces', S_, 'pp heroe golpe tc=1.0', [H(.6, .8, '0 telefono feliz; 1.0 alto susto mira:cam')], O(fx=['lampara', 'flash'])),
 ('Es tu papá', S_, 'pd papa golpe', [A('papa', -.6, .8, '0 mano enojo mira:cam')], O(obj=[M('pantufla', en='papa', tam=.36, sube=.06)], fx=['lampara'], barre=1)),
 ('Qué haces', S_, 'pd papa+heroe in', [A('papa', -.75, .7, '0 mano enojo dice mira:heroe'), H(.65, .7, '0 atras susto mira:papa')], O(obj=[M('pantufla', en='papa', tam=.36, sube=.06)], fx=['lampara'])),
 ('Escondes el', S_, 'pp heroe in', [H(.65, .7, '0 jarras pillo mira:cam; 1.2 rasca duda mira:cam')], O(fx=['lampara'])),
 ('estoy regando', S_, 'pd heroe in', [H(-.45, .6, '0 oferta risa dice mira:cam')], O(obj=[W('planta_falsa', .65, .6, .46, .95)], fx=['lampara'])),
 ('Tu papá mira', S_, 'pd papa in', [A('papa', -.6, .7, '0 cae duda mira:der')], O(obj=[W('planta_falsa', .75, .6, .46, .95, pop=0)], fx=['lampara'])),
 ('Es de plástico', S_, 'pm x=0 y=.6 golpe h=-1.0', [], O(obj=[W('planta_falsa', 0, .6, .50, 1.0, pop=0)], fx=['lampara'])),
 ('Buenas noches', S_, 'pe papa+heroe out', [A('papa', -.4, .8, '0 cae sueno', va=[(.5, -.4, .8), (3.2, -2.8, .9)]), H(1.0, .7, '0 mejillas susto mira:papa')], O(fx=['lampara']))]
# ================= 5. el mensaje
P['05_0'] = [
 ('', C, 'pe heroe sigue', [H(1.6, 1.3, '0 mejillas susto', va=[(0, 1.9, 1.3), (1.6, .3, 1.5)], modo='corre')], O(fx=LU, barre=1)),
 ('Y el celular', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('chat_vibra', .86, osc=18)], fx=LU+['rad'])),
 ('Respiras hondo', C, 'pp heroe in', [H(.3, 1.5, '0 telefono duerme; 1.0 sonrie')], O(obj=[MC], fx=LU)),
 tel('Perdón', 'chat_perdon')]
P['05_1'] = [
 ('', C, 'px heroe in', [H(.3, 1.5, '0 cae serio mira:cam; .7 triste')], O(fx=LU)),
 ('Hasta el gato', C, 'pd heroe in', [H(-.4, 1.4, '0 sienta triste mira:suelo')], O(obj=[W('gato2', .45, 1.2, .36, .7, pop=0)], fx=LU)),
 ('Adiós al cine', 'cine', 'pd x=.3 y=.95 out h=-.5', [], O(obj=[W('palomitas', .30, .60, .48, .55, pop=0)], barre=1)),
 ('Adiós a las', 'lago', 'pe x=0 y=0 out', [], O(obj=[W('sombrilla', .3, .6, 1.05, 1.9, pop=0, rot=14)], fx=['lluvia'])),
 ('Adiós Roberto', C, 'pm heroe in', [H(.3, 1.5, '0 mano llora')], O(obj=[G('lapiz_vivo', .46, (-.30, 0), osc=5), G('perro', .42, (.38, -.05), t0=.5, osc=5)], fx=LU, barre=1)),
 ('Te metes debajo', C, 'pe x=-1.6 y=2.6 in h=.2 a=30', [], O(obj=[W('cobija', -1.6, 2.5, .88, 1.3, osc=2)], fx=LU))]
P['05_2'] = [
 ('', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('chat_vibra', .86, osc=18)], fx=LU+['rad'])),
 tel('Es broma', 'chat_broma'),
 ('A la ventana', C, 'pp heroe golpe', [H(.3, 1.5, '0 oferta susto mira:cam')], O(fx=LU)),
 ('Te levantas', C, 'pe heroe sigue', [H(-.6, 1.7, '0 cae serio', va=[(0, -.6, 1.7), (1.5, 1.2, 2.9)])], O(fx=LU)),
 ('Miras la calle', 'mirador', 'pe heroe in h=.25 d=1.05', [H(0, 1.75, '0 cae duda mira:izq; .8 mira:der')], O(barre=1)),
 ('No hay nadie', 'cielo3', 'pg x=0 y=2 out h=.3', [], O(fx=['luna'])),
 ('Y el celular', 'mirador', 'pe heroe golpe h=.25 d=1.05', [H(0, 1.75, '0 telefono duda')], O(obj=[MC])),
 ('No tonto', 'mirador', 'pm heroe fijo', [H(0, 1.75, '0 telefono')], O(obj=[cel('chat_arriba')]))]
# ================= 6. las estrellas
FU = lambda n, t0, x0, z0, s=2.4: dict(n='fugaz', tam=s, t0=t0, t1=t0+1.3, rot=28, yaw=0, pop=0, va=[(0, x0, 2, z0), (1.3, x0+9, 2, z0-4.8)])
lluv = lambda n, z=13.5, c=.35: [FU(i, c*i, -11+(i*5.3 % 11), z+(i*1.9 % 4)-1.5, 1.9+.35*(i % 3)) for i in range(n)]
P['06_0'] = [
 ('', 'mirador', 'pp heroe in', [H(0, 1.75, '0 cae sonrie mira:cam; .7 feliz')], O(barre=1)),
 ('Y una luz', 'cielo3', 'pg x=0 y=-3 h=4.2 suelo', [], O(obj=lluv(8, 13.5, .7), barre=1)),
 ('Está lloviendo', 'mirador', 'pe heroe golpe h=.25 d=1.05', [H(0, 1.75, '0 mejillas risa mira:cam')], O()),
 ('Llueven estrellas', 'cielo3', 'pg x=0 y=-3 h=5.5 suelo', [], O(obj=lluv(14, 13.5, .2)))]
P['06_1'] = [
 ('', 'mirador', 'pm heroe fijo', [H(0, 1.75, '0 telefono')], O(obj=[cel('chat_sola')])),
 ('Ella en su', 'mirador2', 'pe lina in h=.25 d=1.05', [L(0, 1.75, '0 mejillas feliz mira:cam')], O(barre=1)),
 ('Tú en la', 'mirador', 'pe heroe in h=.25 d=1.05', [H(0, 1.75, '0 mejillas feliz mira:cam')], O(barre=1)),
 ('Cuatro calles', 'cielo3', 'pg x=0 y=-3 h=2.6 grua', [], O(obj=lluv(16, 7.5), fx=['luna']))]
P['06_2'] = [
 ('', 'mirador', 'pp heroe in', [H(0, 1.75, '0 telefono serio')], O(obj=[MC])),
 ('me gustas', 'mirador', 'pm heroe fijo', [H(0, 1.75, '0 telefono')], O(obj=[cel('chat_gustas')])),
 ('Cierras los', 'mirador', 'pp heroe golpe', [H(0, 1.75, '0 telefono duerme mira:cam')], O()),
 ('Miras la', 'mirador', 'pp heroe in', [H(0, 1.75, '0 telefono sonrie; 1.0 duda')], O()),
 ('No No no', 'mirador', 'px heroe golpe', [H(0, 1.75, '0 mejillas susto mira:cam')], O(fx=['rad']))]
# ================= 7. el grupo
P['07_0'] = [
 ('', C, 'pd heroe golpe', [H(.3, 1.5, '0 cae susto mira:cam')], O(fx=LU+['rad'], barre=1)),
 tel('al grupo de la', 'chat_grupo', fx=['rad']),
 ('Visto por una', C, 'pd heroe in', [H(.3, 1.5, '0 telefono susto')], O(obj=[N('VISTO: 1', .7)], fx=LU)),
 ('Visto por cinco', C, 'pd heroe golpe', [H(.3, 1.5, '0 telefono llora')], O(obj=[N('VISTO: 5', .7)], fx=LU)),
 ('Visto por treinta', C, 'pd heroe golpe', [H(.3, 1.5, '0 mejillas susto mira:cam')], O(obj=[N('VISTO: 32', .8, col='#FF8FA3')], fx=LU+['rad'])),
 tel('Por qué están', 'chat_grupo2'),
 ('Hasta la profe', S_, 'pd rose in', [A('rose', 0, .7, '0 telefono pillo; 1.2 mejillas feliz mira:cam')], O(obj=[M('celular', en='rose', tam=.28, sube=.10, t1=1.2), G('corazon', .36, (.55, .30), t0=1.4, osc=9)], fx=['lampara'], barre=1))]
FI = [(-2.0, .9), (-1.0, 1.9), (1.1, 1.8), (2.0, .8), (-3.0, 2.0), (3.1, 2.0)]
gq = lambda i: f'*{GE[i % 8]}#{i}'
P['07_1'] = [
 ('', E_, 'pe heroe sigue', [H(-2.2, -.8, '0 cansado sueno', va=[(0, -2.4, -.8), (3.4, .4, -.8)], modo='arrastra')], O(barre=1)),
 ('Todos te miran', E_, 'pe heroe in', [H(0, -.8, '0 encoge susto mira:cam'), *gente(FI, '0 cae pillo mira:heroe')], O()),
 ('Todos se ríen', E_, 'pe heroe orb', [H(0, -.8, '0 mejillas triste mira:cam'), *gente(FI, '0 rie risa mira:heroe')], O()),
 ('Y todos llevan', E_, 'pe x=0 y=.6 golpe h=.1', [*gente([(-1.3, .5), (-.45, .8), (.45, .8), (1.3, .5)], '0 mano pillo mira:cam')], O(obj=[M('lapiz', en=gq(i), tam=.36, osc=6) for i in range(4)])),
 ('Solo quieres', E_, 'pp heroe in', [H(0, -.8, '0 mejillas llora mira:cam')], O())]
P['07_2'] = [
 ('', E_, 'pe lina suelo', [L(0, .8, '0 cae serio', va=[(0, 0, 1.6), (2.0, 0, 0)]), *gente([(-1.6, 1.4), (1.6, 1.4), (-2.4, 2.4), (2.4, 2.4)], '0 cae susto mira:lina')], O()),
 ('Se para delante', E_, 'pd lina+heroe in', [L(-.45, -.9, '0 cae serio mira:heroe'), H(.45, -.9, '0 cae susto mira:lina')], O()),
 ('Y saca un lápiz', E_, 'pm lina golpe', [L(0, -.9, '0 mano sonrie mira:cam')], O(obj=[G('lapiz_viejo', .52, (.42, .05), osc=4)], fx=['rad'])),
 ('Este es el tuyo', E_, 'pd lina+heroe in', [L(-.45, -.9, '0 da sonrie dice mira:heroe'), H(.45, -.9, '0 cae duda mira:lina')], O(obj=[M('lapiz_viejo', en='lina', tam=.34)])),
 ('El que tú', E_, 'pm heroe in', [H(0, -.9, '0 mano duda mira:cam')], O(obj=[M('lapiz', tam=.38, osc=4)])),
 ('Los cambié', E_, 'pp lina in', [L(0, -.9, '0 dedo pillo dice mira:cam')], O()),
 ('A propósito', E_, 'px heroe golpe', [H(0, -.9, '0 mejillas susto mira:cam')], O(fx=['rad']))]
P['07_3'] = [
 ('', E_, 'pp heroe in', [H(0, -.9, '0 cae susto mira:cam')], O()),
 ('Ella sonríe', E_, 'pp lina in', [L(0, -.9, '0 sonrie jarras mira:cam; 1.2 oferta feliz dice')], O(obj=[G('palomitas', .30, (.62, .05), t0=1.6)])),
 ('Quieres decir', E_, 'pp heroe golpe', [H(0, -.9, '0 dedo feliz mira:cielo; 1.6 arriba feliz mira:cam')], O()),
 ('Pero de tu boca', E_, 'pd lina+heroe in', [L(-.45, -.9, '0 cae sonrie mira:heroe'), H(.45, -.9, '0 cae duda mira:lina')], O()),
 ('hola', E_, 'pe heroe+lina golpe', [H(.5, -.9, '0 saluda risa mira:cam'), L(-.5, -.9, '0 rie risa mira:heroe')], O(obj=[N('HOLA', .7), W('corazon', 0, -.8, 1.45, .34, osc=10)], fx=['confeti']))]
# ================= 8. buenas noches
P['08_0'] = [
 ('', C, 'pd heroe in', [H(.3, 1.5, '0 oferta sonrie dice mira:cam')], O(barre=1, fx=['lampara'])),
 ('tres de la madrugada', C, 'pp heroe in', [H(.3, 1.5, '0 dedo serio dice mira:cam; 1.0 arriba duerme')], O(fx=['lampara'])),
 ('Contesta', C, 'pm heroe golpe', [H(.3, 1.5, '0 telefono pillo mira:cam')], O(obj=[MC], fx=['lampara'])),
 ('mira bien', C, 'px heroe in', [H(.3, 1.5, '0 dedo susto dice mira:cam')], O(fx=['lampara', 'rad']))]
P['08_1'] = [
 ('', C, 'pe x=-1.5 y=3.0 grua h=.35 a=38', [H(-1.6, 2.95, DORM)], O(obj=[manta(), W('lapiz_vivo', -.16, 3.50, .84, .48, pop=0), N('Zzz', .5, (.45, .5), col='#8FE3FF', t0=1.5)], fx=LU, barre=1)),
 ('Son las tres', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('reloj03', .62)], fx=LU)),
 ('Y tu celular', C, 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('chat_vibra2', .86, osc=18)], fx=LU+['rad'])),
 ('Es un número', C, 'pm heroe in', [H(-1.6, 3.1, '0 z:.50 sienta telefono sueno; 1.0 duda')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0), MC], fx=LU)),
 tel('El mensaje dice', 'chat_roberto', fx=['rad']),
 ('Miras la mesa', C, 'pp heroe golpe', [H(-1.6, 3.1, '0 z:.50 sienta apoya susto mira:der')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0)], fx=LU)),
 ('El lápiz', C, 'pm x=-.35 y=3.5 in h=-.72', [], O(obj=[N('¡¿ROBERTO?!', .8, (0, .68), t0=1.3)], fx=['noche']))]
