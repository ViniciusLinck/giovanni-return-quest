import { dungeons, meteorCave } from '../data/dungeons.js';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';

function PokemonList({ names }) {
  return <ul className="dungeon-pokemon">{names.map((name) => <li key={name}>{name}</li>)}</ul>;
}

function DungeonCard({ dungeon }) {
  const { id, name, entrance, coordinates, minutes, defeats, speedsters, tip, encounters, boss, bossTeam, unconfirmedSlots } = dungeon;

  return (
    <Card className="dungeon-card" aria-labelledby={id} data-reveal>
      <CardHeader>
        <h3 id={id}>{name}</h3>
        <p className="dungeon-location">{entrance} · Mt. Silver 150+ · <code>{coordinates}</code></p>
      </CardHeader>
      <CardContent>
        <dl className="dungeon-stats">
          <div><dt>Tempo</dt><dd>{minutes === 75 ? '1h 15 min' : `${minutes} min`}</dd></div>
          <div><dt>Pokémon a derrotar</dt><dd>{defeats}</dd></div>
          <div><dt>NPC final</dt><dd>{boss}</dd></div>
        </dl>
        <p><strong>Speedster:</strong> {speedsters.join(' ou ')}</p>
        {tip && <p className="dungeon-note">{tip}</p>}
      </CardContent>
      <CardFooter>
        <details className="dungeon-details">
          <summary>Ver Pokémon e duelo final</summary>
          <div className="dungeon-teams">
            <div>
              <h4>Pokémon encontrados</h4>
              <PokemonList names={encounters} />
            </div>
            <div>
              <h4>Time de {boss}</h4>
              <PokemonList names={bossTeam} />
              {unconfirmedSlots && <p className="dungeon-note">{unconfirmedSlots} Pokémon ainda não identificados.</p>}
            </div>
          </div>
        </details>
      </CardFooter>
    </Card>
  );
}

export function Dungeons() {
  return (
    <section className="dungeon-stage" id="parte-2" aria-labelledby="parte-2-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p>Parte 2 da quest</p>
          <h2 id="parte-2-titulo">Dungeons do Mt. Silver</h2>
          <p>Fale com Silver no início do Mt. Silver. Ele indica cinco locais e pede que você investigue quatro deles. Complete as quatro dungeons para encontrá-lo na Meteor Cave.</p>
        </div>
        <div className="dungeon-brief" data-reveal>
          <h3>Antes de entrar</h3>
          <ul>
            <li>Leve um Pokémon tanque para atrair os inimigos e se posicionar.</li>
            <li>As dungeons podem ser acessadas pelo Mt. Silver 150+ ou 250+. As coordenadas abaixo são do acesso 150+.</li>
            <li>Todos os personagens têm a mesma velocidade dentro das dungeons.</li>
            <li>Há um checkpoint ao chegar ao duelo final.</li>
            <li>Cada dungeon rende 3KK de XP. Você não perde XP nem Bless e pode tentar quantas vezes precisar.</li>
          </ul>
        </div>
        <div className="battle-grid">
          {dungeons.map((dungeon) => <DungeonCard key={dungeon.id} dungeon={dungeon} />)}
        </div>
        <section className="dungeon-finish" id="meteor-cave" aria-labelledby="meteor-cave-titulo" data-reveal>
          <h3 id="meteor-cave-titulo">{meteorCave.name}</h3>
          <p className="dungeon-location">{meteorCave.entrance} · Mt. Silver 150+ · <code>{meteorCave.coordinates}</code></p>
          <ol>
            <li>Depois de completar as quatro dungeons, encontre Silver na Meteor Cave e fale com ele.</li>
            <li>Após a cena, teletransporte-se para Goldenrod e fale com Looker no segundo andar da delegacia.</li>
          </ol>
        </section>
      </div>
    </section>
  );
}
