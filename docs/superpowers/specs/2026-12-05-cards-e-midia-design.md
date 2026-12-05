# Cards expansíveis e visualização de mídia

O guia ganha acesso à arte e ao contexto dos personagens sem tirar o leitor da etapa que está consultando. A transição começa no elemento acionado e retorna à mesma posição ao fechar.

## Abordagens avaliadas

- Instalar os exemplos oficiais traria padrões de Next.js, Tailwind e Motion a um projeto de React, Vite, CSS e GSAP.
- Aplicar apenas transições CSS de opacidade simplificaria a abertura, mas perderia o vínculo visual entre a miniatura e o overlay.
- Reutilizar GSAP e o diálogo nativo permite animar posição e escala da mesma arte e do título. A escolha aproveita a stack e os tokens do guia e usa as referências como base de interação.

## Onde aplicar

- **Cards expansíveis** nas artes de Celebi na dungeon, Mewtwo na nave, Wobbuffet no quartel-general e Mega Mewtwo Y nas recompensas. Os detalhes reúnem informações já documentadas nas etapas relacionadas.
- **Visualização de imagens** nas ilustrações contextuais de New Island, de Celebi nas outras etapas, de Giovanni com Mewtwo e nas artes do quartel-general. A composição recortada de New Island abre a ilustração original inteira.
- **Visualização de vídeo** nos cards do Hyoo que já usam `QuestVideoGuide`, com as miniaturas e alternativas de acesso atuais. O elemento de reprodução só existe enquanto aberto. A interface também aceita vídeo HTML5 para futuras fontes do guia.

Coordenadas, objetivos, times e mecânicas necessários à progressão seguem no fluxo normal do guia. Os links do Lightshot abrem páginas externas. Elementos decorativos, retratos da Liga e os controles do carrossel da Equipe Rocket preservam suas interações atuais.

## Comportamento

Um diálogo nativo reutilizável gerencia o plano superior, o foco, o clique fora, Escape, a rolagem interna e a restauração do ponto de leitura. A animação usa os limites dos elementos correspondentes dentro do disparador e do painel, com escala proporcional e alternativa imediata para movimento reduzido. Cada painel tem nome acessível e botão de fechar visível. Os rótulos novos integram o catálogo nos cinco idiomas. O código segue JSX com contratos em JSDoc, incluindo a união de imagem, vídeo HTML5 e YouTube.

## Referências

- [Expandable Cards Standard e Grid](https://ui.aceternity.com/components/expandable-card) e [condições dos componentes gratuitos](https://ui.aceternity.com/blog/ui-libraries-for-claude-code).
- [Media Modal](https://www.ui-layouts.com/blog/animated-image-video-modal-react) e [licença MIT do repositório](https://github.com/ui-layouts/uilayouts/blob/main/LICENSE).
