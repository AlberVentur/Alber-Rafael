"""Escenas en la habitación: plano general, despertar y sorpresa."""
from src.character import draw_head
from src.scenes import props
from src.scenes.base import Scene, ease, lerp, seg

HEAD_X, HEAD_Y, HEAD_R = 520, 405, 40


class BedroomWide(Scene):
    """Plano general: duerme plácidamente, 'Z z z' flotando. Rótulo SÁBADO."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        y = HEAD_Y + self.breathe(t)
        draw_head(p, HEAD_X, y, HEAD_R, eyes="closed")
        props.bed_blanket(p, 448 + self.breathe(t + 0.3, 1.2))
        # Z z z
        for i in range(3):
            ph = (t * 0.6 + i / 3) % 1
            p.text(HEAD_X + 40 + ph * 50 + i * 6, y - 40 - ph * 90, "z", 18 + ph * 22,
                   fill="#1f3566", stroke=2, stroke_fill="#ffffff")
        # teléfono en la mesita
        p.rect(892, 422, 922, 430, "#222222", radius=2)

    def camera(self, t, u):
        # como la referencia: plano general con acercamiento lento y, a mitad,
        # corte seco a un plano más cerrado de la cama
        if u < 0.5:
            k = u / 0.5
            return dict(zoom=lerp(1.0, 1.08, k), cx=lerp(640, 630, k), cy=lerp(360, 380, k))
        k = (u - 0.5) / 0.5
        return dict(zoom=lerp(1.55, 1.65, k), cx=lerp(600, 610, k), cy=420)

    def cues(self):
        return [("birds", 0.2)]


class Wake(Scene):
    """Primer plano: abre los ojos, se estira y sonríe (^ ^)."""

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        y = HEAD_Y + self.breathe(t)
        if u < 0.2:
            eyes, blink = "closed", 0
        elif u < 0.45:
            eyes, blink = "sleepy", self.blink_at(t, 0.9)
        elif u < 0.62:
            eyes, blink = "open", self.blink_at(t, 1.4)
        else:
            eyes, blink = "happy", 0
        # estiramiento
        st = ease(seg(u, 0.4, 0.55)) * (1 - ease(seg(u, 0.75, 0.9)))
        if st > 0:
            for side in (-1, 1):
                x0 = HEAD_X + side * 60
                p.line([(x0, 470), (x0 + side * 20, 470 - 110 * st), (x0 + side * 10, 470 - 160 * st)],
                       "#0d0d0d", 9)
        draw_head(p, HEAD_X, y, HEAD_R, eyes=eyes, blink=blink, look=(0.2, -0.3),
                  mouth="smile" if eyes == "happy" else None)
        props.bed_blanket(p, 448)
        if eyes == "happy":  # destellos de buen humor
            k = seg(u, 0.62, 0.75)
            for i, (dx, dy) in enumerate([(-70, -50), (70, -60), (85, 10)]):
                r = 9 * ease(k) * (1 + 0.2 * self.breathe(t * 3 + i, 1))
                cx, cy = HEAD_X + dx, y + dy
                p.poly([(cx, cy - r * 2), (cx + r * 0.5, cy), (cx, cy + r * 2), (cx - r * 0.5, cy)], "#f2c14e")
                p.poly([(cx - r * 2, cy), (cx, cy - r * 0.5), (cx + r * 2, cy), (cx, cy + r * 0.5)], "#f2c14e")

    def camera(self, t, u):
        return dict(zoom=lerp(2.1, 2.3, u), cx=HEAD_X + 10, cy=HEAD_Y + 10)

    def cues(self):
        return [("sparkle", 0.62 * self.dur)]


class Surprise(Scene):
    """
    Primer plano largo en la cama: mira hacia abajo, se sorprende y termina
    con mirada pícara. Todo se cuenta con los ojos; bajo la manta no se ve nada.
    """

    def background(self, p):
        props.bedroom(p)

    def draw(self, p, t, u):
        y = HEAD_Y + self.breathe(t)
        brows, mouth, look, blink = False, None, (0.0, 0.0), self.blink_at(t, 2.3, 0.5)
        if u < 0.22:
            eyes = "open"
        elif u < 0.45:                       # mira hacia abajo
            eyes, look, blink = "open", (0.1, 0.9), 0
        elif u < 0.62:                       # sorpresa
            eyes, brows, mouth, blink = "wide", True, "o", 0
        else:                                # mirada pícara a cámara
            eyes, mouth, look = "smirk", "smile", (0.3, 0.1)
        draw_head(p, HEAD_X, y, HEAD_R, eyes=eyes, look=look, blink=blink,
                  brows=brows, mouth=mouth)
        props.bed_blanket(p, 448)
        if 0.45 <= u < 0.62:                 # "!" de sorpresa
            k = ease(seg(u, 0.45, 0.5))
            p.text(HEAD_X + 50, y - 50 - 10 * k, "!", 34 * k + 1, fill="#ffffff",
                   stroke=3, stroke_fill="#1f3566")

    def camera(self, t, u):
        z = lerp(2.0, 2.25, u) + (0.12 if 0.45 <= u < 0.62 else 0.0)
        return dict(zoom=z, cx=HEAD_X + 30, cy=HEAD_Y + 15)

    def cues(self):
        return [("pop", 0.45 * self.dur)]
