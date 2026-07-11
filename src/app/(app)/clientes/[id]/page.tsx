import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Client, Entry } from "@/lib/types";
import { EntryRow } from "@/components/entry-row";

export default async function ClienteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: client } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single<Client>();

  if (!client) notFound();

  const { data: entries } = await supabase
    .from("entries")
    .select("*")
    .eq("client_id", id)
    .order("date", { ascending: false })
    .returns<Entry[]>();

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">{client.name}</h1>
        <Link href={`/clientes/${client.id}/editar`} className="text-[13px] text-ink-soft">
          Editar
        </Link>
      </div>

      {client.phone && <div className="text-[13px] text-ink-soft">{client.phone}</div>}
      {client.note && <div className="mt-1 text-[13px] text-ink-soft">{client.note}</div>}

      <h2 className="mt-6 mb-3 font-display text-[15px] font-bold text-ink">
        Histórico de receitas
      </h2>

      {!entries || entries.length === 0 ? (
        <div className="rounded-[14px] border border-border bg-surface p-4 text-[13px] text-ink-soft">
          Nenhuma receita vinculada a este cliente ainda.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((entry) => (
            <EntryRow key={entry.id} entry={entry} showDelete={false} />
          ))}
        </div>
      )}

      <Link href="/clientes" className="mt-6 inline-block text-[13px] text-ink-soft">
        Voltar para clientes
      </Link>
    </div>
  );
}
