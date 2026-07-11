import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Entry } from "@/lib/types";
import { getCurrentMonthRange } from "@/lib/date";
import { formatBRL } from "@/lib/format";
import { EntryRow } from "@/components/entry-row";

export default async function DashboardPage() {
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

  const monthEntries = entries ?? [];
  const income = monthEntries.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
  const expense = monthEntries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);
  const balance = income - expense;
  const maxValue = Math.max(income, expense, 1);
  const recentEntries = monthEntries.slice(0, 5);

  return (
    <div className="pb-20">
      <div className="rounded-[20px] bg-ink p-5">
        <div className="text-xs uppercase tracking-wide text-[#B9CFC8]">Saldo deste mês</div>
        <div
          className={`mt-1 font-mono text-[36px] font-semibold ${
            balance >= 0 ? "text-gold" : "text-[#E5877D]"
          }`}
        >
          {balance >= 0 ? "+ " : "- "}R$ {formatBRL(Math.abs(balance))}
        </div>
        <div className="mt-3 flex gap-4 text-[13px]">
          <div className="flex items-center gap-1.5 text-[#9FD8B8]">
            R$ {formatBRL(income)} entradas
          </div>
          <div className="flex items-center gap-1.5 text-[#EFA79E]">
            R$ {formatBRL(expense)} saídas
          </div>
        </div>

        <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-white/10">
          <div className="bg-income" style={{ width: `${(income / maxValue) * 100}%` }} />
          <div className="bg-expense" style={{ width: `${(expense / maxValue) * 100}%` }} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="font-display text-[15px] font-bold text-ink">Lançamentos</h2>
        <Link href="/lancamentos" className="text-[12px] text-ink-soft">
          Ver todos
        </Link>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {recentEntries.length === 0 ? (
          <div className="rounded-[14px] border border-border bg-surface p-4 text-[13px] text-ink-soft">
            Nenhum lançamento neste mês ainda.
          </div>
        ) : (
          recentEntries.map((entry) => <EntryRow key={entry.id} entry={entry} showDelete={false} />)
        )}
      </div>

      <Link
        href="/lancamentos/novo"
        aria-label="Novo lançamento"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl font-bold text-ink shadow-lg"
      >
        +
      </Link>
    </div>
  );
}
