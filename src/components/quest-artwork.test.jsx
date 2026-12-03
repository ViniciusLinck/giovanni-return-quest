import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { CelebiQuest } from './CelebiQuest.jsx';
import { QuestRewards } from './QuestRewards.jsx';
import { RocketAirship } from './RocketAirship.jsx';
import { RocketHeadquarters } from './RocketHeadquarters.jsx';

it.each([
  [CelebiQuest, ['celebi-01', 'celebi-02', 'celebi-03', 'mew-mewtwo']],
  [RocketAirship, ['mewtwo', 'giovanni-mewtwo']],
  [RocketHeadquarters, ['wobbuffet-01', 'wobbuffet-02']],
  [QuestRewards, ['mega-mewtwo-y']],
])('carrega as artes contextuais sob demanda no caso %#', (Section, names) => {
  const html = renderToStaticMarkup(<Section />);
  const images = html.match(/<img[^>]+class="quest-artwork[^"]*"[^>]*>/g) ?? [];
  expect(images).toHaveLength(names.length);
  for (const name of names) {
    const image = images.find((tag) => tag.includes(`/${name}.webp`));
    expect(image).toMatch(/width="\d+" height="\d+" loading="lazy"/);
  }
});
