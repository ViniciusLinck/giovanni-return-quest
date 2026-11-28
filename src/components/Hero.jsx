import giovanni from '../../assets/giovanni-hero.png';
import rocketMark from '../../assets/rocket-r.svg';
import { trailerUrl } from '../links.js';

export function Hero() {
  return (
    <header className="hero" id="inicio">
      <a className="skip-link" href="#conteudo">Ir para o guia</a>
      <div className="hero-art" aria-hidden="true">
        <img src={giovanni} alt="" width="736" height="1308" fetchPriority="high" />
      </div>
      <nav className="site-nav container" aria-label="Navegação principal">
        <a className="mark" href="#inicio" aria-label="Equipe Rocket, início">
          <img src={rocketMark} alt="" width="40" height="40" />
        </a>
        <div className="nav-links">
          <a href="#preparacao">Primeiros passos</a>
          <a href="#recompensas">Recompensas</a>
        </div>
        <div className="hero-nav-actions">
          <a className="pill pill-outline" href="#duelos">Ver os NPCs</a>
          <a className="pill pill-light" href="#parte-2">Parte 2</a>
        </div>
      </nav>
      <div className="hero-body container">
        <div className="hero-copy">
          <p className="hero-context">PokeXGames · Johto</p>
          <h1>Giovanni’s<br />Return Quest</h1>
          <p className="hero-summary">Encontre os dez NPCs, prepare seu time e recupere as 30 Strange Balls.</p>
          <div className="actions">
            <a className="pill pill-light" href="#preparacao">Começar a quest</a>
            <a className="pill pill-outline" href={trailerUrl} target="_blank" rel="noreferrer">Ver trailer</a>
          </div>
        </div>
      </div>
    </header>
  );
}
