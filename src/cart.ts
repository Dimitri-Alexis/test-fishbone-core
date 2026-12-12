import type { Cents } from "./money.ts";

export interface Line {
  name: string;
  price: Cents;
  quantity: number;
}

export function total(lines: Line[]): Cents {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
