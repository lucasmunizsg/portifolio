# Passagem: automação de vagas (e LinkedIn)

Nota para a seção dedicada à automação de candidaturas. Esta pasta (`resume-source`) continua sendo atualizada na seção de **currículo e portfólio**. A outra seção só **lê** daqui e gera versões adaptadas.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Base única do currículo (PT/EN) | `resume-source/resume_master.json` |
| Gerador de PDF + DOCX (padrão e adaptado) | `resume-source/build_resume.py` (`--variant vaga.json --out <pasta>`) |
| Detalhes técnicos do Licits e do Dimax | `resume-source/Habilidades-Licits-Dimax.md` |
| Currículo padrão (download do site) | `public/assets/docs/` |
| Currículos padrão (pessoal) | `C:\ARQUIVOS\PESSOAL\00 - CÚRRICULO\CÚRRICULO\` (PDF) e `...\EDITAVEIS\` (DOCX) |
| Saída dos adaptados | `C:\ARQUIVOS\PESSOAL\00 - CÚRRICULO\CÚRRICULO\Adaptados\<empresa-cargo>\` |
| Versões antigas (arquivadas, não apagar) | `C:\ARQUIVOS\PESSOAL\00 - CÚRRICULO\CÚRRICULO\Antigos\` |

Skill da conta: **`curriculo-adaptado-vaga`**. É acionada ao colar uma vaga e contém as regras completas (palavras-chave para ATS, relatório de lacunas, dados confirmados).

## Combinado

- **Revisão humana sempre:** nada é enviado ou aplicado sem a revisão do Lucas. A automação só prepara.
- **Honestidade:** os adaptados só usam o que existe no `resume_master.json`. Requisito não atendido vira lacuna com plano de qualificação, e o plano só entra no PDF depois de confirmado.
- **Palavras-chave:** use os termos exatos da vaga, mas só para o que ele tem. Nada de repetir termos para inflar ("keyword stuffing").
- **Cargos-alvo nas buscas:** Engenheiro de IA, Engenheiro de Prompt, Arquiteto de Software, Cientista de Dados e Desenvolvedor Full Stack / de Software (PT e EN).
- **Mudanças no currículo-base:** são feitas na seção de currículo e portfólio, não aqui.

## Proposta de fluxo (ainda não montado)

1. **Entrada:** o Lucas cola o texto ou o link da vaga. Páginas do LinkedIn ou da Gupy são lidas pelo navegador do app, com login feito por ele.
2. **Geração:** a skill gera o PDF e o DOCX adaptados mais o `relatorio-<empresa-cargo>.md`.
3. **Revisão:** o Lucas revisa e confirma os planos de qualificação. Se quiser, uma cópia vai para o Google Drive (conector já ativo).
4. **Acompanhamento:** um quadro no Linear (conector já ativo), com um card por vaga e o PDF anexado. Status: A revisar → Aprovado → Candidatado → Entrevista → Encerrado.
5. **Opcional:** busca diária agendada nos sites que ele escolher, gerando uma lista com nota de aderência. A automação nunca se candidata.
6. **Opcional:** conectar o Gmail para acompanhar as respostas dos recrutadores (hoje não está conectado).

## Decisões pendentes (perguntar ao Lucas)

- Criar o quadro de vagas no Linear?
- Quais sites de vagas ele mais usa (para a busca agendada)?
- **Frente LinkedIn** (1 a 3 posts por dia sobre o que está aprendendo, notícias da área e impacto no setor): de onde vem o "o que estou aprendendo" (uma nota diária, commits, cursos)? Em que horário entregar os rascunhos? Ele revisa e publica, porque não há conector para postar.

## Série de posts no LinkedIn: como o Dimax e o Licits foram construídos

Ideia do Lucas: documentar a criação e as stacks dos dois projetos numa série de posts, com um cronograma de como cada um foi desenvolvido. O material também pode virar estudo de caso no portfólio (isso é tarefa da seção de currículo e portfólio).

**Fontes:**
- `resume-source/Habilidades-Licits-Dimax.md` (levantamento técnico).
- Prints com dados de exemplo em `public/projects/dimax/` e `public/projects/licits/`.
- Histórico dos repositórios privados, que precisa ser pedido ao Lucas. Ele roda o comando abaixo em cada repositório e salva o resultado como `resume-source/historico-dimax.txt` e `resume-source/historico-licits.txt`:

  ```
  git log --reverse --date=short --pretty="%ad | %s"
  ```

**Datas:** Dimax começou em 14/11/2025 e o Licits em 16/03/2026. Os dois estão em pré-lançamento e já têm uso real.

**Esboço proposto** (cada tema rende de 2 a 4 posts: contexto, técnico e carrossel com prints):

1. Dimax: o problema das finanças a dois e por que construir em vez de usar planilha.
2. Stack do Dimax: React, Firebase e serverless na Vercel, e o limite de 12 funções do plano Hobby.
3. Open Finance com webhooks idempotentes.
4. LGPD na prática: exclusão de conta, anonimização e revogação de consentimento.
5. Licits: a ideia nasceu da necessidade da própria empresa de achar licitações.
6. Ingestão do PNCP: limite de requisições, retry com backoff e saneamento de dados públicos.
7. IA nos editais: multi-provedor com fallback, grounding e defesa contra prompt injection.
8. Evals e controle de custo de IA por plano.
9. Cerca de 4.000 testes: TDD, cobertura mínima e CI com gates de segurança.
10. Desenvolvimento com agentes de IA: Claude Code, subagentes e Spec-Driven Development.
11. Lições aprendidas e o lançamento.

**Pendências:**
- Receber os históricos dos dois repositórios.
- Definir a cadência (o plano original é de 1 a 3 posts por dia) e o horário de entrega dos rascunhos.
- O Lucas revisa e publica: não há conector para postar no LinkedIn.

## Dados confirmados (resumo)

- **Contato:** e-mail `lucas.journey.dev.br@gmail.com`; LinkedIn `linkedin.com/in/lucas-munizsg`; site `journey.dev.br`.
- **Título padrão:** "Desenvolvedor de Software Full Stack | Engenharia de IA e de Prompt".
- **Licits:** desde 03/2026. **Dimax:** desde 11/2025. Os dois estão em pré-lançamento e já em uso real. Não chamar de "em produção".
- **Métricas:** não citar números de negócio enquanto ele não informar.
