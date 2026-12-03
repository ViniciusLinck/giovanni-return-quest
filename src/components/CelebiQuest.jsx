import { hyooVideos } from '../data/video-guides.js';
import { HyooVideoCard } from './QuestVideoGuide.jsx';
import { QuestArtwork } from './QuestArtwork.jsx';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { celebiFloors, celebiRoute } from '../data/celebi-quest.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';

const routeArtwork = {
  'Goldenrod e Lake of Life': 'celebiResting',
  'New Island': 'mewAndMewtwo',
};

function CelebiRoute() {
  const { t } = useLanguage();
  return (
    <ol className="battle-grid quest-card-list" aria-label={t('Etapas até o Mt. Quena')}>
      {celebiRoute.map(({ title, pokemon, coordinates, steps }) => (
        <li key={title}>
          <Card data-reveal>
            <CardHeader>
              <h4>{t(title)}</h4>
              {(pokemon || coordinates) && (
                <div className="dungeon-location">
                  {pokemon && <PokemonEntry name={pokemon} />}
                  {coordinates && <CopyCoordinates coordinates={coordinates} />}
                </div>
              )}
            </CardHeader>
            <CardContent className={routeArtwork[title] ? 'quest-art-panel quest-art-panel-compact' : undefined}>
              <ul className="quest-rules">
                {steps.map((step, index) => (
                  <li key={index}>{t(step)}</li>
                ))}
              </ul>
              {routeArtwork[title] && <QuestArtwork name={routeArtwork[title]} />}
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  );
}

function CelebiDungeon() {
  const { t } = useLanguage();
  return (
    <section id="dungeon-do-celebi" aria-labelledby="dungeon-do-celebi-titulo">
      <div className="chapter-intro league-intro" data-reveal>
        <h3 id="dungeon-do-celebi-titulo">{t('Dungeon do Celebi')}</h3>
        <p>{t('Controle Celebi e conclua os três andares em até 40 minutos.')}</p>
      </div>
      <HyooVideoCard videoId={hyooVideos.celebiDungeon} title="Percurso da dungeon do Celebi" titleAs="h4" />
      <div className="dungeon-brief quest-art-panel" data-reveal>
        <div>
          <h4>{t('Como jogar com Celebi')}</h4>
          <ul>
            <li>{t('Use as habilidades de cura e invulnerabilidade do Celebi.')}</li>
            <li>{t('A dungeon não tem armadilhas.')}</li>
            <li>
              {t.rich(
                '{0} a planilha menciona que Kasib Lum Tea pode funcionar no Celebi. A disponibilidade pode mudar após atualizações.',
                <strong>{t('Dica não confirmada:')}</strong>,
              )}
            </li>
          </ul>
        </div>
        <QuestArtwork name="celebiFlying" />
      </div>
      <ol className="battle-grid quest-card-list quest-floor-list" aria-label={t('Andares da dungeon')}>
        {celebiFloors.map(({ floor, enemies, boss, tip }) => (
          <li key={floor}>
            <Card data-reveal>
              <CardHeader>
                <h4>{t.rich('{0}º andar', floor)}</h4>
              </CardHeader>
              <CardContent>
                <p>{t.rich('{0} inimigos · {1}', <strong>{enemies}</strong>, <strong>{boss}</strong>)}</p>
                <p className="quest-card-detail">{t(tip)}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
      <div className="dungeon-finish quest-art-panel" id="recompensa-celebi" data-reveal>
        <div>
          <h4>{t('Recompensa do 3º andar')}</h4>
          <p className="league-prizes">
            {t.rich('{0} e {1}.', <strong>{t('5KK de XP')}</strong>, <strong>Radio Tape Number 030</strong>)}
          </p>
          <p className="quest-card-detail">
            {t(
              'Fale com Celebi após concluir o andar. Aqui há um checkpoint antes da Mystery Dungeon do Mecha Rhyperior.',
            )}
          </p>
        </div>
        <QuestArtwork name="celebiCheckpoint" />
      </div>
    </section>
  );
}

export function CelebiQuest() {
  const { t } = useLanguage();
  return (
    <section className="dungeon-stage" id="parte-4" aria-labelledby="parte-4-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">{t('Parte 4 da quest')}</p>
          <h2 id="parte-4-titulo">{t('Rota do Celebi')}</h2>
          <p>
            {t(
              'Siga as pistas da Equipe Rocket até o Mt. Quena. Conclua a dungeon do Celebi para enfrentar Mecha Rhyperior.',
            )}
          </p>
        </div>
        <CelebiRoute />
        <CelebiDungeon />
        <section id="mecha-rhyperior" aria-labelledby="mecha-rhyperior-titulo">
          <HyooVideoCard videoId={hyooVideos.mechaRhyperior} title="Batalha contra Mecha Rhyperior" />
          <div className="dungeon-finish" data-reveal>
            <h3 id="mecha-rhyperior-titulo">Mystery Dungeon: Mecha Rhyperior</h3>
            <ul className="quest-rules quest-boss-rules">
              <li>{t.rich('{0} 6 minutos.', <strong>{t('Tempo:')}</strong>)}</li>
              <li>{t.rich('{0} Normal, Hard e Extreme.', <strong>{t('Dificuldades:')}</strong>)}</li>
              <li>{t.rich('{0} elemento e dano neutros.', <strong>{t('Boss:')}</strong>)}</li>
              <li>{t('Você pode usar Berry e Food.')}</li>
            </ul>
            <a className="pill pill-dark quest-next" href="#parte-5">
              {t('Ver a Parte 5')}
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
