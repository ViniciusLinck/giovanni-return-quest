import { hyooVideos } from '../data/video-guides.js';
import { HyooVideoCard } from './QuestVideoGuide.jsx';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { leagueDuels } from '../data/league.js';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';
import './league-duels.css';

function LeagueDuel({ name, matchups, artwork, order, total }) {
  const { t } = useLanguage();
  const titleId = `league-${name.toLowerCase()}`;

  return (
    <Card className="league-card" aria-labelledby={titleId} data-reveal>
      <CardHeader className="league-duel-header">
        <div>
          <p className="league-duel-order">{t('Duelo {order} de {total}', { order, total })}</p>
          <h4 id={titleId}>{t('Enfrente {name}', { name })}</h4>
        </div>
        <figure className="league-duel-portrait">
          <img src={artwork.src} width={artwork.width} height={artwork.height} loading="lazy" decoding="async" alt="" />
          {artwork.caption && <figcaption>{t(artwork.caption)}</figcaption>}
        </figure>
      </CardHeader>
      <CardContent>
        <table className="team league-team" aria-labelledby={titleId}>
          <thead>
            <tr>
              <th scope="col">{t('Pokémon do NPC')}</th>
              <th scope="col">{t('Use contra ele')}</th>
            </tr>
          </thead>
          <tbody>
            {matchups.map(([opponent, player, sprite]) => (
              <tr key={opponent}>
                <th scope="row">
                  <PokemonEntry name={opponent} />
                </th>
                <td>
                  <PokemonEntry name={player} sprite={sprite} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

export function JohtoLeague() {
  const { t } = useLanguage();
  return (
    <section className="chapter" id="parte-3" aria-labelledby="parte-3-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">{t('Parte 3 da quest')}</p>
        <h2 id="parte-3-titulo">{t('Liga de Johto')}</h2>
        <p>
          {t(
            'Prepare seu time na delegacia de Goldenrod. Derrote os Rockets no caminho até a Liga de Johto e vença os quatro duelos.',
          )}
        </p>
      </div>

      <div className="dungeon-brief" data-reveal>
        <h3>{t('Antes de falar com Looker')}</h3>
        <ol>
          <li>
            {t(
              'Fale com Looker no segundo andar da delegacia. Prepare seu time antes de falar com ele novamente: na segunda conversa, você será teletransportado para a Liga de Johto com Looker, Red e Blue (Gary).',
            )}
          </li>
          <li>
            {t(
              'Leve speedsters de elementos variados. Você vai controlar seu personagem, Blue, Red e Looker para derrotar os Rockets até a entrada da Liga, com ajuda dos líderes de ginásio de Johto.',
            )}
          </li>
          <li>
            {t(
              'Derrote todos os Rockets do caminho para liberar os duelos da Liga. Há um checkpoint ao chegar aos duelos.',
            )}
          </li>
        </ol>
      </div>

      <ul className="mission-stats league-limits" aria-label={t('Limites de tempo e duelos')}>
        <li>{t.rich('{0} para a dungeon', <strong>50 min</strong>)}</li>
        <li>{t.rich('{0} por duelo', <strong>6 min</strong>)}</li>
        <li>{t.rich('{0} duelos na Liga', <strong>4</strong>)}</li>
      </ul>

      <div className="chapter-intro league-intro" id="duelos-da-liga" data-reveal>
        <h3>{t('Duelos da Liga')}</h3>
        <p>
          {t(
            'Enfrente os NPCs na ordem apresentada. Cada linha indica um Pokémon adversário e uma opção para enfrentá-lo. Moomoo Milk e Medicine são permitidos; os NPCs não usam Moomoo Milk.',
          )}
        </p>
      </div>
      <HyooVideoCard videoId={hyooVideos.johtoLeague} title="Guia dos duelos da Liga" />
      <div className="battle-grid">
        {leagueDuels.map((duel, index) => (
          <LeagueDuel key={duel.name} {...duel} order={index + 1} total={leagueDuels.length} />
        ))}
      </div>

      <section
        className="dungeon-finish"
        id="recompensas-parte-3"
        aria-labelledby="recompensas-parte-3-titulo"
        data-reveal
      >
        <h3 id="recompensas-parte-3-titulo">{t('Recompensas da Liga')}</h3>
        <p className="league-prizes">
          {t.rich('{0} e Radio Tapes {1}.', <strong>{t('5KK de XP')}</strong>, <strong>{t('28, 29, 26 e 27')}</strong>)}
        </p>
        <a className="pill pill-dark quest-next" href="#parte-4">
          {t('Ver a Parte 4')}
        </a>
      </section>
    </section>
  );
}
