import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { App } from '../App.jsx';

it('mostra as capas dos treze vídeos do Hyoo uma vez nas seções correspondentes', () => {
  const html = renderToStaticMarkup(<App />);
  expect(html).not.toContain('<iframe');
  const parts = [
    ['parte-3', 'parte-4', ['B0ToUj6INhs']],
    ['parte-4', 'parte-5', ['88E05VCCSVc', 'Pa_xLGouMWU']],
    ['parte-5', 'parte-6', ['jYTInUt94fU']],
    ['parte-6', 'parte-7', ['gZXrA0Nwh-w']],
    ['parte-7', 'parte-8', ['TjTrf-9yW40']],
    ['parte-8', 'parte-9', ['mr3Qme0oJc8', 'a52Be3eZ4Gg', 'qhq8qc5MPAU', 'xZofbsjiBEk']],
    ['parte-9', 'parte-10', ['t2QkpUSPpho', 'XmePzcbImWY']],
    ['parte-10', 'recompensas-quest', ['yscW0XBPdmQ']],
  ];

  for (const [startId, nextId, ids] of parts) {
    const section = html.split(`id="${startId}"`)[1].split(`id="${nextId}"`)[0];
    for (const id of ids) {
      const href = `href="https://www.youtube.com/watch?v=${id}"`;
      expect(section).toContain(href);
      const thumbnail = `src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg"`;
      expect(section).toContain(thumbnail);
      expect(html.split(thumbnail)).toHaveLength(2);
      expect(html.split(href)).toHaveLength(2);
    }
  }
});
