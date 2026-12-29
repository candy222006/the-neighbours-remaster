import type { BackgroundKey, LocationId } from '../story/types';

export type TownLocationAccess = 'scene-only' | 'enterable' | 'open-area';

export type TownLocation = {
  id: LocationId;
  name: string;
  type: string;
  description: string;
  x: number;
  y: number;
  backgrounds: BackgroundKey[];
  access: TownLocationAccess;
};

export const townLocations: TownLocation[] = [
  { id: 'home', name: 'Grandparents’ home', type: 'HOME', description: 'A familiar house with a shaded veranda, a lived-in kitchen and a garden that has quietly grown since your last visit.', x: 19, y: 63, backgrounds: ['arrival', 'veranda', 'living-room'], access: 'scene-only' },
  { id: 'lane', name: 'The neighbourhood lane', type: 'STREET', description: 'Rain trees shade the road between independent homes. Mornings bring milk deliveries, scooters, familiar greetings and the sound of gates opening.', x: 43, y: 49, backgrounds: ['morning-lane', 'afternoon-lane'], access: 'open-area' },
  { id: 'provision', name: 'Ravi Stores', type: 'PROVISION SHOP', description: 'A small local shop with biscuit jars, household essentials, a weighing scale and a shopkeeper who remembers the families on this street.', x: 63, y: 39, backgrounds: ['shop'], access: 'enterable' },
  { id: 'tea', name: 'The tea stall', type: 'TEA & TIFFIN', description: 'Steel tumblers, a chalk menu and a steady stream of regulars. Conversations here move easily between local news and friendly teasing.', x: 77, y: 56, backgrounds: ['tea-stall'], access: 'enterable' },
  { id: 'bakery', name: 'Kavya’s Bakery', type: 'BAKERY', description: 'A neighbourhood bakery with warm trays, a glass counter and the smell of fresh buns drifting onto the pavement.', x: 55, y: 18, backgrounds: ['bakery'], access: 'enterable' },
  { id: 'pharmacy', name: 'Sahana Pharmacy', type: 'PHARMACY', description: 'A tidy neighbourhood pharmacy with labelled shelves, everyday essentials and a pharmacist who takes time to explain product labels.', x: 69, y: 7, backgrounds: ['pharmacy'], access: 'enterable' },
  { id: 'clothing-store', name: 'Mitra Garments', type: 'CLOTHING SHOP', description: 'A practical family-run clothing shop with neatly folded everyday wear, breathable fabrics and complete outfit sets at comfortable prices.', x: 43, y: 13, backgrounds: [], access: 'enterable' },
  { id: 'boutique', name: 'The Premium Boutique', type: 'CURATED CLOTHING', description: 'A quiet, carefully edited showroom with considered fabrics, clean tailoring and a small collection of complete outfits.', x: 83, y: 13, backgrounds: [], access: 'enterable' },
  { id: 'barber-shop', name: 'The Corner Barber', type: 'BARBER SHOP', description: 'A small neighbourhood barber with a clean mirror, a well-kept counter and a short menu of straightforward grooming services.', x: 88, y: 16, backgrounds: [], access: 'enterable' },
  { id: 'cafe', name: 'The Corner Café', type: 'CAFÉ', description: 'A small neighbourhood café with a quiet window table, a short menu and a shaded bench outside.', x: 45, y: 39, backgrounds: ['cafe'], access: 'enterable' },
  { id: 'ananya', name: 'Ananya’s home', type: 'NEIGHBOUR’S HOME', description: 'A warm, family-oriented home with a welcoming garden. Visits are possible when Ananya is home and has time.', x: 38, y: 73, backgrounds: ['ananya-garden'], access: 'enterable' },
  { id: 'meera-home', name: 'Meera’s home', type: 'NEIGHBOUR’S HOME', description: 'A relaxed, light-filled home shaped by Meera’s photography. A visit depends on her schedule and whether she is free.', x: 23, y: 34, backgrounds: [], access: 'enterable' },
  { id: 'devika-home', name: 'Devika’s home', type: 'NEIGHBOUR’S HOME', description: 'A composed, carefully maintained home with books and a balcony garden. Visits are welcome when Devika is available.', x: 27, y: 58, backgrounds: [], access: 'enterable' },
  { id: 'shetty-home', name: 'The Shetty family home', type: 'NEIGHBOUR’S HOME', description: 'A practical, welcoming family home with a cared-for veranda and signs of gardening and children at play.', x: 54, y: 67, backgrounds: [], access: 'enterable' },
  { id: 'nayak-home', name: 'The Nayak family home', type: 'NEIGHBOUR’S HOME', description: 'A sociable, comfortable home with a shared living space and a green outdoor corner.', x: 72, y: 72, backgrounds: [], access: 'enterable' },
  { id: 'green-path', name: 'The green walking path', type: 'WALKING TRAIL', description: 'An uneven stone path beneath trees, with a narrow rainwater channel and glimpses of the low green ridge beyond town.', x: 56, y: 82, backgrounds: ['green-path'], access: 'open-area' },
  { id: 'square', name: 'Town square', type: 'COMMUNITY SPACE', description: 'A shaded public corner with a noticeboard, benches and room for small neighbourhood gatherings and weekend activities.', x: 83, y: 27, backgrounds: ['town-square'], access: 'open-area' },
  { id: 'market', name: 'Morning market', type: 'OPEN-AIR MARKET', description: 'Vegetable crates, canvas awnings and the lively rhythm of a town getting its day started. Rain can turn the whole place fragrant.', x: 28, y: 28, backgrounds: ['market-street'], access: 'enterable' },
  { id: 'lake', name: 'The lakeside', type: 'OUTDOORS', description: 'A quiet stretch of water edged with reeds. The surface catches the sky and the hills beyond the trees.', x: 9, y: 15, backgrounds: [], access: 'open-area' },
  { id: 'boathouse', name: 'Lakeside Boathouse', type: 'ROWBOAT LANDING', description: 'A small wooden landing beside the reeds, with a few well-kept rowboats ready for quiet outings across the sheltered lake.', x: 19, y: 24, backgrounds: [], access: 'enterable' },
  { id: 'mall', name: 'Greenway Mall', type: 'SMALL TOWN MALL', description: 'A compact two-level shopping centre with a bright atrium, cinema, arcade, bookshop, activity studio, mini bowling and a planted rooftop garden. A useful indoor outing without the scale of a city complex.', x: 88, y: 85, backgrounds: [], access: 'enterable' }
];

export function getTownLocation(locationId: LocationId): TownLocation | undefined {
  return townLocations.find(location => location.id === locationId);
}

export function getEnterableTownLocations(): TownLocation[] {
  return townLocations.filter(location => location.access === 'enterable');
}

export function isKnownTownLocation(locationId: string): locationId is LocationId {
  return townLocations.some(location => location.id === locationId);
}


/** Return a location description that reflects durable, player-visible neighbourhood changes. */
export function getTownLocationDescription(locationId: LocationId, flags: readonly string[] = []): string {
  const location = getTownLocation(locationId);
  if (!location) return '';
  const details: Partial<Record<LocationId, { flag: string; detail: string }[]>> = {
    lane: [
      { flag: 'personal-lane-doorstep-gardens', detail: 'You have noticed the little gardens and pots along the verandas before; the lane’s small green corners are becoming familiar.' },
      { flag: 'personal-lane-rain-tree-shade', detail: 'You have paused beneath the rain tree and learned how its broad canopy breaks the light across the paving.' },
      { flag: 'personal-lane-everyday-rhythm', detail: 'The shaded bend feels familiar now: a gate opening, footsteps passing and the quiet rhythm of neighbours going about their day.' },
      { flag: 'personal-walk-lane-long-loop', detail: 'You have taken the longer loop past the older houses before; the freshly painted gates, repaired bicycle and shaded verandas are familiar landmarks now.' },
      { flag: 'personal-walk-lane-present', detail: 'You have walked this stretch with your phone tucked away, noticing the delivery scooter, voices across gates and the warm patch of road where a dog likes to rest.' }
    ],
    'green-path': [
      { flag: 'personal-green-path-waterline', detail: 'You have followed the water channel around its bend before; the stones and little caught leaves are familiar now.' },
      { flag: 'personal-green-path-canopy', detail: 'You have spent time beneath the larger trees, and know the small gaps where the sky shows through the canopy.' },
      { flag: 'personal-green-path-footbridge', detail: 'The footbridge has become a familiar pause on your walks, an easy place to stop before turning back.' },
      { flag: 'personal-walk-green-channel', detail: 'You have followed the water channel beyond the trees before and remember where the path opens up again.' },
      { flag: 'personal-walk-green-pause', detail: 'You have stopped here to watch the light shift through the leaves and across the water, taking a quiet pause without needing a destination.' }
    ],
    square: [
      { flag: 'personal-square-noticeboard', detail: 'You have read the community notices here before, so the noticeboard feels like a familiar source of small neighbourhood updates.' },
      { flag: 'personal-square-bench', detail: 'You have spent time on one of the shaded benches, watching the square carry on around you.' },
      { flag: 'personal-square-loop', detail: 'You have walked the edges of the square and noticed its planters, benches and small everyday details.' }
    ],
    lake: [
      { flag: 'personal-lakeside-reeds', detail: 'You have followed the reed line along the bank before and know where the birds sometimes move between the stems.' },
      { flag: 'personal-lakeside-reflections', detail: 'You have stopped to watch the reflections here, noticing how the trees change shape with every small ripple.' },
      { flag: 'personal-lakeside-pause', detail: 'The bank has become a familiar place to sit for a quiet pause before heading back.' },
      { flag: 'personal-walk-lake-long', detail: 'You have walked farther along the bank before, past the usual turning point where the breeze picks up near the reeds.' },
      { flag: 'personal-walk-lake-pause', detail: 'You have sat beside this stretch of water before, watching the small movements on its surface before returning to the path.' }
    ]
  };
  const rememberedDetails = (details[locationId] ?? [])
    .filter(item => flags.includes(item.flag))
    .map(item => item.detail);
  const laneCleanup = locationId === 'lane' && flags.includes('ananya-lane-cleanup-complete')
    ? ' After the neighbours’ Saturday clean-up, the shared path looks noticeably tidier: loose branches have been gathered and the edges near the drains are clearer.'
    : '';
  const laneCleanupChoiceDetails = locationId !== 'lane' ? [] : [
    flags.includes('ananya-lane-cleanup-path')
      ? 'You remember helping clear the path yourself, gathering fallen branches and leaves from beside the drains.'
      : '',
    flags.includes('ananya-lane-cleanup-supplies')
      ? 'You remember organising the gloves, bags and drinking water so everyone could keep working without interruption.'
      : ''
  ].filter(Boolean);
  return location.description + laneCleanup + (rememberedDetails.length ? ' ' + rememberedDetails.join(' ') : '') + (laneCleanupChoiceDetails.length ? ' ' + laneCleanupChoiceDetails.join(' ') : '');
}
