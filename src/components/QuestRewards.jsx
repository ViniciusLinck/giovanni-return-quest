import { QuestArtwork } from './QuestArtwork.jsx';
import { useLanguage } from '../localization/LanguageProvider.jsx';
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
import avatarCard from '../../assets/rewards/avatar-card.png';
import experienceIcon from '../../assets/rewards/Exp_icon.png';
import improvedExperienceIcon from '../../assets/rewards/Improved_XP2.png';
import boosterEnergy from '../../assets/rewards/booster-energy.png';
import condensedRedEnergy from '../../assets/rewards/condensed-red-energy.png';
import goldRocketCoin from '../../assets/rewards/gold-rocket-coin.png';
import silverRocketCoin from '../../assets/rewards/silver-rocket-coin.png';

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
    name: 'Avatar Card - Giovanni & Mewtwo',
    icon: avatarCard,
    description: 'Desbloqueia o cartão de avatar de Giovanni e Mewtwo.',
  },
];

const experienceRewards = [
  {
    name: '40 KK de Experiência',
    icon: experienceIcon,
    condition: 'Personagens abaixo do level 600',
  },
  {
    name: '20 KK de Improved XP',
    icon: improvedExperienceIcon,
    condition: 'Personagens a partir do level 600',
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
      <img src={icon} alt="" />
    </span>
  );
}

function RewardTable({ items, exchange = false, label, experience = [] }) {
  const { t } = useLanguage();
  return (
    <div className="reward-table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className="reward-table">
        <thead>
          <tr>
            <th scope="col">{t('Item')}</th>
            <th scope="col">{t('Descrição')}</th>
            {exchange && <th scope="col">{t('Custo')}</th>}
            {exchange && <th scope="col">{t('Limite')}</th>}
          </tr>
        </thead>
        <tbody>
          {items.map(({ name, icon, description, coins, metal, cash, limit }) => (
            <tr key={name}>
              <th scope="row">
                <span className="reward-table-item">
                  <RewardIcon icon={icon} />
                  <span>{t(name)}</span>
                </span>
              </th>
              <td>{description ? t(description) : '—'}</td>
              {exchange && (
                <td>
                  <span className="quest-reward-coins">
                    {coins} {metal} Rocket Coins
                  </span>
                  {cash && <> + {cash}</>}
                </td>
              )}
              {exchange && <td>{limit ? t('{limit} por personagem', { limit }) : t('Sem limite')}</td>}
            </tr>
          ))}
        </tbody>
        {experience.length > 0 && (
          <tfoot>
            {experience.map(({ name, icon, condition }) => (
              <tr key={name}>
                <td colSpan={2}>
                  <span className="reward-experience">
                    <RewardIcon icon={icon} />
                    <strong>{t(name)}</strong>
                    <span>{t(condition)}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tfoot>
        )}
      </table>
    </div>
  );
}

function EarnedRewardGroup({ title, id, items, note, experience }) {
  return (
    <section className="quest-reward-group earned-rewards" aria-labelledby={id}>
      <h3 id={id} className="quest-reward-group-title">
        {title}
      </h3>
      {note && <p className="earned-rewards-note">{note}</p>}
      <RewardTable items={items} label={title} experience={experience} />
    </section>
  );
}

export function QuestRewards() {
  const { t } = useLanguage();
  return (
    <section className="quest-rewards" id="recompensas-quest" aria-labelledby="recompensas-quest-titulo">
      <div className="chapter">
        <div className="chapter-intro quest-art-panel quest-art-rewards" data-reveal>
          <div>
            <p className="chapter-label">{t('Parte final')}</p>
            <h2 id="recompensas-quest-titulo">{t('Recompensas da quest')}</h2>
            <p>{t('Recompensas por concluir a quest e itens disponíveis em troca de Rocket Coins.')}</p>
          </div>
          <QuestArtwork name="megaMewtwo" />
        </div>
        <EarnedRewardGroup
          title={t('Recompensas de conclusão')}
          id="recompensas-conclusao"
          items={completionRewards}
          experience={experienceRewards}
          note={t('A experiência recebida depende do nível do personagem.')}
        />
        <EarnedRewardGroup
          title={t('Recompensas do Extremo')}
          id="recompensas-extremo"
          items={extremeRewards}
          note={t(
            'Conclua todos os desafios na dificuldade Extreme na primeira vez que fizer a quest para receber estas recompensas.',
          )}
        />
        <h3 className="quest-reward-exchange-title" id="trocas-pos-quest">
          {t('Trocas pós-quest')}
        </h3>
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
              <RewardTable
                items={rewards.filter((reward) => reward.metal === metal)}
                label={t('Trocas por {metal} Rocket Coins', { metal })}
                exchange
              />
            </section>
          );
        })}
        <p className="quest-nav-back">
          <a href="#recompensas">{t('Ver recompensas dos duelos iniciais ↑')}</a>
        </p>
      </div>
    </section>
  );
}
