# Habilidades, tecnologias e arquitetura: Licits e Dimax

Levantamento feito em 19/12/2026, a partir do código e da documentação dos repositórios privados
`lucasmunizsg/Project-bidding` (Licits, commit `772dab3`) e `lucasmunizsg/Project-accounts` (Dimax, commit `fcfed6e`).
Os números de arquivos, testes e linhas são aproximados e contam código de produção e testes juntos.

Objetivo: servir de base para atualizar o portfólio e o currículo. Nada aqui foi inventado: métricas de uso, clientes
e receita ficaram de fora porque não estão nos repositórios.

---

## 1. Visão geral dos projetos

### Licits (SaaS B2B de licitações públicas)

Plataforma que monitora as contratações publicadas no **PNCP** (Portal Nacional de Contratações Públicas) e entrega à
empresa fornecedora as oportunidades que batem com os seus alertas. Acompanha cada disputa num funil até o resultado,
gera um dossiê em PDF e analisa os documentos do edital com IA.

- **Público:** analistas de licitação e donos de PMEs fornecedoras do governo.
- **Modelo:** assinatura B2B com planos Free, Pro e Empresarial.
- **Estado:** em produção (frontend na Vercel, API no Render e banco no Supabase), com empresas em beta.
- **Tamanho:** cerca de 40 mil linhas de Python e 41 mil de TypeScript; aproximadamente 1.200 testes de backend em
  248 arquivos e 270 arquivos de teste no frontend; 38 migrations SQL.

### Dimax (gestão financeira pessoal e compartilhada)

PWA de finanças pessoais e em grupo (workspaces) com lançamentos, cartões e faturas, assinaturas, parcelamentos,
financiamentos (SAC e PRICE), objetivos, lista de compras colaborativa em tempo real, Open Finance, assistente de IA
e cobrança recorrente.

- **Público:** pessoas e famílias que dividem as finanças.
- **Modelo:** freemium com planos Free, Pro, Duo e Premium.
- **Estado:** a cobrança está implementada, e o roteiro de ativação em produção está documentado.
- **Tamanho:** cerca de 95 mil linhas de TypeScript; 176 arquivos de teste com aproximadamente 2.800 casos.

---

## 2. Tecnologias por camada

| Camada | Licits | Dimax |
|---|---|---|
| Linguagens | Python 3.11, TypeScript, SQL (PostgreSQL) | TypeScript (cliente e servidor) |
| Frontend | React 18, Vite, Tailwind CSS, shadcn/ui + Radix UI, TanStack Query, React Hook Form + Zod, React Router, react-grid-layout | React 18, Vite, Tailwind CSS, Framer Motion, React Router, Chart.js, lucide-react, Zod |
| Backend | FastAPI (assíncrono), SQLAlchemy 2.0 async, asyncpg, Pydantic v2, Uvicorn, Jinja2 | Funções serverless na Vercel (Node.js), Firebase Admin SDK |
| Banco e autenticação | Supabase: PostgreSQL, Auth, Row Level Security, pg_cron, pg_net e Vault | Firebase: Firestore com listeners em tempo real, Auth e Security Rules |
| Integrações | API do PNCP, Stripe, Resend (e-mail), Sentry | Pluggy (Open Finance), AbacatePay (cobrança recorrente), Web Push (VAPID) |
| IA no produto | Anthropic Claude, Google Gemini e Maritaca, com camada de provedores própria | Google Gemini pelo Vercel AI SDK, com tool calling |
| Documentos | WeasyPrint (PDF), pypdf, python-docx, extração de ZIP | jsPDF + jspdf-autotable (exportação) |
| Infraestrutura | Vercel, Render (Docker), Supabase, Docker Compose | Vercel (Hobby, até 12 funções), Firebase, PWA com service worker próprio |
| Testes | Pytest, pytest-asyncio, pytest-cov, respx, pytest-mock, Vitest, Testing Library, Playwright + axe-core | Vitest, Testing Library, jsdom, emuladores do Firebase (`@firebase/rules-unit-testing`) |
| CI/CD | GitHub Actions: Pytest com cobertura, gates de segurança e qualidade, revisão de PR com Claude | GitHub Actions: type-check, ESLint, testes, build, busca de segredos no bundle, gitleaks, npm audit, revisão de PR com Claude |

---

## 3. Arquitetura e decisões de engenharia

### Licits

- **Backend em camadas:** Router → Service → Repository, sem lógica nos routers. São 23 routers e mais de 80 serviços
  de domínio (alertas, matching, funil, dossiê, resumo diário, convites, cobrança, análise com IA).
- **Pipeline de ingestão de dados públicos:** clientes HTTP do PNCP para listagem, detalhe, itens, documentos e
  histórico, com rate limiter, retry com backoff exponencial (tenacity), normalização e saneamento dos dados, janela de
  ingestão e isolamento de linhas com erro.
- **Jobs agendados no banco:** `pg_cron` no Supabase chama a API no Render pelo `pg_net`, com segredos no Vault. São
  quatro rotinas: ingestão, matching, resumo diário e keep-alive.
- **Motor de alertas e matching:** palavras-chave, exclusões, UF e valor mínimo. Os alertas viram busca e também
  notificação e resumo diário por e-mail.
- **Análise de documentos com IA:**
  - camada de provedores (Anthropic, Gemini e Maritaca) com registro e fallback para um provedor reserva em falha
    transitória;
  - teto de orçamento e cota por plano, com tabela de preços por modelo;
  - checagem das respostas contra o texto das páginas (grounding) e detecção de divergência;
  - fixtures de prompt injection;
  - ferramenta offline de avaliação (evals) que compara modelos com um modelo juiz e estimativa de custo.
- **Segurança e dados:** RLS com apenas políticas de leitura (toda escrita passa pelo backend, coberta por teste de
  regressão), JWT do Supabase, rotas administrativas com chave de API, rate limiting (slowapi), paywall por plano
  (HTTP 402) e limite diário de dossiês por plano (HTTP 429).
- **Multiempresa:** empresas, membros, convites e limite de assentos.
- **Design system próprio:** tokens, tema escuro, componentes em `components/ds/` e dashboard editável por usuário,
  com o layout salvo no servidor. Testes de regressão visual e acessibilidade WCAG 2.2 AA com Playwright e axe-core.

### Dimax

- **SPA + serverless:** React com Context API (Auth → Plan → Workspace → App) e APIs na Vercel. As rotas foram
  agrupadas em rotas dinâmicas únicas (`[acao].ts`) para caber no limite de 12 funções do plano Hobby.
- **Núcleo puro com I/O injetado:** cada rota tem uma função de decisão pura (`processar…(entrada, deps)`) e um arquivo
  de dependências reais. Isso permite testar as regras sem mock do Firestore.
- **Multi-tenant por workspace:** todo dado é escopado por `workspaceId`, com Security Rules testadas no emulador.
  Convites, transferência de posse e o plano Duo são tratados em transações no servidor.
- **Regras de negócio sensíveis no servidor:** feature gating por plano (Free/Pro/Duo/Premium), limite de cartões
  validado na mesma transação da criação e plano gravado só pelo Admin SDK.
- **Open Finance (Pluggy):**
  - sincronização por webhook com idempotência;
  - classificação de transações de cartão, pagamento de fatura e transferência entre contas;
  - revisão de lançamentos duplicados;
  - pausa e retomada pela vigência do plano, reconexão e revogação de consentimento;
  - reprocessamento de pendências por cron.
- **Cobrança recorrente (AbacatePay):** checkout hospedado, webhook autenticado com comparação em tempo constante,
  idempotência por evento, portal do assinante, cancelamento e roteiro de ativação em produção em fases.
- **Privacidade e LGPD:** exclusão de conta (art. 18, VI) com anonimização da autoria, transferência de posse dos
  workspaces, cancelamento da assinatura e revogação do Open Finance, coberta por teste de integração nos emuladores.
- **Tempo real e offline:** listeners do Firestore, lista de compras colaborativa com escrita offline-first e
  finalização transacional, PWA com Web Push por um service worker próprio (`injectManifest`).
- **Assistente de IA:** chat com o Gemini e tool calling (criar lançamento, criar objetivo, excluir lançamento),
  liberado por plano e com limite de requisições por usuário.
- **Cálculos financeiros:** amortização SAC e PRICE, carry-over de saldo, faturas por competência com histórico de
  vencimentos e recorrências.

---

## 4. Práticas e processo de desenvolvimento

- **Desenvolvimento orientado a especificação:** GitHub Spec Kit (spec → plan → tasks → issues), especificações
  numeradas, ADRs (seis no Dimax) e glossário de domínio obrigatório na interface.
- **TDD e testes de regressão:** todo conserto vem com um teste que falha antes e passa depois. O Licits exige
  cobertura mínima de 80% no backend.
- **Desenvolvimento assistido por IA com múltiplos agentes:**
  - Claude Code com `CLAUDE.md`, `AGENTS.md` e subagentes por domínio (backend, frontend, segurança, testes, UX/UI);
  - fluxo planejar → implementar → orquestrar, com modelos diferentes e um worktree por issue;
  - Gemini (Antigravity) e skills do gstack para QA, revisão e deploy.
- **Git flow:** `develop` → `master` por PR, commits atômicos com convenção (Conventional Commits), hooks de Git e
  rastreamento no GitHub Issues e no Linear.
- **DevSecOps:**
  - actions fixadas por hash;
  - gitleaks, npm audit e checagem de segredos no bundle;
  - lint de migrations e auditoria contra testes enfraquecidos;
  - cabeçalhos de segurança (CSP, HSTS) e segredos só em variáveis de ambiente.
- **Acessibilidade e UX:** WCAG 2.2 AA como critério de aceite, layouts para 360, 768 e 1280 px, tema escuro e
  `prefers-reduced-motion`.

---

## 5. Lista de habilidades para o currículo

**Linguagens:** TypeScript, JavaScript, Python, SQL.

**Frontend:** React, Vite, Tailwind CSS, shadcn/ui, Radix UI, TanStack Query, React Hook Form, Zod, Framer Motion,
Chart.js, PWA, Service Workers, Web Push, design system e tokens.

**Backend:** FastAPI, SQLAlchemy (async), Pydantic, Node.js serverless, APIs REST, webhooks, jobs agendados, rate
limiting, geração de PDF.

**Dados e BaaS:** PostgreSQL, Supabase (Auth, RLS, pg_cron, Vault), Firebase (Firestore, Auth, Security Rules),
modelagem multi-tenant.

**Cloud e DevOps:** Vercel, Render, Docker, Docker Compose, GitHub Actions, gestão de segredos e variáveis de ambiente.

**Integrações:** PNCP (dados públicos), Open Finance (Pluggy), Stripe, AbacatePay, Resend, Sentry.

**IA aplicada:** LLMs (Claude, Gemini, Maritaca), arquitetura multi-provedor com fallback, tool calling, Vercel AI SDK,
grounding, defesa contra prompt injection, avaliação de modelos (evals), controle de custo de tokens.

**Qualidade:** TDD, Pytest, Vitest, Testing Library, Playwright, axe-core, testes com emuladores, testes de regressão
visual.

**Segurança e conformidade:** LGPD, OWASP, RLS, autenticação JWT, verificação de assinatura de webhook, gitleaks,
CSP e HSTS.

**Arquitetura e processo:** arquitetura em camadas, funções puras com injeção de dependência, ADRs, Spec-Driven
Development, Conventional Commits, Git flow, desenvolvimento com agentes de IA (Claude Code, subagentes, worktrees).

---

## 6. Textos prontos para o currículo

### Português

**Licits — SaaS B2B de monitoramento de licitações públicas** · Fundador e desenvolvedor full stack
- Desenvolvi de ponta a ponta uma plataforma que coleta contratações do PNCP e avisa as empresas fornecedoras das
  oportunidades que batem com seus alertas, com funil de acompanhamento, dossiê em PDF e resumo diário por e-mail.
- Construí uma API em FastAPI assíncrono (SQLAlchemy 2.0, PostgreSQL/Supabase) em camadas Router → Service →
  Repository, com pipeline de ingestão resiliente (rate limit, retry com backoff) e jobs agendados com pg_cron.
- Implementei a análise de editais com LLMs (Claude, Gemini e Maritaca), com fallback entre provedores, teto de
  custo, checagem contra o texto original, defesa contra prompt injection e avaliação offline de modelos.
- Mantenho cerca de 1.200 testes de backend com cobertura mínima de 80%, além de CI com gates de segurança, testes de
  acessibilidade WCAG 2.2 AA (Playwright + axe) e deploy na Vercel e no Render via Docker.

**Dimax — Gestão financeira pessoal e compartilhada (PWA)** · Fundador e desenvolvedor full stack
- Criei um PWA em React + TypeScript com Firebase (Firestore em tempo real) e APIs serverless na Vercel, organizado
  em workspaces compartilhados com isolamento de dados testado no emulador.
- Integrei Open Finance (Pluggy) por webhooks idempotentes, com classificação de transações, detecção de duplicados e
  conciliação de faturas e transferências.
- Implementei cobrança recorrente (AbacatePay), planos com feature gating no servidor, notificações Web Push e um
  assistente com Gemini e tool calling.
- Atendi à LGPD com exclusão de conta, anonimização e revogação de consentimento, coberta por testes de integração.
  São cerca de 2.800 testes em Vitest, além de CI com gitleaks e npm audit e decisões registradas em ADRs.

### English

**Licits — B2B SaaS for public procurement monitoring** · Founder & Full-Stack Developer
- Built end-to-end a platform that ingests Brazil's national public procurement portal (PNCP) and alerts suppliers
  to matching bids, with a bid pipeline, PDF dossiers and daily e-mail digests.
- Designed an async FastAPI backend (SQLAlchemy 2.0, PostgreSQL/Supabase) with a layered architecture, a resilient
  ingestion pipeline (rate limiting, exponential backoff) and database-scheduled jobs (pg_cron).
- Shipped LLM-powered tender document analysis across Claude, Gemini and Maritaca, with provider fallback, cost
  ceilings, source grounding, prompt-injection defenses and offline model evals.
- Maintain about 1,200 backend tests with an 80% coverage floor, CI security gates, WCAG 2.2 AA accessibility tests
  (Playwright + axe) and Docker deploys on Render and Vercel.

**Dimax — Personal & shared finance PWA** · Founder & Full-Stack Developer
- Built a React + TypeScript PWA on Firebase (real-time Firestore) and Vercel serverless functions, with
  multi-tenant workspaces and emulator-tested security rules.
- Integrated Open Finance (Pluggy) through idempotent webhooks, with transaction classification, duplicate detection
  and card-bill and transfer reconciliation.
- Implemented recurring billing (AbacatePay), server-side plan gating, Web Push notifications and a Gemini assistant
  with tool calling.
- Delivered LGPD (Brazilian GDPR) compliance with account deletion, anonymization and consent revocation, covered by
  integration tests. About 2,800 Vitest tests, CI with gitleaks and npm audit, and decisions recorded in ADRs.

---

## 7. Antes de publicar

- **Métricas de negócio:** inclua número de empresas em beta, usuários ou receita só se você tiver o número e puder
  divulgá-lo.
- **Links:** os dois repositórios são privados. Para o portfólio, considere um link para o produto no ar, capturas de
  tela ou um vídeo curto, em vez do link do GitHub.
- **Datas:** acrescente o período em que você trabalhou em cada projeto. As datas não estão neste levantamento.
