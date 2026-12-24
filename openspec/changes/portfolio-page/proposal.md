# Proposal

## Why

O repositório público só tem um README. Felipe Jhordan precisa de uma página única, sóbria e legível no celular, com os fatos que podem ser publicados e sem os dados do currículo que devem ficar fora da web.

## What Changes

- Nova página estática em HTML e CSS, sem framework e sem JavaScript, em português (`pt-BR`), mobile first a partir de 320px.
- Arquivos de publicação: `index.html`, `css/styles.css`, `robots.txt`, `sitemap.xml` e `.nojekyll`.
- Host público: `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`. Essa URL, com a barra final, é o canônico, `og:url`, o `loc` do sitemap e a linha `Sitemap`.
- Workflow `.github/workflows/pages.yml` publica só esses arquivos em `_site`. Sem domínio próprio e sem `CNAME`.
- Acessibilidade e SEO mínimos: skip link, landmarks, hierarquia de títulos, foco visível, contraste, alvos de toque, viewport, `prefers-reduced-motion`, title, description, Open Graph e JSON-LD `Person`.
- Conteúdo limitado aos fatos autorizados: apresentação, cinco experiências, três repositórios, formação, e-mail, LinkedIn e GitHub.
- Fora da página: endereço de rua, telefone, WhatsApp e `og:image`. Sem domínio próprio e sem `CNAME`.

## Capabilities

### New Capabilities

- `pagina-portfolio`: Página pública de uma tela com conteúdo autorizado, acessibilidade, SEO e arquivos estáticos de publicação.

### Modified Capabilities

- Nenhuma. O repositório ainda não tem specs de comportamento.

## Impact

- Arquivos novos na raiz, em `css/` e em `.github/workflows/pages.yml`. Nenhuma dependência de framework.
- O host público é `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`. JSON-LD continua com `https://github.com/FelipeJhordan` como `url` da pessoa.
- Sem alteração de comportamento em `main` até o merge do pull request em `develop`. O workflow pode rodar no branch da feature. Não há push em `main` nesta entrega.
