import { useLanguage } from '../localization/LanguageProvider.jsx';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { rocketFinale } from '../data/rocket-finale.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionAllowed, panelEase } from '../motion.js';

// Seções na ordem em que aparecem na página.
const entries = [
  { id: 'inicio', label: 'Início' },
  { id: 'parte-1', label: 'Parte 1' },
  { id: 'parte-2', label: 'Parte 2' },
  { id: 'parte-3', label: 'Parte 3' },
  { id: 'parte-4', label: 'Parte 4' },
  { id: 'parte-5', label: 'Parte 5' },
  { id: 'parte-6', label: 'Parte 6' },
  ...rocketFinale.map(({ number, label }) => ({ id: `parte-${number}`, label })),
  { id: 'recompensas-quest', label: 'Parte Final' },
  { id: 'creditos', label: 'Créditos' },
];

export function SiteMap() {
  const { t } = useLanguage();
  const [active, setActive] = useState('inicio');
  const nav = useRef(null);
  const tracker = useRef(null);
  const pending = useRef(null);
  const requestUpdate = useRef(null);

  useLayoutEffect(() => {
    const menu = nav.current;
    const marker = tracker.current;
    const dot = menu.querySelector('[data-active] .site-map-dot');
    const page = menu.parentElement;
    const wasTracking = menu.hasAttribute('data-tracking');
    const motion = window.matchMedia(motionAllowed);

    function updateLayout(animate) {
      if (active === 'inicio') {
        delete menu.dataset.tracking;
        if (window.matchMedia('(max-width: 900px)').matches) {
          page.style.setProperty('--home-map-clearance', `${menu.offsetTop + menu.offsetHeight + 20}px`);
        }
        return;
      }

      menu.dataset.tracking = '';
      const menuBounds = menu.getBoundingClientRect();
      const visibleTop = menuBounds.top + menu.clientTop + 8;
      const visibleBottom = visibleTop + menu.clientHeight - 16;
      const activeBounds = dot.getBoundingClientRect();
      menu.scrollTop += Math.min(0, activeBounds.top - visibleTop) + Math.max(0, activeBounds.bottom - visibleBottom);
      const dotBounds = dot.getBoundingClientRect();
      const position = {
        x:
          dotBounds.left -
          menuBounds.left -
          menu.clientLeft +
          menu.scrollLeft +
          (dotBounds.width - marker.offsetWidth) / 2,
        y:
          dotBounds.top -
          menuBounds.top -
          menu.clientTop +
          menu.scrollTop +
          (dotBounds.height - marker.offsetHeight) / 2,
      };
      gsap.killTweensOf(marker);
      if (animate)
        gsap.to(marker, { ...position, duration: 0.32, ease: panelEase, onComplete: () => updateLayout(false) });
      else gsap.set(marker, position);
    }

    const settle = () => updateLayout(false);
    updateLayout(wasTracking && motion.matches);
    const observer = new ResizeObserver(() => {
      if (!gsap.isTweening(marker)) settle();
    });
    observer.observe(menu);
    motion.addEventListener('change', settle);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', settle);
      gsap.killTweensOf(marker);
    };
  }, [active]);

  useEffect(() => {
    const targets = entries.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const page = nav.current.parentElement;
    const motion = window.matchMedia(motionAllowed);
    let highlighted;
    let highlight;
    let reading;
    let frame = 0;

    function clearHighlight() {
      highlight?.kill();
      highlight = null;
      if (!highlighted) return;
      delete highlighted.dataset.chapterArrival;
      highlighted.style.removeProperty('--chapter-arrival');
      highlighted = null;
    }

    function update() {
      const viewport = window.innerHeight;
      const current = targets.findLast((target) => target.getBoundingClientRect().top <= viewport * 0.45);
      if (current && current.id !== reading) {
        reading = current.id;
        setActive(reading);
      }

      const heading = pending.current;
      if (!heading) return;
      const { top } = heading.getBoundingClientRect();
      if (top < 0 || top > viewport * 0.8) return;
      pending.current = null;
      clearHighlight();
      highlighted = heading;
      heading.dataset.chapterArrival = '';
      highlight = motion.matches
        ? gsap.fromTo(
            heading,
            { '--chapter-arrival': 1 },
            { '--chapter-arrival': 0, duration: 1.1, onComplete: clearHighlight },
          )
        : gsap.delayedCall(0.9, clearHighlight);
    }

    const progress = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
    motion.addEventListener('change', clearHighlight);
    requestUpdate.current = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    return () => {
      progress.kill();
      motion.removeEventListener('change', clearHighlight);
      clearHighlight();
      cancelAnimationFrame(frame);
      page.style.removeProperty('--home-map-clearance');
      requestUpdate.current = null;
    };
  }, []);

  function highlightChapter(event, id) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const hash = `#${id}`;
    if (window.location.hash !== hash) window.history.pushState(window.history.state, '', hash);
    const heading = target.querySelector('h1, h2');
    pending.current = heading;
    if (heading && event.detail === 0) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    target.scrollIntoView({ behavior: window.matchMedia(motionAllowed).matches ? 'smooth' : 'instant' });
    requestUpdate.current?.();
  }

  return (
    <nav ref={nav} className="site-map" data-home={active === 'inicio' || undefined} aria-label={t('Mapa do site')}>
      {active === 'inicio' && <span className="site-map-title">{t('Explore o guia')}</span>}
      <ul className="site-map-parts">
        {entries.map((entry, index) => {
          const isActive = active === entry.id;
          return (
            <li key={entry.id} data-active={isActive || undefined}>
              <a
                href={`#${entry.id}`}
                aria-label={t(entry.label)}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => highlightChapter(event, entry.id)}
                data-umami-event="navegar-pelo-mapa"
                data-umami-event-secao={entry.id}
              >
                <span className="site-map-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="site-map-dot" aria-hidden="true" />
                <span className="site-map-label">{t(entry.label)}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <span ref={tracker} className="site-map-tracker" aria-hidden="true" hidden={active === 'inicio'} />
    </nav>
  );
}
