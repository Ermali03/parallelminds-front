// Money is integer euro cents everywhere; it only becomes text at the edges.

const wholeEuro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const euroAndCents = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

/** "€1,200" for whole amounts, "€1,200.50" otherwise. */
export function formatEuro(cents: number): string {
  return (cents % 100 === 0 ? wholeEuro : euroAndCents).format(cents / 100);
}

/** The value for an input field: "1200" or "1200.50". */
export function centsToInput(cents: number): string {
  return cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2);
}

/**
 * Accepts what people actually type: "1200", "1.200", "1,200.50", "1.200,50", "€ 99".
 * The last separator followed by one or two digits is the decimal point.
 */
export function parseEuro(input: string): number | null {
  const cleaned = input.replace(/[€\s]/g, "");
  if (!/^\d[\d.,]*$/.test(cleaned)) return null;
  const decimal = cleaned.match(/[.,](\d{1,2})$/);
  const whole = (decimal ? cleaned.slice(0, decimal.index) : cleaned).replace(/[.,]/g, "");
  const cents = Number(whole) * 100 + (decimal ? Number(decimal[1].padEnd(2, "0")) : 0);
  return Number.isSafeInteger(cents) ? cents : null;
}
