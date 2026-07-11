import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "../(auth)/actions";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-3">
        <Link href="/dashboard" className="font-display text-base font-bold text-ink">
          NegócioAI
        </Link>
        <nav className="flex items-center gap-4 text-[13px] font-medium text-ink-soft">
          <Link href="/dashboard">Início</Link>
          <Link href="/lancamentos">Lançamentos</Link>
          <Link href="/clientes">Clientes</Link>
          <Link href="/mei-das">MEI/DAS</Link>
          <Link href="/plano">Plano</Link>
          <form action={signOut}>
            <button type="submit">Sair</button>
          </form>
        </nav>
      </header>

      <main className="flex flex-1 flex-col px-5 py-6">
        <div className="mx-auto w-full max-w-sm flex-1">{children}</div>
      </main>
    </div>
  );
}
