"""Composición de fotogramas (escenas + fundidos + subtítulos) y exportación con moviepy."""
import numpy as np
from PIL import Image

import config
from src.painter import Painter
from src.scenes import make_scene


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
        # fundido a negro al final
        tail = self.timeline[-1].end - t
        if tail < 0.8:
            img = Image.blend(Image.new("RGB", img.size), img, max(0.0, tail / 0.8))
        if config.SHOW_SUBTITLES:
            img = self._subtitle(img, t)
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
