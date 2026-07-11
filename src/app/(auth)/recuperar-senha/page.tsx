import Link from "next/link";
import { requestPasswordReset } from "../actions";
import { AuthMessage } from "@/components/auth-message";

export default async function RecuperarSenhaPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5">
      <h1 className="font-display text-lg font-bold text-ink">Recuperar senha</h1>
      <p className="mt-1 text-[13px] text-ink-soft">
        Enviaremos um link para você criar uma nova senha.
      </p>

      <div className="mt-4">
        <AuthMessage error={error} />
      </div>

      <form action={requestPasswordReset} className="flex flex-col gap-3">
        <input
          type="email"
          name="email"
          placeholder="E-mail"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <button
          type="submit"
          className="h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink"
        >
          Enviar link
        </button>
      </form>

      <div className="mt-4 text-center text-[13px]">
        <Link href="/login" className="font-semibold text-ink">
          Voltar para o login
        </Link>
      </div>
    </div>
  );
}
