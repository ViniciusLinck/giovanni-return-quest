import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App.jsx';
import { LanguageProvider } from './localization/LanguageProvider.jsx';
import { readLanguage, saveLanguage } from './localization/languages.js';

function renderGuide(language) {
  const storage = { getItem: () => language };
  return renderToStaticMarkup(
    <LanguageProvider storage={storage}>
      <App />
    </LanguageProvider>,
  );
}

describe('idiomas do guia', () => {
  it('usa português como padrão e recupera a preferência salva', () => {
    expect(readLanguage()).toBe('pt-BR');
    expect(readLanguage({ getItem: () => 'fr' })).toBe('pt-BR');
    const values = new Map();
    const storage = { getItem: (key) => values.get(key), setItem: (key, value) => values.set(key, value) };
    saveLanguage(storage, 'pl');
    expect(readLanguage(storage)).toBe('pl');
    saveLanguage(storage, 'fr');
    expect(readLanguage(storage)).toBe('pl');
  });

  it('tolera armazenamento indisponível', () => {
    const fail = vi.fn(() => {
      throw new Error('Storage is blocked');
    });
    expect(readLanguage({ getItem: fail })).toBe('pt-BR');
    expect(() => saveLanguage({ setItem: fail }, 'es')).not.toThrow();
    expect(fail).toHaveBeenCalledTimes(2);
  });

  it('oferece os cinco idiomas com bandeiras e destaca o português por padrão', () => {
    const html = renderGuide(null);
    expect(html.includes('aria-label="Idioma: Português (Brasil)"')).toBe(true);
    expect(html.includes('lang="pt-BR" aria-current="true"')).toBe(true);
    for (const name of ['Português (Brasil)', 'English', 'Español', 'Polski', 'Tiếng Việt'])
      expect(html.includes(name), name).toBe(true);

    const flags = [...html.matchAll(/<img class="language-flag" src="([^"]+)" alt=""/g)].map((match) => match[1]);
    expect(flags).toHaveLength(6);
    expect(new Set(flags)).toHaveLength(5);
    expect(flags[0]).toBe(flags[1]);
  });

  it.each([
    [
      'en',
      'Getting started',
      'Mt. Silver Dungeons',
      'Johto League',
      'Celebi Route',
      'Team Rocket Airship',
      'Team Rocket Headquarters',
      'Quest rewards',
      'Credits and Acknowledgments',
      'Complete every challenge on Extreme on your first run to earn these rewards.',
      'Inside Olivine Lighthouse.',
      'Copy coordinates',
      'aria-label="Home"',
      '2 coins + 1KK XP per win',
      '2 Pokémon are still unidentified.',
      'Restores 40 Red Energy.',
    ],
    [
      'es',
      'Primeros pasos',
      'Mazmorras de Mt. Silver',
      'Liga de Johto',
      'Ruta de Celebi',
      'Nave del Equipo Rocket',
      'Cuartel general del Equipo Rocket',
      'Recompensas de la misión',
      'Créditos y agradecimientos',
      'Completa todos los desafíos en dificultad Extreme la primera vez que hagas la misión para obtener estas recompensas.',
      'Dentro del faro de Olivine.',
      'Copiar coordenadas',
      'aria-label="Inicio"',
      '2 monedas + 1KK de EXP por victoria',
      'Aún quedan 2 Pokémon por identificar.',
      'Recupera 40 puntos de energía roja.',
    ],
    [
      'pl',
      'Pierwsze kroki',
      'Lochy Mt. Silver',
      'Liga Johto',
      'Trasa Celebiego',
      'Sterowiec Zespołu R',
      'Kwatera główna Zespołu R',
      'Nagrody za zadanie',
      'Autorzy i podziękowania',
      'Aby zdobyć te nagrody, ukończ wszystkie wyzwania na poziomie Extreme przy pierwszym przejściu zadania.',
      'W latarni w Olivine.',
      'Kopiuj współrzędne',
      'aria-label="Początek"',
      '2 monety + 1 mln XP za zwycięstwo',
      'Niezidentyfikowane Pokémony: 2',
      'Przywraca 40 punktów czerwonej energii.',
    ],
    [
      'vi',
      'Bước đầu tiên',
      'Các dungeon ở Mt. Silver',
      'Liên đoàn Johto',
      'Tuyến đường Celebi',
      'Phi thuyền Đội Rocket',
      'Tổng hành dinh Đội Rocket',
      'Phần thưởng quest',
      'Ghi công và lời cảm ơn',
      'Hoàn thành mọi thử thách ở độ khó Extreme ngay lần đầu làm quest để nhận các phần thưởng này.',
      'Bên trong Ngọn hải đăng Olivine.',
      'Sao chép tọa độ',
      'aria-label="Trang đầu"',
      '2 coins + 1KK XP mỗi trận thắng',
      'Còn 2 Pokémon chưa xác định.',
      'Hồi 40 Năng lượng Đỏ.',
    ],
  ])('localiza o guia completo em %s e preserva referências da rota', (language, ...words) => {
    const html = renderGuide(language);
    for (const word of words) expect(html.includes(word), word).toBe(true);
    const portuguese = renderGuide('pt-BR');
    for (const attribute of ['href', 'id']) {
      const pattern = new RegExp(`\\b${attribute}="[^"]+"`, 'g');
      expect(html.match(pattern)).toEqual(portuguese.match(pattern));
    }
    expect(html).toContain('<code>2641, 30362, 6</code>');
  });

  it.each(['pt-BR', 'en', 'es', 'pl', 'vi'])('mostra os nomes das dificuldades do jogo em %s', (language) => {
    const cards = [...renderGuide(language).matchAll(/class="reward-card"><h3>([^<]+)<\/h3>/g)];
    expect(cards.map(([, label]) => label)).toEqual(['Normal', 'Hard', 'Extreme']);
  });
});
