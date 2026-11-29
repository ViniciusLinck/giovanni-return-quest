import { useLanguage } from '../localization/LanguageProvider.jsx';
import apollo from '../../assets/apollo-hero.png';
import athena from '../../assets/cutouts/athena.png';
import giovanni from '../../assets/cutouts/giovanni.png';
import james from '../../assets/james-hero.png';
import jessie from '../../assets/jessie-hero.png';
import petrel from '../../assets/petrel-hero.png';
import proton from '../../assets/cutouts/proton.png';
import { CardFanCarousel } from './ui/card-fan-carousel.jsx';
import './petrel-cutout.css';

const cards = [
  { imgUrl: jessie, alt: 'Jessie' },
  { imgUrl: petrel, alt: 'Petrel' },
  { imgUrl: athena, alt: 'Athena' },
  { imgUrl: giovanni, alt: 'Giovanni' },
  { imgUrl: apollo, alt: 'Apollo' },
  { imgUrl: proton, alt: 'Proton' },
  { imgUrl: james, alt: 'James' },
];

export function RocketTeam() {
  const { t } = useLanguage();
  return (
    <section className="team-stage" id="equipe" aria-labelledby="equipe-titulo">
      <div className="container">
        <h2 id="equipe-titulo" data-reveal>
          {t('Equipe Rocket')}
        </h2>
        <p className="team-caption">
          {t(
            'Galeria de personagens da Equipe Rocket. Nesta etapa, os duelos são contra os clãs listados em NPCs para duelar.',
          )}
        </p>
        <CardFanCarousel cards={cards} className="rocket-fan" />
      </div>
    </section>
  );
}
