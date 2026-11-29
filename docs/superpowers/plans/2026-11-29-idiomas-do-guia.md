# Plano de implementação dos idiomas do guia

> Usar `superpowers:executing-plans` e `superpowers:test-driven-development` para executar as etapas abaixo.

**Objetivo** — Oferecer o guia em português do Brasil, inglês, espanhol e polonês.

**Arquitetura** — Um contexto React expõe o idioma e a tradução das mensagens. Catálogos locais cobrem o conteúdo sem dependência externa.

**Design** — `docs/superpowers/specs/2026-11-29-idiomas-do-guia-design.md`

## Etapas

- [x] Adicionar testes para primeira visita, idioma inválido, leitura e gravação com armazenamento indisponível e seletor com os quatro idiomas.
- [x] Implementar o contexto, o seletor e a atualização de `html.lang`, título e descrição.
- [x] Testar texto localizado em cada parte e recompensas. Verificar coordenadas, identificadores e destinos dos links.
- [x] Traduzir componentes e dados do guia, incluindo textos dinâmicos, rótulos acessíveis e descrições de recompensas.
- [x] Rodar `npm run check` e verificar a troca de idioma, a persistência e a posição do seletor em desktop e celular no navegador.
