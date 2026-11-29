import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('mantém o mapa inicial sem rolagem horizontal e com acesso vertical', () => {
  const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
  const homeRules = [...css.matchAll(/\.site-map\[data-home\]\s*\{([^}]*)\}/g)].map((match) => match[1]);
  expect(homeRules.some((rule) => /overflow-x:\s*hidden/.test(rule) && /overflow-y:\s*auto/.test(rule))).toBe(true);
});

it('apresenta uma barra vertical discreta no mapa inicial', () => {
  const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
  const homeRules = [...css.matchAll(/\.site-map\[data-home\]\s*\{([^}]*)\}/g)].map((match) => match[1]);
  expect(
    homeRules.some(
      (rule) => /scrollbar-width:\s*thin/.test(rule) && /scrollbar-color:\s*#ed1c2480 transparent/.test(rule),
    ),
  ).toBe(true);
});
