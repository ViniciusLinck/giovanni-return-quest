import butchAndCassidy from '../../assets/cutouts/butch-cassidy.webp';
import jessie from '../../assets/jessie-hero.png';
import james from '../../assets/james-hero.png';
import celebiResting from '../../assets/cutouts/celebi-01.webp';
import celebiFlying from '../../assets/cutouts/celebi-02.webp';
import celebiCheckpoint from '../../assets/cutouts/celebi-03.webp';
import mewtwo from '../../assets/cutouts/mewtwo.webp';
import megaMewtwo from '../../assets/cutouts/mega-mewtwo-y.webp';
import wobbuffet from '../../assets/cutouts/wobbuffet-01.webp';
import wobbuffetCelebrating from '../../assets/cutouts/wobbuffet-02.webp';
import mewAndMewtwo from '../../assets/mew-mewtwo.webp';
import giovanniAndMewtwo from '../../assets/giovanni-mewtwo.webp';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import './quest-artwork.css';
import './quest-art-duel.css';

const artwork = {
  butchAndCassidy: { src: butchAndCassidy, width: 596, height: 720, alt: 'Butch e Cassidy' },
  jessie: { src: jessie, width: 236, height: 500, alt: 'Jessie' },
  james: { src: james, width: 1025, height: 1211, alt: 'James' },
  celebiResting: { src: celebiResting, width: 239, height: 327, alt: 'Celebi descansando' },
  celebiFlying: { src: celebiFlying, width: 600, height: 640, alt: 'Celebi' },
  celebiCheckpoint: { src: celebiCheckpoint, width: 360, height: 528, alt: 'Celebi no checkpoint' },
  mewtwo: { src: mewtwo, width: 499, height: 640, alt: 'Mewtwo' },
  megaMewtwo: { src: megaMewtwo, width: 389, height: 640, alt: 'Mega Mewtwo Y' },
  wobbuffet: { src: wobbuffet, width: 228, height: 207, alt: 'Wobbuffet' },
  wobbuffetCelebrating: { src: wobbuffetCelebrating, width: 542, height: 640, alt: 'Wobbuffet' },
  mewAndMewtwo: { src: mewAndMewtwo, width: 736, height: 1307, alt: 'Mew e Mewtwo frente a frente' },
  giovanniAndMewtwo: {
    src: giovanniAndMewtwo,
    width: 736,
    height: 1104,
    alt: 'Ilustração de Giovanni e Mewtwo em uma cidade',
    scene: true,
  },
};

export function QuestArtwork({ name }) {
  const { t } = useLanguage();
  const { scene, alt, ...asset } = artwork[name];
  if (name === 'mewAndMewtwo') {
    return (
      <div className="quest-art-duel" role="img" aria-label={t(alt)}>
        <img className="quest-art-duel-mew" {...asset} alt="" loading="lazy" decoding="async" />
        <img className="quest-art-duel-mewtwo" {...asset} alt="" loading="lazy" decoding="async" />
      </div>
    );
  }

  return (
    <img
      className={scene ? 'quest-artwork quest-artwork-scene' : 'quest-artwork'}
      {...asset}
      alt={t(alt)}
      loading="lazy"
      decoding="async"
    />
  );
}
