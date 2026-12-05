# Giovanni’s Return Quest

**Guia da comunidade para a missão de Giovanni em Johto, no PokeXGames.**

Consulte as rotas, os times adversários e as mecânicas da missão enquanto joga, das primeiras Strange Balls às recompensas finais.

[**Abrir o guia**](https://viniciuslinck.github.io/giovanni-return-quest/) · [Ver o trailer oficial](https://www.youtube.com/watch?v=qQC2CGjAbgc) · [Contribuir com o projeto](#como-contribuir)

[![Página inicial do guia no desktop, com a arte do Giovanni, o mapa das etapas e o seletor de idiomas](docs/images/guia-desktop.webp)](https://viniciuslinck.github.io/giovanni-return-quest/)

## Como usar o guia

- Use o mapa da abertura para pular à etapa que você está jogando. O indicador acompanha a seção em leitura.
- Abra os cards dos clãs para ver o time adversário, os tipos de ataque e a rota. Use **Copiar** para levar as coordenadas ao jogo.
- Assista aos guias do **Hyoo** dentro da página. Os cards do **MassRoon** abrem a Twitch no horário marcado para cada laboratório ou duelo.

## O que você encontra no guia

| Etapa                                                                                          | O que consultar                                                                                               |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [1 · Duelos iniciais](https://viniciuslinck.github.io/giovanni-return-quest/#parte-1)          | Localização dos dez NPCs, times, rotas e tipos de ataque para recuperar as 30 Strange Balls.                  |
| [2 · Mt. Silver](https://viniciuslinck.github.io/giovanni-return-quest/#parte-2)               | Entradas, tempo, objetivos e duelos finais das quatro dungeons, além do reencontro com Silver na Meteor Cave. |
| [3 · Liga de Johto](https://viniciuslinck.github.io/giovanni-return-quest/#parte-3)            | Ordem dos duelos contra Domino, Carr, Orm e Sird, sugestões de Pokémon e recompensas da Liga.                 |
| [4 · Rota do Celebi](https://viniciuslinck.github.io/giovanni-return-quest/#parte-4)           | Caminho até o Mt. Quena, os três andares da dungeon e a batalha contra Mecha Rhyperior.                       |
| [5 · Nave da Equipe Rocket](https://viniciuslinck.github.io/giovanni-return-quest/#parte-5)    | Mecânicas da batalha com Mewtwo e demonstração da faixa segura na arena.                                      |
| [6 · Quartel-general](https://viniciuslinck.github.io/giovanni-return-quest/#parte-6)          | Coordenadas, armadilhas e duelos contra Butch, Cassidy, Jessie e James.                                       |
| [7 · Dungeons dos clãs](https://viniciuslinck.github.io/giovanni-return-quest/#parte-7)        | Percurso pelos Laboratórios dos Megas e VODs com o ícone, a cor e o horário de cada clã.                      |
| [8 · Executivos da Rocket](https://viniciuslinck.github.io/giovanni-return-quest/#parte-8)     | Duelos individuais contra Ariana, Proton, Petrel e Archer.                                                    |
| [9 · Giovanni e Mewtwo](https://viniciuslinck.github.io/giovanni-return-quest/#parte-9)        | Duelo no escritório de Giovanni e batalha na arena psíquica.                                                  |
| [10 · Mew contra Mewtwo](https://viniciuslinck.github.io/giovanni-return-quest/#parte-10)      | Confronto final de Mew com Mega Mewtwo Y.                                                                     |
| [Recompensas finais](https://viniciuslinck.github.io/giovanni-return-quest/#recompensas-quest) | Prêmios de conclusão, requisitos do desafio Extreme e trocas por Rocket Coins.                                |

### Vento na arena da nave

Na Parte 5, abra **Ver o vento na arena** para identificar as duas faixas expostas ao vento e a faixa central segura. A cena 3D é carregada sob demanda. O esquema estático também está disponível quando o navegador usa movimento reduzido ou está sem WebGL. [Abrir a demonstração](https://viniciuslinck.github.io/giovanni-return-quest/#nave-mecanicas)

[![Esquema isométrico da arena da nave, com as faixas de vento nas bordas e a faixa central segura destacada](docs/images/vento-na-arena.webp)](https://viniciuslinck.github.io/giovanni-return-quest/#nave-mecanicas)

### Idiomas e versão para celular

O guia está disponível em **Português (Brasil)**, **English**, **Español**, **Polski** e **Tiếng Việt**. Use o seletor no canto superior direito para escolher um idioma. O navegador guarda sua preferência.

<p align="center">
  <img src="docs/images/guia-celular.webp" alt="Abertura no celular, com o seletor de idiomas, o mapa de capítulos e o botão Começar a quest" width="320" />
</p>

## Rodar localmente

O projeto é um site estático feito com **React** e **Vite**. O **GSAP** cuida das transições, do indicador de capítulos e do movimento da abertura. O **Three.js** renderiza a demonstração da nave. Use o **Node.js 24**, a mesma versão usada nos workflows do GitHub.

```sh
git clone https://github.com/ViniciusLinck/giovanni-return-quest.git
cd giovanni-return-quest
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para rodar a verificação de formatação, lint, testes e build, use `npm run check`.

```sh
npm run build
npm run preview
```

O build fica em `dist/`. O workflow de publicação usa esse diretório para enviar o site ao GitHub Pages após atualizações na branch `master`. [Workflow de publicação](.github/workflows/pages.yml)

## Como contribuir

Encontrou uma coordenada incorreta, um time diferente ou um trecho que pode ficar mais claro? [Abra uma issue](https://github.com/ViniciusLinck/giovanni-return-quest/issues/new) com a etapa, o trecho e, se possível, um print ou uma referência. Para propor uma alteração no código, envie um pull request após rodar `npm run check`.

| Onde editar                              | Conteúdo                                                                            |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| [`src/App.jsx`](src/App.jsx)             | Ordem das seções, preparação, recompensas iniciais e créditos.                      |
| [`src/data/`](src/data/)                 | Dados de NPCs, dungeons, duelos da Liga, rota do Celebi e times do quartel-general. |
| [`src/components/`](src/components/)     | Seções do guia, navegação, cards e controles interativos.                           |
| [`src/localization/`](src/localization/) | Catálogos de tradução usados pelo seletor de idioma.                                |
| [`assets/`](assets/)                     | Imagens, sprites, bandeiras e fontes.                                               |

Nos catálogos, cada texto em português identifica suas versões em inglês, espanhol, polonês e vietnamita, nessa ordem. Ao editar um texto em português, atualize a chave no catálogo correspondente e revise as quatro versões. Preserve nomes de itens, coordenadas e marcadores como `{0}` e `{coordinates}`.

## Créditos

- **Vinícius Linck** — criação, desenvolvimento e manutenção do guia. [GitHub](https://github.com/ViniciusLinck)
- **Thiago Ferreira** — experiência do usuário, design e refinamento visual. [GitHub](https://github.com/thiagoferreiradev)
- **Hyoo** — obrigado pelos guias em vídeo, pelas coordenadas da Murky Cave e por divulgar o projeto. [Twitch](https://www.twitch.tv/hyoogplays) · [YouTube](https://www.youtube.com/@HyooOficial) · [Kick](https://kick.com/hyoostream)
- **@MassRoon** — rotas e gravações do quartel-general e dos confrontos finais. [Twitch](https://www.twitch.tv/massroon) · [Kick](https://kick.com/massroon)

A ilustração original da Sird é de Ken Sugimori, com aprimoramento de Fleckaben e Hi-Res Pokémon.

Os ícones e sprites vêm da [Wiki PokeXGames](https://wiki.pokexgames.com/index.php/Pok%C3%A9mon), do [Pokémon Showdown](https://play.pokemonshowdown.com/sprites/gen5-shiny/) e da [PokéAPI](https://github.com/PokeAPI/sprites). Os cards foram adaptados do [Card do shadcn](https://21st.dev/@shadcn/components/card).

Este é um projeto independente feito por fãs de PokeXGames.
