export function AuthMessage({ error, info }: { error?: string; info?: string }) {
  if (!error && !info) return null;

  return (
    <div
      className={`mb-4 rounded-[10px] px-3 py-2 text-[13px] leading-snug ${
        error ? "bg-expense/10 text-expense" : "bg-income/10 text-income"
      }`}
    >
      {error ?? info}
    </div>
  );
}
