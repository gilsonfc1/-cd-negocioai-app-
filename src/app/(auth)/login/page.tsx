import Link from "next/link";
import { signInWithPassword, signInWithMagicLink } from "../actions";
import { AuthMessage } from "@/components/auth-message";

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
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <input
          type="password"
          name="password"
          placeholder="Senha"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <button
          type="submit"
          className="h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink"
        >
          Entrar
        </button>
      </form>

      <form action={signInWithMagicLink} className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
        <input
          type="email"
          name="email"
          placeholder="Ou receba um link de acesso por e-mail"
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <button
          type="submit"
          className="h-[42px] rounded-[10px] border border-border bg-bg text-sm font-semibold text-ink-soft"
        >
          Enviar link de acesso
        </button>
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
