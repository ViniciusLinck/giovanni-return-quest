import { expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { SiteMap } from './components/SiteMap.jsx';

it('renderiza a página inicial e o conteúdo do guia', () => {
  const html = renderToString(<App />);
  expect(html).toContain('Return Quest');
  expect(html).toContain('Primeiros passos');
  expect(html).toContain('Créditos e Agradecimentos');
});

it('mostra somente as seções principais no mapa', () => {
  const html = renderToString(<SiteMap />);
  expect(html.match(/href="#/g)).toHaveLength(13);
  expect(html).not.toContain('site-map-subs');
});

it('apresenta os créditos com os papéis e perfis separados', () => {
  const html = renderToString(<App />);
  expect(html).toContain('Criação, desenvolvimento e manutenção do guia.');
  expect(html).toContain('Experiência do usuário, design e refinamento visual.');
  expect(html).toContain('GitHub de Vinícius Linck');
  expect(html).toContain('GitHub de Thiago Ferreira');
});

it('agradece ao Rio pelos vídeos e pela divulgação e reúne os seus três perfis', () => {
  const html = renderToString(<App />);
  const rio = html.split('</article>').find((card) => card.includes('href="https://www.twitch.tv/hyoogplays"'));
  expect(rio).toMatch(/<h3>(?:Rio \(Hyoo\)|Hyoo)<\/h3>/);
  expect(rio).toContain('por divulgar o projeto');
  expect(rio).toContain('href="https://www.twitch.tv/hyoogplays"');
  expect(rio).toContain('href="https://www.youtube.com/@HyooOficial"');
  expect(rio).toContain('href="https://kick.com/hyoostream"');
  expect(html).toContain('href="https://www.twitch.tv/massroon"');
  expect(html).toContain('href="https://kick.com/massroon"');
});
