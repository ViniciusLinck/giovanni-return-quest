import { useLanguage } from '../localization/LanguageProvider.jsx';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { trackEvent } from '../analytics.js';
import { animateClan } from './animate-clan.js';
import { npcVideo } from '../data/video-guides.js';
import { QuestVideoGuide } from './QuestVideoGuide.jsx';
import { Card } from './ui/card.jsx';
import { npcs } from '../data/npcs.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';

const clanIcons = import.meta.glob('../../assets/clans/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function BattleCard({ npc }) {
  const { t } = useLanguage();
  const detailsRef = useRef(null);
  useEffect(() => animateClan(detailsRef.current, gsap, () => ScrollTrigger.refresh()), []);
  const clan = npc.name.toLowerCase();
  const titleId = `npc-${clan}`;
  // Nem todo clã tem PNG em assets/clans; sem a guarda, o card renderiza um img sem src.
  const clanIcon = clanIcons[`../../assets/clans/${clan}.png`];

  return (
    <details
      ref={detailsRef}
      className="card battle-card"
      style={{ '--npc-color': npc.color }}
      aria-labelledby={titleId}
      onToggle={(event) => {
        if (event.currentTarget.open) trackEvent('abrir-npc', { cla: clan });
      }}
      data-reveal
    >
      <summary className="battle-heading">
        {clanIcon && (
          <span className="clan-mark">
            <img src={clanIcon} alt="" width="32" height="32" loading="lazy" />
          </span>
        )}
        <span className="battle-heading-copy">
          <strong id={titleId}>{npc.name}</strong>
          <span>{t('Rota e Pokémon')}</span>
        </span>
        <span className="battle-toggle" aria-hidden="true" />
      </summary>
      <div className="battle-body">
        <div className="battle-body-inner">
          <div className="battle-route">
            <ul className="route">
              {npc.route.map(({ coordinates, instruction }) => (
                <li key={coordinates}>
                  <CopyCoordinates coordinates={coordinates} />
                  {instruction && <p>{t(instruction)}</p>}
                </li>
              ))}
            </ul>
            {npc.screenshot && (
              <a
                className="route-link"
                href={npc.screenshot}
                target="_blank"
                rel="noreferrer"
                data-umami-event="abrir-print-da-rota"
                data-umami-event-cla={clan}
              >
                {t('Ver print da rota')} <span className="sr-only">{t('de {name}', { name: npc.name })}</span> ↗
              </a>
            )}
          </div>
          <table className="team" aria-labelledby={titleId}>
            <thead>
              <tr>
                <th scope="col">Pokémon</th>
                <th scope="col">{t('Tipo de ataque')}</th>
              </tr>
            </thead>
            <tbody>
              {npc.team.map(([name, type, sprite]) => (
                <tr key={name}>
                  <th scope="row">
                    <PokemonEntry name={name} sprite={sprite} />
                  </th>
                  <td>{t(type)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}

export function Battles() {
  const { t } = useLanguage();
  return (
    <section className="chapter" id="duelos" aria-labelledby="duelos-titulo">
      <div className="chapter-intro" data-reveal>
        <h2 id="duelos-titulo">{t('NPCs para duelar')}</h2>
        <p>{t('Selecione um clã para ver a localização, a rota e os Pokémon do NPC.')}</p>
      </div>
      <Card className="quest-video-npcs quest-video-wide" aria-labelledby="guia-npcs" data-reveal>
        <QuestVideoGuide
          guide={npcVideo}
          title="Localização dos NPCs"
          titleId="guia-npcs"
          category="NPCs"
          description="Veja como chegar aos dez NPCs da quest."
        />
      </Card>
      <div className="battle-grid npc-grid">
        {npcs.map((npc) => (
          <BattleCard key={npc.name} npc={npc} />
        ))}
      </div>
    </section>
  );
}
