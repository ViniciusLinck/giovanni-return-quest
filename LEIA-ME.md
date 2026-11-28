# Giovanni’s Return Quest

Guia da comunidade para as duas primeiras partes da quest no PokeXGames. A página reúne os dez duelos, as recompensas e as quatro dungeons do Mt. Silver.

## Abrir a página

Instale o Node.js 22.12 ou mais recente. Na pasta do projeto, rode:

```sh
npm ci
npm run dev
```

Abra o endereço que o Vite exibir no terminal. Para parar o servidor, pressione `Ctrl+C`.

## Gerar a versão de produção

```sh
npm run build
npm run preview
```

O build fica na pasta `dist/`. O segundo comando serve essa versão para conferência local.

## Editar o guia

- Edite `src/data/npcs.js` para atualizar coordenadas, instruções de acesso, Pokémon ou tipos de ataque.
- Edite `src/data/dungeons.js` para atualizar as entradas, os objetivos e os times dos duelos finais da Parte 2.
- As imagens e fontes ficam na pasta `assets/`.
- Os ícones usados nos duelos ficam em `assets/pokemon/` e vieram da [Wiki PokeXGames](https://wiki.pokexgames.com/index.php/Pok%C3%A9mon), incluindo o [ícone de Mega Houndoom](https://wiki.pokexgames.com/index.php/Mega_Houndoom).
- Os cards de NPCs e dungeons usam uma adaptação em CSS do [Card do shadcn, listado no 21st.dev](https://21st.dev/@shadcn/components/card).
- Os links dos prints e do trailer levam ao Lightshot e ao YouTube.
