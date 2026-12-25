import type { HomeHotspot } from './home-rooms';

export type NeighbourHomeRoom = { id: string; title: string; subtitle: string; description: string; hotspots: HomeHotspot[] };
export type NeighbourHomeBlueprint = { id: 'ananya'; name: string; welcome: string; rooms: NeighbourHomeRoom[] };

// First neighbour-home vertical slice. Family members remain unnamed until their canon is locked.
export const ANANYA_HOME: NeighbourHomeBlueprint = {
  id: 'ananya', name: 'Ananya’s home',
  welcome: 'A warm, elegant family home that feels lived in rather than staged. The rooms carry the quiet evidence of work, family routines and small creative decisions.',
  rooms: [
    { id: 'ananya-living-room', title: 'The living room', subtitle: 'A WELCOMING FAMILY SPACE', description: 'Soft natural light falls across a comfortable, carefully arranged room. The furniture is elegant without feeling precious; a few family things have clearly found permanent places.', hotspots: [
      { id: 'ananya-family-shelf', name: 'The family shelf', detail: 'Framed photographs, small keepsakes and everyday objects share the shelf. It feels like a place where memories accumulate naturally, not a display arranged for visitors.', x: 22, y: 35, actions: [{ id: 'inspect', label: 'LOOK THROUGH THE KEEPSAKES' }] },
      { id: 'ananya-sofa', name: 'The sofa', detail: 'The cushions are slightly out of place. Someone has left a book within reach, and the room has the comfortable quiet of a home between busy moments.', x: 52, y: 69, actions: [{ id: 'sit', label: 'SIT FOR A WHILE' }] },
      { id: 'ananya-window', name: 'The garden-facing window', detail: 'The garden is visible beyond the glass. Leaves move gently in the breeze, and the lane appears only in fragments between the plants.', x: 78, y: 23, actions: [{ id: 'inspect', label: 'LOOK OUT INTO THE GARDEN' }] }
    ] },
    { id: 'ananya-dining-room', title: 'The dining area', subtitle: 'WHERE THE FAMILY COMES TOGETHER', description: 'The dining area connects the kitchen to the rest of the home. It is practical and inviting, with enough signs of daily use to make it feel occupied.', hotspots: [
      { id: 'ananya-dining-table', name: 'The dining table', detail: 'The table is set up for ordinary family life rather than a special occasion. A folded cloth and a few neatly kept things suggest the room is used throughout the day.', x: 50, y: 66, actions: [{ id: 'sit', label: 'TAKE A SEAT' }] },
      { id: 'ananya-sideboard', name: 'The sideboard', detail: 'A tidy sideboard holds serving pieces and a small stack of things waiting to be put away. The home has a considered look, but it is not immaculate.', x: 79, y: 38, actions: [{ id: 'inspect', label: 'TAKE A CLOSER LOOK' }] }
    ] },
    { id: 'ananya-kitchen', title: 'The kitchen', subtitle: 'BUSY, ORDERLY, WELL USED', description: 'The kitchen is organised around a practical routine. Everyday utensils are within reach, and the counters show the small traces of a meal that has recently been prepared.', hotspots: [
      { id: 'ananya-spice-shelf', name: 'The spice shelf', detail: 'Small containers are arranged in easy reach. The labels and order suggest someone who likes a kitchen to work smoothly when the day gets busy.', x: 24, y: 36, actions: [{ id: 'inspect', label: 'CHECK THE SPICES' }] },
      { id: 'ananya-counter', name: 'The kitchen counter', detail: 'A clean stretch of counter is ready for the next task. You can tell this is a working kitchen, not just a room designed to look good.', x: 58, y: 68, actions: [{ id: 'inspect', label: 'LOOK AROUND' }] },
      { id: 'ananya-window-herbs', name: 'The little herb pots', detail: 'A few small pots sit near the window where they can catch the light. One has been turned towards the sun.', x: 82, y: 24, actions: [{ id: 'inspect', label: 'CHECK THE PLANTS' }] }
    ] },
    { id: 'ananya-design-studio', title: 'Ananya’s workroom', subtitle: 'A PROFESSIONAL LIFE AT HOME', description: 'A dedicated work space reflects Ananya’s interior-design work. Samples, notes and project materials are kept within reach, with enough order to find things and enough activity to show the work is ongoing.', hotspots: [
      { id: 'ananya-material-library', name: 'Material samples', detail: 'Fabric swatches, finish samples and small material references are grouped together. Their textures and colours make the room feel like an active design workspace.', x: 24, y: 39, actions: [{ id: 'inspect', label: 'BROWSE THE SAMPLES' }] },
      { id: 'ananya-work-desk', name: 'The work desk', detail: 'A few project notes sit beside the computer. The work is clearly ongoing, but the desk has been left in a way that makes it easy to return to.', x: 65, y: 61, actions: [{ id: 'inspect', label: 'LOOK AT THE PROJECT NOTES' }] },
      { id: 'ananya-floor-plan', name: 'A floor-plan draft', detail: 'A draft layout is pinned beside a set of reference images. Some measurements have been revised in pencil, and one corner has a small handwritten question mark.', x: 79, y: 24, actions: [{ id: 'inspect', label: 'STUDY THE FLOOR PLAN' }] }
    ] },
    { id: 'ananya-children-room', title: 'The children’s room', subtitle: 'A SPACE THAT BELONGS TO THE FAMILY', description: 'The room has the lively, imperfect order of a space used by children. Books and toys have their places, though not everything has made it back there.', hotspots: [
      { id: 'ananya-children-books', name: 'The book shelf', detail: 'A mixture of picture books and other reading material sits within easy reach. A couple of books have been returned upside down.', x: 23, y: 35, actions: [{ id: 'inspect', label: 'LOOK THROUGH THE BOOKS' }] },
      { id: 'ananya-toys', name: 'The toys', detail: 'A few toys have been left out after play. Nothing is arranged perfectly, and that seems to be the point.', x: 53, y: 73, actions: [{ id: 'inspect', label: 'PICK UP A TOY' }] },
      { id: 'ananya-drawings', name: 'The drawings', detail: 'Some colourful drawings are kept together on a board. The paper edges overlap, and one picture has been added more recently than the others.', x: 79, y: 29, actions: [{ id: 'inspect', label: 'LOOK AT THE DRAWINGS' }] }
    ] },
    { id: 'ananya-garden', title: 'The garden', subtitle: 'A GREEN EDGE TO THE HOME', description: 'The garden softens the boundary between the house and the neighbourhood. Plants are kept with care, but the space still feels like somewhere people spend time rather than a formal show garden.', hotspots: [
      { id: 'ananya-jasmine', name: 'The jasmine', detail: 'The jasmine has been guided along a simple support near the wall. A few buds are beginning to open, and the air carries a faint fragrance.', x: 25, y: 53, actions: [{ id: 'inspect', label: 'CHECK THE JASMINE' }] },
      { id: 'ananya-garden-bench', name: 'The garden bench', detail: 'The bench sits in a patch of shade. From here, the house feels quieter, while the lane remains close enough to hear.', x: 56, y: 69, actions: [{ id: 'sit', label: 'SIT IN THE SHADE' }] },
      { id: 'ananya-garden-gate', name: 'The garden gate', detail: 'The gate opens towards the neighbourhood lane. A visit can end here, with the ordinary sounds of the street just beyond the wall.', x: 83, y: 40, actions: [{ id: 'inspect', label: 'LOOK TOWARDS THE LANE' }] }
    ] }
  ]
};

export function getAnanyaHomeRoom(roomId: string): NeighbourHomeRoom {
  return ANANYA_HOME.rooms.find(room => room.id === roomId) ?? ANANYA_HOME.rooms[0];
}
