# Giovanni’s Return Quest

Extraia o ZIP e abra a pasta que contém `index.html`.

## Abrir a página

Com Python instalado, abra o terminal nessa pasta e rode:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Depois, abra [a prévia local](http://127.0.0.1:8000/) no navegador. Para parar o servidor, pressione `Ctrl+C` no terminal.

## Editar o guia

- As rotas estão em `index.html`, dentro da seção `id="duelos"`. Cada clã tem um bloco `clan-tile` com seu ícone, sua cor, as coordenadas e as observações.
- A abertura e o rodapé usam as imagens da pasta `assets`. As fontes também estão nessa pasta.
- Os ícones dos clãs vêm da wiki da PokeXGames. Os links dos prints abrem o Lightshot e o trailer abre o YouTube. Esses recursos usam internet.
