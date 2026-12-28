export type MarketStall = {
  id: string;
  name: string;
  residentId: string;
  vendor: string;
  role: string;
  greeting: string;
  freshToday: string;
};

export type MarketProduct = {
  id: string;
  stallId: string;
  name: string;
  price: number;
  dailyStock: number;
  description: string;
};

export const MARKET_STALLS: MarketStall[] = [
  {
    id: 'produce',
    name: 'Fresh produce',
    residentId: 'ramesh-market-vendor',
    vendor: 'Ramesh',
    role: 'Fruit and vegetable seller',
    greeting: 'Ramesh straightens a crate and gives you a quick nod. “Take your time. Everything came in early today.”',
    freshToday: 'The small bananas are particularly good today. The tomatoes came from a nearby farm this morning.'
  },
  {
    id: 'spices',
    name: 'Greens and spices',
    residentId: 'leela-market-vendor',
    vendor: 'Leela',
    role: 'Greens and household produce',
    greeting: 'Leela is sorting a bundle of curry leaves. “Careful near the basket; the leaves are still damp.”',
    freshToday: 'The curry leaves are fresh, and the coconuts are from the morning delivery. The green chillies are a little sharper than usual.'
  }
];

export const MARKET_PRODUCTS: MarketProduct[] = [
  { id: 'market-bananas', stallId: 'produce', name: 'Small bananas', price: 30, dailyStock: 8, description: 'A small bunch of ripe local bananas.' },
  { id: 'market-tomatoes', stallId: 'produce', name: 'Tomatoes', price: 35, dailyStock: 8, description: 'A half-kilo paper bag of firm red tomatoes.' },
  { id: 'market-spinach', stallId: 'produce', name: 'Spinach bunch', price: 20, dailyStock: 6, description: 'A fresh bunch wrapped in a damp leaf.' },
  { id: 'market-curry-leaves', stallId: 'spices', name: 'Curry leaves', price: 10, dailyStock: 10, description: 'A fragrant bundle, tied with a thin strip of fibre.' },
  { id: 'market-green-chillies', stallId: 'spices', name: 'Green chillies', price: 15, dailyStock: 6, description: 'A small paper packet of green chillies.' },
  { id: 'market-coconut', stallId: 'spices', name: 'Coconut', price: 25, dailyStock: 5, description: 'One fresh coconut from the morning delivery.' }
];

export function getMarketStall(stallId: string): MarketStall | undefined {
  return MARKET_STALLS.find(stall => stall.id === stallId);
}

export function getMarketProduct(productId: string): MarketProduct | undefined {
  return MARKET_PRODUCTS.find(product => product.id === productId);
}

export type MarketPricePeriod = 'MORNING' | 'AFTERNOON';

/** A tiny deterministic daily/period adjustment keeps market prices lively without meaningful price shocks. */
export function getMarketDailyPrice(product: MarketProduct, dayIndex: number, period: MarketPricePeriod): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return product.price;
  const productIndex = MARKET_PRODUCTS.findIndex(item => item.id === product.id);
  if (productIndex < 0) return product.price;
  const periodOffset = period === 'AFTERNOON' ? 1 : 0;
  const adjustment = ((dayIndex + productIndex + periodOffset) % 3) - 1;
  return Math.max(1, product.price + adjustment);
}


export type MarketStockResult =
  | { ok: true; flags: string[]; remaining: number }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number };

/** Daily stock is tracked in save-backed flags and replenishes when the world day changes. */
export function getMarketStockRemaining(product: MarketProduct, dayIndex: number, flags: string[]): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return 0;
  if (!Number.isSafeInteger(product.dailyStock) || product.dailyStock < 0) return 0;
  const prefix = 'market-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  if (!Number.isSafeInteger(purchased) || purchased < 0) return 0;
  return Math.max(0, product.dailyStock - purchased);
}

/** Returns a new flag list; the caller commits it only after the wallet transaction succeeds. */
export function recordMarketPurchase(
  product: MarketProduct,
  dayIndex: number,
  flags: string[],
  quantity = 1
): MarketStockResult {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getMarketStockRemaining(product, dayIndex, flags) };
  }
  const remaining = getMarketStockRemaining(product, dayIndex, flags);
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = 'market-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}
