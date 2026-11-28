import { headquartersTeams } from '../data/rocket-headquarters.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';

function TeamCard({ name, team }) {
  return (
    <Card data-reveal>
      <CardHeader>
        <h4>{name}</h4>
      </CardHeader>
      <CardContent>
        <ul className="dungeon-pokemon">
          {team.map((pokemon, index) => (
            <li key={index}>
              <PokemonEntry name={pokemon} />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function RocketHeadquarters() {
  return (
    <section className="dungeon-stage" id="parte-6" aria-labelledby="parte-6-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">Parte 6 da quest</p>
          <h2 id="parte-6-titulo">Quartel-General da Equipe Rocket</h2>
          <p>Entre pelo bueiro de Olivine e vista a roupa Rocket que você recebeu na Radio Tower.</p>
        </div>

        <div className="dungeon-brief" data-reveal>
          <h3>Entrada e preparação</h3>
          <ul>
            <li>
              Entre no bueiro e voe até <CopyCoordinates coordinates="2568, 30338, 9" />.
            </li>
            <li>
              A dungeon dura <strong>1 hora e 10 minutos</strong>. Leve speedsters variados.
            </li>
            <li>
              <strong>Não é permitido colocar Device dentro da dungeon.</strong>
            </li>
          </ul>
        </div>

        <div className="dungeon-brief" data-reveal>
          <h3>Primeira fase</h3>
          <ul>
            <li>Evite os Rockets, as câmeras e as armadilhas que explodem no piso.</li>
            <li>Pisar na marcação vermelha te devolve ao início. O cronômetro continua correndo.</li>
            <li>
              A explosão de Electrode tira metade da sua vida e derrota seu Pokémon na hora. Sua vida não regenera
              dentro da dungeon.
            </li>
          </ul>
          <ol>
            <li>
              Siga para o sul e interaja com o Rocket em <CopyCoordinates coordinates="8047, 29464, 6" />.
            </li>
            <li>
              Vá até <CopyCoordinates coordinates="8064, 29452, 6" /> para duelar contra Butch e Cassidy. Use
              speedsters, como na Rocket Hideout.
            </li>
          </ol>
        </div>
        <div className="battle-grid">
          <TeamCard name="Butch" team={headquartersTeams.butch} />
          <TeamCard name="Cassidy" team={headquartersTeams.cassidy} />
        </div>

        <div className="dungeon-finish" data-reveal>
          <h3>Pegue o pé de cabra</h3>
          <ol>
            <li>
              Após vencer o duelo, pegue o pé de cabra em <CopyCoordinates coordinates="8059, 29457, 6" />.
            </li>
            <li>
              Volte ao Rocket com quem você interagiu e use o pé de cabra nele em{' '}
              <CopyCoordinates coordinates="8040, 29459, 6" />.
            </li>
            <li>Siga pela passagem à direita para ver a interação com o mapa.</li>
          </ol>
        </div>

        <div className="dungeon-finish" data-reveal>
          <h3>Segunda fase</h3>
          <ul className="quest-rules quest-boss-rules">
            <li>Se uma câmera te pegar, você fica com 50% de vida.</li>
            <li>
              Ser pego por um NPC ativa um duelo de três Pokémon no próprio local. Evite os dois NPCs ou derrote quem
              você ativar.
            </li>
            <li>
              Os NPCs ficam em <CopyCoordinates coordinates="8116, 29452, 6" /> e{' '}
              <CopyCoordinates coordinates="8133, 29452, 6" />.
            </li>
          </ul>
          <ol>
            <li>
              Entre na sala com a chave e pegue o Card em cima da mesa em{' '}
              <CopyCoordinates coordinates="8127, 29458, 6" />.
            </li>
            <li>
              Fale com o Chef Roux em <CopyCoordinates coordinates="8197, 29437, 6" />. Jessie, James e Meowth
              aparecerão.
            </li>
          </ol>
        </div>

        <div className="chapter-intro league-intro" data-reveal>
          <h3>Duelo contra Jessie e James</h3>
          <p>O duelo é semelhante aos da Rocket Hideout. Use as ilhas de comida como pontos seguros.</p>
        </div>
        <div className="battle-grid">
          <TeamCard name="Jessie" team={headquartersTeams.jessie} />
          <TeamCard name="James" team={headquartersTeams.james} />
        </div>
        <div className="dungeon-finish" data-reveal>
          <h3>Recompensa</h3>
          <p className="quest-card-detail">Após vencer, você recebe os cards de Jessie e James.</p>
          <a className="pill pill-dark quest-next" href="#recompensas-quest">
            Ver recompensas da quest
          </a>
        </div>
        <p className="route-credit">
          Ícones da <a href="https://wiki.pokexgames.com/index.php/Pok%C3%A9mon">Wiki PokeXGames</a>
          {', do '}
          <a href="https://play.pokemonshowdown.com/sprites/gen5-shiny/">Pokémon Showdown</a>
          {' e da '}
          <a href="https://github.com/PokeAPI/sprites">PokéAPI</a>.
        </p>
      </div>
    </section>
  );
}
