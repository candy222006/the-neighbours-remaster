export type CafeProduct = {
  id: string;
  name: string;
  category: 'COFFEE & TEA' | 'COLD DRINKS' | 'LIGHT FOOD';
  price: number;
  description: string;
  /** Finite counter stock replenished at the start of each in-game day. */
  dailyStock: number;
};

export const CAFE_PRODUCTS: CafeProduct[] = [
  { id: 'cafe-filter-coffee', name: 'Filter coffee', category: 'COFFEE & TEA', price: 30, dailyStock: 18, description: 'Strong coffee poured into a small ceramic cup.' },
  { id: 'cafe-ginger-tea', name: 'Ginger tea', category: 'COFFEE & TEA', price: 25, dailyStock: 16, description: 'A warm cup with fresh ginger and a little milk.' },
  { id: 'cafe-lime-soda', name: 'Fresh lime soda', category: 'COLD DRINKS', price: 35, dailyStock: 10, description: 'A tall glass with lime, ice and a little fizz.' },
  { id: 'cafe-veg-sandwich', name: 'Grilled vegetable sandwich', category: 'LIGHT FOOD', price: 70, dailyStock: 8, description: 'Toasted bread with vegetables and a little chutney.' },
  { id: 'cafe-cake', name: 'Cake slice', category: 'LIGHT FOOD', price: 45, dailyStock: 7, description: 'A soft slice from the day’s small cake selection.' }
];

export const CAFE_SEATS = [
  { id: 'window', name: 'Window table', description: 'A quiet table facing the street. You can watch the lane without feeling part of its noise.' },
  { id: 'corner', name: 'Corner table', description: 'A small table near the bookshelf, slightly away from the counter and the afternoon rush.' },
  { id: 'outside', name: 'Outside bench', description: 'A shaded bench just beyond the front awning. The breeze carries the smell of wet pavement.' }
] as const;

export type CafePeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
export type CafeCustomerPresence = {
  open: boolean;
  label: string;
  description: string;
  occupiedSeatIds: string[];
};

/** Deterministic daily crowd rhythm; named story residents remain governed by their own schedules. */
export function getCafeCustomerPresence(period: CafePeriod | string, dayIndex: number): CafeCustomerPresence {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !['MORNING', 'AFTERNOON', 'EVENING'].includes(period)) {
    return { open: false, label: 'CLOSED', description: 'The shutters are down for the night. Nikhil has finished for today; the café will open again tomorrow morning.', occupiedSeatIds: [] };
  }
  if (period === 'MORNING') {
    return dayIndex % 3 === 0
      ? { open: true, label: 'A QUIET MORNING', description: 'One regular has settled near the bookshelf with a newspaper. The rest of the café is still waking up.', occupiedSeatIds: ['corner'] }
      : { open: true, label: 'JUST WAKING UP', description: 'The first cups are going out. There is plenty of room, and the coffee machine has only just started humming.', occupiedSeatIds: [] };
  }
  if (period === 'AFTERNOON') {
    return dayIndex % 3 === 0
      ? { open: true, label: 'THE LUNCH-TIME RUSH', description: 'A few customers are finishing lunch and chatting over their drinks. The window and corner tables are occupied.', occupiedSeatIds: ['window', 'corner'] }
      : { open: true, label: 'A STEADY AFTERNOON', description: 'A couple of customers are taking a break from their errands. The corner table is occupied, but the window and outside bench are free.', occupiedSeatIds: ['corner'] };
  }
  if (dayIndex % 7 === 2) {
    return { open: true, label: 'A LIVELY EVENING', description: 'A small group of college friends has gathered near the counter. Their conversation drifts between classes and weekend plans.', occupiedSeatIds: ['corner', 'outside'] };
  }
  return dayIndex % 2 === 0
    ? { open: true, label: 'A BUSY EVENING', description: 'The after-work crowd has arrived. A few customers are lingering over their cups near the window.', occupiedSeatIds: ['window', 'corner'] }
    : { open: true, label: 'A CALM EVENING', description: 'The rush has eased. Someone is reading by the window while Nikhil tidies the counter.', occupiedSeatIds: ['window'] };
}

export function getCafeProduct(productId: string): CafeProduct | undefined {
  return CAFE_PRODUCTS.find(product => product.id === productId);
}

export type CafeStockResult =
  | { ok: true; flags: string[]; remaining: number }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number };

/** Product stock is independent and replenishes on the next in-game day. */
export function getCafeStockRemaining(product: CafeProduct, dayIndex: number, flags: string[]): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
    !Number.isSafeInteger(product.dailyStock) || product.dailyStock < 0) return 0;
  const prefix = 'cafe-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  if (!Number.isSafeInteger(purchased) || purchased < 0) return 0;
  return Math.max(0, product.dailyStock - purchased);
}

/** Calculate stock changes without mutating flags; callers commit only after payment succeeds. */
export function recordCafePurchase(
  product: CafeProduct,
  dayIndex: number,
  flags: string[],
  quantity = 1
): CafeStockResult {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getCafeStockRemaining(product, dayIndex, flags) };
  }
  const remaining = getCafeStockRemaining(product, dayIndex, flags);
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = 'cafe-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}
