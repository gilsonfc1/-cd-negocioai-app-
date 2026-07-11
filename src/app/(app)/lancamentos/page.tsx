import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Entry } from "@/lib/types";
import { getCurrentMonthRange } from "@/lib/date";
import { EntryRow } from "@/components/entry-row";

export default async function LancamentosPage() {
  const supabase = await createClient();
  const { start, end } = getCurrentMonthRange();

  const { data: entries } = await supabase
    .from("entries")
    .select("*")
    .gte("date", start)
    .lt("date", end)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false })
    .returns<Entry[]>();

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Lançamentos do mês</h1>
        <Link
          href="/lancamentos/novo"
          className="rounded-[10px] bg-gold px-3 py-2 text-[13px] font-bold text-ink"
        >
          + Novo
        </Link>
      </div>

      {!entries || entries.length === 0 ? (
        <div className="rounded-[14px] border border-border bg-surface p-4 text-[13px] text-ink-soft">
          Nenhum lançamento neste mês ainda. Toque em &quot;+ Novo&quot; para adicionar o primeiro.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((entry) => (
            <EntryRow key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
