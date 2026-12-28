export type LocationId = 'home' | 'lane' | 'provision' | 'tea' | 'ananya' | 'meera-home' | 'devika-home' | 'shetty-home' | 'nayak-home' | 'green-path' | 'square' | 'market' | 'lake' | 'bakery' | 'pharmacy' | 'cafe' | 'clothing-store' | 'boutique' | 'barber-shop' | 'boathouse' | 'mall';

export type BackgroundKey = 'arrival' | 'bedroom' | 'veranda' | 'living-room' | 'morning-lane' | 'afternoon-lane' | 'shop' | 'tea-stall' | 'ananya-garden' | 'green-path' | 'town-square' | 'meera-studio' | 'market-street' | 'bakery' | 'pharmacy' | 'cafe';

export type StoryPeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

export type AmbientEffect = 'none' | 'breeze' | 'rain' | 'steam';

export type CharacterKey = 'ananya' | 'meera' | 'devika' | 'isha-shetty' | 'kabir-shetty' | 'kiran-shetty' | 'deepa-shetty' | 'rohan-nayak' | 'tara-nayak' | 'sandeep-nayak' | 'kavitha-nayak' | 'lakshmi' | 'raghav' | 'nandini' | 'arjun' | 'ajja' | 'ajji';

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

export type StoreItem = { id: string; name: string; price: number; category: 'snack' | 'household' | 'stationery' | 'grocery' };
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
  character?: CharacterKey;
  changes?: Partial<RelationshipStats>;
  memory?: string;
  flag?: string;
};

export type Choice = {
  label: string;
  next: string;
  effects?: ChoiceEffect[];
  requiresFlag?: string;
  requiresNotFlag?: string;
};

export type Beat = {
  speaker: string;
  text: string;
  background: BackgroundKey;
  locationId?: LocationId;
  effect?: AmbientEffect;
  interactions?: SceneInteraction[];
  enterFlags?: string[];
  day?: string;
  period?: StoryPeriod;
  next?: string;
  choices?: Choice[];
  /** Replace a low-stakes conversational menu with a single continue action. */
  autoChoice?: number;
};

export type Story = Record<string, Beat>;

