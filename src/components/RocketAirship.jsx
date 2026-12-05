import { hyooVideos } from '../data/video-guides.js';
import { HyooVideoCard } from './QuestVideoGuide.jsx';
import { QuestArtwork } from './QuestArtwork.jsx';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { AirshipWindDemo } from './AirshipWindDemo.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';

export function RocketAirship() {
  const { t } = useLanguage();
  return (
    <section className="chapter" id="parte-5" aria-labelledby="parte-5-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">{t('Parte 5 da quest')}</p>
        <h2 id="parte-5-titulo">{t('Nave da Equipe Rocket')}</h2>
        <p>
          {t(
            'Após derrotar Mecha Rhyperior, assista à cena e interaja com o monitor indicado por Celebi para iniciar a batalha na nave.',
          )}
        </p>
      </div>
      <ul className="mission-stats" aria-label={t('Detalhes da batalha')}>
        <li>{t.rich('{0} de batalha', <strong>{t('7min 30s')}</strong>)}</li>
        <li>{t.rich('{0} dificuldade única', <strong>Extreme</strong>)}</li>
        <li>{t.rich('{0} Gold Rocket Coins + 3KK de XP', <strong>5</strong>)}</li>
      </ul>
      <section className="dungeon-brief airship-mechanics quest-art-panel" aria-labelledby="nave-mecanicas" data-reveal>
        <div>
          <h3 id="nave-mecanicas">{t('Mecânicas da nave')}</h3>
          <div className="airship-pokemon">
            <PokemonEntry name="Mewtwo" />
          </div>
          <ul>
            <li>{t('Você controla Mewtwo, que possui as habilidades de cura e Tri-Vision.')}</li>
            <li>{t('Desvie dos ataques e das Rocket Machines invocadas durante a batalha.')}</li>
            <li>
              {t.rich(
                '{0} as hélices sopram na parte superior e inferior da arena. Apenas a faixa central é segura para andar.',
                <strong>{t('Vento:')}</strong>,
              )}
            </li>
          </ul>
        </div>
        <QuestArtwork name="mewtwo" />
        <AirshipWindDemo />
      </section>
      <HyooVideoCard videoId={hyooVideos.airship} title="Batalha na nave da Equipe Rocket" />
      <section
        className="dungeon-finish quest-art-panel"
        id="nave-final"
        aria-labelledby="nave-final-titulo"
        data-reveal
      >
        <div>
          <h3 id="nave-final-titulo">{t('Depois da batalha')}</h3>
          <ol>
            <li>{t('Giovanni aparecerá sobre a nave e uma cena começará.')}</li>
            <li>{t('Após a cena, você será teletransportado para Goldenrod.')}</li>
            <li>{t('Vá à delegacia e fale com Looker no segundo andar.')}</li>
          </ol>
          <a className="pill pill-dark quest-next" href="#parte-6">
            {t('Ver a Parte 6')}
          </a>
        </div>
        <QuestArtwork name="giovanniAndMewtwo" />
      </section>
    </section>
  );
}
