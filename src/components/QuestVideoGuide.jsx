import { useId, useRef, useState } from 'react';
import { embedUrl, hyooProfiles, thumbnailQualities, thumbnailUrl, watchUrl } from '../data/video-guides.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { YouTubeIcon } from './StreamIcons.jsx';
import { Card } from './ui/card.jsx';
import { MediaModal } from './ui/media-modal.jsx';
import { useOverlay } from './ui/overlay.jsx';
import './quest-video.css';

function VideoThumbnail({ poster, label, onPlay, onUnavailable }) {
  return (
    <button className="quest-video-cover" type="button" onClick={onPlay} aria-label={label} aria-haspopup="dialog">
      <span className="quest-video-poster" data-overlay-part="media">
        {poster && (
          <img
            key={poster}
            src={poster}
            alt=""
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            onError={onUnavailable}
            onLoad={({ currentTarget }) => {
              // Algumas miniaturas indisponíveis retornam a imagem padrão de 120 px com status 200.
              if (currentTarget.naturalWidth <= 120) onUnavailable();
            }}
          />
        )}
      </span>
      <span className="quest-video-play">
        <YouTubeIcon />
      </span>
    </button>
  );
}

function SafeSpots({ guide }) {
  const { t } = useLanguage();
  const description = (
    <a className="quest-video-link" href={watchUrl(guide.id)} target="_blank" rel="noreferrer">
      {t('Descrição no YouTube')} ↗
    </a>
  );
  if (!guide.spots) return description;

  return (
    <details className="dungeon-details quest-video-spots">
      <summary>{t('Consultar spots safe')}</summary>
      <div className="quest-video-coordinates">
        <p>{t('Coordenadas publicadas por Hyoo.')}</p>
        {guide.spots.map(({ label, coordinates }) => (
          <div key={label}>
            <h4>{t(label)}</h4>
            <ul>
              {coordinates.map((point) => (
                <li key={point}>
                  <CopyCoordinates coordinates={point} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        {guide.strayPokemon && (
          <div>
            <h4>{t('Pokémon perdidos')}</h4>
            <CopyCoordinates coordinates={guide.strayPokemon} />
          </div>
        )}
        {description}
      </div>
    </details>
  );
}

export function HyooVideoCard({ videoId, title, titleAs }) {
  const titleId = useId();

  return (
    <Card className="quest-video-wide quest-video-standalone" aria-labelledby={titleId} data-reveal>
      <QuestVideoGuide guide={{ id: videoId }} title={title} titleId={titleId} titleAs={titleAs} />
    </Card>
  );
}

export function QuestVideoGuide({
  guide,
  title,
  titleId,
  titleAs: Heading = 'h3',
  category,
  description,
  dungeon = false,
}) {
  const { language, t } = useLanguage();
  const { source, show, dismiss } = useOverlay();
  const card = useRef(null);
  const [qualityIndex, setQualityIndex] = useState(0);
  const quality = thumbnailQualities[qualityIndex];
  const poster = quality ? thumbnailUrl(guide.id, quality) : undefined;
  const action = t(dungeon ? 'Assistir spoiler' : 'Assistir guia');
  const localizedTitle = t(title);
  const playLabel = t('{action}: {title}', { action, title: localizedTitle });

  function play({ currentTarget }) {
    show(currentTarget, card.current);
  }

  return (
    <div className="quest-video-guide" ref={card}>
      <VideoThumbnail
        poster={poster}
        label={playLabel}
        onPlay={play}
        onUnavailable={() => setQualityIndex((current) => (current === qualityIndex ? current + 1 : current))}
      />
      <div className="quest-video-copy">
        {category && <p className="chapter-label">{t(category)}</p>}
        <Heading className="quest-video-title" id={titleId} data-overlay-part="title">
          {localizedTitle}
        </Heading>
        {description && <p>{t(description)}</p>}
        <div className="quest-video-meta">
          <YouTubeIcon />
          <span>
            {t(dungeon ? 'Spoiler' : 'Guia')} ·{' '}
            <a href={hyooProfiles.youtube} target="_blank" rel="noreferrer">
              Hyoo
            </a>
          </span>
        </div>
        <div className="quest-video-actions">
          <button className="pill pill-dark" type="button" onClick={play} aria-label={playLabel} aria-haspopup="dialog">
            {action}
          </button>
          {dungeon ? (
            !guide.spots && <SafeSpots guide={guide} />
          ) : (
            <a
              className="quest-video-link quest-video-external"
              href={watchUrl(guide.id)}
              target="_blank"
              rel="noreferrer"
              aria-label={t('Guia do Hyoo no YouTube sobre {title}', { title: localizedTitle })}
            >
              {t('Assistir no YouTube')} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {dungeon && guide.spots && <SafeSpots guide={guide} />}
      </div>
      {source && (
        <MediaModal
          source={source}
          onDismiss={dismiss}
          title={localizedTitle}
          playerLabel={t('Vídeo do Hyoo: {title}', { title: localizedTitle })}
          closeLabel={t('Fechar vídeo')}
          unavailableLabel={t('Mídia indisponível')}
          externalLabel={t('Assistir no YouTube')}
          media={{ kind: 'youtube', src: embedUrl(guide.id, language), poster, watchUrl: watchUrl(guide.id) }}
        />
      )}
    </div>
  );
}
