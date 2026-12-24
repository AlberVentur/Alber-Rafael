"""Registro de escenas: nombre (usado en config.BEATS) -> clase."""
from src.scenes.bedroom import BedroomWide, Surprise, Wake
from src.scenes.day import (BathExit, BedNight, BedroomNight, Card, Cook2, Dinner, Eating, Face,
                            FridgeInside, FrontDoor, Gaming, Kitchen, LivingNight, PhoneMsg,
                            PhoneNight, Stove, Store, StreetWalk, SunsetWindow, TVGame, TwoShot)
from src.scenes.crush import (Board, BedThink, ChatCrush, ClassSit, ClassWide, CrushClose,
                               CrushLaugh, CrushTurn, Hands, HeartCard, HomeTono, KitchenTono, News,
                               StreetThoughts, SunsetDuo, Think, TonoBed, WalkTogether, Yard)
from src.scenes.see import Split
from src.scenes.party import PartyRoom, Sign, SignMaking
from src.scenes.night import (AbuelaClose, Backyard, HouseFront, NightChat, NightStreet, Outfit,
                               Sky, Sneak)
from src.scenes.house import DoorLock, Hallway, Living, Mirror, Outro
from src.scenes.phone import Phone
from src.scenes.placeholder import Placeholder
from src.scenes.street import Street

from src.scenes.sleepover import Pajama, Sleepover, FortInside  # noqa: E402
from src.scenes.photos import PhotoChat, PhotoFull, BedPhone, Shoot  # noqa: E402
from src.scenes.neighbor import Moving, Windows, Fence  # noqa: E402
from src.scenes.lastman import Crowd, Favors, TVShow, Statue, Park  # noqa: E402
from src.scenes.alone import DarkHouse, CookMess, BoardGame, DadDoor  # noqa: E402
from src.scenes.cozy import CozyRoom, CozyPhone, CozyFace  # noqa: E402
from src.scenes.study import StudyDoor, StudyRoom, Notebook  # noqa: E402
from src.scenes.tall import TallRoom, TallDoor, TallClose  # noqa: E402
from src.scenes.tent10 import TentShots  # noqa: E402
from src.scenes.multi import Multi, GClock, GMap, GRule, GCard, GTruth  # noqa: E402
from src.scenes.camp import TentIn, CampNight, CampDay, BusIn, TallTalk  # noqa: E402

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
    # «¿Y si tu crush pudiera leer tus pensamientos?»
    "news": News, "think": Think, "kitchen_tono": KitchenTono, "street_thoughts": StreetThoughts,
    "heart_card": HeartCard, "class_wide": ClassWide, "crush_close": CrushClose,
    "crush_turn": CrushTurn, "class_sit": ClassSit, "crush_laugh": CrushLaugh, "board": Board,
    "yard": Yard, "walk_together": WalkTogether, "hands": Hands, "sunset_duo": SunsetDuo,
    "home_tono": HomeTono, "bed_think": BedThink, "chat_crush": ChatCrush, "tono_bed": TonoBed,
    "split": Split,
    # «¿Y si tu crush te invitara a su casa a las 3 de la madrugada?»
    "night_chat": NightChat, "outfit": Outfit, "sneak": Sneak, "night_street": NightStreet,
    "party": PartyRoom, "sign": Sign, "sign_making": SignMaking,
    "shots": TentShots, "multi": Multi, "g_clock": GClock, "g_map": GMap, "g_rule": GRule,
    "g_card": GCard, "g_truth": GTruth,
    "tent_in": TentIn, "camp_night": CampNight, "camp_day": CampDay, "bus_in": BusIn, "talk": TallTalk,
    "tall_room": TallRoom, "tall_door": TallDoor, "tall_close": TallClose,
    "study_door": StudyDoor, "study_room": StudyRoom, "notebook": Notebook,
    "cozy_room": CozyRoom, "cozy_phone": CozyPhone, "cozy_face": CozyFace,
    "dark_house": DarkHouse, "cook_mess": CookMess, "board_game": BoardGame, "dad_door": DadDoor,
    "crowd": Crowd, "favors": Favors, "tv_show": TVShow, "statue": Statue, "park": Park,
    "moving": Moving, "windows": Windows, "fence": Fence,
    "photo_chat": PhotoChat, "photo_full": PhotoFull, "bed_phone": BedPhone, "shoot": Shoot,
    "pajama": Pajama, "sleepover": Sleepover, "fort": FortInside,
    "house_front": HouseFront, "backyard": Backyard, "sky": Sky, "abuela_close": AbuelaClose,
}


def make_scene(beat):
    return REGISTRY.get(beat.scene, Placeholder)(beat)
