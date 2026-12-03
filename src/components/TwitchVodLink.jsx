import { twitchVodUrl } from '../data/rocket-finale.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { TwitchIcon } from './StreamIcons.jsx';

export function TwitchVodLink({ vod }) {
  const { t } = useLanguage();

  return (
    <a className="quest-vod-link" href={twitchVodUrl(vod)} target="_blank" rel="noreferrer">
      <TwitchIcon />
      <span>{t('VOD de MassRoon')}</span>
      <span className="quest-vod-time">{vod.time}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
