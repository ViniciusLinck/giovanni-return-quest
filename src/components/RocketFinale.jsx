import { rocketFinale } from '../data/rocket-finale.js';
import { watchUrl } from '../data/video-guides.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { TwitchVodLink } from './TwitchVodLink.jsx';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';
import './rocket-finale.css';

function EncounterCard({ encounter }) {
  const { t } = useLanguage();

  return (
    <Card className="rocket-finale-card" data-reveal>
      <CardHeader>
        <h3>{t(encounter.title)}</h3>
      </CardHeader>
      <CardContent>
        <p>{t(encounter.description)}</p>
      </CardContent>
      <CardFooter>
        <TwitchVodLink vod={encounter.vod} />
        {encounter.hyooId && (
          <a className="quest-video-link" href={watchUrl(encounter.hyooId)} target="_blank" rel="noreferrer">
            {t('Guia do Hyoo no YouTube')} ↗
          </a>
        )}
      </CardFooter>
    </Card>
  );
}

export function RocketFinale() {
  const { t } = useLanguage();

  return rocketFinale.map(({ number, label, title, intro, encounters, laboratories }, index) => {
    const id = `parte-${number}`;
    const nextPart = rocketFinale[index + 1];

    return (
      <section key={id} className="dungeon-stage" id={id} aria-labelledby={`${id}-titulo`}>
        <div className="chapter">
          <div className="chapter-intro" data-reveal>
            <p className="chapter-label">{t(label)}</p>
            <h2 id={`${id}-titulo`}>{t(title)}</h2>
            <p>{t(intro)}</p>
          </div>
          <div className={encounters.length > 1 ? 'battle-grid' : undefined}>
            {encounters.map((encounter) => (
              <EncounterCard key={encounter.title} encounter={encounter} />
            ))}
          </div>
          {laboratories && (
            <ul className="rocket-lab-list" aria-label={t('VOD por laboratório')}>
              {laboratories.map(({ title: clan, vod }) => (
                <li key={clan} data-reveal>
                  <h3>{clan}</h3>
                  <TwitchVodLink vod={vod} />
                </li>
              ))}
            </ul>
          )}
          <a className="pill pill-dark quest-next" href={nextPart ? `#parte-${nextPart.number}` : '#recompensas-quest'}>
            {nextPart ? t('Avançar para a parte {number}', { number: nextPart.number }) : t('Ver recompensas da quest')}
          </a>
        </div>
      </section>
    );
  });
}
