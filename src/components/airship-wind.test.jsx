import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { LanguageProvider } from '../localization/LanguageProvider.jsx';
import { RocketAirship } from './RocketAirship.jsx';

it.each([
  ['pt-BR', 'Ver o vento na arena', 'Vento nas faixas superior e inferior', 'Faixa central segura'],
  ['en', 'See the wind in the arena', 'Wind in the upper and lower lanes', 'Safe central lane'],
  ['es', 'Ver el viento en la arena', 'Viento en las franjas superior e inferior', 'Franja central segura'],
  ['pl', 'Zobacz wiatr na arenie', 'Wiatr w górnym i dolnym pasie', 'Bezpieczny pas środkowy'],
  ['vi', 'Xem gió trong đấu trường', 'Gió ở dải trên và dải dưới', 'Dải giữa an toàn'],
])(
  'offers a closed disclosure and a readable wind diagram in %s before any 3D runs',
  (language, control, wind, safe) => {
    const airship = renderToStaticMarkup(
      <LanguageProvider storage={{ getItem: () => language }}>
        <RocketAirship />
      </LanguageProvider>,
    );
    const disclosure = airship.match(/<details\b([^>]*)>(.*?)<\/details>/)?.slice(1);

    expect(disclosure).toBeDefined();
    expect(disclosure[0]).not.toMatch(/\bopen(?:\s|=|$)/);
    expect(disclosure[1]).toMatch(new RegExp(`<summary[^>]*>.*${control}.*<\\/summary>`));
    expect(disclosure[1]).toContain(wind);
    expect(disclosure[1]).toContain(safe);
    expect(disclosure[1]).not.toContain('<canvas');
  },
);
