# Design

## Context

A change `portfolio-page` está arquivada e a spec principal descreve a página clara. O modelo escolhido já existe como HTML e CSS locais. Os outros cinco modelos são descartados e não entram no repositório. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Publicar o visual escuro com ciano, magenta, sombra e ícones na raiz do site.
- Manter skip link, landmarks, contraste, foco, movimento reduzido e os fatos autorizados.
- Traduzir os rótulos dos dois botões da abertura sem apagar o SVG.

**Non-Goals:**

- Versionar os modelos descartados.
- Trocar o deploy do GitHub Pages ou fazer merge do pull request.
- Copiar nome, foto ou texto das páginas usadas como referência visual.

## Decisions

### Ícone fora do nó traduzido

`js/i18n.js` grava o texto com `textContent`. Um SVG dentro do `h2` ou do link de contato some na troca de idioma. O selo da seção é irmão do título. O ícone do contato nasce na máscara CSS do link que o script cria. O rótulo do botão da abertura fica num `span` com `data-i18n`.

Alternativa considerada: colocar o SVG dentro do título. Foi descartada porque a troca para inglês apaga o desenho.

### Sombra no contorno, texto claro no parágrafo

O ciano e o magenta marcam nome, selo, chip e borda. O parágrafo usa a cor clara sobre o fundo escuro, para o texto longo continuar acima de 4.5:1. A sombra não anima.

Alternativa considerada: pintar o parágrafo de ciano. Foi descartada pelo contraste e pela leitura.

### Um footer depois do main

A spec pede um `footer`. A nota final sai da seção de contato e vira o conteúdo desse landmark, na mesma largura da página.
