export const RAVI_STORE_STOCK_ITEM_IDS = [
  'parle-g',
  'good-day',
  'mixture',
  'soap',
  'tea-powder',
  'notebook',
  'eggs',
  'bread',
  'rava'
] as const;

export type RaviStoreStockItemId = typeof RAVI_STORE_STOCK_ITEM_IDS[number];

export type RaviStoreStockResult =
  | { ok: true; flags: string[]; remaining: number }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number };

const STOCK_PREFIX = 'ravi-store-stock-purchased:';

/** A small deterministic shelf allowance changes with each in-game day. */
export function getRaviStoreBaseStock(dayIndex: number, itemId: string): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return 0;
  const itemIndex = RAVI_STORE_STOCK_ITEM_IDS.indexOf(itemId as RaviStoreStockItemId);
  if (itemIndex < 0) return 0;
  return 2 + ((dayIndex % 5 + itemIndex * 2) % 5);
}

function getPurchasedQuantity(flags: readonly string[], dayIndex: number, itemId: string): number {
  const prefix = STOCK_PREFIX + dayIndex + ':' + itemId + ':';
  const recorded = flags.filter(flag => flag.startsWith(prefix));
  const quantities = recorded.map(flag => Number(flag.slice(prefix.length))).filter(value =>
    Number.isSafeInteger(value) && value >= 0
  );
  return quantities.length ? Math.max(...quantities) : 0;
}

/** Remaining stock is save-backed per item and world day; the next day starts with a fresh allowance. */
export function getRaviStoreStockRemaining(flags: readonly string[], dayIndex: number, itemId: string): number {
  const baseStock = getRaviStoreBaseStock(dayIndex, itemId);
  if (baseStock <= 0) return 0;
  return Math.max(0, baseStock - Math.min(baseStock, getPurchasedQuantity(flags, dayIndex, itemId)));
}

/** Return updated flags without mutating the save; the caller commits only after payment succeeds. */
export function recordRaviStorePurchase(
  flags: string[],
  dayIndex: number,
  itemId: string,
  quantity = 1
): RaviStoreStockResult {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(quantity) || quantity < 1 ||
    getRaviStoreBaseStock(dayIndex, itemId) <= 0) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getRaviStoreStockRemaining(flags, dayIndex, itemId) };
  }
  const remaining = getRaviStoreStockRemaining(flags, dayIndex, itemId);
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = STOCK_PREFIX + dayIndex + ':' + itemId + ':';
  const purchased = getPurchasedQuantity(flags, dayIndex, itemId);
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}

/** Preserve only the current day's finite shelf counts beyond the generic save-flag cap. */
export function retainRaviStoreStockFlags(
  flags: readonly string[],
  retainedFlags: readonly string[],
  currentDayIndex: number
): string[] {
  const prefix = STOCK_PREFIX + currentDayIndex + ':';
  return [...new Set([...retainedFlags, ...flags.filter(flag => flag.startsWith(prefix))])];
}
