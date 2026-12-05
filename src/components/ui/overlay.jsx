// @ts-check
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { motionAllowed, panelDuration, panelEase } from '../../motion.js';
import './overlay.css';

/** @typedef {{ trigger: HTMLButtonElement, anchor: HTMLElement }} OverlaySource */
/** @typedef {{ origin: HTMLElement, destination: HTMLElement }} SharedPart */
/** @typedef {{ src: string, alt: string, width: number, height: number }} ImageAsset */

export function useOverlay() {
  const [source, setSource] = useState(/** @type {OverlaySource | null} */ (null));

  /** @param {HTMLButtonElement} trigger @param {HTMLElement} [anchor] */
  function show(trigger, anchor = trigger) {
    if (!document.querySelector('.quest-overlay[open]')) setSource({ trigger, anchor });
  }

  return { source, show, dismiss: () => setSource(null) };
}

/** @param {HTMLElement} anchor @param {HTMLElement} panel @returns {SharedPart[]} */
function sharedParts(anchor, panel) {
  const origins = new Map(
    Array.from(anchor.querySelectorAll('[data-overlay-part]'), (element) => [
      element.getAttribute('data-overlay-part'),
      /** @type {HTMLElement} */ (element),
    ]),
  );

  return Array.from(panel.querySelectorAll('[data-overlay-part]')).flatMap((element) => {
    const origin = origins.get(element.getAttribute('data-overlay-part'));
    if (!origin) return [];
    const { top, bottom, width } = origin.getBoundingClientRect();
    if (!width || bottom <= 0 || top >= window.innerHeight) return [];
    return [{ origin, destination: /** @type {HTMLElement} */ (element) }];
  });
}

/** @param {{ image: ImageAsset, className: string, unavailableLabel: string }} props */
export function OverlayImage({ image, className, unavailableLabel }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <p className="quest-overlay-unavailable" role="status">
      {unavailableLabel}
    </p>
  ) : (
    <img className={className} data-overlay-part="media" {...image} onError={() => setFailed(true)} />
  );
}

/** @param {SharedPart} part */
function originTransform({ origin, destination }) {
  const start = origin.getBoundingClientRect();
  const end = destination.getBoundingClientRect();
  const currentScale = Number(gsap.getProperty(destination, 'scaleX')) || 1;
  const width = end.width / currentScale;
  const height = end.height / currentScale;
  const scale = width && height ? Math.min(start.width / width, start.height / height) : 1;

  return {
    x: start.left - end.left + Number(gsap.getProperty(destination, 'x')) + (start.width - width * scale) / 2,
    y: start.top - end.top + Number(gsap.getProperty(destination, 'y')) + (start.height - height * scale) / 2,
    scale,
    transformOrigin: '0 0',
  };
}

/** @param {import('react').KeyboardEvent<HTMLDialogElement>} event */
function containTab(event) {
  if (event.key !== 'Tab') return;
  const dialog = event.currentTarget;
  const active = document.activeElement;
  const controls = Array.from(dialog.querySelectorAll('button:not([disabled]), a[href], iframe, video[controls]'));
  const first = /** @type {HTMLElement} */ (controls[0]);
  const last = /** @type {HTMLElement} */ (controls.at(-1));
  const content = /** @type {HTMLElement} */ (dialog.querySelector('.quest-overlay-content'));

  if (first === last && content.scrollHeight > content.clientHeight) {
    event.preventDefault();
    (active === content ? first : content).focus({ preventScroll: true });
  } else if (event.shiftKey ? active === first : active === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus({ preventScroll: true });
  }
}

/**
 * @param {{
 *   source: OverlaySource,
 *   onDismiss: () => void,
 *   title: string,
 *   closeLabel: string,
 *   variant: 'card' | 'image' | 'player',
 *   children: (ready: boolean) => import('react').ReactNode,
 * }} props
 */
export function Overlay({ source, onDismiss, title, closeLabel, variant, children }) {
  const titleId = useId();
  const dialog = useRef(/** @type {HTMLDialogElement | null} */ (null));
  const closeButton = useRef(/** @type {HTMLButtonElement | null} */ (null));
  const animation = useRef(/** @type {gsap.core.Timeline | null} */ (null));
  const parts = useRef(/** @type {SharedPart[]} */ ([]));
  const closing = useRef(false);
  const outsidePress = useRef(false);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.toggleAttribute('data-retain-scrollbar', window.innerWidth > document.documentElement.clientWidth);
    element.showModal();
    closeButton.current?.focus({ preventScroll: true });

    if (window.matchMedia(motionAllowed).matches) {
      const chrome = element.querySelectorAll('[data-overlay-chrome]');
      const matches = sharedParts(source.anchor, element);
      parts.current = matches;
      element.dataset.transitioning = '';
      animation.current = gsap.timeline({
        defaults: { duration: panelDuration, ease: panelEase },
        onComplete: () => {
          if (matches.length)
            gsap.set(
              matches.map(({ destination }) => destination),
              { clearProps: 'transform' },
            );
          delete element.dataset.transitioning;
          setReady(true);
        },
      });
      animation.current.fromTo(chrome, { opacity: 0 }, { opacity: 1 }, 0);
      for (const part of matches) {
        part.origin.dataset.overlayOrigin = '';
        animation.current.fromTo(part.destination, originTransform(part), { x: 0, y: 0, scale: 1 }, 0);
      }
    } else {
      setReady(true);
    }

    return () => {
      animation.current?.kill();
      for (const { origin } of parts.current) delete origin.dataset.overlayOrigin;
      parts.current = [];
      element.close();
    };
  }, [source]);

  function close() {
    const element = dialog.current;
    if (!element || closing.current) return;
    closing.current = true;
    setReady(false);
    animation.current?.kill();

    function finish() {
      for (const { origin } of parts.current) delete origin.dataset.overlayOrigin;
      element?.close();
      source.trigger.focus({ preventScroll: true });
      onDismiss();
    }

    if (!window.matchMedia(motionAllowed).matches) {
      finish();
      return;
    }

    element.dataset.transitioning = '';
    animation.current = gsap.timeline({ defaults: { duration: panelDuration, ease: panelEase }, onComplete: finish });
    animation.current.to(element.querySelectorAll('[data-overlay-chrome]'), { opacity: 0 }, 0);
    for (const part of parts.current) {
      animation.current.to(part.destination, originTransform(part), 0);
    }
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={`quest-overlay quest-overlay-${variant}`}
      aria-labelledby={titleId}
      onKeyDown={containTab}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onPointerDown={(event) => {
        outsidePress.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (outsidePress.current && event.target === event.currentTarget) close();
        outsidePress.current = false;
      }}
    >
      <div className="quest-overlay-shade" data-overlay-chrome />
      <div className="quest-overlay-panel">
        <div className="quest-overlay-background" data-overlay-chrome />
        <header className="quest-overlay-header">
          <h2 id={titleId} data-overlay-part="title">
            {title}
          </h2>
          <button
            className="quest-overlay-close"
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label={closeLabel}
            data-overlay-chrome
          >
            ×
          </button>
        </header>
        <div className="quest-overlay-content" tabIndex={-1}>
          {children(ready)}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
