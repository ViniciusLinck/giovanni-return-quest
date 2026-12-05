import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { App } from '../App.jsx';
import { npcs } from '../data/npcs.js';

it('liga a saída de Jessie e James às partes 7 a 10 e depois às recompensas', () => {
  const html = renderToStaticMarkup(<App />);
  expect(html.split('id="duelo-jessie-james"')[1].split('</section>')[0]).toContain('href="#parte-7"');
  const ids = ['parte-7', 'parte-8', 'parte-9', 'parte-10', 'recompensas-quest'];
  for (const [index, id] of ids.entries()) {
    expect(html.match(new RegExp(`id="${id}"`, 'g'))).toHaveLength(1);
    expect(html.match(new RegExp(`href="#${id}"`, 'g')).length).toBeGreaterThanOrEqual(2);
    if (index > 0) expect(html.indexOf(`id="${id}"`)).toBeGreaterThan(html.indexOf(`id="${ids[index - 1]}"`));
  }
});

it('preserva a marca de Jessie e James e oferece horários distintos para os duelos comprovados', () => {
  const html = renderToStaticMarkup(<App />);
  const jessie = html.split('id="duelo-jessie-james"')[1].split('</section>')[0];
  expect(jessie).toContain('https://www.twitch.tv/videos/2942431604?t=7h18m51s');
  expect(html).toContain('https://www.twitch.tv/videos/2942431604?t=9h0m49s');
  const urls = html.match(/https:\/\/www\.twitch\.tv\/videos\/2943184919\?t=[0-9hms]+/g);
  expect(urls).toContain('https://www.twitch.tv/videos/2943184919?t=7h0m52s');
  expect(urls).toHaveLength(15);
  expect(new Set(urls).size).toBe(urls.length);
});

it('apresenta os VODs em cards e reaproveita as cores e os ícones dos clãs nos laboratórios', () => {
  const html = renderToStaticMarkup(<App />);
  const cards = [...html.matchAll(/<a class="card quest-vod-card battle-heading"[^>]*>.*?<\/a>/g)].map(
    ([card]) => card,
  );
  expect(cards).toHaveLength(19);
  for (const { name, color } of npcs) {
    const laboratory = cards.find((card) => card.includes(`<strong>${name}</strong>`));
    expect(laboratory).toContain(`--npc-color:${color}`);
    expect(laboratory).toContain(`/assets/clans/${name.toLowerCase()}.png`);
    expect(laboratory).toContain('target="_blank"');
  }
});
