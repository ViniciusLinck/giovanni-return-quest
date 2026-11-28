import { npcs } from '../data/npcs.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardHeader } from './ui/card.jsx';

const clanIcons = import.meta.glob('../../assets/clans/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function BattleCard({ npc }) {
  const clan = npc.name.toLowerCase();
  const titleId = `npc-${clan}`;
  // Nem todo clã tem PNG em assets/clans; sem a guarda, o card renderiza um img sem src.
  const clanIcon = clanIcons[`../../assets/clans/${clan}.png`];

  return (
    <Card className="battle-card" style={{ '--npc-color': npc.color }} aria-labelledby={titleId} data-reveal>
      <CardHeader className="battle-heading">
        {clanIcon && (
          <span className="clan-mark">
            <img src={clanIcon} alt="" width="32" height="32" loading="lazy" />
          </span>
        )}
        <h3 id={titleId}>{npc.name}</h3>
      </CardHeader>
      <CardContent className="battle-body">
        <div className="battle-route">
          <ul className="route">
            {npc.route.map(({ coordinates, instruction }) => (
              <li key={coordinates}>
                <CopyCoordinates coordinates={coordinates} />
                {instruction && <p>{instruction}</p>}
              </li>
            ))}
          </ul>
          {npc.screenshot && (
            <a className="route-link" href={npc.screenshot} target="_blank" rel="noreferrer">
              Ver print da rota <span className="sr-only">de {npc.name}</span> ↗
            </a>
          )}
        </div>
        <table className="team" aria-labelledby={titleId}>
          <thead>
            <tr>
              <th scope="col">Pokémon</th>
              <th scope="col">Tipo de ataque</th>
            </tr>
          </thead>
          <tbody>
            {npc.team.map(([name, type, sprite]) => (
              <tr key={name}>
                <th scope="row">
                  <PokemonEntry name={name} sprite={sprite} />
                </th>
                <td>{type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

export function Battles() {
  return (
    <section className="chapter" id="duelos" aria-labelledby="duelos-titulo">
      <div className="chapter-intro" data-reveal>
        <h2 id="duelos-titulo">NPCs para duelar</h2>
        <p>Confira as coordenadas, como chegar e os tipos de ataque dos Pokémon de cada NPC.</p>
      </div>
      <div className="battle-grid npc-grid">
        {npcs.map((npc) => (
          <BattleCard key={npc.name} npc={npc} />
        ))}
      </div>
      <p className="route-credit">
        Rotas compartilhadas por @MassRoon. Ícones da Wiki PokeXGames:{' '}
        <a href="https://wiki.pokexgames.com/index.php/Pok%C3%A9mon">Pokémon</a>
        {' e '}
        <a href="https://wiki.pokexgames.com/Outland_Main">clãs</a>.
      </p>
    </section>
  );
}
