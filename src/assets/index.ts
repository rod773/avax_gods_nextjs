const GITHUB_RAW = "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets";

// Characters
export const ace = `${GITHUB_RAW}/Ace.png`;
export const bakezori = `${GITHUB_RAW}/Bakezori.png`;
export const blackSolus = `${GITHUB_RAW}/Black_Solus.png`;
export const calligrapher = `${GITHUB_RAW}/Calligrapher.png`;
export const chakriAvatar = `${GITHUB_RAW}/Chakri_Avatar.png`;
export const coalfist = `${GITHUB_RAW}/Coalfist.png`;
export const desolator = `${GITHUB_RAW}/Desolator.png`;
export const duskRigger = `${GITHUB_RAW}/Dusk_Rigger.png`;
export const flamewreath = `${GITHUB_RAW}/Flamewreath.png`;
export const furiosa = `${GITHUB_RAW}/Furiosa.png`;
export const geomancer = `${GITHUB_RAW}/Geomancer.png`;
export const goreHorn = `${GITHUB_RAW}/Gore_Horn.png`;
export const heartseeker = `${GITHUB_RAW}/Heartseeker.png`;
export const jadeMonk = `${GITHUB_RAW}/Jade_Monk.png`;
export const kaidoExpert = `${GITHUB_RAW}/Kaido_Expert.png`;
export const katara = `${GITHUB_RAW}/Katara.png`;
export const kiBeholder = `${GITHUB_RAW}/Ki_Beholder.png`;
export const kindling = `${GITHUB_RAW}/Kindling.png`;
export const lanternFox = `${GITHUB_RAW}/Lantern_Fox.png`;
export const mizuchi = `${GITHUB_RAW}/Mizuchi.png`;
export const orizuru = `${GITHUB_RAW}/Orizuru.png`;
export const scarletViper = `${GITHUB_RAW}/Scarlet_Viper.png`;
export const stormKage = `${GITHUB_RAW}/Storm_Kage.png`;
export const suzumebachi = `${GITHUB_RAW}/Suzumebachi.png`;
export const tuskBoar = `${GITHUB_RAW}/Tusk_Boar.png`;
export const twilightFox = `${GITHUB_RAW}/Twilight_Fox.png`;
export const voidTalon = `${GITHUB_RAW}/Void_Talon.png`;
export const whiplash = `${GITHUB_RAW}/Whiplash.png`;
export const widowmaker = `${GITHUB_RAW}/Widowmaker.png`;
export const xho = `${GITHUB_RAW}/Xho.png`;

// Backgrounds
export const saiman = `${GITHUB_RAW}/background/saiman.jpg`;
export const astral = `${GITHUB_RAW}/background/astral.jpg`;
export const eoaalien = `${GITHUB_RAW}/background/eoaalien.jpg`;
export const panight = `${GITHUB_RAW}/background/panight.jpg`;

// Hero / logo / icons
export const heroImg = `${GITHUB_RAW}/background/hero-img.jpg`;
export const logo = `${GITHUB_RAW}/logo.svg`;
export const attack = `${GITHUB_RAW}/attack.png`;
export const defense = `${GITHUB_RAW}/defense.png`;
export const alertIcon = `${GITHUB_RAW}/alertIcon.svg`;
export const player01 = `${GITHUB_RAW}/player01.png`;
export const player02 = `${GITHUB_RAW}/player02.png`;

export const characters = [
  { id: "ace", name: "Ace", image: ace },
  { id: "bakezori", name: "Bakezori", image: bakezori },
  { id: "black-solus", name: "Black Solus", image: blackSolus },
  { id: "calligrapher", name: "Calligrapher", image: calligrapher },
  { id: "chakri-avatar", name: "Chakri Avatar", image: chakriAvatar },
  { id: "coalfist", name: "Coalfist", image: coalfist },
  { id: "desolator", name: "Desolator", image: desolator },
  { id: "dusk-rigger", name: "Dusk Rigger", image: duskRigger },
  { id: "flamewreath", name: "Flamewreath", image: flamewreath },
  { id: "furiosa", name: "Furiosa", image: furiosa },
  { id: "geomancer", name: "Geomancer", image: geomancer },
  { id: "gore-horn", name: "Gore Horn", image: goreHorn },
  { id: "heartseeker", name: "Heartseeker", image: heartseeker },
  { id: "jade-monk", name: "Jade Monk", image: jadeMonk },
  { id: "kaido-expert", name: "Kaido Expert", image: kaidoExpert },
  { id: "katara", name: "Katara", image: katara },
  { id: "ki-beholder", name: "Ki Beholder", image: kiBeholder },
  { id: "kindling", name: "Kindling", image: kindling },
  { id: "lantern-fox", name: "Lantern Fox", image: lanternFox },
  { id: "mizuchi", name: "Mizuchi", image: mizuchi },
  { id: "orizuru", name: "Orizuru", image: orizuru },
  { id: "scarlet-viper", name: "Scarlet Viper", image: scarletViper },
  { id: "storm-kage", name: "Storm Kage", image: stormKage },
  { id: "suzumebachi", name: "Suzumebachi", image: suzumebachi },
  { id: "tusk-boar", name: "Tusk Boar", image: tuskBoar },
  { id: "twilight-fox", name: "Twilight Fox", image: twilightFox },
  { id: "void-talon", name: "Void Talon", image: voidTalon },
  { id: "whiplash", name: "Whiplash", image: whiplash },
  { id: "widowmaker", name: "Widowmaker", image: widowmaker },
  { id: "xho", name: "Xho", image: xho },
];

export const battlegrounds = [
  { id: "bg-saiman", image: saiman, name: "Saiman" },
  { id: "bg-astral", image: astral, name: "Astral" },
  { id: "bg-eoaalien", image: eoaalien, name: "Eoaalien" },
  { id: "bg-panight", image: panight, name: "Panight" },
];

export const gameRules = [
  "Card with the same defense and attack point will cancel each other out.",
  "Attack points from the attacking card will deduct the opposing player's health points.",
  "If P1 does not defend, their health will be deducted by P2's attack.",
  "If P1 defends, P2's attack is equal to P2's attack - P1's defense.",
  "If a player defends, they refill 3 Mana",
  "If a player attacks, they spend 3 Mana",
];

export const allCards = characters.map((c) => c.image);
