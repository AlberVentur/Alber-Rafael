"""Registro de escenas: nombre (usado en config.BEATS) -> clase."""
from src.scenes.bedroom import BedroomWide, Wake
from src.scenes.phone import Phone
from src.scenes.placeholder import Placeholder
from src.scenes.street import Street

REGISTRY = {
    "bedroom_wide": BedroomWide,
    "street": Street,
    "phone": Phone,
    "wake": Wake,
}


def make_scene(beat):
    return REGISTRY.get(beat.scene, Placeholder)(beat)
