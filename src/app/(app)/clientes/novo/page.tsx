import Link from "next/link";
import { createCliente } from "../actions";
import { ClientForm } from "../client-form";
import { AuthMessage } from "@/components/auth-message";

export default async function NovoClientePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-lg font-bold text-ink">Novo cliente</h1>
        <Link href="/clientes" className="text-[13px] text-ink-soft">
          Cancelar
        </Link>
      </div>

      <AuthMessage error={error} />

      <ClientForm action={createCliente} submitLabel="Salvar cliente" />
    </div>
  );
}
