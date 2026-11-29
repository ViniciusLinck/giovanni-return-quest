import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(CustomEase, ScrollTrigger);

export const panelEase = CustomEase.create('questPanel', '0.15,0.5,0.5,1');
export const panelDuration = 0.3;
export const motionAllowed = '(prefers-reduced-motion: no-preference)';

export function animatePage(root) {
  const media = gsap.matchMedia();

  media.add(
    motionAllowed,
    () => {
      const select = gsap.utils.selector(root);
      const hero = root.querySelector('.hero');
      const artwork = root.querySelector('.hero-art img');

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
        y: -44,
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

  return () => {
    media.revert();
  };
}
