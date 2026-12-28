-- Impede que um lançamento de um usuário referencie o cliente de outro usuário.
create unique index if not exists clients_id_user_id_key
  on public.clients (id, user_id);

alter table public.entries
  drop constraint if exists entries_client_id_fkey;

alter table public.entries
  drop constraint if exists entries_client_user_fkey;

alter table public.entries
  add constraint entries_client_user_fkey
  foreign key (client_id, user_id)
  references public.clients (id, user_id);
