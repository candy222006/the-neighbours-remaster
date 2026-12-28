export type PharmacyProduct = {
  id: string;
  name: string;
  category: 'FIRST AID' | 'PERSONAL CARE' | 'EVERYDAY ESSENTIAL';
  price: number;
  /** Finite shelf allowance replenished at the start of each in-game day. */
  dailyStock: number;
  description: string;
  /** General, non-personalised label-reading information shared by Sahana. */
  counterNote: string;
};

export const PHARMACY_PRODUCTS: PharmacyProduct[] = [
  { id: 'bandage-strips', name: 'Adhesive bandage strips', category: 'FIRST AID', price: 35, dailyStock: 16, description: 'A small box of assorted everyday bandage strips for the home cupboard.', counterNote: '“For these, check the size and material on the box, and follow the pack directions. The strips are for minor everyday first-aid supplies; anything more serious needs proper medical attention.”' },
  { id: 'antiseptic-wipes', name: 'Antiseptic wipes', category: 'FIRST AID', price: 45, dailyStock: 10, description: 'Individually wrapped wipes. Check the packaging directions before use.', counterNote: '“Have a look at the label to confirm what the wipes are intended for. Some are for surfaces and some are for skin, so don’t assume they’re interchangeable.”' },
  { id: 'hand-sanitizer', name: 'Hand sanitizer', category: 'PERSONAL CARE', price: 55, dailyStock: 12, description: 'A pocket-sized bottle for when soap and water are not nearby.', counterNote: '“Check the label for the directions and any precautions. Keep the bottle closed between uses, and remember that washing with soap and water is still useful when your hands are visibly dirty.”' },
  { id: 'sunscreen', name: 'Everyday sunscreen', category: 'PERSONAL CARE', price: 180, dailyStock: 8, description: 'A general-use sunscreen. Choose according to the product label and your own needs.', counterNote: '“Compare the labelled protection level, expiry date and directions. Follow the product’s reapplication instructions, and choose one that suits your own needs.”' },
  { id: 'digital-thermometer', name: 'Digital thermometer', category: 'EVERYDAY ESSENTIAL', price: 125, dailyStock: 5, description: 'A basic household thermometer with instructions included in the box.', counterNote: '“The box explains the intended measurement method, cleaning instructions and battery details. Different models can work differently, so it’s worth reading the leaflet before the first use.”' }
];

export function getPharmacyProduct(productId: string): PharmacyProduct | undefined {
  return PHARMACY_PRODUCTS.find(product => product.id === productId);
}


export type PharmacyStockResult =
  | { ok: true; flags: string[]; remaining: number }
  | { ok: false; reason: 'invalid-quantity' | 'sold-out'; flags: string[]; remaining: number };

/** Shelf quantities are tracked per product and in-game day; a new day replenishes the shelves. */
export function getPharmacyStockRemaining(product: PharmacyProduct, dayIndex: number, flags: string[]): number {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
    !Number.isSafeInteger(product.dailyStock) || product.dailyStock < 0) return 0;
  const prefix = 'pharmacy-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  if (!Number.isSafeInteger(purchased) || purchased < 0) return 0;
  return Math.max(0, product.dailyStock - purchased);
}

/** Return updated flags without mutating save state; the caller commits only after payment succeeds. */
export function recordPharmacyPurchase(
  product: PharmacyProduct,
  dayIndex: number,
  flags: string[],
  quantity = 1
): PharmacyStockResult {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return { ok: false, reason: 'invalid-quantity', flags, remaining: getPharmacyStockRemaining(product, dayIndex, flags) };
  }
  const remaining = getPharmacyStockRemaining(product, dayIndex, flags);
  if (quantity > remaining) return { ok: false, reason: 'sold-out', flags, remaining };
  const prefix = 'pharmacy-purchased:' + dayIndex + ':' + product.id + ':';
  const recorded = flags.find(flag => flag.startsWith(prefix));
  const purchased = recorded ? Number(recorded.slice(prefix.length)) : 0;
  const nextFlags = flags.filter(flag => !flag.startsWith(prefix));
  nextFlags.push(prefix + (purchased + quantity));
  return { ok: true, flags: nextFlags, remaining: remaining - quantity };
}
