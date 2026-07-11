import { registerPaywallClick } from "./actions";

const BENEFITS = [
  "Lançamentos ilimitados",
  "Categorização automática por IA",
  "Clientes ilimitados",
  "Estimador de MEI/DAS",
  "Suporte prioritário",
];

export default async function PlanoPage({
  searchParams,
}: {
  searchParams: Promise<{ clicked?: string }>;
}) {
  const { clicked } = await searchParams;

  return (
    <div>
      <h1 className="font-display text-lg font-bold text-ink">NegócioAI Pro</h1>
      <p className="mt-1 text-[13px] text-ink-soft">
        Ainda em fase de teste — sem cobrança real.
      </p>

      {clicked && (
        <div className="mt-4 rounded-[10px] bg-income/10 px-3 py-2 text-[13px] text-income">
          Registramos seu interesse! Ainda não cobramos nada nesta fase — é só para entendermos
          a demanda.
        </div>
      )}

      <div className="mt-4 rounded-[20px] border border-border bg-surface p-5">
        <div className="font-mono text-3xl font-semibold text-ink">
          R$ 19<span className="text-base font-normal text-ink-soft">/mês</span>
        </div>

        <ul className="mt-4 flex flex-col gap-2">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-2 text-[13px] text-ink">
              <span className="text-income">✓</span> {benefit}
            </li>
          ))}
        </ul>

        <form action={registerPaywallClick} className="mt-5">
          <button
            type="submit"
            className="h-[42px] w-full rounded-[10px] bg-gold text-sm font-bold text-ink"
          >
            Assinar
          </button>
        </form>
      </div>
    </div>
  );
}
