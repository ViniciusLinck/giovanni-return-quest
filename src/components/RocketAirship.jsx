import { PokemonEntry } from './PokemonEntry.jsx';

export function RocketAirship() {
  return (
    <section className="chapter" id="parte-5" aria-labelledby="parte-5-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">Parte 5 da quest</p>
        <h2 id="parte-5-titulo">Nave da Equipe Rocket</h2>
        <p>
          Depois de derrotar o Mecha Rhyperior, assista à cena com Celebi e Giovanni. Interaja com o monitor indicado
          por Celebi para iniciar a batalha.
        </p>
      </div>
      <ul className="mission-stats" aria-label="Detalhes da batalha" data-reveal>
        <li>
          <strong>7min 30s</strong> de batalha
        </li>
        <li>
          <strong>Extreme</strong> dificuldade única
        </li>
        <li>
          <strong>5</strong> Gold Rocket Coins + 3KK de XP
        </li>
      </ul>
      <section className="dungeon-brief airship-mechanics" aria-labelledby="nave-mecanicas" data-reveal>
        <h3 id="nave-mecanicas">Mecânicas da nave</h3>
        <div className="airship-pokemon">
          <PokemonEntry name="Mewtwo" />
        </div>
        <ul>
          <li>Você controla Mewtwo, que possui as habilidades de cura e Tri-Vision.</li>
          <li>Desvie das mecânicas da batalha. Rocket Machines serão invocadas para atrapalhar.</li>
          <li>
            <strong>Vento:</strong> as hélices sopram na parte superior e inferior da arena. Apenas a faixa central é
            segura para andar.
          </li>
        </ul>
      </section>
      <section className="dungeon-finish" aria-labelledby="nave-final" data-reveal>
        <h3 id="nave-final">Depois da batalha</h3>
        <ol>
          <li>Giovanni aparecerá sobre a nave e uma cena começará.</li>
          <li>Após a cena, você será teletransportado para Goldenrod.</li>
          <li>Vá à delegacia e fale com Looker no segundo andar.</li>
        </ol>
        <a className="pill pill-dark quest-next" href="#parte-6">
          Ver a Parte 6
        </a>
      </section>
    </section>
  );
}
