"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient as createSupabaseClient } from "@/lib/supabase/server";
import { isUuid } from "@/lib/money.mjs";

function parseClientForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const note = String(formData.get("note") ?? "").trim() || null;
  return { name, phone, note };
}

function validClient(client: ReturnType<typeof parseClientForm>) {
  return (
    client.name.length >= 1 && client.name.length <= 120 &&
    (client.phone === null || (client.phone.length <= 30 && /^[+()\-.\s\d]+$/.test(client.phone))) &&
    (client.note === null || client.note.length <= 500)
  );
}

export async function createCliente(formData: FormData) {
  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const client = parseClientForm(formData);

  if (!validClient(client)) {
    redirect(`/clientes/novo?error=${encodeURIComponent("Informe o nome do cliente.")}`);
  }

  const { error } = await supabase.from("clients").insert({ ...client, user_id: user.id });

  if (error) {
    redirect(`/clientes/novo?error=${encodeURIComponent("Não foi possível salvar o cliente.")}`);
  }

  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function updateCliente(id: string, formData: FormData) {
  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const client = parseClientForm(formData);

  if (!isUuid(id) || !validClient(client)) {
    redirect(`/clientes/${id}/editar?error=${encodeURIComponent("Informe o nome do cliente.")}`);
  }

  const { data, error } = await supabase
    .from("clients")
    .update(client)
    .eq("id", id)
    .eq("user_id", user.id)
    .select("id");

  if (error || !data || data.length !== 1) {
    redirect(`/clientes/${id}/editar?error=${encodeURIComponent("Não foi possível salvar.")}`);
  }

  revalidatePath("/clientes");
  redirect(`/clientes/${id}`);
}

export async function deleteCliente(formData: FormData) {
  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/clientes");
  const { data, error } = await supabase
    .from("clients")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select("id");
  if (error || !data || data.length !== 1) {
    redirect(`/clientes?error=${encodeURIComponent("Não foi possível excluir o cliente.")}`);
  }

  revalidatePath("/clientes");
  redirect("/clientes");
}
