const headquartersVod = '2942431604';
const finaleVod = '2943184919';

export const jessieJamesVod = { id: headquartersVod, time: '7:18:51' };

// Cada marca abre dentro do laboratório identificado pelo nome na interface do jogo.
const laboratoryVods = [
  { title: 'Volcanic', vod: { id: headquartersVod, time: '9:04:00' } },
  { title: 'Seavell', vod: { id: headquartersVod, time: '10:00:00' } },
  { title: 'Wingeon', vod: { id: finaleVod, time: '1:04:00' } },
  { title: 'Raibolt', vod: { id: finaleVod, time: '2:09:00' } },
  { title: 'Ironhard', vod: { id: finaleVod, time: '2:35:00' } },
  { title: 'Psycraft', vod: { id: finaleVod, time: '3:14:00' } },
  { title: 'Orebound', vod: { id: finaleVod, time: '4:06:00' } },
  { title: 'Malefic', vod: { id: finaleVod, time: '4:32:00' } },
  { title: 'Gardestrike', vod: { id: finaleVod, time: '4:58:00' } },
  { title: 'Naturia', vod: { id: finaleVod, time: '5:11:00' } },
];

export const rocketFinale = [
  {
    number: 7,
    label: 'Parte 7',
    title: 'Dungeons dos dez clãs',
    laboratories: laboratoryVods,
    intro:
      'Depois do quartel-general, acompanhe a passagem pelo complexo dos Laboratórios dos Megas, onde ficam as dungeons dos clãs.',
    encounters: [
      {
        title: 'Laboratórios dos Megas',
        description:
          'Siga pelos corredores até os terminais dos clãs. A entrada do laboratório Volcanic informa que você pode levar apenas um Pokémon.',
        vod: { id: headquartersVod, time: '9:00:49' },
        hyooId: 'TjTrf-9yW40',
      },
    ],
  },
  {
    number: 8,
    label: 'Parte 8',
    title: 'Executivos da Equipe Rocket',
    intro:
      'Acompanhe os quatro duelos individuais no quartel-general. Os vídeos do Hyoo mostram esses confrontos com T2.',
    encounters: [
      {
        title: 'Ariana',
        description: 'Veja o diálogo com Ariana e a abertura do menu de duelo.',
        vod: { id: finaleVod, time: '6:10:00' },
        hyooId: 'a52Be3eZ4Gg',
      },
      {
        title: 'Proton',
        description: 'O trecho começa no menu de dificuldade do duelo de Proton.',
        vod: { id: finaleVod, time: '7:00:52' },
        hyooId: 'qhq8qc5MPAU',
      },
      {
        title: 'Petrel',
        description: 'O trecho mostra o menu de Petrel antes da batalha.',
        vod: { id: finaleVod, time: '7:29:00' },
        hyooId: 'xZofbsjiBEk',
      },
      {
        title: 'Archer',
        description: 'Abra a gravação no desafio de Archer, depois de Petrel.',
        vod: { id: finaleVod, time: '8:04:00' },
        hyooId: 'mr3Qme0oJc8',
      },
    ],
  },
  {
    number: 9,
    label: 'Parte 9',
    title: 'Giovanni e Mewtwo',
    intro: 'O duelo contra Giovanni no escritório antecede a batalha na arena psíquica.',
    encounters: [
      {
        title: 'Duelo contra Giovanni',
        description: 'A gravação abre no menu de dificuldade do duelo individual, no escritório.',
        vod: { id: finaleVod, time: '8:19:00' },
        hyooId: 't2QkpUSPpho',
      },
      {
        title: 'Batalha contra Mewtwo e Giovanni',
        description: 'Veja a transição para a arena psíquica e o início do confronto.',
        vod: { id: finaleVod, time: '9:10:00' },
        hyooId: 'XmePzcbImWY',
      },
    ],
  },
  {
    number: 10,
    label: 'Parte 10',
    title: 'Mew contra Mewtwo',
    intro: 'Acompanhe o último confronto antes de consultar as recompensas da quest.',
    encounters: [
      {
        title: 'Batalha contra Mega Mewtwo Y',
        description:
          'Você controla Mew no duelo contra Mega Mewtwo Y. Use Shadow Ball e fique de olho nas áreas marcadas no piso.',
        vod: { id: finaleVod, time: '9:28:00' },
        hyooId: 'yscW0XBPdmQ',
      },
    ],
  },
];

export function twitchVodUrl({ id, time }) {
  const [hours, minutes, seconds] = time.split(':').map(Number);
  return `https://www.twitch.tv/videos/${id}?t=${hours}h${minutes}m${seconds}s`;
}
