/**
 * @typedef {{ label: string, coordinates: string[] }} SafeSpotGroup
 * @typedef {{ id: string, spots?: SafeSpotGroup[], strayPokemon?: string }} VideoGuide
 */

export const hyooProfiles = {
  twitch: 'https://www.twitch.tv/hyoogplays',
  youtube: 'https://www.youtube.com/@HyooOficial',
  kick: 'https://kick.com/hyoostream',
};
export const hyooVideos = {
  johtoLeague: 'B0ToUj6INhs',
  celebiDungeon: '88E05VCCSVc',
  mechaRhyperior: 'Pa_xLGouMWU',
  airship: 'jYTInUt94fU',
  headquarters: 'gZXrA0Nwh-w',
};

export const npcVideo = { id: 'HdiRu1YJ3nE' };

/** @type {Record<string, VideoGuide>} */
export const dungeonVideos = {
  'silent-chasm': { id: 'Uv-S10k2loE' },
  'murky-cave': {
    id: 'uYkxk75a1Zw',
    // A descrição separa o ponto dos Pokémon perdidos dos spots safe.
    spots: [
      {
        label: '1º andar',
        coordinates: [
          '2738, 28913, 3',
          '2751, 28924, 3',
          '2761, 28918, 3',
          '2776, 28918, 3',
          '2788, 28910, 3',
          '2798, 28912, 3',
          '2815, 28897, 3',
          '2809, 28885, 3',
          '2792, 28888, 3',
          '2788, 28871, 3',
          '2782, 28858, 3',
          '2764, 28862, 3',
          '2752, 28857, 3',
          '2751, 28865, 3',
          '2749, 28874, 3',
        ],
      },
      {
        label: '2º andar',
        coordinates: [
          '2737, 28879, 4',
          '2745, 28859, 4',
          '2761, 28851, 4',
          '2772, 28850, 4',
          '2790, 28854, 4',
          '2796, 28860, 4',
          '2802, 28865, 4',
          '2815, 28878, 4',
          '2817, 28887, 4',
          '2792, 28891, 4',
          '2777, 28888, 4',
          '2765, 28900, 4',
          '2747, 28903, 4',
          '2734, 28903, 4',
          '2753, 28927, 4',
          '2779, 28928, 4',
        ],
      },
    ],
    strayPokemon: '2764, 28852, 3',
  },
  'abyssal-badlands': { id: '83AYA2Midzs' },
  'waterfall-cave': { id: 'c1ocIjD-YIs' },
};

export function watchUrl(id) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function embedUrl(id, language) {
  const parameters = new URLSearchParams({ autoplay: '1', playsinline: '1', hl: language });
  return `https://www.youtube-nocookie.com/embed/${id}?${parameters}`;
}

export const thumbnailQualities = ['maxresdefault', 'sddefault', 'hqdefault'];

export function thumbnailUrl(id, quality) {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}
