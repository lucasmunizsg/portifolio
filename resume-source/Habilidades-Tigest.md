# Tigest: gestão e documentação para prestadores de serviços de TI

> Resumo fornecido pelo Lucas em 23/12/2026, como referência para o currículo e o portfólio.

Aplicação web full stack, multiempresa, para quem presta serviços de TI (autônomos, consultorias e assistências técnicas). Reúne clientes, máquinas, patrimônio locado, ordens de serviço, orçamentos e documentos técnicos, com emissão em A4/PDF e assinatura do cliente por link.

## O problema

O atendimento técnico costuma ficar espalhado em planilhas, modelos do Word e conversas de WhatsApp: não há histórico por cliente ou máquina, a aprovação é informal e cada documento sai com um formato. O Tigest liga esse fluxo de ponta a ponta, do diagnóstico da máquina ao orçamento aprovado e à ordem de serviço.

## Números do projeto

| Indicador | Valor |
|---|---|
| Período | setembro a dezembro de 2026 |
| Commits | cerca de 150, com trabalho organizado em pull requests |
| Código TypeScript/JavaScript | cerca de 52 mil linhas, testes incluídos |
| Modelos de dados (Prisma) | 28 |
| Migrações versionadas | 23 |
| Arquivos de rota de API | 67 |
| Testes automatizados | 718 testes em 75 arquivos, todos passando |

## Funcionalidades

**Clientes e máquinas**
- Cadastro de pessoa física e jurídica, com preenchimento por CNPJ (BrasilAPI, com ReceitaWS de reserva) e por CEP (ViaCEP).
- Parque de máquinas por cliente, com histórico dos atendimentos.
- Planta do cliente com marcadores das máquinas, ligações de rede e inventário de pontos, pronta para impressão.

**Atendimento e comercial**
- Ordens de serviço, incluindo um modo de balcão rápido.
- Orçamentos com conversão em ordem de serviço.
- Catálogo de serviços e peças.

**Documentos técnicos e de planejamento**
- DFD, DOD, ETP, EVT e laudo técnico com evidências fotográficas.
- Vínculo entre documentos (um dá origem ao outro) e histórico de alterações campo a campo.
- Impressão A4 e PDF com paginação própria, sem cortar linhas de tabela ou títulos.

**Patrimônio e locação**
- Máquinas próprias com situações (estoque, locado, manutenção, baixado) e transições controladas.
- Etiquetas com QR code e página pública de verificação.
- Contrato de locação com várias máquinas, vistoria de entrega e devolução e OS coberta por contrato.

**Diagnóstico automatizado**
- Importação do JSON gerado por um coletor para Windows.
- Regras que classificam a máquina (bom, atenção, crítico) e recomendam serviços.
- Geração de rascunho de laudo e de orçamento a partir da coleta, para o técnico revisar.

**Portal do cliente e produto**
- Link único por documento, onde o cliente lê, assina (desenhando ou digitando) e, no caso de orçamento, aprova ou recusa.
- Painel com blocos reorganizáveis por arraste, tema claro e escuro, layout responsivo e app instalável.
- Gestão de usuários e cargos, envio por e-mail (SMTP) e WhatsApp.

## Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Motion |
| Back-end | Route Handlers do Next.js (API REST), NextAuth, Nodemailer |
| Dados | PostgreSQL, Prisma ORM |
| Armazenamento | imagens no PostgreSQL; executável do coletor em Vercel Blob privado |
| Documentos | jsPDF, html2canvas, qrcode.react |
| Qualidade | Vitest, ESLint, TypeScript, GitHub Actions |
| Infra | Vercel, Neon (PostgreSQL), Docker Compose no desenvolvimento |

## Arquitetura

Monólito modular em Next.js: interface e API no mesmo repositório, com as regras de negócio separadas em módulos.

```mermaid
flowchart LR
  U[Equipe da empresa] --> M[Middleware de autenticação]
  C[Cliente final] -->|link com token| P[Portal público]
  M --> UI[Telas React]
  UI --> API[API: Route Handlers]
  P --> API
  API --> R[Regras de negócio em lib/]
  R --> DB[(PostgreSQL via Prisma)]
  API --> B[Vercel Blob privado]
  API --> E[SMTP]
```

**Decisões de projeto**

| Decisão | Motivo |
|---|---|
| Isolamento por empresa (`empresaId`) em cada consulta | Várias empresas no mesmo banco sem enxergar dados umas das outras |
| Regras puras separadas do acesso ao banco | Tela e servidor usam a mesma tabela de transições, e as regras são testáveis sem banco |
| Fotos gravadas no banco, não em disco | Em ambiente serverless o disco não persiste |
| Compressão das fotos no navegador | Respeitar o limite de corpo de requisição da hospedagem |
| Executável do coletor fora do repositório, com link assinado | Arquivo grande demais para o Git e para a resposta de uma função |
| Regras de avaliação no sistema, não no coletor | Ajustar limites sem redistribuir o executável |
| Migração de schema em etapas (expandir e depois contrair) | Evoluir o banco em produção sem quebrar a versão no ar |
| Migração no build apenas quando o ambiente permite | Um preview de pull request nunca altera o banco de produção |

O projeto começou em SQLite e foi migrado para PostgreSQL, porque SQLite não atende a hospedagem serverless.

## Segurança

Orientada pelo OWASP Top 10.

**Autenticação e sessão**
- Senhas com bcrypt, mínimo de 8 caracteres e limite de 72 bytes.
- Bloqueio temporário após 5 falhas de login.
- Mensagem única e tempo de resposta equivalente para e-mail inexistente e senha errada, contra enumeração de contas.
- Usuário, cargo e empresa conferidos no banco a cada requisição: desativar um usuário ou trocar a senha derruba a sessão na hora.
- Recuperação de senha com token aleatório de 256 bits, guardado só como hash, de uso único, válido por 30 minutos e com limite de pedidos.

**Controle de acesso**
- Rotas privadas exigem sessão; ações administrativas exigem cargo de administrador.
- Chaves estrangeiras recebidas do cliente (cliente, equipamento, arquivo) são conferidas contra a empresa da sessão, contra IDOR.
- O portal público usa `select` explícito e devolve só o necessário; credenciais de e-mail nunca saem pela API.

**Entrada, saída e integridade**
- Campos aceitos por lista explícita (contra mass assignment), com validação de tipo, tamanho e intervalo.
- Totais recalculados no servidor.
- Upload validado pelos bytes iniciais do arquivo (magic numbers), não pela extensão.
- Texto do usuário escapado no HTML dos e-mails.
- Erros internos não são expostos na resposta.
- Atualizações condicionais impedem assinatura dupla e reuso de token em requisições simultâneas.

**Proteção contra abuso e no navegador**
- Limite de requisições por IP no login, cadastro, recuperação de senha e portal público, com contador no banco (vale entre instâncias serverless) e IP guardado só como hash.
- Content-Security-Policy, bloqueio de iframe, HSTS e `Referrer-Policy` sem vazamento do token nas páginas públicas.
- Senha SMTP de cada empresa criptografada no banco (AES-256-GCM).

**Cadeia de entrega**
- Pipeline de CI em cada pull request: lint, testes, migrações em banco limpo, build e checagem de tipos.
- O download do coletor só é liberado se o SHA-256 do arquivo publicado for igual ao registrado no repositório.
- O seed é bloqueado em produção.

## Qualidade

- Testes de comportamento com Vitest para autenticação, isolamento entre empresas, fluxo de documentos, patrimônio, coletor e paginação do PDF, com banco e rede simulados.
- Padrões escritos no repositório: comentários, testes, design system e Conventional Commits.
- Design system com tokens semânticos, contraste WCAG AA nos temas e respeito à preferência de movimento reduzido.

## Desenvolvimento assistido por IA

O projeto foi construído com agentes de IA (Claude Code) sob direção minha: diretrizes versionadas no `AGENTS.md`, entregas em fatias pequenas por pull request e verificação por testes.

## Competências demonstradas

- Desenvolvimento full stack com TypeScript, React e Next.js
- Modelagem relacional e migrações em produção
- Arquitetura multiempresa (multi-tenant)
- Segurança de aplicações web (OWASP)
- Testes automatizados
- Design de interface, acessibilidade e documentos para impressão
- Deploy em nuvem serverless
- Levantamento de regras de negócio e direção de agentes de IA

## Resumo para currículo ou LinkedIn

> **Tigest** (Next.js, TypeScript, PostgreSQL, Prisma): sistema multiempresa de gestão e documentação para prestadores de serviços de TI, com ordens de serviço, orçamentos, documentos técnicos, patrimônio e locação, diagnóstico automatizado de máquinas e assinatura do cliente por link. Autenticação com bloqueio e revogação de sessão, isolamento de dados por empresa e mais de 700 testes automatizados.
