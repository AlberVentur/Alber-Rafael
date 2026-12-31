"""Efectos de la pausa.   LARGO=carpeta python sonidos.py"""
import os
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../sonidos.py').read(); __file__ = os.path.join(A0, '..', 'sonidos.py')
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
def a(fr, x, g, dt=0, pan=0.):
    t = en('01_0', fr); t is not None and pon(x, max(0, t+dt), g, pan)
a('pause', ruido_sordo(.3), .22); a('pause', campana(700), .06, .05); a('aimes', pop(), .16, -.1); a('suis moi', pop(), .16); a('suis moi', tic(), .30, .45); a('suis moi', aviso(), .12, .5)
a('ton like', pop(), .20); a('ton like', campana(1040), .05, .1); a('merci', lluvia_monedas(.7, 9), .13); a('continue', tic(), .28); a('continue', pop(), .16, .05)
exec(s[s.index('x = M[:N]'):])
