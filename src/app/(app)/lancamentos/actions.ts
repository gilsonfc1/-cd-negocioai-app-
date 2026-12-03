"use server";

import Anthropic from "@anthropic-ai/sdk";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { parseBRLAmount } from "@/lib/format";
import type { EntryType } from "@/lib/types";
import { CATEGORIES, suggestCategoryFromRules } from "@/lib/category-rules";

// Sugere uma categoria a partir da descrição do lançamento. Envia só a
// descrição para a API (nunca o histórico do usuário — regra de LGPD do
// CLAUDE.md). Se a chave não estiver configurada ou a chamada falhar, cai
// para as CATEGORY_RULES locais — o app não pode travar por causa disso.
export async function suggestCategory(description: string): Promise<string> {
  const trimmed = description.trim();
  if (!trimmed) return "";

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return suggestCategoryFromRules(trimmed);

  try {
    const anthropic = new Anthropic({ apiKey });
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 20,
      messages: [
        {
          role: "user",
          content: 'Classifique a descrição de um lançamento financeiro de um MEI/autônomo brasileiro em exatamente UMA destas categorias: ' + CATEGORIES.join(", ") + '. Responda apenas com o nome exato da categoria, nada mais.\n\nDescrição: "' + trimmed + '"',
        },
      ],
    });

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    const match = CATEGORIES.find((category) => text.toLowerCase().includes(category.toLowerCase()));
    return match ?? suggestCategoryFromRules(trimmed);
  } catch {
    return suggestCategoryFromRules(trimmed);
  }
}

function parseEntryForm(formData: FormData) {
  const rawType = String(formData.get("type") ?? "expense");
  const type: EntryType = rawType === "income" ? "income" : "expense";
  const amount = parseBRLAmount(String(formData.get("amount") ?? ""));
  const description = String(formData.get("description") ?? "").trim() || null;
  const category = String(formData.get("category") ?? "").trim() || null;
  const date = String(formData.get("date") ?? "");
  const clientId = String(formData.get("client_id") ?? "").trim() || null;

  return { type, amount, description, category, date, client_id: type === "income" ? clientId : null };
}

export async function createEntry(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const entry = parseEntryForm(formData);

  if (!Number.isFinite(entry.amount) || entry.amount <= 0 || !entry.date) {
    redirect("/lancamentos/novo?error=" + encodeURIComponent("Preencha valor e data corretamente."));
  }

  const { count: existingCount } = await supabase
    .from("entries")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  const { error } = await supabase.from("entries").insert({ ...entry, user_id: user.id });

  if (error) {
    redirect("/lancamentos/novo?error=" + encodeURIComponent("Não foi possível salvar o lançamento."));
  }

  if (!existingCount) {
    await supabase.from("events").insert({ user_id: user.id, event_name: "first_entry_completed" });
  }

  revalidatePath("/lancamentos");
  redirect("/lancamentos");
}

export async function updateEntry(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const entry = parseEntryForm(formData);

  if (!Number.isFinite(entry.amount) || entry.amount <= 0 || !entry.date) {
    redirect("/lancamentos/" + id + "/editar?error=" + encodeURIComponent("Preencha valor e data corretamente."));
  }

  const { error } = await supabase.from("entries").update(entry).eq("id", id).eq("user_id", user.id);

  if (error) {
    redirect("/lancamentos/" + id + "/editar?error=" + encodeURIComponent("Não foi possível salvar as alterações."));
  }

  revalidatePath("/lancamentos");
  redirect("/lancamentos");
}

export async function deleteEntry(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const id = String(formData.get("id") ?? "");
  await supabase.from("entries").delete().eq("id", id).eq("user_id", user.id);

  revalidatePath("/lancamentos");
  redirect("/lancamentos");
}
