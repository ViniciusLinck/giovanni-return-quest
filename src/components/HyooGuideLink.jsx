import { watchUrl } from '../data/video-guides.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { YouTubeIcon } from './StreamIcons.jsx';
import './quest-video.css';

export function HyooGuideLink({ videoId, topic }) {
  const { t } = useLanguage();

  return (
    <a
      className="quest-video-link hyoo-guide-link"
      href={watchUrl(videoId)}
      target="_blank"
      rel="noreferrer"
      aria-label={t('Guia do Hyoo no YouTube sobre {title}', { title: t(topic) })}
    >
      <YouTubeIcon />
      {t('Guia do Hyoo no YouTube')}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
