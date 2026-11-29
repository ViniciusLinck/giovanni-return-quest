import { useLanguage } from '../localization/LanguageProvider.jsx';
const sprites = import.meta.glob('../../assets/pokemon/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function spriteName(name) {
  return name.toLowerCase().replace(/[’']/g, '').replaceAll(' ', '-');
}

export function PokemonEntry({ name, sprite = spriteName(name) }) {
  const { t } = useLanguage();
  const icon = sprites[`../../assets/pokemon/${sprite}.png`];
  return (
    <span className="pokemon-entry">
      {icon && <img src={icon} alt="" width="38" height="36" loading="lazy" />}
      <span>{t(name)}</span>
    </span>
  );
}
