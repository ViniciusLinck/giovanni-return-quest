# Plano para a abertura, a nave e o mapa de capítulos

> Fluxo Superpowers com testes de regressão e revisão das três entregas.

**Objetivo** — Aprofundar a abertura do Giovanni, mostrar a faixa segura na nave e facilitar a navegação pelo guia.

**Arquitetura** — A abertura reaproveita a mesma ilustração em planos mascarados no CSS, com movimento discreto em GSAP. O mapa usa a posição de leitura para atualizar o indicador e destaca o título ao navegar. A Parte 5 carrega a cena Three.js apenas ao abrir a demonstração.

## Entregas

1. Em `RocketAirship.jsx`, inserir **Ver o vento na arena**. A cena ortográfica mostra as duas bordas de vento e a faixa central, em escala ilustrativa. Incluir esquema acessível para movimento reduzido e falhas de WebGL. Testar a presença do controle e verificar abertura, fechamento e repetição no navegador.
2. Em `Hero.jsx`, `motion.js` e `styles.css`, usar o JPG do escritório para os planos do fundo, de Giovanni e da mesa. Validar a separação visual em desktop, o enquadramento em celular e português com movimento reduzido.
3. Em `SiteMap.jsx` e nos estilos do mapa, mover o marcador em GSAP e destacar a seção alcançada pelos links. Reservar o espaço do mapa na abertura móvel a partir de sua altura renderizada. Testar a largura de 390 px, a navegação por teclado e os links diretos em 1920 px.

## Validação conjunta

- Rodar a formatação, o lint, os testes e o build. Confirmar que Three.js fica num módulo carregado após a interação com a arena.
- Conferir a abertura e a Parte 5 no Chrome em tela móvel e desktop. Verificar que os links e as instruções continuam acessíveis e que as animações respeitam `prefers-reduced-motion`.
