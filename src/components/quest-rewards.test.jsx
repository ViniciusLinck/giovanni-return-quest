import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { QuestRewards } from './QuestRewards.jsx';

describe('tabelas de recompensas', () => {
  it('preserva os itens, os preços, os limites e as âncoras', () => {
    const html = renderToStaticMarkup(<QuestRewards />);
    expect(html.match(/<table\b/g)).toHaveLength(4);
    expect(html.match(/scope="row"/g)).toHaveLength(19);
    for (const id of ['recompensas-conclusao', 'recompensas-extremo', 'trocas-pos-quest']) {
      expect(html).toContain(`id="${id}"`);
    }
    for (const value of [
      '500 Gold Rocket Coins',
      '400 Silver Rocket Coins',
      '50 KK',
      '3 por personagem',
      'Sem limite',
    ]) {
      expect(html).toContain(value);
    }
    expect(html).toContain('A experiência recebida depende do nível do personagem.');
    expect(html).toContain('40 KK de Experiência');
    expect(html).toContain('20 KK de Improved XP');
    expect(html).toContain('Exp_icon.png');
    expect(html).toContain('Improved_XP2.png');
    expect(html).toContain('<tfoot>');
    expect(html).toContain('Parte final');
  });
});
