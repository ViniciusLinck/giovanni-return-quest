import { meteorCave } from './dungeons.js';

export const celebiRoute = [
  {
    title: 'Goldenrod e Lake of Life',
    pokemon: 'Celebi',
    steps: [
      'Depois das cenas da Liga, volte à delegacia de Goldenrod e fale com Looker.',
      'Vá ao Lake of Life e fale com Celebi. Ele concordará em ajudar.',
    ],
  },
  {
    title: 'Meteor Cave',
    coordinates: meteorCave.coordinates,
    steps: [
      'No Mt. Silver, entre na Meteor Cave e interaja com a partícula.',
      'Na cena com Celebi e a Equipe Rocket, Giovanni manda um dos membros destruir as provas em uma caverna.',
    ],
  },
  {
    title: 'Tohjo Falls',
    pokemon: 'Celebi',
    coordinates: '3740, 30499, 6',
    steps: [
      'A caverna fica à direita de New Bark, ao lado da dungeon de Mega Shard.',
      'Passe por trás da cachoeira e siga para o norte. Clique com o botão direito na entrada da caverna.',
      'Fale com Celebi e assista às cenas para receber Giovanni’s Notes.',
    ],
  },
  {
    title: 'New Island',
    pokemon: 'Mewtwo',
    steps: [
      'Vá até New Island, a ilha do Mewtwo em Kanto, e voe até a parte superior, onde há uma ampulheta girando.',
      'Assista à cena. No fim, Mewtwo vai indicar o Mt. Quena, em Johto.',
    ],
  },
  {
    title: 'Mt. Quena',
    pokemon: 'Celebi',
    coordinates: '1913, 30988, 6',
    steps: ['Encontre Celebi no Mt. Quena para iniciar a dungeon em que você controla o Pokémon.'],
  },
];

export const celebiFloors = [
  {
    floor: 1,
    enemies: 44,
    boss: 'Mecha Marauder',
    tip: 'Atraia no máximo cinco robôs de cada vez. Deixe o Mecha Marauder por último. As mecânicas são semelhantes às da Mystery Dungeon.',
  },
  {
    floor: 2,
    enemies: 45,
    boss: 'Mecha Marauder',
    tip: 'Os inimigos comuns são os mesmos robôs do primeiro andar. O Mecha Marauder é o último inimigo a derrotar.',
  },
  {
    floor: 3,
    enemies: 32,
    boss: 'Mecha Meowth',
    tip: 'O último inimigo é o Mecha Meowth, com mecânicas semelhantes às da Mystery Dungeon da Muchmoney.',
  },
];
