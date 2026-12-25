import type { SceneInteraction } from './types';

/**
 * Small, optional observations placed in the visual scene.
 * Coordinates are percentages of the scene artwork, not the whole screen.
 * Keep these descriptions sensory and specific; they should reward curiosity,
 * never gate story progress or repeat the dialogue verbatim.
 */
export const sceneInteractions: Record<string, SceneInteraction[]> = {
  arrival: [
    { id: 'rain-trees', label: 'Rain trees', title: 'The old rain trees', detail: 'Their branches meet above the lane, making a green tunnel. A few leaves tremble in the breeze even though the road below is busy.', x: 18, y: 39 },
    { id: 'lane-houses', label: 'The lane', title: 'A quieter street', detail: 'Behind the compound walls, ordinary life carries on: a radio somewhere, steel vessels clinking, and the faint smell of wet earth.', x: 76, y: 52 }
  ],
  gate: [
    { id: 'gate-latch', label: 'Gate latch', title: 'The familiar gate', detail: 'The latch has been polished smooth by years of use. You remember the scrape it makes, though you cannot remember the last time you opened it yourself.', x: 72, y: 58 },
    { id: 'garden', label: 'Garden', title: 'A garden that grew', detail: 'The hibiscus has spread along the wall. A small brass pot sits near the steps, catching rainwater from the roof.', x: 23, y: 56 }
  ],
  inside: [
    { id: 'calendar', label: 'Calendar', title: 'The kitchen calendar', detail: 'A new calendar hangs beside the kitchen entrance. Several dates are circled in blue ink; one has a tiny note beside it in Ajji’s handwriting.', x: 76, y: 39 },
    { id: 'reading-glasses', label: 'Glasses', title: 'Ajja’s reading glasses', detail: 'The folded glasses rest exactly where he left them, on top of a newspaper opened to the local pages. The paper smells faintly of ink and coffee.', x: 35, y: 57 }
  ],
  room: [
    { id: 'window', label: 'Window', title: 'The upstairs window', detail: 'From here, the garden looks fuller than you remember. Beyond the wall, the tops of coconut palms move slowly against the bright sky.', x: 73, y: 35 },
    { id: 'desk', label: 'Writing desk', title: 'A place made ready', detail: 'The desk has been cleared, but a faint rectangle in the dust suggests a photograph used to stand here. Someone has left a fresh notebook beside the lamp.', x: 34, y: 58 }
  ],
  'veranda-evening': [
    { id: 'coffee-cups', label: 'Coffee cups', title: 'Evening filter coffee', detail: 'The steel tumbler is still warm. The coffee leaves a dark ring on the saucer, and the last trace of steam curls away into the evening air.', x: 64, y: 55 },
    { id: 'veranda-plants', label: 'Potted plants', title: 'Ajji’s veranda plants', detail: 'Small labels mark the pots in careful handwriting. One plant has been moved into the shade, its leaves glossy from a recent watering.', x: 21, y: 50 }
  ],
  'tuesday-lane': [
    { id: 'scooter', label: 'Passing scooter', title: 'The morning rhythm', detail: 'A scooter rattles past, followed by the soft ring of a bicycle bell. The lane is waking up in layers rather than all at once.', x: 76, y: 55 },
    { id: 'rangoli', label: 'Front step', title: 'A fresh kolam', detail: 'A neat kolam brightens the front step. The white powder is already smudged at one corner by someone carrying in the milk.', x: 24, y: 58 }
  ],
  'tuesday-shop': [
    { id: 'biscuit-jars', label: 'Biscuit jars', title: 'The familiar biscuit jars', detail: 'The glass jars are arranged by colour and size. A faded sticker on one lid is still crooked, just as it was when you were a child.', x: 29, y: 43 },
    { id: 'weighing-scale', label: 'Old scale', title: 'The weighing scale', detail: 'The metal scale has a scratched dial and a shallow brass tray. The shopkeeper wipes it with the corner of a cloth between customers.', x: 75, y: 60 }
  ],
  'tuesday-tea': [
    { id: 'steel-tumblers', label: 'Steel tumblers', title: 'Tea in steel tumblers', detail: 'The tumblers catch the light whenever someone sets one down. A thin ribbon of steam rises, carrying ginger and cardamom into the warm air.', x: 34, y: 58 },
    { id: 'chalk-menu', label: 'Chalk menu', title: 'Today’s menu', detail: 'The chalk writing is crowded and slightly uneven. Tea, coffee, bajji if the rain holds, and a price corrected twice.', x: 75, y: 36 }
  ],
  'tuesday-ananya': [
    { id: 'jasmine', label: 'Jasmine vine', title: 'Jasmine by the wall', detail: 'A few jasmine buds are still closed. Their scent reaches the lane only when the breeze turns toward the house.', x: 24, y: 43 },
    { id: 'parcel', label: 'Parcel', title: 'A parcel waiting to go in', detail: 'The parcel is wrapped neatly in brown paper. A strip of masking tape has a small handwritten room name on it.', x: 72, y: 58 }
  ],
  'wednesday-path': [
    { id: 'path-stones', label: 'Path stones', title: 'The old walking path', detail: 'The stones are uneven where tree roots have pushed them up. Someone has swept the edges clear, leaving a narrow line of fallen yellow leaves.', x: 38, y: 58 },
    { id: 'dragonfly', label: 'Dragonfly', title: 'A brief visitor', detail: 'A dragonfly rests on a blade of grass, its wings catching blue for a second before it lifts and disappears over the hedge.', x: 78, y: 39 }
  ],
  'wednesday-square': [
    { id: 'noticeboard', label: 'Noticeboard', title: 'The town noticeboard', detail: 'Old posters overlap at the corners: a music class, a blood donation camp, a lost dog notice, and a handwritten announcement for the weekend.', x: 72, y: 42 },
    { id: 'bench', label: 'Bench', title: 'The shaded bench', detail: 'The wooden slats are worn smooth in the middle. Someone has left a folded newspaper on one end, weighted by a small stone.', x: 28, y: 59 }
  ],
  'wednesday-week-two-ananya-work': [
    { id: 'tile-samples', label: 'Tile samples', title: 'Two different kinds of light', detail: 'The pale sample reflects the veranda light almost evenly. The warmer one has a fine grain that catches the sun at an angle. A pencil note on the floor plan marks the room where they will eventually be used.', x: 68, y: 42 },
    { id: 'floor-plan', label: 'Floor plan', title: 'A room on paper', detail: 'The plan is folded along the same line several times. Small measurements and arrows crowd the margin, with one corner left blank for a note Ananya has not made yet.', x: 31, y: 36 }
  ],
  'wednesday-meera-photo': [
    { id: 'camera-strap', label: 'Camera', title: 'Meera’s camera', detail: 'The camera looks well used rather than new. The strap has softened at the edges, and a small cloth is tucked into the side pocket.', x: 74, y: 42 },
    { id: 'light-through-leaves', label: 'Filtered light', title: 'Light through the leaves', detail: 'The path breaks into shifting patches of light. It is easy to see why someone with a camera would stop here for a while.', x: 23, y: 50 }
  ],
  'thursday-market': [
    { id: 'vegetable-crates', label: 'Vegetable crates', title: 'The morning market', detail: 'Fresh beans, gourds and curry leaves fill the crates. The air carries wet earth, coriander and the sharp green smell of cut stems.', x: 25, y: 55 },
    { id: 'awning-drips', label: 'Awning', title: 'Rain on the awning', detail: 'Water gathers along the edge of the canvas before falling in uneven drops. The market sounds softer under the brief shower.', x: 77, y: 33 }
  ],
  'thursday-awning': [
    { id: 'puddle', label: 'Puddle', title: 'A little mirror', detail: 'A shallow puddle reflects a strip of awning and the feet of people passing by. Each new raindrop breaks the reflection into rings.', x: 27, y: 59 },
    { id: 'folder', label: 'Folder', title: 'The fallen folder', detail: 'The folder’s corners have softened from use. A few pages are carefully clipped together, their edges protected from the drizzle.', x: 73, y: 56 }
  ],
  'friday-path': [
    { id: 'birdsong', label: 'Birdsong', title: 'Somewhere in the canopy', detail: 'A bird calls twice from the trees and then goes quiet. The path feels farther from the road than it really is.', x: 77, y: 35 },
    { id: 'stream-edge', label: 'Water channel', title: 'Water beside the path', detail: 'A narrow channel carries rainwater along the path. Tiny leaves turn slowly where the current catches them.', x: 28, y: 59 }
  ],
  'friday-noticeboard': [
    { id: 'weekend-poster', label: 'Weekend poster', title: 'A community morning', detail: 'The poster invites residents to help with a small planting and clean-up morning. The lettering is cheerful, and the paper has curled in the afternoon humidity.', x: 70, y: 44 },
    { id: 'handwritten-note', label: 'Handwritten note', title: 'A note beneath the poster', detail: 'Someone has added a note asking people to bring gloves if they have them. At the bottom, a child has drawn a lopsided flower.', x: 28, y: 58 }
  ],
  'saturday-arrival': [
    { id: 'saplings', label: 'Saplings', title: 'The young plants', detail: 'The saplings are small enough to fit in one hand. Their leaves are bright and slightly curled, still holding beads of water from the morning.', x: 25, y: 57 },
    { id: 'community-table', label: 'Refreshments', title: 'The refreshments table', detail: 'A steel kettle, paper cups and a plate of banana buns are arranged beneath the shade. Someone has already written “ಚಹಾ” on a cardboard sign.', x: 77, y: 44 }
  ],
  'saturday-team': [
    { id: 'fresh-soil', label: 'Fresh soil', title: 'The turned earth', detail: 'The soil is dark and damp. It clings to the spade in heavy pieces, releasing that deep earthy smell when it falls back into the bed.', x: 32, y: 59 },
    { id: 'watering-can', label: 'Watering can', title: 'A borrowed watering can', detail: 'The green watering can has a dent near its handle. Water taps softly against the metal as someone carries it across the square.', x: 74, y: 52 }
  ],
  'sunday-lakeside': [
    { id: 'lake-surface', label: 'Lake', title: 'The morning water', detail: 'The lake holds the pale sky in a broken reflection. A breeze crosses it in narrow ripples, making the far bank shimmer.', x: 62, y: 39 },
    { id: 'reeds', label: 'Reeds', title: 'The reeds at the edge', detail: 'The reeds lean together near the waterline. Small insects skim the surface, leaving tiny rings that vanish almost immediately.', x: 23, y: 58 }
  ],
  'sunday-solo': [
    { id: 'old-stone', label: 'Old stone', title: 'A stone by the path', detail: 'The stone is warm on top where the sun reaches it. A pale lichen pattern spreads across one side like a tiny map.', x: 28, y: 60 },
    { id: 'distant-hills', label: 'Hills', title: 'The distant green ridge', detail: 'Beyond the trees, a low green ridge marks the edge of the valley. Clouds drift over it slowly, changing the colour of the slopes.', x: 75, y: 36 }
  ]
};
