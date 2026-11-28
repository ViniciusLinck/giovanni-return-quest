import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import apollo from '../../assets/apollo-hero.png';
import athena from '../../assets/cutouts/athena.png';
import james from '../../assets/james-hero.png';
import jessie from '../../assets/jessie-hero.png';
import petrel from '../../assets/petrel-hero.png';
import proton from '../../assets/cutouts/proton.png';
import './petrel-cutout.css';
import { motionAllowed, panelDuration, panelEase } from '../motion.js';

const team = [
  ['Jessie', jessie],
  ['Petrel', petrel],
  ['Athena', athena],
  ['Apollo', apollo],
  ['Proton', proton],
  ['James', james],
];

export function RocketTeam() {
  const [active, setActive] = useState(3);
  const stage = useRef(null);
  const [activeName] = team[active];

  function selectByOffset(offset) {
    setActive((index) => (index + offset + team.length) % team.length);
  }

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      gsap.fromTo(stage.current.querySelector('[data-featured] .team-portrait'), {
        opacity: 0.35,
        y: 12,
      }, {
        opacity: 1,
        y: 0,
        duration: panelDuration,
        ease: panelEase,
        clearProps: 'opacity,transform',
      });
    });
    return () => media.revert();
  }, [active]);

  return (
    <section className="team-stage" id="equipe" aria-labelledby="equipe-titulo">
      <div className="container">
        <h2 id="equipe-titulo" data-reveal>Equipe Rocket</h2>
        <div className="rocket-carousel" ref={stage} data-reveal>
          <div className="rocket-team" aria-hidden="true">
            {[-1, 0, 1].map((offset) => {
              const [name, image] = team[(active + offset + team.length) % team.length];
              return (
                <figure key={name} data-featured={offset === 0 ? '' : undefined}>
                  <div className="team-portrait">
                    <img className={name === 'Petrel' ? 'petrel-cutout' : undefined} src={image} alt="" loading="lazy" />
                  </div>
                </figure>
              );
            })}
          </div>
          <button className="carousel-arrow carousel-prev" type="button" aria-label="Personagem anterior" onClick={() => selectByOffset(-1)}>←</button>
          <button className="carousel-arrow carousel-next" type="button" aria-label="Próximo personagem" onClick={() => selectByOffset(1)}>→</button>
          <p className="carousel-current" aria-live="polite">{activeName}</p>
        </div>
        <div className="carousel-choices" role="group" aria-label="Escolher personagem">
          {team.map(([name], index) => (
            <button className="carousel-choice" key={name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
