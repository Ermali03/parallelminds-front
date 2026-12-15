import { parseEuro } from "@/lib/money";

// Line arithmetic for the editor's live preview and the server's validation. Stored invoices are
// totalled by the database (line_cents, invoice_totals), with the same rounding as here.

/** "1", "1.5" or "1,5" → a positive quantity with at most two decimals, or null. */
export function parseQuantity(value: string | undefined): number | null {
  const quantity = Number((value ?? "").trim().replace(",", "."));
  return Number.isFinite(quantity) && quantity > 0 && quantity <= 100_000 ? Math.round(quantity * 100) / 100 : null;
}

export function previewTotals(lines: { quantity: string; price: string }[], vatRate: string) {
  const net = lines.reduce((sum, line) => {
    const quantity = parseQuantity(line.quantity);
    const price = parseEuro(line.price);
    return quantity === null || price === null ? sum : sum + Math.round(quantity * price);
  }, 0);
  const rate = Number(vatRate.replace(",", "."));
  const vat = Number.isFinite(rate) ? Math.round((net * rate) / 100) : 0;
  return { net, vat, gross: net + vat };
}
