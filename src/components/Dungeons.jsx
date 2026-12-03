import { useLanguage } from '../localization/LanguageProvider.jsx';
import { Fragment } from 'react';
import { dungeons, meteorCave } from '../data/dungeons.js';
import { dungeonVideos } from '../data/video-guides.js';
import { QuestVideoGuide } from './QuestVideoGuide.jsx';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { formatMinutes } from '../lib/format.js';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';

function PokemonList({ names }) {
  return (
    <ul className="dungeon-pokemon">
      {names.map((name, index) => (
        <li key={index}>
          <PokemonEntry name={name} />
        </li>
      ))}
    </ul>
  );
}

function DungeonLocation({ entrance, coordinates }) {
  const { t } = useLanguage();
  return (
    <div className="dungeon-location">
      <PokemonEntry name={entrance} />
      <div className="dungeon-address">
        <span>{t('Mt. Silver 150+')}</span>
        <CopyCoordinates coordinates={coordinates} />
      </div>
    </div>
  );
}

function Speedsters({ options }) {
  const { t } = useLanguage();
  return (
    <div className="dungeon-speedsters">
      <strong>{t('Opções de speedster')}</strong>
      <ul>
        {options.map(({ team, note }) => (
          <li key={team.join('-')}>
            {team.map((name, index) => (
              <Fragment key={name}>
                {index > 0 && <span>+</span>}
                <PokemonEntry name={name} />
              </Fragment>
            ))}
            {note && <span className="dungeon-note">({t(note)})</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DungeonCard({ dungeon }) {
  const { t } = useLanguage();
  const {
    id,
    name,
    entrance,
    coordinates,
    minutes,
    defeats,
    speedsters,
    tip,
    encounters,
    boss,
    bossTeam,
    unconfirmedSlots,
  } = dungeon;

  return (
    <Card className="dungeon-card" aria-labelledby={id} data-reveal>
      {dungeonVideos[id] && (
        <QuestVideoGuide
          guide={dungeonVideos[id]}
          title={name}
          titleId={id}
          category="Dungeon"
          description="Veja o percurso completo da dungeon."
          dungeon
        />
      )}
      <CardHeader>
        {!dungeonVideos[id] && <h3 id={id}>{name}</h3>}
        <DungeonLocation entrance={entrance} coordinates={coordinates} />
      </CardHeader>
      <CardContent>
        <dl className="dungeon-stats">
          <div>
            <dt>{t('Tempo')}</dt>
            <dd>{formatMinutes(minutes)}</dd>
          </div>
          <div>
            <dt>{t('Pokémon a derrotar')}</dt>
            <dd>{defeats}</dd>
          </div>
          <div>
            <dt>{t('NPC final')}</dt>
            <dd>{boss}</dd>
          </div>
        </dl>
        <Speedsters options={speedsters} />
        {tip && <p className="dungeon-note">{t(tip)}</p>}
      </CardContent>
      <CardFooter>
        <details className="dungeon-details">
          <summary>{t('Ver Pokémon e duelo final')}</summary>
          <div className="dungeon-teams">
            <div>
              <h4>{t('Pokémon encontrados')}</h4>
              <PokemonList names={encounters} />
            </div>
            <div>
              <h4>{t('Time de {boss}', { boss })}</h4>
              <PokemonList names={bossTeam} />
              {unconfirmedSlots && (
                <p className="dungeon-note">
                  {t('{count} Pokémon ainda não identificados.', { count: unconfirmedSlots })}
                </p>
              )}
            </div>
          </div>
        </details>
      </CardFooter>
    </Card>
  );
}

export function Dungeons() {
  const { t } = useLanguage();
  return (
    <section className="dungeon-stage" id="parte-2" aria-labelledby="parte-2-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">{t('Parte 2 da quest')}</p>
          <h2 id="parte-2-titulo">{t('Dungeons do Mt. Silver')}</h2>
          <p>
            {t(
              'Fale com Silver na entrada do Mt. Silver. Complete as quatro dungeons indicadas abaixo e encontre-o na Meteor Cave.',
            )}
          </p>
        </div>
        <div className="dungeon-brief" data-reveal>
          <h3>{t('Antes de entrar')}</h3>
          <ul>
            <li>{t('Leve um Pokémon tanque para atrair os inimigos e se posicionar.')}</li>
            <li>
              {t(
                'As dungeons podem ser acessadas pelo Mt. Silver 150+ ou 250+. As coordenadas abaixo são do acesso 150+.',
              )}
            </li>
            <li>{t('Todos os personagens têm a mesma velocidade dentro das dungeons.')}</li>
            <li>{t('Há um checkpoint ao chegar ao duelo final.')}</li>
            <li>
              {t('Cada dungeon rende 3KK de XP. Você não perde XP nem Bless e pode tentar quantas vezes precisar.')}
            </li>
          </ul>
        </div>
        <div className="battle-grid">
          {dungeons.map((dungeon) => (
            <DungeonCard key={dungeon.id} dungeon={dungeon} />
          ))}
        </div>
        <section className="dungeon-finish" id="meteor-cave" aria-labelledby="meteor-cave-titulo" data-reveal>
          <h3 id="meteor-cave-titulo">{meteorCave.name}</h3>
          <DungeonLocation entrance={meteorCave.entrance} coordinates={meteorCave.coordinates} />
          <ol>
            <li>{t('Depois de completar as quatro dungeons, encontre Silver na Meteor Cave e fale com ele.')}</li>
            <li>
              {t('Após a cena, teletransporte-se para Goldenrod e fale com Looker no segundo andar da delegacia.')}
            </li>
          </ol>
          <a className="pill pill-dark quest-next" href="#parte-3">
            {t('Ver a Parte 3')}
          </a>
        </section>
      </div>
    </section>
  );
}
