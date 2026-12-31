const formatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatBRL(value: number | string) {
  const amount = Number(value);
  return Number.isFinite(amount) ? formatter.format(amount) : "0,00";
}
