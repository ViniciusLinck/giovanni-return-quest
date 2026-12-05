import { twitchVodUrl } from '../data/rocket-finale.js';
import { npcs } from '../data/npcs.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { ClanMark } from './ClanMark.jsx';
import { TwitchIcon } from './StreamIcons.jsx';
import './rocket-finale.css';

export function TwitchVodCard({ vod, clan }) {
  const { t } = useLanguage();
  const npc = npcs.find(({ name }) => name === clan);
  const creator = t('VOD de MassRoon');

  return (
    <a
      className="card quest-vod-card battle-heading"
      href={twitchVodUrl(vod)}
      target="_blank"
      rel="noreferrer"
      style={npc ? { '--npc-color': npc.color } : undefined}
    >
      <ClanMark name={clan} fallback={<TwitchIcon />} />
      <span className="battle-heading-copy">
        <strong>{clan ?? creator}</strong>
        <span className="quest-vod-meta">
          {clan && <TwitchIcon />}
          {clan ? creator : 'Twitch'}
          <span className="quest-vod-time">{vod.time}</span>
        </span>
      </span>
      <span className="quest-vod-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
