import Link from "next/link";
import { signInWithPassword, signInWithMagicLink } from "../actions";
import { AuthMessage } from "@/components/auth-message";
import { AuthSubmitButton } from "@/components/auth-submit-button";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; info?: string }>;
}) {
  const { error, info } = await searchParams;

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5">
      <h1 className="font-display text-lg font-bold text-ink">Entrar</h1>

      <div className="mt-4">
        <AuthMessage error={error} info={info} />
      </div>

      <form action={signInWithPassword} className="flex flex-col gap-3">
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
          placeholder="Senha"
          autoComplete="current-password"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <AuthSubmitButton pendingLabel="A entrar…">Entrar</AuthSubmitButton>
      </form>

      <form action={signInWithMagicLink} className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
        <input
          type="email"
          name="email"
          placeholder="Ou receba um link de acesso por e-mail"
          autoComplete="email"
          inputMode="email"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <AuthSubmitButton pendingLabel="A enviar link…" variant="secondary">
          Enviar link de acesso
        </AuthSubmitButton>
      </form>

      <div className="mt-4 flex justify-between text-[13px]">
        <Link href="/recuperar-senha" className="text-ink-soft underline">
          Esqueci minha senha
        </Link>
        <Link href="/cadastro" className="font-semibold text-ink">
          Criar conta
        </Link>
      </div>
    </div>
  );
}
