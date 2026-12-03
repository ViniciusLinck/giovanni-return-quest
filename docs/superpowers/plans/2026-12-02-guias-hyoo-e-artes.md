# Implementação dos guias do Hyoo e novas artes

**Objetivo** — Incorporar os cinco vídeos nas etapas correspondentes e usar as nove artes fornecidas na sequência narrativa do guia.

**Arquitetura** — React e Vite com dados JSDoc, diálogo nativo e catálogos de tradução. Reutilizar Card, estilos de ação e entradas em cena existentes.

**Design** — [Guias do Hyoo e novas artes](../specs/2026-12-02-guias-hyoo-e-artes-design.md)

## Vídeos em `task/guias-hyoo`

- [ ] Criar regressão de renderização em `src/components/video-guides.test.jsx` para as cinco capas nas etapas corretas, ausência de iframe inicial e origem dos spots.
- [ ] Confirmar a falha inicial e preencher `src/data/video-guides.js` com os cinco IDs, coordenadas verificadas e construtores de URL.
- [ ] Implementar `QuestVideoGuide.jsx` e seu CSS, integrar em Battles e Dungeons e creditar Hyoo no App e README.
- [ ] Traduzir a interface em quatro idiomas e validar em navegador o foco dos dois acionadores, Escape, desmontagem do player, proporções, alternativas externas e falha das capas.
- [ ] Rodar formatador, lint, testes e build. Fazer os commits, enviar a branch e integrá-la à master local.

## Artes em `task/artes-da-quest`

- [ ] Criar regressão de renderização dos nove assets com lazy loading.
- [ ] Manter os originais e preparar sete recortes WebP separados em `assets/cutouts`. Conferir no fundo escuro do site e preservar as duas composições com cenário.
- [ ] Implementar `QuestArtwork.jsx` e seu CSS. Inserir as artes em CelebiQuest, RocketAirship, RocketHeadquarters e QuestRewards.
- [ ] Conferir as partes alteradas em desktop, notebook, tablet e celular. Rodar lint, testes e build.
- [ ] Fazer os commits, enviar a branch e integrá-la à master local. Conferir as duas integrações.
