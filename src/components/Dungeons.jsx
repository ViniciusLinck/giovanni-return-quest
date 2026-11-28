import { Fragment } from 'react';
import { dungeons, meteorCave } from '../data/dungeons.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { formatMinutes } from '../lib/format.js';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';

function PokemonList({ names }) {
  return (
    <ul className="dungeon-pokemon">
      {names.map((name, index) => (
        <li key={index}>
          <PokemonEntry name={name} />
        </li>
      ))}
    </ul>
  );
}

function DungeonLocation({ entrance, coordinates }) {
  return (
    <div className="dungeon-location">
      <PokemonEntry name={entrance} />
      <div className="dungeon-address">
        <span>Mt. Silver 150+</span>
        <CopyCoordinates coordinates={coordinates} />
      </div>
    </div>
  );
}

function Speedsters({ options }) {
  return (
    <div className="dungeon-speedsters">
      <strong>Opções de speedster</strong>
      <ul>
        {options.map(({ team, note }) => (
          <li key={team.join('-')}>
            {team.map((name, index) => (
              <Fragment key={name}>
                {index > 0 && <span>+</span>}
                <PokemonEntry name={name} />
              </Fragment>
            ))}
            {note && <span className="dungeon-note">({note})</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DungeonCard({ dungeon }) {
  const {
    id,
    name,
    entrance,
    coordinates,
    minutes,
    defeats,
    speedsters,
    tip,
    encounters,
    boss,
    bossTeam,
    unconfirmedSlots,
  } = dungeon;

  return (
    <Card className="dungeon-card" aria-labelledby={id} data-reveal>
      <CardHeader>
        <h3 id={id}>{name}</h3>
        <DungeonLocation entrance={entrance} coordinates={coordinates} />
      </CardHeader>
      <CardContent>
        <dl className="dungeon-stats">
          <div>
            <dt>Tempo</dt>
            <dd>{formatMinutes(minutes)}</dd>
          </div>
          <div>
            <dt>Pokémon a derrotar</dt>
            <dd>{defeats}</dd>
          </div>
          <div>
            <dt>NPC final</dt>
            <dd>{boss}</dd>
          </div>
        </dl>
        <Speedsters options={speedsters} />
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
          <p className="chapter-label">Parte 2 da quest</p>
          <h2 id="parte-2-titulo">Dungeons do Mt. Silver</h2>
          <p>
            Fale com Silver no início do Mt. Silver. Ele indica cinco locais e pede que você investigue quatro deles.
            Complete as quatro dungeons para encontrá-lo na Meteor Cave.
          </p>
        </div>
        <div className="dungeon-brief" data-reveal>
          <h3>Antes de entrar</h3>
          <ul>
            <li>Leve um Pokémon tanque para atrair os inimigos e se posicionar.</li>
            <li>
              As dungeons podem ser acessadas pelo Mt. Silver 150+ ou 250+. As coordenadas abaixo são do acesso 150+.
            </li>
            <li>Todos os personagens têm a mesma velocidade dentro das dungeons.</li>
            <li>Há um checkpoint ao chegar ao duelo final.</li>
            <li>Cada dungeon rende 3KK de XP. Você não perde XP nem Bless e pode tentar quantas vezes precisar.</li>
          </ul>
        </div>
        <div className="battle-grid">
          {dungeons.map((dungeon) => (
            <DungeonCard key={dungeon.id} dungeon={dungeon} />
          ))}
        </div>
        <section className="dungeon-finish" id="meteor-cave" aria-labelledby="meteor-cave-titulo" data-reveal>
          <h3 id="meteor-cave-titulo">{meteorCave.name}</h3>
          <DungeonLocation entrance={meteorCave.entrance} coordinates={meteorCave.coordinates} />
          <ol>
            <li>Depois de completar as quatro dungeons, encontre Silver na Meteor Cave e fale com ele.</li>
            <li>Após a cena, teletransporte-se para Goldenrod e fale com Looker no segundo andar da delegacia.</li>
          </ol>
          <a className="pill pill-dark quest-next" href="#parte-3">
            Ver a Parte 3
          </a>
        </section>
        <p className="route-credit">
          Ícones da <a href="https://wiki.pokexgames.com/index.php/Pok%C3%A9mon">Wiki PokeXGames</a>
          {' e do '}
          <a href="https://play.pokemonshowdown.com/sprites/">Pokémon Showdown</a>.
        </p>
      </div>
    </section>
  );
}
