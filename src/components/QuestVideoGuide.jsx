import { useId, useLayoutEffect, useRef, useState } from 'react';
import { embedUrl, hyooChannel, thumbnailQualities, thumbnailUrl, watchUrl } from '../data/video-guides.js';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import './quest-video.css';

function YouTubeIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
      <rect width="20" height="14" rx="4" fill="currentColor" />
      <path d="m8 3.5 6 3.5-6 3.5z" fill="var(--black)" />
    </svg>
  );
}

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

export function QuestVideoGuide({ guide, title, titleId, dungeon = false }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const action = t(dungeon ? 'Assistir spoiler' : 'Assistir guia');
  const playLabel = t('{action}: {title}', { action, title });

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
        <p className="chapter-label">{t(dungeon ? 'Dungeon' : 'NPCs')}</p>
        <h3 id={titleId}>{title}</h3>
        <p>{t(dungeon ? 'Veja o percurso completo da dungeon.' : 'Veja como chegar aos dez NPCs da quest.')}</p>
        <div className="quest-video-meta">
          <YouTubeIcon />
          <span>
            {t(dungeon ? 'Spoiler' : 'Guia')} ·{' '}
            <a href={hyooChannel} target="_blank" rel="noreferrer">
              Hyoo
            </a>
          </span>
        </div>
        <div className="quest-video-actions">
          <button className="pill pill-dark" type="button" onClick={play} aria-label={playLabel}>
            {action}
          </button>
          {dungeon && !guide.spots && <SafeSpots guide={guide} />}
        </div>
        {dungeon && guide.spots && <SafeSpots guide={guide} />}
      </div>
      {open && <VideoDialog videoId={guide.id} title={title} onClose={close} />}
    </div>
  );
}
