const clanIcons = import.meta.glob('../../assets/clans/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

export function ClanMark({ name, fallback }) {
  const icon = name && clanIcons[`../../assets/clans/${name.toLowerCase()}.png`];
  if (!icon && !fallback) return null;

  return (
    <span className="clan-mark" aria-hidden="true">
      {icon ? <img src={icon} alt="" width="32" height="32" loading="lazy" /> : fallback}
    </span>
  );
}
