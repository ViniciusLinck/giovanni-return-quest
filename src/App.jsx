import giovanniFooter from '../assets/giovanni-footer.png';
import { Battles } from './components/Battles.jsx';
import { Hero } from './components/Hero.jsx';

const rewards = [
  { name: 'Easy', coins: 1 },
  { name: 'Hardtec', coins: 2 },
  { name: 'Extremo', coins: 3 },
];

function Preparation() {
  return (
    <section className="chapter" id="preparacao" aria-labelledby="preparacao-titulo">
      <div className="chapter-intro">
        <p className="eyebrow">Parte 1</p>
        <h2 id="preparacao-titulo">Primeiros passos</h2>
        <p>Depois de concluir The Time Traveler Quest, fale com Looker e os NPCs na delegacia de Goldenrod. Vença os duelos para recuperar as Strange Balls que contêm os Pokémon sequestrados.</p>
      </div>
      <ul className="mission-stats" aria-label="Objetivos das batalhas">
        <li><strong>10</strong> batalhas 3×3</li>
        <li className="mission-target"><strong>30</strong> Strange Balls para avançar</li>
        <li><strong>3</strong> Strange Balls por vitória</li>
      </ul>
    </section>
  );
}

function Rewards() {
  return (
    <section className="chapter" id="recompensas" aria-labelledby="recompensas-titulo">
      <div className="chapter-intro"><h2 id="recompensas-titulo">Recompensas</h2></div>
      <div className="reward-grid">
        {rewards.map(({ name, coins }) => (
          <article className="reward-card" key={name}>
            <h3>{name}</h3>
            <p><strong>{coins * 10} coins</strong> + <strong>10KK de XP</strong> no total</p>
            <p>{coins} {coins === 1 ? 'coin' : 'coins'} + 1KK de XP por vitória</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function NextSteps() {
  return (
    <section className="chapter next-steps" id="silver" aria-labelledby="silver-titulo">
      <div className="chapter-intro"><h2 id="silver-titulo">Encontre Silver</h2></div>
      <ol>
        <li>Com as 30 Strange Balls, volte à delegacia de Goldenrod.</li>
        <li>Depois das cenas, vá ao Mt. Silver.</li>
        <li>Fale com Silver do lado de fora do Mt. Silver para seguir para a segunda parte.</li>
      </ol>
    </section>
  );
}

function Closing() {
  return (
    <footer className="quest-footer">
      <div className="closing-grid">
        <a className="closing-card closing-route" id="chefao" href="#silver">
          <img src={giovanniFooter} width="427" height="468" loading="lazy" alt="Giovanni com Meowth e Persian sobre o R da Equipe Rocket" />
          <h2>Encontrar Silver ↑</h2>
          <span>Como chegar à próxima etapa</span>
        </a>
        <a className="closing-card closing-route" href="#duelos">
          <span className="route-emblem" aria-hidden="true"></span>
          <h2>Consultar os NPCs ↑</h2>
          <span>Coordenadas e times dos dez duelos</span>
        </a>
      </div>
      <a className="pill" href="#inicio">Voltar ao início ↑</a>
    </footer>
  );
}

export function App() {
  return (
    <>
      <Hero />
      <main id="conteudo" tabIndex={-1}>
        <Preparation />
        <Battles />
        <Rewards />
        <NextSteps />
      </main>
      <Closing />
    </>
  );
}
