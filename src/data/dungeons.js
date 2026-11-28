export const dungeons = [
  {
    id: 'silent-chasm',
    name: 'Silent Chasm',
    color: '#a56abb',
    entrance: 'Bellossom',
    coordinates: '2145, 36970, 4',
    minutes: 55,
    defeats: 152,
    speedsters: ['Boltund (melhor opção)', 'Sudowoodo + Rapidash (alternativa)'],
    encounters: [
      'Shiny Butterfree', 'Shiny Noctowl', 'Skarmory', 'Shiny Skarmory',
      'Mega Skarmory', 'Shiny Fearow', 'Mega Pidgeot', 'Elite Farfetch’d',
    ],
    boss: 'Proton',
    bossTeam: [
      'Shiny Butterfree', 'Shiny Mega Pidgeot', 'Shiny Noctowl',
      'Shiny Fearow', 'Shiny Farfetch’d', 'Shiny Skarmory',
    ],
  },
  {
    id: 'murky-cave',
    name: 'Murky Cave',
    color: '#756b9c',
    entrance: 'Misdreavus',
    coordinates: '2100, 36419, 4',
    minutes: 75,
    defeats: 172,
    speedsters: ['Dachsbun + Machoke', 'Dachsbun + Lucario'],
    encounters: [
      'Shiny Honchkrow', 'Mega Houndoom', 'Shiny Umbreon', 'Shiny Tyranitar',
      'Shiny Weavile', 'Shiny Houndoom', 'Shiny Mega Tyranitar',
    ],
    boss: 'Archer',
    bossTeam: ['Shiny Umbreon', 'Shiny Mega Tyranitar', 'Shiny Mega Houndoom', 'Mega Absol'],
    unconfirmedSlots: 2,
  },
  {
    id: 'abyssal-badlands',
    name: 'Abyssal Badlands',
    color: '#729650',
    entrance: 'Crobat',
    coordinates: '1710, 36337, 5',
    minutes: 75,
    defeats: 156,
    speedsters: ['Xatu'],
    encounters: [
      'Shiny Venomoth', 'Shiny Qwilfish', 'Shiny Weezing', 'Shiny Mega Victreebel',
      'Shiny Venusaur', 'Shiny Arbok', 'Mega Victreebel', 'Shiny Crobat',
    ],
    boss: 'Petrel',
    bossTeam: [
      'Shiny Qwilfish', 'Shiny Muk', 'Shiny Venomoth',
      'Shiny Arbok', 'Shiny Venusaur', 'Shiny Mega Victreebel',
    ],
  },
  {
    id: 'waterfall-cave',
    name: 'Waterfall Cave',
    color: '#468cc2',
    entrance: 'Golduck',
    coordinates: '1698, 36471, 6',
    minutes: 55,
    defeats: 154,
    speedsters: ['Boltund'],
    tip: 'Leve também um Dachsbun para enfrentar os Mega Feraligatr.',
    encounters: [
      'Shiny Mega Feraligatr', 'Shiny Feraligatr', 'Shiny Slowking', 'Red Gyarados',
      'Shiny Lapras', 'Shiny Golduck', 'Shiny Politoed', 'Red Mega Gyarados',
    ],
    boss: 'Ariana',
    bossTeam: [
      'Shiny Slowking', 'Shiny Mega Feraligatr', 'Shiny Politoed',
      'Red Mega Gyarados', 'Shiny Lapras', 'Shiny Golduck',
    ],
  },
];

export const meteorCave = {
  name: 'Meteor Cave',
  entrance: 'Onix',
  coordinates: '2065, 36666, 6',
};
