# Giovanni’s Return Quest

**Guia da comunidade para a missão de Giovanni em Johto, no PokeXGames.**

Encontre os dez NPCs, prepare seu time para os duelos e acompanhe cada etapa da missão, das primeiras Strange Balls às recompensas finais. Abra os cards para consultar os Pokémon de cada adversário e copie as coordenadas direto do guia.

[**Abrir o guia**](https://viniciuslinck.github.io/giovanni-return-quest/) · [Ver o trailer oficial](https://www.youtube.com/watch?v=qQC2CGjAbgc) · [Contribuir com o projeto](#como-contribuir)

[![Página inicial do guia no desktop, com a arte do Giovanni, o mapa das etapas e o seletor de idiomas](docs/images/guia-desktop.webp)](https://viniciuslinck.github.io/giovanni-return-quest/)

## O que você encontra no guia

| Etapa                         | O que consultar                                                                              |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| **1 · Duelos iniciais**       | Localização dos dez NPCs, rotas, times e tipos de ataque para recuperar as 30 Strange Balls. |
| **2 · Mt. Silver**            | Entradas das quatro dungeons, tempo, objetivos e adversários de cada duelo final.            |
| **3 · Liga de Johto**         | Ordem dos confrontos e sugestões de Pokémon para enfrentar cada adversário.                  |
| **4 · Rota do Celebi**        | Caminho até o Mt. Quena, os três andares da dungeon e o confronto com Mecha Rhyperior.       |
| **5 · Nave da Equipe Rocket** | Mecânicas da batalha com Mewtwo e como evitar os ataques na arena.                           |
| **6 · Quartel-general**       | Coordenadas, armadilhas e duelos contra Butch, Cassidy, Jessie e James.                      |
| **7 · Dungeons dos clãs**     | Rota pelos Laboratórios dos Megas e marcações em vídeo dos dez clãs.                         |
| **8 · Executivos da Rocket**  | Duelos individuais contra Ariana, Proton, Petrel e Archer.                                   |
| **9 · Giovanni e Mewtwo**     | Duelo no escritório de Giovanni e batalha na arena psíquica.                                 |
| **10 · Mew contra Mewtwo**    | Confronto final de Mew com Mega Mewtwo Y.                                                    |
| **Recompensas finais**        | Prêmios de conclusão, requisitos do desafio Extreme e trocas por Rocket Coins.               |

Os cards da Liga apresentam Domino, Carr, Orm e Sird. No [duelo da Sird](https://viniciuslinck.github.io/giovanni-return-quest/#league-sird), o retrato mostra a personagem recortada sobre o fundo do card.

### Idiomas e versão para celular

O guia está disponível em **Português (Brasil)**, **English**, **Español**, **Polski** e **Tiếng Việt**. Use o seletor no canto superior direito para escolher um idioma. O navegador guarda sua preferência.

<p align="center">
  <img src="docs/images/guia-celular.webp" alt="Versão para celular com as quatro opções de idioma e suas bandeiras" width="320" />
</p>

## Rodar localmente

O projeto é um site estático feito com **React**, **Vite** e **GSAP**. Use o **Node.js 24**, a mesma versão usada nos workflows do GitHub.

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
