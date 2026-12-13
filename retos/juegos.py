"""Datos de cada reto: devuelve (datos para el navegador, efectos [(t, nombre, vol)])."""

COLORES = ['#3fd4ff', '#4ef08a', '#ffae42', '#ff5fd2', '#6f8bff', '#ffe14d']


def _repartir(a, b, n, margen=.15):
    """n instantes repartidos dentro de [a, b]."""
    paso = (b - a - margen) / n
    return [a + margen + paso * i for i in range(n)]


# ------------------------------------------------------------------ 1. pelotas en la caja
def caja(M, rnd, G):
    # (fase inicio, fase fin, duración del vuelo, movimientos)  +n entra, -n sale, 'A' = sale por arriba
    fases = [
        (M["ya_fin"], M["dos"] + .4, 1.0, [+1, +1, -1, +1]),                       # 2
        (M["dos"] + .9, M["rapido"] + .3, .9, [+2, -1, +2, -1]),                   # 4
        (M["rapido"] + .6, M["arriba"] + .2, .62, [+1, -1, +1, +1, -1, -1, +1]),   # 5
        (M["arriba"] + 1.0, M["ultimo"] + .3, .62, ['A', +1, 'A', +2, 'A']),      # 5
        (M["ultimo"] + .5, M["pregunta"] - .25, .5, [-1, +1, 'A', +1, -1]),        # 4
    ]
    ev, sfx, cuenta = [], [], 0
    for a, b, d, movs in fases:
        for t, m in zip(_repartir(a, b - d * .6, len(movs)), movs):
            arriba = m == 'A'
            n = 1 if arriba else abs(m)
            entra = not arriba and m > 0
            cuenta += n if entra else -n
            assert cuenta >= 0
            lado = rnd.choice([-1, 1])
            bolas = [{"c": rnd.choice(COLORES), "dx": rnd.uniform(-60, 60), "r": .12 * i} for i in range(n)]
            ev.append({"t": round(t, 3), "d": d, "e": entra, "a": arriba, "l": lado, "b": bolas})
            sfx.append((t, "whoosh", .28))
            for bb in bolas:
                if entra: sfx.append((t + d + bb["r"], "golpe", .45))
                else: sfx.append((t + bb["r"], "tono:660:.12", .25))
    assert cuenta == 4, cuenta
    return {"eventos": ev, "final": cuenta, "colores": [rnd.choice(COLORES) for _ in range(cuenta)],
            "opciones": ["3", "4", "5"], "correcta": 1, "avatar": "📦"}, sfx
