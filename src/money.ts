/** Amounts are whole cents, so that sums stay exact. */
export type Cents = number;

export function format(amount: Cents, currency = "EUR"): string {
  return new Intl.NumberFormat("en", { style: "currency", currency }).format(amount / 100);
}
