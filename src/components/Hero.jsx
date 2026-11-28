import giovanni from '../../assets/giovanni-hero.png';
import { trailerUrl } from '../links.js';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <img src={giovanni} alt="" width="736" height="1308" fetchPriority="high" />
      </div>
      <div className="hero-body container">
        <div className="hero-copy">
          <p className="hero-context">PokeXGames · Johto</p>
          <h1 id="hero-title">Giovanni’s<br />Return Quest</h1>
          <p className="hero-summary">Encontre os dez NPCs, prepare seu time e recupere as 30 Strange Balls.</p>
          <div className="actions">
            <a className="pill pill-light" href="#preparacao">Começar a quest</a>
            <a className="pill pill-outline" href={trailerUrl} target="_blank" rel="noreferrer">Ver trailer</a>
          </div>
        </div>
      </div>
    </section>
  );
}
