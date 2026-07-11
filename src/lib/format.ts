export function formatBRL(value: number | string) {
  return Number(value).toFixed(2).replace(".", ",");
}
