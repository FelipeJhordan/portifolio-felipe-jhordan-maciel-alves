# Proposal

## Why

O repositório público só tem um README. Felipe Jhordan precisa de uma página única, sóbria e legível no celular, com os fatos que podem ser publicados e sem os dados do currículo que devem ficar fora da web.

## What Changes

- Nova página estática em HTML e CSS, sem framework, mobile first a partir de 320px. O texto visível fica em `i18n/pt-BR.json` e `i18n/en.json`. O único script executável é `js/i18n.js`, que troca o idioma. O padrão é português (`pt-BR`).
- Arquivos de publicação: `index.html`, `css/styles.css`, `js/i18n.js`, `i18n/pt-BR.json`, `i18n/en.json`, `robots.txt`, `sitemap.xml` e `.nojekyll`.
- Acessibilidade e SEO mínimos: skip link, landmarks, hierarquia de títulos, foco visível, contraste, alvos de toque, viewport, `prefers-reduced-motion`, title, description, Open Graph e JSON-LD `Person`.
- Conteúdo limitado aos fatos autorizados: apresentação, cinco experiências, três repositórios, formação, e-mail, LinkedIn e GitHub.
- Fora da página: endereço de rua, telefone, WhatsApp e `og:image`. A URL pública é `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`.

## Capabilities

### New Capabilities

- `pagina-portfolio`: Página pública de uma tela com conteúdo autorizado, acessibilidade, SEO e arquivos estáticos de publicação.

### Modified Capabilities

- Nenhuma. O repositório ainda não tem specs de comportamento.

## Impact

- Arquivos novos na raiz e em `css/`. Nenhuma dependência de build, API ou framework.
- O site é publicado por GitHub Actions a partir de `main`. `robots.txt` e o sitemap usam a URL do Pages. JSON-LD usa `https://github.com/FelipeJhordan` como `url` da pessoa.
- Sem alteração de comportamento em `main` até o merge do pull request.
