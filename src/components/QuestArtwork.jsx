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

const artwork = {
  celebiResting: { src: celebiResting, width: 239, height: 327 },
  celebiFlying: { src: celebiFlying, width: 600, height: 640 },
  celebiCheckpoint: { src: celebiCheckpoint, width: 360, height: 528 },
  mewtwo: { src: mewtwo, width: 499, height: 640 },
  megaMewtwo: { src: megaMewtwo, width: 389, height: 640 },
  wobbuffet: { src: wobbuffet, width: 228, height: 207 },
  wobbuffetCelebrating: { src: wobbuffetCelebrating, width: 542, height: 640 },
  mewAndMewtwo: {
    src: mewAndMewtwo,
    width: 736,
    height: 1307,
    alt: 'Ilustração de Mew e Mewtwo entre ruínas flutuantes',
  },
  giovanniAndMewtwo: {
    src: giovanniAndMewtwo,
    width: 736,
    height: 1104,
    alt: 'Ilustração de Giovanni e Mewtwo em uma cidade',
  },
};

export function QuestArtwork({ name }) {
  const { t } = useLanguage();
  const { src, width, height, alt = '' } = artwork[name];
  return (
    <img
      className={alt ? 'quest-artwork quest-artwork-scene' : 'quest-artwork'}
      src={src}
      alt={t(alt)}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}
