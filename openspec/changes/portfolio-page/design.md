# Design

## Context

O repositório partiu do commit inicial: `README.md` e, nesta change, o OpenSpec. Não há build de framework. O host público é `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`. Ver `proposal.md` para o motivo. Os requisitos estão em `specs/pagina-portfolio/spec.md`.

## Goals / Non-Goals

**Goals:**

- Uma coluna, mobile first, legível em 320px e confortável em tela larga.
- Contraste e foco resolvidos na folha de estilo, sem script.
- Três repositórios, cinco experiências e os contatos autorizados, em texto curto.
- Publicar em GitHub Pages no host já definido, sem domínio próprio.

**Non-Goals:**

- Domínio próprio, arquivo `CNAME` e `og:image`.
- Trazer rua, telefone, WhatsApp, estágios excluídos ou repositórios de curso.
- Adicionar tema escuro, barra lateral de currículo ou o visual antigo de editor.
- Fazer merge ou push em `main` só para habilitar Pages.

## Decisions

### Página larga, medida curta só na abertura

A primeira versão usava uma coluna de 40rem, pílulas e uma faixa verde no topo. Lia-se como documento. A tela agora vai até 64rem. O nome ocupa a primeira dobra. A abertura fica em no máximo 34rem. Experiência e formação são linhas: no estreito, papel e data empilham; a partir de 52rem, a data fica à direita do papel. Os três repositórios são cartões. A lista de tecnologias é uma sequência com separador, sem pílula.

Alternativa considerada: manter a coluna de 40rem e só aumentar o título. Foi descartada porque o recrutador ainda veria um texto estilizado.

### Sem movimento

Não há animação nem transição. `@media (prefers-reduced-motion: reduce)` ainda zera `animation`, `transition` e `scroll-behavior`, para o caso de um ajuste futuro.

Alternativa considerada: um fade curto na entrada. Foi descartada porque a spec prefere página sem movimento.

### Três cards, um por repositório

`luizalabs-java-challenge`, `desafio-magalu-backend` e `desafio-magalu-frontend` são três itens. A frase de cada um sai do enunciado, sem chamar o item de produto. A URL publicada do front fica no terceiro card, como link extra, e não conta como quarto repositório.

Alternativa considerada: um único card do Magalu com os dois repositórios. Foi descartada porque o pedido fala em exatamente três repositórios, cada um com link e uma frase.

### Cor e tipo

Fundo `#f6f4ef`, cartão `#fffcf8`, texto `#1c1917`, texto secundário `#44403c`, destaque `#1e4d45`. O destaque fica no papel, nos rótulos de seção, nos links e no foco. Não há faixa no topo.

O nome e os títulos usam a pilha editorial do sistema: `Iowan Old Style`, `Palatino Linotype`, Palatino, `Book Antiqua`, Georgia. Navegação, datas e tecnologias usam `Segoe UI`, `Helvetica Neue`, `system-ui`. Nenhuma fonte vem de servidor de terceiros. A escala vai de um rótulo pequeno ao nome em `clamp(3.25rem, 11vw, 6.75rem)`.

O par texto/fundo fica acima de 4.5:1. O título, maior, fica acima de 3:1. O indicador de foco é um contorno de 3px na cor de destaque, com offset. O skip link entra na viewport em `:focus` e em `:focus-visible`.

Alternativa considerada: cinza médio para o texto secundário. Foi descartada pelo risco de cair abaixo de 4.5:1.

### JSON-LD num script que não executa

O pedido pede página sem JavaScript e, ao mesmo tempo, JSON-LD. O bloco usa `script type="application/ld+json"`. O navegador não executa esse tipo. Não há outro `script`, nem `src`, nem handler de evento.

### SEO no host do GitHub Pages

`title`, `description` e Open Graph usam o nome e o papel. Não há `og:image`. `og:url` e `link rel="canonical"` usam `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`, com a barra final.

JSON-LD `Person`: `name`, `jobTitle`, `email`, `description` da abertura, `url` `https://github.com/FelipeJhordan`, `sameAs` com GitHub e LinkedIn, `address` só com `addressLocality` Uberaba e `addressRegion` Minas Gerais, e `alumniOf` com as duas escolas. Sem `streetAddress` e sem telefone. O host da página não substitui a `url` da pessoa.

`robots.txt` permite `/`. A linha `Sitemap` e o `loc` do sitemap são a mesma URL, com a barra final. Os assets continuam relativos, como `css/styles.css`. Não há `base href`.

### Só o site entra em `_site`

O workflow copia `index.html`, `css/`, `img/` se existir, favicon se existir, `sitemap.xml`, `robots.txt` e `.nojekyll`. O upload usa `include-hidden-files` para o `.nojekyll` não sumir do artefato. `openspec/` e `.github/` ficam de fora. Não há `CNAME`.

Alternativa considerada: publicar a raiz do repositório. Foi descartada porque a change e o workflow iriam para o site público.

### Arquivos

`index.html` na raiz. CSS em `css/styles.css`. `.nojekyll` vazio, para um Pages futuro não passar a página pelo Jekyll. O README atual permanece.

O skip link aponta para `main id="conteudo"`. A `nav` tem `aria-label="Seções da página"`. Links de navegação e de contato têm área mínima de 24 por 24 pixels. URLs longas quebram com `overflow-wrap: anywhere`. `overflow-x: clip` no `body` evita a barra horizontal.

## Risks / Trade-offs

- [A linha `Sitemap` aponta a URL da página, não `sitemap.xml`] → O pedido usa a mesma URL com barra final nos quatro lugares. O arquivo `sitemap.xml` continua no site, com esse `loc`.
- [Contraste do destaque] → O destaque é verde escuro sobre o fundo claro, no texto e no contorno, não um verde claro sobre creme.
- [URL longa no card do Magalu] → `overflow-wrap: anywhere` e alvo com padding.
- [O workflow não está em `main`] → A API de Pages pode recusar `build_type=workflow` até o arquivo existir no branch padrão. Não fazer merge e não enviar commit para `main`. O erro fica no pull request.

## Migration Plan

1. A página entra em `feature/portfolio-page`, com pull request para `develop`.
2. O workflow publica a partir desse branch, de `develop` e de `main`. Não há merge nesta entrega e não há push em `main`.
3. Rollback: fechar o pull request sem merge. `main` não muda.

## Open Questions

Nenhuma. O host público é `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`.
