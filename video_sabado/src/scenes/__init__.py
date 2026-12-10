"""Registro de escenas: nombre (usado en config.BEATS) -> clase."""
from src.scenes.bedroom import BedroomWide, Surprise, Wake
from src.scenes.house import DoorLock, Hallway, Living, Mirror, Outro
from src.scenes.phone import Phone
from src.scenes.placeholder import Placeholder
from src.scenes.street import Street

REGISTRY = {
    "bedroom_wide": BedroomWide,
    "phone": Phone,
    "street": Street,
    "wake": Wake,
    "surprise": Surprise,
    "hallway": Hallway,
    "mirror": Mirror,
    "living": Living,
    "door_lock": DoorLock,
    "outro": Outro,
}


def make_scene(beat):
    return REGISTRY.get(beat.scene, Placeholder)(beat)
