# Implementação de cards expansíveis e visualização de mídia

> Execução com `superpowers:executing-plans` em ciclos de regressão e implementação.

**Objetivo** — Abrir detalhes, ilustrações e vídeos dentro do guia com transições ligadas aos elementos de origem.

**Arquitetura** — Compartilhar um diálogo nativo animado por GSAP entre `ExpandableCard` e `MediaModal`. Integrar os componentes via `QuestArtwork` e `QuestVideoGuide`, com os dados e os rótulos da quest fora da camada genérica.

**Stack** — React 19, Vite, GSAP, CSS, JSDoc e Vitest.

**Design** — [Cards expansíveis e visualização de mídia](../specs/2026-12-05-cards-e-midia-design.md).

## Restrições

- Usar os assets e as informações existentes, com rótulos nos cinco idiomas.
- Manter links, créditos, instruções e interações já disponíveis.
- Adotar o CSS e a infraestrutura atuais. A implementação permanece na cópia de trabalho, sem commits ou publicação.

## Pontos de revisão

- Escape durante a abertura tem de fechar o diálogo e devolver o foco.
- A abertura pela ação textual de vídeo anima a capa, mas devolve o foco à ação textual.
- Um iframe fechado é removido já no início da transição de retorno.
- Arte retrato, player em tela estreita e estado de erro mantêm acesso ao botão de fechar.
- Imagens e rótulos em outros idiomas conservam tamanho, contraste e finalidade dos controles.

## 1. Diálogo e mídia

- [x] Adicionar testes para a capa e a ação acessíveis dos guias, mantendo o HTML inicial livre de iframes. Executar `npm test -- video-guides` e observar a falta dos atributos de diálogo.
- [x] Criar `src/components/ui/overlay.jsx` e `overlay.css` com `useOverlay()` e `Overlay`, usando partes correspondentes `data-overlay-part` para mover capa, imagem e título. Criar `src/components/ui/media-modal.jsx` com a união `image | video | youtube` e migrar `QuestVideoGuide.jsx` do diálogo anterior. Reaproveitar a troca de qualidades da miniatura, `embedUrl`, `watchUrl` e os créditos.
- [x] Executar `npm test -- video-guides` e conferir que os dois controles abrem o mesmo player sob demanda no navegador. Fechar pela área externa, Escape e botão, inclusive durante a abertura.

## 2. Cards e artes

- [x] Adicionar testes em `quest-artwork.test.jsx` para quatro cards de personagens, as ilustrações de New Island e da nave e a permanência das instruções na página. Rodar `npm test -- quest-artwork` e observar os controles ausentes.
- [x] Criar `src/components/ui/expandable-card.jsx` e `src/data/character-cards.js`. Adaptar `QuestArtwork.jsx` e `quest-artwork.css` para os novos componentes e adicionar `src/localization/overlays.js` ao `LanguageProvider.jsx`.
- [x] Executar `npm test -- quest-artwork` e conferir o caminho do teclado, os estados de erro de imagem e o movimento reduzido no navegador.

## 3. Validação final

- [x] Executar `npm run check` e `git diff --check`. Conferir os contratos JSDoc dos novos componentes com o verificador TypeScript disponível para a sessão.
- [x] Testar 360, 390, 768, 1024, 1440 e 1920 px em Chrome. Verificar área de toque, foco, rolagem e restauração, agilidade de abrir e fechar e ausência de sobreposição. Tentar a reprodução real de Hyoo e verificar o link alternativo.
- [x] Revisar as seções modificadas contra os critérios do briefing e registrar resultados e limitações no relatório final.

O checkout do Windows usa CRLF em arquivos existentes. O comando agregado parou na formatação global. A verificação com `--end-of-line auto`, o ESLint, os 51 testes e a compilação de produção rodaram separadamente.
