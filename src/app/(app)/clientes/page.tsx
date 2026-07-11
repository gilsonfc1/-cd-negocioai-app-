import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/lib/types";

export default async function ClientesPage() {
  const supabase = await createClient();

  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("name", { ascending: true })
    .returns<Client[]>();

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Clientes</h1>
        <Link
          href="/clientes/novo"
          className="rounded-[10px] bg-gold px-3 py-2 text-[13px] font-bold text-ink"
        >
          + Novo
        </Link>
      </div>

      {!clients || clients.length === 0 ? (
        <div className="rounded-[14px] border border-border bg-surface p-4 text-[13px] text-ink-soft">
          Nenhum cliente cadastrado ainda.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {clients.map((client) => (
            <Link
              key={client.id}
              href={`/clientes/${client.id}`}
              className="rounded-[14px] border border-border bg-surface p-3"
            >
              <div className="text-[13.5px] font-semibold text-ink">{client.name}</div>
              {client.phone && <div className="mt-0.5 text-[11.5px] text-ink-soft">{client.phone}</div>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
