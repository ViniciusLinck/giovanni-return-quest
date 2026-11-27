const portraits = import.meta.glob('../../assets/*-hero.png', {
  eager: true,
  import: 'default',
});

const lineup = [
  ['Jessie', ''],
  ['Petrel', 'portrait-light'],
  ['Athena', 'portrait-dark'],
  ['Giovanni', 'portrait-boss'],
  ['Apollo', ''],
  ['Proton', 'portrait-light'],
  ['James', ''],
];

export function Hero() {
  return (
    <div className="top">
      <a className="skip-link" href="#conteudo">Ir para o guia</a>
      <nav className="nav" aria-label="Navegação principal">
        <span className="nav-label">Guia da comunidade</span>
        <a className="mark" href="#inicio" aria-label="Equipe Rocket, início">R</a>
        <a className="pill primary" href="#duelos">Ver NPCs ↓</a>
      </nav>
      <header className="hero">
        <p className="eyebrow">PokeXGames · Johto</p>
        <div className="title-frame">
          <h1>Giovanni’s <span>Return Quest</span></h1>
        </div>
        <p className="hero-copy">Encontre os dez NPCs, prepare seu time e recupere as 30 Strange Balls.</p>
        <div className="lineup" role="group" aria-label="Equipe Rocket">
          {lineup.map(([name, variant]) => {
            const portrait = portraits[`../../assets/${name.toLowerCase()}-hero.png`];
            const className = `portrait ${variant}`;

            return name === 'Giovanni' ? (
              <a key={name} className={className} href="#chefao">
                <img src={portrait} alt="" />
                <span>{name}</span>
              </a>
            ) : (
              <figure key={name} className={className}>
                <img src={portrait} alt="" />
                <figcaption><span>{name}</span></figcaption>
              </figure>
            );
          })}
        </div>
        <div className="hero-links">
          <a className="pill primary" href="#preparacao">Começar a quest ↓</a>
          <a className="pill" href="https://www.youtube.com/watch?v=qQC2CGjAbgc" target="_blank" rel="noreferrer">
            Trailer oficial ↗
          </a>
        </div>
      </header>
    </div>
  );
}
