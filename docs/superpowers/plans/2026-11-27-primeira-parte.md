# Primeira parte da Giovanni’s Return Quest — plano de implementação

> Para execução: usar superpowers:executing-plans e acompanhar as tarefas abaixo.

**Objetivo:** criar um guia responsivo para as dez batalhas e a conclusão da primeira parte da quest.

**Arquitetura:** React e Vite renderizam uma página estática a partir de dados locais dos NPCs. Componentes separam abertura, instruções, batalhas, recompensas e encerramento. Imagens e fontes existentes são preservadas.

**Tecnologias:** React, Vite, JavaScript e CSS.

**Especificação:** `docs/superpowers/specs/2026-11-27-primeira-parte-design.md`.

## Restrições e pontos de atenção

- Texto em português; conteúdo da primeira parte conforme a imagem fornecida pelo usuário.
- O tipo apresentado é o tipo de ataque do Pokémon correspondente; não descrevê-lo como fraqueza.
- Conferir a ordem e grafia dos dados com a imagem original; preservar instruções e links de Raibolt e Naturia, rota de Seavell e localização de Ironhard e Gardestrike.
- Garantir legibilidade em telas estreitas, foco visível, navegação por teclado e movimento reduzido.
- Não inventar detalhes da segunda parte nem introduzir GSAP ou Three.js sem necessidade concreta.

## Arquivos previstos

- `package.json`, `index.html`, `src/main.jsx`: inicialização React/Vite.
- `src/data/npcs.js`: dados dos dez NPCs e seus Pokémon.
- `src/App.jsx` e `src/components/`: seções e cards do guia.
- `src/styles.css`: identidade visual e adaptação responsiva.
- `public/assets/`: cópia dos recursos visuais existentes, preservando os originais até a migração ser verificada.
- `LEIA-ME.md`: comandos de instalação, desenvolvimento e build.

### Tarefa 1: Preparar a aplicação

- [ ] Configurar React e Vite no repositório existente, preservando os arquivos atuais durante a migração.
- [ ] Copiar os recursos locais para `public/assets/` e montar o ponto de entrada React.
- [ ] Instalar dependências e executar o build; confirmar que a aplicação abre localmente.

### Tarefa 2: Estruturar o conteúdo

- [ ] Transcrever em `src/data/npcs.js` os dez NPCs da imagem, com coordenadas, acesso, três Pokémon e tipos de ataque na ordem correspondente.
- [ ] Conferir os dados lado a lado com a imagem; incluir Ironhard e manter os links de prints disponíveis.
- [ ] Criar os componentes das seções e renderizar os cards a partir dos dados, incluindo preparação, recompensas e orientações finais da especificação.

### Tarefa 3: Aplicar a identidade visual

- [ ] Adaptar o visual existente para os componentes React, mantendo personagens, fontes e cores da Equipe Rocket.
- [ ] Ajustar a organização dos cards para celular e desktop, com foco visível e alternativa de movimento reduzido.
- [ ] Conferir que imagens e links carregam e que informações e controles permanecem legíveis em telas estreitas.

### Tarefa 4: Verificar e documentar

- [ ] Executar o build de produção e corrigir erros.
- [ ] Verificar no navegador as seções, os dez NPCs, as coordenadas, os tipos de ataque e os links; conferir uma largura móvel e uma de desktop.
- [ ] Atualizar `LEIA-ME.md` com instruções para instalar, executar e gerar a versão de produção.
- [ ] Revisar o diff e preservar alterações preexistentes do usuário.
