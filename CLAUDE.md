# CLAUDE.md — NegócioAI (MVP técnico)

> Nota: este arquivo foi reconstruído a partir do conteúdo gerado na nossa
> conversa de 11/07/2026. A maior parte do texto abaixo é fiel ao que foi
> escrito originalmente; onde houve lacuna, sinalizei com "(reconstrução)".

## Objetivo desta etapa

Construir um **MVP técnico real, testável em produção com um grupo fechado
de 20–50 usuários**. Não é mais protótipo de validação — é o primeiro
sistema real, mas com escopo deliberadamente pequeno.

## Referência de design

Reaproveite a paleta de cores, tipografia e tom de voz do arquivo
`design-reference.jsx` — não recrie do zero.
*(Esse arquivo específico não foi possível recuperar da conversa original —
veja o aviso no final desta entrega.)*

## Stack recomendada (otimizada para velocidade de execução por IA)

- **Frontend web (PWA, instalável no celular):** Next.js 14+ (App Router) + TypeScript + Tailwind CSS.
- **Backend + banco de dados + autenticação:** Supabase (Postgres gerenciado + Auth + Row Level Security).
  - Motivo da escolha: elimina a necessidade de escrever e hospedar um backend próprio do zero nesta fase. Reduz semanas de trabalho de infraestrutura. Migrar para backend próprio depois é possível, não é um beco sem saída.
- **Deploy:** Vercel (frontend) + Supabase Cloud (dados). Ambos têm tier gratuito suficiente para o piloto fechado.
- **IA de categorização:** chamada de API para um modelo de linguagem (ex: Claude via API da Anthropic) — não treinar modelo próprio nesta fase.

Se o desenvolvedor/agência que assumir o projeto depois preferir outra
stack (React Native nativo, backend Node separado, etc.), esta escolha
pode ser revista — o objetivo aqui é a rota mais rápida para ter algo real
em mãos de usuários reais.

## Regras não-negociáveis

1. **Nenhuma integração bancária ou de pagamento real nesta fase.** Simule
   (mock) qualquer fluxo de dinheiro real. Conectar Pix, banco ou gateway
   de pagamento de verdade exige contrato com parceiro regulado e revisão
   jurídica — isso acontece depois da validação técnica, não durante.
2. **Nenhum valor fiscal (DAS, teto do MEI, alíquotas) pode ser
   hard-coded como se fosse definitivo.** Sempre exibir como editável pelo
   usuário e com aviso de que precisa ser conferido na fonte oficial
   (Simples Nacional / Receita Federal). Isso já está implementado assim
   no protótipo de referência — mantenha o padrão.
3. **LGPD desde o início:** dados de clientes e financeiros do usuário são
   dados pessoais/sensíveis. Usar Row Level Security do Supabase para que
   cada usuário só acesse seus próprios dados. Não logar dados sensíveis
   em texto puro.
4. **Autenticação obrigatória antes de qualquer dado persistir** — usar
   Supabase Auth (e-mail/senha ou magic link). Não é aceitável dado
   financeiro sem dono autenticado.
5. **Mobile-first sempre.** O público-alvo usa celular, não desktop.
   Testar cada tela em viewport de 375px de largura antes de considerar
   pronta.

## Ordem de construção sugerida (marcos)

1. Setup do projeto (Next.js + Supabase + deploy inicial vazio funcionando).
2. Autenticação (cadastro/login).
3. Modelo de dados + CRUD de lançamentos (receita/gasto).
4. Dashboard (saldo do mês, lista de lançamentos) — replicar UX do protótipo.
5. Cadastro de clientes.
6. Categorização automática (chamada a API de IA, com fallback de regras
   simples se a API falhar).
7. Estimador de MEI/DAS (com os avisos obrigatórios da regra 2).
8. Tela de plano/paywall — ainda sem cobrança real, só UI para medir
   intenção de upgrade (como no protótipo).
9. Convite fechado para 20–50 usuários reais + instrumentação básica de
   analytics (quantos completam o primeiro lançamento, retenção em 7 dias).

Não avance para o marco seguinte sem o anterior funcionando de ponta a
ponta — o objetivo é ter algo testável cedo, não um sistema completo de
uma vez.

## Como usar este pacote com o Claude Code

1. Copie estes arquivos para a raiz de um novo repositório.
2. Rode o Claude Code na pasta do repositório.
3. Peça: "leia CLAUDE.md, PRD.md e DATA_MODEL.md, e implemente o marco 1".
4. Revise, teste no navegador do celular, e só então peça o próximo marco.
5. Repita marco a marco — não peça "construa tudo de uma vez": isso
   aumenta risco de erro silencioso e dificulta revisão.

## Fora de escopo (deliberadamente, por segurança/risco)

- Conexão bancária real.
- Cobrança de assinatura real.

Isso exige parceiro regulado e revisão jurídica antes de virar código —
não é limitação técnica, é decisão de risco.
