"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Sem cobrança real nesta fase (regra não-negociável nº1 do CLAUDE.md) —
// só registra a intenção de upgrade como evento de analytics.
export async function registerPaywallClick() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase.from("events").insert({
    user_id: user.id,
    event_name: "paywall_click",
  });

  redirect("/plano?clicked=1");
}
