export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-bg px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="font-display text-2xl font-bold text-ink">NegócioAI</div>
          <div className="mt-1 text-sm text-ink-soft">Controle seu negócio sem complicação</div>
        </div>
        {children}
      </div>
    </div>
  );
}
