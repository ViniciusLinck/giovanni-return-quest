import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(CustomEase, ScrollTrigger);

export const panelEase = CustomEase.create('questPanel', '0.15,0.5,0.5,1');
export const panelDuration = 0.3;
export const motionAllowed = '(prefers-reduced-motion: no-preference)';

function animateHeroDepth(hero, frame) {
  const layers = [
    { element: frame.querySelector('img'), depth: -3 },
    { element: frame.querySelector('.hero-layer-person'), depth: 5 },
    { element: frame.querySelector('.hero-layer-desk'), depth: 9 },
  ].map(({ element, depth }) => ({
    depth,
    x: gsap.quickTo(element, 'x', { duration: 0.6, ease: panelEase }),
    y: gsap.quickTo(element, 'y', { duration: 0.6, ease: panelEase }),
  }));

  function moveLayers(x, y) {
    for (const layer of layers) {
      layer.x(x * layer.depth);
      layer.y(y * layer.depth * 0.55);
    }
  }

  function followPointer(event) {
    if (event.pointerType === 'touch') return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    moveLayers(((event.clientX - left) / width) * 2 - 1, ((event.clientY - top) / height) * 2 - 1);
  }

  const reset = () => moveLayers(0, 0);
  hero.addEventListener('pointermove', followPointer);
  hero.addEventListener('pointerleave', reset);
  return () => {
    hero.removeEventListener('pointermove', followPointer);
    hero.removeEventListener('pointerleave', reset);
  };
}

export function animatePage(root) {
  const media = gsap.matchMedia();
  const hero = root.querySelector('.hero');
  const artwork = hero.querySelector('.hero-art-frame');

  media.add(
    motionAllowed,
    () => {
      const select = gsap.utils.selector(root);

      if (!window.location.hash || window.location.hash === '#inicio') {
        gsap
          .timeline({ defaults: { ease: panelEase } })
          .from('.hero-art', { opacity: 0, duration: 1.35 }, 0)
          .from(
            select('.hero-context, .hero h1, .hero-summary, .hero .actions, .hero .fan-note'),
            {
              opacity: 0,
              y: 24,
              duration: 0.7,
              stagger: 0.09,
              clearProps: 'opacity,transform',
            },
            0.12,
          );
      }

      gsap.to(artwork, {
        y: -28,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });

      select('[data-reveal]').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

        gsap.from(element, {
          opacity: 0.68,
          y: 20,
          duration: 0.55,
          ease: panelEase,
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });

      // Itens de resumo entram em cascata em vez do bloco inteiro de uma vez.
      ScrollTrigger.batch('.mission-stats > li', {
        start: 'top 92%',
        once: true,
        onEnter: (items) =>
          gsap.from(items, {
            opacity: 0,
            y: 14,
            duration: 0.5,
            ease: panelEase,
            stagger: 0.08,
            clearProps: 'opacity,transform',
          }),
      });
    },
    root,
  );

  media.add(`(min-width: 901px) and (hover: hover) and (pointer: fine) and ${motionAllowed}`, () =>
    animateHeroDepth(hero, artwork),
  );

  return () => {
    media.revert();
  };
}
