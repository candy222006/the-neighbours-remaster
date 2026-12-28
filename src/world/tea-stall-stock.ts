export const TEA_STALL_STOCK_ITEM_IDS = ['tea', 'coffee', 'bajji'] as const;

export type TeaStallStockItemId = typeof TEA_STALL_STOCK_ITEM_IDS[number];

export type TeaStallStockResult =
  | { ok: true; flags: string[]; remaining: number }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number };

const STOCK_PREFIX = 'tea-stall-stock-purchased:';
const BASE_STOCK: Record<TeaStallStockItemId, number> = {
  tea: 20,
  coffee: 14,
  bajji: 10
};

/** Generous daily counter batches vary slightly by day without creating scarcity pressure. */
export function getTeaStallBaseStock(dayIndex: number, itemId: string): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
    !TEA_STALL_STOCK_ITEM_IDS.includes(itemId as TeaStallStockItemId)) return 0;
  const id = itemId as TeaStallStockItemId;
  const itemIndex = TEA_STALL_STOCK_ITEM_IDS.indexOf(id);
  return BASE_STOCK[id] + ((dayIndex + itemIndex * 2) % 4);
}

function getPurchasedQuantity(flags: readonly string[], dayIndex: number, itemId: string): number {
  const prefix = STOCK_PREFIX + dayIndex + ':' + itemId + ':';
  const quantities = flags.filter(flag => flag.startsWith(prefix))
    .map(flag => Number(flag.slice(prefix.length)))
    .filter(value => Number.isSafeInteger(value) && value >= 0);
  return quantities.length ? Math.max(...quantities) : 0;
}

/** Stock is tracked independently per existing menu item and world day. */
export function getTeaStallStockRemaining(flags: readonly string[], dayIndex: number, itemId: string): number {
  const baseStock = getTeaStallBaseStock(dayIndex, itemId);
  if (baseStock <= 0) return 0;
  return Math.max(0, baseStock - Math.min(baseStock, getPurchasedQuantity(flags, dayIndex, itemId)));
}

/** Return new flags without mutating the save; callers commit only after payment succeeds. */
export function recordTeaStallPurchase(
  flags: string[],
  dayIndex: number,
  itemId: string,
  quantity = 1
): TeaStallStockResult {
  const baseStock = getTeaStallBaseStock(dayIndex, itemId);
  if (baseStock <= 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getTeaStallStockRemaining(flags, dayIndex, itemId) };
  }
  const remaining = getTeaStallStockRemaining(flags, dayIndex, itemId);
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = STOCK_PREFIX + dayIndex + ':' + itemId + ':';
  const purchased = getPurchasedQuantity(flags, dayIndex, itemId);
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}

/** Preserve current-day tea-stall stock beyond the general save-flag retention window. */
export function retainTeaStallStockFlags(
  flags: readonly string[],
  retainedFlags: readonly string[],
  currentDayIndex: number
): string[] {
  const prefix = STOCK_PREFIX + currentDayIndex + ':';
  return [...new Set([...retainedFlags, ...flags.filter(flag => flag.startsWith(prefix))])];
}
