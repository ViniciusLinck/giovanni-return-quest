import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { CelebiQuest } from './CelebiQuest.jsx';
import { QuestRewards } from './QuestRewards.jsx';
import { RocketAirship } from './RocketAirship.jsx';
import { RocketHeadquarters } from './RocketHeadquarters.jsx';

it.each([
  [CelebiQuest, ['celebi-01.webp', 'celebi-02.webp', 'celebi-03.webp']],
  [RocketAirship, ['mewtwo.webp', 'giovanni-mewtwo.webp']],
  [
    RocketHeadquarters,
    ['butch-cassidy.webp', 'jessie-hero.png', 'james-hero.png', 'wobbuffet-01.webp', 'wobbuffet-02.webp'],
  ],
  [QuestRewards, ['mega-mewtwo-y.webp']],
])('carrega as artes contextuais sob demanda no caso %#', (Section, names) => {
  const html = renderToStaticMarkup(<Section />);
  expect(html).not.toMatch(/quest-artwork-trigger|quest-expandable-trigger/);
  const images = html.match(/<img[^>]+class="quest-artwork[^"]*"[^>]*>/g) ?? [];
  expect(images).toHaveLength(names.length);
  for (const name of names) {
    const image = images.find((tag) => tag.includes(`/${name}`));
    expect(image).toMatch(/\bwidth="\d+"/);
    expect(image).toMatch(/\bheight="\d+"/);
    expect(image).toContain('loading="lazy"');
  }
});

it('apresenta Mew e Mewtwo juntos em New Island, a partir da arte original recortada', () => {
  const html = renderToStaticMarkup(<CelebiQuest />);
  const newIsland = html.split('New Island</h4>')[1].split('</article>')[0];
  expect(newIsland).toContain('role="img" aria-label="Mew e Mewtwo frente a frente"');
  expect(newIsland.match(/<img[^>]+src="[^"]+mew-mewtwo.webp"/g)).toHaveLength(2);
  expect(newIsland).not.toContain('quest-artwork-scene');
});

it('apresenta a cena da nave como imagem com descrição', () => {
  const airship = renderToStaticMarkup(<RocketAirship />);
  expect(airship.match(/<img[^>]*quest-artwork-scene[^>]*>/)?.[0]).toContain(
    'alt="Ilustração de Giovanni e Mewtwo em uma cidade"',
  );
});
