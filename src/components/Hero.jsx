import { useLanguage } from '../localization/LanguageProvider.jsx';
import giovanni from '../../assets/giovanni-hero-office.jpg';
import pxgLogo from '../../assets/pxg-logo.png';
import { trailerUrl } from '../links.js';

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art-frame">
          <img src={giovanni} alt="" width="1200" height="600" fetchPriority="high" />
          <div className="hero-layer hero-layer-person" />
          <div className="hero-layer hero-layer-desk" />
        </div>
      </div>
      <div className="hero-body container">
        <div className="hero-copy">
          <p className="hero-context">PokeXGames · Johto</p>
          <h1 id="hero-title">
            Giovanni’s
            <br />
            Return Quest
          </h1>
          <p className="hero-summary">{t('Encontre os dez NPCs, prepare seu time e recupere as 30 Strange Balls.')}</p>
          <div className="actions">
            <a className="pill pill-light" href="#preparacao">
              {t('Começar a quest')}
            </a>
            <a className="pill pill-outline" href={trailerUrl} target="_blank" rel="noreferrer">
              <svg className="youtube-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
                />
              </svg>
              {t('Ver trailer')}
            </a>
          </div>
          <p className="fan-note">
            <img src={pxgLogo} alt="PokeXGames" width="114" height="18" loading="lazy" />
            <span>{t('Site feito por fãs, sem vínculo com o jogo. Usa imagens do PokeXGames como guia.')}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
