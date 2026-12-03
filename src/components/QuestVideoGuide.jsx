import { useId, useLayoutEffect, useRef, useState } from 'react';
import { embedUrl, hyooProfiles, thumbnailQualities, thumbnailUrl, watchUrl } from '../data/video-guides.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { YouTubeIcon } from './StreamIcons.jsx';
import { Card } from './ui/card.jsx';
import './quest-video.css';

function VideoThumbnail({ videoId, label, onPlay }) {
  const [qualityIndex, setQualityIndex] = useState(0);
  const quality = thumbnailQualities[qualityIndex];
  const tryNext = () => setQualityIndex(qualityIndex + 1);

  return (
    <button className="quest-video-cover" type="button" onClick={onPlay} aria-label={label}>
      {quality && (
        <img
          src={thumbnailUrl(videoId, quality)}
          alt=""
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          onError={tryNext}
          onLoad={({ currentTarget }) => {
            // Em algumas respostas o YouTube envia uma imagem padrão de 120 px com status 200.
            if (currentTarget.naturalWidth <= 120) tryNext();
          }}
        />
      )}
      <span className="quest-video-play">
        <YouTubeIcon />
      </span>
    </button>
  );
}

function VideoDialog({ videoId, title, onClose }) {
  const dialog = useRef(null);
  const titleId = useId();
  const { language, t } = useLanguage();

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className="quest-video-dialog" aria-labelledby={titleId} onClose={onClose}>
      <header>
        <h2 id={titleId}>{title}</h2>
        <form method="dialog">
          <button className="quest-video-close" type="submit" autoFocus aria-label={t('Fechar vídeo')}>
            ×
          </button>
        </form>
      </header>
      <iframe
        title={t('Vídeo do Hyoo: {title}', { title })}
        src={embedUrl(videoId, language)}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <footer>
        <a className="pill pill-dark" href={watchUrl(videoId)} target="_blank" rel="noreferrer">
          {t('Assistir no YouTube')} ↗
        </a>
      </footer>
    </dialog>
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
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const action = t(dungeon ? 'Assistir spoiler' : 'Assistir guia');
  const localizedTitle = t(title);
  const playLabel = t('{action}: {title}', { action, title: localizedTitle });

  function play({ currentTarget }) {
    trigger.current = currentTarget;
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="quest-video-guide">
      <VideoThumbnail videoId={guide.id} label={playLabel} onPlay={play} />
      <div className="quest-video-copy">
        {category && <p className="chapter-label">{t(category)}</p>}
        <Heading className="quest-video-title" id={titleId}>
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
          <button className="pill pill-dark" type="button" onClick={play} aria-label={playLabel}>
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
      {open && <VideoDialog videoId={guide.id} title={localizedTitle} onClose={close} />}
    </div>
  );
}
