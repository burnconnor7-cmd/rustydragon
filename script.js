const FALLBACK_ITEMS = [
  {
    "name": "Club",
    "category": "Weapons",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "simple",
      "bludgeoning"
    ],
    "description": "A humble bludgeon fit for tavern brawls, goblin caves, and desperate last stands.",
    "id": "club-1"
  },
  {
    "name": "Dagger",
    "category": "Weapons",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "finesse",
      "light",
      "thrown"
    ],
    "description": "A quick steel blade for rogues, scouts, and anyone who likes a backup plan.",
    "id": "dagger-2"
  },
  {
    "name": "Greatclub",
    "category": "Weapons",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "two-handed",
      "bludgeoning"
    ],
    "description": "A heavy lump of timber, lovingly awful and surprisingly effective.",
    "id": "greatclub-3"
  },
  {
    "name": "Handaxe",
    "category": "Weapons",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "light",
      "thrown"
    ],
    "description": "A short axe balanced for chopping wood or throwing at trouble.",
    "id": "handaxe-4"
  },
  {
    "name": "Javelin",
    "category": "Weapons",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "thrown",
      "piercing"
    ],
    "description": "A simple throwing spear for guards, hunters, and arena hopefuls.",
    "id": "javelin-5"
  },
  {
    "name": "Light Hammer",
    "category": "Weapons",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "light",
      "thrown"
    ],
    "description": "A compact hammer weighted for close hits and short throws.",
    "id": "light-hammer-6"
  },
  {
    "name": "Mace",
    "category": "Weapons",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "bludgeoning"
    ],
    "description": "A sturdy iron-headed weapon favoured by temple guards and clerics.",
    "id": "mace-7"
  },
  {
    "name": "Quarterstaff",
    "category": "Weapons",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "versatile",
      "wooden"
    ],
    "description": "A seasoned staff carved with grip marks and travel nicks.",
    "id": "quarterstaff-8"
  },
  {
    "name": "Sickle",
    "category": "Weapons",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "light",
      "slashing"
    ],
    "description": "A curved farm blade sharpened for dungeon work.",
    "id": "sickle-9"
  },
  {
    "name": "Spear",
    "category": "Weapons",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "thrown",
      "versatile"
    ],
    "description": "A reliable spear with ash shaft and iron leaf-shaped head.",
    "id": "spear-10"
  },
  {
    "name": "Light Crossbow",
    "category": "Weapons",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "crossbow",
      "ammunition"
    ],
    "description": "A travel-ready crossbow with smooth pull and oiled string.",
    "id": "light-crossbow-11"
  },
  {
    "name": "Dart",
    "category": "Weapons",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "thrown",
      "finesse"
    ],
    "description": "A slim throwing spike wrapped with red thread for grip.",
    "id": "dart-12"
  },
  {
    "name": "Shortbow",
    "category": "Weapons",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "bow",
      "ammunition"
    ],
    "description": "A compact bow suited to scouts, hunters, and tight forest paths.",
    "id": "shortbow-13"
  },
  {
    "name": "Sling",
    "category": "Weapons",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "simple",
      "ammunition"
    ],
    "description": "Leather cord and pouch; cheap, quiet, and better than harsh words.",
    "id": "sling-14"
  },
  {
    "name": "Battleaxe",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "versatile",
      "slashing"
    ],
    "description": "A broad axe head fixed to a reinforced haft.",
    "id": "battleaxe-15"
  },
  {
    "name": "Flail",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "bludgeoning"
    ],
    "description": "A chain-bound iron head made for smashing past guards.",
    "id": "flail-16"
  },
  {
    "name": "Glaive",
    "category": "Weapons",
    "price": "20 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "reach",
      "heavy"
    ],
    "description": "A long polearm with a sweeping blade for battlefield reach.",
    "id": "glaive-17"
  },
  {
    "name": "Greataxe",
    "category": "Weapons",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "heavy",
      "two-handed"
    ],
    "description": "A huge two-handed axe made for dramatic entrances and exits.",
    "id": "greataxe-18"
  },
  {
    "name": "Greatsword",
    "category": "Weapons",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "heavy",
      "two-handed"
    ],
    "description": "A massive blade with a worn leather grip and bright edge.",
    "id": "greatsword-19"
  },
  {
    "name": "Halberd",
    "category": "Weapons",
    "price": "20 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "reach",
      "heavy"
    ],
    "description": "A polearm with axe blade, spike, and hook for controlling the field.",
    "id": "halberd-20"
  },
  {
    "name": "Lance",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "reach",
      "mounted"
    ],
    "description": "A knightly lance banded in dark iron.",
    "id": "lance-21"
  },
  {
    "name": "Longsword",
    "category": "Weapons",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "versatile",
      "slashing"
    ],
    "description": "A classic adventurer’s blade with balanced steel and plain guard.",
    "id": "longsword-22"
  },
  {
    "name": "Maul",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "heavy",
      "two-handed"
    ],
    "description": "A brutal two-handed hammer that solves wooden doors quickly.",
    "id": "maul-23"
  },
  {
    "name": "Morningstar",
    "category": "Weapons",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "piercing"
    ],
    "description": "A spiked iron head mounted on a dark haft.",
    "id": "morningstar-24"
  },
  {
    "name": "Pike",
    "category": "Weapons",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "reach",
      "heavy"
    ],
    "description": "A long spear for keeping teeth, claws, and debt collectors away.",
    "id": "pike-25"
  },
  {
    "name": "Rapier",
    "category": "Weapons",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "finesse",
      "piercing"
    ],
    "description": "A narrow duelling blade with a basket hilt.",
    "id": "rapier-26"
  },
  {
    "name": "Scimitar",
    "category": "Weapons",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "finesse",
      "light"
    ],
    "description": "A curved blade with polished brass fittings.",
    "id": "scimitar-27"
  },
  {
    "name": "Shortsword",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "finesse",
      "light"
    ],
    "description": "A dependable blade for tight corridors and quick hands.",
    "id": "shortsword-28"
  },
  {
    "name": "Trident",
    "category": "Weapons",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "thrown",
      "versatile"
    ],
    "description": "A three-pronged spear fit for sailors and coastal warriors.",
    "id": "trident-29"
  },
  {
    "name": "War Pick",
    "category": "Weapons",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "piercing"
    ],
    "description": "A pointed pick built to puncture armour and monsters alike.",
    "id": "war-pick-30"
  },
  {
    "name": "Warhammer",
    "category": "Weapons",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "versatile",
      "bludgeoning"
    ],
    "description": "A warrior’s hammer with engraved rune bands.",
    "id": "warhammer-31"
  },
  {
    "name": "Whip",
    "category": "Weapons",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "melee",
      "finesse",
      "reach"
    ],
    "description": "Braided leather with a weighted tip. Dramatic, loud, and useful at reach.",
    "id": "whip-32"
  },
  {
    "name": "Blowgun",
    "category": "Weapons",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "ammunition",
      "stealth"
    ],
    "description": "A polished reed tube bundled with needle case.",
    "id": "blowgun-33"
  },
  {
    "name": "Hand Crossbow",
    "category": "Weapons",
    "price": "75 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "light",
      "crossbow"
    ],
    "description": "A compact crossbow for cloak-and-dagger problems.",
    "id": "hand-crossbow-34"
  },
  {
    "name": "Heavy Crossbow",
    "category": "Weapons",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "heavy",
      "crossbow"
    ],
    "description": "A powerful crossbow with iron crank and heavy limbs.",
    "id": "heavy-crossbow-35"
  },
  {
    "name": "Longbow",
    "category": "Weapons",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "heavy",
      "bow"
    ],
    "description": "A tall yew bow made for open-field shots.",
    "id": "longbow-36"
  },
  {
    "name": "Net",
    "category": "Weapons",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 14,
    "tags": [
      "ranged",
      "control",
      "thrown"
    ],
    "description": "Weighted rope mesh for bringing down beasts without killing them.",
    "id": "net-37"
  },
  {
    "name": "Padded Armour",
    "category": "Armour & Shields",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "light",
      "armour"
    ],
    "description": "Quilted layers that soften a blow but rustle like guilty secrets.",
    "id": "padded-armour-38"
  },
  {
    "name": "Leather Armour",
    "category": "Armour & Shields",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "light",
      "armour"
    ],
    "description": "Boiled leather plates stitched over travel-worn hide.",
    "id": "leather-armour-39"
  },
  {
    "name": "Studded Leather Armour",
    "category": "Armour & Shields",
    "price": "45 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "light",
      "armour"
    ],
    "description": "Leather armour reinforced with metal studs and rivets.",
    "id": "studded-leather-armour-40"
  },
  {
    "name": "Hide Armour",
    "category": "Armour & Shields",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "medium",
      "armour"
    ],
    "description": "Thick furs and cured hides favoured by raiders and wild folk.",
    "id": "hide-armour-41"
  },
  {
    "name": "Chain Shirt",
    "category": "Armour & Shields",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "medium",
      "armour"
    ],
    "description": "A shirt of linked rings worn beneath a tunic or tabard.",
    "id": "chain-shirt-42"
  },
  {
    "name": "Scale Mail",
    "category": "Armour & Shields",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "medium",
      "armour"
    ],
    "description": "Overlapping metal scales sewn to leather backing.",
    "id": "scale-mail-43"
  },
  {
    "name": "Breastplate",
    "category": "Armour & Shields",
    "price": "400 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "medium",
      "armour"
    ],
    "description": "A shaped metal chest plate polished at the edges.",
    "id": "breastplate-44"
  },
  {
    "name": "Half Plate",
    "category": "Armour & Shields",
    "price": "750 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "medium",
      "armour"
    ],
    "description": "Partial plate armour strapped over mail and leather.",
    "id": "half-plate-45"
  },
  {
    "name": "Ring Mail",
    "category": "Armour & Shields",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "heavy",
      "armour"
    ],
    "description": "Leather armour with heavy rings sewn across it.",
    "id": "ring-mail-46"
  },
  {
    "name": "Chain Mail",
    "category": "Armour & Shields",
    "price": "75 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "heavy",
      "armour"
    ],
    "description": "Interlocking metal rings covering most of the body.",
    "id": "chain-mail-47"
  },
  {
    "name": "Splint Armour",
    "category": "Armour & Shields",
    "price": "200 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "heavy",
      "armour"
    ],
    "description": "Vertical metal strips riveted over padding and chain.",
    "id": "splint-armour-48"
  },
  {
    "name": "Plate Armour",
    "category": "Armour & Shields",
    "price": "1500 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "heavy",
      "armour"
    ],
    "description": "A full suit of shaped steel plates for the serious hero.",
    "id": "plate-armour-49"
  },
  {
    "name": "Shield",
    "category": "Armour & Shields",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "shield",
      "defence"
    ],
    "description": "A wooden shield faced with iron and a weathered boss.",
    "id": "shield-50"
  },
  {
    "name": "Blackened Buckler",
    "category": "Armour & Shields",
    "price": "18 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "shield",
      "defence",
      "original"
    ],
    "description": "A smaller shield with soot-darkened steel and leather grip.",
    "id": "blackened-buckler-51"
  },
  {
    "name": "Tower Shield Door Panel",
    "category": "Armour & Shields",
    "price": "85 gp",
    "rarity": "Rare",
    "stock": 8,
    "tags": [
      "shield",
      "defence",
      "original",
      "rare"
    ],
    "description": "Technically a shield. Also technically a door if you are brave enough.",
    "id": "tower-shield-door-panel-52"
  },
  {
    "name": "Dragonhide Apron",
    "category": "Armour & Shields",
    "price": "35 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "crafting",
      "protection",
      "original"
    ],
    "description": "A heavy leather apron for alchemists, smiths, and splashy experiments.",
    "id": "dragonhide-apron-53"
  },
  {
    "name": "Potion of Healing",
    "category": "Potions & Alchemy",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "healing",
      "potion"
    ],
    "description": "A red glass vial that closes wounds and steadies shaking hands.",
    "id": "potion-of-healing-54"
  },
  {
    "name": "Greater Healing Draught",
    "category": "Potions & Alchemy",
    "price": "150 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "healing",
      "potion"
    ],
    "description": "A richer crimson potion brewed for battered frontliners.",
    "id": "greater-healing-draught-55"
  },
  {
    "name": "Superior Healing Draught",
    "category": "Potions & Alchemy",
    "price": "450 gp",
    "rarity": "Rare",
    "stock": 12,
    "tags": [
      "healing",
      "potion",
      "rare"
    ],
    "description": "A thick restorative draught kept behind the counter.",
    "id": "superior-healing-draught-56"
  },
  {
    "name": "Supreme Healing Draught",
    "category": "Potions & Alchemy",
    "price": "1350 gp",
    "rarity": "Very Rare",
    "stock": 12,
    "tags": [
      "healing",
      "potion",
      "rare"
    ],
    "description": "A rare ruby flask sold only to those with coin and scars.",
    "id": "supreme-healing-draught-57"
  },
  {
    "name": "Antitoxin Vial",
    "category": "Potions & Alchemy",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "potion",
      "poison"
    ],
    "description": "Sharp-smelling tonic used after bites, stings, or suspicious dinners.",
    "id": "antitoxin-vial-58"
  },
  {
    "name": "Acid Vial",
    "category": "Potions & Alchemy",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "alchemy",
      "throwable"
    ],
    "description": "A stoppered vial of hissing green acid. Do not pocket uncorked.",
    "id": "acid-vial-59"
  },
  {
    "name": "Alchemist’s Fire Flask",
    "category": "Potions & Alchemy",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "alchemy",
      "fire",
      "throwable"
    ],
    "description": "Sticky fire in a clay flask with wax-sealed cork.",
    "id": "alchemist-s-fire-flask-60"
  },
  {
    "name": "Holy Water Flask",
    "category": "Potions & Alchemy",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "divine",
      "throwable"
    ],
    "description": "Silver-blessed water kept in a sanctified bottle.",
    "id": "holy-water-flask-61"
  },
  {
    "name": "Oil Flask",
    "category": "Potions & Alchemy",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 12,
    "tags": [
      "utility",
      "flammable"
    ],
    "description": "Lamp oil, trap oil, squeaky-door oil, problem-solving oil.",
    "id": "oil-flask-62"
  },
  {
    "name": "Potion of Climbing",
    "category": "Potions & Alchemy",
    "price": "75 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "movement",
      "potion"
    ],
    "description": "Chalky amber liquid that makes hands grip like gecko feet.",
    "id": "potion-of-climbing-63"
  },
  {
    "name": "Potion of Water Breathing",
    "category": "Potions & Alchemy",
    "price": "100 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "movement",
      "potion"
    ],
    "description": "Blue liquid with bubbles that never rise to the top.",
    "id": "potion-of-water-breathing-64"
  },
  {
    "name": "Elixir of Night Sight",
    "category": "Potions & Alchemy",
    "price": "120 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "senses",
      "potion",
      "original"
    ],
    "description": "Dark violet brew for seeing where torches should not be lit.",
    "id": "elixir-of-night-sight-65"
  },
  {
    "name": "Draught of Bravery",
    "category": "Potions & Alchemy",
    "price": "90 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "morale",
      "potion",
      "original"
    ],
    "description": "Spiced copper tonic sold to nervous squires and overconfident bards.",
    "id": "draught-of-bravery-66"
  },
  {
    "name": "Smoke Bomb",
    "category": "Potions & Alchemy",
    "price": "35 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "alchemy",
      "stealth",
      "original"
    ],
    "description": "A ceramic ball that blooms into thick grey cover.",
    "id": "smoke-bomb-67"
  },
  {
    "name": "Spark Powder Pouch",
    "category": "Potions & Alchemy",
    "price": "20 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "alchemy",
      "utility",
      "original"
    ],
    "description": "A pinch creates a bright flash and the smell of burnt pepper.",
    "id": "spark-powder-pouch-68"
  },
  {
    "name": "Frostbite Flask",
    "category": "Potions & Alchemy",
    "price": "65 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "alchemy",
      "cold",
      "original"
    ],
    "description": "Blue-white liquid that crackles with cold when shaken.",
    "id": "frostbite-flask-69"
  },
  {
    "name": "Dragon Pepper Oil",
    "category": "Potions & Alchemy",
    "price": "40 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "weapon oil",
      "fire",
      "original"
    ],
    "description": "Weapon oil that burns like dragon breath on the tongue. Not for food.",
    "id": "dragon-pepper-oil-70"
  },
  {
    "name": "Herbal Poultice",
    "category": "Potions & Alchemy",
    "price": "15 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "healing",
      "herbal",
      "original"
    ],
    "description": "Packed herbs and bandages for field care between fights.",
    "id": "herbal-poultice-71"
  },
  {
    "name": "Bottled Moonlight",
    "category": "Potions & Alchemy",
    "price": "250 gp",
    "rarity": "Rare",
    "stock": 12,
    "tags": [
      "utility",
      "rare",
      "original"
    ],
    "description": "A silver bottle that glows softly under starlight.",
    "id": "bottled-moonlight-72"
  },
  {
    "name": "Truth-Teller Tea Leaves",
    "category": "Potions & Alchemy",
    "price": "30 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "food",
      "roleplay",
      "original"
    ],
    "description": "Bitter tea said to loosen tongues, though not always honestly.",
    "id": "truth-teller-tea-leaves-73"
  },
  {
    "name": "Ember Salve",
    "category": "Potions & Alchemy",
    "price": "45 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "healing",
      "fire",
      "original"
    ],
    "description": "Warm orange paste used by smiths after burns and dragon scares.",
    "id": "ember-salve-74"
  },
  {
    "name": "Ghoul-Scent Mask",
    "category": "Potions & Alchemy",
    "price": "55 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "stealth",
      "undead",
      "original"
    ],
    "description": "A foul paste that hides living scent from the desperate dead.",
    "id": "ghoul-scent-mask-75"
  },
  {
    "name": "Wyvern Sting Antidote",
    "category": "Potions & Alchemy",
    "price": "220 gp",
    "rarity": "Rare",
    "stock": 12,
    "tags": [
      "poison",
      "potion",
      "original",
      "rare"
    ],
    "description": "A bitter draught packed in black glass. Expensive for a reason.",
    "id": "wyvern-sting-antidote-76"
  },
  {
    "name": "Memory Ink Bottle",
    "category": "Potions & Alchemy",
    "price": "80 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "utility",
      "magic",
      "original"
    ],
    "description": "Ink that darkens when writing true recollections. Great for quests.",
    "id": "memory-ink-bottle-77"
  },
  {
    "name": "Mending Wax",
    "category": "Potions & Alchemy",
    "price": "25 gp",
    "rarity": "Uncommon",
    "stock": 12,
    "tags": [
      "utility",
      "crafting",
      "original"
    ],
    "description": "Warm wax that seals torn parchment, cracked leather, and broken pride.",
    "id": "mending-wax-78"
  },
  {
    "name": "Abacus",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "utility"
    ],
    "description": "Wooden counting beads for merchants who mistrust bards.",
    "id": "abacus-79"
  },
  {
    "name": "Backpack",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "travel",
      "storage"
    ],
    "description": "A leather pack with bedroll loops and patched corners.",
    "id": "backpack-80"
  },
  {
    "name": "Bedroll",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "travel"
    ],
    "description": "A rolled wool blanket and ground mat. Smells faintly of campfire.",
    "id": "bedroll-81"
  },
  {
    "name": "Blanket",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "comfort"
    ],
    "description": "Heavy wool blanket suitable for wagons, camps, and scared familiars.",
    "id": "blanket-82"
  },
  {
    "name": "Block and Tackle",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "utility",
      "dungeon"
    ],
    "description": "Pulleys and rope for lifting awkward loot or awkward friends.",
    "id": "block-and-tackle-83"
  },
  {
    "name": "Book",
    "category": "Adventuring Gear",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "utility"
    ],
    "description": "A blank-bound tome with thick parchment pages.",
    "id": "book-84"
  },
  {
    "name": "Bottle, Glass",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "alchemy"
    ],
    "description": "Empty green glass bottle with cork. Fill responsibly.",
    "id": "bottle-glass-85"
  },
  {
    "name": "Bucket",
    "category": "Adventuring Gear",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "utility",
      "camp"
    ],
    "description": "A wooden bucket. Dull until the dungeon floods.",
    "id": "bucket-86"
  },
  {
    "name": "Caltrops Bag",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "trap",
      "utility"
    ],
    "description": "A bag of sharp iron spikes for slowing pursuit.",
    "id": "caltrops-bag-87"
  },
  {
    "name": "Candle",
    "category": "Adventuring Gear",
    "price": "1 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "light",
      "camp"
    ],
    "description": "A tallow candle that burns with a smoky flame.",
    "id": "candle-88"
  },
  {
    "name": "Case, Crossbow Bolt",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "ammunition"
    ],
    "description": "Hardened leather case for bolts and quarrels.",
    "id": "case-crossbow-bolt-89"
  },
  {
    "name": "Case, Map or Scroll",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "writing"
    ],
    "description": "A waxed scroll tube for maps, contracts, and prophecies.",
    "id": "case-map-or-scroll-90"
  },
  {
    "name": "Chain, 10 ft.",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "utility",
      "restraint"
    ],
    "description": "Ten feet of iron chain with ugly, reliable links.",
    "id": "chain-10-ft-91"
  },
  {
    "name": "Chalk, 1 piece",
    "category": "Adventuring Gear",
    "price": "1 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "utility"
    ],
    "description": "White chalk for marking doors, traps, and bad decisions.",
    "id": "chalk-1-piece-92"
  },
  {
    "name": "Chest",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "camp"
    ],
    "description": "Wooden chest with iron bands and a stubborn latch.",
    "id": "chest-93"
  },
  {
    "name": "Climber’s Kit",
    "category": "Adventuring Gear",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "movement",
      "tool"
    ],
    "description": "Pitons, harness straps, gloves, and rope clips.",
    "id": "climber-s-kit-94"
  },
  {
    "name": "Clothes, Common",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "clothing",
      "roleplay"
    ],
    "description": "Plain travel clothes fit for blending into a market crowd.",
    "id": "clothes-common-95"
  },
  {
    "name": "Clothes, Costume",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "clothing",
      "roleplay"
    ],
    "description": "Bright costume pieces for performers and terrible disguises.",
    "id": "clothes-costume-96"
  },
  {
    "name": "Clothes, Fine",
    "category": "Adventuring Gear",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "clothing",
      "social"
    ],
    "description": "Tailored clothes for noble courts and pretending you belong there.",
    "id": "clothes-fine-97"
  },
  {
    "name": "Clothes, Traveler’s",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "clothing",
      "travel"
    ],
    "description": "Durable cloak, boots, belt, and layered travel wear.",
    "id": "clothes-traveler-s-98"
  },
  {
    "name": "Component Pouch",
    "category": "Adventuring Gear",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "spellcasting",
      "storage"
    ],
    "description": "A belt pouch full of labelled spell bits and odd powders.",
    "id": "component-pouch-99"
  },
  {
    "name": "Crowbar",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "dungeon"
    ],
    "description": "A bent iron bar. Opens crates, doors, and negotiations badly.",
    "id": "crowbar-100"
  },
  {
    "name": "Fishing Tackle",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "food"
    ],
    "description": "Hooks, line, cork floats, and small net in a roll-up kit.",
    "id": "fishing-tackle-101"
  },
  {
    "name": "Flask or Tankard",
    "category": "Adventuring Gear",
    "price": "2 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "food",
      "camp"
    ],
    "description": "A basic drinking vessel. Dwarves may judge the size.",
    "id": "flask-or-tankard-102"
  },
  {
    "name": "Grappling Hook",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "movement",
      "dungeon"
    ],
    "description": "Iron hook with four claws for climbing and reckless plans.",
    "id": "grappling-hook-103"
  },
  {
    "name": "Hammer",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "camp"
    ],
    "description": "A small iron hammer for nails, pitons, and goblin alarms.",
    "id": "hammer-104"
  },
  {
    "name": "Hammer, Sledge",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "dungeon"
    ],
    "description": "A heavy hammer for doors that refuse polite conversation.",
    "id": "hammer-sledge-105"
  },
  {
    "name": "Healer’s Kit",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "healing",
      "tool"
    ],
    "description": "Bandages, splints, salves, and little scissors in a leather roll.",
    "id": "healer-s-kit-106"
  },
  {
    "name": "Holy Symbol",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "divine",
      "spellcasting"
    ],
    "description": "A carved symbol for blessings, oaths, and dramatic speeches.",
    "id": "holy-symbol-107"
  },
  {
    "name": "Holy Symbol Amulet",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "divine",
      "spellcasting"
    ],
    "description": "A chain-hung symbol worn close to the heart.",
    "id": "holy-symbol-amulet-108"
  },
  {
    "name": "Holy Symbol Emblem",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "divine",
      "spellcasting"
    ],
    "description": "A symbol mounted to shield, armour, or tabard.",
    "id": "holy-symbol-emblem-109"
  },
  {
    "name": "Holy Symbol Reliquary",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "divine",
      "spellcasting"
    ],
    "description": "A tiny box for sacred fragments and battlefield prayers.",
    "id": "holy-symbol-reliquary-110"
  },
  {
    "name": "Hourglass",
    "category": "Adventuring Gear",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "time",
      "utility"
    ],
    "description": "A brass hourglass for rituals, watches, and impatient wizards.",
    "id": "hourglass-111"
  },
  {
    "name": "Hunting Trap",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "trap",
      "camp"
    ],
    "description": "A toothy iron trap on a short chain. Handle with care.",
    "id": "hunting-trap-112"
  },
  {
    "name": "Ink Bottle",
    "category": "Adventuring Gear",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "utility"
    ],
    "description": "Black ink in a thick glass bottle. Keep away from bags.",
    "id": "ink-bottle-113"
  },
  {
    "name": "Ink Pen",
    "category": "Adventuring Gear",
    "price": "2 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "utility"
    ],
    "description": "A sharpened quill with dark feather.",
    "id": "ink-pen-114"
  },
  {
    "name": "Jug or Pitcher",
    "category": "Adventuring Gear",
    "price": "2 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "food",
      "camp"
    ],
    "description": "Clay vessel for ale, water, or suspicious stew.",
    "id": "jug-or-pitcher-115"
  },
  {
    "name": "Ladder, 10 ft.",
    "category": "Adventuring Gear",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "movement"
    ],
    "description": "A ten-foot ladder. Infamous among careful adventurers.",
    "id": "ladder-10-ft-116"
  },
  {
    "name": "Lamp",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "light",
      "camp"
    ],
    "description": "A hoodless oil lamp for warm yellow light.",
    "id": "lamp-117"
  },
  {
    "name": "Lantern, Bullseye",
    "category": "Adventuring Gear",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "light",
      "travel"
    ],
    "description": "A focused lantern that throws light like a watchman’s stare.",
    "id": "lantern-bullseye-118"
  },
  {
    "name": "Lantern, Hooded",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "light",
      "stealth"
    ],
    "description": "A shuttered lantern for careful night travel.",
    "id": "lantern-hooded-119"
  },
  {
    "name": "Lock",
    "category": "Adventuring Gear",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "security",
      "utility"
    ],
    "description": "A sturdy lock with one key and many temptations.",
    "id": "lock-120"
  },
  {
    "name": "Magnifying Glass",
    "category": "Adventuring Gear",
    "price": "100 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "investigation"
    ],
    "description": "Polished lens for tiny runes, gems, and smug detectives.",
    "id": "magnifying-glass-121"
  },
  {
    "name": "Manacles",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "restraint",
      "utility"
    ],
    "description": "Iron restraints for prisoners, monsters, or very honest friends.",
    "id": "manacles-122"
  },
  {
    "name": "Mess Kit",
    "category": "Adventuring Gear",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "food"
    ],
    "description": "Tin plate, cup, utensils, and pan packed neatly together.",
    "id": "mess-kit-123"
  },
  {
    "name": "Mirror, Steel",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "dungeon"
    ],
    "description": "Hand mirror for corners, signals, and vanity saves.",
    "id": "mirror-steel-124"
  },
  {
    "name": "Paper Sheet",
    "category": "Adventuring Gear",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "utility"
    ],
    "description": "A sheet of paper fit for letters, maps, or IOUs.",
    "id": "paper-sheet-125"
  },
  {
    "name": "Parchment Sheet",
    "category": "Adventuring Gear",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "utility"
    ],
    "description": "Cream parchment with rough edge and old smell.",
    "id": "parchment-sheet-126"
  },
  {
    "name": "Perfume Vial",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "social",
      "roleplay"
    ],
    "description": "A tiny vial of floral perfume strong enough for court.",
    "id": "perfume-vial-127"
  },
  {
    "name": "Pick, Miner’s",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "dungeon"
    ],
    "description": "A miner’s pick with ash handle and iron head.",
    "id": "pick-miner-s-128"
  },
  {
    "name": "Piton",
    "category": "Adventuring Gear",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "climbing",
      "dungeon"
    ],
    "description": "Iron spike for climbing, anchoring rope, or annoying stone.",
    "id": "piton-129"
  },
  {
    "name": "Pole, 10 ft.",
    "category": "Adventuring Gear",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "utility"
    ],
    "description": "The classic dungeon safety stick. No refunds for snapped poles.",
    "id": "pole-10-ft-130"
  },
  {
    "name": "Pot, Iron",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "food"
    ],
    "description": "Black iron cooking pot with bail handle.",
    "id": "pot-iron-131"
  },
  {
    "name": "Pouch",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "travel"
    ],
    "description": "Small belt pouch for coins, gems, and cursed rings.",
    "id": "pouch-132"
  },
  {
    "name": "Quiver",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "ammunition"
    ],
    "description": "A leather quiver with simple shoulder strap.",
    "id": "quiver-133"
  },
  {
    "name": "Ram, Portable",
    "category": "Adventuring Gear",
    "price": "4 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "dungeon"
    ],
    "description": "A small two-person door argument.",
    "id": "ram-portable-134"
  },
  {
    "name": "Rations, 1 day",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "food",
      "travel"
    ],
    "description": "Dried meat, hard biscuit, nuts, and fruit wrapped in cloth.",
    "id": "rations-1-day-135"
  },
  {
    "name": "Robes",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "clothing",
      "spellcasting"
    ],
    "description": "Plain robes with roomy sleeves and mysterious pockets.",
    "id": "robes-136"
  },
  {
    "name": "Rope, Hempen 50 ft.",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "climbing"
    ],
    "description": "Reliable rope, scratchy in hand and cheap enough to leave behind.",
    "id": "rope-hempen-50-ft-137"
  },
  {
    "name": "Rope, Silk 50 ft.",
    "category": "Adventuring Gear",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "climbing"
    ],
    "description": "Light, strong silk rope in a waxed coil.",
    "id": "rope-silk-50-ft-138"
  },
  {
    "name": "Sack",
    "category": "Adventuring Gear",
    "price": "1 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "storage",
      "travel"
    ],
    "description": "A rough sack for loot, turnips, or goblin helmets.",
    "id": "sack-139"
  },
  {
    "name": "Scale, Merchant’s",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "trade"
    ],
    "description": "Balances, weights, and tray for fair trade. Allegedly.",
    "id": "scale-merchant-s-140"
  },
  {
    "name": "Sealing Wax",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "writing",
      "social"
    ],
    "description": "Red sealing wax for letters and suspiciously official notices.",
    "id": "sealing-wax-141"
  },
  {
    "name": "Shovel",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "camp"
    ],
    "description": "A travel shovel with iron edge. Dig holes, graves, or escape routes.",
    "id": "shovel-142"
  },
  {
    "name": "Signal Whistle",
    "category": "Adventuring Gear",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "utility",
      "travel"
    ],
    "description": "A shrill whistle heard over markets, storms, and bad plans.",
    "id": "signal-whistle-143"
  },
  {
    "name": "Signet Ring",
    "category": "Adventuring Gear",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "social",
      "writing"
    ],
    "description": "A ring engraved for sealing letters with authority.",
    "id": "signet-ring-144"
  },
  {
    "name": "Soap",
    "category": "Adventuring Gear",
    "price": "2 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "comfort"
    ],
    "description": "A small block of rough soap. The party needs this.",
    "id": "soap-145"
  },
  {
    "name": "Spellbook",
    "category": "Adventuring Gear",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "spellcasting",
      "writing"
    ],
    "description": "A sturdy spellbook with brass corners and empty vellum pages.",
    "id": "spellbook-146"
  },
  {
    "name": "Spikes, Iron 10",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "dungeon",
      "climbing"
    ],
    "description": "Ten iron spikes bundled in oiled cloth.",
    "id": "spikes-iron-10-147"
  },
  {
    "name": "Spyglass",
    "category": "Adventuring Gear",
    "price": "1000 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "tool",
      "senses"
    ],
    "description": "A collapsible brass spyglass for rich scouts.",
    "id": "spyglass-148"
  },
  {
    "name": "Tent, Two-person",
    "category": "Adventuring Gear",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "travel"
    ],
    "description": "Canvas tent with poles, rope, and patched entrance flap.",
    "id": "tent-two-person-149"
  },
  {
    "name": "Tinderbox",
    "category": "Adventuring Gear",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "camp",
      "fire"
    ],
    "description": "Flint, steel, and dry tinder for starting campfires.",
    "id": "tinderbox-150"
  },
  {
    "name": "Torch",
    "category": "Adventuring Gear",
    "price": "1 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "light",
      "camp"
    ],
    "description": "Pitch-soaked torch wrapped in rough cloth.",
    "id": "torch-151"
  },
  {
    "name": "Vial",
    "category": "Adventuring Gear",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "alchemy",
      "storage"
    ],
    "description": "Small glass vial with waxed cork. Perfect for weird liquids.",
    "id": "vial-152"
  },
  {
    "name": "Waterskin",
    "category": "Adventuring Gear",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "travel",
      "food"
    ],
    "description": "Leather waterskin lined with pitch. Hydrate your barbarian.",
    "id": "waterskin-153"
  },
  {
    "name": "Whetstone",
    "category": "Adventuring Gear",
    "price": "1 cp",
    "rarity": "Common",
    "stock": 20,
    "tags": [
      "weapon care",
      "camp"
    ],
    "description": "Small stone for sharpening blades by the fire.",
    "id": "whetstone-154"
  },
  {
    "name": "Alchemist’s Supplies",
    "category": "Tools & Kits",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "alchemy"
    ],
    "description": "Glassware, burners, stirrers, salts, and tiny warning labels.",
    "id": "alchemist-s-supplies-155"
  },
  {
    "name": "Brewer’s Supplies",
    "category": "Tools & Kits",
    "price": "20 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Mash tub, copper pipes, hops, and brewer’s notebook.",
    "id": "brewer-s-supplies-156"
  },
  {
    "name": "Calligrapher’s Supplies",
    "category": "Tools & Kits",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "writing"
    ],
    "description": "Fine inks, nibs, and rulers for fancy documents.",
    "id": "calligrapher-s-supplies-157"
  },
  {
    "name": "Carpenter’s Tools",
    "category": "Tools & Kits",
    "price": "8 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Saws, plane, nails, and measuring cord.",
    "id": "carpenter-s-tools-158"
  },
  {
    "name": "Cartographer’s Tools",
    "category": "Tools & Kits",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "travel"
    ],
    "description": "Compass, parchment, inks, and mapmaking frames.",
    "id": "cartographer-s-tools-159"
  },
  {
    "name": "Cobbler’s Tools",
    "category": "Tools & Kits",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Awls, leather patches, small knives, and boot nails.",
    "id": "cobbler-s-tools-160"
  },
  {
    "name": "Cook’s Utensils",
    "category": "Tools & Kits",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "food"
    ],
    "description": "Pans, knives, spoons, spices, and battered recipe cards.",
    "id": "cook-s-utensils-161"
  },
  {
    "name": "Disguise Kit",
    "category": "Tools & Kits",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "social"
    ],
    "description": "Wigs, powders, paints, false scars, and theatrical glue.",
    "id": "disguise-kit-162"
  },
  {
    "name": "Forgery Kit",
    "category": "Tools & Kits",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "social"
    ],
    "description": "Papers, inks, seals, blades, and careful little brushes.",
    "id": "forgery-kit-163"
  },
  {
    "name": "Gaming Set, Dice",
    "category": "Tools & Kits",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "game",
      "tavern"
    ],
    "description": "Bone dice with dark pips and a suspiciously lucky six.",
    "id": "gaming-set-dice-164"
  },
  {
    "name": "Gaming Set, Dragonchess",
    "category": "Tools & Kits",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "game",
      "tavern"
    ],
    "description": "A carved board game with tiny painted dragons.",
    "id": "gaming-set-dragonchess-165"
  },
  {
    "name": "Gaming Set, Playing Cards",
    "category": "Tools & Kits",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "game",
      "tavern"
    ],
    "description": "A battered deck with missing corner marks.",
    "id": "gaming-set-playing-cards-166"
  },
  {
    "name": "Herbalism Kit",
    "category": "Tools & Kits",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "healing"
    ],
    "description": "Mortar, pouches, clippers, jars, and field herb guide.",
    "id": "herbalism-kit-167"
  },
  {
    "name": "Jeweler’s Tools",
    "category": "Tools & Kits",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Tiny files, lens, clamps, and velvet sorting cloth.",
    "id": "jeweler-s-tools-168"
  },
  {
    "name": "Leatherworker’s Tools",
    "category": "Tools & Kits",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Needles, punches, awls, dyes, and waxed thread.",
    "id": "leatherworker-s-tools-169"
  },
  {
    "name": "Mason’s Tools",
    "category": "Tools & Kits",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Chisels, hammer, level, and chalk line.",
    "id": "mason-s-tools-170"
  },
  {
    "name": "Navigator’s Tools",
    "category": "Tools & Kits",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "travel"
    ],
    "description": "Charts, compass, dividers, and star notes.",
    "id": "navigator-s-tools-171"
  },
  {
    "name": "Painter’s Supplies",
    "category": "Tools & Kits",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Pigments, brushes, cloth, and little jars of oil.",
    "id": "painter-s-supplies-172"
  },
  {
    "name": "Poisoner’s Kit",
    "category": "Tools & Kits",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "poison"
    ],
    "description": "Vials, gloves, blades, and a very stern label.",
    "id": "poisoner-s-kit-173"
  },
  {
    "name": "Potter’s Tools",
    "category": "Tools & Kits",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Clay knives, ribs, sponge, and shaping wire.",
    "id": "potter-s-tools-174"
  },
  {
    "name": "Smith’s Tools",
    "category": "Tools & Kits",
    "price": "20 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Hammer, tongs, files, charcoal, and travel anvil wedge.",
    "id": "smith-s-tools-175"
  },
  {
    "name": "Thieves’ Tools",
    "category": "Tools & Kits",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "stealth"
    ],
    "description": "Picks, hooks, clamps, and a silent apology to locked doors.",
    "id": "thieves-tools-176"
  },
  {
    "name": "Tinker’s Tools",
    "category": "Tools & Kits",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Tiny tools, wire, scraps, gears, and fiddly patience.",
    "id": "tinker-s-tools-177"
  },
  {
    "name": "Weaver’s Tools",
    "category": "Tools & Kits",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Shuttles, needles, threads, and small loom frame.",
    "id": "weaver-s-tools-178"
  },
  {
    "name": "Woodcarver’s Tools",
    "category": "Tools & Kits",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "tool",
      "craft"
    ],
    "description": "Knives, gouges, and smoothing cloth for careful hands.",
    "id": "woodcarver-s-tools-179"
  },
  {
    "name": "Bagpipes",
    "category": "Tools & Kits",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "Loud enough to inspire allies or clear a tavern.",
    "id": "bagpipes-180"
  },
  {
    "name": "Drum",
    "category": "Tools & Kits",
    "price": "6 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "Hide drum with painted rim and deep battlefield voice.",
    "id": "drum-181"
  },
  {
    "name": "Dulcimer",
    "category": "Tools & Kits",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A stringed instrument in a wooden case.",
    "id": "dulcimer-182"
  },
  {
    "name": "Flute",
    "category": "Tools & Kits",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A simple wooden flute with bright tone.",
    "id": "flute-183"
  },
  {
    "name": "Lute",
    "category": "Tools & Kits",
    "price": "35 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A polished lute with extra strings and bardic confidence.",
    "id": "lute-184"
  },
  {
    "name": "Lyre",
    "category": "Tools & Kits",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "Small lyre carved with vinework.",
    "id": "lyre-185"
  },
  {
    "name": "Horn",
    "category": "Tools & Kits",
    "price": "3 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A curved horn for signals, songs, and tavern dares.",
    "id": "horn-186"
  },
  {
    "name": "Pan Flute",
    "category": "Tools & Kits",
    "price": "12 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "Bundled pipes wrapped with green cord.",
    "id": "pan-flute-187"
  },
  {
    "name": "Shawm",
    "category": "Tools & Kits",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A reed instrument with sharp, carrying sound.",
    "id": "shawm-188"
  },
  {
    "name": "Viol",
    "category": "Tools & Kits",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 7,
    "tags": [
      "instrument",
      "music"
    ],
    "description": "A bowed instrument with dark wood and mellow voice.",
    "id": "viol-189"
  },
  {
    "name": "Adventurer’s Breakfast",
    "category": "Food & Tavern",
    "price": "4 cp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "meal",
      "breakfast"
    ],
    "description": "Oats, honey, apple, and enough coffee to face skeletons.",
    "id": "adventurer-s-breakfast-190"
  },
  {
    "name": "Roast Boar Haunch",
    "category": "Food & Tavern",
    "price": "6 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "meal",
      "meat"
    ],
    "description": "Thick roast meat with crackling, onions, and dark gravy.",
    "id": "roast-boar-haunch-191"
  },
  {
    "name": "Dwarven Stonebread",
    "category": "Food & Tavern",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "travel",
      "food"
    ],
    "description": "Dense bread that keeps for weeks and fights back when stale.",
    "id": "dwarven-stonebread-192"
  },
  {
    "name": "Elven Berry Loaf",
    "category": "Food & Tavern",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "food",
      "elven"
    ],
    "description": "Soft loaf dotted with sweet forest berries.",
    "id": "elven-berry-loaf-193"
  },
  {
    "name": "Dragon-Chilli Stew",
    "category": "Food & Tavern",
    "price": "8 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "meal",
      "spicy"
    ],
    "description": "Red stew that gives disadvantage on subtlety and cold weather.",
    "id": "dragon-chilli-stew-194"
  },
  {
    "name": "Goblin Market Skewers",
    "category": "Food & Tavern",
    "price": "3 cp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "street food",
      "risky"
    ],
    "description": "Mystery skewers. Popular. Questionable. Cheap.",
    "id": "goblin-market-skewers-195"
  },
  {
    "name": "Honeyed Trail Nuts",
    "category": "Food & Tavern",
    "price": "1 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "travel",
      "food"
    ],
    "description": "Nuts, seeds, honey, and dried apple packed in parchment.",
    "id": "honeyed-trail-nuts-196"
  },
  {
    "name": "Iron Rations, 7 days",
    "category": "Food & Tavern",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "travel",
      "food"
    ],
    "description": "Hard biscuits, salted meat, dried veg, and no joy.",
    "id": "iron-rations-7-days-197"
  },
  {
    "name": "Standard Rations, 7 days",
    "category": "Food & Tavern",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "travel",
      "food"
    ],
    "description": "A week of practical food for practical people.",
    "id": "standard-rations-7-days-198"
  },
  {
    "name": "Wheel of Cave Cheese",
    "category": "Food & Tavern",
    "price": "4 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "food",
      "tavern"
    ],
    "description": "A hard cheese aged underground in wax cloth.",
    "id": "wheel-of-cave-cheese-199"
  },
  {
    "name": "Pickled Kraken Tentacle",
    "category": "Food & Tavern",
    "price": "7 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "seafood",
      "tavern"
    ],
    "description": "A coastal snack with more chew than sense.",
    "id": "pickled-kraken-tentacle-200"
  },
  {
    "name": "Mushroom & Barley Pie",
    "category": "Food & Tavern",
    "price": "4 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "meal",
      "vegetarian"
    ],
    "description": "A warm pie with thick mushroom gravy.",
    "id": "mushroom-barley-pie-201"
  },
  {
    "name": "Owlbear Jerky",
    "category": "Food & Tavern",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "travel",
      "meat"
    ],
    "description": "Tough, smoky strips from a legally unclear source.",
    "id": "owlbear-jerky-202"
  },
  {
    "name": "Potion-Brewer’s Biscuits",
    "category": "Food & Tavern",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "food",
      "alchemy"
    ],
    "description": "Dry biscuits made to settle the stomach after bad alchemy.",
    "id": "potion-brewer-s-biscuits-203"
  },
  {
    "name": "Wizard’s Tea Blend",
    "category": "Food & Tavern",
    "price": "3 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "tea"
    ],
    "description": "A fragrant tea that smells of citrus, smoke, and library dust.",
    "id": "wizard-s-tea-blend-204"
  },
  {
    "name": "Blackroot Coffee",
    "category": "Food & Tavern",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "coffee"
    ],
    "description": "Bitter black coffee for watch duty and necromancy lectures.",
    "id": "blackroot-coffee-205"
  },
  {
    "name": "Honey Mead Mug",
    "category": "Food & Tavern",
    "price": "4 cp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "tavern"
    ],
    "description": "Sweet tavern mead served in a chipped mug.",
    "id": "honey-mead-mug-206"
  },
  {
    "name": "Tankard of Ale",
    "category": "Food & Tavern",
    "price": "4 cp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "tavern"
    ],
    "description": "Foamy ale, room temperature, served with local gossip.",
    "id": "tankard-of-ale-207"
  },
  {
    "name": "Fine Wine Bottle",
    "category": "Food & Tavern",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "luxury"
    ],
    "description": "A sealed bottle from a noble cellar, or so the label claims.",
    "id": "fine-wine-bottle-208"
  },
  {
    "name": "Spiced Winter Cider",
    "category": "Food & Tavern",
    "price": "2 sp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "drink",
      "warm"
    ],
    "description": "Warm apple cider with cinnamon, clove, and tavern cheer.",
    "id": "spiced-winter-cider-209"
  },
  {
    "name": "Campfire Soup Kit",
    "category": "Food & Tavern",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 25,
    "tags": [
      "camp",
      "meal"
    ],
    "description": "Dried vegetables, stock herbs, and instructions a barbarian can follow.",
    "id": "campfire-soup-kit-210"
  },
  {
    "name": "Midnight Rations",
    "category": "Food & Tavern",
    "price": "8 sp",
    "rarity": "Uncommon",
    "stock": 25,
    "tags": [
      "travel",
      "food",
      "original"
    ],
    "description": "Dark bread, smoked sausage, and blue cheese wrapped in black cloth.",
    "id": "midnight-rations-211"
  },
  {
    "name": "Hero’s Feast Board",
    "category": "Food & Tavern",
    "price": "12 gp",
    "rarity": "Rare",
    "stock": 25,
    "tags": [
      "meal",
      "luxury",
      "original",
      "rare"
    ],
    "description": "A massive board of meats, cheese, fruit, bread, and bragging rights.",
    "id": "hero-s-feast-board-212"
  },
  {
    "name": "Feywild Sugar Plums",
    "category": "Food & Tavern",
    "price": "5 gp",
    "rarity": "Rare",
    "stock": 25,
    "tags": [
      "food",
      "fey",
      "original",
      "rare"
    ],
    "description": "Sweet plums that sparkle faintly and vanish from unattended pockets.",
    "id": "feywild-sugar-plums-213"
  },
  {
    "name": "Donkey",
    "category": "Mounts & Travel",
    "price": "8 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "Patient, stubborn, and somehow wiser than the party.",
    "id": "donkey-214"
  },
  {
    "name": "Mule",
    "category": "Mounts & Travel",
    "price": "8 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "Reliable pack animal with judgemental eyes.",
    "id": "mule-215"
  },
  {
    "name": "Pony",
    "category": "Mounts & Travel",
    "price": "30 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "Small riding mount for halflings, gnomes, and lucky children.",
    "id": "pony-216"
  },
  {
    "name": "Riding Horse",
    "category": "Mounts & Travel",
    "price": "75 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "A trained horse with saddle scars and calm step.",
    "id": "riding-horse-217"
  },
  {
    "name": "Draft Horse",
    "category": "Mounts & Travel",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "Strong horse for carts, ploughs, and merchant roads.",
    "id": "draft-horse-218"
  },
  {
    "name": "Warhorse",
    "category": "Mounts & Travel",
    "price": "400 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "A trained battle mount with iron nerve and proud stance.",
    "id": "warhorse-219"
  },
  {
    "name": "Camel",
    "category": "Mounts & Travel",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "Desert mount with long lashes and a hateful attitude.",
    "id": "camel-220"
  },
  {
    "name": "Elephant",
    "category": "Mounts & Travel",
    "price": "200 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount",
      "animal"
    ],
    "description": "A massive beast for wealthy caravans and louder entrances.",
    "id": "elephant-221"
  },
  {
    "name": "Mastiff",
    "category": "Mounts & Travel",
    "price": "25 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "animal",
      "companion"
    ],
    "description": "A loyal guard dog with leather collar and bright eyes.",
    "id": "mastiff-222"
  },
  {
    "name": "Saddle, Riding",
    "category": "Mounts & Travel",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount gear",
      "travel"
    ],
    "description": "Leather riding saddle with brass studs.",
    "id": "saddle-riding-223"
  },
  {
    "name": "Saddle, Pack",
    "category": "Mounts & Travel",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount gear",
      "travel"
    ],
    "description": "Simple pack saddle for bags and crates.",
    "id": "saddle-pack-224"
  },
  {
    "name": "Saddlebags",
    "category": "Mounts & Travel",
    "price": "4 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "storage",
      "mount gear"
    ],
    "description": "Paired leather bags for a mount. Smells of road dust.",
    "id": "saddlebags-225"
  },
  {
    "name": "Bit and Bridle",
    "category": "Mounts & Travel",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "mount gear",
      "travel"
    ],
    "description": "Basic bridle and bit for trained mounts.",
    "id": "bit-and-bridle-226"
  },
  {
    "name": "Feed, 1 day",
    "category": "Mounts & Travel",
    "price": "5 cp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "animal",
      "food"
    ],
    "description": "A day of grain and fodder for a mount.",
    "id": "feed-1-day-227"
  },
  {
    "name": "Cart",
    "category": "Mounts & Travel",
    "price": "15 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "vehicle",
      "travel"
    ],
    "description": "A two-wheeled cart for goods, bodies, or treasure.",
    "id": "cart-228"
  },
  {
    "name": "Wagon",
    "category": "Mounts & Travel",
    "price": "35 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "vehicle",
      "travel"
    ],
    "description": "A four-wheeled wagon with iron-rimmed wheels.",
    "id": "wagon-229"
  },
  {
    "name": "Rowboat",
    "category": "Mounts & Travel",
    "price": "50 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "vehicle",
      "water"
    ],
    "description": "A small rowboat with oars and tarred seams.",
    "id": "rowboat-230"
  },
  {
    "name": "Keelboat Passage Token",
    "category": "Mounts & Travel",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "service",
      "travel",
      "original"
    ],
    "description": "One paid passage on a river keelboat.",
    "id": "keelboat-passage-token-231"
  },
  {
    "name": "Caravan Guard Contract",
    "category": "Mounts & Travel",
    "price": "2 gp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "service",
      "travel",
      "original"
    ],
    "description": "A stamped contract hiring one day of caravan protection.",
    "id": "caravan-guard-contract-232"
  },
  {
    "name": "Stable Night Voucher",
    "category": "Mounts & Travel",
    "price": "5 sp",
    "rarity": "Common",
    "stock": 9,
    "tags": [
      "service",
      "mount",
      "original"
    ],
    "description": "A prepaid stable stall with hay and water.",
    "id": "stable-night-voucher-233"
  },
  {
    "name": "Everwarm Bedroll",
    "category": "Magic Oddities",
    "price": "80 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "camp",
      "original"
    ],
    "description": "A bedroll that stays comfortably warm unless insulted.",
    "id": "everwarm-bedroll-234"
  },
  {
    "name": "Rope of Remembered Knots",
    "category": "Magic Oddities",
    "price": "120 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "dungeon",
      "original",
      "rare"
    ],
    "description": "A rope that reforms the last knot tied in it when flicked.",
    "id": "rope-of-remembered-knots-235"
  },
  {
    "name": "Lantern of Honest Shadows",
    "category": "Magic Oddities",
    "price": "95 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "light",
      "original",
      "rare"
    ],
    "description": "Casts shadows that point the same way, even near illusions.",
    "id": "lantern-of-honest-shadows-236"
  },
  {
    "name": "Goblet of Sobering",
    "category": "Magic Oddities",
    "price": "60 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "tavern",
      "original"
    ],
    "description": "Turns ale into water after the third drink. Very unpopular.",
    "id": "goblet-of-sobering-237"
  },
  {
    "name": "Coin of Minor Luck",
    "category": "Magic Oddities",
    "price": "150 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "luck",
      "original",
      "rare"
    ],
    "description": "A nicked silver coin that lands favourably once, then becomes ordinary.",
    "id": "coin-of-minor-luck-238"
  },
  {
    "name": "Whispering Chalk",
    "category": "Magic Oddities",
    "price": "45 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "dungeon",
      "original"
    ],
    "description": "Marks only visible to the person named while writing.",
    "id": "whispering-chalk-239"
  },
  {
    "name": "Cloak Pin of Dry Socks",
    "category": "Magic Oddities",
    "price": "70 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "travel",
      "original"
    ],
    "description": "Keeps socks dry through rain, mud, and questionable puddles.",
    "id": "cloak-pin-of-dry-socks-240"
  },
  {
    "name": "Map That Hates Being Lost",
    "category": "Magic Oddities",
    "price": "200 gp",
    "rarity": "Very Rare",
    "stock": 3,
    "tags": [
      "magic",
      "travel",
      "original",
      "rare"
    ],
    "description": "The map crawls back into your pack after being misplaced.",
    "id": "map-that-hates-being-lost-241"
  },
  {
    "name": "Ring of Dramatic Sparkles",
    "category": "Magic Oddities",
    "price": "35 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "social",
      "original"
    ],
    "description": "Creates harmless sparkles when you enter a room. Bards approve.",
    "id": "ring-of-dramatic-sparkles-242"
  },
  {
    "name": "Tankard of Refilling Foam",
    "category": "Magic Oddities",
    "price": "85 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "tavern",
      "original",
      "rare"
    ],
    "description": "Always looks freshly poured, even when empty. Sad but convincing.",
    "id": "tankard-of-refilling-foam-243"
  },
  {
    "name": "Boots of Silent Floorboards",
    "category": "Magic Oddities",
    "price": "180 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "stealth",
      "original",
      "rare"
    ],
    "description": "Muffle creaks from normal wooden floors. Not helpful on gravel.",
    "id": "boots-of-silent-floorboards-244"
  },
  {
    "name": "Quill of Neat Lies",
    "category": "Magic Oddities",
    "price": "110 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "writing",
      "original",
      "rare"
    ],
    "description": "Makes handwriting look official, even when the content is nonsense.",
    "id": "quill-of-neat-lies-245"
  },
  {
    "name": "Candle of Last Watch",
    "category": "Magic Oddities",
    "price": "75 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "camp",
      "original"
    ],
    "description": "Burns blue when someone nearby falls asleep on watch.",
    "id": "candle-of-last-watch-246"
  },
  {
    "name": "Pocket Doorstop of Holding",
    "category": "Magic Oddities",
    "price": "55 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "dungeon",
      "original"
    ],
    "description": "A tiny wedge that can hold an ordinary door shut like a mule.",
    "id": "pocket-doorstop-of-holding-247"
  },
  {
    "name": "Little Bell of Bad Vibes",
    "category": "Magic Oddities",
    "price": "130 gp",
    "rarity": "Rare",
    "stock": 3,
    "tags": [
      "magic",
      "dungeon",
      "original",
      "rare"
    ],
    "description": "Rings softly near cursed-looking things. False positives common.",
    "id": "little-bell-of-bad-vibes-248"
  },
  {
    "name": "Mirror of Backward Compliments",
    "category": "Magic Oddities",
    "price": "40 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "social",
      "original"
    ],
    "description": "Shows you as heroic while insulting your posture.",
    "id": "mirror-of-backward-compliments-249"
  },
  {
    "name": "Skeleton Key Bottle Opener",
    "category": "Magic Oddities",
    "price": "25 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "tavern",
      "original"
    ],
    "description": "Does not open locks. Opens bottles with spooky confidence.",
    "id": "skeleton-key-bottle-opener-250"
  },
  {
    "name": "Bookmark of Unfinished Quests",
    "category": "Magic Oddities",
    "price": "65 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "writing",
      "original"
    ],
    "description": "Glows when placed in a journal beside unresolved quest notes.",
    "id": "bookmark-of-unfinished-quests-251"
  },
  {
    "name": "Satchel of Breadcrumbs",
    "category": "Magic Oddities",
    "price": "90 gp",
    "rarity": "Uncommon",
    "stock": 3,
    "tags": [
      "magic",
      "travel",
      "original"
    ],
    "description": "Produces a small trail of harmless crumbs once per day. Birds love it.",
    "id": "satchel-of-breadcrumbs-252"
  },
  {
    "name": "Hearthstone Pebble",
    "category": "Magic Oddities",
    "price": "140 gp",
    "rarity": "Legendary",
    "stock": 3,
    "tags": [
      "magic",
      "travel",
      "original",
      "rare"
    ],
    "description": "Feels warm when pointing toward the last safe campfire you slept beside.",
    "id": "hearthstone-pebble-253"
  },
  {
    "name": "Arcane Focus Crystal",
    "category": "Spellcasting",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "spellcasting"
    ],
    "description": "A clear crystal focus wrapped in copper wire.",
    "id": "arcane-focus-crystal-254"
  },
  {
    "name": "Arcane Focus Orb",
    "category": "Spellcasting",
    "price": "20 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "spellcasting"
    ],
    "description": "A smoky glass orb for weighty wizard gestures.",
    "id": "arcane-focus-orb-255"
  },
  {
    "name": "Arcane Focus Rod",
    "category": "Spellcasting",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "spellcasting"
    ],
    "description": "A short carved rod capped in iron.",
    "id": "arcane-focus-rod-256"
  },
  {
    "name": "Arcane Focus Staff",
    "category": "Spellcasting",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "spellcasting"
    ],
    "description": "A spellcaster’s staff etched with simple spirals.",
    "id": "arcane-focus-staff-257"
  },
  {
    "name": "Arcane Focus Wand",
    "category": "Spellcasting",
    "price": "10 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "spellcasting"
    ],
    "description": "A slender wand with a dark polished grip.",
    "id": "arcane-focus-wand-258"
  },
  {
    "name": "Druidic Focus Sprig",
    "category": "Spellcasting",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "druid"
    ],
    "description": "A preserved sprig bound with green thread.",
    "id": "druidic-focus-sprig-259"
  },
  {
    "name": "Druidic Focus Totem",
    "category": "Spellcasting",
    "price": "1 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "druid"
    ],
    "description": "A tiny carved totem worn on a cord.",
    "id": "druidic-focus-totem-260"
  },
  {
    "name": "Druidic Focus Wooden Staff",
    "category": "Spellcasting",
    "price": "5 gp",
    "rarity": "Common",
    "stock": 8,
    "tags": [
      "focus",
      "druid"
    ],
    "description": "A living-looking staff rubbed with beeswax.",
    "id": "druidic-focus-wooden-staff-261"
  },
  {
    "name": "Scroll Case Bundle",
    "category": "Spellcasting",
    "price": "4 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "writing",
      "storage",
      "original"
    ],
    "description": "Three waxed scroll cases tied with leather cord.",
    "id": "scroll-case-bundle-262"
  },
  {
    "name": "Blank Spell Scroll",
    "category": "Spellcasting",
    "price": "25 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "spellcasting",
      "writing",
      "original"
    ],
    "description": "Prepared vellum for copying minor magical formulae.",
    "id": "blank-spell-scroll-263"
  },
  {
    "name": "Ritual Chalk Circle Kit",
    "category": "Spellcasting",
    "price": "18 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "spellcasting",
      "ritual",
      "original"
    ],
    "description": "Coloured chalks, string, copper pins, and a circular guide.",
    "id": "ritual-chalk-circle-kit-264"
  },
  {
    "name": "Incense of the Quiet Hour",
    "category": "Spellcasting",
    "price": "15 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "spellcasting",
      "ritual",
      "original"
    ],
    "description": "Slow-burning incense used by temples, druids, and tired DMs.",
    "id": "incense-of-the-quiet-hour-265"
  },
  {
    "name": "Familiar Snack Tin",
    "category": "Spellcasting",
    "price": "6 gp",
    "rarity": "Uncommon",
    "stock": 8,
    "tags": [
      "spellcasting",
      "animal",
      "original"
    ],
    "description": "Tiny dried treats for owls, cats, toads, and suspicious ravens.",
    "id": "familiar-snack-tin-266"
  },
  {
    "name": "Wax Seal of Warding",
    "category": "Spellcasting",
    "price": "35 gp",
    "rarity": "Rare",
    "stock": 8,
    "tags": [
      "spellcasting",
      "writing",
      "original",
      "rare"
    ],
    "description": "A wax seal kit for marking “do not open” on magical letters.",
    "id": "wax-seal-of-warding-267"
  },
  {
    "name": "Rune-Stitched Thread",
    "category": "Spellcasting",
    "price": "28 gp",
    "rarity": "Rare",
    "stock": 8,
    "tags": [
      "spellcasting",
      "crafting",
      "original",
      "rare"
    ],
    "description": "Silver thread used to repair robes, charms, and dramatic cloaks.",
    "id": "rune-stitched-thread-268"
  }
];
const loadedItems = Array.isArray(window.SHOP_ITEMS) ? window.SHOP_ITEMS : [];
const items = loadedItems.length ? loadedItems : FALLBACK_ITEMS;

const PAGE_CONFIG = {
  home: {
    theme: 'home',
    label: 'Great Hall',
    title: 'The Rusty Dragon Market',
    description: 'A welcoming medieval market full of wood, plants, candlelight and questionable bargains.',
    mode: 'all'
  },
  weapons: {
    theme: 'weapons',
    label: 'The Armoury',
    title: 'Weapons',
    description: 'Polished blades, brutal hammers, bows, axes and steel that catches the forge light.',
    categories: ['Weapons']
  },
  armour: {
    theme: 'armour',
    label: 'The Shield Wall',
    title: 'Armour & Shields',
    description: 'Leather, mail, plate and shields stacked under warm brass lanterns.',
    categories: ['Armour & Shields']
  },
  potions: {
    theme: 'potions',
    label: 'The Apothecary',
    title: 'Potions & Alchemy',
    description: 'Bubbling cauldrons, glowing bottles, oils, antidotes and weird liquids that should not be sniffed.',
    categories: ['Potions & Alchemy']
  },
  healing: {
    theme: 'healing',
    label: 'The Healer’s Shelf',
    title: 'Health & Healing',
    description: 'Healing draughts, salves, antidotes, tonics and supplies for the party member who always drops first.',
    custom: item => /heal|healing|antidote|antitoxin|restor|remedy|salve|medicine|medic|revive|cure|health|stabil/i.test([item.name, item.description, ...(item.tags || [])].join(' '))
  },
  tavern: {
    theme: 'tavern',
    label: 'The Tavern Counter',
    title: 'Food & Tavern',
    description: 'Hot stew, travel rations, ale, warm bread and things wrapped in leaves for the road.',
    categories: ['Food & Tavern']
  },
  magic: {
    theme: 'magic',
    label: 'The Arcane Cabinet',
    title: 'Magic & Spellcasting',
    description: 'Arcane foci, scroll supplies, ritual components and oddities that hum when ignored.',
    categories: ['Magic Oddities', 'Spellcasting']
  },
  gear: {
    theme: 'gear',
    label: 'The Traveller’s Bench',
    title: 'Gear & Tools',
    description: 'Packs, rope, tools, mounts and the practical kit everyone forgets until the dungeon punishes them.',
    categories: ['Adventuring Gear', 'Tools & Kits', 'Mounts & Travel']
  }
};

const categoryDescriptions = {
  'Weapons': 'Blades, bows, axes, clubs and steel for dangerous work.',
  'Armour & Shields': 'Protection for heroes who prefer walking out alive.',
  'Potions & Alchemy': 'Potions, oils, antidotes and brewing supplies.',
  'Adventuring Gear': 'Rope, torches, packs, traps and dungeon essentials.',
  'Tools & Kits': 'Craft kits, instruments, gaming sets and professional tools.',
  'Food & Tavern': 'Meals, rations, drink and warm tavern stock.',
  'Mounts & Travel': 'Transport, mounts, carts and road supplies.',
  'Magic Oddities': 'Strange trinkets, curios and enchanted clutter.',
  'Spellcasting': 'Foci, ritual gear, scroll supplies and arcane tools.'
};

const categoryOrder = ['Weapons', 'Armour & Shields', 'Potions & Alchemy', 'Adventuring Gear', 'Tools & Kits', 'Food & Tavern', 'Mounts & Travel', 'Magic Oddities', 'Spellcasting'];
const rarityRank = { Common: 1, Uncommon: 2, Rare: 3, 'Very Rare': 4, Legendary: 5 };
const coinValue = { cp: 0.01, sp: 0.1, ep: 0.5, gp: 1, pp: 10 };

const state = {
  page: 'home',
  search: '',
  category: 'All',
  rarity: 'All',
  price: 'all',
  tag: 'All',
  sort: 'name-asc',
  stockOnly: false
};

let cart = JSON.parse(localStorage.getItem('rustyDragonCart') || '{}');
let remoteReserved = {};
let serverOnline = false;
const useSharedServer = location.protocol !== 'file:';
const sessionId = getSessionId();

const els = {
  roomGrid: document.getElementById('roomGrid'),
  homePage: document.getElementById('homePage'),
  shopPage: document.getElementById('shopPage'),
  themeHero: document.getElementById('themeHero'),
  themeLabel: document.getElementById('themeLabel'),
  themeTitle: document.getElementById('themeTitle'),
  themeDescription: document.getElementById('themeDescription'),
  themeArt: document.getElementById('themeArt'),
  productGrid: document.getElementById('productGrid'),
  searchInput: document.getElementById('searchInput'),
  categorySelect: document.getElementById('categorySelect'),
  raritySelect: document.getElementById('raritySelect'),
  priceSelect: document.getElementById('priceSelect'),
  tagSelect: document.getElementById('tagSelect'),
  sortSelect: document.getElementById('sortSelect'),
  stockOnly: document.getElementById('stockOnly'),
  activeChips: document.getElementById('activeChips'),
  activeCategoryTitle: document.getElementById('activeCategoryTitle'),
  resultCount: document.getElementById('resultCount'),
  clearFilters: document.getElementById('clearFilters'),
  cartButton: document.getElementById('cartButton'),
  closeCart: document.getElementById('closeCart'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartItems: document.getElementById('cartItems'),
  cartCount: document.getElementById('cartCount'),
  cartTotal: document.getElementById('cartTotal'),
  emptyCartButton: document.getElementById('emptyCartButton'),
  checkoutButton: document.getElementById('checkoutButton'),
  checkoutDialog: document.getElementById('checkoutDialog'),
  liveStatus: document.getElementById('liveStatus')
};

function getSessionId() {
  const key = 'rustyDragonSessionId';
  let existing = localStorage.getItem(key);
  if (!existing) {
    existing = `traveller-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, existing);
  }
  return existing;
}

function updateLiveStatus(message, online = serverOnline) {
  if (!els.liveStatus) return;
  serverOnline = online;
  els.liveStatus.textContent = message;
  els.liveStatus.classList.toggle('online', online);
  els.liveStatus.classList.toggle('offline', !online);
}

function applyRemoteState(data) {
  if (!data || typeof data !== 'object') return;
  remoteReserved = data.reserved || {};
  cart = data.cart || {};
  saveCart();
  updateLiveStatus(`Live shared stock • ${data.activeBaskets || 0} baskets`, true);
  renderCart();
  render();
}

async function postCartAction(payload) {
  if (!useSharedServer) return false;
  try {
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, ...payload })
    });
    const data = await response.json();
    applyRemoteState(data);
    if (!response.ok || data.ok === false) {
      showToast(data.message || 'That item is already reserved.');
    }
    return true;
  } catch (error) {
    updateLiveStatus('Local mode • shared server offline', false);
    return false;
  }
}

async function fetchInitialState() {
  if (!useSharedServer) {
    updateLiveStatus('Local mode • open through server for multiplayer', false);
    return;
  }
  try {
    const response = await fetch(`/api/state?sessionId=${encodeURIComponent(sessionId)}`, { cache: 'no-store' });
    applyRemoteState(await response.json());
  } catch (error) {
    updateLiveStatus('Local mode • shared server offline', false);
  }
}

function connectLiveStock() {
  if (!useSharedServer || !window.EventSource) return;
  const eventSource = new EventSource(`/events?sessionId=${encodeURIComponent(sessionId)}`);
  eventSource.addEventListener('state', event => {
    try { applyRemoteState(JSON.parse(event.data)); } catch {}
  });
  eventSource.onerror = () => updateLiveStatus('Reconnecting shared stock...', false);
}

function startHeartbeat() {
  if (!useSharedServer) return;
  setInterval(() => {
    fetch('/api/heartbeat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    }).catch(() => updateLiveStatus('Local mode • shared server offline', false));
  }, 20000);
}

let toastTimer = null;
function showToast(message) {
  let toast = document.getElementById('shopToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'shopToast';
    toast.className = 'shop-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function isReserved(id) {
  return Boolean(remoteReserved[id] || cart[id]);
}

function parsePrice(price) {
  if (!price) return 0;
  const match = String(price).toLowerCase().match(/([\d,.]+)\s*(cp|sp|ep|gp|pp)/);
  if (!match) return 0;
  return Number(match[1].replace(',', '')) * coinValue[match[2]];
}

function formatTotal(value) {
  if (value < 1) return `${Math.round(value * 100)} cp`;
  if (value < 10 && value % 1 !== 0) return `${value.toFixed(1)} gp`;
  return `${Math.round(value).toLocaleString()} gp`;
}

function normaliseRarityClass(rarity) {
  return String(rarity || 'Common').replace(/\s/g, '');
}

function categories() {
  const found = [...new Set(items.map(item => item.category))];
  return categoryOrder.filter(category => found.includes(category)).concat(found.filter(category => !categoryOrder.includes(category)));
}

function pageConfig(page = state.page) {
  return PAGE_CONFIG[page] || PAGE_CONFIG.home;
}

function itemBelongsToPage(item, page = state.page) {
  const config = pageConfig(page);
  if (page === 'home' || config.mode === 'all') return true;
  if (config.categories && config.categories.includes(item.category)) return true;
  if (typeof config.custom === 'function' && config.custom(item)) return true;
  return false;
}

function availableItems() {
  return items.filter(item => !isReserved(item.id));
}

function pageItems() {
  return availableItems().filter(item => itemBelongsToPage(item));
}

function basketItemCount() {
  return cartEntries().reduce((sum, entry) => sum + entry.qty, 0);
}

function itemTagsForCurrentView() {
  const pool = pageItems().filter(item => state.category === 'All' || item.category === state.category);
  const tags = new Set();
  pool.forEach(item => (item.tags || []).forEach(tag => tags.add(tag)));
  return [...tags].sort((a, b) => a.localeCompare(b));
}

function rarityOptionsForCurrentView() {
  const pool = pageItems().filter(item => state.category === 'All' || item.category === state.category);
  return [...new Set(pool.map(item => item.rarity || 'Common'))].sort((a, b) => (rarityRank[a] || 99) - (rarityRank[b] || 99));
}

function categoriesForCurrentView() {
  const found = [...new Set(pageItems().map(item => item.category))];
  return categoryOrder.filter(category => found.includes(category)).concat(found.filter(category => !categoryOrder.includes(category)));
}

function priceMatches(item) {
  const price = parsePrice(item.price);
  if (state.price === 'under-1') return price < 1;
  if (state.price === '1-10') return price >= 1 && price <= 10;
  if (state.price === '10-50') return price > 10 && price <= 50;
  if (state.price === '50-500') return price > 50 && price <= 500;
  if (state.price === '500-plus') return price > 500;
  return true;
}

function itemMatches(item) {
  const query = state.search.trim().toLowerCase();
  const notInBasket = !isReserved(item.id);
  const onPage = itemBelongsToPage(item);
  const inCategory = state.category === 'All' || item.category === state.category;
  const inRarity = state.rarity === 'All' || item.rarity === state.rarity;
  const inTag = state.tag === 'All' || (item.tags || []).includes(state.tag);
  const inStock = !state.stockOnly || Number(item.stock) > 0;
  const haystack = [item.name, item.category, item.rarity, item.price, item.description, ...(item.tags || [])].join(' ').toLowerCase();
  const inSearch = !query || haystack.includes(query);
  return notInBasket && onPage && inCategory && inRarity && inTag && inStock && priceMatches(item) && inSearch;
}

function getFilteredItems() {
  return items.filter(itemMatches).sort((a, b) => {
    if (state.sort === 'price-asc') return parsePrice(a.price) - parsePrice(b.price) || a.name.localeCompare(b.name);
    if (state.sort === 'price-desc') return parsePrice(b.price) - parsePrice(a.price) || a.name.localeCompare(b.name);
    if (state.sort === 'rarity-desc') return (rarityRank[b.rarity] || 0) - (rarityRank[a.rarity] || 0) || a.name.localeCompare(b.name);
    if (state.sort === 'rarity-asc') return (rarityRank[a.rarity] || 99) - (rarityRank[b.rarity] || 99) || a.name.localeCompare(b.name);
    if (state.sort === 'stock-desc') return Number(b.stock || 0) - Number(a.stock || 0) || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  });
}

function groupByCategory(filteredItems) {
  const groups = new Map();
  categoriesForCurrentView().forEach(category => groups.set(category, []));
  filteredItems.forEach(item => {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
  });
  return [...groups.entries()].filter(([, groupItems]) => groupItems.length);
}

function resetFiltersForPage() {
  state.search = '';
  state.category = 'All';
  state.rarity = 'All';
  state.price = 'all';
  state.tag = 'All';
  state.sort = 'name-asc';
  state.stockOnly = false;
  if (els.searchInput) els.searchInput.value = '';
}

function setPage(page, shouldScroll = true) {
  if (!PAGE_CONFIG[page]) page = 'home';
  state.page = page;
  resetFiltersForPage();
  renderPageShell();
  render();
  if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setCategory(category, shouldScroll = true) {
  state.category = category;
  if (!rarityOptionsForCurrentView().includes(state.rarity)) state.rarity = 'All';
  if (!itemTagsForCurrentView().includes(state.tag)) state.tag = 'All';
  render();
  if (shouldScroll) document.getElementById('shopPage').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function svgData(markup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(markup)}`;
}

function escapeXml(text) {
  return String(text || '').replace(/[<>&"']/g, c => ({ '<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;' }[c]));
}

function artType(item) {
  const name = (item.name || '').toLowerCase();
  const category = item.category || '';
  if (category === 'Weapons') {
    if (/(dagger|knife)/.test(name)) return 'dagger';
    if (/(axe)/.test(name)) return 'axe';
    if (/(bow|crossbow|sling|blowgun|dart|net)/.test(name)) return 'bow';
    if (/(spear|pike|halberd|glaive|trident|javelin|lance)/.test(name)) return 'spear';
    if (/(hammer|mace|maul|club|flail|morningstar)/.test(name)) return 'hammer';
    return 'sword';
  }
  if (category === 'Armour & Shields') return /shield/.test(name) ? 'shield' : 'armor';
  if (category === 'Potions & Alchemy') return /(healing|health|antidote|antitoxin|remedy|salve)/.test(name) ? 'healingPotion' : 'potion';
  if (category === 'Adventuring Gear') {
    if (/(rope|grappling|hook)/.test(name)) return 'rope';
    if (/(torch|lantern|candle)/.test(name)) return 'torch';
    if (/(backpack|pack|satchel|bag)/.test(name)) return 'pack';
    return 'gear';
  }
  if (category === 'Tools & Kits') return /(lute|flute|drum|horn|lyre|instrument)/.test(name) ? 'instrument' : 'tools';
  if (category === 'Food & Tavern') return /(ale|wine|mead|beer|drink|tea|coffee)/.test(name) ? 'drink' : 'food';
  if (category === 'Mounts & Travel') return /(wagon|cart|carriage|boat)/.test(name) ? 'cart' : 'horse';
  if (category === 'Spellcasting') {
    if (/(scroll|book|tome)/.test(name)) return 'scroll';
    if (/(staff)/.test(name)) return 'staff';
    return 'wand';
  }
  if (category === 'Magic Oddities') {
    if (/(ring|amulet|necklace|charm)/.test(name)) return 'amulet';
    if (/(orb|crystal|gem|stone)/.test(name)) return 'crystal';
    return 'relic';
  }
  return 'gear';
}

function itemImage(item, label = '') {
  const type = artType(item);
  const rarity = item.rarity || 'Common';
  const accent = { Common: '#caa56a', Uncommon: '#7ec16e', Rare: '#69a7dd', 'Very Rare': '#9f7be8', Legendary: '#e3a33e' }[rarity] || '#caa56a';
  const frame = `
    <defs>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a6434"/><stop offset="55%" stop-color="#68401f"/><stop offset="100%" stop-color="#3e230f"/></linearGradient>
      <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7e7bf"/><stop offset="100%" stop-color="#d5b979"/></linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.32"/></filter>
    </defs>
    <rect width="260" height="210" rx="22" fill="url(#wood)"/>
    <path d="M12 44 H248 M12 104 H248 M12 164 H248" stroke="rgba(35,18,7,.25)" stroke-width="3"/>
    <rect x="16" y="16" width="228" height="178" rx="18" fill="url(#paper)" opacity=".98"/>
    <circle cx="32" cy="32" r="5" fill="#2b1609"/><circle cx="228" cy="32" r="5" fill="#2b1609"/><circle cx="32" cy="178" r="5" fill="#2b1609"/><circle cx="228" cy="178" r="5" fill="#2b1609"/>
    <rect x="25" y="25" width="210" height="160" rx="14" fill="none" stroke="${accent}" stroke-width="4" opacity=".55"/>`;
  const pieces = {
    sword: `<g filter="url(#shadow)" transform="translate(7,-4) rotate(-18 130 105)"><rect x="123" y="38" width="15" height="93" rx="7" fill="#e8edf3"/><rect x="119" y="129" width="23" height="9" rx="4" fill="#8a5a2d"/><rect x="98" y="137" width="65" height="12" rx="6" fill="#4e2f18"/><rect x="122" y="149" width="17" height="36" rx="7" fill="#8a562c"/></g>`,
    dagger: `<g filter="url(#shadow)" transform="rotate(-20 130 105)"><polygon points="130,42 148,110 112,110" fill="#e1e6ed"/><rect x="121" y="109" width="18" height="10" rx="4" fill="#895629"/><rect x="105" y="118" width="50" height="10" rx="5" fill="#4e2f18"/><rect x="122" y="128" width="17" height="39" rx="7" fill="#8a562c"/></g>`,
    axe: `<g filter="url(#shadow)"><rect x="123" y="48" width="15" height="120" rx="7" fill="#83512a"/><path d="M138 60 C184 50,195 82,168 114 L138 106 Z" fill="#ccd2da"/><path d="M123 60 C82 65,80 100,108 118 L123 109 Z" fill="#aeb5be"/></g>`,
    hammer: `<g filter="url(#shadow)"><rect x="124" y="70" width="15" height="103" rx="7" fill="#80502a"/><rect x="82" y="54" width="96" height="34" rx="10" fill="#a9b0b9"/><rect x="99" y="62" width="62" height="16" rx="8" fill="#d6dbe1"/></g>`,
    spear: `<g filter="url(#shadow)" transform="rotate(24 130 105)"><rect x="126" y="36" width="9" height="145" rx="5" fill="#80502a"/><polygon points="130,24 148,54 112,54" fill="#e2e6eb"/></g>`,
    bow: `<g filter="url(#shadow)"><path d="M94 44 C56 86,56 126,94 168" fill="none" stroke="#7e4f28" stroke-width="12" stroke-linecap="round"/><path d="M166 44 C204 86,204 126,166 168" fill="none" stroke="#7e4f28" stroke-width="12" stroke-linecap="round"/><line x1="94" y1="50" x2="166" y2="162" stroke="#e1d6bd" stroke-width="4"/></g>`,
    armor: `<g filter="url(#shadow)"><path d="M90 56 L112 46 L130 63 L148 46 L170 56 L184 88 L172 166 L88 166 L76 88 Z" fill="#b4bbc4"/><path d="M112 70 L130 86 L148 70" fill="none" stroke="#76808b" stroke-width="8" stroke-linecap="round"/><line x1="130" y1="86" x2="130" y2="166" stroke="#76808b" stroke-width="6"/></g>`,
    shield: `<g filter="url(#shadow)"><path d="M130 42 L184 58 L176 132 C172 158 152 177 130 186 C108 177 88 158 84 132 L76 58 Z" fill="#a65e31"/><path d="M130 56 L168 68 L163 128 C160 146 148 160 130 168 C112 160 100 146 97 128 L92 68 Z" fill="#d8ae5d"/><line x1="130" y1="58" x2="130" y2="166" stroke="#8e4c25" stroke-width="7"/></g>`,
    potion: `<g filter="url(#shadow)"><rect x="112" y="38" width="36" height="26" rx="6" fill="#7d4d27"/><path d="M102 64 H158 L169 86 V138 C169 158 152 174 130 174 C108 174 91 158 91 138 V86 Z" fill="#95ddff"/><path d="M99 112 C118 101,139 124,162 110 V139 C162 154 148 166 130 166 C112 166 99 154 99 139 Z" fill="#b84ee2"/><circle cx="118" cy="104" r="5" fill="#fff" opacity=".6"/><circle cx="143" cy="118" r="4" fill="#fff" opacity=".45"/></g>`,
    healingPotion: `<g filter="url(#shadow)"><rect x="112" y="38" width="36" height="26" rx="6" fill="#7d4d27"/><path d="M102 64 H158 L169 86 V138 C169 158 152 174 130 174 C108 174 91 158 91 138 V86 Z" fill="#d9fff0"/><path d="M99 112 C118 101,139 124,162 110 V139 C162 154 148 166 130 166 C112 166 99 154 99 139 Z" fill="#65c878"/><rect x="123" y="86" width="14" height="54" rx="5" fill="#eaffef"/><rect x="103" y="106" width="54" height="14" rx="5" fill="#eaffef"/></g>`,
    rope: `<g filter="url(#shadow)"><circle cx="130" cy="108" r="48" fill="none" stroke="#a87a43" stroke-width="16"/><circle cx="130" cy="108" r="24" fill="none" stroke="#e0b875" stroke-width="7"/><path d="M164 142 C182 154,188 166,188 178" stroke="#a87a43" stroke-width="14" fill="none" stroke-linecap="round"/></g>`,
    torch: `<g filter="url(#shadow)"><rect x="120" y="80" width="20" height="92" rx="8" fill="#83512a"/><path d="M108 92 H152 L142 70 H118 Z" fill="#4b2b16"/><path d="M130 42 C150 62 146 79 130 94 C114 79 110 61 130 42 Z" fill="#ffad38"/><path d="M130 54 C141 68 138 78 130 86 C122 76 121 67 130 54 Z" fill="#ffe07b"/></g>`,
    pack: `<g filter="url(#shadow)"><rect x="86" y="70" width="88" height="102" rx="20" fill="#7b4c27"/><rect x="104" y="54" width="52" height="28" rx="10" fill="#9f6837"/><rect x="104" y="106" width="52" height="34" rx="9" fill="#b17843"/><path d="M102 70 C102 48,116 38,130 38 C144 38,158 48,158 70" fill="none" stroke="#553016" stroke-width="10"/></g>`,
    gear: `<g filter="url(#shadow)"><circle cx="130" cy="108" r="34" fill="#a8afb8"/><circle cx="130" cy="108" r="13" fill="#d7bd82"/><g fill="#a8afb8"><rect x="125" y="50" width="10" height="24"/><rect x="125" y="142" width="10" height="24"/><rect x="72" y="103" width="24" height="10"/><rect x="164" y="103" width="24" height="10"/><rect x="91" y="67" width="12" height="24" transform="rotate(-45 97 79)"/><rect x="157" y="127" width="12" height="24" transform="rotate(-45 163 139)"/><rect x="157" y="67" width="12" height="24" transform="rotate(45 163 79)"/><rect x="91" y="127" width="12" height="24" transform="rotate(45 97 139)"/></g></g>`,
    tools: `<g filter="url(#shadow)"><rect x="70" y="140" width="70" height="14" rx="7" fill="#80502a" transform="rotate(-35 105 147)"/><path d="M126 78 C144 58,168 60,178 70 C170 76,167 82,167 90 C167 98,170 105,178 110 C166 120,144 118,126 98 Z" fill="#b6bdc5"/><rect x="128" y="93" width="16" height="76" rx="7" fill="#80502a" transform="rotate(30 136 131)"/><path d="M146 83 L174 56 L186 68 L158 96 Z" fill="#b6bdc5"/></g>`,
    instrument: `<g filter="url(#shadow)"><path d="M112 60 C100 60,90 70,90 82 C90 96,99 106,110 108 C104 114,102 120,102 128 C102 146,115 160,132 160 C150 160,162 146,162 128 C162 120,159 114,154 108 C165 106,172 96,172 82 C172 70,162 60,150 60 C141 60,134 65,130 74 C126 65,120 60,112 60 Z" fill="#9e6233"/><rect x="126" y="38" width="9" height="122" rx="4" fill="#69401e"/><line x1="116" y1="56" x2="156" y2="56" stroke="#f4e2b1" stroke-width="2"/><line x1="116" y1="64" x2="156" y2="64" stroke="#f4e2b1" stroke-width="2"/></g>`,
    food: `<g filter="url(#shadow)"><ellipse cx="130" cy="136" rx="58" ry="20" fill="#9b5e33"/><path d="M90 130 C100 90,160 90,170 130" fill="#8f4c22"/><path d="M104 118 C116 96,146 96,158 118" fill="#cf8c47"/><circle cx="116" cy="118" r="6" fill="#6a8c48"/><circle cx="146" cy="110" r="6" fill="#6a8c48"/></g>`,
    drink: `<g filter="url(#shadow)"><rect x="100" y="64" width="60" height="90" rx="10" fill="#b26e3c"/><rect x="108" y="72" width="44" height="66" rx="7" fill="#d0a15e"/><ellipse cx="130" cy="72" rx="23" ry="9" fill="#fff2c8"/><path d="M160 82 C180 82,188 96,188 110 C188 126,180 140,160 140" fill="none" stroke="#e0c994" stroke-width="10"/></g>`,
    horse: `<g filter="url(#shadow)"><path d="M76 144 C76 112,96 98,122 98 C136 76,152 70,170 72 C164 82,166 94,176 102 C184 110,190 122,190 134 C190 156,170 172,144 172 L104 172 C88 172,76 158,76 144 Z" fill="#8f5a2d"/><rect x="100" y="168" width="10" height="22" fill="#5f3a1e"/><rect x="124" y="168" width="10" height="22" fill="#5f3a1e"/><rect x="154" y="168" width="10" height="22" fill="#5f3a1e"/><circle cx="162" cy="92" r="4" fill="#251208"/></g>`,
    cart: `<g filter="url(#shadow)"><rect x="70" y="86" width="120" height="55" rx="10" fill="#996237"/><rect x="84" y="66" width="92" height="22" rx="7" fill="#7e4e25"/><circle cx="98" cy="154" r="20" fill="#4d2d15"/><circle cx="98" cy="154" r="9" fill="#b88a4b"/><circle cx="164" cy="154" r="20" fill="#4d2d15"/><circle cx="164" cy="154" r="9" fill="#b88a4b"/><line x1="190" y1="104" x2="220" y2="86" stroke="#7a4b24" stroke-width="9"/></g>`,
    scroll: `<g filter="url(#shadow)"><rect x="86" y="68" width="88" height="68" rx="10" fill="#f8e9c5"/><circle cx="86" cy="102" r="15" fill="#c69a60"/><circle cx="174" cy="102" r="15" fill="#c69a60"/><line x1="106" y1="86" x2="154" y2="86" stroke="#8d6a36" stroke-width="4"/><line x1="106" y1="102" x2="154" y2="102" stroke="#8d6a36" stroke-width="4"/><line x1="106" y1="118" x2="144" y2="118" stroke="#8d6a36" stroke-width="4"/></g>`,
    wand: `<g filter="url(#shadow)" transform="rotate(-28 130 105)"><rect x="125" y="46" width="10" height="120" rx="5" fill="#6e4724"/><circle cx="130" cy="32" r="16" fill="#8dd7ff"/><circle cx="130" cy="32" r="8" fill="#edf7ff" opacity=".8"/></g>`,
    staff: `<g filter="url(#shadow)"><rect x="124" y="30" width="13" height="150" rx="6" fill="#6e4724"/><circle cx="130" cy="46" r="18" fill="#7bd4fd"/><circle cx="130" cy="46" r="8" fill="#eef9ff" opacity=".85"/></g>`,
    crystal: `<g filter="url(#shadow)"><polygon points="130,42 166,86 150,158 110,158 94,86" fill="#77c5ff"/><polygon points="130,52 152,90 141,148 119,148 108,90" fill="#c8f1ff" opacity=".7"/><ellipse cx="130" cy="170" rx="42" ry="12" fill="#8379d7" opacity=".35"/></g>`,
    amulet: `<g filter="url(#shadow)"><circle cx="130" cy="112" r="38" fill="#d8ad4f"/><circle cx="130" cy="112" r="23" fill="#86d0f5"/><path d="M112 66 C112 50,121 40,130 40 C139 40,148 50,148 66" fill="none" stroke="#8a5a2d" stroke-width="9"/></g>`,
    relic: `<g filter="url(#shadow)"><rect x="98" y="54" width="64" height="116" rx="14" fill="#78664e"/><path d="M130 72 L140 102 L172 102 L146 120 L156 150 L130 132 L104 150 L114 120 L88 102 L120 102 Z" fill="#d7a542"/></g>`
  };
  const title = label ? `<text x="130" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#4b2b13">${escapeXml(label)}</text>` : '';
  return svgData(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="210" viewBox="0 0 260 210">${frame}${pieces[type] || pieces.gear}${title}</svg>`);
}

function sampleItemForPage(page) {
  const pool = items.filter(item => itemBelongsToPage(item, page));
  return pool[0] || items[0] || { name: 'Adventuring Gear', category: 'Adventuring Gear', rarity: 'Common' };
}

function renderRooms() {
  const rooms = ['weapons', 'armour', 'potions', 'healing', 'tavern', 'magic', 'gear'];
  els.roomGrid.innerHTML = '';
  rooms.forEach(page => {
    const config = PAGE_CONFIG[page];
    const count = availableItems().filter(item => itemBelongsToPage(item, page)).length;
    const sample = sampleItemForPage(page);
    const button = document.createElement('button');
    button.className = `room-card ${config.theme}`;
    button.type = 'button';
    button.style.setProperty('--room-glow', `var(--theme-soft)`);
    button.innerHTML = `
      <span class="room-art"><img src="${itemImage(sample, config.title)}" alt="${escapeXml(config.title)}" /></span>
      <h3>${config.title}</h3>
      <p>${config.description}</p>
      <span class="room-count">${count} available</span>
    `;
    button.addEventListener('click', () => setPage(page));
    els.roomGrid.appendChild(button);
  });
}

function createProductCard(item) {
  const article = document.createElement('article');
  article.className = 'product-card';
  const tags = (item.tags || []).slice(0, 4).map(tag => `<span class="tag">${escapeXml(tag)}</span>`).join('');
  article.innerHTML = `
    <div class="product-image-wrap">
      <img class="product-image" src="${itemImage(item)}" alt="${escapeXml(item.name)}" loading="lazy" />
      <span class="rarity ${normaliseRarityClass(item.rarity)}">${escapeXml(item.rarity)}</span>
    </div>
    <div class="product-copy">
      <h3>${escapeXml(item.name)}</h3>
      <p>${escapeXml(item.description)}</p>
      <div class="product-tags">${tags}</div>
      <div class="product-meta"><strong class="price">${escapeXml(item.price)}</strong><span>Stock ${Number(item.stock || 0)}</span></div>
      <button class="add-button" data-add="${escapeXml(item.id)}">Add to satchel</button>
    </div>
  `;
  article.addEventListener('pointermove', event => {
    const rect = article.getBoundingClientRect();
    article.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    article.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
  return article;
}

function renderPageShell() {
  const config = pageConfig();
  document.body.dataset.theme = config.theme;
  document.querySelectorAll('[data-page-link]').forEach(button => button.classList.toggle('active', button.dataset.pageLink === state.page));

  const isHome = state.page === 'home';
  els.homePage.classList.toggle('active', isHome);
  els.shopPage.classList.toggle('active', !isHome);

  if (!isHome) {
    els.themeLabel.textContent = config.label;
    els.themeTitle.textContent = config.title;
    els.themeDescription.textContent = config.description;
    els.themeArt.className = `theme-art ${config.theme}`;
    els.activeCategoryTitle.textContent = config.title;
  }
}

function renderSelects() {
  const categoryList = categoriesForCurrentView();
  const selectedCategory = categoryList.includes(state.category) ? state.category : 'All';
  state.category = selectedCategory;
  const availableCount = pageItems().length;
  els.categorySelect.innerHTML = ['All', ...categoryList].map(category => {
    const label = category === 'All' ? `All sections (${availableCount})` : `${category} (${pageItems().filter(item => item.category === category).length})`;
    return `<option value="${escapeXml(category)}" ${selectedCategory === category ? 'selected' : ''}>${escapeXml(label)}</option>`;
  }).join('');

  const rarities = rarityOptionsForCurrentView();
  if (!rarities.includes(state.rarity)) state.rarity = 'All';
  els.raritySelect.innerHTML = [`<option value="All">Any rarity</option>`]
    .concat(rarities.map(rarity => `<option value="${escapeXml(rarity)}" ${state.rarity === rarity ? 'selected' : ''}>${escapeXml(rarity)}</option>`))
    .join('');

  const tags = itemTagsForCurrentView();
  if (!tags.includes(state.tag)) state.tag = 'All';
  els.tagSelect.innerHTML = [`<option value="All">Any trait</option>`]
    .concat(tags.map(tag => `<option value="${escapeXml(tag)}" ${state.tag === tag ? 'selected' : ''}>${escapeXml(tag)}</option>`))
    .join('');

  els.priceSelect.value = state.price;
  els.sortSelect.value = state.sort;
  els.stockOnly.checked = state.stockOnly;
}

function renderActiveChips() {
  const chips = [];
  if (state.category !== 'All') chips.push(state.category);
  if (state.rarity !== 'All') chips.push(`Rarity: ${state.rarity}`);
  if (state.price !== 'all') chips.push(`Price: ${els.priceSelect.options[els.priceSelect.selectedIndex]?.text || state.price}`);
  if (state.tag !== 'All') chips.push(`Trait: ${state.tag}`);
  if (state.search.trim()) chips.push(`Search: “${state.search.trim()}”`);
  if (state.stockOnly) chips.push('In stock only');
  els.activeChips.innerHTML = chips.map(chip => `<span class="chip">${escapeXml(chip)}</span>`).join('');
}

function renderProducts() {
  if (state.page === 'home') return;
  const filtered = getFilteredItems();
  const pageAvailable = pageItems().length;
  const basketCount = basketItemCount();
  els.resultCount.textContent = `Showing ${filtered.length} of ${pageAvailable} available items${basketCount ? ` • ${basketCount} in satchel` : ''}`;
  els.productGrid.innerHTML = '';

  if (!filtered.length) {
    els.productGrid.innerHTML = '<p class="empty-state">No stock matched your filters, or those items are already reserved in a satchel. Clear filters or remove items from baskets to bring them back.</p>';
    return;
  }

  const grouped = state.category === 'All' ? groupByCategory(filtered) : [[state.category, filtered]];
  grouped.forEach(([category, groupItems]) => {
    const section = document.createElement('section');
    section.className = 'category-shelf';
    section.innerHTML = `
      <div class="shelf-header">
        <div><h3>${escapeXml(category)}</h3><p>${escapeXml(categoryDescriptions[category] || '')}</p></div>
        ${state.category === 'All' ? `<button type="button" data-category-jump="${escapeXml(category)}">Open section</button>` : `<button type="button" data-category-jump="All">Back to all</button>`}
      </div>
      <div class="product-grid"></div>
    `;
    const grid = section.querySelector('.product-grid');
    groupItems.forEach(item => grid.appendChild(createProductCard(item)));
    els.productGrid.appendChild(section);
  });
}

function render() {
  renderRooms();
  if (state.page !== 'home') {
    renderSelects();
    renderActiveChips();
    renderProducts();
  }
}

async function addToCart(id) {
  const item = items.find(i => i.id === id);
  if (!item) return;
  const handledByServer = await postCartAction({ action: 'add', itemId: id });
  if (handledByServer) return;
  cart[id] = Math.min((cart[id] || 0) + 1, Number(item.stock || 1));
  saveCart();
  renderCart();
  render();
}

async function changeQty(id, delta) {
  const item = items.find(i => i.id === id);
  if (!item) return;
  const handledByServer = await postCartAction({ action: 'change', itemId: id, delta });
  if (handledByServer) return;
  const nextQty = Math.min((cart[id] || 0) + delta, Number(item.stock || 1));
  if (nextQty <= 0) delete cart[id];
  else cart[id] = nextQty;
  saveCart();
  renderCart();
  render();
}

function saveCart() {
  localStorage.setItem('rustyDragonCart', JSON.stringify(cart));
}

function cartEntries() {
  return Object.entries(cart).map(([id, qty]) => ({ item: items.find(i => i.id === id), qty })).filter(entry => entry.item);
}

function renderCart() {
  const entries = cartEntries();
  const count = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const total = entries.reduce((sum, entry) => sum + (parsePrice(entry.item.price) * entry.qty), 0);
  els.cartCount.textContent = count;
  els.cartTotal.textContent = formatTotal(total);
  els.cartItems.innerHTML = '';
  if (!entries.length) {
    els.cartItems.innerHTML = '<p class="empty-state">Your satchel is empty.</p>';
    return;
  }
  entries.forEach(({ item, qty }) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img class="cart-thumb" src="${itemImage(item)}" alt="${escapeXml(item.name)}" />
      <div><h3>${escapeXml(item.name)}</h3><p>${escapeXml(item.price)} each</p></div>
      <div class="qty-controls">
        <button aria-label="Remove one ${escapeXml(item.name)}" data-qty="${escapeXml(item.id)}" data-delta="-1">−</button>
        <strong>${qty}</strong>
        <button aria-label="Add one ${escapeXml(item.name)}" data-qty="${escapeXml(item.id)}" data-delta="1">+</button>
      </div>
    `;
    els.cartItems.appendChild(row);
  });
}

function wireEvents() {
  document.querySelectorAll('[data-page-link]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      setPage(button.dataset.pageLink);
    });
  });
  els.searchInput.addEventListener('input', event => { state.search = event.target.value; renderActiveChips(); renderProducts(); });
  els.categorySelect.addEventListener('change', event => setCategory(event.target.value, false));
  els.raritySelect.addEventListener('change', event => { state.rarity = event.target.value; renderActiveChips(); renderProducts(); });
  els.priceSelect.addEventListener('change', event => { state.price = event.target.value; renderActiveChips(); renderProducts(); });
  els.tagSelect.addEventListener('change', event => { state.tag = event.target.value; renderActiveChips(); renderProducts(); });
  els.sortSelect.addEventListener('change', event => { state.sort = event.target.value; renderProducts(); });
  els.stockOnly.addEventListener('change', event => { state.stockOnly = event.target.checked; renderActiveChips(); renderProducts(); });
  els.clearFilters.addEventListener('click', () => { resetFiltersForPage(); render(); });
  els.productGrid.addEventListener('click', event => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) addToCart(addButton.dataset.add);
    const categoryButton = event.target.closest('[data-category-jump]');
    if (categoryButton) setCategory(categoryButton.dataset.categoryJump);
  });
  els.cartItems.addEventListener('click', event => {
    const button = event.target.closest('[data-qty]');
    if (button) changeQty(button.dataset.qty, Number(button.dataset.delta));
  });
  els.cartButton.addEventListener('click', () => { els.cartDrawer.classList.add('open'); els.cartDrawer.setAttribute('aria-hidden', 'false'); });
  els.closeCart.addEventListener('click', () => { els.cartDrawer.classList.remove('open'); els.cartDrawer.setAttribute('aria-hidden', 'true'); });
  els.cartDrawer.addEventListener('click', event => { if (event.target === els.cartDrawer) els.closeCart.click(); });
  els.emptyCartButton.addEventListener('click', async () => {
    const handledByServer = await postCartAction({ action: 'empty' });
    if (handledByServer) return;
    cart = {};
    saveCart();
    renderCart();
    render();
  });
  els.checkoutButton.addEventListener('click', () => {
    if (!cartEntries().length) return;
    if (typeof els.checkoutDialog.showModal === 'function') els.checkoutDialog.showModal();
    else alert('Order sealed.');
  });
}

wireEvents();
renderPageShell();
render();
renderCart();
fetchInitialState();
connectLiveStock();
startHeartbeat();
