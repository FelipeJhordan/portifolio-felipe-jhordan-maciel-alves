# Tasks

## 1. Documento e conteúdo

- [x] 1.1 Criar `index.html` com `lang="pt-BR"`, viewport, `title`, `description`, Open Graph e JSON-LD `Person`, e verificar que o único `script` é `application/ld+json`, que não há `og:image` e que `canonical` e `og:url` usam `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`
- [x] 1.2 Marcar skip link para `main`, `header`, `nav` com nome acessível, um `main`, um `footer` e títulos sem nível pulado, e verificar essa ordem no documento
- [x] 1.3 Escrever abertura, cinco experiências, faixa com as nove tecnologias, três repositórios, formação e contatos autorizados, e verificar que rua, telefone e WhatsApp não aparecem

## 2. Estilo

- [x] 2.1 Criar `css/styles.css` mobile first com fundo claro, uma cor de destaque, fonte do sistema, contraste e foco visível, e verificar essas regras no arquivo
- [x] 2.2 Garantir alvo mínimo de 24px, quebra de URL longa, sem rolagem horizontal e com `prefers-reduced-motion`, e verificar as regras no CSS e o `href` relativo da folha

## 3. Publicação estática

- [x] 3.1 Adicionar `robots.txt` com `/` permitido e a linha `Sitemap` na URL pública, `sitemap.xml` com o mesmo `loc` e `.nojekyll`, e verificar o conteúdo dos três arquivos

## 4. Verificação integrada

- [x] 4.1 Rodar `openspec validate portfolio-page` e confirmar que o change passa
- [x] 4.2 Abrir a página em 320px e em largura de desktop e verificar skip link, seções e ausência de rolagem horizontal

## 5. GitHub Pages

- [x] 5.1 Usar `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/` em `canonical`, `og:url`, no `loc` do sitemap e na linha `Sitemap`, com a barra final, e manter os assets em caminho relativo
- [x] 5.2 Adicionar `.github/workflows/pages.yml` que publica só `index.html`, `css/`, `img/` e favicon quando existirem, `sitemap.xml`, `robots.txt` e `.nojekyll` em `_site`, sem `openspec/`, sem `.github/` e sem `CNAME`
- [x] 5.3 Pedir Pages com `build_type=workflow` depois do push. Sem domínio próprio, sem merge e sem push em `main`

## Workflow follow-up

- Não arquivar esta change nesta entrega.
