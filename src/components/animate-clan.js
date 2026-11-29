/** Anima um painel de clã e preserva a interação nativa de details sem movimento. */
export function animateClan(details, gsap, refresh) {
  const summary = details.querySelector('summary');
  const body = details.querySelector('.battle-body');
  let expanded = details.open;
  let animation;

  function toggle(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (!animation) expanded = details.open;
    expanded = !expanded;
    animation?.kill();
    const startHeight = details.open ? body.getBoundingClientRect().height : 0;
    details.open = true;
    gsap.set(body, { overflow: 'hidden', height: startHeight });
    animation = gsap.to(body, {
      height: expanded ? 'auto' : 0,
      opacity: expanded ? 1 : 0,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: () => {
        details.open = expanded;
        gsap.set(body, { clearProps: 'height,overflow,opacity' });
        animation = null;
        refresh();
      },
    });
  }

  summary.addEventListener('click', toggle);
  return () => {
    summary.removeEventListener('click', toggle);
    animation?.kill();
    gsap.set(body, { clearProps: 'height,overflow,opacity' });
  };
}
