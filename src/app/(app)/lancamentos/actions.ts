"use server";

import Anthropic from "@anthropic-ai/sdk";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { EntryType } from "@/lib/types";
import { CATEGORIES, suggestCategoryFromRules } from "@/lib/category-rules";

// A IA é opcional: falhas, limites 429 e indisponibilidade sempre usam as regras locais.
export async function suggestCategory(description: string): Promise<string> {
  const trimmed = description.trim().slice(0, 180);
  if (!trimmed) return "";

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return suggestCategoryFromRules(trimmed);

  try {
    const anthropic = new Anthropic({ apiKey, maxRetries: 0, timeout: 8_000 });
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 20,
      messages: [
        {
          role: "user",
          content: `Classifique a descrição de um lançamento financeiro de um MEI/autônomo brasileiro em exatamente UMA destas categorias: ${CATEGORIES.join(", ")}. Responda apenas com o nome exato da categoria, nada mais.\n\nDescrição: "${trimmed}"`,
        },
      ],
    });

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    const match = CATEGORIES.find((category) => text.toLowerCase() === category.toLowerCase());
    return match ?? suggestCategoryFromRules(trimmed);
  } catch {
    return suggestCategoryFromRules(trimmed);
  }
}

function parseAmount(value: FormDataEntryValue | null) {
  let raw = String(value ?? "").trim().replace(/R\$|\s/gi, "");
  if (raw.includes(",")) raw = raw.replace(/\./g, "").replace(",", ".");
  return Number(raw);
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function parseEntryForm(formData: FormData) {
  const type = String(formData.get("type") ?? "expense") as EntryType;
  const amount = parseAmount(formData.get("amount"));
  const description = String(formData.get("description") ?? "").trim() || null;
  const category = String(formData.get("category") ?? "").trim() || null;
  const date = String(formData.get("date") ?? "");
  const clientId = String(formData.get("client_id") ?? "").trim() || null;

  return {
    type,
    amount,
    description: description?.slice(0, 180) ?? null,
    category: category?.slice(0, 80) ?? null,
    date,
    client_id: type === "income" ? clientId : null,
  };
}

function validEntry(entry: ReturnType<typeof parseEntryForm>) {
  return (
    (entry.type === "income" || entry.type === "expense") &&
    Number.isFinite(entry.amount) &&
    entry.amount > 0 &&
    entry.amount <= 9_999_999_999.99 &&
    isValidDate(entry.date)
  );
}

export async function createEntry(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const entry = parseEntryForm(formData);
  if (!validEntry(entry)) {
    redirect(`/lancamentos/novo?error=${encodeURIComponent("Confira o tipo, o valor e a data. Use valores como 125,50.")}`);
  }

  const { count: existingCount } = await supabase
    .from("entries")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  const { error } = await supabase.from("entries").insert({ ...entry, user_id: user.id });
  if (error) {
    redirect(`/lancamentos/novo?error=${encodeURIComponent("Não foi possível salvar. Confira os dados e o cliente selecionado.")}`);
  }

  if (existingCount === 0) {
    await supabase.from("events").insert({ user_id: user.id, event_name: "first_entry_completed" });
  }

  revalidatePath("/dashboard");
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
  if (!validEntry(entry)) {
    redirect(`/lancamentos/${id}/editar?error=${encodeURIComponent("Confira o tipo, o valor e a data. Use valores como 125,50.")}`);
  }

  const { error } = await supabase
    .from("entries")
    .update(entry)
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    redirect(`/lancamentos/${id}/editar?error=${encodeURIComponent("Não foi possível salvar. Confira os dados e o cliente selecionado.")}`);
  }

  revalidatePath("/dashboard");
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

  revalidatePath("/dashboard");
  revalidatePath("/lancamentos");
  redirect("/lancamentos");
}
