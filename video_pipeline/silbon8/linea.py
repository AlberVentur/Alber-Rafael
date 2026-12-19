# -*- coding: utf-8 -*-
"""linea.py — tomas del Silbón horizontal, con el tiempo (s) en que empieza cada una según la narración."""
FPS = 30
PASO = 2            # se renderiza 1 de cada 2 frames (15 fps), se compone a 30
TOTAL_S = 366.0     # la voz termina a 361.5 s; el título queda unos segundos

TOMAS = [
    ("llano", 0.0), ("camino_noche", 6.2), ("silueta", 13.5), ("vaga", 21.0), ("rancho_tarde", 24.4),
    ("ganado", 29.7), ("fogon", 32.5), ("abuelo_banco", 34.9), ("hijo", 39.9), ("rabieta", 44.2),
    ("familia", 52.4), ("abuelo_cabeza", 55.4), ("antojo", 63.7), ("sale_caza", 70.3), ("chaparral", 77.4),
    ("vacio", 84.2), ("regreso", 87.9), ("puerta", 93.5), ("rabia", 99.1), ("pelea", 105.4),
    ("casa_lejos", 109.0), ("farol", 113.2), ("caido", 118.3), ("madre_grito", 120.1), ("abuelo_sale", 125.6),
    ("abuelo_mira", 129.7), ("tormenta", 135.3), ("arrastra", 138.3), ("arbol", 143.0), ("perros", 151.2),
    ("oido", 154.3), ("maldicion", 159.4), ("maldicion2", 164.4), ("maldicion3", 170.4), ("calma", 175.1),
    ("se_va", 182.0), ("llaneros", 185.4), ("vaga2", 190.4), ("saco", 195.1), ("saco_cerca", 200.6),
    ("silueta2", 206.7), ("cerca", 215.2), ("lejos", 219.0), ("horizonte", 222.5), ("aprieta", 229.0),
    ("llega_casa", 232.7), ("casa", 234.9), ("ventana", 240.8), ("nadie", 246.3), ("amanecer_casa", 249.8),
    ("fiesta", 253.3), ("ramon_camino", 259.2), ("respuesta", 269.9), ("se_detiene", 274.0), ("recuerda", 280.9),
    ("sombra", 286.7), ("detras", 296.8), ("perros_casa", 305.2), ("mira_atras", 315.7), ("hueso", 324.0),
    ("amanecer_ramon", 330.1), ("viejo", 334.5), ("sigue", 342.2), ("noche_llano", 348.3), ("final", 356.3),
]
TORMENTA = (135.3, 175.1)     # lluvia encima
SUSTOS = {"lejos": 221.28}    # golpe


def planos():
    """[(nombre, frame_inicio, n_frames)] a 30 fps."""
    out = []
    for i, (n, t) in enumerate(TOMAS):
        t1 = TOMAS[i + 1][1] if i + 1 < len(TOMAS) else TOTAL_S
        f0, f1 = round(t * FPS), round(t1 * FPS)
        out.append((n, f0, f1 - f0))
    return out


if __name__ == "__main__":
    for p in planos():
        print("%-15s %6d %5d  %.1fs" % (p[0], p[1], p[2], p[2] / FPS))
    print(sum(p[2] for p in planos()) // PASO, "frames a renderizar")
