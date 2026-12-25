# pagina-portfolio Specification

## Purpose

A página pública apresenta Felipe Jhordan em uma única tela estática, só com os fatos autorizados e com o mínimo de acesso e de busca.

## Requirements

### Requirement: Página estática
A página SHALL ser HTML e CSS, sem framework. O texto visível SHALL ficar em `i18n/pt-BR.json` e `i18n/en.json`. O único script executável SHALL ser `js/i18n.js`. O JSON-LD SHALL continuar em `script` com `type="application/ld+json"`. Os caminhos de asset SHALL ser relativos.

#### Scenario: Documento sem framework
- **WHEN** o visitante abre `index.html`
- **THEN** não há framework
- **AND** o script executável é só `js/i18n.js`
- **AND** existe um `script` com `type="application/ld+json"`
- **AND** a folha de estilo e os JSON de idioma são referenciados por caminho relativo

### Requirement: Idioma
O documento SHALL abrir em `pt-BR`. Um controle SHALL trocar o texto visível para inglês e de volta para português, e SHALL atualizar `lang`.

#### Scenario: Idioma inicial
- **WHEN** o visitante abre a página sem uma escolha guardada
- **THEN** `html` tem `lang` igual a `pt-BR` e o texto visível está em português

#### Scenario: Troca para inglês
- **WHEN** o visitante aciona o controle de inglês
- **THEN** o texto visível passa a ser o de `i18n/en.json`
- **AND** `html` tem `lang` igual a `en`

### Requirement: Largura mínima
A página SHALL ser legível a partir de 320px, sem rolagem horizontal.

#### Scenario: Viewport de 320px
- **WHEN** a largura visível é 320px
- **THEN** o conteúdo cabe nessa largura e não exige rolagem horizontal

### Requirement: Aparência néon
A página SHALL usar fundo escuro, acento ciano, detalhe magenta, sombra nas superfícies de destaque, a pilha de fontes do sistema e texto de corpo em cor clara.

#### Scenario: Visual da página
- **WHEN** a página é renderizada
- **THEN** o fundo é escuro, o nome usa ciano, o texto de corpo permanece claro e a fonte é a do sistema

### Requirement: Ícones
Cada seção numerada SHALL mostrar um ícone decorativo fora do título traduzido. Os links de contato SHALL mostrar um ícone de e-mail, de pessoa e de ramo. A página MUST NOT usar logo de terceiro.

#### Scenario: Troca de idioma
- **WHEN** o visitante troca o idioma
- **THEN** os títulos traduzidos não contêm SVG
- **AND** os ícones das seções e dos contatos continuam visíveis

### Requirement: Skip link
O primeiro controle focável SHALL ser um skip link visível ao foco e com destino em `main`.

#### Scenario: Primeiro foco
- **WHEN** o foco avança a partir do início do documento
- **THEN** o primeiro controle é o skip link
- **AND** o destino é o elemento `main`
- **AND** o link fica visível enquanto está em foco

### Requirement: Landmarks
A página SHALL ter `header`, `nav` com nome acessível, um `main` e um `footer`.

#### Scenario: Regiões da página
- **WHEN** a estrutura é lida
- **THEN** existem `header`, `nav` com nome acessível, um único `main` e um único `footer`

### Requirement: Hierarquia de títulos
A página SHALL ter um único `h1`. Os títulos seguintes SHALL ser `h2` e, dentro deles, `h3`, sem pular nível.

#### Scenario: Ordem dos títulos
- **WHEN** os títulos são listados na ordem do documento
- **THEN** existe um único `h1` e nenhum nível é pulado

### Requirement: Foco visível
`:focus-visible` SHALL permanecer visível. A página MUST NOT remover o contorno sem substituto visível.

#### Scenario: Foco pelo teclado
- **WHEN** um controle recebe foco pelo teclado
- **THEN** o indicador de foco é visível

### Requirement: Contraste do texto
O texto de corpo SHALL ter contraste de pelo menos 4.5:1. O texto grande SHALL ter contraste de pelo menos 3:1.

#### Scenario: Texto de corpo
- **WHEN** o texto de corpo é medido contra o fundo
- **THEN** a razão é de pelo menos 4.5 para 1

#### Scenario: Texto grande
- **WHEN** o texto grande é medido contra o fundo
- **THEN** a razão é de pelo menos 3 para 1

### Requirement: Alvo de ponteiro
Cada alvo de ponteiro SHALL medir pelo menos 24 por 24 pixels CSS.

#### Scenario: Controle acionável
- **WHEN** um link ou controle é medido
- **THEN** a área tem no mínimo 24px de largura e 24px de altura

### Requirement: Viewport
O `head` SHALL incluir viewport `width=device-width, initial-scale=1`.

#### Scenario: Meta viewport
- **WHEN** o `head` é lido
- **THEN** existe `meta name="viewport"` com `width=device-width, initial-scale=1`

### Requirement: Movimento reduzido
A página SHALL desligar movimento não essencial em `prefers-reduced-motion: reduce`. A página SHALL NOT depender de movimento.

#### Scenario: Preferência do sistema
- **WHEN** o visitante pede movimento reduzido
- **THEN** animação e transição não essenciais ficam desligadas

### Requirement: Título e descrição
O documento SHALL ter `title` e `meta name="description"`.

#### Scenario: Metadados básicos
- **WHEN** o `head` é lido
- **THEN** existem `title` e `meta name="description"`

### Requirement: Open Graph e URL canônica
O documento SHALL incluir `og:title`, `og:description`, `og:type` igual a `website`, `og:locale` igual a `pt_BR`, `og:url` e `link rel="canonical"`. `og:url` e o canônico SHALL ser `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`, com a barra final. A página MUST NOT incluir `og:image`. Os assets MUST NOT usar caminho absoluto na raiz nem `base href`.

#### Scenario: Campos Open Graph e canônico
- **WHEN** as meta properties e os links do `head` são lidos
- **THEN** título, descrição, tipo `website`, locale `pt_BR`, `og:url` e `link rel="canonical"` estão presentes
- **AND** `og:url` e o canônico são `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`
- **AND** não há `og:image` nem `base href`

### Requirement: JSON-LD da pessoa
O JSON-LD SHALL ser `Person` e SHALL usar só os fatos autorizados. `address` SHALL ter cidade e região. `url` e o perfil em `sameAs` SHALL ser `https://github.com/FelipeJhordan`. A página MUST NOT publicar rua nem telefone no JSON-LD. O host da página é `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/` e MUST NOT substituir a `url` da pessoa.

#### Scenario: Dados estruturados
- **WHEN** o JSON-LD é lido
- **THEN** o tipo é `Person`, o endereço não tem rua e `url` é o perfil do GitHub
- **AND** não há telefone nem rua

### Requirement: Arquivos estáticos
A entrega SHALL incluir `index.html`, `css/styles.css`, `robots.txt`, `sitemap.xml` e `.nojekyll`.

#### Scenario: Conjunto de arquivos
- **WHEN** a raiz publicada é listada
- **THEN** esses cinco caminhos existem

### Requirement: Robots e sitemap
`robots.txt` SHALL permitir `/`. A linha `Sitemap` SHALL ser `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`, com a barra final. O `loc` do sitemap SHALL ser essa mesma URL.

#### Scenario: URL pública
- **WHEN** um robô lê `robots.txt` e `sitemap.xml`
- **THEN** `/` está permitido
- **AND** a linha `Sitemap` e o `loc` são `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`

### Requirement: GitHub Pages
O site SHALL ser publicado por GitHub Actions em `https://felipejhordan.github.io/portifolio-felipe-jhordan-maciel-alves/`. O workflow SHALL copiar só os arquivos públicos para `_site`, incluindo `css/`, `js/`, `i18n/` e `.nojekyll`. O retrato SHALL ser `css/felipe.jpg`, para entrar nessa cópia. O artefato MUST NOT incluir `openspec/` nem `.github/`. A publicação MUST NOT usar domínio próprio nem arquivo `CNAME`.

#### Scenario: Pasta publicada
- **WHEN** o workflow monta `_site`
- **THEN** a pasta contém `index.html`, `css/felipe.jpg`, `css/`, `js/`, `i18n/`, `sitemap.xml`, `robots.txt` e `.nojekyll`
- **AND** `openspec/` e `.github/` ficam de fora
- **AND** não existe `CNAME`

### Requirement: Identidade
A página SHALL mostrar Felipe Jhordan, o papel Desenvolvedor full-stack pleno, Uberaba, Minas Gerais, Brasil, trabalho remoto, o e-mail felipejordan.alves@gmail.com, o LinkedIn `https://www.linkedin.com/in/felipejhordanalves/` e o GitHub `https://github.com/FelipeJhordan`.

#### Scenario: Contato visível
- **WHEN** o visitante lê a página
- **THEN** nome, papel, lugar, e-mail, LinkedIn e GitHub autorizados estão visíveis

### Requirement: Dados privados fora da página
A página MUST NOT publicar endereço de rua, telefone ou WhatsApp.

#### Scenario: Currículo restrito
- **WHEN** o texto público é lido
- **THEN** não há rua, telefone nem WhatsApp

### Requirement: Abertura
A abertura SHALL dizer que Felipe é desenvolvedor full-stack pleno na LuizaLabs, em sistemas de fulfillment, com back-end em Java e Node.js e interface em React. A abertura MUST NOT acrescentar empregador ou métrica que não esteja nesse texto.

#### Scenario: Frase de abertura
- **WHEN** a seção inicial é lida
- **THEN** a frase cobre LuizaLabs, fulfillment, Java, Node.js e React, sem métrica nova

### Requirement: Experiência
A experiência SHALL listar, da mais recente à mais antiga, só LuizaLabs, Marlabs Brasil, MadeiraMadeira, Usemobile e Cândido Empresarial, com uma ou duas frases cada e o período informado.

#### Scenario: Ordem e recorte
- **WHEN** a lista de experiência é lida
- **THEN** a ordem começa em LuizaLabs e termina em Cândido Empresarial
- **AND** estágios de suporte de impressora e de TI de dois meses não aparecem

### Requirement: Faixa de tecnologias
A faixa SHALL listar somente Java, Spring, Node.js, React, TypeScript, Go, MongoDB, Kafka, RabbitMQ, GCP, AWS, Kibana e Argo.

#### Scenario: Palavras da faixa
- **WHEN** a faixa é lida
- **THEN** aparecem exatamente essas treze palavras, sem outras tecnologias

### Requirement: Três repositórios
A página SHALL mostrar exatamente três repositórios, cada um com o link e uma frase: `luizalabs-java-challenge`, `desafio-magalu-backend` e `desafio-magalu-frontend`. O front do Magalu SHALL citar `https://desafio-magalu-frontend.vercel.app/`. A página MUST NOT chamar esses itens de produtos nem destacar jejum-zen, aprove-me, repositórios de curso ou a lista lateral de 2022.

#### Scenario: Lista de repositórios
- **WHEN** a seção de projetos é lida
- **THEN** há três links de repositório, com uma frase cada, e o front publicado do Magalu
- **AND** os repositórios excluídos não aparecem

### Requirement: Formação
A página SHALL mostrar Análise e Desenvolvimento de Sistemas no Instituto Federal do Triângulo Mineiro, de março de 2018 a dezembro de 2023, e Técnico em Informática na UFTM, de março de 2017 a agosto de 2018.

#### Scenario: Dois cursos
- **WHEN** a formação é lida
- **THEN** os dois cursos aparecem com instituição e período
