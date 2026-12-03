import { useLanguage } from './localization/LanguageProvider.jsx';
import { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import giovanniFooter from '../assets/giovanni-footer.png';
import { Battles } from './components/Battles.jsx';
import { CelebiQuest } from './components/CelebiQuest.jsx';
import { Dungeons } from './components/Dungeons.jsx';
import { Hero } from './components/Hero.jsx';
import { JohtoLeague } from './components/JohtoLeague.jsx';
import { LanguagePicker } from './components/LanguagePicker.jsx';
import { RocketTeam } from './components/RocketTeam.jsx';
import { RocketAirship } from './components/RocketAirship.jsx';
import { RocketFinale } from './components/RocketFinale.jsx';
import { RocketHeadquarters } from './components/RocketHeadquarters.jsx';
import { QuestRewards } from './components/QuestRewards.jsx';
import { SiteMap } from './components/SiteMap.jsx';
import { GithubIcon, KickIcon, TwitchIcon, YouTubeIcon } from './components/StreamIcons.jsx';
import { hyooProfiles } from './data/video-guides.js';
import { trailerUrl } from './links.js';
import { animatePage } from './motion.js';

const rewards = [
  { name: 'Normal', coins: 1 },
  { name: 'Hard', coins: 2 },
  { name: 'Extreme', coins: 3 },
];

// Dez NPCs, uma vitória contada por NPC: o total de coins é o valor por vitória vezes as vitórias.
const COUNTED_WINS = 10;

function Preparation() {
  const { t } = useLanguage();
  return (
    <section className="chapter" id="preparacao" aria-labelledby="preparacao-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">{t('Parte 1 da quest')}</p>
        <h2 id="preparacao-titulo">{t('Primeiros passos')}</h2>
        <p>
          {t(
            'Após concluir The Time Traveler Quest, fale com Looker na delegacia de Goldenrod. Derrote os dez NPCs para recuperar as 30 Strange Balls necessárias para avançar.',
          )}
        </p>
      </div>
      <ul className="mission-stats" aria-label={t('Objetivos das batalhas')}>
        <li>{t.rich('{0} batalhas 3×3', <strong>10</strong>)}</li>
        <li>{t.rich('{0} Strange Balls por vitória', <strong>3</strong>)}</li>
        <li>{t.rich('{0} Strange Balls para avançar', <strong>30</strong>)}</li>
      </ul>
    </section>
  );
}

function Rewards() {
  const { t } = useLanguage();
  return (
    <section className="reward-stage" id="recompensas" aria-labelledby="recompensas-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">{t('Parte 1 · Recompensas')}</p>
          <h2 id="recompensas-titulo">{t('Recompensas')}</h2>
        </div>
        <div className="reward-grid" data-reveal>
          {rewards.map(({ name, coins }) => (
            <article className="reward-card" key={name}>
              <h3>{name}</h3>
              <p className="reward-total">{t.rich('{0} coins', <strong>{coins * COUNTED_WINS}</strong>)}</p>
              <p>{t('10KK de XP no total')}</p>
              <p>
                {t(coins === 1 ? '{coins} coin + 1KK de XP por vitória' : '{coins} coins + 1KK de XP por vitória', {
                  coins,
                })}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextSteps() {
  const { t } = useLanguage();
  return (
    <section className="chapter next-steps" id="silver" aria-labelledby="silver-titulo">
      <img
        id="chefao"
        src={giovanniFooter}
        width="427"
        height="468"
        loading="lazy"
        alt={t('Giovanni com Meowth e Persian sobre o R da Equipe Rocket')}
      />
      <div data-reveal>
        <h2 id="silver-titulo">{t('Encontre Silver')}</h2>
        <ol>
          <li>{t('Com as 30 Strange Balls, volte à delegacia de Goldenrod.')}</li>
          <li>{t('Depois das cenas, vá ao Mt. Silver.')}</li>
          <li>{t('Fale com Silver do lado de fora do Mt. Silver para seguir para a segunda parte.')}</li>
        </ol>
        <a className="pill pill-dark" href="#parte-2">
          {t('Ver a Parte 2')}
        </a>
      </div>
    </section>
  );
}

function Credits() {
  const { t } = useLanguage();
  return (
    <section className="chapter credits" id="creditos" aria-labelledby="creditos-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">{t('Fim do guia')}</p>
        <h2 id="creditos-titulo">{t('Créditos e Agradecimentos')}</h2>
        <p>{t('Fontes das rotas, imagens e informações usadas neste guia.')}</p>
      </div>
      <section className="credit-group" aria-labelledby="creditos-pessoas" data-reveal>
        <h3 id="creditos-pessoas" className="credit-group-title">
          {t('Pessoas')}
        </h3>
        <div className="credit-grid">
          <article className="credit-card">
            <h3>Vinícius Linck</h3>
            <p>{t('Criação, desenvolvimento e manutenção do guia.')}</p>
            <div className="stream-links">
              <a
                href="https://github.com/ViniciusLinck"
                target="_blank"
                rel="noreferrer"
                aria-label={t('GitHub de Vinícius Linck')}
              >
                <GithubIcon />
              </a>
            </div>
          </article>
          <article className="credit-card">
            <h3>Thiago Ferreira</h3>
            <p>{t('Experiência do usuário, design e refinamento visual.')}</p>
            <div className="stream-links">
              <a
                href="https://github.com/thiagoferreiradev"
                target="_blank"
                rel="noreferrer"
                aria-label={t('GitHub de Thiago Ferreira')}
              >
                <GithubIcon />
              </a>
            </div>
          </article>
          <article className="credit-card">
            <h3>@MassRoon</h3>
            <p>{t('Rotas compartilhadas.')}</p>
            <div className="stream-links">
              <a
                className="stream-twitch"
                href="https://www.twitch.tv/massroon"
                target="_blank"
                rel="noreferrer"
                aria-label={t('MassRoon na Twitch')}
              >
                <TwitchIcon />
              </a>
              <a
                className="stream-kick"
                href="https://kick.com/massroon"
                target="_blank"
                rel="noreferrer"
                aria-label={t('MassRoon no Kick')}
              >
                <KickIcon />
              </a>
            </div>
          </article>
          <article className="credit-card">
            <h3>Rio (Hyoo)</h3>
            <p>{t('Obrigado pelos guias em vídeo, pelas coordenadas da Murky Cave e por divulgar o projeto.')}</p>
            <div className="stream-links">
              <a
                className="stream-twitch"
                href={hyooProfiles.twitch}
                target="_blank"
                rel="noreferrer"
                aria-label={t('Rio na Twitch')}
              >
                <TwitchIcon />
              </a>
              <a
                className="stream-youtube"
                href={hyooProfiles.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label={t('Rio no YouTube')}
              >
                <YouTubeIcon />
              </a>
              <a
                className="stream-kick"
                href={hyooProfiles.kick}
                target="_blank"
                rel="noreferrer"
                aria-label={t('Rio no Kick')}
              >
                <KickIcon />
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="credit-group" aria-labelledby="creditos-fontes" data-reveal>
        <h3 id="creditos-fontes" className="credit-group-title">
          {t('Fontes e recursos')}
        </h3>
        <div className="credit-grid">
          <article className="credit-card">
            <h3>{t('Ícones e sprites')}</h3>
            <ul>
              <li>
                {t.rich(
                  '{0} — ícones de Pokémon e clãs',
                  <a href="https://wiki.pokexgames.com/P%C3%A1gina_principal">Wiki PokeXGames</a>,
                )}
              </li>
              <li>
                {t.rich(
                  '{0} — sprites shiny',
                  <a href="https://play.pokemonshowdown.com/sprites/">Pokémon Showdown</a>,
                )}
              </li>
              <li>{t.rich('{0} — sprites', <a href="https://github.com/PokeAPI/sprites">PokéAPI</a>)}</li>
            </ul>
          </article>
          <article className="credit-card">
            <h3>{t('Guias e mídia')}</h3>
            <ul>
              <li>{t('Prints das rotas via Lightshot')}</li>
              <li>
                <a href={trailerUrl} target="_blank" rel="noreferrer">
                  {t('Trailer oficial no YouTube ↗')}
                </a>
              </li>
              <li>
                {t.rich(
                  'Cards com adaptação do {0}',
                  <a href="https://21st.dev/@shadcn/components/card">{t('Card do shadcn')}</a>,
                )}
              </li>
            </ul>
          </article>
        </div>
      </section>
      <p className="credit-note">{t('Site feito por fãs, sem vínculo com o PokeXGames.')}</p>
      <p className="credit-back" data-reveal>
        <a className="pill pill-dark" href="#inicio">
          {t('Voltar ao início ↑')}
        </a>
      </p>
    </section>
  );
}

export function App() {
  const { language, t } = useLanguage();
  const page = useRef(null);
  useLayoutEffect(() => {
    const cleanUpMotion = animatePage(page.current);
    const sectionId = window.location.hash.slice(1);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
    return cleanUpMotion;
  }, []);

  useLayoutEffect(() => {
    ScrollTrigger.refresh(true);
  }, [language]);

  return (
    <div ref={page}>
      <a className="skip-link" href="#conteudo">
        {t('Ir para o guia')}
      </a>
      <LanguagePicker />
      <SiteMap />
      <Hero />
      <main id="conteudo" tabIndex={-1}>
        <section id="parte-1" aria-label={t('Parte 1 da quest')}>
          <Preparation />
          <div className="rocket-battles-layout">
            <RocketTeam />
            <Battles />
          </div>
          <Rewards />
          <NextSteps />
        </section>
        <Dungeons />
        <JohtoLeague />
        <CelebiQuest />
        <RocketAirship />
        <RocketHeadquarters />
        <RocketFinale />
        <QuestRewards />
        <Credits />
      </main>
    </div>
  );
}
