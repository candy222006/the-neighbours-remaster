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

export type BakeryPeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
export type BakeryCustomerPresence = {
  description: string;
  seatingAvailable: boolean;
};

/** Deterministic ambient bakery customers; no named NPC, relationship or story state is created. */
export function getBakeryCustomerPresence(period: BakeryPeriod, dayIndex: number): BakeryCustomerPresence {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) {
    return { description: 'Kavya is tidying the counter between orders.', seatingAvailable: false };
  }
  const alternate = dayIndex % 2 === 1;
  if (period === 'MORNING') {
    return alternate
      ? { description: 'A neighbour in office clothes picks up a paper bag while a student studies the chalk menu.', seatingAvailable: true }
      : { description: 'A college student waits near the counter as a neighbour chooses the morning buns.', seatingAvailable: false };
  }
  if (period === 'AFTERNOON') {
    return alternate
      ? { description: 'A parent and child share a vegetable puff near the window.', seatingAvailable: true }
      : { description: 'Two neighbours linger over coffee while the afternoon tray cools.', seatingAvailable: true };
  }
  if (period === 'EVENING') {
    return alternate
      ? { description: 'A couple of regulars collect their evening snacks before heading home.', seatingAvailable: true }
      : { description: 'The little tables are busy with customers stopping in after work.', seatingAvailable: false };
  }
  return { description: 'The chairs are being tucked away and Kavya is finishing the day’s clean-up.', seatingAvailable: false };
}
