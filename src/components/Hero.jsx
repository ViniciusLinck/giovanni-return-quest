const portraits = import.meta.glob('../../assets/*-hero.png', {
  eager: true,
  import: 'default',
});

function portraitFor(name) {
  return portraits[`../../assets/${name.toLowerCase()}-hero.png`];
}

function RocketPanel({ side, names }) {
  return (
    <div className={`rocket-panel rocket-panel--${side}`}>
      {names.map((name) => (
        <figure className="operative" key={name}>
          <img src={portraitFor(name)} alt="" />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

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
        <div className="rocket-stage" role="group" aria-label="Equipe Rocket">
          <RocketPanel side="left" names={['Jessie', 'Petrel', 'Athena']} />
          <a className="rocket-panel rocket-boss" href="#chefao">
            <img src={portraitFor('Giovanni')} alt="" fetchPriority="high" />
            <span>Giovanni</span>
          </a>
          <RocketPanel side="right" names={['Apollo', 'Proton', 'James']} />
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
