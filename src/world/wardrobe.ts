export type OutfitCategory = 'home' | 'everyday' | 'outing' | 'occasion';
export type OutfitShop = 'starter' | 'everyday-store' | 'premium-boutique';

export type WardrobeOutfit = {
  id: string;
  name: string;
  category: OutfitCategory;
  description: string;
  price: number;
  shop: OutfitShop;
};

export type WardrobeState = {
  ownedOutfitIds: string[];
  equippedOutfitId: string;
};

export const WARDROBE_OUTFITS: readonly WardrobeOutfit[] = [
  {
    id: 'home-cotton-set',
    name: 'Soft cotton home set',
    category: 'home',
    description: 'A relaxed cotton T-shirt and comfortable lounge trousers for slow mornings at home.',
    price: 0,
    shop: 'starter'
  },
  {
    id: 'everyday-shirt',
    name: 'Everyday shirt and trousers',
    category: 'everyday',
    description: 'A neat, familiar shirt with easy everyday trousers. Comfortable without looking careless.',
    price: 0,
    shop: 'starter'
  },
  {
    id: 'weekend-casual',
    name: 'Weekend casual',
    category: 'outing',
    description: 'A clean casual combination for a café visit, a walk or an unplanned afternoon around town.',
    price: 0,
    shop: 'starter'
  },
  {
    id: 'linen-evening-shirt',
    name: 'Linen evening shirt',
    category: 'outing',
    description: 'A breathable, well-cut linen shirt for warm evenings and relaxed dinners.',
    price: 480,
    shop: 'everyday-store'
  },
  {
    id: 'monsoon-overshirt',
    name: 'Monsoon overshirt',
    category: 'everyday',
    description: 'A light overshirt that layers comfortably over a T-shirt when the coastal air turns cool.',
    price: 650,
    shop: 'everyday-store'
  },
  {
    id: 'tailored-kurta-set',
    name: 'Tailored kurta set',
    category: 'occasion',
    description: 'A refined, tailored kurta and trouser combination for a family gathering or special occasion.',
    price: 1850,
    shop: 'premium-boutique'
  },
  {
    id: 'coastal-evening-set',
    name: 'Coastal evening set',
    category: 'occasion',
    description: 'A premium smart-casual set with a structured shirt and tailored trousers.',
    price: 2400,
    shop: 'premium-boutique'
  }
];

const STARTER_OUTFITS = ['home-cotton-set', 'everyday-shirt', 'weekend-casual'] as const;
const DEFAULT_EQUIPPED_OUTFIT = 'everyday-shirt';

export function createInitialWardrobeState(): WardrobeState {
  return {
    ownedOutfitIds: [...STARTER_OUTFITS],
    equippedOutfitId: DEFAULT_EQUIPPED_OUTFIT
  };
}

export function normalizeWardrobeState(value: unknown): WardrobeState {
  const candidate = value && typeof value === 'object'
    ? value as Record<string, unknown>
    : {};
  const validIds = new Set(WARDROBE_OUTFITS.map(outfit => outfit.id));
  const supplied = Array.isArray(candidate.ownedOutfitIds)
    ? candidate.ownedOutfitIds.filter((id): id is string => typeof id === 'string' && validIds.has(id))
    : [];
  const ownedOutfitIds = [...new Set([...STARTER_OUTFITS, ...supplied])];
  const equippedOutfitId = typeof candidate.equippedOutfitId === 'string' &&
    ownedOutfitIds.includes(candidate.equippedOutfitId)
      ? candidate.equippedOutfitId
      : DEFAULT_EQUIPPED_OUTFIT;
  return { ownedOutfitIds, equippedOutfitId };
}

export function equipWardrobeOutfit(state: WardrobeState, outfitId: string): WardrobeState | null {
  if (!state.ownedOutfitIds.includes(outfitId)) return null;
  if (!WARDROBE_OUTFITS.some(outfit => outfit.id === outfitId)) return null;
  return { ...state, ownedOutfitIds: [...state.ownedOutfitIds], equippedOutfitId: outfitId };
}

export function addWardrobeOutfit(state: WardrobeState, outfitId: string): WardrobeState | null {
  if (!WARDROBE_OUTFITS.some(outfit => outfit.id === outfitId)) return null;
  if (state.ownedOutfitIds.includes(outfitId)) return null;
  return { ...state, ownedOutfitIds: [...state.ownedOutfitIds, outfitId] };
}

export function getWardrobeOutfit(outfitId: string): WardrobeOutfit | null {
  return WARDROBE_OUTFITS.find(outfit => outfit.id === outfitId) ?? null;
}

export function getOwnedWardrobeOutfits(state: WardrobeState): WardrobeOutfit[] {
  return state.ownedOutfitIds
    .map(id => getWardrobeOutfit(id))
    .filter((outfit): outfit is WardrobeOutfit => outfit !== null);
}
