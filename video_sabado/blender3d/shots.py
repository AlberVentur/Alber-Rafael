"""
Planos del video. Cada función recibe `ctx` (dict con el beat, fps, nº de
frames y rutas) y construye/anima la escena actual.
Los tiempos coinciden con los cues de sonido de src/scenes (2D).
"""
import math

from mathutils import Vector

import lib
import sets
from char3d import Character


def _ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def _seg(u, a, b):
    return max(0.0, min(1.0, (u - a) / (b - a)))


def _face_towards(obj, target, roll=0.0):
    d = Vector(target) - Vector(obj.location)
    e = d.normalized().to_track_quat("-Y", "Z").to_euler()
    e.y += math.radians(roll)
    obj.rotation_euler = e


def _blinks(ch, n, fps, period=2.6, offset=0.4, eyes="open", look=(0, 0), mouth=None, t0=0.0, t1=None):
    t1 = t1 if t1 is not None else n / fps
    t = t0 + offset
    while t < t1 - 0.2:
        f = int(t * fps) + 1
        ch.blink(f, eyes, look, mouth)
        t += period


# ------------------------------------------------------------------ habitación
CLOSE_CAM = (0.5, 1.6, 1.12)


def _sleeper(target):
    ch = Character("you", body=False)
    ch.root.location = sets.HEAD_POS
    _face_towards(ch.root, target, roll=-12)
    return ch


def bedroom_wide(ctx):
    sets.bedroom()
    n, fps = ctx["n"], ctx["fps"]
    ch = _sleeper((0.9, -1.0, 2.6))
    ch.expr(1, "closed")
    ch.finalize()
    half = n // 2
    lib.camera([(1, (2.3, -2.6, 2.25), (-0.7, 1.9, 0.8), 20),
                (half, (2.1, -2.2, 2.15), (-0.6, 1.9, 0.8), 20),
                (half + 1, (1.0, 0.3, 1.55), (-0.25, 2.3, 0.75), 24),
                (n, (0.9, 0.5, 1.5), (-0.25, 2.3, 0.75), 24)])
    # respiración: la manta sube y baja
    import bpy
    lump = bpy.data.objects["body_lump"]
    for f in range(1, n + 1, 6):
        lump.scale = (0.36, 0.75, 0.12 + 0.012 * math.sin(f / fps * 2 * math.pi * 0.35))
        lump.keyframe_insert("scale", frame=f)


def phone(ctx):
    sets.bedroom()
    import bpy
    n, fps = ctx["n"], ctx["fps"]
    bpy.data.objects.remove(bpy.data.objects["phone_small"], do_unlink=True)
    ph = lib.empty("phone", (0.92, 2.6, 0.565), rot=(0, 0, 12))
    lib.box("phone_body", (0.075, 0.155, 0.009), (0, 0, 0), lib.mat("#1d1d1f", 0.25, 0.6), parent=ph, bevel=0.008)
    scr_a = lib.plane("screen_a", 0.068, 0.146, (0, 0, 0.0047), lib.mat_image(ctx["tex"]["phone_a"], 1.2), parent=ph)
    scr_b = lib.plane("screen_b", 0.068, 0.146, (0, 0, 0.0048), lib.mat_image(ctx["tex"]["phone_b"], 1.2), parent=ph)
    for o, on in ((scr_a, True), (scr_b, False)):
        o.scale = (1, 1, 1) if on else (0, 0, 0)
        o.keyframe_insert("scale", frame=1)
    f_ring = int(0.15 * n) + 1
    scr_a.scale, scr_b.scale = (0, 0, 0), (1, 1, 1)
    scr_a.keyframe_insert("scale", frame=f_ring)
    scr_b.keyframe_insert("scale", frame=f_ring)
    lib.set_interp(scr_a)
    lib.set_interp(scr_b)
    for f in range(1, n + 1):
        u = (f - 1) / n
        ring = 0.12 < u < 0.92
        j = 0.0025 * math.sin(f * 2.3) if ring else 0.0
        ph.location = (0.92 + j, 2.6 + j * 0.6, 0.565)
        ph.rotation_euler = (0, 0, math.radians(12 + (1.2 * math.sin(f * 1.7) if ring else 0)))
        ph.keyframe_insert("location", frame=f)
        ph.keyframe_insert("rotation_euler", frame=f)
    lib.camera([(1, (0.98, 2.2, 0.98), (0.88, 2.63, 0.56), 42),
                (n, (0.97, 2.27, 0.93), (0.9, 2.62, 0.56), 46)])


def _close_cam(n, z0=1.0, z1=1.08):
    lib.camera([(1, CLOSE_CAM, sets.HEAD_POS, 36),
                (n, (CLOSE_CAM[0] - 0.05, CLOSE_CAM[1] + 0.06, CLOSE_CAM[2]), sets.HEAD_POS, 36 * z1 / z0)])


def wake(ctx):
    sets.bedroom()
    n, fps = ctx["n"], ctx["fps"]
    ch = _sleeper(CLOSE_CAM)
    F = lambda u: int(u * n) + 1  # noqa: E731
    ch.expr(1, "closed")
    ch.expr(F(0.2), "sleepy", (0, -0.2))
    ch.blink(F(0.32), "sleepy")
    ch.expr(F(0.45), "open", (0.2, 0.3))
    ch.blink(F(0.52), "open", (0.2, 0.3))
    ch.expr(F(0.62), "happy", mouth="smile")
    ch.finalize()
    # brazos que se estiran desde la manta
    blk = lib.mat("#0b0b0b", 0.35, 0.4, name="limb_black")
    for side, sx in (("L", 1), ("R", -1)):
        piv = lib.empty(f"stretch{side}", (sets.BED_X + sx * 0.4, 2.5, 0.62))
        lib.cyl(f"sarm{side}", 0.03, 0.55, (0, 0, 0), blk, parent=piv, offset_z=0.27)
        lib.sphere(f"shand{side}", 0.045, (0, 0, 0.56), blk, parent=piv)
        for f in range(1, n + 1, 2):
            u = (f - 1) / n
            st = _ease(_seg(u, 0.38, 0.52)) * (1 - _ease(_seg(u, 0.72, 0.88)))
            piv.rotation_euler = (math.radians(-100 + 85 * st), math.radians(sx * 25 * st), 0)
            piv.scale = (1, 1, max(0.001, st))
            piv.keyframe_insert("rotation_euler", frame=f)
            piv.keyframe_insert("scale", frame=f)
    _close_cam(n, 1.0, 1.1)


def surprise(ctx):
    sets.bedroom()
    n, fps = ctx["n"], ctx["fps"]
    ch = _sleeper(CLOSE_CAM)
    F = lambda u: int(u * n) + 1  # noqa: E731
    ch.expr(1, "open", (0.1, 0.1))
    ch.blink(F(0.12), "open", (0.1, 0.1))
    ch.expr(F(0.22), "open", (0.0, -1.0))            # mira hacia abajo
    ch.expr(F(0.45), "wide", (0, 0), mouth="o", brows=True)
    ch.expr(F(0.62), "smirk", (0.3, 0.1), mouth="smile")
    ch.blink(F(0.8), "smirk", (0.3, 0.1), mouth="smile")
    ch.finalize()
    f45, f62 = F(0.45), F(0.62)
    lib.camera([(1, CLOSE_CAM, sets.HEAD_POS, 38),
                (f45 - 1, (0.47, 1.64, 1.12), sets.HEAD_POS, 41),
                (f45, (0.47, 1.64, 1.12), sets.HEAD_POS, 47),
                (f62 - 1, (0.47, 1.66, 1.12), sets.HEAD_POS, 48),
                (f62, (0.46, 1.66, 1.12), sets.HEAD_POS, 42),
                (n, (0.44, 1.7, 1.12), sets.HEAD_POS, 44)])


# ------------------------------------------------------------------ calle
def street(ctx):
    sets.street()
    n, fps = ctx["n"], ctx["fps"]
    t = Character("tono", shirt=sets.P["orange"], pants=None, hair="short", headband="#e8e8e4",
                  shoes="#e8e8e4")
    t.root.rotation_euler = (0, 0, math.radians(90))
    t.expr(1, "happy")
    t.finalize()
    for f in range(1, n + 1):
        tt = (f - 1) / fps
        t.root.location = (-5.5 + 11.0 * (f - 1) / n, 0.8, 0)
        t.root.keyframe_insert("location", frame=f)
        t.pose(f, phase=tt * 2 * math.pi * 1.6, run=True)
    lib.camera([(1, (-1.6, -5.8, 1.6), (-0.6, 1.0, 1.25), 30),
                (n, (-0.8, -5.8, 1.6), (0.9, 1.0, 1.25), 30)])


# ------------------------------------------------------------------ casa
def hallway(ctx):
    sets.living(door_open=True)
    hands = sets.wall_clock(-0.6, 2.97, 2.05)
    n, fps = ctx["n"], ctx["fps"]
    ch = Character("you", shirt=sets.P["tee"], pants=sets.P["jeans"])
    ch.expr(1, "open", (0.4, 0))
    _blinks(ch, n, fps, 1.7, 0.6, "open", (0.4, 0))
    ch.finalize()
    a, b = Vector((0.4, 0.2, 0)), Vector((sets.DOOR_X, 2.55, 0))
    yaw = math.degrees(math.atan2((b - a).x, -(b - a).y))
    for f in range(1, n + 1):
        tt = (f - 1) / fps
        u = (f - 1) / n
        k = _ease(_seg(u, 0.0, 0.95)) * 0.65 + 0.35 * _seg(u, 0.0, 0.95)
        ch.root.location = a.lerp(b, k)
        ch.root.rotation_euler = (0, 0, math.radians(yaw))
        ch.root.keyframe_insert("location", frame=f)
        ch.root.keyframe_insert("rotation_euler", frame=f)
        ch.pose(f, phase=tt * 2 * math.pi * 1.3 if u < 0.95 else None)
    lib.camera([(1, (-1.4, -2.6, 1.75), (1.4, 2.2, 1.0), 26),
                (n, (-0.8, -2.4, 1.75), (2.3, 2.4, 1.0), 26)])


def mirror(ctx):
    mx, mz = sets.bathroom()
    n, fps = ctx["n"], ctx["fps"]
    F = lambda u: int(u * n) + 1  # noqa: E731
    me = Character("you", shirt=sets.P["tee"], pants=sets.P["jeans"])
    me.root.location = (-0.25, -0.15, -0.05)
    me.root.rotation_euler = (0, 0, math.radians(-12))
    refl = Character("refl", shirt=sets.P["tee"], pants=sets.P["jeans"])
    refl.root.location = (mx + 0.05, 1.75, -0.3)
    refl.root.rotation_euler = (0, 0, math.radians(8))
    for ch, look in ((me, (0.5, 0.0)), (refl, (-0.3, 0.0))):
        ch.expr(1, "open", look)
        ch.blink(F(0.18), "open", look)
        ch.expr(F(0.3), "happy", mouth="smile")
        ch.expr(F(0.7), "smirk", look, mouth="smile")
        ch.finalize()
        ch.pose(1)
    lib.camera([(1, (0.25, -1.75, 1.55), (0.25, 0.9, 1.4), 30),
                (n, (0.25, -1.6, 1.55), (0.25, 0.9, 1.42), 32)])


def living(ctx):
    sets.living(door_open=False)
    hands = sets.wall_clock(-0.6, 2.97, 2.05)
    n, fps = ctx["n"], ctx["fps"]
    for f in range(1, n + 1, 3):
        tt = (f - 1) / fps
        hands[0].rotation_euler = (0, math.radians(tt * 6 * 6), 0)
        hands[0].keyframe_insert("rotation_euler", frame=f)
    lib.camera([(1, (0.4, -2.9, 2.2), (0.3, 2.0, 0.9), 18),
                (n, (0.4, -2.6, 2.15), (0.3, 2.0, 0.9), 18.5)])


def door_lock(ctx):
    bolt = sets.door_closeup()
    n, fps = ctx["n"], ctx["fps"]
    blk = lib.mat("#0b0b0b", 0.35, 0.4, name="limb_black")
    hand = lib.empty("hand")
    lib.sphere("hand_ball", 0.055, (0, 0, 0), blk, parent=hand)
    lib.sphere("finger", 0.022, (-0.05, -0.01, 0.01), blk, parent=hand, scale=(1.8, 1, 1))
    lib.cyl("forearm", 0.032, 0.9, (0.45, -0.25, -0.12), blk, rot=(0, 70, 28), parent=hand)
    for f in range(1, n + 1):
        u = (f - 1) / n
        k = _ease(_seg(u, 0.45, 0.6))
        bx = 0.56 + 0.24 * k
        bolt.location = (bx, -0.03, 1.32)
        bolt.keyframe_insert("location", frame=f)
        reach = _ease(_seg(u, 0.25, 0.45)) * (1 - _ease(_seg(u, 0.72, 0.9)))
        hand.location = (bx + 0.07 + (1 - reach) * 0.9, -0.09 - (1 - reach) * 0.4, 1.36 - (1 - reach) * 0.2)
        hand.keyframe_insert("location", frame=f)
    lib.camera([(1, (0.7, -0.95, 1.38), (0.64, 0.0, 1.3), 40),
                (n, (0.7, -0.78, 1.36), (0.66, 0.0, 1.3), 42)])


def outro(ctx):
    sets.living(door_open=False)
    hands = sets.wall_clock(sets.DOOR_X, 2.97, 2.4, r=0.12, name="clk2")
    n, fps = ctx["n"], ctx["fps"]
    vt = ctx["voice_local"] or 0.4
    for f in range(1, n + 1, 2):
        tt = (f - 1) / fps
        hands[0].rotation_euler = (0, math.radians(tt * 360 * 2.5), 0)
        hands[1].rotation_euler = (0, math.radians(tt * 30 * 2.5 + 60), 0)
        hands[0].keyframe_insert("rotation_euler", frame=f)
        hands[1].keyframe_insert("rotation_euler", frame=f)
    DX = sets.DOOR_X
    txt = lib.text3d("title", "40 minutos.", 0.2, (DX, 2.55, 1.55),
                     lib.mat("#2f3b52", 0.45, name="title"), extrude=0.035, rot=(90, 0, 0))
    f0 = int(vt * fps) + 1
    for f, s in ((1, 0.0), (f0, 0.0), (f0 + 5, 1.12), (f0 + 9, 1.0)):
        txt.scale = (s, s, s)
        txt.keyframe_insert("scale", frame=f)
    lib.camera([(1, (DX - 0.1, 0.6, 1.45), (DX, 3.0, 1.45), 30),
                (n, (DX - 0.05, 0.9, 1.45), (DX, 3.0, 1.45), 30)])


SHOTS = dict(bedroom_wide=bedroom_wide, phone=phone, street=street, wake=wake, surprise=surprise,
             hallway=hallway, mirror=mirror, living=living, door_lock=door_lock, outro=outro)
