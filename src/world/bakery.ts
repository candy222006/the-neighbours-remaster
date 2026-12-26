export type BakeryProduct = {
  id: string;
  name: string;
  category: 'BAKED FRESH' | 'SAVOURY' | 'SWEET' | 'DRINK';
  price: number;
  /** Finite fresh-batch allowance; null means prepared to order. */
  dailyStock: number | null;
  description: string;
};

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  { id: 'banana-bun', name: 'Banana bun', category: 'BAKED FRESH', price: 20, dailyStock: 14, description: 'Soft, lightly sweet and still warm near the centre.' },
  { id: 'veg-puff', name: 'Vegetable puff', category: 'SAVOURY', price: 25, dailyStock: 12, description: 'Flaky pastry with a gently spiced potato and vegetable filling.' },
  { id: 'coconut-bun', name: 'Coconut bun', category: 'SWEET', price: 22, dailyStock: 10, description: 'A soft bun with a toasted coconut filling.' },
  { id: 'plum-cake', name: 'Plum cake slice', category: 'SWEET', price: 40, dailyStock: 8, description: 'A dense slice with dried fruit and a little spice.' },
  { id: 'filter-coffee', name: 'Filter coffee', category: 'DRINK', price: 25, dailyStock: null, description: 'Freshly poured, strong and served in a small steel tumbler.' }
];

export function getBakeryProduct(productId: string): BakeryProduct | undefined {
  return BAKERY_PRODUCTS.find(product => product.id === productId);
}


export type BakeryStockResult =
  | { ok: true; flags: string[]; remaining: number | null }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number | null };

/** Fresh baked goods are counted by world day; drinks prepared to order have no finite batch. */
export function getBakeryStockRemaining(product: BakeryProduct, dayIndex: number, flags: string[]): number | null {
  if (product.dailyStock === null) return null;
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return 0;
  if (!Number.isSafeInteger(product.dailyStock) || product.dailyStock < 0) return 0;
  const prefix = 'bakery-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  if (!Number.isSafeInteger(purchased) || purchased < 0) return 0;
  return Math.max(0, product.dailyStock - purchased);
}

/** Return updated flags without mutating save state; the caller commits after payment succeeds. */
export function recordBakeryPurchase(product: BakeryProduct, dayIndex: number, flags: string[], quantity = 1): BakeryStockResult {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getBakeryStockRemaining(product, dayIndex, flags) };
  }
  const remaining = getBakeryStockRemaining(product, dayIndex, flags);
  if (remaining === null) return { ok: true, flags, remaining: null };
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = 'bakery-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}
