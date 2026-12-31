const MAX_AMOUNT = 9_999_999_999.99;

/**
 * Parser monetário BR explícito. Aceita:
 * 125 | 125,5 | 125,50 | 1.234 | 1.234,56 | 1234.56 | R$ 89,90
 * Rejeita sinal, exponencial, hex, letras e mais de 2 casas decimais.
 * "1.234" é milhar BR; "1234.56" mantém compatibilidade com defaultValue numérico.
 */
export function parseBRLAmount(value) {
  if (typeof value !== "string") return null;
  const raw = value.trim().replace(/^R\$\s*/i, "").replace(/[\s\u00a0]/g, "");
  if (!raw || raw.length > 24) return null;

  let normalized = null;
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(raw)) {
    normalized = raw.replace(/\./g, "").replace(",", ".");
  } else if (/^\d+(?:,\d{1,2})?$/.test(raw)) {
    normalized = raw.replace(",", ".");
  } else if (/^\d+\.\d{1,2}$/.test(raw)) {
    normalized = raw;
  }
  if (normalized === null) return null;

  const amount = Number(normalized);
  if (!Number.isFinite(amount) || amount <= 0 || amount > MAX_AMOUNT) return null;
  return Math.round(amount * 100) / 100;
}

export function isUuid(value) {
  return typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
