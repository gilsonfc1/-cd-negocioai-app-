import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Client } from "@/lib/types";
import { updateCliente, deleteCliente } from "../../actions";
import { ClientForm } from "../../client-form";
import { AuthMessage } from "@/components/auth-message";

export default async function EditarClientePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: client } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single<Client>();

  if (!client) notFound();

  const updateWithId = updateCliente.bind(null, id);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Editar cliente</h1>
        <Link href={`/clientes/${id}`} className="text-[13px] text-ink-soft">
          Cancelar
        </Link>
      </div>

      <AuthMessage error={error} />

      <ClientForm action={updateWithId} defaultValues={client} submitLabel="Salvar alterações" />

      <form action={deleteCliente} className="mt-3">
        <input type="hidden" name="id" value={client.id} />
        <button
          type="submit"
          className="h-[42px] w-full rounded-[10px] border border-expense/30 bg-expense/10 text-sm font-semibold text-expense"
        >
          Excluir cliente
        </button>
      </form>
    </div>
  );
}
