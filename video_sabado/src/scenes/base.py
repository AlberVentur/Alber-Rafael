"""Clase base de escena y utilidades de animación."""
import math

from src.painter import Painter


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease(x):
    """ease-in-out suave en [0, 1]."""
    x = clamp(x)
    return x * x * (3 - 2 * x)


def spring(x, freq=11.0, damp=5.5):
    """0 -> 1 con rebote amortiguado (efecto resorte)."""
    if x <= 0:
        return 0.0
    return 1 - math.exp(-damp * x) * math.cos(freq * x)


def back_out(x, k=1.7):
    """Ease con pequeño pase de largo (overshoot)."""
    x = clamp(x) - 1
    return 1 + (k + 1) * x ** 3 + k * x ** 2


def lerp(a, b, x):
    return a + (b - a) * x


def seg(u, a, b):
    """Progreso normalizado de u dentro del tramo [a, b]."""
    return clamp((u - a) / max(b - a, 1e-6))


class Scene:
    """
    Cada escena recibe su Beat (inicio, duración, tiempos de voz) y:
      * background(p) -> dibuja la parte estática (se cachea)
      * draw(p, t, u) -> dibuja lo dinámico; t = segundos locales, u = t/dur
      * camera(t, u)  -> dict(zoom, cx, cy, shake)
      * cues()        -> efectos sincronizados [(nombre, t_local)]
    """

    bg_color = "#ffffff"

    TINTS = {"night": (0.42, 0.48, 0.72), "sunset": (1.06, 0.84, 0.7),
             "afternoon": (1.04, 0.97, 0.88), "dusk": (0.9, 0.78, 0.75)}

    def __init__(self, beat):
        self.beat = beat
        self.dur = beat.duration
        self.opts = getattr(beat, "opts", {}) or {}
        self.mode = self.opts.get("mode")
        self._bg = None

    @property
    def vt(self):
        """Inicio de la voz en tiempo local de la escena."""
        return (self.beat.voice_start - self.beat.start) if self.beat.voice_start is not None else 0.0

    # ---- edición: zooms automáticos ------------------------------------
    EDIT = True                 # False en tarjetas de texto
    PUNCH_MODES = ()            # modos de la escena que llevan «snap zoom»

    def punch(self):
        """¿Lleva acercamiento brusco al empezar la voz? (sorpresa, pánico, gritos)."""
        o = self.opts
        if "punch" in o:
            return bool(o["punch"])
        if o.get("expr") in ("panic", "wide"):
            return True
        txt = (o.get("bubble") or "") + (o.get("speech") or "")
        return "¡" in txt or self.mode in self.PUNCH_MODES

    def punch_time(self):
        return max(0.15, self.vt + 0.05)

    def focus(self):
        """Punto (x, y) hacia el que va el snap zoom; None = centro de la cámara."""
        return None

    def _edit(self, cam, t, u):
        W, H = 1280, 720
        z = cam.get("zoom", 1.0)
        cx, cy = cam.get("cx", W / 2), cam.get("cy", H / 2)
        sh = list(cam.get("shake", (0, 0)))
        k_in = 1 - clamp(t / 0.45)
        e = 1 + 0.09 * k_in * k_in                       # entrada: llega con zoom y se asienta
        e *= 1 + 0.04 * u                                # empuje lento durante la escena
        rem = self.dur - t
        if rem < 0.18:                                   # salida: empuje rápido hacia el corte
            e *= 1 + 0.12 * ease((0.18 - rem) / 0.18)
        if self.punch():
            tp = self.punch_time()
            k = ease(clamp((t - tp) / 0.12))
            if k > 0:
                e *= 1 + 0.18 * k
                fp = self.focus()
                if fp:
                    cx, cy = lerp(cx, fp[0], 0.75 * k), lerp(cy, fp[1], 0.75 * k)
                d = t - tp
                if 0 < d < 0.22:
                    a = 1 - d / 0.22
                    sh[0] += math.sin(t * 95) * 5 * a
                    sh[1] += math.cos(t * 83) * 4 * a
        cam.update(zoom=z * e, cx=cx, cy=cy, shake=tuple(sh))
        return cam

    def background(self, p):
        pass

    def draw(self, p, t, u):
        pass

    def camera(self, t, u):
        return dict(zoom=1.0)

    def cues(self):
        return []

    def render(self, t):
        if self._bg is None:
            self._bg = Painter.blank(self.bg_color)
            self.background(self._bg)
        p = self._bg.copy()
        u = clamp(t / self.dur)
        self.draw(p, t, u)
        cam = dict(self.camera(t, u))
        if self.EDIT:
            cam = self._edit(cam, t, u)
        img = p.camera(**cam)
        tint = self.opts.get("tint")
        if tint:
            import numpy as np
            from PIL import Image
            a = np.asarray(img, np.float32) * np.array(self.TINTS[tint], np.float32)
            img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        for ft in self.flashes():
            d = t - ft
            if 0 <= d < 0.18:
                from PIL import Image as _I
                img = _I.blend(img, _I.new("RGB", img.size, (255, 255, 255)), 0.75 * (1 - d / 0.18))
        return img

    def flashes(self):
        """Instantes (tiempo local) con destello blanco."""
        return []

    @staticmethod
    def blink_at(t, period=3.1, offset=0.0):
        x = (t + offset) % period
        return clamp(1 - abs(x - 0.08) / 0.08) if x < 0.16 else 0.0

    @staticmethod
    def breathe(t, amp=1.5, f=0.35):
        return math.sin(t * 2 * math.pi * f) * amp
