import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/lib/types";
import { createEntry } from "../actions";
import { EntryForm } from "../entry-form";
import { AuthMessage } from "@/components/auth-message";

export default async function NovoLancamentoPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("name", { ascending: true })
    .returns<Client[]>();

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Novo lançamento</h1>
        <Link href="/lancamentos" className="text-[13px] text-ink-soft">
          Cancelar
        </Link>
      </div>

      <AuthMessage error={error} />

      <EntryForm action={createEntry} submitLabel="Salvar lançamento" clients={clients ?? []} />
    </div>
  );
}
