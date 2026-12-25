# Proposal

## Why

O modelo visual escolhido substitui o fundo claro e a cor única de destaque. A página publicada precisa desse visual, com ícones e sombra, sem levar os outros modelos para o repositório.

## What Changes

- `index.html` e `css/styles.css` passam a usar fundo escuro, acento ciano, detalhe magenta, sombra e ícones de traço.
- Os botões da abertura traduzem o rótulo sem apagar o ícone.
- A faixa de tecnologias passa a listar as treze palavras que já estão nos JSON de idioma.
- Os outros modelos locais não entram no git.

## Capabilities

### New Capabilities

- Nenhuma.

### Modified Capabilities

- `pagina-portfolio`: a aparência deixa de ser o fundo claro com uma cor de destaque, e a faixa de tecnologias passa a ter as palavras que a página já mostra.

## Impact

- Substitui o HTML e o CSS publicados. Mantém `js/i18n.js`, os JSON, `robots.txt` e o sitemap.
- Não publica os modelos descartados e não altera o deploy do GitHub Pages nesta change.
