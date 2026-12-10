"""
Personaje 3D: cabeza negra brillante, ojos blancos expresivos (con párpados),
pelo rizado castaño claro tipo casquete y extremidades finas negras.

Rig = jerarquía de empties (sin huesos) animada por keyframes:
  root (pies) -> hips -> chest -> neck -> head
  hips -> hip.L/R -> knee.L/R ; chest -> shoulder.L/R -> elbow.L/R
El personaje mira hacia -Y.
"""
import math

import bmesh
import bpy
from mathutils import Vector

import lib

R = 0.22            # radio de la cabeza
BLACK = "#0b0b0b"


def _head_material():
    # negro con brillo sutil (barniz/clearcoat)
    return lib.mat("#0a0a0a", rough=0.28, spec=0.55, coat=0.4, name="head_black")


def _hair_cap(name, r, parent, color, short=False):
    """Casquete esférico recortado por un plano inclinado (flequillo delante)."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=32, radius=r)
    front, back = (0.42, -0.05) if not short else (0.5, 0.1)
    kill = [v for v in bm.verts
            if v.co.z < r * ((front + back) / 2) + (-(front - back) / 2) * r * (v.co.y / r) * -1 * -1
            and False]
    # z_cut(y) = lineal entre front (y=-r) y back (y=+r)
    kill = [v for v in bm.verts
            if v.co.z < r * (front + (back - front) * (v.co.y / r + 1) / 2)]
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.materials.append(lib.mat_hair(color) if not short else lib.mat("#1c1814", 0.8, 0.2))
    o = lib.link(bpy.data.objects.new(name, me), parent)
    sol = o.modifiers.new("solid", "SOLIDIFY")
    sol.thickness = r * 0.12
    if not short:
        d = o.modifiers.new("lumps", "DISPLACE")
        tex = bpy.data.textures.new(name + "_t", "CLOUDS")
        tex.noise_scale = 0.035
        d.texture = tex
        d.strength = r * 0.07
        d.mid_level = 0.5
        # rizos del borde del flequillo
        n = 15
        for i in range(n):
            a = math.radians(-90 - 75 + 150 * i / (n - 1))  # alrededor de la frente
            y = math.sin(a) * r * 0.98
            x = math.cos(a) * r * 0.98
            zc = r * (front + (back - front) * (y / r + 1) / 2)
            lib.sphere(f"{name}_curl{i}", r * 0.11, (x * 1.02, y * 1.02, zc + r * 0.02),
                       lib.mat_hair(color), parent=parent, segs=16)
    return o


class Character:
    def __init__(self, name="you", shirt=None, pants=None, hair="curly", hair_color="#a8774a",
                 headband=None, body=True, shoes="#0b0b0b"):
        self.name = name
        self.body = body
        blk = lib.mat(BLACK, rough=0.35, spec=0.4, name="limb_black")
        self.root = lib.empty(f"{name}_root")
        if body:
            self.hips = lib.empty(f"{name}_hips", (0, 0, 0.78), self.root)
            self.chest = lib.empty(f"{name}_chest", (0, 0, 0.42), self.hips)
            # torso
            tm = lib.mat_textured(shirt, rough=0.85, bump=0.08, scale=90) if shirt else blk
            self.torso = lib.cyl(f"{name}_torso", 0.17, 0.5, (0, 0, 0.2), tm, parent=self.hips, r2=0.19)
            self.torso.scale = (1, 0.72, 1)
            b = self.torso.modifiers.new("b", "BEVEL")
            b.width, b.segments = 0.06, 4
            if pants:
                pm = lib.mat_textured(pants, rough=0.8, bump=0.12, scale=120)
                lib.cyl(f"{name}_pelvis", 0.175, 0.16, (0, 0, -0.02), pm, parent=self.hips).scale = (1, 0.74, 1)
            lib.cyl(f"{name}_neck", 0.045, 0.16, (0, 0, 0.05), blk, parent=self.chest)
            # piernas
            self.hip, self.knee = {}, {}
            for side, sx in (("L", 1), ("R", -1)):
                h = lib.empty(f"{name}_hip{side}", (sx * 0.085, 0, 0), self.hips)
                lm = lib.mat_textured(pants, 0.8, 0.12, 120) if pants else blk
                lib.cyl(f"{name}_thigh{side}", 0.065 if pants else 0.035, 0.4, (0, 0, 0), lm,
                        parent=h, offset_z=-0.2, r2=0.055 if pants else 0.035)
                k = lib.empty(f"{name}_knee{side}", (0, 0, -0.4), h)
                lib.cyl(f"{name}_shin{side}", 0.052 if pants else 0.032, 0.38, (0, 0, 0), lm,
                        parent=k, offset_z=-0.19, r2=0.048 if pants else 0.03)
                lib.sphere(f"{name}_foot{side}", 0.06, (0, -0.05, -0.38), lib.mat(shoes, 0.5),
                           scale=(0.9, 1.6, 0.6), parent=k, segs=20)
                self.hip[side], self.knee[side] = h, k
            # brazos
            self.sh, self.el = {}, {}
            for side, sx in (("L", 1), ("R", -1)):
                s = lib.empty(f"{name}_sh{side}", (sx * 0.2, 0, 0), self.chest, rot=(0, sx * -8, 0))
                lib.cyl(f"{name}_uarm{side}", 0.03, 0.3, (0, 0, 0), blk, parent=s, offset_z=-0.15)
                if shirt:
                    lib.cyl(f"{name}_sleeve{side}", 0.06, 0.14, (0, 0, 0), tm, parent=s,
                            offset_z=-0.05, r2=0.055)
                e = lib.empty(f"{name}_el{side}", (0, 0, -0.3), s)
                lib.cyl(f"{name}_farm{side}", 0.028, 0.27, (0, 0, 0), blk, parent=e, offset_z=-0.135)
                lib.sphere(f"{name}_hand{side}", 0.045, (0, 0, -0.29), blk, parent=e, segs=20)
                self.sh[side], self.el[side] = s, e
            self.head = lib.empty(f"{name}_head", (0, 0, 0.1 + R * 0.92), self.chest)
        else:
            self.head = lib.empty(f"{name}_head", (0, 0, 0), self.root)
        # cabeza
        lib.sphere(f"{name}_skull", R, (0, 0, 0), _head_material(), parent=self.head, segs=64)
        if hair == "curly":
            _hair_cap(f"{name}_hair", R * 1.02, self.head, hair_color)
        elif hair == "short":
            _hair_cap(f"{name}_hair", R * 1.02, self.head, "#1c1814", short=True)
        if headband:
            lib.cyl(f"{name}_band", R * 1.04, R * 0.16, (0, 0, R * 0.45), lib.mat(headband, 0.6),
                    parent=self.head)
        self._build_face()

    # ------------------------------------------------------------------ cara
    def _surface(self, x, z):
        y = -math.sqrt(max(0.0, 1 - x * x - z * z))
        return Vector((x, y, z)) * R

    def _build_face(self):
        white = lib.mat("#ffffff", rough=0.25, spec=0.5, emit=0.15, name="eye_white")
        pup = lib.mat("#050505", rough=0.15, spec=0.8, name="pupil")
        lidm = _head_material()
        self.eyes = {}
        for side, sx in (("L", 1), ("R", -1)):
            p = self._surface(sx * 0.36, 0.02)
            e = lib.empty(f"{self.name}_eye{side}", p, self.head)
            e.rotation_euler = (-p).to_track_quat("Y", "Z").to_euler()   # -Y local hacia fuera
            e.rotation_euler = p.normalized().to_track_quat("-Y", "Z").to_euler()
            parts = dict(
                white=lib.sphere(f"{self.name}_ew{side}", 1, (0, 0.004, 0), white,
                                 scale=(0.075, 0.03, 0.1), parent=e, segs=32),
                pupil=lib.sphere(f"{self.name}_ep{side}", 1, (0, -0.022, -0.01), pup,
                                 scale=(0.034, 0.012, 0.042), parent=e, segs=24),
                lid=lib.sphere(f"{self.name}_el{side}", 1, (0, -0.006, 0.06), lidm,
                               scale=(0.085, 0.022, 0.07), parent=e, segs=32),
                closed=lib.tube(f"{self.name}_ec{side}", lib.arc_pts(0.065, 0.035, 200, 340), 0.009,
                                white, parent=e, loc=(0, -0.026, 0.0)),
                happy=lib.tube(f"{self.name}_eh{side}", lib.arc_pts(0.065, 0.05, 20, 160), 0.011,
                               white, parent=e, loc=(0, -0.026, -0.03)),
                brow=lib.tube(f"{self.name}_eb{side}", lib.arc_pts(0.06, 0.02, 30, 150), 0.008,
                              white, parent=e, loc=(0, -0.02, 0.12)),
            )
            for k, o in parts.items():
                o["base_scale"] = tuple(o.scale)
            self.eyes[side] = (e, parts)
        mp = self._surface(0.0, -0.42)
        m = lib.empty(f"{self.name}_mouth", mp, self.head)
        m.rotation_euler = mp.normalized().to_track_quat("-Y", "Z").to_euler()
        self.mouth = dict(
            smile=lib.tube(f"{self.name}_ms", lib.arc_pts(0.06, 0.035, 200, 340), 0.008, white,
                           parent=m, loc=(0, -0.012, 0.02)),
            o=lib.sphere(f"{self.name}_mo", 1, (0, 0, 0), white, scale=(0.022, 0.01, 0.028), parent=m),
        )
        for o in self.mouth.values():
            o["base_scale"] = tuple(o.scale)

    def _show(self, o, on, frame, mult=1.0):
        bs = o["base_scale"]
        o.scale = tuple(c * mult for c in bs) if on else (0, 0, 0)
        o.keyframe_insert("scale", frame=frame)

    def expr(self, frame, eyes="open", look=(0.0, 0.0), mouth=None, brows=False):
        """Fija la expresión desde `frame` (interpolación constante)."""
        for side, (e, P) in self.eyes.items():
            vis_white = eyes in ("open", "sleepy", "smirk", "wide")
            self._show(P["white"], vis_white, frame, 1.2 if eyes == "wide" else 1.0)
            self._show(P["pupil"], vis_white, frame, 0.8 if eyes == "wide" else 1.0)
            P["pupil"].location = (look[0] * 0.03, -0.022, -0.01 + look[1] * 0.045)
            P["pupil"].keyframe_insert("location", frame=frame)
            self._show(P["closed"], eyes == "closed", frame)
            self._show(P["happy"], eyes == "happy" or (eyes == "wink" and side == "R"), frame)
            if eyes == "wink" and side == "L":
                self._show(P["white"], True, frame)
                self._show(P["pupil"], True, frame)
            lid_z = {"sleepy": 0.062, "smirk": 0.05}.get(eyes)
            self._show(P["lid"], lid_z is not None, frame)
            P["lid"].location = (0, -0.006, lid_z or 0.06)
            P["lid"].keyframe_insert("location", frame=frame)
            self._show(P["brow"], brows, frame)
        self._show(self.mouth["smile"], mouth == "smile", frame)
        self._show(self.mouth["o"], mouth == "o", frame)

    def blink(self, frame, eyes="open", look=(0, 0), mouth=None):
        self.expr(frame, "closed", look, mouth)
        self.expr(frame + 3, eyes, look, mouth)

    def finalize(self):
        """Interpolación constante para todo lo facial (cambios de expresión secos)."""
        for _, P in self.eyes.values():
            for o in P.values():
                lib.set_interp(o, "CONSTANT")
        for o in self.mouth.values():
            lib.set_interp(o, "CONSTANT")

    # ------------------------------------------------------------------ cuerpo
    def pose(self, frame, phase=None, run=False, arms_up=0.0):
        """Ciclo de caminar/correr según `phase` (radianes); None = de pie."""
        if not self.body:
            return
        s = math.sin(phase) if phase is not None else 0.0
        amp = 0.75 if run else 0.42
        for side, sgn in (("L", 1), ("R", -1)):
            sw = s * sgn
            self.hip[side].rotation_euler = (-sw * amp, 0, 0)
            bend = max(0.0, sw) * (1.2 if run else 0.5) if phase is not None else 0.0
            self.knee[side].rotation_euler = (bend, 0, 0)
            self.hip[side].keyframe_insert("rotation_euler", frame=frame)
            self.knee[side].keyframe_insert("rotation_euler", frame=frame)
            yz = self.sh[side].rotation_euler
            a = sw * amp * 0.9
            up = arms_up * math.radians(160)
            self.sh[side].rotation_euler = (a + -up * 0, yz[1], 0 if not up else -sgn * up)
            self.el[side].rotation_euler = ((-1.3 if run else -0.25) * (1 if phase is not None else 0.2), 0, 0)
            self.sh[side].keyframe_insert("rotation_euler", frame=frame)
            self.el[side].keyframe_insert("rotation_euler", frame=frame)
        bob = abs(math.cos(phase)) * (0.05 if run else 0.02) if phase is not None else 0
        self.hips.location = (0, 0, 0.78 + bob)
        self.hips.keyframe_insert("location", frame=frame)
