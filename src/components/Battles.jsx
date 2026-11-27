import { npcs } from '../data/npcs.js';

function BattleCard({ npc }) {
  const titleId = `npc-${npc.name.toLowerCase()}`;

  return (
    <article className="battle-card" style={{ '--clan': npc.color }}>
      <h3 id={titleId}>{npc.name}</h3>
      <ul className="route">
        {npc.route.map(({ coordinates, instruction }) => (
          <li key={coordinates}>
            <code>{coordinates}</code>
            {instruction && <p>{instruction}</p>}
          </li>
        ))}
      </ul>
      {npc.screenshot && (
        <a className="route-link" href={npc.screenshot} target="_blank" rel="noreferrer">
          Ver print da rota <span className="sr-only">de {npc.name}</span> ↗
        </a>
      )}
      <table className="team" aria-labelledby={titleId}>
        <thead><tr><th scope="col">Pokémon</th><th scope="col">Tipo de ataque</th></tr></thead>
        <tbody>
          {npc.team.map(([name, type]) => (
            <tr key={name}><th scope="row">{name}</th><td>{type}</td></tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

export function Battles() {
  return (
    <section className="chapter" id="duelos" aria-labelledby="duelos-titulo">
      <div className="chapter-intro">
        <h2 id="duelos-titulo">NPCs para duelar</h2>
        <p>Confira as coordenadas, como chegar e os tipos de ataque dos Pokémon de cada NPC.</p>
      </div>
      <div className="battle-grid">
        {npcs.map((npc) => <BattleCard key={npc.name} npc={npc} />)}
      </div>
      <p className="route-credit">Rotas compartilhadas por @MassRoon.</p>
    </section>
  );
}
