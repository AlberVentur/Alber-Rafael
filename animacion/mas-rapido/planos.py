"""Lista de planos. Cada parrafo: [(palabras donde empieza, lamina, talla, foco, actores, opciones)]. x = metros a la derecha, z = metros a la camara.
tallas: pg general, pe cuerpo entero, pd dos personajes, pm medio, pp primer plano, px primerisimo."""
def A(q, c, x=0., z=3.6, **k): return dict(q=q, c=c, x=x, z=z, **k)
def H(c, x=0., z=3.6, **k): return A('heroe', c, x, z, **k)
def L(c, x=0., z=3.6, **k): return A('lina', c, x, z, **k)
def O(n, **k): return dict(n=n, **k)
def G(n, tam=.74, xy=(.5, .52), **k): return dict(n=n, xy=xy, tam=tam, pop=2, **k)          # objeto grande en pantalla
def gente(z=5.2, n=5, x0=-2.6, dx=1.25, c='fiesta:0', k0=0, **k): return [A('gente%d' % ((i*3+k0) % 8), c, x0+dx*i, z+.35*(i % 2), **k) for i in range(n)]
D, I = 55, -55     # corre a la derecha / izquierda
P = {}
# ================= 1
P['01_0'] = [
 ('', 'patio', 'pe', 0, [H(f'corre:{D}', -.3, 3.3, estela=1), A('gente0', f'corre:{D}', 1.5, 4.6, vx=-1.1), A('gente2', f'corre:{D}', 2.7, 5.2, vx=-1.1)], dict(vel=5, fx=['vel'])),
 ('Le dernier champion', 'patio', 'pm', 0, [A('theo', 'fiesta:0', 0, 3.6, borra=(1.25, -.1, 1.7, 1.0), donde=('cab',), chispa=1), A('max', 'aplaude:25', -1.25, 4.2, luego=[(1.4, 'susto:25')]), A('num', 'aplaude:-25', 1.25, 4.2, luego=[(1.4, 'susto:-25')])], dict(fx=['confeti'], barre0=1)),
 ('Toi, tu fonces', 'patio2', 'pm', 0, [H(f'corre:25', 0, 3.2, estela=1)], dict(fx=['rad'], vel=3, tiembla=5, barre0=1)),
 ('Il a gagné', 'patio3', 'pd', 0, gente(4.0, 5, -2.2, 1.1), dict(fx=['confeti'], cam='golpe', tc=.05, barre0=1)),
 ('Tu baisses', 'patio', 'pm', 0, [H('manos:-15', 0, 3.2, luego=[(1.3, 'manosusto:-15')], borra=(1.3, -.05, .20, 1.7))]+gente(6.2, 5, -3, 1.4), dict(fx=['confeti'], cam='in'))]
P['01_1'] = [
 ('', 'patio', 'pp', 0, [H('susto:0', 0, 3.2)], dict(cam='golpe', tc=.05)),
 ('il faut revenir', 'calle', 'pg', None, [], dict(vel=-6, fx=['viento'], barre0=1)),
 ('Lundi matin', 'dormitorio', 'pg', None, [], dict(obj=[G('despertador', .62, osc=5)], cam='in', fx=['alba'])),
 ('Tu ouvres un œil', 'cama', 'pp', 0, [H('duerme:20', 0, 3.0, luego=[(.9, 'quieto:25')])], dict(fx=['alba'])),
 ("Ton réveil n'a pas", 'cama', 'pm', 0, [H('piensa:20', 0, 3.0)], {}),
 ("mais tu l'as lancé", 'dormitorio', 'pe', 0, [H('senala:-25', .9, 3.6)], dict(obj=[O('despertador', xy=(.62, .5), xy2=(.16, .30), dt=.35, tam=.22, vrot=700)], tiembla=16, tt=.35, fx=['flash:.35']))]
P['01_2'] = [
 ('', 'salon', 'pe', 0, [H(f'comecorre:{D}', -1.6, 3.4, vx=.9)], dict(obj=[O('tartine', en=(0, 'cab'), d=(.24, -.12), tam=.22)], barre0=1)),
 ('Maman crie', 'cocina', 'pm', 0, [A('maman', 'enojo:-25', 0, 3.3)], dict(cam='golpe')),
 ('Tu cours quand même', 'calle', 'pe', 0, [H(f'trota:{D}', 0, 3.4)], dict(vel=2)),
 ('Un pas', 'calle2', 'pe', 0, [H('corre:25', 0, 3.4)], dict(vel=2.5, tiembla=4)),
 ('Et au troisième', 'calle', 'pm', 0, [H(f'corresusto:{D}', 0, 3.2, estela=1)], dict(vel=9, fx=['vel', 'flash'], tiembla=9, cam='golpe', tc=.05))]
P['01_3'] = [
 ('', 'recreo', 'pp', 0, [H('susto:0', 0, 3.2)], dict(cam='out', fx=['flash'])),
 ("Il n'y a personne", 'recreo', 'pg', None, [H('mira:0', 0, 4.6)], {}),
 ('Tu regardes ta montre', 'recreo2', 'pm', 0, [H('sostiene:20', 0, 3.2)], dict(obj=[G('despertador', .5, (.76, .42), t0=.4)])),
 ('Deux minutes plus', 'calle', 'pg', None, [], dict(obj=[O('bus', w=(-6.4, 5.4, .05), vx=2.6, tam=2.1, pop=0)], z=1.02, cam='fijo')),
 ('Le chauffeur te regarde', 'calle3', 'pd', [0, 1], [A('chauffeur', 'quieto:25', -.75, 3.6), H('quieto:-25', .75, 3.5)], {}),
 ('Il regarde le bus', 'calle3', 'pm', 0, [A('chauffeur', 'mira:0', 0, 3.6)], dict(cam='golpe', tc=.6)),
 ('Mais… je viens', 'calle', 'pm', 0, [A('chauffeur', 'hablados:25', 0, 3.6)], dict(obj=[O('bus', w=(1.6, 6.2, .05), tam=2.1, pop=0)]))]
# ================= 2
P['02_0'] = [
 ('', 'recreo', 'pd', [0, 1], [H('hablados:25', -.7, 3.4), L('quieto:-25', .7, 3.4), *gente(8.4, 4, -3.6, 2.2, 'trota:55', 2, vx=.35)], dict(barre0=1)),
 ('Elle ne te croit pas', 'recreo2', 'pm', 0, [L('cruza:-25', 0, 3.3)], dict(cam='golpe', tc=.2)),
 ('Lina ne croit que', 'recreo2', 'pp', 0, [L('serio:0', 0, 3.2)], {}),
 ('Elle sort son chrono', 'recreo', 'pm', 0, [L('muestra:-25', 0, 3.3)], dict(obj=[O('cronov', en=(0, 'mR'), d=(0, .16), tam=.36, t0=.15)])),
 ('Va toucher', 'recreo', 'pd', [0, 1], [H('quieto:25', -.7, 3.4), L('senala:-25', .7, 3.4)], {})]
P['02_1'] = [
 ('', 'recreo3', 'pe', 0, [H(f'corre:{D}', -2.4, 3.5, vx=9, estela=1)], dict(fx=['vel'], tiembla=6)),
 ('Tu reviens', 'recreo', 'pe', 0, [H(f'corre:{I}', 2.2, 3.5, estela=-1, ruta=[(0, 3.4, 3.5), (.3, 0, 3.5), (9, 0, 3.5)], luego=[(.3, 'quieto:25')])], dict(fx=['vel:0:.3'])),
 ("Lina n'a pas encore", 'recreo2', 'pm', 0, [L('muestra:-25', 0, 3.3)], dict(obj=[O('cronov', en=(0, 'mR'), d=(0, .16), tam=.36)])),
 ('Tu attends quoi', 'recreo2', 'pp', 0, [L('habla:-25', 0, 3.2)], {}),
 ('Tu ouvres la main', 'recreo', 'pm', 0, [H('muestra:25', 0, 3.2)], dict(obj=[O('llave', en=(0, 'mR'), d=(0, .17), tam=.36, t0=.25)], cam='golpe', tc=.25)),
 ('Et le gardien', 'recreo3', 'pe', 0, [A('gardien', 'mira:0', 0, 4.2)], {})]
P['02_2'] = [
 ('', 'recreo2', 'pm', 0, [L('serio:-25', 0, 3.3)], {}),
 ('Zéro virgule trois', 'recreo', 'pg', None, [], dict(obj=[G('crono3', .82)], cam='golpe', tc=.1, fx=['rad'])),
 ('Elle secoue le chrono', 'recreo2', 'pm', 0, [L('enojo:-25', 0, 3.3)], dict(obj=[O('crono3', en=(0, 'mL'), d=(0, .12), tam=.36, osc=22)], tiembla=4)),
 ('Zéro virgule deux', 'recreo', 'pg', None, [], dict(obj=[G('crono2', .92)], cam='golpe', tc=.05, fx=['rad', 'flash'])),
 ("D'accord", 'recreo', 'pd', [0, 1], [H('quieto:25', -.7, 3.4), L('hablados:-25', .7, 3.4)], {}),
 ("soit c'est toi", 'recreo2', 'pp', 0, [H('susto:0', 0, 3.2)], dict(cam='golpe', tc=.1))]
P['02_3'] = [
 ('', 'cantina', 'pe', 0, [H('camina:25', -.2, 3.8), *gente(5.4, 5, -3, 1.45, 'habla:25', 1)], dict(barre0=1)),
 ('Tu passes devant', 'cantina', 'pg', None, [H(f'corre:{D}', -3.2, 3.6, vx=11, estela=1), *gente(5.0, 5, -2.9, 1.4, 'quieto:0', 3)], dict(fx=['vel:0:1'], tiembla=7)),
 ("Personne ne t'a vu", 'cantina2', 'pd', [0, 1], [A('gente1', 'mira:0', -.75, 3.5), A('gente3', 'mira:0', .75, 3.5)], {}),
 ('Mais tout le monde', 'cantina', 'pd', [1, 2], gente(3.9, 5, -2.5, 1.2, 'susto:0', 5), dict(fx=['viento'], cam='golpe', tc=.2)),
 ('et la purée', 'cantina', 'pg', None, [H('triste:0', -1.2, 3.8)], dict(obj=[O('purin', xy=(.66, .32), tam=.46, t0=.1, quieto=1)], tiembla=10, tt=.1))]
# ================= 3
P['03_0'] = [
 ('', 'affiche', 'pg', None, [], dict(obj=[G('cartel', .84)])),
 ('Jeudi, grande course', 'pasillo', 'pd', [0, 1], [H('arriba:-25', -.6, 3.6), L('habla:-25', .7, 3.6)], {}),
 ('Le gagnant ira', 'estadio+pub', 'pg', None, [H('fiesta:0', 0, 4.4)], dict(fx=['confeti'], barre0=1)),
 ('Lina te donne', 'pasillo', 'pd', [0, 1], [H('quieto:25', -.55, 3.4), L('risa:-25', .5, 3.4)], dict(tiembla=8, tt=.2)),
 ('Tu souris', 'pasillo', 'pp', 0, [H('quieto:25', 0, 3.2)], {}),
 ('Tu te vois déjà', 'patio', 'pe', 0, [H('fiesta:0', 0, 3.6)]+gente(5.6), dict(fx=['confeti', 'luz'], obj=[O('medalla', en=(0, 'pecho'), d=(0, -.08), tam=.36)]))]
P['03_1'] = [
 ('', 'pasillo', 'pg', None, [H('camina:-25', .9, 3.9, vx=-.5), L('camina:-25', 1.9, 4.1, vx=-.5)], dict(barre0=1)),
 ('Il y a douze cadres', 'vitrina', 'pg', None, [], dict(cam='lado')),
 ('Et dans les douze', 'vitrina', 'pg', None, [], dict(z=1.5, cam='lado-')),
 ('Mais sur la première', 'vitrina', 'pp', 0, [H('piensa:-25', .55, 2.7)], {}),
 ('Douze fois', 'vitrina', 'pg', None, [], dict(z=2.3, cam='golpe', tc=.1))]
P['03_2'] = [
 ('', 'pasillo', 'pd', [0, 1], [H('habla:25', -.8, 3.5), A('gardien', 'quieto:-25', .8, 3.7)], {}),
 ('Il ouvre la bouche', 'pasillo', 'pp', 0, [A('gardien', 'hablados:-25', 0, 3.5, luego=[(.9, 'serio:-25')])], {}),
 ('Il se gratte', 'pasillo', 'pm', 0, [A('gardien', 'piensa:-25', 0, 3.5)], {}),
 ("C'est drôle", 'pasillo', 'pm', 0, [A('gardien', 'habla:-25', 0, 3.5)], dict(cam='golpe', tc=1.0)),
 ("Il s'en va", 'pasillo', 'pg', None, [A('gardien', f'camina:{D}', .4, 4.4, vx=.8), H('quieto:25', -1.2, 3.7)], {}),
 ('une médaille se balance', 'vitrina', 'pg', None, [], dict(obj=[G('medteo', .74, (.5, .44), osc=16, cuelga=0)], fx=['noche'], cam='in'))]
P['03_3'] = [
 ('', 'vitrina', 'pp', 0, [L('arriba:0', 0, 2.9)], {}),
 ('Sur la médaille', 'vitrina', 'pd', [0, 1], [H('piensa:25', -.5, 3.0), L('senala:-25', .55, 3.0)], {}),
 ('Théo. Tu clignes', 'vitrina', 'pg', None, [], dict(obj=[G('medteo', .92, (.5, .42))], z=1.6)),
 ('Tu clignes des yeux', 'vitrina', 'pp', 0, [H('quieto:0', 0, 2.9)], {}),
 ('Thé. Tu', 'vitrina', 'pg', None, [], dict(obj=[G('medthe', .92, (.5, .42))], z=1.6, fx=['flash'])),
 ('Et maintenant', 'vitrina', 'pg', None, [], dict(obj=[G('mednada', .96, (.5, .42))], z=1.8, fx=['flash'], cam='golpe', tc=.3)),
 ("plus rien d'écrit", 'vitrina', 'pd', [0, 1], [H('susto:25', -.5, 3.0), L('susto:-25', .55, 3.0)], {})]
# ================= 4
P['04_0'] = [
 ('', 'pasillo', 'pm', 0, [L('habla:-25', 0, 3.4)], dict(barre0=1)),
 ("J'en suis sûre", 'pasillo', 'pp', 0, [L('hablados:0', 0, 3.3)], {}),
 ('Enfin… je crois', 'pasillo', 'pp', 0, [L('piensa:-25', 0, 3.3)], {}),
 ('Elle écrit', 'pasillo', 'pg', None, [], dict(obj=[G('palma', .95, (.46, .56)), O('feutre', xy=(.72, .30), xy2=(.58, .44), dt=1.0, tam=.6, rot=38)], z=1.5)),
 ('Au cas où', 'pasillo', 'pd', [0, 1], [H('quieto:25', -.6, 3.4), L('muestra:-25', .6, 3.4)], {})]
P['04_1'] = [
 ('', 'pasillo', 'pg', None, [H('camina:25', .6, 4.0, vx=.4), L('mira:0', 2.0, 4.1)], dict(cam='lado')),
 ('Le numéro vingt', 'casier', 'pg', None, [], dict(cam='in')),
 ('Lina tire la porte', 'casier', 'pm', 0, [L('jarras:-25', .8, 3.0)], dict(tiembla=14, tt=.4)),
 ("À l'intérieur", 'casier', 'pg', None, [], dict(z=1.3, obj=[G('basket', .42, (.5, .55))])),
 ('un sandwich', 'casier', 'pg', None, [], dict(z=1.3, obj=[G('sandwich', .40)], cam='golpe', tc=.1)),
 ('et un cahier', 'casier', 'pm', 0, [H('sostiene:15', 0, 3.0)], dict(obj=[O('cuad5', en=(0, 'mR'), d=(.16, .06), tam=.42)]))]
P['04_2'] = [
 ('', 'casier', 'pg', None, [], dict(obj=[G('cuad1', .96)], cam='fijo')),
 ('Sur la deuxième', 'casier', 'pg', None, [], dict(obj=[G('cuad2', .96)], fx=['flash'], cam='fijo')),
 ('Sur la troisième', 'casier', 'pg', None, [], dict(obj=[G('cuad3', .96)], fx=['flash'], cam='fijo')),
 ('Et sur la dernière', 'pasillo', 'pd', [0, 1], [H('sostiene:15', -.5, 3.3), L('piensa:-25', .6, 3.4)], dict(obj=[O('cuad5', en=(0, 'mR'), d=(.16, .06), tam=.42)])),
 ("Si quelqu'un lit", 'casier', 'pg', None, [], dict(obj=[G('cuad4', 1.02)], fx=['noche'], cam='in'))]
P['04_3'] = [
 ('', 'pasillo', 'pm', 0, [L('sostiene:15', 0, 3.3)], dict(obj=[O('cuad5', en=(0, 'mR'), d=(.16, .06), tam=.42)])),
 ('Elle retourne', 'casier', 'pg', None, [], dict(obj=[G('cuad5', .92, vrot=0, osc=6)], cam='golpe', tc=.2)),
 ('Ne gagnez p… quoi', 'pasillo', 'pp', 0, [L('hablados:0', 0, 3.3)], {}),
 ('Tu avales', 'pasillo', 'pp', 0, [H('susto:0', 0, 3.2)], {}),
 ('Ne gagnez pas de poids', 'pasillo', 'pm', 0, [H('hablados:25', 0, 3.2)], {}),
 ('Lina te regarde', 'pasillo', 'pm', 0, [L('serio:-25', 0, 3.4)], dict(cam='in')),
 ('Très longtemps', 'pasillo', 'px', 0, [L('serio:0', 0, 3.2)], dict(cam='in'))]
# ================= 5
P['05_0'] = [
 ('', 'dormitorio', 'pe', 0, [H('piensa:20', 0, 3.7)], dict(barre0=1)),
 ('Tu vas courir', 'patio', 'pe', 1, [A('max', f'corre:{D}', .9, 3.7), H(f'trota:{D}', -.5, 3.6), A('gente4', f'trota:{D}', -1.9, 4.2)], dict(vel=3)),
 ("Deuxième, c'est très", 'dormitorio', 'pm', 0, [H('hablados:25', 0, 3.3)], {}),
 ('Il y a une médaille', 'dormitorio', 'pg', None, [], dict(obj=[G('mednada', .78, (.5, .5), osc=7)], fx=['rad'])),
 ('et surtout', 'dormitorio', 'pp', 0, [H('quieto:25', 0, 3.1)], dict(cam='golpe', tc=.4))]
P['05_1'] = [
 ('', 'salon', 'pm', 0, [A('maman', 'muestra:25', 0, 3.4)], dict(obj=[O('plato', en=(0, 'mR'), d=(0, .12), tam=.30)], barre0=1)),
 ("Tu manques de t'étouffer", 'salon', 'pp', 0, [H('susto:0', 0, 3.2)], dict(tiembla=7, cam='golpe', tc=.1)),
 ('Deuxième, maman', 'salon', 'pd', [0, 1], [A('maman', 'quieto:25', -.75, 3.6), H('hablados:-25', .75, 3.4)], {}),
 ('Elle rit', 'salon', 'pd', [0, 1], [A('maman', 'risa:25', -.7, 3.6), A('papa', 'risa:-25', .7, 3.6)], {}),
 ('Le chat, lui', 'salon', 'pg', None, [], dict(obj=[O('gato', xy=(.5, .60), tam=.80, pop=0, quieto=1)], z=1.3, cam='in')),
 ('Le chat a tout', 'salon', 'pg', None, [], dict(obj=[O('gato2', xy=(.5, .62), tam=1.1, pop=0, quieto=1, luego=[(.7, 'gato')])], z=1.7, cam='in'))]
P['05_2'] = [
 ('', 'cama', 'pe', 0, [H('quieto:25', 0, 3.4)], dict(fx=['noche'], barre0=1)),
 ('Tu lèves un bras', 'cama', 'pm', 0, [H('lento:25', 0, 3.2, rit=.4)], dict(fx=['noche'])),
 ('Tu bâilles', 'cama', 'pp', 0, [H('bosteza:0', 0, 3.1, rit=.7)], dict(fx=['noche'])),
 ('Tu éteins la lampe', 'dormitorio', 'pe', 0, [H(f'corre:{I}', 1.8, 3.6, vx=-5, estela=-1)], dict(fx=['vel:0:.8', 'flash:.2', 'noche:.5'])),
 ("Ce n'est pas gagné", 'cama', 'pp', 0, [H('serio:0', 0, 3.1)], dict(fx=['noche'])),
 ("C'est justement", 'cama', 'pm', 0, [H('triste:0', 0, 3.2)], dict(fx=['noche'], cam='out'))]
# ================= 6
P['06_0'] = [
 ('', 'patio', 'pg', None, gente(5.6, 6, -3.4, 1.3, 'fiesta:0'), dict(barre0=1, fx=['confeti'])),
 ('Les fanions claquent', 'patio', 'pd', [0, 1], [A('papa', 'muestra:25', -.7, 3.8), A('maman', 'aplaude:-25', .7, 3.8)]+gente(6.6, 4, -2.6, 1.7), {}),
 ('Sur la ligne', 'salida', 'pd', [0, 1], [A('max', 'jarras:15', -.7, 3.5), H('quieto:-25', .7, 3.5)], {}),
 ("Max a perdu", 'salida', 'pm', 0, [A('max', 'enojo:15', 0, 3.4)], {}),
 ('Mais il ne sait plus', 'salida', 'pp', 0, [A('max', 'piensa:15', 0, 3.3)], dict(cam='golpe', tc=.3))]
P['06_1'] = [
 ('', 'salida', 'pm', 0, [A('max', 'enojo:15', 0, 3.4)], dict(cam='golpe', tc=.1)),
 ("Tu lui réponds", 'salida', 'pp', 0, [H('habla:-25', 0, 3.2)], {}),
 ('Il fronce', 'salida', 'px', 0, [A('max', 'cruza:15', 0, 3.3)], {})]
P['06_2'] = [
 ('', 'patio', 'pe', 1, [A('max', f'corre:{D}', 1.3, 3.8), H(f'trota:{D}', -.2, 3.5), A('gente0', f'corre:{D}', -1.5, 4.3), A('gente4', f'corre:{D}', .4, 4.9)], dict(vel=4, barre0=1)),
 ('Max est devant', 'patio2', 'pm', 0, [H('correh:25', 0, 3.3)], dict(vel=2)),
 ('Et puis Max se retourne', 'patio', 'pm', 0, [A('max', f'corre:{I}', 0, 3.5)], dict(vel=5)),
 ('Il ne voit pas', 'patio', 'pg', None, [A('max', f'corre:{D}', -3.4, 4.0, vx=1.7)], dict(obj=[O('banana', w=(.9, 3.6, 0), tam=.32)], z=1.35)),
 ('Je te jure', 'patio', 'pg', None, [], dict(obj=[G('banana', .55, (.5, .6))], z=1.8, fx=['rad'], cam='golpe', tc=.2))]
P['06_3'] = [
 ('', 'patio', 'pe', 0, [A('max', 'salto:15', 0, 3.7, vuela=1, vrot=260, ts=.0)], dict(fx=['rad'], tiembla=10, tt=0)),
 ('Tu te dis', 'patio2', 'pp', 0, [H('susto:0', 0, 3.2)], dict(cam='golpe', tc=.1)),
 ('Tu accélères', 'patio', 'pe', 0, [H(f'corre:{D}', 0, 3.4, estela=1)], dict(vel=5, fx=['vel'])),
 ('Presque rien', 'patio', 'pm', 0, [H(f'corre:{D}', 0, 3.2, estela=1)], dict(vel=14, fx=['vel'], tiembla=14)),
 ('Tu attrapes Max', 'patio3', 'pd', [0, 1], [H('sostiene:15', -.45, 3.5), A('max', 'susto:-25', .5, 3.5)], {}),
 ('tu souris', 'patio3', 'pm', 0, [H('quieto:25', 0, 3.3)], {}),
 ("C'est doux", 'meta', 'pm', 0, [H('manos:-15', 0, 3.2)], dict(obj=[O('cinta', en=(0, 'pecho'), d=(0, -.10), tam=.17)], cam='in')),
 ("C'est le ruban", 'meta', 'pe', 0, [H('susto:0', 0, 3.4)], dict(obj=[O('cinta', en=(0, 'pecho'), d=(0, -.10), tam=.17)], cam='golpe', tc=.3, fx=['flash:.3']))]
P['06_4'] = [
 ('', 'patio3', 'pd', [1, 2], gente(4.0, 5, -2.2, 1.1), dict(fx=['confeti'], cam='golpe', tc=.05, tiembla=6)),
 ('Non. Non', 'patio', 'pp', 0, [H('susto:0', 0, 3.2)]+gente(6.4), dict(fx=['confeti'], cam='golpe', tc=.6)),
 ('Tu baisses', 'patio', 'pm', 0, [H('manos:-15', 0, 3.2)]+gente(6.4), dict(fx=['confeti'])),
 ('Le bout de tes doigts brille', 'patio', 'pm', 0, [H('manos:-15', 0, 3.2, borra=(.1, -.02, .03, 1.4), chispa=1)]+gente(6.4), {}),
 ('Et puis, le bout', 'patio', 'pp', 0, [H('manosusto:-15', 0, 3.2, borra=(0, .04, .15, 1.4), chispa=1)], dict(oy=.12))]
# ================= 7
B1 = dict(borra=(0, .13, .15, 1), donde=('mL', 'mR'))
P['07_0'] = [
 ('', 'patio', 'pd', [0, 1], [H('triste:25', -.6, 3.4, **B1), A('directeur', 'aplaude:-25', .75, 3.7)]+gente(6.4), dict(obj=[O('medalla', en=(0, 'pecho'), d=(0, -.08), tam=.36)], fx=['confeti'], barre0=1)),
 ('à notre grand champion', 'patio', 'pm', 0, [A('directeur', 'hablados:-25', 0, 3.6)], {}),
 ('Il regarde sa fiche', 'patio', 'pm', 0, [A('directeur', 'sostiene:15', 0, 3.6)], dict(obj=[O('ficha', en=(0, 'mR'), d=(.16, .04), tam=.40)])),
 ('La fiche est blanche', 'patio', 'pg', None, [], dict(obj=[G('ficha', .9)], z=1.6, cam='golpe', tc=.1)),
 ('Bravo à toi', 'patio', 'pm', 0, [A('directeur', 'fiesta:0', 0, 3.7)], {})]
P['07_1'] = [
 ('', 'patio3', 'pe', 0, [H(f'correfeliz:{D}', -1.2, 3.5, vx=.7)], dict(barre0=1)),
 ('Elle applaudit', 'patio3', 'pm', 0, [A('maman', 'aplaude:-25', 0, 3.6)], {}),
 ('Tu as bien couru', 'patio3', 'pd', [0, 1], [H('quieto:25', -.65, 3.4), A('maman', 'habla:-25', .7, 3.6)], {}),
 ('Tu ris', 'patio3', 'pp', 0, [H('risa:0', 0, 3.2)], {}),
 ('Elle ne rit pas', 'patio3', 'pp', 0, [A('maman', 'serio:-25', 0, 3.5)], dict(cam='in')),
 ('Elle te cherche', 'patio3', 'pd', [0, 1], [H('triste:25', -.65, 3.4), A('maman', 'mira:0', .7, 3.6)]+gente(6.6, 5, -3, 1.4, 'quieto:0'), dict(cam='out'))]
P['07_2'] = [
 ('', 'salon', 'pg', None, [H('triste:0', -1.9, 3.8)], dict(obj=[O('plato', w=(-.35+.5*i, 6.6, .74), tam=.16, sombra=0) for i in range(3)], barre0=1)),
 ('Avant, il y en avait', 'salon', 'pp', 0, [H('susto:0', 0, 3.2)], {}),
 ('Sur la photo', 'foto', 'pg', None, [], dict(obj=[O('fotofam', xy=(.5, .5), tam=.84, pop=0, quieto=1)], cam='in')),
 ("Mais il n'y a personne", 'foto', 'pg', None, [], dict(obj=[O('fotofam', xy=(.32, .56), tam=1.35, pop=0, quieto=1)], cam='in', fx=['noche'])),
 ('Et le chat', 'salon', 'pg', None, [], dict(obj=[O('gato3', xy=(.5, .60), tam=.9, pop=0, quieto=1)], z=1.5, cam='in')),
 ('Il est désolé', 'salon', 'pd', None, [H('triste:-25', .8, 3.6)], dict(obj=[O('gato3', w=(-.4, 3.5, 0), tam=.62)], z=1.5))]
# ================= 8
P['08_0'] = [
 ('', 'casa_lina', 'pe', 0, [H(f'corresusto:{D}', -2.6, 4.0, vx=2.2, estela=1)], dict(fx=['vel:0:.9'], barre0=1)),
 ('Bonjour', 'puerta', 'pm', 0, [L('habla:-25', 0, 4.4)], {}),
 ("Ton cœur s'arrête", 'puerta', 'px', 0, [H('susto:0', 0, 3.1)], dict(cam='golpe', tc=.1)),
 ('Et puis elle regarde', 'puerta', 'pm', 0, [L('manos:-15', 0, 4.2)], {}),
 ('Au feutre', 'puerta', 'pg', None, [], dict(obj=[G('palma2', 1.02, (.5, .56))], z=1.6, cam='in')),
 ('Hier soir', 'puerta', 'pd', [0, 1], [H('quieto:25', -.65, 3.4, **B1), L('susto:-25', .6, 3.5)], {})]
P['08_1'] = [
 ('', 'puerta', 'pp', 0, [L('susto:0', 0, 3.4)], dict(cam='golpe', tc=.3)),
 ('Tu as gagné', 'puerta', 'pm', 0, [L('enojo:-25', 0, 3.4)], {}),
 ('Tu lui montres', 'cuarto_lina', 'pm', 0, [H('manosusto:-15', 0, 3.2, borra=(0, .12, .15, 1), chispa=1)], {}),
 ("Les mains, il n'y en", 'cuarto_lina', 'pd', [0, 1], [H('manosusto:-15', -.6, 3.4, borra=(0, .15, .2, 1), chispa=1), L('susto:-25', .7, 3.5)], {})]
P['08_2'] = [
 ('', 'cuarto_lina', 'pe', 0, [L('camina:55', -1.2, 3.9, vx=1.0)], {}),
 ('Tu tournes autour', 'cuarto_lina', 'pg', None, [H(f'corre:{D}', 0, 4, ruta=[(0, -1.6, 4), (.7, 1.6, 4), (.72, 1.6, 6.4), (1.2, -1.6, 6.4), (1.22, -1.6, 4), (1.7, 1.6, 4), (1.72, 1.6, 6.4), (2.1, -1.6, 6.4), (2.12, -1.6, 4), (2.6, 1.6, 4)], estela=1, borra=(0, .18, .0, 2.5)), L('mira:0', 0, 5.2)], dict(fx=['vel'])),
 ('Et là, Lina crie', 'cuarto_lina', 'pm', 0, [L('senala:-25', .1, 3.4)], dict(cam='golpe', tc=.2)),
 ('Un doigt', 'cuarto_lina', 'pm', 0, [H('correh:15', 0, 3.3, borra=(0, .16, -.12, 1.8), chispa=1)], dict(vel=2)),
 ('Tes mains reviennent', 'cuarto_lina', 'pe', 0, [H('fiesta:0', 0, 3.5)], dict(fx=['luz', 'rad:0:.8'])),
 ("Tu t'arrêtes", 'cuarto_lina', 'pm', 0, [H('manos:-15', 0, 3.3, luego=[(.9, 'manosusto:-15')], borra=(.8, -.05, .19, .7), chispa=1)], {})]
P['08_3'] = [
 ('', 'cuarto_lina2', 'pm', 0, [L('jarras:-25', 0, 3.4, luego=[(1.0, 'habla:-25')])], {}),
 ('Tant que tu cours', 'cuarto_lina', 'pe', 0, [H(f'corre:{D}', 0, 3.6)], dict(vel=2.4, fx=['vel'])),
 ('Tu réfléchis', 'cuarto_lina', 'pm', 0, [H('piensa:20', 0, 3.3, **B1)], {}),
 ('Et pour dormir', 'cuarto_lina2', 'pd', [0, 1], [H('habla:20', -.65, 3.4, **B1), L('serio:-25', .65, 3.4)], {}),
 ('Et pour aller', 'cuarto_lina', 'pp', 0, [H('hablados:25', 0, 3.2)], {}),
 ('Lina ne répond vraiment', 'cuarto_lina2', 'px', 0, [L('serio:0', 0, 3.2)], dict(cam='in'))]
# ================= 9
P['09_0'] = [
 ('', 'calle', 'pe', 0, [H(f'corre:{D}', 0, 3.4)], dict(vel=4, fx=['vel'], barre0=1)),
 ('Tu manges en courant', 'salon', 'pm', 0, [H(f'comecorre:{D}', 0, 3.3)], dict(vel=2, obj=[O('plato', en=(0, 'mR'), d=(.12, .02), tam=.26)])),
 ('La soupe', 'salon', 'pp', 0, [H('susto:0', 0, 3.2)], dict(obj=[O('purin', xy=(.5, .34), tam=.55, t0=.25, quieto=1)], tiembla=12, tt=.25)),
 ('Tu te brosses', 'calle', 'pm', 0, [H(f'comecorre:{D}', 0, 3.3)], dict(vel=3, obj=[O('cepillo', en=(0, 'mR'), d=(.06, .16), tam=.36, rot=60, osc=14)])),
 ('et il y a du dentifrice', 'calle', 'pg', None, [H(f'corre:{D}', -4, 4.4, vx=6, estela=1)], dict(obj=[O('purin', xy=(.2+.3*i, .42+.1*(i % 2)), tam=.20, t0=.3+.35*i, quieto=1) for i in range(3)]))]
P['09_1'] = [
 ('', 'dormitorio', 'pm', 0, [H(f'comecorre:{D}', 0, 3.3)], dict(vel=2, obj=[O('cuad5', en=(0, 'mR'), d=(.18, .06), tam=.42)])),
 ('En histoire', 'dormitorio', 'pg', None, [], dict(obj=[O('cuad5', xy=(.5, .5), tam=.92, osc=10, pop=0), ], vel=6, fx=['vel'], cam='golpe', tc=.8)),
 ('Tu dors en courant', 'recreo3', 'pe', 0, [H(f'corre:{D}', 0, 3.7, luego=[(0, f'duermecorre:{D}')])], dict(vel=2.2, obj=[O('cuerda', en=(0, 'pecho'), d=(-.85, 0), tam=.12)], fx=['noche'])),
 ('Le matin', 'recreo2', 'pg', None, [H('bosteza:0', .9, 4.2)], dict(fx=['alba'])),
 ('Le jardinier pleure', 'recreo2', 'pm', 0, [A('gardien', 'triste:0', 0, 3.6)], dict(obj=[O('gota', en=(0, 'cab'), d=(.12, -.10), tam=.12), O('gota', en=(0, 'cab'), d=(-.12, -.16), tam=.10)]))]
P['09_2'] = [
 ('', 'calle', 'pe', 0, [H(f'trota:{D}', 0, 3.4)], dict(vel=2.2, tiembla=3)),
 ('Tu ralentis', 'calle', 'pm', 0, [H(f'corresusto:{D}', 0, 3.3, borra=(.4, -.05, .28, 1.2), chispa=1)], dict(vel=1.6)),
 ('Lina court à côté', 'calle', 'pd', [0, 1], [H(f'corre:{D}', -.8, 3.3), L(f'correh:{D}', .7, 4.0, y=.16)], dict(vel=3.4, obj=[O('bici', tras=1, w=(.7, 4.0, .02), tam=1.05, pop=0)])),
 ("Dimanche, c'est la finale", 'estadio+pub', 'pg', None, [], dict(cam='in', barre0=1)),
 ('Il faut trouver', 'calle', 'pm', 0, [L(f'correh:{D}', 0, 3.5)], dict(vel=3.2)),
 ('Tous les autres', 'estadio', 'pg', None, [A(q, 'quieto:0', -2.2+1.1*i, 5.2, alfa=.42, parpadea=1) for i, q in enumerate(('theo', 'num', 'frere', 'gente3', 'gente6'))], dict(fx=['gris']))]
# ================= 10
P['10_0'] = [
 ('', 'oficina', 'pg', None, [A('rose', 'quieto:0', 0, 4.6)], dict(barre0=1, cam='in')),
 ('Elle a quatre-vingt', 'mesa', 'pm', 0, [A('rose', 'habla:15', 0, 3.4)], {}),
 ('et elle tient le chrono', 'mesa', 'pm', 0, [A('rose', 'muestra:15', 0, 3.4)], dict(obj=[O('cronov', en=(0, 'mR'), d=(0, .16), tam=.34)])),
 ('Tu tournes autour', 'oficina', 'pg', None, [A('rose', 'quieto:0', 0, 4.8), H(f'corre:{D}', 0, 4, ruta=[(0, -1.7, 4), (.7, 1.7, 4), (.72, 1.7, 6.0), (1.2, -1.7, 6.0), (1.22, -1.7, 4), (1.8, 1.7, 4), (1.82, 1.7, 6), (2.3, -1.7, 6), (2.32, -1.7, 4), (2.9, 1.7, 4)], estela=1)], dict(fx=['vel'])),
 ('Son thé tourne', 'mesa', 'pg', None, [], dict(obj=[G('taza', .62, (.5, .66), osc=5)], z=1.4))]
P['10_1'] = [
 ('', 'mesa', 'pp', 0, [A('rose', 'triste:0', 0, 3.4)], {}),
 ('Elle ouvre un tiroir', 'cajones', 'pm', 0, [A('rose', 'sostiene:15', .3, 3.3)], {}),
 ('Dedans, il y a', 'cajones', 'pg', None, [], dict(obj=[O('mednada', xy=(.20+.15*i, .42+.14*(i % 2)), tam=.46, t0=.02+.12*i, osc=8) for i in range(5)], fx=['noche'], z=1.4)),
 ("Le premier, c'était", 'mesa', 'pm', 0, [A('rose', 'habla:15', 0, 3.4)], {}),
 ('Il voulait tellement', 'patio', 'pe', 0, [A('frere', f'corre:{D}', 0, 3.4, estela=1)], dict(vel=5, fx=['vel', 'gris'])),
 ("qu'il est arrivé", 'patio', 'pm', 0, [A('frere', 'fiesta:0', 0, 3.3, alfa=1, alfa2=.0, ta=.5, da=1.1)], dict(fx=['gris', 'flash:.5']))]
P['10_2'] = [
 ('', 'mesa', 'pd', [0, 1], [L('sostiene:15', -.65, 3.4), A('rose', 'quieto:-15', .7, 3.5)], dict(obj=[O('cuad5', en=(0, 'mR'), d=(.14, .04), tam=.34)])),
 ('Madame Rose pose', 'mesa', 'pg', None, [], dict(obj=[G('cronov', .72)], z=1.5, cam='golpe', tc=.2)),
 ('Vous, vous vivez', 'mesa', 'pm', 0, [A('rose', 'hablados:0', 0, 3.4)], {}),
 ('Eux, ils vivent', 'pista_larga', 'pe', 0, [A('theo', f'corre:{D}', .7, 3.7, alfa=.45, parpadea=1), A('num', f'corre:{D}', -.8, 4.2, alfa=.45, parpadea=1)], dict(fx=['gris'], vel=2)),
 ('Ils sont là', 'mesa', 'pp', 0, [A('rose', 'senala:-25', 0, 3.4)], {}),
 ('Mais quand vous', 'oficina', 'pg', None, [A('frere', 'quieto:0', 0, 4.2, alfa=.5, alfa2=0, ta=.6, da=.6)], dict(cam='in'))]
P['10_3'] = [
 ('', 'oficina', 'pg', None, [], dict(z=1.35, cam='in')),
 ('Il y a une deuxième', 'mesa', 'pg', None, [], dict(obj=[O('taza', xy=(.5, .66), tam=.60, pop=0)], z=1.4, cam='in')),
 ('Elle est encore', 'mesa', 'pd', [0, 1], [H('piensa:20', -.6, 3.3), L('susto:-25', .65, 3.4)], {}),
 ('Et tout doucement', 'mesa', 'pg', None, [], dict(obj=[O('taza', xy=(.5, .60), tam=.85, pop=0, osc=5)], z=1.7, cam='in', fx=['noche']))]
# ================= 11
P['11_0'] = [
 ('', 'oficina', 'pm', 0, [H('correh:25', 0, 3.3)], dict(vel=1.6)),
 ('Madame Rose te regarde', 'mesa', 'pm', 0, [A('rose', 'mira:0', 0, 3.4)], {}),
 ("Personne n'a jamais", 'mesa', 'pp', 0, [A('rose', 'habla:15', 0, 3.4)], {}),
 ('Lina lève le doigt', 'mesa', 'pm', 0, [L('senala:-25', .1, 3.4)], dict(cam='golpe', tc=.2))]
P['11_1'] = [
 ('', 'estadio', 'pg', None, [H('trota:25', -.6, 5.0), L('quieto:-25', 1.2, 5.0)], dict(fx=['alba'], barre0=1, cam='in')),
 ('Lina tient le chrono', 'pista_larga', 'pm', 0, [L('sostiene:15', 0, 3.3)], dict(fx=['alba'], obj=[O('cronov', en=(0, 'mR'), d=(.10, .10), tam=.36)])),
 ('Un tour pour', 'estadio', 'pm', 0, [L('hablados:-25', 0, 3.3)], dict(fx=['alba'])),
 ('et au troisième', 'pista_larga', 'pp', 0, [H('susto:0', 0, 3.2)], dict(fx=['alba'], cam='golpe', tc=.7)),
 ("C'est nul", 'estadio', 'pd', [0, 1], [H('serio:25', -.65, 3.4), L('triste:-25', .65, 3.4)], dict(fx=['alba'])),
 ('Mais elle a', 'estadio', 'pp', 0, [L('triste:0', 0, 3.3)], dict(fx=['alba'], obj=[O('gota', en=(0, 'cab'), d=(.13, -.10), tam=.09)]))]
P['11_2'] = [
 ('', 'estadio', 'pe', 0, [H(f'corre:{D}', 0, 3.5, estela=1)], dict(vel=5, fx=['alba', 'vel'])),
 ('Deuxième tour', 'estadio', 'pm', 0, [H(f'corre:{D}', 0, 3.3, estela=1)], dict(vel=11, fx=['acuarela', 'vel'], tiembla=6)),
 ('Troisième tour', 'pista_larga', 'pm', 0, [H('corre:25', 0, 3.2, estela=1)], dict(vel=16, fx=['acuarela', 'rad'], tiembla=14, cam='golpe', tc=.1)),
 ('Tu entends', 'estadio', 'pg', None, [], dict(fx=['flash', 'flash:.35', 'gris'])),
 ('Et puis, plus rien', 'estadio', 'pe', 0, [H('mira:0', 0, 4.4)], dict(fx=['gris'], cam='out'))]
P['11_3'] = [
 ('', 'pista_larga', 'pe', 0, [H('quieto:25', 0, 3.6)], dict(fx=['gris', 'lluvia'])),
 ('Lina est là', 'estadio', 'pd', [0, 1], [H('piensa:20', -.7, 3.4), L('sostiene:15', .7, 3.4, rit=0, gris=1)], dict(fx=['gris', 'lluvia'], obj=[O('cronov', en=(1, 'mR'), d=(.10, .10), tam=.34)])),
 ('Une goutte de pluie', 'estadio', 'pp', 0, [L('sostiene:15', 0, 3.3, rit=0, gris=1)], dict(fx=['gris', 'lluvia'], obj=[O('gota', en=(0, 'cab'), d=(.30, .02), tam=.16)])),
 ('Et derrière toi', 'estadio', 'pp', 0, [H('susto:0', 0, 3.2)], dict(fx=['gris', 'lluvia'], cam='golpe', tc=.7)),
 ('Salut', 'estadio', 'pm', 0, [A('theo', 'habla:-25', 0, 3.4)], dict(fx=['gris'])),
 ("T'aurais pas", 'estadio', 'pd', [0, 1], [H('quieto:25', -.7, 3.4), A('theo', 'hablados:-25', .7, 3.5)], dict(fx=['gris'], obj=[G('sandwich', .28, (.86, .22), t0=.4)]))]
# ================= 12
TD = [A('num', 'quieto:0', -2.0, 5.0), A('frere', 'quieto:0', -.9, 4.7), A('gente6', 'serio:0', .3, 5.2), A('gente1', 'triste:0', 1.5, 4.9), A('gente5', 'serio:0', 2.6, 5.3)]
P['12_0'] = [
 ('', 'estadio', 'pe', 0, [A('theo', 'jarras:-25', 0, 3.6)], dict(fx=['gris'])),
 ('Une seule basket', 'estadio', 'pg', None, [], dict(obj=[G('basket', .5, (.5, .58))], fx=['gris'], z=1.4)),
 ('Et derrière lui', 'gradas+gan', 'pg', None, [], dict(fx=['gris'], cam='out')),
 ('Un garçon en short', 'estadio', 'pm', 0, [A('frere', 'quieto:0', 0, 3.3)], dict(fx=['gris'])),
 ('Une fille avec', 'estadio', 'pm', 0, [A('num', 'cruza:-25', 0, 3.4)], dict(fx=['gris'])),
 ('Tous avec la même tête', 'estadio', 'pg', None, TD, dict(fx=['gris'], z=1.3, cam='lado'))]
P['12_1'] = [
 ('', 'estadio', 'pm', 0, [A('theo', 'habla:-25', 0, 3.4)], dict(fx=['gris'])),
 ('Premiers à la cantine', 'cantina', 'pg', None, [A('theo', 'quieto:0', 0, 5.0)], dict(fx=['gris'], cam='out')),
 ("Mais il n'y a jamais", 'cantina', 'pm', 0, [A('theo', 'triste:0', 0, 3.6)], dict(fx=['gris'])),
 ('Au début', 'estadio', 'pp', 0, [A('theo', 'hablados:-25', 0, 3.3)], dict(fx=['gris'])),
 ('Au bout de dix', 'calle', 'pg', None, [A('theo', 'hablados:25', 1.9, 4.9)], dict(fx=['gris'], z=1.35, ox=0))]
P['12_2'] = [
 ('', 'estadio', 'pm', 0, [H('hablados:25', 0, 3.3)], dict(fx=['gris'], cam='golpe', tc=.6)),
 ('Tu prends Théo', 'estadio', 'pd', [0, 1], [A('theo', f'corresusto:{D}', -.6, 3.6), H(f'corre:{D}', .6, 3.4)], dict(fx=['gris', 'vel'], vel=5)),
 ("Il s'efface", 'estadio', 'pd', [0, 1], [A('theo', f'corresusto:{D}', -.6, 3.6, borra=(0, -.1, 1.7, 1.2), donde=('mR',), chispa=1), H(f'corresusto:{D}', .6, 3.4)], dict(fx=['gris', 'vel'], vel=7)),
 ('Tu recommences', 'pista_larga', 'pm', 0, [H('corre:25', 0, 3.3, estela=1)], dict(fx=['gris', 'rad'], vel=9, tiembla=8)),
 ('Rien à faire', 'estadio', 'pe', 0, [H('triste:0', 0, 3.6)], dict(fx=['gris'], cam='out')),
 ('Un petit garçon', 'estadio', 'pe', 0, [A('frere', 'camina:15', 0, 3.9, vz=-.2)], dict(fx=['gris'])),
 ("C'est le frère", 'estadio', 'pm', 0, [A('frere', 'quieto:15', 0, 3.2)], dict(fx=['gris']))]
P['12_3'] = [
 ('', 'estadio', 'pm', 0, [A('frere', 'habla:15', 0, 3.2)], dict(fx=['gris'])),
 ('On est ici', 'estadio', 'pp', 0, [A('frere', 'hablados:15', 0, 3.2)], dict(fx=['gris'])),
 ('Il faudrait une course', 'estadio', 'pd', [0, 1], [H('quieto:25', -.65, 3.4), A('frere', 'habla:-25', .65, 3.4)], dict(fx=['gris'])),
 ('Une course sans gagnant ?', 'estadio', 'pp', 0, [H('piensa:20', 0, 3.2)], dict(fx=['gris'])),
 ('Tout le monde se tait', 'estadio', 'pg', None, TD, dict(fx=['gris'], z=1.3, cam='lado-')),
 ('Et toi, tu penses', 'estadio', 'pp', 0, [H('piensa:20', -.25, 3.2)], dict(fx=['gris'], obj=[G('banana', .34, (.80, .30), t0=.7)], ox=.05)),
 ('et tu te mets', 'estadio', 'px', 0, [H('quieto:25', 0, 3.2)], dict(cam='in'))]
# ================= 13
C5 = [A('gente%d' % (i % 8), 'jarras:0' if i % 2 else 'serio:0', -3.15+.9*i, 5.0+.12*(i % 2)) for i in range(8)]
P['13_0'] = [
 ('', 'estadio+pub', 'pg', None, [], dict(barre0=1, cam='out', fx=['confeti'])),
 ('Il y a des caméras', 'gradas+pub', 'pg', None, [], dict(cam='lado', fx=['confeti'])),
 ('et un monsieur', 'gradas+pub', 'pm', 0, [A('speaker', 'enojo:15', 0, 3.4)], dict(obj=[O('micro', en=(0, 'mL'), d=(0, .10), tam=.34)], cam='golpe', tc=.6, tiembla=4)),
 ('Tu trottines', 'estadio+pub', 'pe', 0, [H('trota:25', 0, 3.6)], {}),
 ("Tu n'as plus de genoux", 'estadio+pub', 'pm', 0, [H('correh:25', 0, 3.3)], {}),
 ('Enfin, non', 'estadio+pub', 'pe', 0, [H('trota:25', 0, 3.5, borra=(0, .1, .24, 1), chispa=1)], dict(cam='golpe', tc=.1))]
P['13_1'] = [
 ('', 'estadio+pub', 'pg', None, C5, dict(cam='lado', z=1.15)),
 ('Les plus rapides', 'estadio+pub', 'pd', [2, 3], C5, dict(cam='lado-')),
 ('Et Max, qualifié', 'gradas+pub', 'pm', 0, [A('max', 'jarras:15', 0, 3.4)], {}),
 ('Lina passe devant', 'estadio+pub', 'pd', [0, 1], [L('habla:25', -.55, 3.4), A('gente2', 'risa:-25', .6, 3.5)], {}),
 ('Le deuxième aussi', 'estadio+pub', 'pd', [0, 1], [L('habla:25', -.55, 3.4), A('gente5', 'risa:-25', .6, 3.5)], {}),
 ('Le troisième regarde', 'estadio+pub', 'pd', [0, 1], [A('gente0', 'triste:0', -.65, 3.5), H('trota:25', .7, 3.5, borra=(0, .2, .24, 1), chispa=1)], {}),
 ('Il ne rigole plus', 'estadio+pub', 'px', 0, [A('gente0', 'susto:0', 0, 3.3)], dict(cam='golpe', tc=.1))]
P['13_2'] = [
 ('', 'gradas+pub', 'pm', 0, [A('max', 'enojo:15', 0, 3.4)], dict(cam='golpe', tc=.1)),
 ('Tu lui réponds', 'estadio+pub', 'pd', [0, 1], [A('max', 'cruza:15', -.7, 3.5), H('habla:-25', .7, 3.4)], {}),
 ('Il ouvre la bouche', 'gradas+pub', 'pp', 0, [A('max', 'hablados:15', 0, 3.3, luego=[(.8, 'serio:0')])], {}),
 ('Ses yeux se remplissent', 'gradas+pub', 'px', 0, [A('max', 'triste:0', 0, 3.3)], dict(obj=[O('gota', en=(0, 'cab'), d=(.12, -.10), tam=.08)], cam='in')),
 ("C'était mon meilleur", 'patio', 'pd', [0, 1], [A('max', 'risa:25', -.65, 3.5), A('theo', 'risa:-25', .65, 3.5)], dict(fx=['luz', 'alba']))]
# ================= 14
def fila(c='corre', n=8, z=4.4, x0=-2.9, dx=.82, **k):
    Q = ['gente0', 'gente4', 'max', None, 'gente2', 'gente6', 'num', 'gente5']; return [(H if q is None else (lambda cc, xx, zz, q=q, **kk: A(q, cc, xx, zz, **kk)))(f'{c}:{D}' if ':' not in c else c, x0+dx*i, z-.22*(i % 3), **k) for i, q in enumerate(Q[:n])]
FT = fila('corre:15', dx=.78, x0=-2.75, z=4.6)
P['14_0'] = [
 ('', 'pista_larga+pub', 'pg', None, FT, dict(vel=1.6, fx=['rad:0:.6', 'flash'], barre0=1, tiembla=6, z=1.1)),
 ('Et pour la première', 'estadio+pub', 'pm', 0, [H('correh:25', 0, 3.3)], dict(vel=5)),
 ('La fille du couloir', 'estadio+pub', 'pd', [0, 1], [A('gente4', f'corresusto:{D}', -.6, 3.6), H(f'corre:{D}', .5, 3.4)], dict(vel=3.4)),
 ('Tu lui prends', 'estadio+pub', 'pd', [0, 1], [A('gente4', f'correfeliz:{D}', -.35, 3.6), H(f'correfeliz:{D}', .35, 3.4)], dict(vel=3.6)),
 ('Le garçon du couloir', 'estadio+pub', 'pe', 0, [A('gente2', f'corre:{D}', 0, 3.5, estela=1)], dict(vel=7, fx=['vel'])),
 ('Max le retient', 'estadio+pub', 'pd', [0, 1], [A('max', f'corre:{D}', -.45, 3.4), A('gente2', f'corresusto:{D}', .45, 3.6)], dict(vel=3.4, tiembla=8, tt=.2))]
T1 = dict(borra=(0, .30, .42, 2), chispa=1)
P['14_1'] = [
 ('', 'gradas+pub', 'pg', None, [], dict(cam='lado-')),
 ("ils s'attendent", 'gradas+pub', 'pm', 0, [A('speaker', 'enojo:15', 0, 3.4)], dict(obj=[O('micro', en=(0, 'mL'), d=(0, .10), tam=.34)], cam='golpe', tc=.1, tiembla=6)),
 ('Cinquante mètres', 'estadio+pub', 'pe', 0, [H(f'corre:{D}', 0, 3.4, borra=(0, .05, .36, 1.6), chispa=1)], dict(vel=5, fx=['vel'])),
 ('Trente mètres', 'estadio+pub', 'pm', 0, [H(f'corresusto:{D}', 0, 3.3, alfa=.72, parpadea=1, **T1)], dict(vel=5)),
 ('Ne ralentis pas', 'gradas+pub', 'pp', 0, [L('enojo:-25', 0, 3.4)], dict(cam='golpe', tc=.05)),
 ('Ne me lâche pas', 'estadio+pub', 'pd', [0, 1], [A('max', f'correh:{D}', -.45, 3.5), H(f'corresusto:{D}', .5, 3.4, alfa=.6, **T1)], dict(vel=5)),
 ('Il ne voit pas ta main', 'estadio+pub', 'pp', 0, [A('max', f'corre:{D}', -.1, 3.4), H(f'corresusto:{D}', .8, 3.4, alfa=.5, **T1)], dict(vel=5, cam='in'))]
P['14_2'] = [
 ('', 'estadio_meta+pub', 'pg', None, fila(), dict(vel=.0, z=1.15, fx=['vel'], tiembla=5)),
 ('Vous êtes sur', 'pista_larga+pub', 'pg', None, FT, dict(vel=1.2, z=1.15, cam='lado')),
 ('huit paires', 'estadio+pub', 'pe', 3, fila(z=3.9), dict(vel=5, oy=.16, z=1.3)),
 ('Le ruban touche', 'pista_atras+pub', 'pg', None, FT, dict(obj=[O('cinta', w=(-1.55+3.1*i, 3.6, .62), tam=.17, sombra=0, pop=0) for i in range(2)], z=1.25, fx=['flash:.5', 'rad'], cam='golpe', tc=.5)),
 ('Madame Rose appuie', 'gradas+pub', 'pm', 0, [A('rose', 'muestra:15', 0, 3.4)], dict(obj=[O('cronov', en=(0, 'mR'), d=(0, .16), tam=.34)])),
 ('Et pour la première', 'gradas+pub', 'pg', None, [], dict(obj=[G('cronov', .92)], z=1.4, cam='in'))]
P['14_3'] = [
 ('', 'estadio+pub', 'pg', None, [H('mira:0', 0, 4.0), A('max', 'mira:0', -1.0, 4.2)], dict(fx=['gris'], cam='in')),
 ("elle s'ouvre comme", 'estadio+pub', 'pg', None, [], dict(fx=['luz', 'rad'], cam='in')),
 ("D'abord, une basket", 'estadio+pub', 'pg', None, [], dict(obj=[O('basket', w=(0, 3.4, 0), tam=.42, cae=2.4)], z=1.4)),
 ('Et puis Théo', 'estadio+pub', 'pm', 0, [A('theo', 'susto:0', 0, 3.4, luego=[(.8, 'fiesta:0')], alfa=0, alfa2=1, da=.35)], dict(fx=['flash'])),
 ('Et puis la fille', 'estadio+pub', 'pm', 0, [A('num', 'fiesta:0', 0, 3.4, alfa=0, alfa2=1, da=.35)], dict(fx=['flash'])),
 ('Et puis dix', 'estadio+pub', 'pg', None, [A('gente%d' % (i % 8), ['fiesta:0', 'risa:0', 'salto:15'][i % 3], -3.4+.85*i, 4.6+.9*(i % 2), alfa=0, alfa2=1, ta=.12*i, da=.3) for i in range(9)], dict(fx=['confeti'], z=1.1)),
 ("en demandant s'il", 'estadio+pub', 'pd', [0, 1], [A('theo', 'hablados:25', -.65, 3.5), A('max', 'risa:-25', .65, 3.5)], dict(fx=['confeti']))]
# ================= 15
P['15_0'] = [
 ('', 'estadio+pub', 'pm', 0, [H('manos:-15', 0, 3.2, borra=(0, .22, -.12, .9), chispa=1)], dict(fx=['confeti'])),
 ('Tu les recomptes', 'estadio+pub', 'pp', 0, [H('fiesta:0', 0, 3.4)], dict(fx=['confeti'], cam='golpe', tc=.6)),
 ('Maman descend', 'gradas+pub', 'pe', 0, [A('maman', f'correfeliz:{D}', -1.6, 3.8, vx=.9)], {}),
 ('Ton vrai prénom', 'estadio+pub', 'pp', 0, [H('quieto:25', 0, 3.2)], {}),
 ('Elle te serre', 'estadio+pub', 'pd', [0, 1], [A('maman', 'abraza:25', -.28, 3.7), H('abraza:-25', .26, 3.5)], dict(fx=['luz'], cam='in')),
 ('Pour une fois', 'estadio+pub', 'pm', [0, 1], [A('maman', 'abraza:25', -.28, 3.7), H('abraza:-25', .26, 3.5)], dict(cam='in'))]
P['15_1'] = [
 ('', 'gradas', 'pd', [0, 1], [A('frere', 'camina:55', -1.2, 3.5, ruta=[(0, -1.5, 3.5), (1.8, -.6, 3.5), (9, -.6, 3.5)], luego=[(1.8, 'quieto:25')]), A('rose', 'quieto:-15', .6, 3.5)], {}),
 ('Il a neuf ans', 'gradas', 'pp', 0, [A('frere', 'quieto:25', 0, 3.2)], {}),
 ('Elle en a', 'gradas', 'pp', 0, [A('rose', 'quieto:-15', 0, 3.4)], {}),
 ('Tu es en retard', 'gradas', 'pm', 0, [A('rose', 'habla:-15', 0, 3.4)], {}),
 ('Il prend sa tasse', 'gradas', 'pd', [0, 1], [A('frere', 'muestra:25', -.6, 3.4), A('rose', 'risa:-15', .6, 3.5)], dict(obj=[O('taza', en=(0, 'mR'), d=(0, .10), tam=.20)], cam='in'))]
P['15_2'] = [
 ('', 'pasillo', 'pg', None, [H('quieto:-25', .2, 4.0), L('quieto:-25', 1.2, 4.1)], dict(barre0=1)),
 ('Il y a une grande photo', 'patio', 'pg', None, [A(q, 'fiesta:0', -3.1+.88*i, 4.6+.35*(i % 2)) for i, q in enumerate(('theo', 'num', 'max', 'heroe', 'lina', 'gente3', 'frere', 'gente5'))], dict(fx=['flash:.5', 'flash:1.1'], z=1.1)),
 ("Personne n'est sur", 'patio', 'pd', [0, 1], [H('risa:0', -.65, 3.5), A('max', 'risa:0', .65, 3.5)], {}),
 ('Le gardien les a brûlées', 'recreo', 'pm', 0, [A('gardien', 'habla:15', 0, 3.6)], dict(obj=[G('saucisse', .34, (.80, .30), t0=1.0)], cam='golpe', tc=1.0))]
P['15_3'] = [
 ('', 'calle', 'pe', 0, [H(f'corre:{D}', 0, 3.4, estela=1)], dict(vel=6, fx=['vel'])),
 ('Mais tu prends', 'calle', 'pg', None, [], dict(obj=[O('bus', w=(-3.4, 5.4, .05), vx=1.5, tam=2.1, pop=0)], cam='fijo')),
 ("Tu t'assieds", 'calle', 'pd', [0, 1], [H('quieto:25', -.55, 3.4), L('quieto:-25', .55, 3.4)], dict(vel=1.5)),
 ("C'est lent", 'calle', 'pp', 0, [H('quieto:0', 0, 3.2)], dict(vel=1.2)),
 ("C'est génial", 'calle', 'pd', [0, 1], [H('risa:0', -.55, 3.4), L('risa:-25', .55, 3.4)], dict(vel=1.2))]
P['15_4'] = [
 ('', 'pasillo', 'pp', 0, [H('habla:20', 0, 3.2)], {}),
 ('Max a regardé', 'pasillo', 'pm', 0, [A('max', 'sostiene:15', 0, 3.4)], dict(obj=[O('lupa', en=(0, 'mR'), d=(.14, .16), tam=.5)])),
 ('Son gros orteil', 'pasillo', 'pg', None, [], dict(obj=[O('basket', xy=(.42, .56), tam=.46), O('lupa', xy=(.72, .50), tam=.95)], z=1.5, cam='in')),
 ("J'ai gagné", 'pasillo', 'pp', 0, [A('max', 'habla:15', 0, 3.3)], dict(cam='golpe', tc=.1)),
 ('Il enlève sa chaussure', 'pasillo', 'pm', 0, [A('max', 'sostiene:15', 0, 3.4)], dict(obj=[O('basket', en=(0, 'mR'), d=(.12, .10), tam=.26)])),
 ('Et il compte', 'pasillo', 'pg', None, [], dict(obj=[O('orteil', xy=(.5, .54), tam=.95, pop=0, quieto=1)], z=1.7, cam='in')),
 ('Oh non', 'pasillo', 'px', 0, [A('max', 'susto:0', 0, 3.3)], dict(cam='golpe', tc=.05, fx=['negro:1.6']))]
if __name__ == '__main__':
    import json, os, re, sys; T = json.load(open(sys.argv[1])); need = {}; mal = 0; n = 0
    nz = lambda s: re.sub(r'[^\wàâäéèêëîïôöùûüçœ]+', ' ', s.lower()).split()
    for k, t in T.items():
        if k not in P: print('FALTA', k); continue
        W = nz(t); pos = -1
        for a, *_r in P[k]:
            w = nz(a); j = next((i for i in range(pos+1 if a else 0, len(W)) if W[i:i+len(w)] == w), None); n += 1
            if j is None: print('NO ENCAJA', k, a); mal += 1
            else: pos = j
        for _, lam, ta, fo, ac, op in P[k]:
            for q in ac:
                for c in [q['c']]+[c for _, c in q.get('luego', ())]: need.setdefault(q['q'], set()).add(c)
    print('planos', n, 'fallos', mal, 'ciclos', sum(map(len, need.values())), {q: len(v) for q, v in need.items()})
