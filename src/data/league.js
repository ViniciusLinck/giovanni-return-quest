import domino from '../../assets/league/domino.webp';
import carr from '../../assets/league/carr.webp';
import orm from '../../assets/league/orm.webp';
import sird from '../../assets/league/sird.webp';

export const leagueDuels = [
  {
    name: 'Domino',
    artwork: { src: domino, width: 178, height: 533 },
    matchups: [
      ['Shiny Mega Meganium', 'Shiny Mega Pidgeot'],
      ['Shiny Mega Froslass', 'Shiny Mega Gyarados', 'red-mega-gyarados'],
      ['Shiny Mega Clefable', 'Shiny Mega Blastoise'],
    ],
  },
  {
    name: 'Carr',
    artwork: { src: carr, width: 315, height: 680, caption: 'Ilustração da Equipe Rocket' },
    matchups: [
      ['Shiny Mega Skarmory', 'Shiny Mega Charizard Y'],
      ['Shiny Mega Excadrill', 'Shiny Mega Charizard X'],
      ['Shiny Mega Barbaracle', 'Shiny Mega Venusaur'],
    ],
  },
  {
    name: 'Orm',
    artwork: { src: orm, width: 181, height: 160 },
    matchups: [
      ['Shiny Mega Victreebel', 'Shiny Mega Blaziken'],
      ['Shiny Mega Hawlucha', 'Shiny Mega Dragonite'],
      ['Shiny Mega Drampa', 'Shiny Mega Lucario'],
    ],
  },
  {
    name: 'Sird',
    artwork: { src: sird, width: 900, height: 549 },
    matchups: [
      ['Shiny Mega Starmie', 'Shiny Mega Sableye'],
      ['Shiny Mega Feraligatr', 'Shiny Mega Ampharos'],
      ['Shiny Mega Chandelure', 'Shiny Mega Tyranitar'],
    ],
  },
];
