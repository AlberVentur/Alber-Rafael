"""La pausa del segundo 15: «sigueme y deja tu like». Usa los mismos objetos y ayudas que la pelicula."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); from cosas import PERS, OBJS, CUARTOS
s_ = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'planos_3d.py')).read(); exec(s_[:s_.index("P['01_0']")])
P = {}
P['01_0'] = [
 ('', 'recreo', 'pd x=.12 y=-2.2 h=-.5 golpe', [H(-.45, -2.2, '0 alto serio mira:cam; .7 alto pillo')], O(obj=[G('pausa', .50, (.50, .10))], fx=['rad'], barre=1)),
 ('Si tu aimes', 'recreo', 'pd x=.12 y=-2.2 h=-.5 orb', [H(-.45, -2.2, '0 oferta habla feliz mira:cam; .8 mejillas feliz')], O(obj=[G('corazon', .46, (.50, .12), t0=.35, osc=9)])),
 ('suis moi', 'recreo', 'pd x=.12 y=-2.2 h=-.5 in', [H(-.45, -2.2, '0 senalad feliz dice mira:cam')], O(obj=[G('boton_suivre', .60, (.50, .05), osc=4)], fx=['rad'])),
 ('et laisse', 'recreo', 'pd x=.12 y=-2.2 h=-.5 in', [H(-.45, -2.2, '0 dedo risa mira:cam')], O(obj=[G('pulgar', .52, (.50, .10), osc=10)], fx=['rad'])),
 ('Merci', 'recreo', 'pe heroe golpe', [H(0, -2.2, '0 salta victoria risa mira:cam')], O(fx=['confeti'])),
 ('Allez on continue', 'recreo', 'pd x=.12 y=-2.2 h=-.5 fijo', [H(-.45, -2.2, '0 senalad pillo dice mira:cam')], O(obj=[G('seguir_play', .50, (.50, .10))]))]
