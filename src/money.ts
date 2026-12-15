/** Amounts are whole cents, so that sums stay exact. */
export type Cents = number;

export function format(amount: Cents, currency = "EUR", locale = "en"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount / 100);
}
