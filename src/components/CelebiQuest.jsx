import { celebiFloors, celebiRoute } from '../data/celebi-quest.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';

function CelebiRoute() {
  return (
    <ol className="battle-grid quest-card-list" aria-label="Etapas até o Mt. Quena">
      {celebiRoute.map(({ title, pokemon, coordinates, steps }) => (
        <li key={title}>
          <Card data-reveal>
            <CardHeader>
              <h4>{title}</h4>
              {(pokemon || coordinates) && (
                <div className="dungeon-location">
                  {pokemon && <PokemonEntry name={pokemon} />}
                  {coordinates && <CopyCoordinates coordinates={coordinates} />}
                </div>
              )}
            </CardHeader>
            <CardContent>
              <ul className="quest-rules">
                {steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  );
}

function CelebiDungeon() {
  return (
    <section id="dungeon-do-celebi" aria-labelledby="dungeon-do-celebi-titulo">
      <div className="chapter-intro league-intro" data-reveal>
        <h3 id="dungeon-do-celebi-titulo">Dungeon do Celebi</h3>
        <p>Você controla Celebi e tem 40 minutos para passar pelos três andares.</p>
      </div>
      <div className="dungeon-brief" data-reveal>
        <h4>Como jogar com Celebi</h4>
        <ul>
          <li>Use as habilidades de cura e invulnerabilidade do Celebi.</li>
          <li>A dungeon não tem armadilhas.</li>
          <li>
            <strong>Dica não confirmada:</strong> a planilha menciona que Kasib Lum Tea pode funcionar no Celebi. A
            disponibilidade pode mudar após atualizações.
          </li>
        </ul>
      </div>
      <ol className="battle-grid quest-card-list quest-floor-list" aria-label="Andares da dungeon">
        {celebiFloors.map(({ floor, enemies, boss, tip }) => (
          <li key={floor}>
            <Card data-reveal>
              <CardHeader>
                <h4>{floor}º andar</h4>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>{enemies}</strong> inimigos · <strong>{boss}</strong>
                </p>
                <p className="quest-card-detail">{tip}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
      <div className="dungeon-finish" data-reveal>
        <h4>Recompensa do 3º andar</h4>
        <p className="league-prizes">
          <strong>5KK de XP</strong> e <strong>Radio Tape Number 030</strong>.
        </p>
        <p className="quest-card-detail">
          Fale com Celebi após concluir o andar. Aqui há um checkpoint antes da Mystery Dungeon do Mecha Rhyperior.
        </p>
      </div>
    </section>
  );
}

export function CelebiQuest() {
  return (
    <section className="dungeon-stage" id="parte-4" aria-labelledby="parte-4-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">Parte 4 da quest</p>
          <h2 id="parte-4-titulo">Rota do Celebi</h2>
          <p>Investigue as pistas da Equipe Rocket com Celebi e avance até o confronto com Mecha Rhyperior.</p>
        </div>
        <CelebiRoute />
        <CelebiDungeon />
        <section className="dungeon-finish" id="mecha-rhyperior" aria-labelledby="mecha-rhyperior-titulo" data-reveal>
          <h3 id="mecha-rhyperior-titulo">Mystery Dungeon: Mecha Rhyperior</h3>
          <ul className="quest-rules quest-boss-rules">
            <li>
              <strong>Tempo:</strong> 6 minutos.
            </li>
            <li>
              <strong>Dificuldades:</strong> Normal, Hard e Extreme.
            </li>
            <li>
              <strong>Boss:</strong> elemento e dano neutros.
            </li>
            <li>Você pode usar Berry e Food.</li>
          </ul>
          <a className="pill pill-dark quest-next" href="#parte-5">
            Ver a Parte 5
          </a>
        </section>
        <p className="route-credit">
          Ícones da <a href="https://wiki.pokexgames.com/index.php/Pok%C3%A9mon">Wiki PokeXGames</a>.
        </p>
      </div>
    </section>
  );
}
