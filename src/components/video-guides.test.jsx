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

it('publica apenas os spots verificados e identifica a coordenada de Pokémon perdidos', () => {
  const html = renderToStaticMarkup(<Dungeons />);
  expect(html.match(/<code>2738, 28913, 3<\/code>/g)).toHaveLength(1);
  expect(html.match(/<code>2779, 28928, 4<\/code>/g)).toHaveLength(1);
  expect(html).toContain('Pokémon perdidos');
  expect(html.match(/Consultar spots safe/g)).toHaveLength(1);
});
