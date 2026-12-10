"""
Construye la línea de tiempo: a partir de la duración real de cada frase
calcula dónde empieza cada escena, dónde suena cada voz y cada efecto.
"""
from dataclasses import dataclass, field

import config


@dataclass
class Beat:
    scene: str
    start: float
    duration: float
    text: str | None = None
    voice_start: float | None = None      # absoluto (s)
    voice_duration: float = 0.0
    subtitle: bool = True
    sfx: list = field(default_factory=list)   # [(nombre, t_absoluto)]
    opts: dict = field(default_factory=dict)

    @property
    def end(self):
        return self.start + self.duration


def build_timeline(beats_cfg, voice_info):
    """beats_cfg: config.BEATS, voice_info: salida de tts.synthesize_lines."""
    # 1) duraciones base
    rows = []
    for cfg, v in zip(beats_cfg, voice_info):
        pb = cfg.get("pad_before", 0.0)
        pa = cfg.get("pad_after", 0.0)
        extra = cfg.get("opts", {}).get("pad_after_extra", 0.0)
        vd = v["duration"] if v else 0.0
        rows.append(dict(cfg=cfg, pb=pb, pa=pa, vd=vd, extra=extra))

    def total():
        return sum(r["cfg"].get("hold", 0) if r["vd"] == 0 else r["pb"] + r["vd"] + r["pa"] + r["extra"]
                   for r in rows)

    # 2) ajustar pausas para caer dentro de [TARGET_MIN, TARGET_MAX]
    spoken = [r for r in rows if r["vd"] > 0]
    t = total()
    if t < config.TARGET_MIN and spoken:
        extra = (config.TARGET_MIN + 0.5 - t) / len(spoken)
        for r in spoken:
            r["pa"] += min(extra, getattr(config, "FIT_MAX_EXTRA", 1.5))
    elif t > config.TARGET_MAX and spoken:
        over = t - config.TARGET_MAX
        for r in spoken:
            cut = min(over / len(spoken), max(0.0, r["pa"] - 0.25))
            r["pa"] -= cut

    # 3) posiciones absolutas
    out, cursor = [], 0.0
    for r in rows:
        cfg = r["cfg"]
        if r["vd"] > 0:
            dur = r["pb"] + r["vd"] + r["pa"] + r["extra"]
            vstart = cursor + r["pb"]
        else:
            dur, vstart = cfg.get("hold", 1.5), None
        b = Beat(scene=cfg["scene"], start=cursor, duration=dur,
                 text=cfg.get("text"), voice_start=vstart,
                 voice_duration=r["vd"], subtitle=cfg.get("subtitle", True),
                 opts=cfg.get("opts", {}))
        for name, at, mode in cfg.get("sfx", []):
            b.sfx.append((name, cursor + (at * dur if mode == "frac" else at)))
        out.append(b)
        cursor += dur
    return out


def describe(timeline):
    for b in timeline:
        v = f"voz {b.voice_start:5.2f}-{b.voice_start + b.voice_duration:5.2f}" \
            if b.voice_start is not None else "sin voz".ljust(15)
        print(f"  {b.start:6.2f}-{b.end:6.2f}  {b.scene:13s} {v}  {b.text or ''}")
    print(f"  Duración total: {timeline[-1].end:.2f}s")
