import moneySuitcase from '../../assets/rewards/money-suitcase.png';
import dice from '../../assets/rewards/dice.png';
import teleportUpgrade from '../../assets/rewards/teleport-upgrade.png';
import wingUpgrade from '../../assets/rewards/wing-upgrade.png';
import pokedex from '../../assets/rewards/pokedex.png';
import tmCollection from '../../assets/rewards/tm-collection.png';
import rocketBackpack from '../../assets/rewards/rocket-backpack.png';
import statue from '../../assets/rewards/statue.png';
import premierBall from '../../assets/rewards/premier-ball.png';
import backgroundPack from '../../assets/rewards/background-pack.png';
import rocketOutfit from '../../assets/rewards/rocket-outfit.png';
import experience from '../../assets/rewards/experience.png';
import avatarCard from '../../assets/rewards/avatar-card.png';
import boosterEnergy from '../../assets/rewards/booster-energy.png';
import condensedRedEnergy from '../../assets/rewards/condensed-red-energy.png';
import goldRocketCoin from '../../assets/rewards/gold-rocket-coin.png';
import silverRocketCoin from '../../assets/rewards/silver-rocket-coin.png';
import rocketMark from '../../assets/rocket-r.svg';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';

const rewards = [
  {
    name: 'Team Rocket Suitcase',
    icon: moneySuitcase,
    coins: 500,
    metal: 'Gold',
    cash: '50 KK',
    limit: 3,
    description: 'Contém uma Mega Stone que concede um Pokémon T1H da função Velocista.',
  },
  {
    name: 'Condensed Red Energy',
    icon: condensedRedEnergy,
    coins: 50,
    metal: 'Gold',
    description: 'Recupera 40 de Energia Vermelha.',
  },
  {
    name: 'Loaded Dice',
    icon: dice,
    coins: 400,
    metal: 'Silver',
    cash: '50 KK',
    limit: 1,
    description: 'Aumenta em 20% a chance de encontrar itens raros em Mystery Dungeons.',
  },
  {
    name: 'Booster Energy',
    icon: boosterEnergy,
    coins: 200,
    metal: 'Silver',
    cash: '20 KK',
    limit: 1,
    description: 'Dispositivo da Equipe Rocket que aumenta o boost de um Pokémon de +70 para +80.',
  },
  {
    name: 'Y-Teleport Upgrade (Tier 7)',
    icon: teleportUpgrade,
    coins: 200,
    metal: 'Silver',
    cash: '5 KK',
    description: 'Evolui o Y-Teleport do Tier 6 para o Tier 7.',
  },
  {
    name: 'Y-Wing Upgrade (Tier 7)',
    icon: wingUpgrade,
    coins: 200,
    metal: 'Silver',
    cash: '5 KK',
    description: 'Evolui o Y-Wing do Tier 6 para o Tier 7.',
  },
];

const completionRewards = [
  {
    name: 'Police Rotom Phone',
    icon: pokedex,
    description:
      'Contém gravações policiais da investigação do caso Giovanni e permite refazer os desafios da investigação.',
  },
  {
    name: 'Police Prize Box',
    icon: tmCollection,
    description: 'Contém uma coleção de TMs da função Causador de Dano Explosivo.',
  },
  {
    name: 'Team Rocket Survival Backpack',
    icon: rocketBackpack,
    description: 'Uma mochila usada por Giovanni durante sua longa ausência.',
  },
  { name: 'Rocket Boss Statue', icon: statue, description: 'Uma estátua em nome do jogador que completou a quest.' },
  {
    name: 'Premier Ball Charm',
    icon: premierBall,
    description:
      'Aumenta em 10% a chance de captura ao usar uma Premier Ball e desbloqueia um novo efeito de captura para ela.',
  },
  { name: 'Mewtwo’s Psychic Terrain Background Card', icon: backgroundPack },
  { name: 'Traje Team Rocket Boss', icon: rocketOutfit },
  { name: '100 Gold Rocket Coins', icon: goldRocketCoin, description: 'Use para trocar por recompensas pós-quest.' },
  {
    name: '40 KK de experiência azul',
    icon: experience,
    description: 'Experiência para personagens abaixo do level 600.',
  },
  {
    name: '20 KK de experiência vermelha',
    icon: experience,
    description: 'Experiência para personagens a partir do level 600.',
  },
  {
    name: 'Avatar Card - Giovanni & Mewtwo',
    icon: avatarCard,
    description: 'Desbloqueia o cartão de avatar de Giovanni e Mewtwo.',
  },
];

const extremeRewards = [
  { name: 'Giovanni’s Room Background Card', icon: backgroundPack },
  {
    name: '100 Silver Rocket Coins',
    icon: silverRocketCoin,
    description: 'Use para trocar por recompensas pós-quest.',
  },
  { name: '50 Gold Rocket Coins', icon: goldRocketCoin, description: 'Use para trocar por recompensas pós-quest.' },
  {
    name: 'Avatar Card - Giovanni & Mewtwo',
    icon: avatarCard,
    description: 'Desbloqueia o cartão de avatar de Giovanni e Mewtwo.',
  },
];

function RewardIcon({ icon }) {
  return (
    <span className="quest-reward-icon" aria-hidden="true">
      <img src={icon} alt="" width="32" height="32" />
    </span>
  );
}

function EarnedRewardGroup({ title, id, items, note }) {
  return (
    <section className="quest-reward-group earned-rewards" aria-labelledby={id}>
      <h3 id={id} className="quest-reward-group-title">
        {title}
      </h3>
      {note && <p className="earned-rewards-note">{note}</p>}
      <div className="quest-rewards-grid">
        {items.map(({ name, icon, description }) => (
          <Card key={name} className="quest-reward-card earned-reward-card" data-reveal>
            <CardHeader>
              <RewardIcon icon={icon} />
              <h4>{name}</h4>
            </CardHeader>
            {description && (
              <CardContent>
                <p>{description}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

function RewardCard({ reward }) {
  const { name, icon, coins, metal, cash, limit, description } = reward;

  return (
    <Card className="quest-reward-card" data-reveal>
      <CardHeader>
        <RewardIcon icon={icon} />
        <h4>{name}</h4>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
      <CardFooter>
        <dl className="quest-reward-details">
          <div>
            <dt>Custo</dt>
            <dd className="quest-reward-coins">
              {coins} {metal} Rocket Coins
            </dd>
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
            <p>Confira as recompensas da quest e os itens que você pode resgatar com Rocket Coins.</p>
          </div>
          <img className="quest-rewards-mark" src={rocketMark} width="104" height="104" alt="" />
        </div>
        <EarnedRewardGroup
          title="Recompensas de conclusão"
          id="recompensas-conclusao"
          items={completionRewards}
          note="A experiência recebida depende do nível do personagem."
        />
        <EarnedRewardGroup
          title="Recompensas do Extremo"
          id="recompensas-extremo"
          items={extremeRewards}
          note="Recompensas indicadas para a dificuldade Extremo."
        />
        <h3 className="quest-reward-exchange-title">Trocas pós-quest</h3>
        {['Gold', 'Silver'].map((metal) => {
          const groupId = `recompensas-${metal.toLowerCase()}`;
          return (
            <section key={metal} className="quest-reward-group" data-metal={metal} aria-labelledby={groupId}>
              <h3 id={groupId} className="quest-reward-group-title">
                <img
                  className="quest-coin"
                  src={metal === 'Gold' ? goldRocketCoin : silverRocketCoin}
                  alt=""
                  width="24"
                  height="24"
                />
                {metal} Rocket Coins
              </h3>
              <div className="quest-rewards-grid">
                {rewards
                  .filter((reward) => reward.metal === metal)
                  .map((reward) => (
                    <RewardCard key={reward.name} reward={reward} />
                  ))}
              </div>
            </section>
          );
        })}
        <p className="route-credit">
          Ícones da <a href="https://wiki.pokexgames.com/P%C3%A1gina_principal">PokeXWiki</a>. Alguns são ilustrativos.
          {' · '}
          <a href="#recompensas">Ver recompensas dos duelos iniciais ↑</a>
        </p>
      </div>
    </section>
  );
}
