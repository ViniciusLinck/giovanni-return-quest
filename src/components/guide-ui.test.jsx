import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Battles } from './Battles.jsx';
import { CopyCoordinates } from './CopyCoordinates.jsx';

describe('elementos do guia', () => {
  it('identifica as coordenadas sem alterar o valor copiado', () => {
    const html = renderToStaticMarkup(<CopyCoordinates coordinates="3132, 30306, 11" />);
    expect(html).toContain('Coordenadas</span>');
    expect(html).toContain('Copiar coordenadas 3132, 30306, 11');
    expect(html).toContain('<code>3132, 30306, 11</code>');
  });

  it('apresenta todos os clãs fechados e independentes', () => {
    const html = renderToStaticMarkup(<Battles />);
    expect(html.match(/<details\b/g)).toHaveLength(10);
    expect(html.match(/<summary\b/g)).toHaveLength(10);
    expect(html.match(/class="battle-body-inner"/g)).toHaveLength(10);
    expect(html).not.toMatch(/<details\b[^>]*\sopen(?:\s|=|>)/);
  });
});
