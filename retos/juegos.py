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


# ------------------------------------------------------------------ 2. ¿qué cambió? (memoria)
POOL = list("🍌🍇🍓🍒🍍🥝🍉🍑🥕🌽🍄🎈🎁🔑⏰📱🎧🚗🚲⭐🌙🔥💎🎸🧩🎲🍩🍪🧁🦆🐱🐶🐸🦋🌵🌻🐢🍔🚀🎩")


def memoria(M, rnd, G):
    def ronda(cols, filas, fijo, cambio, ta, tc, th, cand=None):
        n = cols * filas
        pool = [e for e in POOL if e not in (fijo, cambio)]
        a = rnd.sample(pool, n - (1 if fijo else 0))
        if fijo:
            pos = rnd.randrange(n); a.insert(pos, fijo)
        else:
            pos = rnd.randrange(n)
        b = list(a)
        b[pos] = cambio or rnd.choice([e for e in pool if e not in a])
        r = {"c": cols, "f": filas, "A": a, "B": b, "i": pos, "ta": round(ta, 3), "tc": round(tc, 3),
             "tb": round(tc + .75, 3), "th": round(th, 3)}
        if cand:
            otros = rnd.sample([k for k in range(n) if k != pos and abs(k % cols - pos % cols) + abs(k // cols - pos // cols) > 1], 2)
            r["cand"] = otros + [pos]                    # el cambio es el número 3
        return r
    rondas = [
        ronda(3, 3, "🍎", "🍋", M["mira1"], M["r1_fin"], M["a1"]),
        ronda(4, 3, "⚽", "🏀", M["ya"], M["r2_fin"], M["a2"]),
        ronda(4, 4, None, None, M["r3"], M["r3_fin"], M["revela"], cand=True),
    ]
    for r, ini in zip(rondas, (M["mira1"] - .6, M["ya"] - .6, M["ultimo"] - .2)): r["ini"] = round(ini, 3)
    sfx = []
    for r in rondas:
        sfx += [(r["tc"], "whoosh", .3), (r["tb"] - .3, "whoosh", .25), (r["ta"], "pop", .35)]
    for r in rondas[:2]: sfx.append((r["th"] + .1, "acierto", .45))
    t = rondas[2]["ta"] + 1
    while t < rondas[2]["tc"]: sfx.append((t, "tic", .35)); t += 1
    for k in (1, 2, 3): sfx.append((M[f"n{k}"], "pop", .3))
    return {"rondas": rondas, "avatar": "🧠"}, sfx


# ------------------------------------------------------------------ 3. encuentra el intruso
def diferente(M, rnd, G):
    def ronda(c, f, base, intruso, ini, th, cols=None):
        if cols:                                         # intruso dentro del grupo de columnas indicado
            gc = c // 3; col = rnd.randrange(cols[0] * gc, cols[0] * gc + gc)
            pos = rnd.randrange(1, f - 1) * c + col
        else:
            pos = rnd.randrange(c * f)
        return {"c": c, "f": f, "e": base, "x": intruso, "i": pos, "ini": round(ini, 3), "th": round(th, 3),
                "fin": None}
    R = [ronda(5, 6, "🍎", "🍅", M["r1"] - .5, M["a1"]),
         ronda(7, 8, "😀", "😃", M["r2"] - .4, M["a2"]),
         ronda(9, 10, "🕓", "🕔", M["r3"] - .4, M["revela"], cols=[0])]
    for a, b in zip(R, R[1:]): a["fin"] = round(b["ini"] - .1, 3)
    sfx = []
    for r in R:
        sfx.append((r["ini"], "whoosh", .3))
        t = r["ini"] + 1
        while t < min(r["th"], M["pregunta"]) - .3: sfx.append((t, "tic", .3)); t += 1
    for r in R[:2]: sfx.append((r["th"] + .05, "acierto", .45))
    for k in (1, 2, 3): sfx.append((M[f"n{k}"], "pop", .3))
    return {"rondas": R, "columna": 0, "avatar": "🔍"}, sfx


# ------------------------------------------------------------------ 4. cuenta la luz roja
def luces(M, rnd, G):
    # bombilla 0 = roja; las demás distraen (la 1 es naranja, parecida)
    cols = ["#ff2a3d", "#ff8a1f", "#ff5fd2", "#3fd4ff", "#4ef08a", "#ffe14d"]
    fases = [  # inicio, fin, intervalo, duración encendida, rojas, dobles
        (M["ya_fin"] + .1, M["rapido"] + .2, .62, .36, 2, False),
        (M["rapido_fin"], M["mueven"] + .2, .42, .26, 2, False),
        (M["mueven_fin"], M["ultimo"] + .2, .40, .24, 2, True),
        (M["ultimo_fin"], M["pregunta"] - .15, .30, .18, 2, True),
    ]
    fl, sfx = [], []
    for a, b, paso, d, rojas, dobles in fases:
        n = int((b - a) / paso)
        while True:
            pos = sorted(rnd.sample(range(1, n - 1), rojas))
            if all(q - p > 1 for p, q in zip(pos, pos[1:])): break
        for k in range(n):
            t = a + k * paso
            if k in pos: quien = [0]
            else:
                quien = [rnd.choice([1, 1, 2, 3, 4, 5])]
                if dobles and rnd.random() < .35: quien.append(rnd.choice([j for j in range(1, 6) if j != quien[0]]))
            for q in quien: fl.append({"t": round(t, 3), "b": q, "d": d})
            sfx.append((t, "tono:%d:.14" % rnd.choice([760, 880, 990]), .22))
    assert sum(1 for f in fl if f["b"] == 0) == 8
    # cambios de lugar: (inicio, duración, permutación de lugares)
    lugar, cambios = list(range(6)), []
    t = M["mueven"] + .15
    while t < M["pregunta"] - .6:
        i, j = rnd.sample(range(6), 2)
        lugar[i], lugar[j] = lugar[j], lugar[i]
        cambios.append({"t": round(t, 3), "d": .45, "l": list(lugar)}); sfx.append((t, "whoosh", .18))
        t += rnd.uniform(.75, 1.1)
    rojas = [f["t"] for f in fl if f["b"] == 0]
    return {"colores": cols, "flashes": fl, "cambios": cambios, "rojas": rojas,
            "opciones": ["6", "7", "8"], "correcta": 2, "avatar": "🔴"}, sfx + \
        [(M["revela"] + .4 + i * .17, "tono:1200:.1", .3) for i in range(8)]


# ------------------------------------------------------------------ 5. ¿qué cable enciende el foco?
def cables(M, rnd, G):
    xs, fin = [240, 540, 840], [2, 0, 1]          # el cable 1 termina en el foco (derecha)
    cs = []
    for i in range(3):
        pts = [[xs[i], 640]]
        for k in range(1, 7):
            pts.append([rnd.uniform(170, 910), 640 + k * 115, rnd.uniform(0, 6.28)])
        pts.append([xs[fin[i]], 1460])
        cs.append(pts)
    sfx = [(M["mueven"], "whoosh", .3), (M["rapido"], "whoosh", .3),
           (M["revela"] + .3, "tono:220:.9", .25), (M["revela"] + 1.45, "golpe", .5), (M["revela"] + 1.5, "campana", .3)]
    for k in (1, 2, 3): sfx.append((M[f"n{k}"], "pop", .3))
    return {"cables": cs, "fin": fin, "foco": 2, "correcta": 0,
            "colores": ["#3fd4ff", "#ff5fd2", "#ffe14d"], "avatar": "💡"}, sfx


# ------------------------------------------------------------------ 6. ¿cuál es su sombra?
def sombra(M, rnd, G):
    S = lambda e, fx=1, sx=1, sy=1, rot=0: {"e": e, "fx": fx, "sx": sx, "sy": sy, "rot": rot}
    R = [
        {"obj": "🐘", "s": [S("🦏"), S("🐘"), S("🐄")], "ok": 1, "ini": M["r1i"] - .1, "b": [M["r1"], M["r1_fin"]], "th": M["a1"]},
        {"obj": "🦅", "s": [S("🕊️"), S("🦆"), S("🦅")], "ok": 2, "ini": M["ya"] - .1, "b": [M["r2"], M["r2_fin"]], "th": M["a2"]},
        {"obj": "🦖", "s": [S("🦖", -1), S("🦖"), S("🦖", 1, 1.22, .84)], "ok": 1, "ini": M["ultimo"] - .1,
         "b": [M["r3"], M["r3_fin"]], "th": M["revela"], "final": True},
    ]
    sfx = []
    for r in R:
        sfx.append((r["ini"], "whoosh", .3))
        t = r["b"][0] + 1
        while t < r["b"][1] - .2: sfx.append((t, "tic", .3)); t += 1
    for r in R[:2]: sfx.append((r["th"] + .05, "acierto", .45))
    for k in (1, 2, 3): sfx.append((M[f"n{k}"], "pop", .3))
    return {"rondas": R, "avatar": "👀"}, sfx


# ------------------------------------------------------------------ 7. ¿cuántos cuadrados ves?
def cuadrados(M, rnd, G):
    # todos los cuadrados de una cuadrícula n×n: (fila, col, tamaño)
    todos = lambda n: [(f, c, s) for s in range(1, n + 1) for f in range(n - s + 1) for c in range(n - s + 1)]
    c2, c3 = todos(2), todos(3)
    assert len(c2) == 5 and len(c3) == 14
    # repaso al revelar: pequeños desde "nueve", medianos desde "cuatro", el grande en "uno"
    rep = []
    for i, q in enumerate(c3[:9]): rep.append({"q": q, "t": round(M["p"] + i * .11, 3)})
    for i, q in enumerate(c3[9:13]): rep.append({"q": q, "t": round(M["m"] + i * .22, 3)})
    rep.append({"q": c3[13], "t": round(M["g"], 3)})
    pre = [{"q": q, "t": round(M["q4"] + i * .2, 3)} for i, q in enumerate(c2[:4])] + [{"q": c2[4], "t": round(M["q1"], 3)}]
    sfx = [(r["t"], "tono:%d:.12" % (500 + 40 * i), .3) for i, r in enumerate(rep)]
    sfx += [(r["t"], "tono:%d:.12" % (600 + 60 * i), .3) for i, r in enumerate(pre)]
    t = M["r2"] + 1
    while t < M["r2_fin"] - .2: sfx.append((t, "tic", .3)); t += 1
    return {"pre": pre, "rep": rep, "opciones": ["9", "13", "14"], "correcta": 2, "avatar": "🟦"}, sfx


# ------------------------------------------------------------------ batalla de súper chat (votación, resultado en 24 h)
def batalla(M, rnd, G):
    sfx = [(.35, "whoosh", .45), (.55, "golpe", .6), (M["s1"], "pop", .4), (M["s2"], "pop", .4),
           (M["ya"] + .2, "campana", .3), (M["ya"] + 1.0, "pop", .35), (M["ya"] + 1.5, "pop", .35)]
    t = M["puntos"]
    while t < M["pregunta"]: sfx.append((t, "tono:%d:.1" % rnd.choice([900, 1100, 1300]), .2)); t += .3
    t = M["pregunta"]
    while t < M["revela"] - .2: sfx.append((t, "tic", .25)); t += .5
    return {"batalla": True, "avatar": "🔥",
            **G.get("lados", {"a": {"n": ["SUPREMO"], "foto": "img/supremo.jpg", "c": "#ff2d55", "msj": "¡SUPREMO! 🔥"},
                              "b": {"n": ["CARLOS", "MONTESQUIEU"], "foto": "img/carlos.jpg", "c": "#3f8bff", "msj": "¡CARLOS! 💪"}})}, sfx


# ------------------------------------------------------------------ 8. ecuaciones con emojis
def emojis(M, rnd, G):
    V = {"🍎": 10, "🍌": 4, "🥥": 3}
    filas = [
        {"t": M["ya"], "k": ["🍎", "+", "🍎", "+", "🍎"], "r": "30"},
        {"t": M["e2"], "k": ["🍎", "+", "🍌", "+", "🍌"], "r": "18"},
        {"t": M["e3"], "k": ["🍌", "−", "🥥"], "r": "1"},
        {"t": M["ultima"], "k": ["🥥", "+", "🍎", "×", "🍌"], "r": "?", "final": True},
    ]
    assert V["🍎"] * 3 == 30 and V["🍎"] + 2 * V["🍌"] == 18 and V["🍌"] - V["🥥"] == 1
    assert V["🥥"] + V["🍎"] * V["🍌"] == 43
    sfx = [(f["t"], "pop", .4) for f in filas]
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .3)); t += 1
    sfx += [(M["revela"] + .5 + i * .15, "pop", .3) for i in range(3)]
    sfx += [(M["x"], "tono:880:.15", .35), (M["s"], "tono:1100:.2", .35)]
    return {"filas": filas, "valores": V, "opciones": ["52", "43", "17"], "correcta": 1, "avatar": "🧮"}, sfx


# ------------------------------------------------------------------ 9. ¿en qué caja quedó el diamante? (4 cajas que se mezclan)
def diamante(M, rnd, G):
    fases = [(M["ya_fin"] + .1, M["rapido"] + .3, .62), (M["rapido_fin"], M["ultimo"] + .3, .42),
             (M["ultimo_fin"], M["pregunta"] - .3, .28)]
    for intento in range(500):
        sw, pos = [], [0, 1, 2, 3]                 # pos[caja] = lugar
        for a, b, d in fases:
            t = a
            while t + d <= b:
                i, j = rnd.sample(range(4), 2)
                sw.append({"t": round(t, 3), "d": d, "a": i, "b": j}); t += d + .05
        lugar = 1
        for s in sw:
            if lugar == s["a"]: lugar = s["b"]
            elif lugar == s["b"]: lugar = s["a"]
        if lugar == 2: break
    assert lugar == 2
    sfx = [(s["t"], "whoosh", .18) for s in sw] + [(M["mira"] + .9, "golpe", .5)]
    sfx += [(M[f"n{k}"], "pop", .3) for k in (1, 2, 3, 4)]
    return {"cambios": sw, "inicio": 1, "final": 2, "opciones": ["1", "2", "3", "4"], "correcta": 2, "avatar": "💎"}, sfx


# ------------------------------------------------------------------ 10. ¿quién gana la carrera? (foto finish)
def carrera(M, rnd, G):
    T0, T1 = M["ya_fin"] - .15, M["r3_fin"]
    u = lambda t: round((t - T0) / (T1 - T0), 3)
    ug, uf = u(M["giro"]), u(M["final"])
    # puntos (u, avance) de cada corredor; avance 1 = meta
    corr = [
        {"e": "🐢", "n": "TORTUGA", "k": [[0, 0], [ug, .42], [uf, .78], [1, .985]]},
        {"e": "🐇", "n": "CONEJO", "k": [[0, 0], [ug * .6, .5], [ug, .56], [uf - .02, .56], [1, .98]], "duerme": [M["giro"], M["final"] - .3]},
        {"e": "🐌", "n": "CARACOL", "k": [[0, 0], [ug, .36], [uf, .74], [1, .975]]},
        {"e": "🦆", "n": "PATO", "k": [[0, 0], [ug, .4], [uf, .72], [1, .995]]},
    ]
    sfx = [(M["ya_fin"] - .2, "golpe", .6), (T1, "click", .7), (T1 + .02, "tono:1500:.3", .3)]
    sfx += [(M[f"k{i}"], "pop", .35) for i in (1, 2, 3, 4)] + [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3, 4)]
    t = T0
    while t < T1: sfx.append((t, "tono:%d:.06" % rnd.choice([200, 240]), .12)); t += .25
    return {"corr": corr, "T0": T0, "T1": T1, "orden": [3, 0, 1, 2], "avatar": "🏁"}, sfx


# ------------------------------------------------------------------ 11. ¿qué vaso se llena primero? (tubos y tapones)
def agua(M, rnd, G):
    t0 = M["revela"] - .1
    sfx = [(t0, "tono:300:.8", .2), (t0 + .9, "golpe", .4), (t0 + 2.6, "campana", .3)]
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    return {"t0": round(t0, 3), "opciones": ["1", "2", "3"], "correcta": 1, "avatar": "💧"}, sfx


# ------------------------------------------------------------------ 12. ¿qué llave abre el candado?
def llave(M, rnd, G):
    cerr = [3, 1, 4, 2, 3]
    llaves = [[3, 1, 4, 3, 3], [3, 2, 4, 1, 3], list(cerr)]     # 1: un diente distinto, 2: dos cambiados, 3: la buena
    assert llaves[2] == cerr and llaves[0] != cerr and llaves[1] != cerr
    sfx = [(M["revela"] + .9, "click", .8), (M["revela"] + 1.0, "golpe", .5)]
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    return {"cerr": cerr, "llaves": llaves, "correcta": 2, "avatar": "🔑"}, sfx


# ------------------------------------------------------------------ 13. ¿qué engranaje gira igual que el rojo?
def engranajes(M, rnd, G):
    import math
    pos = [(200, 900), (390, 900), (580, 900), (770, 900), (860, 1067), (680, 1128), (500, 1185), (320, 1245)]
    N = 12
    fases = [0.0]
    for i in range(1, len(pos)):
        (ax, ay), (bx, by) = pos[i - 1], pos[i]
        assert 180 < math.hypot(bx - ax, by - ay) < 200, i
        phi = math.atan2(by - ay, bx - ax)
        fases.append(2 * phi + math.pi + math.pi / N - fases[-1])
    etiquetas = {3: 1, 4: 2, 5: 3}                 # gira igual que el rojo (0): índices pares -> el 2
    assert [i for i in etiquetas if i % 2 == 0] == [4]
    sfx = [(M["revela"] - .05, "tono:220:1.2", .15), (M["revela"] + .3, "acierto", .4)]
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    return {"pos": pos, "fases": fases, "dientes": N, "etiquetas": etiquetas, "correcta": 1}, sfx


# ------------------------------------------------------------------ 14. ¿hacia dónde se inclina la balanza? (palanca)
def balanza(M, rnd, G):
    izq, der = (4, 3), (6, 2)                      # (kilos, distancia): 4·3 = 6·2 -> equilibrio
    assert izq[0] * izq[1] == der[0] * der[1]
    sfx = [(M["revela"] + .05, "golpe", .5), (M["revela"] + .6, "acierto", .4)]
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    return {"izq": izq, "der": der, "opciones": ["⬅ IZQUIERDA", "DERECHA ➡", "= IGUAL"], "correcta": 2}, sfx


# ------------------------------------------------------------------ 15. ¿dónde cae la segunda bola? (flechas que cambian)
def bolas(M, rnd, G):
    flechas = [[1], [-1, 1], [1, -1, -1]]          # -1 izquierda, 1 derecha
    def soltar(f):
        c, camino = 0, [(0, 0)]
        for r in range(3):
            d = f[r][c]; f[r][c] = -d
            c = c + (1 if d > 0 else 0)
            camino.append((r + 1, c))
        return camino
    f = [list(r) for r in flechas]
    c1, c2 = soltar(f), soltar(f)
    assert c1[-1][1] == 2 and c2[-1][1] == 1      # la 1.ª cae en la 3, la 2.ª en la 2
    a1, b1 = M["cuenta"] - .1, M["cuenta"] + 1.3
    a2, b2 = b1 + .25, max(M["revela"] + .05, b1 + 1.4)
    sfx = [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3, 4)]
    for a, b in ((a1, b1), (a2, b2)):
        for k in range(1, 4): sfx.append((a + (b - a) * k / 4.2, "click", .5))
        sfx.append((b, "golpe", .45))
    sfx.append((b2 + .1, "acierto", .4))
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    return {"flechas": flechas, "caminos": [c1, c2], "tiempos": [[a1, b1], [a2, b2]], "correcta": 1}, sfx


# ------------------------------------------------------------------ 16. ¿cuántos cubos hay?
def cubos(M, rnd, G):
    alturas = [[3, 2, 1], [2, 1, 0], [1, 0, 0]]
    total = sum(map(sum, alturas))
    H = lambda r, c: alturas[r][c] if 0 <= r < 3 and 0 <= c < 3 else 0
    ocultos = [[r, c, z] for r in range(3) for c in range(3) for z in range(alturas[r][c])
               if z < alturas[r][c] - 1 and H(r + 1, c) > z and H(r, c + 1) > z]
    assert total == 10 and len(ocultos) == 4
    sfx = [(M["revela"] + .05, "tono:300:.8", .2)]
    sfx += [(M["revela"] + .9 + i * .09, "pop", .2) for i in range(total)]
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    return {"alturas": alturas, "ocultos": ocultos, "opciones": ["6", "8", "10"], "correcta": 2}, sfx


def _tics(M, sfx):
    t = M["r1"] + 1
    while t < M["r1_fin"] - .2: sfx.append((t, "tic", .35)); t += 1
    sfx += [(M[f"n{i}"], "pop", .3) for i in (1, 2, 3)]
    return sfx


# ------------------------------------------------------------------ 17. ¿qué número sigue?
def secuencia(M, rnd, G):
    nums = [n * (n + 1) for n in range(1, 7)]       # 2 6 12 20 30 42
    assert nums == [2, 6, 12, 20, 30, 42]
    tiempos = [M[f"s{i}"] for i in range(1, 6)]
    sfx = [(t, "pop", .35) for t in tiempos] + [(M["revela"] + .05, "tono:300:.8", .2)]
    sfx += [(M["x"] + i * .55, "tono:880:.12", .25) for i in range(5)]
    return {"nums": nums, "tiempos": tiempos, "opciones": ["42", "40", "36"], "correcta": 0}, _tics(M, sfx)


# ------------------------------------------------------------------ 18. ¿qué hora se ve en el espejo?
def espejo(M, rnd, G):
    h, m = 3, 30
    ang_h = (h + m / 60) / 12                       # fracción de vuelta
    espejo_h = (1 - ang_h) * 12                     # volteado horizontal
    assert abs(espejo_h - 8.5) < 1e-9              # 8:30
    sfx = [(M["revela"] + .05, "whoosh", .5), (M["revela"] + .7, "golpe", .35)]
    return {"h": h, "m": m, "opciones": ["9:30", "3:30", "8:30"], "correcta": 2}, _tics(M, sfx)


# ------------------------------------------------------------------ 19. ¿cuántas palabras están en su propio color?
def colores(M, rnd, G):
    pal = [("ROJO", "VERDE"), ("AZUL", "AZUL"), ("AMARILLO", "MORADO"),
           ("VERDE", "ROJO"), ("NARANJA", "AZUL"), ("VERDE", "VERDE"),
           ("ROSA", "AMARILLO"), ("MORADO", "MORADO"), ("AMARILLO", "ROSA")]
    buenas = [i for i, (p, c) in enumerate(pal) if p == c]
    assert len(buenas) == 3
    sfx = [(M["revela"] + .05, "tono:300:.8", .2)] + [(M[k], "pop", .4) for k in ("x", "y", "z")]
    return {"pal": pal, "buenas": buenas, "marcas": ["x", "y", "z"], "opciones": ["2", "3", "4"], "correcta": 1}, _tics(M, sfx)
