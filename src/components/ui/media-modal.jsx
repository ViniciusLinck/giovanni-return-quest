// @ts-check
import { useState } from 'react';
import { Overlay, OverlayImage } from './overlay.jsx';

/**
 * @typedef {({ kind: 'image' } & import('./overlay.jsx').ImageAsset)
 *   | { kind: 'video', src: string, poster?: string, captions?: { src: string, lang: string, label: string } }
 *   | { kind: 'youtube', src: string, poster?: string, watchUrl: string }} Media
 */

/** @param {{ media: Media, title: string, ready: boolean, unavailableLabel: string }} props */
function MediaContent({ media, title, ready, unavailableLabel }) {
  const [failed, setFailed] = useState(false);

  if (failed)
    return (
      <p className="quest-overlay-unavailable" role="status">
        {unavailableLabel}
      </p>
    );

  if (media.kind === 'image') {
    const { src, alt, width, height } = media;
    return (
      <OverlayImage
        className="quest-overlay-image-art"
        image={{ src, alt, width, height }}
        unavailableLabel={unavailableLabel}
      />
    );
  }

  return (
    <div className="quest-overlay-player-frame" data-overlay-part="media">
      {media.poster && (
        <img className="quest-overlay-poster" src={media.poster} alt="" decoding="async" aria-hidden="true" />
      )}
      {ready && media.kind === 'youtube' && (
        <iframe
          title={title}
          src={media.src}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
      {ready && media.kind === 'video' && (
        <video
          src={media.src}
          poster={media.poster}
          aria-label={title}
          controls
          autoPlay
          playsInline
          onError={() => setFailed(true)}
        >
          {media.captions && (
            <track
              kind="captions"
              src={media.captions.src}
              srcLang={media.captions.lang}
              label={media.captions.label}
            />
          )}
        </video>
      )}
    </div>
  );
}

/**
 * @param {{
 *   source: import('./overlay.jsx').OverlaySource,
 *   onDismiss: () => void,
 *   title: string,
 *   playerLabel?: string,
 *   closeLabel: string,
 *   unavailableLabel: string,
 *   externalLabel?: string,
 *   media: Media,
 * }} props
 */
export function MediaModal({
  source,
  onDismiss,
  title,
  playerLabel,
  closeLabel,
  unavailableLabel,
  externalLabel,
  media,
}) {
  return (
    <Overlay
      source={source}
      onDismiss={onDismiss}
      title={title}
      closeLabel={closeLabel}
      variant={media.kind === 'image' ? 'image' : 'player'}
    >
      {(ready) => (
        <>
          <MediaContent media={media} title={playerLabel ?? title} ready={ready} unavailableLabel={unavailableLabel} />
          {media.kind === 'youtube' && externalLabel && (
            <footer className="quest-overlay-footer" data-overlay-chrome>
              <a className="pill pill-dark" href={media.watchUrl} target="_blank" rel="noreferrer">
                {externalLabel} <span aria-hidden="true">↗</span>
              </a>
            </footer>
          )}
        </>
      )}
    </Overlay>
  );
}
