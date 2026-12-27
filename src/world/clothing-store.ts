import type { EconomyState } from '../story/types';
import { recordExpense } from '../story/economy';
import { getWardrobeOutfit, type OutfitId, type WardrobeState } from './wardrobe';

export type ClothingStoreItem = {
  outfitId: OutfitId;
  price: number;
  label: string;
};

export const MITRA_GARMENTS_CATALOGUE: readonly ClothingStoreItem[] = [
  { outfitId: 'cotton-polo', price: 299, label: 'Everyday cotton set' },
  { outfitId: 'monsoon-overshirt', price: 449, label: 'Monsoon overshirt set' },
  { outfitId: 'indigo-weekend', price: 599, label: 'Indigo weekend set' }
];

export const PREMIUM_BOUTIQUE_CATALOGUE: readonly ClothingStoreItem[] = [
  { outfitId: 'tailored-linen', price: 699, label: 'Tailored linen set' },
  { outfitId: 'evening-oxford', price: 899, label: 'Evening Oxford set' },
  { outfitId: 'heritage-weave', price: 1199, label: 'Heritage weave set' }
];

export type ClothingPurchaseResult =
  | { ok: true; economy: EconomyState; wardrobe: WardrobeState; outfitId: OutfitId; price: number }
  | { ok: false; reason: 'not-for-sale' | 'already-owned' | 'insufficient-funds' | 'invalid-state'; economy: EconomyState; wardrobe: WardrobeState };

/**
 * Clothing is a wardrobe unlock, not a bag item. Charge the existing wallet
 * once, record the purchase in the normal transaction ledger, then add the
 * complete outfit to ownership without equipping it automatically.
 */
export function purchaseClothingOutfit(
  economy: EconomyState,
  wardrobe: WardrobeState,
  outfitId: string
): ClothingPurchaseResult {
  const item = MITRA_GARMENTS_CATALOGUE.find(candidate => candidate.outfitId === outfitId);
  const outfit = getWardrobeOutfit(outfitId);
  if (!item || !outfit) return { ok: false, reason: 'not-for-sale', economy, wardrobe };
  if (wardrobe.ownedOutfitIds.includes(item.outfitId)) {
    return { ok: false, reason: 'already-owned', economy, wardrobe };
  }

  const purchase = recordExpense(economy, item.price, outfit.name + ' at Mitra Garments');
  if (!purchase.ok) {
    return {
      ok: false,
      reason: purchase.reason === 'insufficient-funds' ? 'insufficient-funds' : 'invalid-state',
      economy,
      wardrobe
    };
  }

  return {
    ok: true,
    economy: purchase.state,
    wardrobe: {
      ...wardrobe,
      ownedOutfitIds: [...wardrobe.ownedOutfitIds, item.outfitId]
    },
    outfitId: item.outfitId,
    price: item.price
  };
}


/** Purchase a premium outfit through the same atomic wallet/ledger contract as Mitra. */
export function purchaseBoutiqueOutfit(
  economy: EconomyState,
  wardrobe: WardrobeState,
  outfitId: string
): ClothingPurchaseResult {
  const item = PREMIUM_BOUTIQUE_CATALOGUE.find(candidate => candidate.outfitId === outfitId);
  const outfit = getWardrobeOutfit(outfitId);
  if (!item || !outfit) return { ok: false, reason: 'not-for-sale', economy, wardrobe };
  if (wardrobe.ownedOutfitIds.includes(item.outfitId)) return { ok: false, reason: 'already-owned', economy, wardrobe };
  const purchase = recordExpense(economy, item.price, outfit.name + ' at The Premium Boutique');
  if (!purchase.ok) return {
    ok: false,
    reason: purchase.reason === 'insufficient-funds' ? 'insufficient-funds' : 'invalid-state',
    economy,
    wardrobe
  };
  return {
    ok: true,
    economy: purchase.state,
    wardrobe: { ...wardrobe, ownedOutfitIds: [...wardrobe.ownedOutfitIds, item.outfitId] },
    outfitId: item.outfitId,
    price: item.price
  };
}
