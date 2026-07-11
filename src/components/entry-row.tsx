import Link from "next/link";
import type { Entry } from "@/lib/types";
import { formatBRL } from "@/lib/format";
import { formatDateBR } from "@/lib/date";
import { deleteEntry } from "@/app/(app)/lancamentos/actions";

export function EntryRow({ entry, showDelete = true }: { entry: Entry; showDelete?: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-border bg-surface p-3">
      <div
        className={`h-2 w-2 shrink-0 rounded-full ${
          entry.type === "income" ? "bg-income" : "bg-expense"
        }`}
      />
      <Link href={`/lancamentos/${entry.id}/editar`} className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-semibold text-ink">
          {entry.description || "(sem descrição)"}
        </div>
        <div className="mt-0.5 text-[11.5px] text-ink-soft">
          {entry.category || "Sem categoria"} · {formatDateBR(entry.date)}
        </div>
      </Link>
      <div
        className={`shrink-0 font-mono text-sm font-semibold ${
          entry.type === "income" ? "text-income" : "text-expense"
        }`}
      >
        {entry.type === "income" ? "+" : "-"}R$ {formatBRL(entry.amount)}
      </div>
      {showDelete && (
        <form action={deleteEntry}>
          <input type="hidden" name="id" value={entry.id} />
          <button
            type="submit"
            aria-label="Excluir lançamento"
            className="shrink-0 text-[11px] font-semibold text-ink-soft"
          >
            Excluir
          </button>
        </form>
      )}
    </div>
  );
}
