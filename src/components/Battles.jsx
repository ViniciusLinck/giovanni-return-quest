import { npcs } from '../data/npcs.js';

const sprites = import.meta.glob('../../assets/pokemon/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function BattleCard({ npc }) {
  const titleId = `npc-${npc.name.toLowerCase()}`;

  return (
    <article className="battle-card" style={{ '--npc-color': npc.color }} data-reveal>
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
          {npc.team.map(([name, type, sprite]) => (
            <tr key={name}>
              <th scope="row">
                <span className="pokemon-entry">
                  <img src={sprites[`../../assets/pokemon/${sprite}.png`]} alt="" width="38" height="36" loading="lazy" />
                  <span>{name}</span>
                </span>
              </th>
              <td>{type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

export function Battles() {
  return (
    <section className="chapter" id="duelos" aria-labelledby="duelos-titulo">
      <div className="chapter-intro" data-reveal>
        <h2 id="duelos-titulo">NPCs para duelar</h2>
        <p>Confira as coordenadas, como chegar e os tipos de ataque dos Pokémon de cada NPC.</p>
      </div>
      <div className="battle-grid">
        {npcs.map((npc) => <BattleCard key={npc.name} npc={npc} />)}
      </div>
      <p className="route-credit">
        Rotas compartilhadas por @MassRoon. Ícones da{' '}
        <a href="https://wiki.pokexgames.com/index.php/Pok%C3%A9mon">Wiki PokeXGames</a>.
      </p>
    </section>
  );
}
