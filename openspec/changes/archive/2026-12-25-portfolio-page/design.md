# Design

## Context

O repositório está no commit inicial: `README.md` e, nesta change, o OpenSpec. Não há build, nem URL pública. Ver `proposal.md` para o motivo. Os requisitos estão em `specs/pagina-portfolio/spec.md`.

## Goals / Non-Goals

**Goals:**

- Uma coluna, mobile first, legível em 320px e confortável em tela larga.
- Contraste e foco resolvidos na folha de estilo, sem script.
- Três repositórios, cinco experiências e os contatos autorizados, em texto curto.

**Non-Goals:**

- Escolher um domínio próprio ou preencher `og:image`.
- Trazer rua, telefone, WhatsApp, estágios excluídos ou repositórios de curso.
- Adicionar tema escuro, barra lateral de currículo ou o visual antigo de editor.

## Decisions

### Página larga, medida curta só na abertura

A primeira versão usava uma coluna de 40rem, pílulas e uma faixa verde no topo. Lia-se como documento. A tela agora vai até 64rem. O nome ocupa a primeira dobra. A abertura fica em no máximo 34rem. Experiência e formação são linhas: no estreito, papel e data empilham; a partir de 52rem, a data fica à direita do papel. Os três repositórios são cartões. A lista de tecnologias é uma sequência com separador, sem pílula.

Alternativa considerada: manter a coluna de 40rem e só aumentar o título. Foi descartada porque o recrutador ainda veria um texto estilizado.

### Movimento curto

A entrada das seções sobe alguns pixels. O cartão desloca 4px no hover. `@media (prefers-reduced-motion: reduce)` zera `animation`, `transition` e `scroll-behavior`.

Alternativa considerada: animação contínua. Foi descartada para a página continuar sóbria.

### Três cards, um por repositório

`luizalabs-java-challenge`, `desafio-magalu-backend` e `desafio-magalu-frontend` são três itens. A frase de cada um sai do enunciado, sem chamar o item de produto. A URL publicada do front fica no terceiro card, como link extra, e não conta como quarto repositório.

Alternativa considerada: um único card do Magalu com os dois repositórios. Foi descartada porque o pedido fala em exatamente três repositórios, cada um com link e uma frase.

### Cor e tipo

Fundo `#f6f4ef`, cartão `#fffcf8`, texto `#1c1917`, texto secundário `#44403c`, destaque `#1e4d45`. O destaque fica no papel, nos rótulos de seção, nos links e no foco. Não há faixa no topo.

O nome e os títulos usam a pilha editorial do sistema: `Iowan Old Style`, `Palatino Linotype`, Palatino, `Book Antiqua`, Georgia. Navegação, datas e tecnologias usam `Segoe UI`, `Helvetica Neue`, `system-ui`. Nenhuma fonte vem de servidor de terceiros. A escala vai de um rótulo pequeno ao nome em `clamp(3.25rem, 11vw, 6.75rem)`.

O par texto/fundo fica acima de 4.5:1. O título, maior, fica acima de 3:1. O indicador de foco é um contorno de 3px na cor de destaque, com offset. O skip link entra na viewport em `:focus` e em `:focus-visible`.

Alternativa considerada: cinza médio para o texto secundário. Foi descartada pelo risco de cair abaixo de 4.5:1.

### Texto nos JSON de idioma

O dono pediu o texto fora do HTML e um botão português/inglês. Os catálogos são `i18n/pt-BR.json` e `i18n/en.json`. `js/i18n.js` só escolhe um catálogo e preenche a página. Não há chamada a um modelo na hora do clique. O padrão é `pt-BR`. A escolha fica em `localStorage`.

O JSON-LD continua em `script type="application/ld+json"`. O navegador não executa esse tipo. O HTML guarda o português nos nós que o script reescreve, para o título e a abertura existirem antes do fetch.

### URL pública conhecida

`title`, `description` e Open Graph usam o nome e o papel. `og:url` e `link rel="canonical"` são `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`, com barra final. Não há `og:image` nem `base href`. Os assets continuam relativos.

JSON-LD `Person`: `name`, `jobTitle`, `email`, `description` da abertura, `url` `https://github.com/FelipeJhordan`, `sameAs` com GitHub e LinkedIn, `address` só com `addressLocality` Uberaba e `addressRegion` Minas Gerais, e `alumniOf` com as duas escolas. Sem `streetAddress` ou telefone. A `url` da pessoa não vira o host do Pages.

`robots.txt` permite `/` e a linha `Sitemap` é essa URL. O `sitemap.xml` usa o mesmo valor em `<loc>`.

O workflow `.github/workflows/pages.yml` publica a partir de `main`. Ele copia `index.html`, `css/`, `js/`, `i18n/`, `robots.txt`, `sitemap.xml` e `.nojekyll` para `_site`. `openspec/` e `.github/` ficam de fora.

### Arquivos

`index.html` na raiz. CSS em `css/styles.css`. `.nojekyll` vazio, para um Pages futuro não passar a página pelo Jekyll. O README atual permanece.

O skip link aponta para `main id="conteudo"`. A `nav` tem `aria-label="Seções da página"`. Links de navegação e de contato têm área mínima de 24 por 24 pixels. URLs longas quebram com `overflow-wrap: anywhere`. `overflow-x: clip` no `body` evita a barra horizontal.

## Risks / Trade-offs

- [O host do Pages é o projeto no GitHub] → A URL já existe e está no canônico. Um domínio próprio troca `og:url`, o canônico, o sitemap e o `robots.txt` juntos.
- [Contraste do destaque] → O destaque é verde escuro sobre o fundo claro, no texto e no contorno, não um verde claro sobre creme.
- [URL longa no card do Magalu] → `overflow-wrap: anywhere` e alvo com padding.
- [`.nojekyll` não escolhe o host] → Ele só impede o Jekyll de processar a página. Quem publica é o workflow.

## Migration Plan

1. A página entra em `feat/portfolio-i18n`, com pull request para `main`.
2. O merge em `main` dispara o workflow de GitHub Pages.
3. Rollback: reverter o merge. O deploy anterior do Pages permanece até um novo push em `main`.

## Open Questions

Nenhuma. A URL pública é a do GitHub Pages deste repositório.
