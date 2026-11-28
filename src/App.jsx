import { useLayoutEffect, useRef } from 'react';
import giovanniFooter from '../assets/giovanni-footer.png';
import { Battles } from './components/Battles.jsx';
import { CelebiQuest } from './components/CelebiQuest.jsx';
import { Dungeons } from './components/Dungeons.jsx';
import { Hero } from './components/Hero.jsx';
import { JohtoLeague } from './components/JohtoLeague.jsx';
import { RocketTeam } from './components/RocketTeam.jsx';
import { RocketAirship } from './components/RocketAirship.jsx';
import { RocketHeadquarters } from './components/RocketHeadquarters.jsx';
import { QuestRewards } from './components/QuestRewards.jsx';
import { SiteHeader } from './components/SiteHeader.jsx';
import { trailerUrl } from './links.js';
import { animatePage } from './motion.js';

const rewards = [
  { name: 'Easy', coins: 1 },
  { name: 'Hardtec', coins: 2 },
  { name: 'Extremo', coins: 3 },
];

// Dez NPCs, uma vitória contada por NPC: o total de coins é o valor por vitória vezes as vitórias.
const COUNTED_WINS = 10;

function Preparation() {
  return (
    <section className="chapter" id="preparacao" aria-labelledby="preparacao-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">Parte 1 da quest</p>
        <h2 id="preparacao-titulo">Primeiros passos</h2>
        <p>
          Depois de concluir The Time Traveler Quest, fale com Looker e os NPCs na delegacia de Goldenrod. Vença os
          duelos para recuperar as Strange Balls que contêm os Pokémon sequestrados.
        </p>
      </div>
      <ul className="mission-stats" aria-label="Objetivos das batalhas" data-reveal>
        <li>
          <strong>10</strong> batalhas 3×3
        </li>
        <li>
          <strong>3</strong> Strange Balls por vitória
        </li>
        <li>
          <strong>30</strong> Strange Balls para avançar
        </li>
      </ul>
    </section>
  );
}

function Rewards() {
  return (
    <section className="reward-stage" id="recompensas" aria-labelledby="recompensas-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <h2 id="recompensas-titulo">Recompensas</h2>
        </div>
        <div className="reward-grid" data-reveal>
          {rewards.map(({ name, coins }) => (
            <article className="reward-card" key={name}>
              <h3>{name}</h3>
              <p className="reward-total">
                <strong>{coins * COUNTED_WINS}</strong> coins
              </p>
              <p>10KK de XP no total</p>
              <p>
                {coins} {coins === 1 ? 'coin' : 'coins'} + 1KK de XP por vitória
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextSteps() {
  return (
    <section className="chapter next-steps" id="silver" aria-labelledby="silver-titulo">
      <img
        id="chefao"
        src={giovanniFooter}
        width="427"
        height="468"
        loading="lazy"
        alt="Giovanni com Meowth e Persian sobre o R da Equipe Rocket"
      />
      <div data-reveal>
        <h2 id="silver-titulo">Encontre Silver</h2>
        <ol>
          <li>Com as 30 Strange Balls, volte à delegacia de Goldenrod.</li>
          <li>Depois das cenas, vá ao Mt. Silver.</li>
          <li>Fale com Silver do lado de fora do Mt. Silver para seguir para a segunda parte.</li>
        </ol>
        <a className="pill pill-dark" href="#parte-2">
          Ver a Parte 2
        </a>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <footer className="quest-footer">
      <div className="container">
        <nav className="footer-nav" aria-label="Navegação do rodapé">
          <div>
            <h2>Quest</h2>
            <a href="#preparacao">Primeiros passos</a>
            <a href="#duelos">NPCs para duelar</a>
          </div>
          <div>
            <h2>Progresso</h2>
            <a href="#recompensas">Recompensas</a>
            <a href="#silver">Encontre Silver</a>
            <a href="#parte-2">Parte 2 · Dungeons</a>
            <a href="#parte-3">Parte 3 · Liga de Johto</a>
            <a href="#parte-4">Parte 4 · Celebi</a>
            <a href="#parte-5">Parte 5 · Nave Rocket</a>
            <a href="#parte-6">Parte 6 · Quartel-General</a>
          </div>
          <div>
            <h2>PokeXGames</h2>
            <a href="#equipe">Equipe Rocket</a>
            <a href={trailerUrl} target="_blank" rel="noreferrer">
              Trailer oficial ↗
            </a>
          </div>
          <div>
            <h2>Créditos</h2>
            <a href="https://www.twitch.tv/massroon" target="_blank" rel="noreferrer">
              MassRoon · Twitch ↗
            </a>
            <a href="https://wiki.pokexgames.com/P%C3%A1gina_principal" target="_blank" rel="noreferrer">
              Wiki PokeXGames ↗
            </a>
          </div>
        </nav>
        <div className="footer-base">
          <span>Giovanni’s Return Quest · Guia da comunidade</span>
          <span>
            Desenvolvido por <a href="https://github.com/ViniciusLinck">Vinícius Linck</a>
          </span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function App() {
  const page = useRef(null);
  useLayoutEffect(() => {
    const cleanUpMotion = animatePage(page.current);
    const sectionId = window.location.hash.slice(1);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
    return cleanUpMotion;
  }, []);

  return (
    <div ref={page}>
      <SiteHeader />
      <Hero />
      <main id="conteudo" tabIndex={-1}>
        <section id="parte-1" aria-label="Parte 1 da quest">
          <Preparation />
          <RocketTeam />
          <Battles />
          <Rewards />
          <NextSteps />
        </section>
        <Dungeons />
        <JohtoLeague />
        <CelebiQuest />
        <RocketAirship />
        <RocketHeadquarters />
        <QuestRewards />
      </main>
      <Closing />
    </div>
  );
}
