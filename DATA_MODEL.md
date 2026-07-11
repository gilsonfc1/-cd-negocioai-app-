# DATA_MODEL.md — NegócioAI (MVP técnico)

> Nota: só recuperei um fragmento pequeno do arquivo original (as tabelas
> `clients` e `events`, e a observação sobre não armazenar prompts brutos
> de IA). O restante abaixo é uma **reconstrução minha**, consistente com
> o PRD.md e as regras do CLAUDE.md (RLS por usuário, sem dado sensível em
> texto puro) — revise antes de tratar como schema definitivo.

Todas as tabelas usam Supabase (Postgres) com **Row Level Security (RLS)**
habilitado: cada usuário só pode ler/escrever linhas onde `user_id = auth.uid()`.

## `users`
Gerenciada pelo Supabase Auth — não recriar manualmente. Referenciar via `auth.users.id`.

## `entries` (lançamentos) — (reconstrução)
- `id` (uuid, pk)
- `user_id` (uuid, fk → auth.users, obrigatório)
- `type` (enum: `income` | `expense`)
- `amount` (numeric, obrigatório)
- `description` (text)
- `category` (text)
- `date` (date, obrigatório)
- `client_id` (uuid, fk → clients, opcional — só para `income`)
- `created_at` (timestamptz, default now())

RLS: policy `user_id = auth.uid()` para select/insert/update/delete.

## `clients`
- `id` (uuid, pk)
- `user_id` (uuid, fk → auth.users, obrigatório)
- `name` (text, obrigatório)
- `phone` (text, opcional)
- `note` (text, opcional)
- `created_at` (timestamptz, default now())

RLS: policy `user_id = auth.uid()`.

## `events` (analytics básico)
- `id` (uuid, pk)
- `user_id` (uuid, fk → auth.users)
- `event_name` (text — ex: `first_entry_completed`, `paywall_click`, `signup_completed`)
- `metadata` (jsonb, opcional)
- `created_at` (timestamptz, default now())

RLS: policy `user_id = auth.uid()` para insert; leitura pode ser restrita a
service role para análise agregada.

## Observação sobre categorização por IA
Não armazenar prompt/resposta bruta da API de IA em texto se contiver
dados financeiros sensíveis além do necessário — enviar apenas a
descrição do lançamento para sugestão de categoria, não o histórico
completo do usuário.

## Índices recomendados (reconstrução)
- `entries(user_id, date desc)` — para listagem do mês corrente e dashboard.
- `clients(user_id)`.
- `events(user_id, event_name)`.
