import rocketMark from '../../assets/rocket-r.svg';

export function SiteHeader() {
  return (
    <header className="site-header" id="inicio">
      <a className="skip-link" href="#conteudo">
        Ir para o guia
      </a>
      <nav className="site-nav container" aria-label="Navegação principal">
        <a className="mark" href="#inicio" aria-label="Equipe Rocket, início">
          <img src={rocketMark} alt="" width="40" height="40" />
        </a>
        <div className="nav-links">
          <a href="#preparacao">Primeiros passos</a>
          <a href="#recompensas-quest">Recompensas</a>
          <a href="#duelos">NPCs</a>
        </div>
        <div className="nav-parts">
          <a href="#parte-1">Parte 1</a>
          <a href="#parte-2">Parte 2</a>
          <a href="#parte-3">Parte 3</a>
          <a href="#parte-4">Parte 4</a>
          <a href="#parte-5">Parte 5</a>
          <a href="#parte-6">Parte 6</a>
        </div>
      </nav>
    </header>
  );
}
