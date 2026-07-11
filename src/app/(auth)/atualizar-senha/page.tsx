import { updatePassword } from "../actions";
import { AuthMessage } from "@/components/auth-message";

export default async function AtualizarSenhaPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5">
      <h1 className="font-display text-lg font-bold text-ink">Nova senha</h1>
      <p className="mt-1 text-[13px] text-ink-soft">Escolha uma nova senha para sua conta.</p>

      <div className="mt-4">
        <AuthMessage error={error} />
      </div>

      <form action={updatePassword} className="flex flex-col gap-3">
        <input
          type="password"
          name="password"
          placeholder="Nova senha (mínimo 6 caracteres)"
          minLength={6}
          required
          className="h-[42px] rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
        <button
          type="submit"
          className="h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink"
        >
          Salvar nova senha
        </button>
      </form>
    </div>
  );
}
