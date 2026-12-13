import type { Cents } from "./money.ts";

/** Rounds to the nearest cent. */
export const withTax = (amount: Cents, rate: number): Cents => Math.round(amount * (1 + rate));
