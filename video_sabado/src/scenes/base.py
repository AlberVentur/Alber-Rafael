"""Clase base de escena y utilidades de animación."""
import math

from src.painter import Painter


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease(x):
    """ease-in-out suave en [0, 1]."""
    x = clamp(x)
    return x * x * (3 - 2 * x)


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
        img = p.camera(**self.camera(t, u))
        tint = self.opts.get("tint")
        if tint:
            import numpy as np
            from PIL import Image
            a = np.asarray(img, np.float32) * np.array(self.TINTS[tint], np.float32)
            img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        return img

    @staticmethod
    def blink_at(t, period=3.1, offset=0.0):
        x = (t + offset) % period
        return clamp(1 - abs(x - 0.08) / 0.08) if x < 0.16 else 0.0

    @staticmethod
    def breathe(t, amp=1.5, f=0.35):
        return math.sin(t * 2 * math.pi * f) * amp
