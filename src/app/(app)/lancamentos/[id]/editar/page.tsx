import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Client, Entry } from "@/lib/types";
import { updateEntry, deleteEntry } from "../../actions";
import { EntryForm } from "../../entry-form";
import { AuthMessage } from "@/components/auth-message";

export default async function EditarLancamentoPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: entry } = await supabase
    .from("entries")
    .select("*")
    .eq("id", id)
    .single<Entry>();

  if (!entry) notFound();

  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("name", { ascending: true })
    .returns<Client[]>();

  const updateWithId = updateEntry.bind(null, id);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Editar lançamento</h1>
        <Link href="/lancamentos" className="text-[13px] text-ink-soft">
          Cancelar
        </Link>
      </div>

      <AuthMessage error={error} />

      <EntryForm
        action={updateWithId}
        defaultValues={entry}
        submitLabel="Salvar alterações"
        clients={clients ?? []}
      />

      <form action={deleteEntry} className="mt-3">
        <input type="hidden" name="id" value={entry.id} />
        <button
          type="submit"
          className="h-[42px] w-full rounded-[10px] border border-expense/30 bg-expense/10 text-sm font-semibold text-expense"
        >
          Excluir lançamento
        </button>
      </form>
    </div>
  );
}
