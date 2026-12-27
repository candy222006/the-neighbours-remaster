export type ClothingShopItem = {
  outfitId: string;
  price: number;
  note: string;
};

export const CLOTHING_SHOP_ITEMS: readonly ClothingShopItem[] = [
  { outfitId: 'weekend-linen', price: 220, note: 'A light, easy set for warm afternoons.' },
  { outfitId: 'smart-casual', price: 320, note: 'A neat option for dinners and occasions.' },
  { outfitId: 'monsoon-casual', price: 280, note: 'A practical layer for breezy, rainy days.' }
];

export type ClothingEconomyState = {
  wallet: number;
  inventory: Record<string, number>;
  transactions: { id: string; kind: 'purchase' | 'income'; amount: number; description: string; itemId?: string; quantity?: number; balanceAfter: number }[];
};

export type ClothingWardrobeState = {
  ownedOutfitIds: string[];
  equippedOutfitId: string;
};

export function purchaseClothingOutfit(
  economy: ClothingEconomyState,
  wardrobe: ClothingWardrobeState,
  outfitId: string
):
  | { ok: true; economy: ClothingEconomyState; wardrobe: ClothingWardrobeState }
  | { ok: false; reason: 'unknown-outfit' | 'already-owned' | 'insufficient-funds' | 'invalid-state'; economy: ClothingEconomyState; wardrobe: ClothingWardrobeState } {
  const item = CLOTHING_SHOP_ITEMS.find(candidate => candidate.outfitId === outfitId);
  if (!item) return { ok: false, reason: 'unknown-outfit', economy, wardrobe };
  if (!Number.isSafeInteger(item.price) || item.price <= 0 ||
      !Number.isSafeInteger(economy.wallet) || economy.wallet < 0 ||
      !Array.isArray(economy.transactions) || !economy.inventory || typeof economy.inventory !== 'object' ||
      !Array.isArray(wardrobe.ownedOutfitIds) || typeof wardrobe.equippedOutfitId !== 'string') {
    return { ok: false, reason: 'invalid-state', economy, wardrobe };
  }
  if (wardrobe.ownedOutfitIds.includes(outfitId)) {
    return { ok: false, reason: 'already-owned', economy, wardrobe };
  }
  if (economy.wallet < item.price) {
    return { ok: false, reason: 'insufficient-funds', economy, wardrobe };
  }
  const balanceAfter = economy.wallet - item.price;
  const transaction = {
    id: 'purchase-' + (economy.transactions.length + 1),
    kind: 'purchase' as const,
    amount: -item.price,
    description: 'Clothing shop · ' + outfitId,
    balanceAfter
  };
  return {
    ok: true,
    economy: {
      ...economy,
      wallet: balanceAfter,
      inventory: { ...economy.inventory },
      transactions: [...economy.transactions, transaction].slice(-100)
    },
    wardrobe: {
      ...wardrobe,
      ownedOutfitIds: [...wardrobe.ownedOutfitIds, outfitId]
    }
  };
}
