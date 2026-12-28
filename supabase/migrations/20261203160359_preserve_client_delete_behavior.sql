-- Ao apagar um cliente, desvincula apenas client_id e preserva user_id do lançamento.
alter table public.entries
  drop constraint if exists entries_client_user_fkey;

alter table public.entries
  add constraint entries_client_user_fkey
  foreign key (client_id, user_id)
  references public.clients (id, user_id)
  on delete set null (client_id);
