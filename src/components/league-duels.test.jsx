import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { JohtoLeague } from './JohtoLeague.jsx';

it('mostra as quatro artes nos duelos correspondentes e preserva os times', () => {
  const html = renderToStaticMarkup(<JohtoLeague />);
  const duels = [
    ['Domino', 'domino', 'Shiny Mega Meganium'],
    ['Carr', 'carr', 'Shiny Mega Skarmory'],
    ['Orm', 'orm', 'Shiny Mega Victreebel'],
    ['Sird', 'sird', 'Shiny Mega Starmie'],
  ];

  let previous = -1;
  for (const [index, [name, id, pokemon]] of duels.entries()) {
    const position = html.indexOf(`aria-labelledby="league-${id}"`);
    expect(position).toBeGreaterThan(previous);
    const card = html.slice(position).split('</article>')[0];
    expect(card).toContain(`Duelo ${index + 1} de 4`);
    expect(card).toContain(`Enfrente ${name}`);
    expect(card).toMatch(new RegExp(`/assets/league/${id}\\.webp"[^>]*loading="lazy"`));
    expect(card).toContain(pokemon);
    expect(card.match(/<th scope="row">/g)).toHaveLength(3);
    previous = position;
  }
});
