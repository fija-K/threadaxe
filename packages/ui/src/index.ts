export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format integer INR paise (e.g. 149900 -> "₹1,499"). */
export function formatInrFromPaise(amountPaise: number): string {
  const rupees = Math.round(amountPaise / 100);
  return `₹${rupees.toLocaleString("en-IN")}`;
}

export function calculateDiscountPercent(mrpPaise: number | undefined, pricePaise: number): number {
  if (!mrpPaise || mrpPaise <= pricePaise) return 0;
  return Math.round(((mrpPaise - pricePaise) / mrpPaise) * 100);
}

export function calculateBundleDiscountPaise(totalQty: number, subtotalPaise: number): number {
  if (totalQty >= 3) return Math.round(subtotalPaise * 0.15);
  if (totalQty === 2) return Math.round(subtotalPaise * 0.1);
  return 0;
}
