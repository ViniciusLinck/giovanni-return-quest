# Plano da continuação da quest

**Objetivo** — Ligar o duelo de Jessie e James às quatro novas partes do guia e atualizar a composição de New Island.

**Implementação** — React, catálogo de traduções, cards e navegação existentes. Recorte em CSS. [Design](../specs/2026-12-02-continuacao-da-quest-design.md)

## Branch task/continuidade-quest

1. Conferir os VODs do MassRoon nas marcas enviadas e localizar os momentos que tiveram o mesmo horário colado.
2. Escrever teste de navegação que falha se a Parte 6 pular para as recompensas, se faltar algum capítulo ou se o mesmo horário for atribuído a confrontos diferentes.
3. Centralizar as fontes em `src/data/rocket-finale.js` e criar o atalho da Twitch. Registrar as quatro partes em App e SiteMap. Usar os dados confirmados pelos VODs e traduzir o texto nos catálogos.
4. Conferir os spots nas descrições acessíveis. Testar e revisar as seções antes de enviar a branch e mesclá-la à master local.

## Branch task/arte-new-island

1. Escrever teste que verifica o duelo de Mew e Mewtwo dentro do card New Island.
2. Ajustar a apresentação da imagem em `QuestArtwork.jsx` e no CSS, com recortes separados para cada personagem e um texto alternativo localizado.
3. Conferir o resultado contra o fundo do site em desktop e celular. Fazer os commits, enviar a branch e integrá-la à master local.
4. Conferir suíte de testes, lint, build e a posição das duas branches na master.
