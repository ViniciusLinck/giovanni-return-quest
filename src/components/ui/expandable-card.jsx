// @ts-check
import { Overlay, OverlayImage, useOverlay } from './overlay.jsx';

/**
 * @param {{
 *   title: string,
 *   summary: string,
 *   image: import('./overlay.jsx').ImageAsset,
 *   imageClassName: string,
 *   openLabel: string,
 *   closeLabel: string,
 *   unavailableLabel: string,
 *   children: import('react').ReactNode,
 * }} props
 */
export function ExpandableCard({
  title,
  summary,
  image,
  imageClassName,
  openLabel,
  closeLabel,
  unavailableLabel,
  children,
}) {
  const { source, show, dismiss } = useOverlay();

  return (
    <>
      <button
        className="quest-expandable-trigger"
        type="button"
        onClick={({ currentTarget }) => show(currentTarget)}
        aria-label={openLabel}
        aria-haspopup="dialog"
      >
        <img className={imageClassName} data-overlay-part="media" {...image} alt="" loading="lazy" decoding="async" />
        <span className="quest-expandable-caption">
          <span className="quest-expandable-title" data-overlay-part="title">
            {title}
          </span>
          <span className="quest-expandable-icon" aria-hidden="true">
            +
          </span>
        </span>
        <span className="quest-expandable-summary">{summary}</span>
      </button>
      {source && (
        <Overlay source={source} onDismiss={dismiss} title={title} closeLabel={closeLabel} variant="card">
          {() => (
            <>
              <OverlayImage image={image} className="quest-expandable-art" unavailableLabel={unavailableLabel} />
              <div className="quest-expandable-copy" data-overlay-chrome>
                <p>
                  <strong>{summary}</strong>
                </p>
                {children}
              </div>
            </>
          )}
        </Overlay>
      )}
    </>
  );
}
