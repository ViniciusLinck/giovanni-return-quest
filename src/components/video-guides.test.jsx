import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Battles } from './Battles.jsx';
import { Dungeons } from './Dungeons.jsx';

it('mostra o guia dos NPCs antes dos duelos sem carregar o player', () => {
  const html = renderToStaticMarkup(<Battles />);
  expect(html).toContain('Localização dos NPCs');
  expect(html).toContain('/vi/HdiRu1YJ3nE/maxresdefault.jpg');
  expect(html.indexOf('/vi/HdiRu1YJ3nE/')).toBeLessThan(html.indexOf('id="npc-'));
  expect(html).not.toContain('<iframe');
});

it('identifica na capa e na ação textual que o guia abre um diálogo', () => {
  const html = renderToStaticMarkup(<Battles />);
  const triggers = [...html.matchAll(/<button[^>]*aria-haspopup="dialog"[^>]*>/g)].map(([tag]) => tag);
  expect(triggers).toHaveLength(2);
  expect(triggers[0]).toContain('quest-video-cover');
  expect(triggers[1]).toContain('pill pill-dark');
});

it.each([
  ['silent-chasm', 'Uv-S10k2loE'],
  ['murky-cave', 'uYkxk75a1Zw'],
  ['abyssal-badlands', '83AYA2Midzs'],
  ['waterfall-cave', 'c1ocIjD-YIs'],
])('associa %s ao vídeo correto', (dungeon, video) => {
  const html = renderToStaticMarkup(<Dungeons />);
  const card = html.split(`aria-labelledby="${dungeon}"`)[1]?.split('</article>')[0];
  expect(card).toContain(`/vi/${video}/maxresdefault.jpg`);
  expect(card).toContain(`https://www.youtube.com/watch?v=${video}`);
  expect(card).toContain('Hyoo');
  expect(card).not.toContain('<iframe');
});

it('preserva os dois grupos de spots e separa a coordenada dos Pokémon perdidos', () => {
  const html = renderToStaticMarkup(<Dungeons />);
  const card = html.split('aria-labelledby="murky-cave"')[1].split('</article>')[0];
  const groups = [...card.matchAll(/<h4>([12]º andar)<\/h4><ul>(.+?)<\/ul>/g)];
  expect(groups.map(([, , list]) => list.match(/<li>/g).length)).toEqual([15, 16]);
  expect(groups[0][2]).toContain('<code>2738, 28913, 3</code>');
  expect(groups[1][2]).toContain('<code>2779, 28928, 4</code>');
  expect(groups.every(([, , list]) => !list.includes('2764, 28852, 3'))).toBe(true);
  expect(card).toMatch(/<h4>Pokémon perdidos<\/h4>[^]*?<code>2764, 28852, 3<\/code>/);
  expect(html.match(/Consultar spots safe/g)).toHaveLength(1);
});
