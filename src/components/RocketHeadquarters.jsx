import { hyooVideos } from '../data/video-guides.js';
import { HyooVideoCard } from './QuestVideoGuide.jsx';
import { QuestArtwork } from './QuestArtwork.jsx';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { TwitchVodCard } from './TwitchVodCard.jsx';
import { jessieJamesVod } from '../data/rocket-finale.js';
import { headquartersTeams } from '../data/rocket-headquarters.js';
import { CopyCoordinates } from './CopyCoordinates.jsx';
import { PokemonEntry } from './PokemonEntry.jsx';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card.jsx';
import './headquarters-duel.css';

function TeamRoster({ team }) {
  return (
    <ul className="dungeon-pokemon">
      {team.map((pokemon, index) => (
        <li key={index}>
          <PokemonEntry name={pokemon} />
        </li>
      ))}
    </ul>
  );
}

function HeadquartersDuel({ id, title, artwork, rosters, vod, children }) {
  const { t } = useLanguage();
  const titleId = `${id}-titulo`;

  return (
    <Card className="headquarters-duel" id={id} aria-labelledby={titleId} data-reveal>
      <CardHeader className="quest-art-panel">
        <div>
          <h3 id={titleId}>{t(title)}</h3>
          {children}
        </div>
        {artwork}
      </CardHeader>
      <CardContent className="battle-grid">
        {rosters.map(({ name, team, artwork: rosterArtwork }) => (
          <div key={name}>
            <div className="headquarters-roster-heading">
              <h4>{name}</h4>
              {rosterArtwork && <QuestArtwork name={rosterArtwork} />}
            </div>
            <TeamRoster team={team} />
          </div>
        ))}
      </CardContent>
      {vod && (
        <CardFooter>
          <TwitchVodCard vod={vod} />
        </CardFooter>
      )}
    </Card>
  );
}

export function RocketHeadquarters() {
  const { t } = useLanguage();
  return (
    <section className="dungeon-stage" id="parte-6" aria-labelledby="parte-6-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">{t('Parte 6 da quest')}</p>
          <h2 id="parte-6-titulo">{t('Quartel-General da Equipe Rocket')}</h2>
          <p>{t('Entre pelo bueiro de Olivine e vista a roupa Rocket que você recebeu na Radio Tower.')}</p>
        </div>
        <HyooVideoCard videoId={hyooVideos.headquarters} title="Percurso pelo quartel-general" />

        <div className="dungeon-brief" data-reveal>
          <h3>{t('Entrada e preparação')}</h3>
          <ul>
            <li>{t.rich('Entre no bueiro e voe até {0}.', <CopyCoordinates coordinates="2568, 30338, 9" />)}</li>
            <li>
              {t.rich('A dungeon dura {0}. Leve speedsters variados.', <strong>{t('1 hora e 10 minutos')}</strong>)}
            </li>
            <li>
              <strong>{t('Não é permitido colocar Device dentro da dungeon.')}</strong>
            </li>
          </ul>
        </div>

        <div className="dungeon-brief" id="primeira-fase" data-reveal>
          <h3>{t('Primeira fase')}</h3>
          <ul>
            <li>{t('Evite os Rockets, as câmeras e as armadilhas que explodem no piso.')}</li>
            <li>{t('Pisar na marcação vermelha te devolve ao início. O cronômetro continua correndo.')}</li>
            <li>
              {t(
                'A explosão de Electrode tira metade da sua vida e derrota seu Pokémon na hora. Sua vida não regenera dentro da dungeon.',
              )}
            </li>
          </ul>
          <ol>
            <li>
              {t.rich(
                'Siga para o sul e interaja com o Rocket em {0}.',
                <CopyCoordinates coordinates="8047, 29464, 6" />,
              )}
            </li>
            <li>
              {t.rich(
                'Vá até {0} para duelar contra Butch e Cassidy. Use speedsters, como na Rocket Hideout.',
                <CopyCoordinates coordinates="8064, 29452, 6" />,
              )}
            </li>
          </ol>
        </div>
        <HeadquartersDuel
          id="duelo-butch-cassidy"
          title="Enfrente Butch e Cassidy"
          artwork={<QuestArtwork name="butchAndCassidy" />}
          rosters={[
            { name: 'Butch', team: headquartersTeams.butch },
            { name: 'Cassidy', team: headquartersTeams.cassidy },
          ]}
        />

        <div className="dungeon-finish" data-reveal>
          <h3>{t('Pegue o pé de cabra')}</h3>
          <ol>
            <li>
              {t.rich(
                'Após vencer o duelo, pegue o pé de cabra em {0}.',
                <CopyCoordinates coordinates="8059, 29457, 6" />,
              )}
            </li>
            <li>
              {t.rich(
                'Volte ao Rocket com quem você interagiu e use o pé de cabra nele em {0}.',
                <CopyCoordinates coordinates="8040, 29459, 6" />,
              )}
            </li>
            <li>{t('Siga pela passagem à direita para ver a interação com o mapa.')}</li>
          </ol>
        </div>

        <div className="dungeon-finish" id="segunda-fase" data-reveal>
          <h3>{t('Segunda fase')}</h3>
          <ul className="quest-rules quest-boss-rules">
            <li>{t('Se uma câmera te pegar, você fica com 50% de vida.')}</li>
            <li>
              {t(
                'Ser pego por um NPC ativa um duelo de três Pokémon no próprio local. Evite os dois NPCs ou derrote quem você ativar.',
              )}
            </li>
            <li>
              {t.rich(
                'Os NPCs ficam em {0} e {1}.',
                <CopyCoordinates coordinates="8116, 29452, 6" />,
                <CopyCoordinates coordinates="8133, 29452, 6" />,
              )}
            </li>
          </ul>
          <ol>
            <li>
              {t.rich(
                'Entre na sala com a chave e pegue o Card em cima da mesa em {0}.',
                <CopyCoordinates coordinates="8127, 29458, 6" />,
              )}
            </li>
            <li>
              {t.rich(
                'Fale com o Chef Roux em {0}. Jessie, James e Meowth aparecerão.',
                <CopyCoordinates coordinates="8197, 29437, 6" />,
              )}
            </li>
          </ol>
        </div>

        <HeadquartersDuel
          id="duelo-jessie-james"
          title="Enfrente Jessie e James"
          vod={jessieJamesVod}
          artwork={
            <div className="headquarters-duel-portraits">
              <QuestArtwork name="jessie" />
              <QuestArtwork name="james" />
            </div>
          }
          rosters={[
            { name: 'Jessie', team: headquartersTeams.jessie, artwork: 'wobbuffet' },
            { name: 'James', team: headquartersTeams.james },
          ]}
        >
          <p>
            {t(
              'Depois da cena com Chef Roux, siga Jessie e James até o refeitório. Use as ilhas de comida como pontos seguros.',
            )}
          </p>
        </HeadquartersDuel>
        <div className="dungeon-finish quest-art-panel" data-reveal>
          <div>
            <h3>{t('Recompensa')}</h3>
            <p className="quest-card-detail">{t('Após vencer, você recebe os cards de Jessie e James.')}</p>
            <a className="pill pill-dark quest-next" href="#parte-7">
              {t('Avançar para a parte {number}', { number: 7 })}
            </a>
          </div>
          <QuestArtwork name="wobbuffetCelebrating" />
        </div>
      </div>
    </section>
  );
}
