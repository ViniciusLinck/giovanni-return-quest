import { leagueDuels } from '../data/league.js';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';

function LeagueDuel({ name, matchups }) {
  const titleId = `league-${name.toLowerCase()}`;

  return (
    <Card className="league-card" aria-labelledby={titleId} data-reveal>
      <CardHeader>
        <h4 id={titleId}>{name}</h4>
      </CardHeader>
      <CardContent>
        <table className="team league-team" aria-labelledby={titleId}>
          <thead>
            <tr>
              <th scope="col">Pokémon do NPC</th>
              <th scope="col">Use contra ele</th>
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
  return (
    <section className="chapter" id="parte-3" aria-labelledby="parte-3-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">Parte 3 da quest</p>
        <h2 id="parte-3-titulo">Liga de Johto</h2>
        <p>
          Prepare seu time na delegacia de Goldenrod. Derrote os Rockets no caminho até a Liga de Johto e vença os
          quatro duelos.
        </p>
      </div>

      <div className="dungeon-brief" data-reveal>
        <h3>Antes de falar com Looker</h3>
        <ol>
          <li>
            Fale com Looker no segundo andar da delegacia. Prepare seu time antes de falar com ele novamente: na segunda
            conversa, você será teletransportado para a Liga de Johto com Looker, Red e Blue (Gary).
          </li>
          <li>
            Leve speedsters de elementos variados. Você vai controlar seu personagem, Blue, Red e Looker para derrotar
            os Rockets até a entrada da Liga, com ajuda dos líderes de ginásio de Johto.
          </li>
          <li>
            Derrote todos os Rockets do caminho para liberar os duelos da Liga. Há um checkpoint ao chegar aos duelos.
          </li>
        </ol>
      </div>

      <ul className="mission-stats league-limits" aria-label="Limites de tempo e duelos">
        <li>
          <strong>50 min</strong> para a dungeon
        </li>
        <li>
          <strong>6 min</strong> por duelo
        </li>
        <li>
          <strong>4</strong> duelos na Liga
        </li>
      </ul>

      <div className="chapter-intro league-intro" id="duelos-da-liga" data-reveal>
        <h3>Duelos da Liga</h3>
        <p>
          Enfrente os NPCs na ordem apresentada. Cada linha indica um Pokémon adversário e uma opção para enfrentá-lo.
          Moomoo Milk e Medicine são permitidos; os NPCs não usam Moomoo Milk.
        </p>
      </div>
      <div className="battle-grid">
        {leagueDuels.map((duel) => (
          <LeagueDuel key={duel.name} {...duel} />
        ))}
      </div>

      <section
        className="dungeon-finish"
        id="recompensas-parte-3"
        aria-labelledby="recompensas-parte-3-titulo"
        data-reveal
      >
        <h3 id="recompensas-parte-3-titulo">Recompensas da Liga</h3>
        <p className="league-prizes">
          <strong>5KK de XP</strong> e Radio Tapes <strong>28, 29, 26 e 27</strong>.
        </p>
        <a className="pill pill-dark quest-next" href="#parte-4">
          Ver a Parte 4
        </a>
      </section>
    </section>
  );
}
