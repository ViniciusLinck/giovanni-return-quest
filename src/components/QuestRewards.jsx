import rocketMark from '../../assets/rocket-r.svg';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';

const rewards = [
  { name: 'Team Rocket Suitcase', icon: '💼', coins: 500, metal: 'Gold', cash: '50 KK', limit: 3,
    description: 'Contém uma Mega Stone que concede um Pokémon T1H da função Velocista.' },
  { name: 'Condensed Red Energy', icon: '🔋', coins: 50, metal: 'Gold',
    description: 'Recupera 40 de Energia Vermelha.' },
  { name: 'Loaded Dice', icon: '🎲', coins: 400, metal: 'Silver', cash: '50 KK', limit: 1,
    description: 'Aumenta em 20% a chance de encontrar itens raros em Mystery Dungeons.' },
  { name: 'Booster Energy', icon: '⚡', coins: 200, metal: 'Silver', cash: '20 KK', limit: 1,
    description: 'Dispositivo da Equipe Rocket que aumenta o boost de um Pokémon de +70 para +80.' },
  { name: 'Y-Teleport Upgrade (Tier 7)', icon: '🌀', coins: 200, metal: 'Silver', cash: '5 KK',
    description: 'Evolui o Y-Teleport do Tier 6 para o Tier 7.' },
  { name: 'Y-Wing Upgrade (Tier 7)', icon: '🪽', coins: 200, metal: 'Silver', cash: '5 KK',
    description: 'Evolui o Y-Wing do Tier 6 para o Tier 7.' },
];

function RewardCard({ reward }) {
  const { name, icon, coins, metal, cash, limit, description } = reward;

  return (
    <Card className="quest-reward-card" data-reveal>
      <CardHeader>
        <span className="quest-reward-icon" aria-hidden="true">{icon}</span>
        <h4>{name}</h4>
      </CardHeader>
      <CardContent><p>{description}</p></CardContent>
      <CardFooter>
        <dl className="quest-reward-details">
          <div>
            <dt>Custo</dt>
            <dd className="quest-reward-coins">{coins} {metal} Rocket Coins</dd>
            {cash && <dd>+ {cash}</dd>}
          </div>
          <div>
            <dt>Limite</dt>
            <dd>{limit ? `${limit} por personagem` : 'Sem limite'}</dd>
          </div>
        </dl>
      </CardFooter>
    </Card>
  );
}

export function QuestRewards() {
  return (
    <section className="quest-rewards" id="recompensas-quest" aria-labelledby="recompensas-quest-titulo">
      <div className="chapter">
        <div className="quest-rewards-banner" data-reveal>
          <div>
            <h2 id="recompensas-quest-titulo">Recompensas da quest</h2>
            <p>Use as Rocket Coins que você ganhou na quest para resgatar estes itens.</p>
          </div>
          <img className="quest-rewards-mark" src={rocketMark} width="104" height="104" alt="" />
        </div>
        {['Gold', 'Silver'].map((metal) => {
          const groupId = `recompensas-${metal.toLowerCase()}`;
          return (
            <section key={metal} className="quest-reward-group" data-metal={metal} aria-labelledby={groupId}>
              <h3 id={groupId} className="quest-reward-group-title">
                <span className="quest-coin" aria-hidden="true">R</span>
                {metal} Rocket Coins
              </h3>
              <div className="quest-rewards-grid">
                {rewards.filter((reward) => reward.metal === metal).map((reward) => (
                  <RewardCard key={reward.name} reward={reward} />
                ))}
              </div>
            </section>
          );
        })}
        <p className="route-credit"><a href="#recompensas">Ver recompensas dos duelos iniciais ↑</a></p>
      </div>
    </section>
  );
}
