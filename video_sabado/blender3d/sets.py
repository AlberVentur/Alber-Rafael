"""
Escenarios 3D (paleta apagada / poco saturada): habitación, calle, sala con
puerta del baño, baño con espejo y primer plano de la puerta con pestillo.
"""
import math

import lib

# ---------------------------------------------------------------- paleta apagada
P = dict(
    wall="#cfd6de", wall2="#d9dcdf", trim="#e6e6e2",
    wood="#8f7056", wood2="#836549", wood_dark="#5e4634",
    blue="#4a5f7e", blue_dark="#3c4e69", navy="#2f3b52",
    white="#e4e4e0", grey="#7d8187", grey_light="#9a9ea3",
    lamp_shade="#d9d1bf", gold="#b89550", green="#5d7d5a",
    tee="#9a9da1", jeans="#7f93ab", orange="#c47a3d",
)


def room(w=7.0, d=6.0, h=2.7, wall=P["wall"], floor=True, left=True, right=True):
    """Caja de habitación: suelo, pared del fondo (y=+d/2) y laterales."""
    wm = lib.mat_textured(wall, rough=0.9, bump=0.03, scale=6, name="wall_" + wall)
    if floor:
        lib.plane("floor", w, d, (0, 0, 0), lib.mat_planks(P["wood"], P["wood2"], P["wood_dark"]))
    lib.plane("wall_back", w, h, (0, d / 2, h / 2), wm, rot=(90, 0, 0))
    if left:
        lib.plane("wall_left", d, h, (-w / 2, 0, h / 2), wm, rot=(90, 0, 90))
    if right:
        lib.plane("wall_right", d, h, (w / 2, 0, h / 2), wm, rot=(90, 0, -90))
    trim = lib.mat(P["trim"], 0.6)
    lib.box("base_back", (w, 0.03, 0.1), (0, d / 2 - 0.015, 0.05), trim)
    if left:
        lib.box("base_left", (0.03, d, 0.1), (-w / 2 + 0.015, 0, 0.05), trim)
    lib.plane("ceiling", w, d, (0, 0, h), lib.mat("#e8e8e6", 0.9), rot=(180, 0, 0))


def rug(x, y, sx, sy, stripes=9, c1=P["blue_dark"], c2="#d4d6d8"):
    w = sx / stripes
    for i in range(stripes):
        lib.box(f"rug{i}", (w, sy, 0.012), (x - sx / 2 + w * (i + 0.5), y, 0.006),
                lib.mat_textured(c1 if i % 2 == 0 else c2, 0.95, 0.3, 160))


def books(x0, y, z, width, height, n_seed=0):
    cols = ["#8c4f4a", "#4f6382", "#b09654", "#5f7d63", "#6f5a80", "#a8714a", "#3f4d60"]
    x, k = x0, n_seed
    while x < x0 + width - 0.04:
        bw = 0.03 + (k * 7 % 5) * 0.006
        bh = height * (0.72 + (k * 5 % 4) * 0.07)
        lib.box(f"book{k}", (bw, 0.2, bh), (x + bw / 2, y, z + bh / 2), lib.mat(cols[k % 7], 0.7))
        x += bw + 0.004
        k += 1


def bookshelf(x, y, w=0.9, h=1.8, rot=0):
    wood = lib.mat(P["wood_dark"], 0.6)
    lib.box("shelf_back", (w, 0.02, h), (x, y + 0.16, h / 2), wood)
    lib.box("shelf_l", (0.03, 0.34, h), (x - w / 2, y, h / 2), wood)
    lib.box("shelf_r", (0.03, 0.34, h), (x + w / 2, y, h / 2), wood)
    for i in range(5):
        z = 0.02 + i * (h - 0.04) / 4
        lib.box(f"shelf{i}", (w, 0.34, 0.025), (x, y, z), wood)
        if i < 4:
            books(x - w / 2 + 0.03, y, z + 0.013, w - 0.06, (h - 0.04) / 4 - 0.06, i * 11)


def plant(x, y, s=1.0):
    lib.cyl("pot", 0.13 * s, 0.24 * s, (x, y, 0.12 * s), lib.mat("#cfcac0", 0.6), r2=0.16 * s)
    for i in range(9):
        a = i * 2.4
        lib.ico(f"leaf{i}", 0.11 * s, (x + math.cos(a) * 0.1 * s, y + math.sin(a) * 0.1 * s,
                                        (0.32 + (i % 3) * 0.1) * s),
                lib.mat(P["green"] if i % 2 else "#4e6b4b", 0.7), subdiv=1, scale=(1, 1, 1.4))


def lights_interior(sun_rot=(52, 0, -38), sun=2.6, fill=180, warm="#f3e6cf"):
    lib.world("#cdd6e0", 0.55)
    lib.light("sun", "SUN", (0, 0, 5), sun, warm, rot=sun_rot, angle=10)
    lib.light("fill", "AREA", (0, -0.5, 2.6), fill, "#eef2f6", size=4.5)


# ================================================================== habitación
BED_X = -0.2
HEAD_POS = (BED_X, 2.5, 0.8)


def bedroom():
    room()
    lights_interior()
    wood = lib.mat(P["wood"], 0.5)
    wood_d = lib.mat(P["wood_dark"], 0.55)
    # ventana con persianas
    lib.box("win_frame", (1.6, 0.06, 1.3), (-2.0, 2.97, 1.7), lib.mat(P["trim"], 0.5), bevel=0.01)
    lib.plane("win_sky", 1.45, 1.15, (-2.0, 2.935, 1.7), lib.mat("#c9dbe9", emit=1.6, name="sky"), rot=(90, 0, 0))
    for i in range(16):
        lib.box(f"slat{i}", (1.44, 0.035, 0.05), (-2.0, 2.91, 1.17 + i * 0.07),
                lib.mat("#dcd6ca", 0.6), rot=(-25, 0, 0))
    lib.light("win_light", "AREA", (-2.0, 2.6, 1.7), 60, "#f3e8d4", size=1.4, rot=(90, 0, 0))
    # banderín y cuadro
    lib.cyl("pennant", 0.32, 0.01, (-3.48, 0.6, 1.9), lib.mat(P["navy"], 0.7), rot=(0, 90, 0), verts=3).scale = (0.5, 1.6, 1)
    lib.box("poster", (0.6, 0.03, 0.8), (1.6, 2.98, 1.75), lib.mat("#22283a", 0.5))
    lib.box("poster_in", (0.5, 0.02, 0.7), (1.6, 2.965, 1.75), lib.mat("#4c628a", 0.6))
    lib.box("cork", (0.45, 0.02, 0.35), (-0.9, 2.98, 1.95), lib.mat("#b59a6c", 0.9))
    # cama
    lib.box("headboard", (1.35, 0.08, 1.05), (BED_X, 2.94, 0.53), wood, bevel=0.02)
    lib.box("bed_frame", (1.3, 2.05, 0.3), (BED_X, 1.9, 0.17), wood, bevel=0.015)
    lib.box("mattress", (1.22, 2.0, 0.22), (BED_X, 1.9, 0.42), lib.mat_textured(P["white"], 0.9, 0.1, 50), bevel=0.05)
    lib.sphere("pillow", 1, (BED_X, 2.62, 0.62), lib.mat_textured("#e8e8e6", 0.9, 0.1, 60), scale=(0.42, 0.2, 0.1))
    fabric = lib.mat_textured(P["blue"], 0.9, 0.35, 70, name="blanket")
    bl = lib.box("blanket", (1.34, 1.75, 0.1), (BED_X, 1.42, 0.58), fabric, bevel=0.05)
    bl.modifiers.new("sub", "SUBSURF").levels = 2
    lib.sphere("body_lump", 1, (BED_X + 0.05, 1.55, 0.6), fabric, scale=(0.36, 0.75, 0.12))
    lib.box("fold", (1.36, 0.16, 0.09), (BED_X, 2.27, 0.61), lib.mat_textured("#dedfdf", 0.9, 0.1, 60), bevel=0.04)
    # mesita y lámpara
    lib.box("nightstand", (0.5, 0.42, 0.56), (0.82, 2.7, 0.28), wood, bevel=0.01)
    for i, z in enumerate((0.17, 0.4)):
        lib.box(f"drawer{i}", (0.44, 0.02, 0.18), (0.82, 2.48, z), lib.mat(P["wood2"], 0.5), bevel=0.005)
        lib.sphere(f"knob{i}", 0.018, (0.82, 2.465, z), lib.mat(P["gold"], 0.3, metal=0.8))
    lib.sphere("lamp_base", 0.12, (0.78, 2.74, 0.69), lib.mat(P["blue_dark"], 0.3, coat=0.5), scale=(1, 1, 1.15))
    lib.cyl("lamp_neck", 0.015, 0.14, (0.78, 2.74, 0.87), lib.mat(P["gold"], 0.3, metal=0.8))
    lib.cyl("lamp_shade", 0.17, 0.22, (0.78, 2.74, 1.02), lib.mat(P["lamp_shade"], 0.8, emit=0.4), r2=0.11)
    lib.light("lamp", "POINT", (0.78, 2.74, 1.0), 12, "#f6d9a8", size=0.1)
    lib.box("phone_small", (0.07, 0.14, 0.008), (0.92, 2.62, 0.565), lib.mat("#3a3346", 0.3), rot=(0, 0, 15))
    # cesto, escritorio y silla
    lib.cyl("basket", 0.2, 0.42, (1.55, 2.6, 0.21), lib.mat_textured("#a68a62", 0.9, 0.5, 30), r2=0.22)
    lib.sphere("clothes", 0.17, (1.55, 2.6, 0.43), lib.mat_textured("#d8d5ce", 0.9, 0.2, 40), scale=(1, 1, 0.5))
    lib.box("desk", (0.6, 1.3, 0.04), (3.15, 0.6, 0.74), wood)
    lib.box("desk_leg", (0.5, 0.04, 0.72), (3.15, 0.0, 0.36), wood_d)
    lib.box("chair_seat", (0.45, 0.45, 0.08), (2.55, 0.5, 0.48), lib.mat("#2c2d30", 0.6), bevel=0.03)
    lib.box("chair_back", (0.06, 0.42, 0.55), (2.8, 0.5, 0.85), lib.mat("#2c2d30", 0.6), bevel=0.03)
    lib.cyl("chair_post", 0.025, 0.42, (2.55, 0.5, 0.22), lib.mat("#555", 0.4, metal=0.6))
    bookshelf(-3.1, 2.2, w=0.7, h=1.6)
    plant(2.3, 2.7, 1.0)
    rug(0.7, 0.2, 2.2, 1.6)


# ================================================================== calle
def street():
    lib.world("#c6d3dd", 0.9)
    lib.light("sun", "SUN", (0, 0, 10), 3.2, "#f4e9d6", rot=(48, 0, 30), angle=6)
    lib.plane("sidewalk", 40, 4, (0, 1, 0), lib.mat_tiles("#bdbcb7", "#9e9d98", 0.6, 0.6))
    lib.box("curb", (40, 0.25, 0.15), (0, -1.1, 0.07), lib.mat("#9a9994", 0.8))
    lib.plane("road", 40, 10, (0, -6.2, -0.02), lib.mat_textured("#56585b", 0.95, 0.4, 25))
    for x in range(-18, 19, 4):
        lib.box(f"dash{x}", (1.6, 0.12, 0.005), (x, -4.5, 0.0), lib.mat("#cfcfca", 0.7))
    colors = ["#a8705f", "#c9bba0", "#8a9cab", "#a88d6c", "#cdc6b8", "#8e6458", "#b3a48a"]
    x = -16.0
    i = 0
    while x < 16:
        w = 3.2 + (i * 37 % 15) / 10
        h = 5 + (i * 53 % 50) / 10
        c = colors[i % len(colors)]
        lib.box(f"bld{i}", (w, 3, h), (x + w / 2, 4.6, h / 2), lib.mat_textured(c, 0.85, 0.1, 8))
        for wz in [1.2 + k * 1.3 for k in range(int((h - 1.2) / 1.3))]:
            for wx in [x + 0.55 + j * 0.85 for j in range(int((w - 0.6) / 0.85))]:
                lib.box(f"w{i}_{wx:.1f}_{wz:.1f}", (0.5, 0.06, 0.8), (wx + 0.25, 3.09, wz + 0.4),
                        lib.mat("#56677a", 0.15, 0.6))
                lib.box(f"wf{i}_{wx:.1f}_{wz:.1f}", (0.58, 0.04, 0.88), (wx + 0.25, 3.1, wz + 0.4),
                        lib.mat("#e0ddd6", 0.6))
        x += w
        i += 1
    lib.box("garage", (3.0, 0.1, 2.6), (2.5, 3.05, 1.3), lib.mat_planks("#8a8e92", "#868a8e", "#6f7378", length=8, plank=0.12))
    lib.box("awning", (2.6, 0.9, 0.12), (-4.0, 2.7, 2.6), lib.mat("#4f6b52", 0.7), rot=(-12, 0, 0))
    for tx in (-6.5, -1.0, 6.0):
        lib.cyl(f"trunk{tx}", 0.08, 2.0, (tx, 1.8, 1.0), lib.mat("#5e4634", 0.8))
        for k, (dx, dz, r) in enumerate(((0, 2.4, 0.75), (-0.45, 2.0, 0.55), (0.45, 2.05, 0.55))):
            lib.ico(f"canopy{tx}_{k}", r, (tx + dx, 1.8, dz), lib.mat("#5f7f55", 0.8), subdiv=1)
    for px in (0.3, 4.6):
        lib.box(f"planter{px}", (0.6, 0.6, 0.5), (px, 2.6, 0.25), lib.mat("#8f8f8a", 0.7))
        lib.ico(f"bush{px}", 0.38, (px, 2.6, 0.7), lib.mat("#5a7a50", 0.8), subdiv=1)
    # bicicleta
    bm = lib.mat("#4d6f9c", 0.35, metal=0.4)
    for k, cx in enumerate((3.2, 4.25)):
        lib.tube(f"wheel{k}", [(cx + 0.33 * math.cos(a / 24 * 2 * math.pi), 2.2,
                                0.34 + 0.33 * math.sin(a / 24 * 2 * math.pi)) for a in range(25)], 0.02, lib.mat("#222", 0.6))
    lib.tube("frame", [(3.2, 2.2, 0.34), (3.6, 2.2, 0.8), (4.25, 2.2, 0.34), (3.75, 2.2, 0.34), (3.2, 2.2, 0.34)], 0.022, bm)
    lib.tube("frame2", [(3.6, 2.2, 0.8), (3.55, 2.2, 0.95), (4.1, 2.2, 0.92), (4.25, 2.2, 0.34)], 0.022, bm)


# ================================================================== sala / pasillo
DOOR_X = 2.95


def door_leaf(name, x, y, w=0.85, h=2.05, open_deg=0, color=P["white"]):
    piv = lib.empty(name + "_pivot", (x - w / 2, y, 0), rot=(0, 0, open_deg))
    m = lib.mat_textured(color, 0.55, 0.05, 20)
    lib.box(name, (w, 0.045, h), (w / 2, 0, h / 2), m, parent=piv, bevel=0.005)
    for i, z in enumerate((0.55, 1.5)):
        lib.box(f"{name}_panel{i}", (w * 0.7, 0.012, 0.75), (w / 2, -0.028, z), m, parent=piv, bevel=0.01)
    lib.sphere(name + "_knob", 0.035, (w - 0.1, -0.06, 1.0), lib.mat(P["gold"], 0.25, metal=0.9), parent=piv)
    return piv


def living(door_open=True):
    w, d, h = 8.0, 6.0, 2.7
    wm = lib.mat_textured(P["wall2"], rough=0.9, bump=0.03, scale=6, name="wall_living")
    lib.plane("floor", w, d, (0, 0, 0), lib.mat_planks(P["wood"], P["wood2"], P["wood_dark"]))
    lib.plane("wall_left", d, h, (-w / 2, 0, h / 2), wm, rot=(90, 0, 90))
    lib.plane("wall_right", d, h, (w / 2, 0, h / 2), wm, rot=(90, 0, -90))
    lib.plane("ceiling", w, d, (0, 0, h), lib.mat("#e8e8e6", 0.9), rot=(180, 0, 0))
    # pared del fondo con hueco de puerta (baño)
    x0, x1 = DOOR_X - 0.45, DOOR_X + 0.45
    lib.box("wb_left", (x0 + w / 2, 0.1, h), ((-w / 2 + x0) / 2, d / 2 + 0.05, h / 2), wm)
    lib.box("wb_right", (w / 2 - x1, 0.1, h), ((x1 + w / 2) / 2, d / 2 + 0.05, h / 2), wm)
    lib.box("wb_top", (0.9, 0.1, h - 2.1), (DOOR_X, d / 2 + 0.05, 2.1 + (h - 2.1) / 2), wm)
    trim = lib.mat(P["trim"], 0.5)
    for nm, sz, loc in (("jamb_l", (0.06, 0.14, 2.12), (x0 - 0.03, d / 2, 1.06)),
                        ("jamb_r", (0.06, 0.14, 2.12), (x1 + 0.03, d / 2, 1.06)),
                        ("jamb_t", (1.02, 0.14, 0.06), (DOOR_X, d / 2, 2.13))):
        lib.box(nm, sz, loc, trim)
    lib.box("base_back", (w, 0.03, 0.1), (0, d / 2 - 0.015, 0.05), trim)
    # baño visible por la puerta
    lib.plane("bath_floor", 2, 2, (DOOR_X, d / 2 + 1, 0.001), lib.mat_tiles("#d9dadb", "#a9abae", 0.3, 0.3))
    lib.plane("bath_wall", 2, h, (DOOR_X, d / 2 + 1.8, h / 2), lib.mat_tiles(), rot=(90, 0, 0))
    lib.box("bath_band", (2, 0.02, 0.1), (DOOR_X, d / 2 + 1.79, 1.1), lib.mat_tiles(P["navy"], "#1e2533", 0.3, 0.1))
    lib.light("bath_light", "POINT", (DOOR_X, d / 2 + 1.0, 2.2), 40, "#eef2f6", size=0.3)
    door_leaf("bath_door", DOOR_X, d / 2, open_deg=100 if door_open else 0)
    # muebles
    lib.box("tv_stand", (1.7, 0.42, 0.5), (-2.6, 2.7, 0.25), lib.mat("#2a2b2e", 0.5), bevel=0.01)
    for i in range(3):
        lib.box(f"tv_cub{i}", (0.5, 0.02, 0.36), (-3.15 + i * 0.55, 2.485, 0.25), lib.mat("#1c1d20", 0.6))
        books(-3.38 + i * 0.55, 2.6, 0.08, 0.44, 0.3, i * 5)
    lib.box("tv", (1.3, 0.05, 0.76), (-2.6, 2.8, 0.95), lib.mat("#111214", 0.15, 0.7))
    lib.box("wall_shelf", (1.0, 0.22, 0.03), (-2.6, 2.88, 1.85), lib.mat(P["wood_dark"], 0.6))
    lib.box("shelf_item", (0.1, 0.1, 0.2), (-2.9, 2.88, 1.97), lib.mat("#8c4f4a", 0.6))
    plant(-3.6, 2.5, 1.1)
    sofa = lib.mat_textured("#7c7f84", 0.95, 0.35, 90, name="sofa")
    lib.box("sofa_base", (2.0, 0.85, 0.42), (0.2, 2.5, 0.21), sofa, bevel=0.06)
    lib.box("sofa_back", (2.0, 0.22, 0.5), (0.2, 2.85, 0.65), sofa, bevel=0.08)
    lib.box("sofa_armL", (0.2, 0.85, 0.6), (-0.8, 2.5, 0.3), sofa, bevel=0.07)
    lib.box("sofa_armR", (0.2, 0.85, 0.6), (1.2, 2.5, 0.3), sofa, bevel=0.07)
    for i in range(3):
        lib.box(f"cush{i}", (0.58, 0.7, 0.14), (-0.42 + i * 0.6, 2.45, 0.49), sofa, bevel=0.06)
    lib.box("coffee", (1.0, 0.55, 0.05), (0.2, 1.4, 0.4), lib.mat(P["wood"], 0.45), bevel=0.01)
    for dx in (-0.45, 0.45):
        for dy in (-0.22, 0.22):
            lib.cyl(f"cleg{dx}{dy}", 0.02, 0.38, (0.2 + dx, 1.4 + dy, 0.19), lib.mat(P["wood_dark"], 0.5))
    lib.box("tray_item", (0.25, 0.18, 0.06), (0.1, 1.4, 0.45), lib.mat("#3c3a38", 0.5))
    rug(0.2, 1.4, 3.0, 1.9)
    bookshelf(1.95, 2.78, w=0.75, h=1.75)
    lib.box("cabinet", (0.8, 0.4, 0.85), (-1.6, 2.75, 0.43), lib.mat(P["wood"], 0.5), bevel=0.01)
    lib.box("hooks", (0.7, 0.04, 0.05), (-1.6, 2.97, 1.75), lib.mat(P["wood_dark"], 0.6))
    lib.box("coat1", (0.22, 0.12, 0.6), (-1.75, 2.9, 1.42), lib.mat_textured("#3c4352", 0.9, 0.2, 60), bevel=0.04)
    lib.box("coat2", (0.22, 0.12, 0.52), (-1.45, 2.9, 1.46), lib.mat_textured("#6b737e", 0.9, 0.2, 60), bevel=0.04)
    lib.cyl("lamp_cord", 0.008, 0.3, (0.2, 1.4, 2.55), lib.mat("#333", 0.5))
    lib.cyl("ceiling_lamp", 0.25, 0.08, (0.2, 1.4, 2.38), lib.mat("#ecebe6", 0.6, emit=0.6))
    lights_interior(sun_rot=(55, 0, 35), sun=2.4, fill=220)


def wall_clock(x, y, z, r=0.17, name="clock"):
    """Reloj de pared mirando a -Y. Devuelve (minutero, horario) para animar (rot Y)."""
    lib.cyl(name, r, 0.04, (x, y, z), lib.mat("#2b2b2b", 0.4), rot=(90, 0, 0))
    lib.cyl(name + "_face", r * 0.9, 0.045, (x, y - 0.002, z), lib.mat("#eeeeea", 0.5), rot=(90, 0, 0))
    hands = []
    for nm, ln, wd in (("min", r * 0.75, 0.012), ("hour", r * 0.5, 0.018)):
        piv = lib.empty(f"{name}_{nm}", (x, y - 0.03, z))
        lib.box(f"{name}_{nm}_hand", (wd, 0.006, ln), (0, 0, ln / 2), lib.mat("#1a1a1a", 0.4), parent=piv)
        hands.append(piv)
    for k in range(12):
        a = k * math.pi / 6
        lib.box(f"{name}_tick{k}", (0.01, 0.006, 0.025),
                (x + math.cos(a) * r * 0.78, y - 0.026, z + math.sin(a) * r * 0.78),
                lib.mat("#333", 0.5), rot=(0, -math.degrees(a) + 90, 0))
    return hands


# ================================================================== baño
def bathroom():
    lib.world("#d5dbe2", 0.6)
    lib.light("key", "AREA", (-1.0, -1.5, 2.6), 160, "#f2f0ea", size=2.5, rot=(35, 0, -20))
    lib.light("top", "AREA", (0.4, 0.3, 2.6), 90, "#eef2f6", size=1.5)
    tiles = lib.mat_tiles()
    band = lib.mat_tiles(P["navy"], "#1e2533", 0.3, 0.14)
    # pared del fondo con hueco para el espejo (reflejo = "mundo" detrás)
    mx, mz, mw, mh = 0.55, 1.55, 0.9, 0.75
    lib.box("wl", (mx - mw / 2 + 2.5, 0.1, 2.7), ((-2.5 + mx - mw / 2) / 2, 1.05, 1.35), tiles)
    lib.box("wr", (2.5 - mx - mw / 2, 0.1, 2.7), ((mx + mw / 2 + 2.5) / 2, 1.05, 1.35), tiles)
    lib.box("wbot", (mw, 0.1, mz - mh / 2), (mx, 1.05, (mz - mh / 2) / 2), tiles)
    lib.box("wtop", (mw, 0.1, 2.7 - mz - mh / 2), (mx, 1.05, (2.7 + mz + mh / 2) / 2), tiles)
    lib.box("band", (5, 0.11, 0.14), (0, 1.04, 1.02), band)
    lib.box("band2", (5, 0.11, 0.04), (0, 1.04, 1.12), lib.mat(P["navy"], 0.3))
    lib.plane("wall_left", 4, 2.7, (-2.2, -0.5, 1.35), tiles, rot=(90, 0, 90))
    lib.plane("floor", 5, 5, (0, -0.5, 0), lib.mat_tiles("#d9dadb", "#a9abae", 0.3, 0.3))
    # marco del espejo
    fr = lib.mat("#141414", 0.3, 0.5)
    for nm, sz, loc in (("mf_t", (mw + 0.06, 0.05, 0.03), (mx, 1.0, mz + mh / 2 + 0.015)),
                        ("mf_b", (mw + 0.06, 0.05, 0.03), (mx, 1.0, mz - mh / 2 - 0.015)),
                        ("mf_l", (0.03, 0.05, mh), (mx - mw / 2 - 0.015, 1.0, mz)),
                        ("mf_r", (0.03, 0.05, mh), (mx + mw / 2 + 0.015, 1.0, mz))):
        lib.box(nm, sz, loc, fr)
    # "reflejo": pared de azulejo detrás del espejo, ligeramente azulada
    lib.plane("mirror_world", 3, 2.7, (mx, 2.3, 1.35), lib.mat_tiles("#dfe6ee", "#b8c2cc"), rot=(90, 0, 0))
    lib.box("mband", (3, 0.02, 0.14), (mx, 2.29, 1.02), band)
    lib.light("mirror_light", "AREA", (mx, 1.3, 2.4), 60, "#e9f0f7", size=1.0)
    # lavabo y vaso con cepillos
    lib.box("counter", (1.6, 0.55, 0.08), (0.55, 0.72, 0.86), lib.mat("#e8e8e6", 0.2, 0.6), bevel=0.02)
    lib.box("cabinet", (1.55, 0.5, 0.82), (0.55, 0.74, 0.41), lib.mat("#dcdcda", 0.5), bevel=0.01)
    lib.cyl("cup", 0.05, 0.12, (1.05, 0.75, 0.96), lib.mat(P["blue_dark"], 0.3), r2=0.055)
    for i, c in enumerate(("#a8584f", "#b09654", "#5f7d63", "#6f5a80")):
        lib.cyl(f"brush{i}", 0.008, 0.2, (1.03 + (i % 2) * 0.03, 0.74 + (i // 2) * 0.03, 1.07),
                lib.mat(c, 0.4), rot=(8 - i * 5, -10 + i * 6, 0))
    lib.box("outlet", (0.08, 0.02, 0.12), (1.35, 0.99, 1.25), lib.mat("#efefed", 0.4))
    return (mx, mz)


# ================================================================== puerta con pestillo
def door_closeup():
    lib.world("#d5dbe2", 0.6)
    lib.light("key", "AREA", (1.2, -1.6, 2.2), 140, "#f2efe8", size=2.0, rot=(45, 0, 35))
    lib.light("fill", "AREA", (-1.0, -1.2, 1.6), 50, "#e6edf5", size=2.0, rot=(60, 0, -40))
    tiles = lib.mat_tiles()
    band = lib.mat_tiles(P["navy"], "#1e2533", 0.3, 0.14)
    for side, x in (("l", -1.1), ("r", 1.6)):
        lib.box(f"tile_{side}", (1.4, 0.1, 2.7), (x, 0.08, 1.35), tiles)
        lib.box(f"band_{side}", (1.4, 0.11, 0.28), (x, 0.07, 1.6), band)
    lib.box("jamb_l", (0.07, 0.16, 2.15), (-0.37, 0.0, 1.07), lib.mat(P["trim"], 0.5))
    lib.box("jamb_r", (0.07, 0.16, 2.15), (0.87, 0.0, 1.07), lib.mat(P["trim"], 0.5))
    lib.box("jamb_t", (1.31, 0.16, 0.07), (0.25, 0.0, 2.17), lib.mat(P["trim"], 0.5))
    door_leaf("door", 0.25, 0.02, w=1.1, h=2.12)
    gold = lib.mat(P["gold"], 0.22, metal=0.9)
    lib.box("bolt_plate", (0.2, 0.02, 0.06), (0.62, -0.012, 1.32), gold, bevel=0.004)
    lib.box("keeper", (0.07, 0.03, 0.07), (0.86, -0.08, 1.32), gold, bevel=0.004)
    bolt = lib.empty("bolt", (0.56, -0.03, 1.32))
    lib.cyl("bolt_rod", 0.014, 0.16, (0, 0, 0), gold, rot=(0, 90, 0), parent=bolt)
    lib.cyl("bolt_handle", 0.008, 0.045, (0.0, -0.015, 0.02), gold, parent=bolt)
    lib.plane("floor", 4, 2, (0.25, -1.0, 0), lib.mat_tiles("#d9dadb", "#a9abae", 0.3, 0.3))
    return bolt
