import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { RocketHeadquarters } from './RocketHeadquarters.jsx';

it('reúne a imagem e os dois times no card do combate antes do pé de cabra', () => {
  const html = renderToStaticMarkup(<RocketHeadquarters />);
  const duel = html.split('id="duelo-butch-cassidy"')[1]?.split('</article>')[0];
  expect(duel).toContain('Enfrente Butch e Cassidy');
  expect(duel).toContain('/assets/cutouts/butch-cassidy.webp');
  expect(duel).toContain('<h4>Butch</h4>');
  expect(duel).toContain('<h4>Cassidy</h4>');
  expect(duel).toContain('Mega Aggron');
  expect(duel).toContain('Shiny Mega Houndoom');
  expect(duel.match(/class="pokemon-entry"/g)).toHaveLength(12);
  expect(html.indexOf('id="duelo-butch-cassidy"')).toBeLessThan(html.indexOf('Pegue o pé de cabra'));
});

it('mostra Jessie e James no card que reúne seus times e o VOD do duelo', () => {
  const html = renderToStaticMarkup(<RocketHeadquarters />);
  const duel = html.split('id="duelo-jessie-james"')[1]?.split('</article>')[0];
  expect(duel).toContain('Enfrente Jessie e James');
  expect(duel).toContain('/assets/jessie-hero.png');
  expect(duel).toContain('/assets/james-hero.png');
  expect(duel).toContain('https://www.twitch.tv/videos/2942431604?t=7h18m51s');
  expect(duel).toContain('<h4>Jessie</h4>');
  expect(duel).toContain('<h4>James</h4>');
  expect(duel.match(/class="pokemon-entry"/g)).toHaveLength(12);
});
