export type LocationId = 'home' | 'lane' | 'provision' | 'tea' | 'ananya' | 'green-path' | 'square' | 'market' | 'lake';

export type BackgroundKey = 'arrival' | 'veranda' | 'living-room' | 'morning-lane' | 'shop' | 'tea-stall' | 'ananya-garden' | 'green-path' | 'town-square' | 'meera-studio' | 'market-street';

export type AmbientEffect = 'none' | 'breeze' | 'rain' | 'steam';

export type CharacterKey = 'ananya' | 'meera' | 'devika';

export type CharacterExpression = 'neutral' | 'warm' | 'amused' | 'focused' | 'thoughtful' | 'concerned';
export type CharacterPose = 'standing' | 'seated' | 'working' | 'holding-camera' | 'leaning';
export type CharacterPresentation = { expression?: CharacterExpression; pose?: CharacterPose };

export type SceneInteraction = {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: number;
  y: number;
};

export type StoreItem = { id: string; name: string; price: number; category: 'snack' | 'household' | 'stationery' };
export type EconomyTransaction = {
  id: string;
  kind: 'purchase' | 'income';
  amount: number;
  description: string;
  itemId?: string;
  quantity?: number;
  balanceAfter: number;
};
export type EconomyState = { wallet: number; inventory: Record<string, number>; transactions: EconomyTransaction[] };

export type RelationshipStats = {
  familiarity: number;
  trust: number;
  chemistry: number;
  affection: number;
  respect: number;
};

export type ChoiceEffect = {
  character: CharacterKey;
  changes?: Partial<RelationshipStats>;
  memory?: string;
  flag?: string;
};

export type Choice = {
  label: string;
  next: string;
  effects?: ChoiceEffect[];
  requiresFlag?: string;
  requiresRelationship?: { character: CharacterKey; stat: keyof RelationshipStats; minimum: number };
};

export type Beat = {
  speaker: string;
  text: string;
  background: BackgroundKey;
  locationId?: LocationId;
  effect?: AmbientEffect;
  interactions?: SceneInteraction[];
  day?: string;
  period?: string;
  next?: string;
  choices?: Choice[];
};

export type Story = Record<string, Beat>;

// Persistent personal economy used by the playable shop and future activities.
export type StoreItem = { id: string; name: string; price: number; category: 'snack' | 'household' | 'stationery' };
export type EconomyTransaction = { id: string; kind: 'purchase' | 'income'; amount: number; description: string; itemId?: string; quantity?: number; balanceAfter: number };
export type EconomyState = { wallet: number; inventory: Record<string, number>; transactions: EconomyTransaction[] };
