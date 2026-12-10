"""Escena provisional para nombres aún sin implementar."""
from src.scenes.base import Scene


class Placeholder(Scene):
    bg_color = "#1f3566"

    def draw(self, p, t, u):
        p.text(640, 360, self.beat.scene, 48)
