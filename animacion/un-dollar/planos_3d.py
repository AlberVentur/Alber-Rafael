"""Todos los planos de la historia. (frase, decorado, camara, actores, opciones)  -- ver mas-rapido/pelicula.py"""
import random
from cosas import PERS, OBJS, CUARTOS
def A(q, x, y, h='', **k): return dict(q=q, x=x, y=y, h=h, **k)
def H(x, y, h='', **k): return A('heroe', x, y, h, **k)
def L(x, y, h='', **k): return A('lina', x, y, h, **k)
def G(n, tam=.55, xy=(0, 0), d=1.3, **k): return dict(n=n, tam=tam, cam=(xy[0], xy[1], d), **k)         # objeto grande delante de la camara
def N(s, tam=.95, xy=(0, .55), col='#FFD23C', **k):
    if abs(xy[0]) < .3 and 0 < xy[1] < .65 and s not in ('LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI', 'DIMANCHE'): xy = (xy[0], -.58)   # las cifras centradas van abajo: arriba taparian la cara
    return dict(n=f'txt:{s}|{col}', tam=tam*(1 if xy[1] > 0 else .74), cam=(xy[0], xy[1], 1.6 if xy[1] > 0 else 1.1), **k)   # cifra flotante
def M(n, en='heroe', tam=.24, **k): return dict(n=n, en=en, tam=tam, **k)                                   # objeto en la mano
def W(n, x, y, z=.3, tam=.8, **k): return dict(n=n, w=(x, y, z), tam=tam, **k)                              # objeto en el decorado
def O(**k): return k
GE = ['gente0', 'gente1', 'gente2', 'gente3', 'gente4', 'gente5', 'gente6', 'gente7']
def gente(pts, h='0 cae; 40% mira:heroe', k0=0, quien=GE, **k): return [A(f'*{quien[(i+k0) % len(quien)]}#{i}', x, y, h if isinstance(h, str) else h[i % len(h)], **k) for i, (x, y) in enumerate(pts)]
FON = [(-2.6, 2.6), (-1.3, 3.4), (1.5, 3.0), (2.9, 2.4)]
SEN = ['0 sienta triste apoya; .6 mira:cam', '0 sienta triste; .5 intenta', '0 sienta duda; .8 rasca', '0 sienta serio apoya; 1 triste mira:suelo']
def sentados(pts, k0=0, quien=GE): return gente(pts, SEN, k0, quien)
CIU = [(-2.3, 1.2), (-1.0, 2.3), (.9, 2.0), (2.3, 1.0), (-3.6, 2.6), (3.6, 2.8)]
P = {}
# ================= 1
P['01_0'] = [('', 'feria', 'pm fijo', [H(0, -3)], O())]     # apertura.py lo dibuja entero hasta «par terre»
P['01_0'].append(("Et plus personne n'arrive", 'plaza', 'pe *maire+*rose baja a=8', [A('*maire', -.7, -.4, '0 sienta triste mira:cam; .4 intenta llora; 1.6 triste'), A('*rose', .6, -.2, '0 sienta enojo mira:cam; .9 intenta; 2 enojo'), *sentados([(-2.4, .9), (2.3, .8), (-1.2, 2.2), (1.4, 2.4), (3.4, 2.4)])], O(barre=1)))
CAMA = (-1.6, 3.0)   # la cama del cuarto; se sienta al borde en BOR, con las zapatillas delante
BOR = (-1.6, 1.98)
P['01_1'] = [
 ('', 'lina', 'pp heroe golpe tc=.1', [H(0, 3.6, '0 cae susto mira:cam; .3 alto grita')], O()),
 ('Pour comprendre', 'lina', 'pe heroe in', [H(0, 4.4, '0 oferta habla; 1.2 rasca duda mira:cielo')], O()),
 ('lundi matin', 'dormitorio', 'pe x=-1.5 y=3.0 grua h=.35 a=38', [H(-1.6, 2.95, '0 z:.62 tumbado duerme yaw:0')], O(obj=[W('manta', -1.6, 2.25, .72, 1.15, pop=0, yaw=0), W('despertador', -.35, 3.62, .78, .34, pop=0), N('LUNDI', .85)], fx=['alba'])),
 ('Ton réveil sonne', 'dormitorio', 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('despertador', .72, osc=14)], fx=['alba', 'rad'])),
 ('Tu ouvres un œil', 'dormitorio', 'pp heroe in', [H(-1.6, 3.1, '0 z:.50 sienta duerme mira:cam; .5 sueno rasca; 1.3 susto mira:suelo')], O(obj=[W('manta', -1.6, 2.72, .78, 1.45, pop=0, yaw=0)], fx=['alba'])),
 ('Et là au pied', 'dormitorio', 'pe heroe suelo', [H(*BOR, '0 z:.50 sienta susto mira:suelo; .7 mejillas')], O(obj=[W('zapatillas', -1.6, 1.15, .22, .62, pop=0, yaw=20)], fx=['alba'])),
 ('Neuves', 'dormitorio', 'pm heroe fijo', [H(*BOR, '0 z:.50 sienta feliz')], O(obj=[G('zapatillas', .62, gira=360)], fx=['rad'])),
 ('Pas de boîte', 'dormitorio', 'pm heroe orb', [H(*BOR, '0 z:.50 sienta oferta mira:izq duda; .7 rasca mira:der; 1.4 oferta mira:cam')], O(obj=[W('zapatillas', -1.6, 1.15, .22, .6, pop=0, yaw=20)]))]
P['01_2'] = [
 ('', 'dormitorio', 'pm heroe fijo', [H(*BOR, '0 z:.50 sienta serio mira:suelo')], O(obj=[G('zapato_roto', .58, osc=4)])),
 ("Et ton orteil a froid", 'dormitorio', 'pe heroe suelo', [H(*BOR, '0 z:.50 sienta tiembla triste abraza mira:suelo')], O()),
 ('Alors tu ne réfléchis', 'dormitorio', 'pm heroe in', [H(*BOR, '0 z:.50 sienta feliz mira:cam arriba; .9 rodillas z:.50 sienta risa')], O()),
 ('Sous la semelle', 'dormitorio', 'pm heroe in', [H(*BOR, '0 z:.50 sienta')], O(obj=[G('suela0', .85)])),
 ('Tu ne le lis pas', 'dormitorio', 'pp heroe golpe', [H(*BOR, '0 z:.50 sienta duda mira:der; .5 oferta sonrie mira:cam')], O()),
 ('Personne ne lit jamais', 'dormitorio', 'px heroe in', [H(*BOR, '0 z:.50 sienta dedo pillo dice mira:cam')], O())]
def cel(n, tam=1.02, xy=(.05, -.27), **k): return dict(G(n, tam, xy, osc=1.5, **k), cam=(xy[0], xy[1], 1.12))
P['01_3'] = [
 ('', 'dormitorio', 'pe heroe suelo', [H(-.4, 1.5, '0 agacha feliz; .35 recto arriba sueno; .8 jarras sonrie mira:suelo')], O(fx=['alba'], barre=1)),
 ('Tu fais ton premier pas', 'dormitorio', 'pe heroe suelo', [H(-.4, 1.5, '0 pie equilibrio mira:suelo; .75 pisa sonrie')], O(fx=['alba'])),
 ('Et là ton téléphone', 'dormitorio', 'pm x=-.35 y=3.4 golpe h=.1', [], O(obj=[G('cel_suena', .80, osc=20)], fx=['rad'])),
 ('Tu le prends', 'dormitorio', 'pm heroe in', [H(.3, 1.6, '0 telefono duda mira:cam; .5 susto')], O(obj=[M('celular', tam=.30, sube=.10)])),
 ("Sur l'écran", 'dormitorio', 'pm heroe fijo', [H(.3, 1.6, '0 telefono')], O(obj=[cel('cel_aviso', t0=.0)])),
 ('Un dollar Mais', 'dormitorio', 'pp heroe golpe', [H(.3, 1.6, '0 telefono susto mira:cam; .7 rasca duda mira:der')], O()),
 ('Tu fais un deuxième', 'dormitorio', 'pe heroe suelo', [H(.3, 1.6, '0 telefono serio mira:suelo', va=[(.2, .3, 1.6), (.9, .8, 1.6)], manos=1)], O(obj=[M('celular', tam=.28, sube=.10), N('DING !', .55, (-.45, .58), col='#8FE3FF', rot=-10, t0=.95)])),
 ('Vous avez reçu', 'dormitorio', 'pm heroe fijo', [H(.8, 1.6, '0 telefono')], O(obj=[cel('cel_aviso')], fx=['rad']))]
P['01_4'] = [
 ('', 'dormitorio', 'pd heroe orb', [H(.6, 1.6, '0 telefono serio mira:cam')], O(obj=[M('celular', tam=.30, sube=.10)])),
 ('Hier soir', 'dormitorio', 'pm heroe fijo', [H(.6, 1.6, '0 telefono')], O(obj=[cel('cel_12')])),
 ('Ce matin', 'dormitorio', 'pm heroe in', [H(.6, 1.6, '0 telefono')], O(obj=[cel('cel_14')])),
 ('Alors tu fais le tour', 'dormitorio', 'pe heroe vuelta', [H(1.6, 1.8, '0 telefono pillo', va=[(0, 1.6, 1.8), (1.0, .6, 1.2), (2.0, -.5, 1.2), (3.4, .7, 2.2)], manos=1)], O(obj=[M('celular', tam=.28, sube=.10)])),
 ('Ding Quinze', 'dormitorio', 'pm heroe fijo', [H(.6, 1.6, '0 telefono')], O(obj=[cel('cel_15')])),
 ('Ding Seize', 'dormitorio', 'pm heroe fijo', [H(.6, 1.6, '0 telefono')], O(obj=[cel('cel_16', pop=0)])),
 ('Ding Dix sept', 'dormitorio', 'pm heroe fijo', [H(.6, 1.6, '0 telefono')], O(obj=[cel('cel_17', pop=0)], fx=['rad'])),
 ("Tu t'arrêtes", 'dormitorio', 'pd heroe fijo', [H(.4, 1.5, '0 telefono cae susto mira:cam; .5 telefono duda')], O(obj=[M('celular', tam=.28, sube=.10)])),
 ('Tu repars', 'dormitorio', 'pe heroe sigue', [H(-.4, 1.5, '0 telefono risa', va=[(0, -.4, 1.5), (2.2, 1.6, 1.5)], manos=1)], O(obj=[M('celular', tam=.28, sube=.10), N('+1 $', .5, (-.45, .58), col='#7CE08A', t0=.2), N('+1 $', .5, (.45, .60), col='#7CE08A', t0=.75)]))]
P['01_5'] = [
 ('', 'bano', 'pe heroe sigue', [H(-1.4, 1.2, '0 telefono risa', va=[(0, -1.4, 1.2), (1.6, .4, 1.2)], manos=1)], O(barre=1, obj=[M('celular', tam=.28, sube=.10), N('+1 $', .5, (.45, .58), col='#7CE08A', t0=.4)])),
 ('la cuisine', 'salon', 'pe heroe sigue', [H(-1.2, .6, '0 victoria risa', va=[(0, -1.2, .6), (2.4, 1.3, .6)], manos=1)], O(barre=1, obj=[M('celular', tam=.28), N('+1 $', .5, (-.45, .58), col='#7CE08A', t0=.2), N('+1 $', .5, (.45, .6), col='#7CE08A', t0=.8)])),
 ('Deux cents dollars', 'salon', 'pm heroe fijo', [H(.6, .6, '0 telefono')], O(obj=[cel('cel_200')], fx=['rad'])),
 ('Ton téléphone vibre', 'salon', 'pd heroe in', [H(.4, .6, '0 dos tiembla susto mira:cam; 1.2 arriba grita mira:cielo')], O(obj=[M('celular', tam=.32, sube=.12, osc=24, t1=1.3), dict(n='celular', tam=.32, t0=1.3, pop=0, va=[(0, .3, .2, .9), (.35, .2, -.1, 1.7), (.8, .0, -.4, .35), (3, .0, -.5, .1)], gira=500)])),
 ("Et puis l'écran", 'salon', 'pm heroe fijo', [H(.4, .6, '0 telefono')], O(obj=[cel('cel_negro')])),
 ('Plus de batterie', 'salon', 'pp heroe in', [H(.4, .6, '0 oferta triste mira:cam')], O()),
 ('Mais les dollars', 'salon', 'pp heroe golpe', [H(.4, .6, '0 dedo pillo dice mira:cam')], O(obj=[G('moneda1', .30, (.62, .3), t0=.8, gira=360)])),
 ('Tu sors dans la rue', 'calle', 'pg heroe grua', [H(0, .6, '0 arriba feliz mira:cam', va=[(0, 0, 1.4), (1.6, 0, .2)], manos=1)], O(barre=1))]
P['01_6'] = [
 ('', 'calle', 'pe heroe suelo', [H(0, 0, '0 equilibrio pie serio mira:suelo; .45 pisa susto')], O()),
 ('Cling', 'calle', 'pe heroe suelo', [H(0, 0, '0 pisa equilibrio susto mira:suelo; .5 recto mejillas feliz')], O(llueve=[(1, .15, -.55, .5, .02, 0)])),
 ("Une pièce d'un dollar", 'calle', 'pm fijo', [H(0, 0, '0 mejillas susto mira:suelo')], O(obj=[G('moneda1', .72, gira=540)], fx=['rad'])),
 ('Tu fais un deuxième', 'calle', 'pe heroe sigue', [H(-.4, 0, '0 equilibrio feliz mira:suelo', va=[(.25, -.4, 0), (.9, .1, 0)], manos=1, oro=1)], O()),
 ('Tu regardes à gauche', 'calle', 'pp heroe fijo a=0', [H(0, 0, '0 boca duda mira:izq; 1.0 mira:der pillo')], O()),
 ('Tu fais un tout petit', 'calle', 'pe heroe suelo', [H(0, 0, '0 jarras pillo mira:cielo; .3 tipi')], O(suelo=[(4, -1, 1, -1, .5)], llueve=[(2, 0, -.2, .5, .3, .6)])),
 ("l'air de rien", 'calle', 'pm heroe in', [H(0, 0, '0 jarras pillo mira:cielo; .9 risa mira:cam victoria')], O(llueve=[(5, 0, -.2, 1.9, .5, .7)]))]
# ================= 2
P['02_0'] = [
 ('', 'calle', 'pe heroe sigue', [H(-2, 1, '0 cansado triste mira:suelo', va=[(0, -2, 1), (3, .6, 1)], modo='lento', manos=1)], O()),
 ("Et d'habitude", 'calle', 'pm heroe orb', [H(-1, 1, '0 cansado sueno; 1.2 oferta triste mira:cielo')], O()),
 ('Mais ce matin', 'calle', 'pe heroe sigue', [H(-2.2, 0, '0 arriba risa mira:cam; 1 victoria', va=[(0, -2.2, 0), (2.4, 1.2, 0)], manos=1, oro=1)], O(barre=1)),
 ('Trois cent douze', 'calle', 'pm heroe sigue', [H(-1.4, 0, '0 dedo habla mira:suelo', va=[(0, -1.4, 0), (2.4, 1.2, 0)], manos=1, oro=1), A('*boulangere', 1.9, 1.7, '0 mejillas susto mira:heroe')], O(obj=[N('312', .5, (-.45, .6)), N('313', .5, (.45, .6), t0=1.1)])),
 ('Une dame', 'calle', 'pm *boulangere golpe', [A('*boulangere', 1.2, 1.2, '0 mejillas susto mira:heroe; .7 rasca duda'), H(-1.6, .2, '0 victoria risa', va=[(0, -1.6, .2), (2, .4, .2)], manos=1, oro=1)], O()),
 ('Tu sonnes comme', 'calle', 'pe heroe vuelta', [H(0, 0, '0 baila risa')], O(suelo=[(18, -1.6, 1.6, -1.2, 1)], llueve=[(14, 0, 0, 1.8, 1.2, 0)], obj=[N('CLING', .55, (-.5, .55), rot=-12, t0=.2), N('CLING', .45, (.55, .35), rot=10, t0=.6)]))]
P['02_1'] = [
 ('', 'recreo', 'pe heroe sigue', [H(1.6, -2.4, '0 cansado triste', va=[(0, 1.6, -2.4), (3.0, .0, -2.4)], modo='arrastra', oro=1, manos=1)], O(obj=[M('mochila', tam=.62, S='L', sube=-.2)])),
 ('Tes poches descendent', 'recreo', 'pm heroe baja', [H(0, -2.4, '0 carga triste mira:suelo; .8 tira')], O(suelo=[(16, -.9, .9, -3.0, -1.8)])),
 ('Lina ta meilleure', 'recreo', 'pd lina+heroe orb', [L(-.6, -2.4, '0 saluda feliz mira:heroe; 1.4 jarras duda'), H(.65, -2.4, '0 carga sonrie mira:lina', oro=1)], O(barre=1, suelo=[(8, .2, 1.2, -3.2, -2.0)])),
 ('Pourquoi ton pantalon', 'recreo', 'pm lina in', [L(-.6, -2.4, '0 senala duda dice mira:heroe'), H(.7, -2.4, '0 carga pillo mira:lina')], O()),
 ('Tu ne dis rien', 'recreo', 'pe heroe suelo', [H(.6, -2.4, '0 jarras serio mira:lina; .6 pie; .95 pisa pillo'), L(-.7, -2.3, '0 cruza duda mira:heroe')], O(llueve=[(1, .5, -2.8, .4, .05, 1.0)])),
 ('Elle ramasse', 'recreo', 'pm lina baja', [L(-.2, -2.6, '0 busca serio; .8 recto mano susto'), H(.8, -2.4, '0 jarras pillo mira:lina')], O(obj=[M('moneda1', 'lina', .20, t0=.8)])),
 ('Elle la mord', 'recreo', 'pp lina golpe tc=.4', [L(0, -2.6, '0 boca enojo; .8 mano feliz mira:cam habla')], O(obj=[M('moneda1', 'lina', .20)]))]
P['02_2'] = [
 ('', 'recreo', 'pd heroe+lina orb', [H(-.5, -2.5, '0 da feliz dice mira:lina'), L(.55, -2.5, '0 mano sonrie mira:heroe; .8 mejillas feliz')], O(obj=[M('moneda1', tam=.2)])),
 ("C'est mon tout premier", 'recreo', 'pm heroe in', [H(-.5, -2.5, '0 oferta habla mira:lina; 1.1 jarras risa'), L(.6, -2.5, '0 mano feliz mira:heroe')], O(obj=[M('moneda1', 'lina', .2)])),
 ('Elle la glisse', 'recreo', 'pm lina baja', [L(0, -2.5, '0 mano sonrie mira:suelo; 1 piensa')], O(obj=[G('bolsillo2', .62, t0=.4, t1=2.0)])),
 ('et elle ferme', 'recreo', 'pm lina in', [L(0, -2.5, '0 piensa risa')], O(obj=[G('bolsillo', .66)])),
 ('Retiens bien', 'recreo', 'pp heroe golpe', [H(0, -2.5, '0 dedo serio dice mira:cam')], O()),
 ('Je te jure', 'recreo', 'px heroe golpe', [H(0, -2.5, '0 dedo susto dice mira:cam; .7 pillo')], O(obj=[G('moneda1', .3, (.6, .2), gira=360)]))]
P['02_3'] = [
 ('', 'recreo', 'pe lina+heroe in', [L(-.4, -2.5, '0 dos serio; .8 gafa'), H(.8, -2.4, '0 jarras duda mira:lina')], O(obj=[M('cuad_a', 'lina', .34, S='L', t0=.3)])),
 ('Parce que Lina', 'recreo', 'pp lina orb', [L(0, -2.5, '0 piensa serio mira:cielo; 1.6 dedo feliz mira:cam')], O(obj=[N('+ × =', .5, (-.45, .55), col='#8FE3FF', osc=5)])),
 ('Dix mille pas', 'recreo', 'pm lina fijo', [L(0, -2.5, '0 gafa serio')], O(obj=[G('cuad_a', .95)])),
 ('En cent jours', 'recreo', 'pe heroe golpe', [H(0, -2.5, '0 mejillas susto mira:cam; .8 salta arriba feliz')], O(obj=[N('1 000 000 $', 1.05, (0, .60))], llueve=[(16, 0, -2.4, 2, 1.2, .4)], fx=['rad'])),
 ('Elle repose', 'recreo', 'pp lina in', [L(0, -2.5, '0 serio cruza; .8 pillo mira:cam')], O()),
 ("Aujourd'hui c'est toi", 'feria', 'pd lina+heroe orb', [L(-.55, 6.9, '0 senala risa dice mira:heroe'), H(.6, 6.9, '0 oferta feliz mira:lina; 1 carga')], O(barre=1, obj=[M('crepe', 'lina', .3, t0=.9, S='L')]))]
# ================= 3
P['03_0'] = [
 ('', 'recreo', 'pd heroe+lina in', [H(-.55, -2.5, '0 oferta feliz mira:lina'), L(.65, -2.5, '0 gafa serio mira:heroe'), *gente(FON)], O(obj=[M('cuad_a', 'lina', .3)])),
 ('Sauter sur place', 'recreo', 'pe heroe suelo', [H(0, -2.5, '0 salta arriba feliz')], O(suelo=[], obj=[N('0 $', .5, (.5, .5), col='#FF6B6B', t0=.8)])),
 ('Ramper', 'recreo', 'pm heroe baja', [H(0, -2.5, '0 busca agacha enojo; .8 recto triste boca mira:cam')], O(obj=[N('0 $', .5, (-.5, .5), col='#FF6B6B', t0=.5)])),
 ('Marcher sur les mains', 'recreo', 'pe heroe orb', [H(0, -2.5, '0 equilibrio tiembla susto; .7 sienta llora')], O(obj=[N('0 $', .5, (.5, .5), col='#FF6B6B', t0=.6)])),
 ('tu es tombé', 'recreo', 'pd heroe+directeur golpe', [H(-.4, -2.5, '0 sienta susto mira:directeur; .7 oferta'), A('directeur', .6, -2.3, '0 jarras enojo mira:heroe')], O()),
 ('Il faut un vrai pas', 'recreo', 'pe heroe suelo', [H(-.4, -2.5, '0 equilibrio serio mira:suelo', va=[(.2, -.4, -2.5), (2.2, .6, -2.5)], oro=1, manos=1)], O())]
P['03_1'] = [
 ('', 'recreo', 'pp lina in', [L(0, -2.5, '0 dedo duda dice mira:cam')], O()),
 ('Tu bouges à peine', 'recreo', 'pe heroe suelo', [H(0, -2.5, '0 jarras serio mira:suelo; .3 tipi')], O()),
 ('Tip tip', 'recreo', 'pm heroe suelo d=.9', [H(0, -2.5, '0 tipi pillo mira:suelo')], O(suelo=[(5, -.7, .7, -3, -2)], llueve=[(8, 0, -2.6, .5, .4, .4)])),
 ('Vous vous regardez', 'recreo', 'pd heroe+lina fijo a=0', [H(-.5, -2.5, '0 cae susto mira:lina; .8 feliz'), L(.55, -2.5, '0 cae susto mira:heroe; .8 feliz')], O()),
 ('Un petit pas', 'recreo', 'pd heroe+lina vuelta', [H(-.45, -2.5, '0 tipi victoria risa'), L(.55, -2.5, '0 aplaude risa mira:heroe')], O(suelo=[(20, -1.4, 1.4, -3.4, -1.6)], llueve=[(12, 0, -2.5, 1.6, .9, 0)])),
 ("C'est la plus belle", 'recreo', 'pp heroe in', [H(0, -2.5, '0 mejillas risa; 1 llora boca; 1.7 risa')], O())]
P['03_2'] = [
 ('', 'centro', 'pg heroe grua', [H(-2.4, 1.4, '0 oferta feliz mira:cielo')], O(barre=1, obj=[N('ESCALATOR', .9, (0, .7), col='#8FE3FF')])),
 ("c'est le jackpot", 'centro', 'pm heroe golpe', [H(-1.4, .8, '0 victoria risa mira:cam')], O(llueve=[(18, -1.4, .8, 2, 1, 0)], fx=['rad'])),
 ("Tu montes l'escalator", 'centro', 'pe heroe sigue', [H(-.4, 1.9, '0 tipi equilibrio feliz yaw:78')], O(suelo=[(10, -1.6, 1, 1.2, 2)])),
 ('Tu marches tu marches', 'centro', 'pe heroe orb', [H(-.4, 1.6, '0 tipi jarras pillo yaw:60')], O(suelo=[(26, -1.6, 1.2, .8, 2)], llueve=[(12, -.3, 1.4, .6, .4, 0)])),
 ("Au bout d'une heure", 'centro', 'pd heroe+vigile in', [H(-.6, 1.2, '0 tipi cansado mira:vigile'), A('vigile', .7, 1.1, '0 jarras serio mira:heroe; 1 rasca duda')], O(suelo=[(30, -1.8, 1.2, .4, 1.8)])),
 ('Jeune homme', 'centro', 'pm vigile golpe', [A('vigile', .6, 1.1, '0 senala duda dice mira:heroe'), H(-.7, 1.2, '0 tipi jarras mira:vigile')], O(suelo=[(20, -1.8, 1.2, .4, 1.8)])),
 ('Tu réponds', 'centro', 'pp heroe in', [H(-.6, 1.2, '0 tipi jarras serio; .5 cruza pillo dice mira:cam')], O())]
P['03_3'] = [
 ('', 'dormitorio', 'pe heroe baja', [H(-.1, 1.9, '0 dos feliz mira:suelo; .8 arriba risa')], O(fx=['noche'], llueve=[(26, -1.5, 2.6, 1.4, .6, 0)], monton=[(50, -1.6, 2.5, .8, .5)], barre=1)),
 ('Six mille dollars', 'dormitorio', 'pe heroe golpe', [H(.2, 1.5, '0 victoria risa mira:cam')], O(fx=['noche'], monton=[(70, -1.6, 2.5, .85, .8)], obj=[N('6 000 $', 1.0, (0, .62))])),
 ('Le lit fait crac', 'dormitorio', 'pe heroe golpe tc=.2', [H(.3, 1.6, '0 mejillas susto mira:izq')], O(fx=['noche'], monton=[(70, -1.6, 2.5, .9, .5)], obj=[N('CRAC !', .8, (-.55, .3), col='#FF6B6B', rot=-10)])),
 ('Tu dors par terre', 'dormitorio', 'pm heroe baja', [H(.4, 1.3, '0 tumbado duerme yaw:30')], O(fx=['noche'], suelo=[(24, -1, 1.6, .2, 2)])),
 ('Et dehors', 'plaza', 'pg rose in', [A('rose', -5.2, 4.2, '0 sienta triste apoya mira:cam; 1 mira:der')], O(fx=['noche'], barre=1)),
 ('Il est minuit', 'plaza', 'pm rose in', [A('rose', -5.2, 4.2, '0 sienta sueno apoya mira:cielo; .8 intenta triste')], O(fx=['noche'], obj=[G('reloj00', .36, (.62, .42))])),
 ('Tu te dis tiens', 'dormitorio', 'pp heroe in', [H(1.2, 2.6, '0 rasca duda mira:der; .8 oferta sonrie mira:cam')], O(fx=['noche']))]
# ================= 4
P['04_0'] = [
 ('', 'calle', 'pg heroe in', [H(0, 0, '0 arriba feliz mira:cam')], O(obj=[N('MARDI', .8), W('bus', 3.2, 3.4, .95, 3.6, pop=0, yaw=0)], fx=['alba'])),
 ("Tu n'attends plus", 'calle', 'pe heroe sigue', [H(-2, .6, '0 jarras feliz', va=[(0, -2, .6), (2.2, .4, .6)], oro=1, manos=1)], O(obj=[dict(n='bus', tam=3.6, pop=0, va=[(0, -1.6, 3.0, .95), (2.2, .8, 3.0, .95)], yaw=0)])),
 ('Le chauffeur', 'calle', 'pm chauffeur in', [A('chauffeur', .9, 1.6, '0 senala habla mira:heroe'), H(-.8, .8, '0 jarras pillo mira:chauffeur')], O(obj=[W('bus', 1.8, 3.6, .95, 3.6, pop=0, yaw=0)])),
 ('Certainement pas', 'calle', 'pp heroe golpe', [H(0, .6, '0 alto grita mira:cam; .6 risa')], O()),
 ('À la cantine', 'cantina', 'pe heroe sigue', [H(-1, .6, '0 dos feliz', va=[(0, -1, .6), (2.4, 1.2, .6)], oro=1, manos=1), *gente([(1.9, .7), (2.6, .7), (3.3, .7)], '0 dos yaw:80')], O(barre=1)),
 ('tu retournes au bout', 'cantina', 'pe heroe sigue', [H(1.4, .3, '0 victoria pillo', va=[(0, 1.4, .3), (2, -1.4, .3)], oro=1, manos=1), *gente([(1.6, 1.0), (2.4, 1.0), (.8, 1.0)], '0 dos serio yaw:80; .5 mira:heroe duda')], O()),
 ('Quatre fois', 'cantina', 'pm heroe vuelta', [H(0, .5, '0 tipi victoria risa')], O(suelo=[(24, -1.5, 1.5, -.6, 1.2)], obj=[N('× 4', .5, (.5, .55))]))]
P['04_1'] = [
 ('', 'feria', 'pg heroe grua', [H(0, 6.4, '0 victoria risa mira:cam'), *gente([(-1.6, 6.6), (-2.4, 7.4), (1.5, 6.7), (2.4, 7.3)], '0 salta arriba feliz')], O(obj=[M('crepe', tam=.34), M('crepe', tam=.34, S='L')], barre=1)),
 ('Tu achètes un vélo', 'recreo', 'pd lina+heroe orb', [L(-.6, -2.5, '0 mejillas susto mira:heroe; .6 salta arriba feliz'), H(.9, -2.4, '0 oferta feliz mira:lina', oro=1)], O(obj=[W('bici', -.1, -1.7, .55, 1.3, yaw=0)])),
 ("Toi tu n'en veux", 'recreo', 'pp heroe golpe', [H(0, -2.5, '0 cruza serio mira:cam; .5 alto')], O()),
 ('À vélo on ne marche', 'recreo', 'pd heroe+lina in', [H(-.7, -2.5, '0 dedo habla mira:lina'), L(.7, -2.5, '0 jarras duda mira:heroe')], O(obj=[N('- 1 $', .5, (-.45, .6), col='#FF6B6B', t0=1.0)])),
 ('Tu achètes une fontaine', 'salon', 'pe heroe baja', [H(.9, 1.0, '0 arriba risa mira:cam')], O(obj=[W('choco', -.2, 1.0, .62, 1.05)], barre=1)),
 ('Papa demande', 'salon', 'pd papa+heroe in', [A('papa', -.8, .8, '0 senala duda dice mira:heroe'), H(.6, .7, '0 jarras pillo mira:papa')], O(obj=[W('choco', -.1, 1.8, .62, 1.05, pop=0)])),
 ('Tu réponds', 'salon', 'pp heroe golpe tc=.5', [H(.4, .8, '0 oferta pillo dice mira:cam; 1.4 risa')], O())]
P['04_2'] = [
 ('', 'salon', 'pe heroe orb', [H(0, .6, '0 cae mira:cam; .4 tipi jarras serio')], O(suelo=[(14, -1.2, 1.2, -.2, 1.2)], fx=['noche'], llueve=[(8, 0, .4, .5, .4, .4)])),
 ('Tu te brosses', 'bano', 'pm heroe in', [H(0, 1.0, '0 mano tipi feliz mira:cam')], O(obj=[M('cepillo', tam=.34)], suelo=[(16, -1.2, 1.2, .2, 1.6)])),
 ('Le chat te suit', 'salon', 'pm x=0 y=.8 fijo h=-.68', [], O(obj=[W('gato', 0, .8, .36, .7, pop=0, osc=2)], fx=['noche'])),
 ('Gauche droite', 'salon', 'pe heroe suelo', [H(0, 1.0, '0 tipi victoria pillo mira:cam')], O(obj=[W('gato', .9, .3, .25, .5, pop=0, osc=16)], suelo=[(16, -1.2, 1.2, -.2, 1.2)], fx=['noche'])),
 ('Le chat finit', 'salon', 'pm x=0 y=.8 golpe h=-.55', [H(1.0, 1.3, '0 mejillas susto mira:suelo')], O(obj=[W('gato2', 0, .8, .36, .7, pop=0, osc=9), N('BEURK', .5, (-.45, .55), col='#9BE36B', rot=-10, t0=.5)], fx=['noche']))]
P['04_3'] = [
 ('', 'garaje', 'pg heroe grua', [H(1.3, .8, '0 victoria risa mira:cam')], O(monton=[(120, -.8, 2.2, 1.5, 1.2)], obj=[N('56 000 $', 1.2, (0, .66), t0=1.0)], barre=1)),
 ('Papa ne peut plus', 'garaje', 'pe papa+heroe orb', [A('papa', -.9, .3, '0 mejillas susto mira:der; .8 oferta duda'), H(1.2, .7, '0 jarras pillo mira:papa')], O(monton=[(90, 0, 2.6, 1.7, 1.2)])),
 ('papa ne conduit pas', 'salon', 'pe papa in', [A('papa', 0, .6, '0 sienta triste apoya mira:suelo; .8 rasca duda')], O(barre=1)),
 ('Il est assis', 'salon', 'pm papa baja', [A('papa', 0, .6, '0 sienta duda manoi mira:suelo')], O(obj=[M('zapato_roto', 'papa', .34, S='L', yaw=60)])),
 ("C'est bizarre", 'salon', 'pp papa in', [A('papa', 0, .6, '0 sienta duda dice rasca mira:cam; 1.5 oferta')], O()),
 ("J'ai les jambes", 'salon', 'pd papa+heroe orb', [A('papa', -.4, .6, '0 intenta triste dice mira:heroe'), H(.8, .8, '0 cae duda mira:papa; 1.2 rasca')], O())]
# ================= 5
P['05_0'] = [
 ('', 'plaza', 'pg heroe sigue', [H(-1.8, .4, '0 jarras feliz', va=[(0, -1.8, .4), (3.0, 1.0, .4)], oro=1, manos=1), A('*facteur', 1.7, 1.9, '0 sienta triste apoya mira:heroe')], O(obj=[N('JEUDI', .7, (-.52, .55), t1=1.6)], barre=1)),
 ('Le facteur est', 'plaza', 'pm facteur in', [A('facteur', 0, 0, '0 sienta triste mano mira:cam; .8 intenta duda')], O(obj=[W('cartas', .55, -.3, .25, .4, pop=0)])),
 ('Le boulanger', 'plaza', 'pm boulanger in', [A('boulanger', -5.2, 4.2, '0 sienta susto oferta mira:cam; .8 llora')], O(obj=[W('pan', -4.6, 3.9, .2, .5, pop=0)], fx=['polvo'])),
 ('Un monsieur', 'calle', 'pe directeur grua', [A('directeur', 0, 3.2, '0 sienta serio cruza mira:cam')], O(obj=[dict(n='coche', tam=2.4, pop=0, va=[(0, 5.5, 4.8, .5), (3.0, -4.5, 4.8, .5)], yaw=0)])),
 ('et les voitures', 'calle', 'pg directeur orb', [A('directeur', 0, 3.2, '0 sienta oferta duda mira:cam')], O(obj=[dict(n='coche', tam=2.4, pop=0, va=[(0, 2.6, 4.8, .5), (2.4, -4.5, 4.8, .5)], yaw=0), dict(n='coche', tam=2.4, pop=0, va=[(0, -5.5, 1.5, .5), (2.4, 2.5, 1.5, .5)], yaw=180)]))]
P['05_1'] = [
 ('', 'plaza', 'pd heroe+lina orb', [H(-.6, -1.6, '0 oferta sonrie dice mira:lina'), L(.6, -1.6, '0 cruza serio mira:heroe'), *sentados(CIU)], O()),
 ('Lina ne rit pas', 'plaza', 'pp lina golpe', [L(0, -1.6, '0 cruza serio mira:heroe; .5 enojo mira:cam'), H(-1.4, -1.4, '0 jarras')], O()),
 ('Elle ouvre', 'plaza', 'pm lina in', [L(0, -1.6, '0 dos serio mira:suelo')], O(obj=[G('cuad_b', .95, t0=.45)])),
 ('mercredi', 'plaza', 'pg lina+heroe grua', [L(.3, -1.6, '0 oferta triste mira:heroe'), H(-.5, -1.6, '0 cae susto mira:der'), *sentados(CIU+[(-2.9, .1), (3.2, .0)])], O()),
 ('Tu continues', 'plaza', 'pe heroe suelo', [H(-.5, -1.6, '0 jarras duda mira:suelo; .2 tipi'), L(.8, -1.4, '0 mejillas susto mira:heroe')], O(llueve=[(8, -.5, -1.8, .6, .4, .2)]))]
P['05_2'] = [
 ('', 'recreo', 'pg max+heroe in', [A('max', -.6, -2.5, '0 victoria feliz mira:cam'), H(.7, -2.4, '0 jarras mira:max'), *gente(FON)], O(barre=1)),
 ('Max est le garçon', 'recreo', 'pm max orb', [A('max', 0, -2.5, '0 jarras pillo mira:cam; 1.2 victoria')], O()),
 ('Il se met en position', 'recreo', 'pe max suelo', [A('max', 0, -2.5, '0 agacha enojo yaw:40 rodillas')], O()),
 ('Partez', 'recreo', 'pe max golpe tc=.1', [A('max', 0, -2.5, '0 agacha tiembla grita yaw:40')], O(fx=['rad'])),
 ('Il pousse', 'recreo', 'pm max in', [A('max', 0, -2.5, '0 tira tiembla enojo yaw:30; 1.2 susto mira:suelo')], O()),
 ('Et tout doucement', 'recreo', 'pe max baja', [A('max', 0, -2.5, '0 agacha triste mira:suelo; .6 sienta susto apoya; 1.4 triste mira:cam'), *gente(FON, '0 mejillas susto mira:max')], O())]
P['05_3'] = [
 ('', 'recreo', 'pe heroe sigue', [H(-2.6, -2.5, '0 empuja susto mira:max', va=[(0, -2.6, -2.5), (1.1, -.9, -2.5)], modo='corre', oro=1), A('max', 0, -2.5, '0 sienta triste mira:heroe')], O()),
 ('Sept pas', 'recreo', 'pd heroe+max suelo', [H(-.8, -2.5, '0 tipi alto susto mira:max'), A('max', .4, -2.5, '0 sienta tiembla susto mira:heroe')], O(llueve=[(10, -.8, -2.7, .5, .4, 0)])),
 ('Et à chaque cling', 'recreo', 'pm max suelo', [A('max', 0, -2.5, '0 sienta tiembla susto rodillas mira:suelo')], O()),
 ("Tu t'arrêtes", 'recreo', 'pd heroe+max in', [H(-.7, -2.5, '0 equilibrio susto mira:max'), A('max', .4, -2.5, '0 sienta duda mira:heroe')], O()),
 ('Tu refais un pas', 'recreo', 'pe heroe suelo', [H(-.4, -2.5, '0 pie serio; .6 pisa susto'), A('max', .7, -2.3, '0 sienta susto mira:heroe')], O(llueve=[(1, -.4, -2.9, .5, .05, .7)])),
 ('Max crie', 'recreo', 'px max golpe tc=.05', [A('max', 0, -2.5, '0 sienta grita mejillas mira:cam')], O(fx=['rad', 'flash']))]
# ================= 6
P['06_0'] = [
 ('', 'recreo', 'pd lina+heroe orb', [L(.5, -2.5, '0 da enojo dice mira:heroe'), H(-.4, -2.5, '0 atras susto mira:lina; .9 da')], O(obj=[M('moneda1', tam=.2, t0=1.0)])),
 ('Elle sort sa loupe', 'recreo', 'pp lina in', [L(0, -2.5, '0 gafa serio mira:cam')], O(obj=[M('lupa', 'lina', .34, sube=.22)])),
 ('Lina a toujours', 'recreo', 'pm heroe in', [H(0, -2.5, '0 oferta duda mira:cam')], O()),
 ('Sur un vrai dollar', 'recreo', 'pd lina+heroe in', [L(-.3, -2.5, '0 gafa serio'), H(.7, -2.4, '0 inclina duda mira:lina')], O(obj=[G('moneda1', .5, (.35, .1))])),
 ('Sur celui là', 'recreo', 'pm lina fijo', [L(0, -2.5, '0 gafa susto')], O(obj=[G('cara_facteur', .78, gira=400)])),
 ("C'est le facteur", 'recreo', 'pp lina golpe', [L(.2, -2.5, '0 mejillas susto dice mira:cam'), H(-.7, -2.2, '0 mejillas susto mira:lina')], O())]
P['06_1'] = [
 ('', 'recreo', 'pd heroe+lina baja', [H(-.4, -2.5, '0 busca susto'), L(.5, -2.5, '0 busca serio')], O(suelo=[(26, -1.1, 1.1, -3.2, -2)])),
 ('La boulangère', 'recreo', 'pm fijo x=0 y=-2.5', [], O(obj=[G('cara_boulangere', .78, gira=400)])),
 ('Madame Rose', 'recreo', 'pm fijo x=0 y=-2.5 a=20', [], O(obj=[G('cara_rose', .78, gira=400)])),
 ('Encore une autre', 'recreo', 'pp heroe in', [H(0, -2.5, '0 mano susto mira:suelo; .8 tiembla triste')], O(obj=[M('cara_max', tam=.2)])),
 ('Dessus il y a Max', 'recreo', 'pm fijo x=0 y=-2.5', [], O(obj=[G('cara_max', .85, gira=300)], fx=['rad'])),
 ('On dirait', 'recreo', 'pd heroe+lina golpe', [H(-.45, -2.5, '0 mejillas susto mira:cam'), L(.5, -2.5, '0 boca susto mira:heroe')], O())]
P['06_2'] = [
 ('', 'recreo', 'pe heroe suelo', [H(0, -2.5, '0 pie equilibrio susto'), L(.8, -2.7, '0 rodillas gafa serio mira:heroe')], O()),
 ('Et cette fois', 'recreo', 'pm lina in', [L(0, -2.5, '0 gafa serio')], O(obj=[G('suela0', .8, osc=2)])),
 ('Un pas gagné', 'recreo', 'pm fijo x=0 y=-2.5', [], O(obj=[G('suela1', .84)])),
 ('Lina pâlit', 'recreo', 'pp lina in', [L(0, -2.5, '0 mejillas susto mira:cam; .7 triste')], O()),
 ('Et sans les premiers', 'recreo', 'pd lina+heroe orb', [L(.5, -2.5, '0 oferta triste dice mira:heroe'), H(-.5, -2.5, '0 cae susto mira:lina; 1.4 mejillas triste')], O())]
P['06_3'] = [
 ('', 'plaza', 'pe heroe in', [H(0, -1.8, '0 carga triste mira:suelo'), *sentados(CIU)], O(obj=[W('saco', .6, -2.0, .42, .85, pop=0)], barre=1)),
 ("C'est la promenade", 'plaza', 'pm rose in', [A('rose', -.4, 0, '0 sienta triste mira:cam; .8 mira:suelo'), H(1.4, 1.2, '0 cae triste mira:rose')], O()),
 ("C'est la tournée", 'plaza', 'pm facteur orbi', [A('facteur', .4, 0, '0 sienta triste mano mira:suelo')], O(obj=[M('cartas', 'facteur', .3)])),
 ("C'est papa", 'salon', 'pm papa in', [A('papa', 0, .6, '0 sienta triste mano mira:suelo; 1 mira:cam')], O(obj=[M('cana', 'papa', .6)])),
 ('Tu portes toute', 'plaza', 'pg heroe grua', [H(0, -1.8, '0 carga cansado triste', va=[(0, 0, -1.8), (3, .5, -1.8)], modo='arrastra', manos=1), *sentados(CIU+[(-2.9, .1), (3.2, .0)])], O(obj=[M('saco', tam=1.0, S='L', sube=-.1, d=(0, .35, .45))])),
 ('Et tout à coup', 'plaza', 'pm heroe suelo h=.10', [H(0, -1.8, '0 cansado triste mira:suelo; 1.2 llora')], O())]
# ================= 7
P['07_0'] = [
 ('', 'recreo', 'pp lina golpe', [L(0, -2.5, '0 senala grita dice mira:cam')], O(barre=1)),
 ('Bonne idée', 'recreo', 'pe heroe in', [H(0, -2.5, '0 sienta feliz; .5 tira sienta enojo')], O()),
 ('Elle tire', 'recreo', 'pd heroe+lina suelo', [H(-.55, -2.5, '0 sienta apoya susto mira:lina'), L(.75, -2.5, '0 tira enojo mira:heroe')], O()),
 ('Vous attachez', 'recreo', 'pe heroe+lina orb', [H(-.2, -2.5, '0 tira enojo yaw:70'), L(-.9, -2.4, '0 tira enojo yaw:70')], O(obj=[W('portal', 1.4, -2.2, .85, 1.8, pop=0, yaw=20)])),
 ('Le portail vient', 'recreo', 'pe heroe+lina golpe', [H(-.3, -2.5, '0 sienta susto mira:cam; .8 triste'), L(-1.0, -2.3, '0 mejillas susto mira:heroe')], O(obj=[W('portal', .5, -2.1, .85, 1.8, pop=0, yaw=25, rot=-28)]))]
P['07_1'] = [
 ('', 'bano', 'pd heroe+lina in', [H(-.4, .9, '0 sienta feliz apoya'), L(.6, .9, '0 busca serio mira:heroe')], O(obj=[G('jabon', .4, (.55, .4))], barre=1)),
 ('Vous essayez le beurre', 'salon', 'pd heroe+lina orb', [H(-.4, .6, '0 sienta duda apoya'), L(.7, .6, '0 busca enojo mira:heroe')], O(obj=[G('mantequilla', .42, (-.52, .42))])),
 ('Le chat est', 'salon', 'pm x=0 y=.8 in h=-.65', [], O(obj=[W('gato', 0, .8, .36, .7, pop=0, osc=5), W('mantequilla', .55, .5, .15, .4, pop=0)])),
 ('Vous essayez de demander', 'salon', 'pd heroe+lina in', [H(-.45, .6, '0 rodillas sonrie mira:suelo dice'), L(.6, .6, '0 dos sonrie mira:suelo')], O()),
 ('Rien Alors', 'salon', 'pp heroe golpe tc=.2', [H(0, .6, '0 cae serio mira:suelo; .4 cruza enojo mira:cam')], O()),
 ('Tu ne marches plus', 'salon', 'pe heroe in', [H(0, .6, '0 alto grita dice; 1.2 cruza serio')], O(obj=[N('0 PAS', .7, (.0, -.58), col='#FF6B6B', t0=.8)]))]
P['07_2'] = [
 ('', 'salon', 'pm heroe orb', [H(0, .4, '0 cruza pillo; 1.2 cae sueno; 2 mejillas triste')], O()),
 ('La salle de bains', 'salon', 'pg heroe suelo', [H(-.8, .2, '0 sienta susto mira:der; .8 senalad')], O(obj=[N('9 PAS', .7, (.3, .6), t0=1.0)])),
 ('Tu y vas en roulant', 'salon', 'pe heroe sigue', [H(-1.2, .2, '0 tumbado grita', desliza=[(0, -1.2, .2), (1.6, 1.2, .2)])], O()),
 ("Tu descends l'escalier", 'centro', 'pe heroe baja', [H(.4, 1.4, '0 sienta tiembla susto yaw:-60')], O()),
 ('Lina te pousse', 'calle', 'pe heroe+lina sigue', [H(-1.2, .4, '0 z:.44 sienta victoria risa yaw:80', desliza=[(0, -1.2, .4), (3.2, 2.0, .4)]), L(-2.15, .4, '0 empuja enojo', va=[(0, -2.15, .4), (3.2, 1.05, .4)], manos=1)], O(barre=1, obj=[dict(n='carrito', tam=1.15, pop=0, va=[(0, -1.2, .4, .52), (3.2, 2.0, .4, .52)], yaw=0)])),
 ('Avec une roue', 'calle', 'pp lina+heroe suelo', [H(.4, .4, '0 z:.44 sienta duda apoya mira:suelo'), L(-.55, .4, '0 empuja llora mira:heroe')], O(obj=[W('carrito', .4, .4, .52, 1.15, pop=0, yaw=0)]))]
P['07_3'] = [
 ('', 'dormitorio', 'pg heroe in', [H(0, 1.2, '0 equilibrio duerme mira:cam')], O(fx=['noche'], barre=1)),
 ('Dans la cuisine', 'salon', 'pe heroe suelo', [H(-1.4, .4, '0 empuja duerme', va=[(0, -1.4, .4), (2.6, 1.2, .4)], oro=1, manos=1)], O(fx=['noche'])),
 ('Les chaussures', 'salon', 'pm heroe golpe', [H(0, .4, '0 tipi arriba susto mira:suelo')], O(fx=['noche'], llueve=[(8, 0, .2, .5, .4, 0)])),
 ("Tu t'accroches à la table", 'salon', 'pe heroe sigue', [H(-.6, .2, '0 empuja grita mira:izq', va=[(0, -.6, .2), (1.4, .9, .2)], manos=1, oro=1)], O(fx=['noche'], obj=[dict(n='mesa', tam=1.4, pop=0, va=[(0, -1.6, .3, .38), (1.4, -.1, .3, .38)], yaw=0)])),
 ("Tu t'accroches au frigo", 'salon', 'pe heroe in', [H(.55, .6, '0 abraza grita mira:der')], O(fx=['noche'], obj=[W('nevera', 1.25, .7, .95, 1.75, pop=0, yaw=-10)])),
 ('Le frigo réfléchit', 'salon', 'pe heroe sigue', [H(-.3, .4, '0 abraza llora', va=[(.7, -.3, .4), (2.2, 1.2, .4)], manos=1, oro=1)], O(fx=['noche'], obj=[dict(n='nevera', tam=1.75, pop=0, va=[(0, -1.2, .5, .95), (.7, -1.2, .5, .95), (2.2, .3, .5, .95)], yaw=-10)]))]
# ================= 8
P['08_0'] = [
 ('', 'lina', 'pe heroe sigue', [H(-2.4, 3.6, '0 arriba grita', va=[(0, -2.4, 3.6), (1.8, 2.6, 3.6)], manos=1, oro=1, modo='corre')], O(fx=['noche'], barre=1)),
 ('Elles te font faire', 'estadio', 'pg heroe sigue', [H(-4, -1, '0 arriba susto', va=[(0, -4, -1), (3, 7, -1)], modo='corre', manos=1, oro=1)], O(fx=['noche', 'vel'])),
 ('Tu cries', 'estadio', 'pm heroe sigue', [H(-3, -1, '0 alto grita dice; 1.2 empuja', va=[(0, -3, -1), (2.6, 5, -1)], modo='corre', manos=1)], O(fx=['noche', 'vel'])),
 ('Un chien au loin', 'plaza', 'pm x=1 y=0 in h=-.66', [], O(fx=['noche'], obj=[W('gato3', 1, 0, .34, .7, pop=0, osc=3)])),
 ('Les chaussures elles', 'estadio', 'pe heroe suelo', [H(-3, -1, '0 arriba grita', va=[(0, -3, -1), (2, 6, -1)], modo='corre', manos=1, oro=1)], O(fx=['noche', 'vel'])),
 ('Derrière toi', 'estadio', 'pgg heroe grua', [H(0, -1, '0 arriba susto', va=[(0, 0, -1), (3, 6, -1)], modo='corre', manos=1, oro=1)], O(fx=['noche'], suelo=[(90, -7, 1, -2.4, .4)]))]
P['08_1'] = [
 ('', 'plaza', 'pe heroe sigue', [H(-2.6, .2, '0 cansado sueno', va=[(0, -2.6, .2), (2.4, .6, .2)], manos=1, oro=1)], O(obj=[N('VENDREDI', .8, (-.42, .62), t1=1.5)], fx=['alba'], barre=1)),
 ('Tu passes devant la mairie', 'plaza', 'pg heroe orb', [H(-2, -1, '0 cansado susto mira:cam', va=[(0, -2, -1), (3, 2, -1)], manos=1, oro=1), A('*maire', .3, 6.9, '0 sienta triste apoya')], O()),
 ('Le maire', 'plaza', 'pm maire in', [A('maire', 0, 6.4, '0 sienta triste apoya mira:cam; .8 oferta duda')], O()),
 ('Tu passes devant la caserne', 'calle', 'pe pompier orb', [A('pompier', -.2, 5.2, '0 sienta triste mira:cam; 1 intenta'), A('gente3', .8, 5.2, '0 sienta serio cruza'), H(-2, 1.5, '0 cansado susto', va=[(0, -2, 1.5), (3, 2, 1.5)], manos=1, oro=1)], O(obj=[W('escalera', 1.8, 6.3, 1.6, 3.0, pop=0, yaw=0)])),
 ('Un chat attend', 'plaza', 'pm x=-6.2 y=5.6 in h=2.0', [], O(obj=[W('gato', -6.2, 5.2, 2.75, .8, pop=0)])),
 ('Il comprend', 'plaza', 'pp x=-6.2 y=5.6 golpe h=1.9', [], O(obj=[W('gato2', -6.2, 5.2, 2.75, .8, pop=0, osc=2)]))]
P['08_2'] = [
 ('', 'lina', 'pm maman in', [A('maman', 0, 5.4, '0 saluda dice triste mira:cam')], O()),
 ('Mon chéri', 'lina', 'pe heroe sigue', [H(-2.2, 2.2, '0 da llora mira:maman', va=[(0, -2.2, 2.2), (2.6, 1.6, 2.2)], manos=1, oro=1), A('maman', 0, 5.2, '0 mejillas triste dice mira:heroe')], O()),
 ('Elle veut venir', 'salon', 'pe maman in', [A('maman', -.8, .8, '0 da susto', va=[(.2, -.8, .8), (1.6, -.1, .8)], manos=1)], O()),
 ('Cling', 'salon', 'pe maman golpe tc=.15', [A('maman', 0, .8, '0 pisa equilibrio susto mira:suelo; .8 agacha duda')], O(llueve=[(1, .1, .3, .7, .05, 0)])),
 ("Elle s'assied", 'salon', 'pm maman baja', [A('maman', 0, .8, '0 agacha susto; .3 sienta apoya duda; 1.6 triste mira:der')], O()),
 ('Et toi tu es déjà', 'calle', 'pg heroe out', [H(0, 1, '0 da llora mira:cam', va=[(0, 0, 1), (3, 3.4, 1)], manos=1, oro=1)], O())]
P['08_3'] = [
 ('', 'plaza', 'pe heroe suelo', [H(-1, -1.4, '0 cansado susto', va=[(0, -1, -1.4), (.9, -.2, -1.4)], manos=1, oro=1)], O(fx=['tarde'], barre=1)),
 ('Il y a quatre vingt', 'plaza', 'pg heroe grua', [H(0, -1.4, '0 oferta triste mira:cam')], O(fx=['tarde'], suelo=[(110, -4, 4, -2.8, 2.5)], obj=[N('99 900 $', 1.2, (0, -.60))])),
 ('La ville compte', 'plaza', 'pgg heroe orb', [H(0, -1.4, '0 cae triste mira:izq; 1.4 mira:der'), *sentados(CIU+[(-2.9, .1), (3.2, .0), (0, 3.6)])], O(fx=['tarde'], suelo=[(40, -4, 4, -2.8, 2.5)])),
 ('Il ne reste que', 'plaza', 'pm lina in', [L(.4, -1.4, '0 cae triste mira:heroe'), *sentados([(-1.2, 1), (1.6, 1.4)])], O(fx=['tarde'])),
 ('Elle te regarde', 'plaza', 'pd lina+heroe in', [L(.55, -1.4, '0 alto serio dice mira:heroe'), H(-.6, -1.4, '0 equilibrio susto mira:lina')], O(fx=['tarde']))]
# ================= 9   (farola en -.62, -.9)
FA = (-.42, -1.12)
P['09_0'] = [
 ('', 'plaza', 'pd heroe+lina in', [H(*FA, '0 abraza triste mira:lina'), L(.42, -1.3, '0 da serio mira:heroe')], O(fx=['noche'])),
 ('Toi tu tiens', 'plaza', 'pm heroe orb', [H(*FA, '0 abraza susto mira:lina; .8 mira:suelo'), L(.42, -1.3, '0 da serio mira:heroe')], O(fx=['noche'])),
 ('La nuit passe', 'plaza', 'pg heroe+lina fijo', [H(*FA, '0 abraza sueno; .8 duerme'), L(.42, -1.3, '0 da sueno mira:heroe; .9 duerme')], O(fx=['noche'])),
 ('Le samedi passe', 'plaza', 'pg heroe+lina grua', [H(*FA, '0 abraza triste mira:cielo'), L(.42, -1.3, '0 da cansado sueno')], O(obj=[N('SAMEDI', .85, (0, -.62))])),
 ('Une crampe', 'plaza', 'pe heroe suelo', [H(*FA, '0 abraza grita; .6 pie llora')], O(obj=[N('AÏE !', .5, (.45, .5), col='#FF6B6B', t0=.3)])),
 ('Raconte moi', 'plaza', 'pd lina+heroe orb', [L(.42, -1.3, '0 sonrie dice mira:heroe'), H(*FA, '0 abraza duda mira:lina; 1.6 triste mira:suelo')], O())]
P['09_1'] = [
 ('', 'plaza', 'pg heroe+lina baja', [H(*FA, '0 abraza susto mira:cielo'), L(.42, -1.3, '0 mejillas triste mira:cielo')], O(fx=['noche', 'lluvia'])),
 ('Tes mains glissent', 'plaza', 'pp heroe in', [H(*FA, '0 abraza susto; .5 tiembla grita')], O(fx=['noche', 'lluvia'])),
 ('Le pied gauche', 'plaza', 'pe heroe suelo', [H(*FA, '0 abraza susto mira:suelo; .3 pie'), L(.5, -1.3, '0 alto susto dice mira:heroe')], O(fx=['noche', 'lluvia'])),
 ('Non non non', 'plaza', 'pm lina golpe tc=.1', [L(.5, -1.3, '0 empuja grita dice mira:heroe'), H(*FA, '0 arriba susto mira:lina')], O(fx=['noche', 'lluvia'])),
 ('Tu tournes', 'plaza', 'pe x=-.62 y=-.9 orb', [H(-.62, -1.9, '0 da llora', va=[(0, -.62, -1.9), (.6, .3, -.9), (1.2, -.62, .1), (1.8, -1.55, -.9), (2.4, -.62, -1.9), (3.0, .3, -.9), (3.6, -.62, .1)], manos=1, oro=1), L(1.3, -1.3, '0 mejillas llora mira:heroe')], O(fx=['noche', 'lluvia'])),
 ('Quatre vingt dix huit', 'plaza', 'pm heroe in', [H(.1, -1.5, '0 tipi llora mejillas mira:suelo')], O(fx=['noche', 'lluvia'], obj=[N('98', .45, t1=.95), N('99', .5, t0=1.0, t1=1.9), N('100', .75, t0=2.0, col='#FF6B6B')], llueve=[(4, .1, -1.8, .5, .3, 0)]))]
P['09_2'] = [
 ('', 'plaza', 'pe lina baja', [L(.4, -1.4, '0 agacha susto; .3 sienta apoya triste'), H(-.6, -1.2, '0 mejillas susto mira:lina')], O(fx=['noche', 'lluvia'])),
 ('Elle essaie', 'plaza', 'pp lina in', [L(.4, -1.4, '0 sienta apoya triste; .5 sonrie mira:heroe')], O(fx=['noche', 'lluvia'])),
 ('Tu sais quoi', 'plaza', 'pd lina+heroe orb', [L(.4, -1.4, '0 sienta apoya sonrie dice mira:heroe'), H(-.5, -1.4, '0 rodillas llora mira:lina')], O(fx=['noche', 'lluvia'])),
 ('Cent mille dollars', 'plaza', 'pm heroe golpe', [H(-.4, -1.4, '0 cansado triste mira:suelo')], O(fx=['noche', 'lluvia'], suelo=[(60, -3, 2.4, -2.6, 1.5)], obj=[N('100 000 $', 1.25, (0, .62))])),
 ('Et pas une seule', 'plaza', 'pgg heroe grua', [H(-.4, -1.4, '0 cansado llora'), L(.5, -1.4, '0 sienta triste mira:heroe'), *sentados(CIU+[(-2.9, .1), (3.2, .0)])], O(fx=['noche', 'lluvia'], suelo=[(60, -4, 4, -2.8, 2)]))]
P['09_3'] = [
 ('', 'plaza', 'pe heroe suelo', [H(0, -1.4, '0 equilibrio duda mira:suelo')], O(fx=['noche', 'lluvia'])),
 ("Il n'y a plus rien", 'plaza', 'pm heroe in', [H(0, -1.4, '0 oferta triste mira:suelo; 1 cae mira:cam')], O(fx=['noche', 'lluvia'])),
 ('Pas un vélo', 'plaza', 'pg fijo x=0 y=1', sentados(CIU), O(fx=['noche', 'lluvia'], obj=[W('bici', .2, -.2, .35, 1.2, pop=0, yaw=20, rot=70)])),
 ('Pas un seul bruit', 'recreo', 'pg out x=0 y=-1', [], O(fx=['noche', 'lluvia'])),
 ('Et tu te rends compte', 'plaza', 'pp heroe in', [H(0, -1.4, '0 cae triste mira:cielo; 1.4 llora mejillas; 2.4 triste mira:cam')], O(fx=['noche', 'lluvia']))]
# ================= 10
P['10_0'] = [
 ('', 'plaza', 'pe heroe+lina baja', [H(-.4, -1.5, '0 agacha triste; .3 sienta apoya llora'), L(.5, -1.4, '0 sienta apoya triste mira:heroe')], O(fx=['noche', 'lluvia'])),
 ('Tu as tellement', 'plaza', 'pe heroe suelo', [H(-.2, -1.6, '0 mejillas llora', va=[(.4, -.2, -1.6), (1.6, -.6, -1.5)], modo='atras', manos=1), L(.7, -1.4, '0 sienta triste mira:heroe')], O(fx=['noche', 'lluvia'])),
 ('Et là gnilc', 'plaza', 'pm heroe golpe tc=.4', [H(-.5, -1.5, '0 cae susto mira:suelo; .6 duda mira:der')], O(fx=['noche', 'lluvia'], obj=[N('GNILC', .8, (0, .62), col='#8FE3FF', t0=.45)])),
 ('Tu as entendu', 'plaza', 'pd lina+heroe orb', [L(.5, -1.4, '0 sienta susto senalai dice mira:heroe'), H(-.5, -1.5, '0 oferta susto mira:lina')], O(fx=['noche', 'lluvia'])),
 ('Tu recules encore', 'plaza', 'pe heroe sigue', [H(0, -1.5, '0 equilibrio susto', va=[(0, 0, -1.5), (1.2, -.7, -1.5)], modo='atras', manos=1)], O(fx=['noche', 'lluvia'], obj=[N('GNILC !', .7, (.35, .6), col='#8FE3FF', t0=.7)])),
 ('Dans ton sac', 'plaza', 'pm fijo x=0 y=-1.4', [], O(fx=['noche', 'lluvia'], obj=[G('saco', .7), G('moneda1', .28, (.0, .62), t1=.9, gira=700)]))]
P['10_1'] = [
 ('', 'plaza', 'pm lina golpe', [L(.4, -1.4, '0 sienta feliz arriba dice mira:heroe'), H(-.6, -1.4, '0 cae duda mira:lina')], O(fx=['noche'])),
 ('Tu rends les pas', 'plaza', 'pd lina+heroe in', [L(.4, -1.4, '0 sienta arriba risa dice mira:heroe'), H(-.6, -1.4, '0 mejillas susto mira:lina; .6 salta feliz')], O(fx=['noche'])),
 ('Tu attrapes ses joues', 'plaza', 'pp lina+heroe orb', [L(.35, -1.4, '0 sienta apoya risa mira:heroe'), H(-.28, -1.5, '0 agacha da feliz mira:lina')], O(fx=['noche'])),
 ('tu recules', 'plaza', 'pe heroe sigue', [H(1.2, -1.6, '0 victoria risa', va=[(0, 1.2, -1.6), (2.4, -1.2, -1.6)], modo='atras', manos=1)], O(fx=['noche'], obj=[N('GNILC', .5, (-.5, .6), col='#8FE3FF', t0=.4), N('GNILC', .5, (.5, .5), col='#8FE3FF', t0=.9)])),
 ('Quelque part', 'calle', 'pe facteur suelo', [A('facteur', 0, 1, '0 sienta sueno apoya; .8 susto mira:suelo tiembla')], O(fx=['noche'])),
 ('le gros orteil', 'calle', 'pm facteur golpe', [A('facteur', 0, 1, '0 sienta mejillas susto mira:suelo; .7 arriba feliz')], O(fx=['noche']))]
P['10_2'] = [
 ('', 'plaza', 'pd lina+heroe in', [L(.4, -1.4, '0 sienta gafa serio mira:heroe'), H(-.5, -1.5, '0 pie equilibrio mira:lina')], O(fx=['noche'], obj=[M('lupa', 'lina', .32, sube=.2)])),
 ('sous un chewing gum', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta boca enojo')], O(fx=['noche'], obj=[G('suela2', 1.0, t0=.5)])),
 ('Bien sûr', 'plaza', 'pp heroe golpe', [H(-.4, -1.4, '0 oferta duda mira:cam')], O(fx=['noche'])),
 ("Elle regarde l'horloge", 'plaza', 'pm lina baja', [L(.4, -1.4, '0 sienta senalai susto mira:cielo')], O(fx=['noche'])),
 ('Samedi dix heures', 'plaza', 'pg fijo x=0 y=8 h=5.4 d=1.0', [], O(fx=['noche'], obj=[G('reloj22', .8)]))]
P['10_3'] = [
 ('', 'plaza', 'pm heroe golpe', [H(-.4, -1.4, '0 mejillas susto mira:cam')], O(fx=['noche'], obj=[N('100 000 PAS', 1.3, (0, .62), col='#8FE3FF')])),
 ('Quatorze heures', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta dos serio')], O(fx=['noche'], obj=[G('cuad_c', .92, t0=.3)])),
 ('Sans manger', 'plaza', 'pp heroe orb', [H(-.4, -1.4, '0 triste mejillas mira:lina; .7 susto; 1.6 rodillas llora'), L(.6, -1.4, '0 sienta dedo dice mira:heroe')], O(fx=['noche'])),
 ('Tu avales', 'plaza', 'px heroe in', [H(-.4, -1.4, '0 cae susto mira:cam; .7 duda dice')], O(fx=['noche'])),
 ('Elle te tend', 'plaza', 'pd lina+heroe orb', [L(.4, -1.4, '0 sienta da sonrie mira:heroe'), H(-.5, -1.4, '0 rodillas triste mira:lina; .8 da')], O(fx=['noche'])),
 ('Alors tu te relèves', 'plaza', 'pp lina in', [L(.4, -1.4, '0 sienta serio dice mira:heroe; 1.4 sonrie')], O(fx=['noche']))]
# ================= 11
P['11_0'] = [
 ('', 'calle', 'pe heroe sigue', [H(1.6, .4, '0 jarras risa mira:cam', va=[(0, 1.6, .4), (3, -1.4, .4)], modo='atras', manos=1)], O(fx=['noche'], barre=1)),
 ('Après il y a une poubelle', 'calle', 'pe heroe golpe tc=.7', [H(.8, .4, '0 equilibrio feliz; .7 arriba grita', va=[(0, .8, .4), (.8, .1, .4)], modo='atras', manos=1)], O(fx=['noche'], obj=[W('cubo', -.45, .4, .45, .9, pop=0, rot=0)])),
 ('Après il y a une autre', 'calle', 'pe heroe suelo', [H(.6, .4, '0 equilibrio duda; .7 sienta llora', va=[(0, .6, .4), (.7, 0, .4)], modo='atras', manos=1)], O(fx=['noche'], obj=[W('cubo', -.55, .4, .3, .9, pop=0, rot=80)])),
 ('Lina te guide', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta gafa grita dice mira:der')], O(fx=['noche'], obj=[M('megafono', 'lina', .42, sube=.10)])),
 ('Ton autre gauche', 'plaza', 'pe heroe orb', [H(1.6, .8, '0 oferta duda', va=[(0, 1.6, .8), (1.4, 2.6, 1.9)], modo='atras', manos=1)], O(fx=['noche'])),
 ('Tu fais la connaissance', 'plaza', 'pe x=3.6 y=2.6 golpe tc=.2', [H(3.6, 3.2, '0 z:.4 sienta susto arriba mira:cam; .9 triste')], O(fx=['noche', 'flash'], obj=[N('PLOUF !', .7, (0, .62), col='#8FE3FF')]))]
P['11_1'] = [
 ('', 'plaza', 'pg fijo x=0 y=8 h=5.4', [], O(fx=['noche'], obj=[G('reloj00', .75), N('15 000', .8, (0, -.70), col='#8FE3FF', t0=.7)])),
 ('Le facteur se lève', 'plaza', 'pe facteur sube', [A('facteur', 0, -1, '0 sienta susto; .3 agacha; .7 recto arriba feliz'), *sentados([(-1.8, .8), (1.8, 1.2)])], O(fx=['noche'])),
 ('Il regarde ses jambes', 'plaza', 'pm facteur in', [A('facteur', 0, -1, '0 saluda sonrie dice mira:suelo; 1.2 baila risa')], O(fx=['noche'])),
 ('Madame Rose se lève', 'plaza', 'pe rose sigue', [A('rose', 1.4, -1.3, '0 jarras enojo mira:heroe', va=[(0, 1.4, -1.3), (1.8, -.1, -1.3)], manos=1), H(-.8, -1.4, '0 cansado susto mira:rose')], O(fx=['noche'], obj=[M('paraguas', 'rose', .7)])),
 ('elle te donne', 'plaza', 'pd rose+heroe golpe tc=.5', [A('rose', .45, -1.4, '0 arriba enojo mira:heroe; .45 da grita dice'), H(-.95, -1.4, '0 cae susto mira:rose; .6 agacha llora mejillas')], O(fx=['noche'], obj=[M('paraguas', 'rose', .7)])),
 ("Et puis elle t'embrasse", 'plaza', 'pp rose+heroe in', [A('rose', .15, -1.4, '0 da sonrie mira:heroe; .8 dice'), H(-.4, -1.4, '0 cae susto mira:rose; .8 sonrie')], O(fx=['noche']))]
P['11_2'] = [
 ('', 'calle', 'pe heroe sigue', [H(1.4, .4, '0 cansado sueno', va=[(0, 1.4, .4), (3, -.9, .4)], modo='atras', manos=1)], O(fx=['noche'], obj=[G('reloj03', .32, (.64, .42))])),
 ('Cinq heures', 'calle', 'pm heroe suelo', [H(.4, .4, '0 cansado triste', va=[(0, .4, .4), (3, -1, .4)], modo='atras', manos=1)], O(fx=['noche'], obj=[G('reloj05', .32, (.64, .42))])),
 ('Tu fermes les yeux', 'calle', 'pp heroe in', [H(0, .4, '0 cansado sueno mira:cam; .5 duerme')], O(fx=['noche'])),
 ('et tu tombes', 'calle', 'pe heroe baja', [H(0, .4, '0 atras susto arriba; .2 sienta; .5 tumbado llora')], O(fx=['noche'])),
 ('Tu te relèves', 'calle', 'pe heroe golpe', [H(0, .4, '0 sienta triste; .25 rodillas enojo; .9 tumbado llora')], O(fx=['noche'])),
 ('Cinquante mille', 'calle', 'pg heroe grua', [H(0, .4, '0 tumbado llora')], O(fx=['noche'], obj=[N('50 000', .9, col='#8FE3FF')]))]
P['11_3'] = [
 ('', 'calle', 'pm heroe in', [H(0, .4, '0 rodillas triste; .8 susto mira:der'), A('boulanger', .85, .7, '0 da sonrie mira:heroe')], O(fx=['alba'])),
 ('Et puis une autre', 'calle', 'pd heroe+papa orb', [H(0, .4, '0 recto cae susto; .5 feliz mira:papa'), A('boulanger', .85, .6, '0 da sonrie mira:heroe'), A('papa', -.85, .6, '0 da feliz mira:heroe')], O(fx=['alba'])),
 ('Ils te prennent', 'calle', 'pe heroe sigue', [H(.8, .4, '0 victoria feliz', va=[(0, .8, .4), (2.6, -.8, .4)], modo='atras', manos=1), A('boulanger', 1.45, .6, '0 da enojo', va=[(0, 1.45, .6), (2.6, -.15, .6)], modo='atras', manos=1), A('papa', .1, .6, '0 da sonrie', va=[(0, .1, .6), (2.6, -1.5, .6)], modo='atras', manos=1)], O(fx=['alba'])),
 ('Toi tu bouges', 'calle', 'pm papa in', [A('papa', -.4, .5, '0 dedo sonrie dice mira:heroe'), H(.45, .4, '0 cansado sonrie mira:papa')], O(fx=['alba'])),
 ('Et le jour se lève', 'plaza', 'pgg heroe grua', [H(.8, -1.2, '0 victoria risa', va=[(0, .8, -1.2), (4, -1.8, -1.2)], modo='atras', manos=1), *[A(f'*{GE[i]}#{i}', x, y, '0 arriba feliz', va=[(0, x, y), (4, x-2.6, y)], modo='atras') for i, (x, y) in enumerate([(-.6, .2), (.6, .6), (1.9, .0), (3.0, .7), (1.2, 1.7), (2.5, 1.9), (-.2, 1.6), (4.0, 1.6)])]], O(fx=['alba'], barre=1))]
# ================= 12
P['12_0'] = [
 ('', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta busca serio')], O(obj=[G('reloj10', .32, (.64, .42)), W('saco', -.4, -1.5, .40, .8, pop=0)])),
 ('Elle recompte', 'plaza', 'pp lina golpe tc=.8', [L(.4, -1.4, '0 sienta dedo serio mira:suelo; .9 mejillas susto mira:cam')], O()),
 ('Les crêpes', 'plaza', 'pd lina+heroe in', [L(.45, -1.4, '0 sienta mejillas grita dice mira:heroe'), H(-.5, -1.4, '0 mejillas susto mira:lina')], O(obj=[G('crepe', .30, (-.62, .35), t0=.05), G('bici', .42, (.0, .58), t0=.75), G('choco', .32, (.62, .35), t0=1.5)])),
 ("Tout l'argent", 'plaza', 'pm heroe baja', [H(0, -1.4, '0 oferta llora mira:suelo; 1 mejillas')], O(obj=[W('saco', .6, -1.6, .40, .8, pop=0)])),
 ('Et sans la pièce', 'plaza', 'pg heroe+lina orb', [H(-.5, -1.4, '0 oferta triste mira:lina'), L(.5, -1.4, '0 sienta triste mira:heroe'), *sentados([(-2.2, 1), (2.2, 1.2), (0, 2.4)])], O())]
P['12_1'] = [
 ('', 'plaza', 'pe crepier sigue', [A('crepier', -3, -1.4, '0 dos grita', va=[(0, -3, -1.4), (1.8, .1, -1.4)], modo='corre', manos=1), H(.95, -1.4, '0 mejillas susto mira:crepier')], O(obj=[M('cajas', 'crepier', .42)])),
 ('Prends Mais', 'plaza', 'pd crepier+heroe in', [A('crepier', -.5, -1.4, '0 da feliz dice mira:heroe; 1.0 alto serio'), H(.55, -1.4, '0 dos feliz mira:crepier')], O(obj=[W('cajas', .05, -1.75, .85, .42)])),
 ('Le vendeur', 'plaza', 'pm vendeur orb', [A('vendeur', 0, -1.4, '0 tira sonrie; .8 da feliz mira:cam')], O(llueve=[(12, 0, -1.7, .7, .4, .4)])),
 ('Le monsieur', 'plaza', 'pm boulanger in', [A('boulanger', 0, -1.4, '0 oferta duda mira:suelo; 1.2 sonrie arriba')], O(obj=[W('choco', .8, -1.0, .55, .9, pop=0)])),
 ('Les pièces passent', 'plaza', 'pg grua x=0 y=-.6', [A(q, -1.8+.9*i, -.9, f'{.1*i} da feliz mira:der; {1+.2*i} mira:izq') for i, q in enumerate(('rose', 'crepier', 'facteur', 'vendeur', 'gente1'))], O(obj=[dict(n='saco', tam=.5, va=[(0, -1.6, -1.4, .75), (3, 1.7, -1.4, .75)], osc=10)]))]
P['12_2'] = [
 ('', 'plaza', 'pe heroe sigue', [H(1.6, -1.5, '0 cansado enojo', va=[(0, 1.6, -1.5), (2.4, -.6, -1.5)], modo='atras', manos=1), *gente([(-1, .6), (.4, 1.0), (1.8, .7)], '0 aplaude feliz mira:heroe')], O(obj=[G('reloj11', .32, (.64, .42))])),
 ('Les pompiers', 'plaza', 'pe pompier sube', [A('pompier', -5.0, 3.9, '0 sienta feliz; .3 agacha; .7 recto victoria')], O()),
 ('et le chat descend', 'plaza', 'pe x=-5.6 y=4.2 fijo h=.1', [A('pompier', -5.0, 4.6, '0 mejillas susto mira:izq')], O(obj=[dict(n='gato', tam=.7, pop=0, va=[(0, -6.2, 4.6, 2.6), (.7, -6.1, 4.2, .4), (4, -6.1, 4.2, .4)])])),
 ('Max se lève', 'plaza', 'pd max+heroe in', [A('max', .6, -1.4, '0 agacha serio; .3 recto cae mira:heroe'), H(-.5, -1.4, '0 cansado susto mira:max')], O()),
 ("Tu as peur", 'plaza', 'pp heroe in', [H(-.4, -1.4, '0 mejillas triste mira:der')], O()),
 ('Il se met derrière', 'calle', 'pe heroe+max sigue', [H(1.4, .4, '0 victoria feliz', va=[(0, 1.4, .4), (2.6, -.8, .4)], modo='atras', manos=1), A('max', .4, .5, '0 empuja enojo', va=[(0, .4, .5), (2.6, -1.8, .5)], manos=1)], O(obj=[dict(n='cubo', tam=.9, pop=0, va=[(0, -.6, .5, .45), (.8, -.6, .5, .45), (1.6, -2.4, 2.2, 1.2), (3, -3.4, 3, .3)], gira=160)], barre=1))]
P['12_3'] = [
 ('', 'calle', 'pe maman in', [A('maman', 1.8, 1, '0 da sonrie', va=[(0, 1.8, 1), (3, .1, .7)], manos=1), H(-1.0, .4, '0 cansado triste mira:maman')], O(obj=[G('reloj1130', .32, (-.64, .42))])),
 ('Elle ne dit rien', 'calle', 'pd maman+heroe in', [A('maman', .4, .5, '0 cae sonrie mira:heroe'), H(-.5, .4, '0 cae triste mira:maman')], O()),
 ('Elle pose sa main', 'calle', 'pp heroe+maman orb', [A('maman', .35, .5, '0 da sonrie mira:heroe'), H(-.35, .4, '0 cae llora mira:maman; 1 sonrie')], O()),
 ('et elle marche', 'calle', 'pe heroe+maman sigue', [H(.8, .4, '0 da feliz', va=[(0, .8, .4), (4, -1.8, .4)], modo='atras', manos=1), A('maman', 1.5, .7, '0 da sonrie', va=[(0, 1.5, .7), (4, -1.1, .7)], modo='atras', manos=1)], O(obj=[N('GNILC', .4, (-.55, .62), col='#8FE3FF', t0=1.8), N('GNILC', .4, (.5, .5), col='#8FE3FF', t0=2.5)])),
 ("C'est la plus belle", 'calle', 'pg heroe+maman grua', [H(.8, .4, '0 da risa', va=[(0, .8, .4), (4, -1.8, .4)], modo='atras', manos=1), A('maman', 1.5, .7, '0 da risa', va=[(0, 1.5, .7), (4, -1.1, .7)], modo='atras', manos=1)], O())]
# ================= 13
DEP = gente([(-2.2, .6), (-1.1, 1.3), (.2, 1.6), (1.4, 1.2), (2.5, .5), (-3.2, 1.8), (3.4, 1.7)], ['0 mejillas susto mira:lina', '0 arriba feliz mira:lina', '0 boca susto mira:lina', '0 aplaude feliz mira:lina'])
P['13_0'] = [
 ('', 'plaza', 'pg fijo x=0 y=8 h=5.4', [], O(obj=[G('reloj1158', .8)], barre=1)),
 ('Neuf cent', 'plaza', 'pgg lina+heroe grua', [L(.4, -1.4, '0 sienta sonrie mira:heroe'), H(-.6, -1.4, '0 cansado feliz mira:lina'), *DEP], O()),
 ('Tout le monde sauf', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta apoya sonrie mira:heroe'), H(-.9, -1.2, '0 cae triste mira:lina')], O()),
 ('Vas y', 'plaza', 'pd lina+heroe orb', [L(.5, -1.4, '0 sienta senalai sonrie dice mira:heroe'), H(-.6, -1.4, '0 jarras enojo mira:lina')], O()),
 ('Gnilc', 'plaza', 'pe heroe sigue', [H(1.2, -1.6, '0 victoria enojo', va=[(0, 1.2, -1.6), (2.2, -.8, -1.6)], modo='atras', manos=1), *DEP[:4]], O()),
 ('Tu la vois', 'plaza', 'pm lina baja', [L(.4, -1.4, '0 sienta mejillas susto mira:suelo; .7 arriba risa')], O())]
P['13_1'] = [
 ('', 'plaza', 'pe heroe suelo', [H(.8, -1.6, '0 equilibrio enojo', va=[(0, .8, -1.6), (3.2, -.8, -1.6)], modo='atras', manos=1)], O(obj=[N('97', .4, t1=1.0), N('98', .45, t0=1.05, t1=2.1), N('99', .5, t0=2.15)])),
 ('Tu recules encore', 'plaza', 'pm heroe golpe tc=.8', [H(-.2, -1.5, '0 cae serio; .8 susto mira:suelo')], O(obj=[N('?', .45, col='#FF6B6B', t0=.9)])),
 ('Tu fouilles', 'plaza', 'pm heroe baja', [H(0, -1.5, '0 busca susto; 1.0 oferta grita mira:cam')], O(obj=[W('saco', .5, -1.7, .40, .8, pop=0)])),
 ('Il manque une pièce', 'plaza', 'pd heroe+lina in', [H(-.5, -1.5, '0 dedo susto dice mira:lina'), L(.5, -1.4, '0 sienta susto mira:heroe'), *DEP[:4]], O()),
 ("Et sur l'horloge", 'plaza', 'pg fijo x=0 y=8 h=5.4', [], O(obj=[G('reloj1158', .7), N('30 s', .6, (0, -.70), col='#FF6B6B', t0=.8)]))]
P['13_2'] = [
 ('', 'plaza', 'pgg heroe grua', [H(0, -1.5, '0 busca susto'), *gente([(-2.2, .6), (-1.1, 1.3), (.2, 1.0), (1.4, 1.2), (2.5, .5)], '0 busca susto')], O()),
 ('On cherche sous', 'plaza', 'pe facteur+boulanger suelo', [A('facteur', -3.9, 3.7, '0 busca susto'), A('boulanger', -3.0, 3.8, '0 busca grita')], O()),
 ('On cherche dans la fontaine', 'plaza', 'pe pompier orb', [A('pompier', 3.6, 1.8, '0 busca agacha susto yaw:170'), A('vendeur', 2.6, 1.9, '0 busca yaw:160')], O()),
 ('On cherche dans la barbe', 'plaza', 'pp maire+rose golpe', [A('maire', -.2, -1.4, '0 cae susto mira:rose'), A('rose', .5, -1.5, '0 da serio mira:maire')], O()),
 ('Qui a un dollar', 'plaza', 'pm max golpe tc=.1', [A('max', 0, -1.4, '0 boca grita dice mira:cam'), *DEP[:4]], O(fx=['rad'], obj=[N('20 s', .5, (.55, .62), col='#FF6B6B')])),
 ('Tout le monde en a', 'plaza', 'pg fijo x=0 y=-.2', gente([(-1.6, -.4), (-.6, -.2), (.4, -.4), (1.4, -.2)], '0 da duda mira:cam'), O(obj=[M('moneda1', f'*{GE[i]}#{i}', .2) for i in range(4)])),
 ('Quinze secondes', 'plaza', 'px heroe golpe tc=.1', [H(0, -1.5, '0 mejillas grita mira:cam')], O(obj=[N('15 s', .6, (0, .7), col='#FF6B6B')]))]
P['13_3'] = [
 ('', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta triste mira:suelo piensa'), *DEP[:3]], O()),
 ('Sur la petite poche', 'plaza', 'pm fijo x=0 y=-1.4', [], O(obj=[G('bolsillo', .85)])),
 ('Tu te souviens', 'plaza', 'pp heroe golpe', [H(0, -1.5, '0 dedo susto dice mira:cam')], O(obj=[G('moneda1', .3, (.62, .3), t0=.5, gira=360)])),
 ('Ton premier dollar', 'plaza', 'pp lina in', [L(.4, -1.4, '0 sienta piensa triste dice mira:heroe; 1.6 llora')], O()),
 ('Je voulais le garder', 'plaza', 'pd lina+heroe orb', [L(.5, -1.4, '0 sienta piensa llora dice mira:heroe'), H(-.4, -1.4, '0 rodillas triste mira:lina; 1 sonrie')], O())]
P['13_4'] = [
 ('', 'plaza', 'pm fijo x=0 y=-1.4', [], O(obj=[G('bolsillo', .9, osc=5)])),
 ('Évidemment', 'plaza', 'px heroe golpe tc=.1', [H(0, -1.5, '0 mejillas grita dice mira:cam')], O()),
 ('Dix secondes', 'plaza', 'pd lina+maman suelo', [L(0, -1.4, '0 sienta susto mira:maman'), A('maman', .8, -1.4, '0 tira enojo mira:lina'), A('max', -.85, -1.4, '0 tira grita mira:lina')], O(obj=[N('10', .5, (0, .7), col='#FF6B6B', t1=1.0)])),
 ('Le bouton saute', 'plaza', 'pm directeur golpe tc=.9', [A('directeur', 0, -1.0, '0 cae duda mira:cam; .9 mejillas llora')], O(obj=[dict(n='boton', tam=.13, pop=0, va=[(0, 1.6, -2.0, .8), (.9, 0, -1.38, 1.28), (1.5, -1.2, -2.2, 1.9), (3, -2, -2.4, .1)], gira=700)])),
 ('Trois', 'plaza', 'pe heroe suelo', [H(-.4, -1.5, '0 agacha susto mira:cielo; .3 salta arriba grita')], O(obj=[dict(n='moneda1', tam=.24, pop=0, va=[(0, 1.2, -1.6, .8), (.6, .6, -1.7, 2.0), (1.3, -.2, -1.7, 1.75)], gira=900), N('3', .5, (.6, .6), col='#FF6B6B')])),
 ('Tu la rattrapes', 'plaza', 'pm heroe golpe tc=.1', [H(-.2, -1.5, '0 alto grita mira:cielo; .4 victoria feliz')], O(obj=[M('moneda1', tam=.22), N('1', .5, (.6, .6), col='#FF6B6B', t0=.7)], fx=['rad'])),
 ('Tu fermes les yeux', 'plaza', 'pe heroe suelo', [H(0, -1.5, '0 victoria duerme', va=[(.9, 0, -1.5), (1.7, -.32, -1.5)], modo='atras', manos=1)], O())]
# ================= 14
P['14_0'] = [
 ('', 'plaza', 'pgg lina+heroe in', [L(.5, -1.4, '0 sienta susto mira:suelo'), H(-.6, -1.4, '0 boca susto mira:lina'), *DEP], O(obj=[N('GNILC !', .9, (0, .7), col='#8FE3FF', t1=1.2)], barre=1)),
 ('Lina regarde ses pieds', 'plaza', 'pm lina in', [L(.4, -1.4, '0 sienta susto mira:suelo; 1 apoya serio')], O()),
 ('Elle se lève', 'plaza', 'pe lina sube', [L(.4, -1.4, '0 agacha serio apoya; .4 recto equilibrio susto; 1.2 pie'), H(-.8, -1.2, '0 mejillas susto mira:lina')], O()),
 ('Pas de cling', 'plaza', 'pe lina suelo', [L(.4, -1.4, '0 pie equilibrio susto mira:suelo; 2.0 pisa feliz')], O()),
 ('Juste le bruit', 'plaza', 'pm lina suelo', [L(-.2, -1.4, '0 equilibrio feliz mira:suelo', va=[(.3, -.2, -1.4), (2.6, .6, -1.4)], manos=1)], O()),
 ("C'est le plus beau", 'plaza', 'pd lina+heroe vuelta', [L(.35, -1.4, '0 da risa mira:heroe; .8 salta arriba'), H(-.4, -1.4, '0 da risa mira:lina; .8 salta arriba'), *DEP[:4]], O(fx=['confeti']))]
P['14_1'] = [
 ('', 'plaza', 'pgg grua x=0 y=-.4', [A(f'{"*" if i > 2 else ""}{q}', x, y, '0 arriba risa', va=[(0, x, y), (3.4, x+dx, y+dy)], modo=m) for i, (q, x, y, dx, dy, m) in enumerate([('facteur', -2.2, -1.2, 3.4, .3, 'camina'), ('boulanger', 2.2, -.6, -3.6, -.4, 'corre'), ('vendeur', .2, -1.8, 1.4, 1.8, 'camina'), ('gente1', -2.6, .8, 3.4, .8, 'corre'), ('gente2', 2.8, 1.2, -4, .2, 'camina'), ('gente5', -.6, 2.2, 2.4, -1.6, 'camina'), ('gente6', 1.2, 2.6, -3, -.6, 'corre')])], O(fx=['confeti'])),
 ("N'importe où", 'plaza', 'pe heroe+max sigue', [H(-1.6, -1.4, '0 arriba risa', va=[(0, -1.6, -1.4), (2.4, 1.6, -1.4)], modo='corre', manos=1), A('max', -2.5, -1.2, '0 victoria risa', va=[(0, -2.5, -1.2), (2.4, .7, -1.2)], modo='corre', manos=1)], O()),
 ('Le facteur saute', 'plaza', 'pe facteur suelo', [A('facteur', 0, -1.4, '0 salta arriba risa')], O()),
 ('Madame Rose danse', 'plaza', 'pd rose+maire vuelta', [A('rose', -.5, -1.4, '0 baila risa mira:maire'), A('maire', .55, -1.4, '0 baila risa mira:rose')], O(fx=['confeti'])),
 ('Et tes baskets', 'plaza', 'pe heroe baja', [H(0, -1.2, '0 inclina rodillas susto mira:suelo')], O(obj=[G('zapatillas', .55, (0, -.25), d=1.35, t0=.5, osc=3)]))]
P['14_2'] = [
 ('', 'calle', 'pe heroe sigue', [H(-1.6, .4, '0 cansado sonrie', va=[(0, -1.6, .4), (2.8, .6, .4)], manos=1)], O(barre=1)),
 ('Tu as zéro', 'calle', 'pm heroe in', [H(0, .4, '0 oferta risa mira:cam')], O(obj=[N('0 $', .55, (.45, .55))])),
 ('Tu as douze', 'calle', 'pe heroe suelo', [H(0, .4, '0 pie equilibrio llora mira:suelo')], O()),
 ('Papa marche', 'calle', 'pe heroe+papa+maman sigue', [H(-1.2, .4, '0 da feliz mira:papa', va=[(0, -1.2, .4), (4.6, 1.9, .4)]), A('papa', -2.0, .7, '0 da feliz', va=[(0, -2.0, .7), (4.6, 1.1, .7)]), A('maman', -.45, .8, '0 da feliz', va=[(0, -.45, .8), (4.6, 2.65, .8)])], O()),
 ('Alors cette pêche', 'lago', 'pd papa+heroe orb', [A('papa', -.55, 1.6, '0 mano feliz dice mira:heroe'), H(.55, 1.5, '0 victoria risa mira:papa')], O(obj=[M('cana', 'papa', .8)], barre=1)),
 ('Avant tu aurais', 'lago', 'pm heroe in', [H(0, 1.6, '0 piensa duda mira:cielo')], O(obj=[N('4 000', .55, (.45, .6), col='#FFD23C', t0=.2, t1=1.4)])),
 ('Là tu regardes', 'lago', 'pg heroe+papa+maman grua', [H(0, 1.9, '0 sienta apoya sonrie mira:espalda'), A('papa', -.8, 2.0, '0 sienta apoya mira:espalda'), A('maman', .8, 2.0, '0 sienta apoya mira:espalda')], O(fx=['tarde']))]
# ================= 15
P['15_0'] = [
 ('', 'pasillo', 'pe heroe sigue', [H(-1.6, 1.4, '0 mano serio', va=[(0, -1.6, 1.4), (2.6, .2, 1.4)], manos=1), A('gardien', 1.2, 1.5, '0 jarras duda mira:heroe')], O(obj=[M('saco', tam=.5, sube=.0)], barre=1)),
 ('Tu les donnes', 'pasillo', 'pd heroe+gardien in', [H(-.4, 1.4, '0 da serio mira:gardien'), A('gardien', .6, 1.5, '0 dos duda mira:heroe')], O(obj=[M('saco', tam=.5, sube=.0)])),
 ('Mettez les sous clé', 'pasillo', 'pp heroe golpe', [H(-.4, 1.4, '0 dedo serio dice mira:gardien; 1.6 alto grita'), A('gardien', .8, 1.5, '0 dos duda mira:heroe')], O()),
 ('Le gardien les pose', 'tienda', 'pe gardien in', [A('gardien', .2, 1.2, '0 inclina dos serio mira:suelo')], O(obj=[W('caja', -.5, .7, .42, 1.1, pop=0, yaw=10), W('zapatillas', -.5, .7, .82, .5, pop=0, yaw=30)])),
 ('entre une moufle', 'tienda', 'pm fijo x=0 y=1', [], O(obj=[G('moufle', .32, (-.45, 0)), G('dentier', .36, (.42, 0), t0=.7, osc=5)])),
 ('Oui un dentier', 'tienda', 'pp heroe golpe', [H(0, 1.2, '0 oferta serio dice mira:cam; .9 alto')], O(obj=[G('dentier', .24, (.62, .2), osc=9)]))]
P['15_1'] = [
 ('', 'recreo', 'pm lina in', [L(0, -2.5, '0 piensa sonrie mira:cam')], O(obj=[G('bolsillo', .34, (.58, .0))], barre=1)),
 ("Dans la petite poche", 'recreo', 'pm fijo x=0 y=-2.5', [], O(obj=[G('bolsillo', .8, t1=1.4), G('papelito', .5, (0, .15), t0=1.4)])),
 ('Tu lui demandes', 'recreo', 'pd heroe+lina orb', [H(-.5, -2.5, '0 senala duda dice mira:lina'), L(.55, -2.5, '0 mano pillo mira:heroe; 1.4 dice')], O()),
 ("Tu l'ouvres", 'recreo', 'pp heroe in', [H(0, -2.5, '0 dos serio mira:suelo')], O()),
 ("C'est écrit", 'recreo', 'pm fijo x=0 y=-2.5', [], O(obj=[G('papelito', 1.05)])),
 ("ça n'a pas de prix", 'recreo', 'pd heroe+lina in', [H(-.45, -2.5, '0 mejillas llora; .7 feliz mira:lina'), L(.5, -2.5, '0 mejillas risa mira:heroe')], O())]
P['15_2'] = [
 ('', 'calle', 'pe heroe+lina sigue', [H(-1.6, .4, '0 da feliz mira:lina', va=[(0, -1.6, .4), (3.4, 1.4, .4)]), L(-.9, .7, '0 da feliz', va=[(0, -.9, .7), (3.4, 2.1, .7)])], O(barre=1)),
 ('Enfin tu comptes', 'calle', 'pm heroe+lina sigue', [H(-1, .4, '0 dedo pillo dice mira:cam', va=[(0, -1, .4), (3, 1.4, .4)], manos=1), L(-.2, .7, '0 jarras risa mira:heroe', va=[(0, -.2, .7), (3, 2.2, .7)], manos=1)], O()),
 ('Treize cents pas', 'calle', 'pe heroe+lina suelo', [H(-.4, .4, '0 da feliz', va=[(0, -.4, .4), (2, .8, .4)]), L(.35, .7, '0 da feliz', va=[(0, .35, .7), (2, 1.55, .7)])], O(obj=[N('1 300', .5, (0, .66))])),
 ('Et tu trouves', 'calle', 'pg heroe+lina grua', [H(-1, .8, '0 da risa', va=[(0, -1, .8), (4, 2.2, .8)]), L(-.3, 1.1, '0 da risa', va=[(0, -.3, 1.1), (4, 2.9, 1.1)])], O(fx=['tarde']))]
P['15_3'] = [
 ('', 'recreo', 'pp heroe golpe tc=.2', [H(0, -2.5, '0 dedo pillo dice mira:cam')], O(barre=1)),
 ('Le mardi matin', 'tienda', 'pe gardien in', [A('gardien', .2, 1.2, '0 inclina dos sonrie mira:suelo')], O(obj=[W('caja', -.5, .7, .42, 1.1, pop=0, yaw=10)])),
 ('La moufle est là', 'tienda', 'pm fijo x=0 y=1', [], O(obj=[G('moufle', .32, (-.45, .0)), G('dentier', .36, (.42, .0), t0=.9, osc=5)])),
 ('Les baskets non', 'tienda', 'pm gardien golpe', [A('gardien', .0, 1.2, '0 oferta susto mira:cam; 1.0 rasca duda')], O(obj=[W('caja', -.8, .9, .42, 1.0, pop=0, yaw=10)])),
 ('Et au même moment', 'pasillo', 'pg gardien in', [A('gardien', -.6, 1.4, '0 jarras duda; 1.4 mejillas susto mira:der')], O()),
 ("on entend quelqu'un", 'tienda', 'pe directeur suelo', [A('directeur', -.9, 1.0, '0 jarras pillo mira:cielo', va=[(0, -.9, 1.0), (4, .7, 1.0)], manos=1, oro=1)], O(obj=[N('?', .4, (.55, .6), t1=1.2)])),
 ('Cling Cling', 'tienda', 'pm directeur in', [A('directeur', 0, 1.0, '0 tipi victoria pillo mira:cam; 1.4 risa')], O(suelo=[(26, -1.4, 1.4, .0, 1.6)], llueve=[(20, 0, .9, 1.6, .9, .2)]))]
