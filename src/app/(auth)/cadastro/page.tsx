import Link from "next/link";
import { signUp } from "../actions";
import { AuthMessage } from "@/components/auth-message";
import { AuthSubmitButton } from "@/components/auth-submit-button";

export default async function CadastroPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5">
      <h1 className="font-display text-lg font-bold text-ink">Criar conta</h1>

      <div className="mt-4">
        <AuthMessage error={error} />
      </div>

      <form action={signUp} className="flex flex-col gap-3">
        <input
          type="email"
          name="email"
          placeholder="E-mail"
          autoComplete="email"
          inputMode="email"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <input
          type="password"
          name="password"
          placeholder="Senha (mínimo 6 caracteres)"
          autoComplete="new-password"
          minLength={6}
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <AuthSubmitButton pendingLabel="A criar conta…">Criar conta</AuthSubmitButton>
      </form>

      <div className="mt-4 text-center text-[13px]">
        <span className="text-ink-soft">Já tem conta? </span>
        <Link href="/login" className="font-semibold text-ink">
          Entrar
        </Link>
      </div>
    </div>
  );
}
