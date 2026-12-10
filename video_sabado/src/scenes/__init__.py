"""Registro de escenas: nombre (usado en config.BEATS) -> clase."""
from src.scenes.bedroom import BedroomWide, Surprise, Wake
from src.scenes.day import (BathExit, BedNight, BedroomNight, Card, Cook2, Dinner, Eating, Face,
                            FridgeInside, FrontDoor, Gaming, Kitchen, LivingNight, PhoneMsg,
                            PhoneNight, Stove, Store, StreetWalk, SunsetWindow, TVGame, TwoShot)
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
    "bath_exit": BathExit, "kitchen": Kitchen, "fridge_inside": FridgeInside, "stove": Stove,
    "eating": Eating, "front_door": FrontDoor, "two_shot": TwoShot, "face": Face, "card": Card,
    "gaming": Gaming, "tv_game": TVGame, "phone_msg": PhoneMsg, "phone_night": PhoneNight,
    "street_walk": StreetWalk, "store": Store, "cook2": Cook2, "dinner": Dinner,
    "sunset_window": SunsetWindow, "living_night": LivingNight, "bedroom_night": BedroomNight,
    "bed_night": BedNight,
}


def make_scene(beat):
    return REGISTRY.get(beat.scene, Placeholder)(beat)
