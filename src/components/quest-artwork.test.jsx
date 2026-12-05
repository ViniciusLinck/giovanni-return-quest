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

it.each([
  [CelebiQuest, 'Celebi', 'Use as habilidades de cura e invulnerabilidade do Celebi.'],
  [RocketAirship, 'Mewtwo', 'Você controla Mewtwo, que possui as habilidades de cura e Tri-Vision.'],
  [RocketHeadquarters, 'Wobbuffet', 'Após vencer, você recebe os cards de Jessie e James.'],
  [QuestRewards, 'Mega Mewtwo Y', 'Recompensas por concluir a quest'],
])('oferece detalhes sem esconder o guia no caso %#', (Section, name, instruction) => {
  const html = renderToStaticMarkup(<Section />);
  expect(html.match(/<button[^>]*quest-expandable-trigger[^>]*>/)?.[0]).toContain(
    `aria-label="Ver detalhes de ${name}"`,
  );
  expect(html).toContain(instruction);
  expect(html).not.toContain('<dialog');
});

it('expõe as cenas de New Island e da nave como controles de ampliação', () => {
  const celebi = renderToStaticMarkup(<CelebiQuest />);
  const airship = renderToStaticMarkup(<RocketAirship />);
  expect(/<button[^>]*aria-label="Ampliar imagem: Mew e Mewtwo frente a frente"/.test(celebi)).toBe(true);
  expect(/<button[^>]*aria-label="Ampliar imagem: Ilustração de Giovanni e Mewtwo em uma cidade"/.test(airship)).toBe(
    true,
  );
});
