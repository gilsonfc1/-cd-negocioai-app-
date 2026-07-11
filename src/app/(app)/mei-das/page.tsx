import { createClient } from "@/lib/supabase/server";
import type { Entry } from "@/lib/types";
import { MeiDasEstimator } from "./mei-das-estimator";

export default async function MeiDasPage() {
  const supabase = await createClient();

  const now = new Date();
  const yearStart = `${now.getFullYear()}-01-01`;
  const yearEnd = `${now.getFullYear() + 1}-01-01`;
  const monthStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;

  const { data: entries } = await supabase
    .from("entries")
    .select("amount, date, type")
    .eq("type", "income")
    .gte("date", yearStart)
    .lt("date", yearEnd)
    .returns<Pick<Entry, "amount" | "date" | "type">[]>();

  const yearIncome = (entries ?? []).reduce((sum, e) => sum + e.amount, 0);
  const monthIncome = (entries ?? [])
    .filter((e) => e.date >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h1 className="font-display text-lg font-bold text-ink">Estimador MEI/DAS</h1>
      <MeiDasEstimator yearIncome={yearIncome} monthIncome={monthIncome} />
    </div>
  );
}
