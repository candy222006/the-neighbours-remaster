export type OutfitId = 'everyday-cotton' | 'weekend-linen' | 'smart-casual' | 'cotton-polo' | 'monsoon-overshirt' | 'indigo-weekend';

export type WardrobeOutfit = {
  id: OutfitId;
  name: string;
  description: string;
  pieces: string[];
  palette: string;
  mood: string;
};

export type WardrobeState = {
  ownedOutfitIds: OutfitId[];
  equippedOutfitId: OutfitId;
};

/**
 * Complete outfit sets keep the first wardrobe slice simple and first-person.
 * These are catalogue descriptions, not character illustrations or avatar assets.
 */
export const WARDROBE_OUTFITS: readonly WardrobeOutfit[] = [
  {
    id: 'everyday-cotton',
    name: 'Everyday cotton',
    description: 'An easy, breathable combination for an ordinary day around the neighbourhood.',
    pieces: ['Muted olive cotton shirt', 'Soft cream T-shirt', 'Charcoal straight-fit trousers', 'Simple neutral sneakers'],
    palette: 'Olive · cream · charcoal',
    mood: 'Relaxed everyday'
  },
  {
    id: 'weekend-linen',
    name: 'Easy weekend',
    description: 'A light linen shirt and comfortable trousers for a slow afternoon or a café visit.',
    pieces: ['Sand-coloured linen shirt', 'Deep navy chinos', 'Canvas low-top shoes'],
    palette: 'Sand · navy · canvas',
    mood: 'Casual weekend'
  },
  {
    id: 'smart-casual',
    name: 'Smart casual',
    description: 'A clean, understated outfit that feels a little more put-together without being formal.',
    pieces: ['Pale blue button-down shirt', 'Dark tailored trousers', 'Clean low-top shoes'],
    palette: 'Pale blue · dark slate',
    mood: 'Neat and understated'
  },
  {
    id: 'cotton-polo',
    name: 'Everyday polo set',
    description: 'A soft cotton polo with easy straight-fit trousers for errands, an ordinary afternoon or a relaxed café stop.',
    pieces: ['Dusty teal cotton polo', 'Stone-coloured straight-fit trousers', 'Neutral everyday sneakers'],
    palette: 'Dusty teal · stone · off-white',
    mood: 'Simple and comfortable'
  },
  {
    id: 'monsoon-overshirt',
    name: 'Monsoon overshirt',
    description: 'A light overshirt layered over a plain tee, comfortable for a breezy wet-season day without feeling heavy.',
    pieces: ['Muted rust cotton overshirt', 'Soft charcoal crew-neck tee', 'Dark olive casual trousers'],
    palette: 'Rust · charcoal · olive',
    mood: 'Layered and relaxed'
  },
  {
    id: 'indigo-weekend',
    name: 'Indigo weekend set',
    description: 'A clean indigo shirt with relaxed dark trousers, a little neater than everyday wear but still easy to move in.',
    pieces: ['Washed indigo casual shirt', 'Deep navy relaxed trousers', 'Canvas low-top shoes'],
    palette: 'Washed indigo · navy · canvas',
    mood: 'Quiet weekend style'
  }
];

const outfitIds = new Set<OutfitId>(WARDROBE_OUTFITS.map(outfit => outfit.id));
const DEFAULT_OUTFIT: OutfitId = 'everyday-cotton';

export function createWardrobeState(): WardrobeState {
  return {
    ownedOutfitIds: [DEFAULT_OUTFIT, 'weekend-linen', 'smart-casual'],
    equippedOutfitId: DEFAULT_OUTFIT
  };
}

export function normalizeWardrobeState(value: unknown): WardrobeState {
  const fallback = createWardrobeState();
  if (!value || typeof value !== 'object') return fallback;
  const candidate = value as Record<string, unknown>;
  const rawOwned = Array.isArray(candidate.ownedOutfitIds) ? candidate.ownedOutfitIds : [];
  const ownedOutfitIds = [...new Set(rawOwned.filter((id): id is OutfitId =>
    typeof id === 'string' && outfitIds.has(id as OutfitId)
  ))];
  if (!ownedOutfitIds.includes(DEFAULT_OUTFIT)) ownedOutfitIds.unshift(DEFAULT_OUTFIT);
  const equipped = typeof candidate.equippedOutfitId === 'string' && outfitIds.has(candidate.equippedOutfitId as OutfitId)
    ? candidate.equippedOutfitId as OutfitId
    : DEFAULT_OUTFIT;
  return {
    ownedOutfitIds,
    equippedOutfitId: ownedOutfitIds.includes(equipped) ? equipped : DEFAULT_OUTFIT
  };
}

export function equipOwnedOutfit(state: WardrobeState, outfitId: string):
  { ok: true; state: WardrobeState } | { ok: false; reason: 'unknown-outfit' | 'not-owned'; state: WardrobeState } {
  if (!outfitIds.has(outfitId as OutfitId)) return { ok: false, reason: 'unknown-outfit', state };
  const id = outfitId as OutfitId;
  if (!state.ownedOutfitIds.includes(id)) return { ok: false, reason: 'not-owned', state };
  return { ok: true, state: { ...state, ownedOutfitIds: [...state.ownedOutfitIds], equippedOutfitId: id } };
}

export function getWardrobeOutfit(outfitId: string): WardrobeOutfit | null {
  return WARDROBE_OUTFITS.find(outfit => outfit.id === outfitId) ?? null;
}
