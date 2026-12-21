"""Composición de fotogramas (escenas + fundidos + subtítulos) y exportación con moviepy."""
import math

import numpy as np
from PIL import Image

import config
from src.painter import Painter
from src.scenes import make_scene


_VIG = None


def grade(img, t=0.0):
    """Filtro de 'look': baja saturación y contraste, tinte cálido, viñeta y grano."""
    global _VIG
    a = np.asarray(img, dtype=np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * config.GRADE_SATURATION
    a = (a - 128) * config.GRADE_CONTRAST + 128 + config.GRADE_LIFT * (1 - a / 255)
    a = 255 * (np.clip(a, 0, 255) / 255) ** getattr(config, "GRADE_GAMMA", 1.0)
    a *= getattr(config, "GRADE_EXPOSURE", 1.0)
    a[..., 0] += config.GRADE_WARMTH
    a[..., 2] -= config.GRADE_WARMTH
    if _VIG is None or _VIG.shape != lum.shape:
        h, w = lum.shape
        yy, xx = np.mgrid[0:h, 0:w]
        d = ((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2
        _VIG = (1 - config.VIGNETTE * np.clip(d - 0.3, 0, None) / 1.7).astype(np.float32)
    a *= _VIG[..., None]
    if config.GRAIN:
        rng = np.random.default_rng(int(t * 1000))
        a += rng.normal(0, config.GRAIN, lum.shape).astype(np.float32)[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


class Compositor:
    def __init__(self, timeline):
        self.timeline = timeline
        self.scenes = [make_scene(b) for b in timeline]

    def _index(self, t):
        for i, b in enumerate(self.timeline):
            if t < b.end:
                return i
        return len(self.timeline) - 1

    def frame_image(self, t):
        i = self._index(t)
        b = self.timeline[i]
        img = self.scenes[i].render(t - b.start)
        # fundido cruzado con la escena anterior
        if i > 0 and t - b.start < config.CROSSFADE:
            prev = self.timeline[i - 1]
            a = (t - b.start) / config.CROSSFADE
            img = Image.blend(self.scenes[i - 1].render(prev.duration - 1e-3), img, a)
        if getattr(config, "WHIP", 0):
            img = self._whip(img, t, i, b)
        # fundido a negro al final
        tail = self.timeline[-1].end - t
        if tail < 0.8:
            img = Image.blend(Image.new("RGB", img.size), img, max(0.0, tail / 0.8))
        img = grade(img, t)
        if config.SHOW_SUBTITLES:
            img = self._subtitle(img, t)
        if getattr(config, "CAPTIONS", None) == "pop":
            img = self._captions(img, t)
        return img

    def _whip(self, img, t, i, b):
        """Barrido rápido con desenfoque de movimiento alrededor de cada corte."""
        w = config.WHIP
        x = None
        if i > 0 and t - b.start < w:
            x = -(1 - (t - b.start) / w)            # entra desde la derecha
        elif i < len(self.timeline) - 1 and b.end - t < w:
            x = (1 - (b.end - t) / w)               # sale hacia la izquierda
        if x is None:
            return img
        k = abs(x) ** 2
        a = np.asarray(img, np.float32)
        shift = int(-math.copysign(1, x) * k * config.WIDTH * 0.35)
        n = 9
        span = int(10 + 160 * k)
        acc = np.zeros_like(a)
        for j in range(n):
            acc += np.roll(a, shift + int((j / (n - 1) - 0.5) * span), axis=1)
        return Image.fromarray(np.clip(acc / n, 0, 255).astype(np.uint8))

    def _captions(self, img, t):
        """Subtítulos animados palabra por palabra (estilo Shorts/TikTok)."""
        for b in self.timeline:
            if not (b.text and b.voice_start is not None):
                continue
            v0, vd = b.voice_start, b.voice_duration
            if not (v0 - 0.05 <= t <= v0 + vd + 0.35):
                continue
            words = b.text.split()
            lens = [len(w) + 2 for w in words]
            tot = sum(lens)
            starts, acc = [], 0
            for L in lens:
                starts.append(v0 + vd * acc / tot)
                acc += L
            cur = max([j for j, s0 in enumerate(starts) if s0 <= t] or [0])
            c0 = (cur // 3) * 3
            chunk = list(range(c0, min(len(words), c0 + 3)))
            p = Painter(img, k=1)
            size = 46
            from src.painter import font
            f = font(size)
            gap = 18
            ws = [p.d.textlength(words[j].upper(), font=f) for j in chunk]
            x = config.WIDTH / 2 - (sum(ws) + gap * (len(ws) - 1)) / 2
            for j, wd in zip(chunk, ws):
                if starts[j] > t:
                    x += wd + gap
                    continue
                age = t - starts[j]
                sc = 1 + 0.18 * math.exp(-12 * age) * math.cos(10 * age) if age < 0.5 else 1
                col = "#ffe14d" if j == cur else "#ffffff"
                p.text(x + wd / 2, config.HEIGHT - 120 - 10 * math.exp(-14 * age), words[j].upper(),
                       int(size * sc), fill=col, stroke=6, stroke_fill="#000000")
                x += wd + gap
            break
        return img

    def _subtitle(self, img, t):
        for b in self.timeline:
            if b.text and b.subtitle and b.voice_start is not None \
                    and b.voice_start - 0.1 <= t <= b.voice_start + b.voice_duration + 0.25:
                p = Painter(img, k=1)
                p.text(config.WIDTH / 2, config.HEIGHT - 52, b.text, 30,
                       fill="#ffffff", stroke=4, stroke_fill="#000000")
                break
        return img

    def make_frame(self, t):
        return np.asarray(self.frame_image(t))

    def cues(self):
        out = []
        for b, s in zip(self.timeline, self.scenes):
            out += [(name, b.start + tl) for name, tl in s.cues()]
            out += b.sfx
        return out


def export(compositor, duration, audio_wav, out_path, fps=None):
    from moviepy import AudioFileClip, VideoClip

    fps = fps or config.FPS
    clip = VideoClip(compositor.make_frame, duration=duration)
    audio = AudioFileClip(str(audio_wav)).subclipped(0, duration)
    clip = clip.with_audio(audio)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    clip.write_videofile(str(out_path), fps=fps, codec="libx264", audio_codec="aac",
                         audio_bitrate="192k", preset="medium", threads=4,
                         ffmpeg_params=["-pix_fmt", "yuv420p", "-crf", "18"], logger="bar")
