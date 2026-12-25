# Spec Delta

## REMOVED Requirements

### Requirement: Aparência sóbria
**Reason**: O fundo claro e a cor única de destaque foram substituídos pelo modelo escolhido.
**Migration**: A aparência passa a seguir a requirement Aparência néon.

## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Faixa de tecnologias
A faixa SHALL listar somente Java, Spring, Node.js, React, TypeScript, Go, MongoDB, Kafka, RabbitMQ, GCP, AWS, Kibana e Argo.

#### Scenario: Palavras da faixa
- **WHEN** a faixa é lida
- **THEN** aparecem exatamente essas treze palavras, sem outras tecnologias
