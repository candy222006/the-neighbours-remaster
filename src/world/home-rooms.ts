export type HomeActionId = 'inspect' | 'computer' | 'phone' | 'rest' | 'cook' | 'listen' | 'sit' | 'water' | 'display-photo' | 'private-time' | 'sleep';

export type HomeRoomAction = {
  id: HomeActionId;
  label: string;
};

export type HomeHotspot = {
  id: string;
  name: string;
  detail: string;
  x: number;
  y: number;
  actions: HomeRoomAction[];
};

export type HomeRoom = {
  id: 'living-room' | 'kitchen' | 'veranda' | 'bedroom' | 'entrance' | 'dining-room' | 'garden';
  title: string;
  subtitle: string;
  description: string;
  connections: HomeRoom['id'][];
  hotspots: HomeHotspot[];
};

export const HOME_ROOMS: HomeRoom[] = [
  {
    id: 'living-room',
    connections: ['kitchen', 'veranda', 'bedroom', 'entrance'],
    title: 'The living room',
    subtitle: 'THE HEART OF THE HOUSE',
    description: 'The room is comfortable in the way familiar rooms tend to be. The old wooden cabinet still stands beside the window, and the ceiling fan turns with its usual soft rhythm.',
    hotspots: [
      { id: 'family-photograph', name: 'Family photograph', detail: 'A framed photograph from years ago. The edges have faded a little, but everyone in it is looking in a different direction and Ajji is laughing at something outside the frame.', x: 24, y: 36, actions: [{ id: 'inspect', label: 'LOOK CLOSER' }, { id: 'display-photo', label: 'DISPLAY LATEST PHOTO' }] },
      { id: 'old-radio', name: 'The old radio', detail: 'The radio sits on the cabinet, its tuning dial worn smooth. Ajja usually keeps it low enough that the sound becomes part of the room rather than something anyone has to listen to.', x: 73, y: 43, actions: [{ id: 'listen', label: 'TURN ON THE RADIO' }] },
      { id: 'window-seat', name: 'The window', detail: 'From here you can see a little of the lane through the rain tree branches. A scooter passes, then the street settles again.', x: 50, y: 20, actions: [{ id: 'inspect', label: 'LOOK OUTSIDE' }] }
    ]
  },
  {
    id: 'kitchen',
    connections: ['living-room', 'dining-room'],
    title: 'The kitchen',
    subtitle: 'WARM, BUSY, FAMILIAR',
    description: 'The kitchen carries the faint smell of coffee and toasted spices. Steel containers are lined up neatly, and there is always something cooling near the window.',
    hotspots: [
      { id: 'steel-containers', name: 'Steel containers', detail: 'The labels are written in Ajji’s careful handwriting. Rice, rava, sugar and the usual things are all where she expects them to be.', x: 25, y: 36, actions: [{ id: 'inspect', label: 'CHECK THE SHELF' }] },
      { id: 'kettle', name: 'The kettle', detail: 'A little water remains in the kettle. The handle is warm from its last use, and two cups are drying beside the sink.', x: 69, y: 50, actions: [{ id: 'inspect', label: 'TAKE A CLOSER LOOK' }] },
      { id: 'kitchen-counter', name: 'The kitchen counter', detail: 'There is enough space to make something simple without getting in Ajji’s way. The ingredients are familiar; you can decide what to prepare.', x: 48, y: 72, actions: [{ id: 'cook', label: 'MAKE SOMETHING TO EAT' }] }
    ]
  },
  {
    id: 'veranda',
    connections: ['living-room', 'garden'],
    title: 'The veranda',
    subtitle: 'A LITTLE SPACE BETWEEN HOME AND THE LANE',
    description: 'The shaded veranda catches the breeze before it reaches the rest of the house. Plant pots line the edge, and the lane is never entirely quiet.',
    hotspots: [
      { id: 'veranda-chair', name: 'The wooden chair', detail: 'The chair has a shallow dip where someone has sat for years. It is a good place to spend a few minutes without needing to do anything.', x: 28, y: 67, actions: [{ id: 'sit', label: 'SIT FOR A WHILE' }] },
      { id: 'jasmine-pot', name: 'The jasmine plant', detail: 'A few fresh buds have appeared near the end of one branch. The soil is dark from the last watering, and a fallen leaf rests against the pot.', x: 73, y: 55, actions: [{ id: 'inspect', label: 'CHECK THE PLANT' }, { id: 'water', label: 'WATER THE JASMINE' }] },
      { id: 'lane-view', name: 'The lane', detail: 'A neighbour closes a gate. Somewhere further down the road, a pressure cooker whistles. The day carries on at its own pace.', x: 50, y: 22, actions: [{ id: 'inspect', label: 'WATCH THE LANE' }] }
    ]
  },
  {
    id: 'bedroom',
    connections: ['living-room'],
    title: 'Candy’s bedroom',
    subtitle: 'YOUR OWN CORNER OF THE HOUSE',
    description: 'Your room is quiet and familiar. The desk is near the window, the bed is still unmade, and a few things have been left exactly where you put them.',
    hotspots: [
      { id: 'bedroom-desk', name: 'The desk and computer', detail: 'The computer is ready to wake. Your desk has enough room for a personal project, a little browsing or sorting through files.', x: 68, y: 58, actions: [{ id: 'computer', label: 'SIT AT THE COMPUTER' }] },
      { id: 'bedroom-bed', name: 'The bed', detail: 'The sheets are slightly rumpled. You could lie down and let the next part of the day arrive without rushing it. In the evening or at night, you can sleep through to the next morning. Your bedroom is also a private place to spend a little time on your own, whenever you choose.', x: 28, y: 69, actions: [{ id: 'rest', label: 'REST UNTIL THE NEXT PERIOD' }, { id: 'sleep', label: 'SLEEP UNTIL MORNING' }, { id: 'private-time', label: 'PRIVATE TIME' }] },
      { id: 'bedroom-phone', name: 'Your phone', detail: 'Your phone is within reach. There may be messages waiting, or you can check the contacts you have collected so far.', x: 47, y: 49, actions: [{ id: 'phone', label: 'PICK UP YOUR PHONE' }] },
      { id: 'bedroom-wardrobe', name: 'The wardrobe', detail: 'Your clothes are arranged well enough. A familiar shirt hangs near the front, ready for the next time you head out.', x: 82, y: 34, actions: [{ id: 'inspect', label: 'OPEN THE WARDROBE' }] }
    ]
  },
  {
    id: 'entrance',
    connections: ['living-room'],
    title: 'The entrance hall',
    subtitle: 'THE LITTLE THRESHOLD TO THE WORLD OUTSIDE',
    description: 'The entrance is narrow but bright. Shoes are lined along one wall, the umbrella stand is always a little crowded, and the front door lets in the sounds of the lane.',
    hotspots: [
      { id: 'entrance-shoe-rack', name: 'The shoe rack', detail: 'The familiar pairs are arranged in a loose order that only the people who live here understand. A pair of sandals has been pushed slightly out of line.', x: 24, y: 66, actions: [{ id: 'inspect', label: 'CHECK THE SHOES' }] },
      { id: 'umbrella-stand', name: 'The umbrella stand', detail: 'A few umbrellas lean together in the corner. One is still damp from yesterday’s rain, and another has a small repair near its handle.', x: 75, y: 57, actions: [{ id: 'inspect', label: 'LOOK AT THE UMBRELLAS' }] },
      { id: 'front-door', name: 'The front door', detail: 'The latch is polished from years of use. Beyond it, the front step and the lane are only a few steps away.', x: 51, y: 23, actions: [{ id: 'inspect', label: 'LOOK TOWARDS THE LANE' }] }
    ]
  },
  {
    id: 'dining-room',
    connections: ['kitchen'],
    title: 'The dining room',
    subtitle: 'WHERE THE HOUSE COMES TOGETHER',
    description: 'The dining room sits just beyond the kitchen. The table has room for everyone, even when a few extra plates appear, and the sideboard holds the things that come out for family meals.',
    hotspots: [
      { id: 'dining-table', name: 'The dining table', detail: 'A faint ring from a steel tumbler remains near one corner. The chairs are not perfectly aligned, but everyone knows where they usually sit.', x: 49, y: 62, actions: [{ id: 'sit', label: 'SIT AT THE TABLE' }] },
      { id: 'dining-sideboard', name: 'The sideboard', detail: 'The sideboard holds folded napkins, serving spoons and a small stack of plates. The top drawer sticks unless it is pulled gently.', x: 78, y: 38, actions: [{ id: 'inspect', label: 'OPEN THE DRAWER' }] },
      { id: 'water-jug', name: 'The water jug', detail: 'A steel jug and a row of tumblers are kept ready here. The water is cool, and someone has remembered to refill it.', x: 23, y: 45, actions: [{ id: 'inspect', label: 'CHECK THE WATER' }] }
    ]
  },
  {
    id: 'garden',
    connections: ['veranda'],
    title: 'The back garden',
    subtitle: 'A QUIET PATCH OF GREEN',
    description: 'The small garden is more useful than grand. A tulsi plant grows near the steps, a few hardy pots line the wall, and the shade changes as the afternoon moves along.',
    hotspots: [
      { id: 'tulsi-plant', name: 'The tulsi plant', detail: 'The leaves are glossy after the morning watering. A tiny new shoot has appeared near the base, easy to miss unless you stop and look.', x: 26, y: 49, actions: [{ id: 'inspect', label: 'LOOK AT THE NEW SHOOT' }, { id: 'water', label: 'WATER THE TULSI' }] },
      { id: 'garden-bench', name: 'The garden bench', detail: 'The old bench sits beneath a patch of shade. It is a comfortable place to sit for a little while and listen to the leaves moving overhead.', x: 63, y: 70, actions: [{ id: 'sit', label: 'SIT IN THE SHADE' }] },
      { id: 'garden-pots', name: 'The row of pots', detail: 'The pots hold a mix of familiar household plants. One has been turned towards the light, and a small watering can rests beside the wall.', x: 78, y: 43, actions: [{ id: 'inspect', label: 'CHECK THE POTS' }, { id: 'water', label: 'WATER THE POTS' }] }
    ]
  }
];

export function getHomeRoom(roomId: HomeRoom['id']): HomeRoom {
  return HOME_ROOMS.find(room => room.id === roomId) ?? HOME_ROOMS[0];
}

/** Build contextual feedback for a time-costing action in the selected home hotspot. */
export function describeHomeActionOutcome(actionId: HomeActionId, hotspot: Pick<HomeHotspot, 'name'>): string {
  if (actionId === 'rest') return 'You lie down for a while and let the house carry on around you.';
  if (actionId === 'listen') return 'The radio settles on a familiar station. A song plays between two short pieces of local news.';
  if (actionId === 'water') return 'You water ' + hotspot.name.toLowerCase() + ' carefully, giving the soil time to soak it in. You can see that you have tended to it today whenever you return.';
  if (actionId === 'sit') {
    return 'You settle in at ' + hotspot.name.toLowerCase() + ' for a few minutes and let the day move at its own pace.';
  }
  return 'You spend a little time with ' + hotspot.name.toLowerCase() + '.';
}


/** Preserve one-time inspection records when the general save flag list reaches its cap. */
export function retainHomeInspectionFlags(flags: string[], retainedFlags: string[]): string[] {
  const validInspectionFlags = new Set(
    HOME_ROOMS.flatMap(room => room.hotspots
      .filter(hotspot => hotspot.actions.some(action => action.id === 'inspect'))
      .map(hotspot => 'home-inspected:' + room.id + ':' + hotspot.id))
  );
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => validInspectionFlags.has(flag))
  ])];
}


const HOME_PLANT_HOTSPOTS = new Set(['tulsi-plant', 'jasmine-pot', 'garden-pots']);

export function getHomePlantWaterFlag(plantId: string, dayIndex: number): string {
  if (!HOME_PLANT_HOTSPOTS.has(plantId) || !Number.isInteger(dayIndex) || dayIndex < 0) {
    throw new Error('Unknown home plant or invalid day index.');
  }
  return 'home-plant-watered:v1:' + dayIndex + ':' + plantId;
}

export function isHomePlantWateredToday(flags: readonly string[], plantId: string, dayIndex: number): boolean {
  if (!HOME_PLANT_HOTSPOTS.has(plantId) || !Number.isInteger(dayIndex) || dayIndex < 0) return false;
  return flags.includes(getHomePlantWaterFlag(plantId, dayIndex));
}

/** Keep the latest 30 in-game days of validated plant-care state through the general save-flag cap. */
export function retainHomePlantCareFlags(flags: string[], retainedFlags: string[], currentDayIndex: number): string[] {
  const validFlags = flags.filter(flag => {
    const match = /^home-plant-watered:v1:(\d+):(tulsi-plant|jasmine-pot|garden-pots)$/.exec(flag);
    if (!match) return false;
    const dayIndex = Number(match[1]);
    return Number.isSafeInteger(dayIndex) && dayIndex >= Math.max(0, currentDayIndex - 29) && dayIndex <= currentDayIndex;
  });
  return [...new Set([...retainedFlags, ...validFlags])];
}


/** Reflect the latest player-made kitchen routine without adding another save field. */
export function getHomeRoomDescription(
  roomId: HomeRoom['id'],
  flags: readonly string[] = [],
  inventory: Readonly<Record<string, number>> = {}
): string {
  const room = getHomeRoom(roomId);
  const roomRoutines = roomId === 'kitchen'
    ? [
        { flag: 'personal-cooking-omelette', detail: 'Earlier, you made a simple omelette and toast here; the counter has been wiped down and the kitchen still feels comfortably lived-in.' },
        { flag: 'personal-cooking-upma', detail: 'Earlier, you prepared a small batch of upma here. A familiar trace of toasted spices still lingers near the counter.' },
        { flag: 'personal-cooking-improvised', detail: 'Earlier, you improvised a meal with what was already available and left the counter a little tidier.' }
      ]
    : roomId === 'bedroom'
      ? [
          { flag: 'personal-computer-project', detail: 'Earlier, you moved a personal computer project forward at the desk. It feels easy to pick up that thread again.' },
          { flag: 'personal-computer-learning', detail: 'Earlier, you followed a long-form technology or science video and left a few ideas to think about.' },
          { flag: 'personal-computer-organised', detail: 'Earlier, you sorted the files, bookmarks and desktop; the workspace is easier to return to.' },
          { flag: 'personal-gaming-balanced', detail: 'Earlier, you played a couple of matches and stopped while you were still enjoying them.' },
          { flag: 'personal-gaming-explored', detail: 'Earlier, you tried an unfamiliar game or mode and left a few new things to explore next time.' },
          { flag: 'personal-gaming-long-session', detail: 'Earlier, you settled into a longer casual gaming session before saving and shutting down.' }
        ]
      : [];
  const latest = roomRoutines
    .map(choice => ({ ...choice, index: flags.lastIndexOf(choice.flag) }))
    .filter(choice => choice.index >= 0)
    .sort((left, right) => right.index - left.index)[0];
  const plantDetails: Partial<Record<HomeRoom['id'], { plantId: string; detail: string }[]>> = {
    veranda: [
      { plantId: 'jasmine-pot', detail: 'The jasmine pot has been watered during a recent visit, and the soil looks cared for.' }
    ],
    garden: [
      { plantId: 'tulsi-plant', detail: 'The tulsi has been watered during a recent visit; the leaves look fresh against the afternoon light.' },
      { plantId: 'garden-pots', detail: 'The row of pots has been watered during a recent visit, with the soil dark around their bases.' }
    ]
  };
  const recentlyWatered = (plantDetails[roomId] ?? []).filter(plant => flags.some(flag => {
    const match = /^home-plant-watered:v1:(\d+):([a-z-]+)$/.exec(flag);
    return Boolean(match && match[2] === plant.plantId);
  })).map(plant => plant.detail);
  const pantryItems: ReadonlyArray<{ itemId: string; name: string }> = [
    { itemId: 'eggs', name: 'eggs' },
    { itemId: 'bread', name: 'bread' },
    { itemId: 'rava', name: 'semolina' },
    { itemId: 'market-spinach', name: 'spinach' },
    { itemId: 'market-tomatoes', name: 'tomatoes' },
    { itemId: 'market-curry-leaves', name: 'curry leaves' },
    { itemId: 'market-green-chillies', name: 'green chillies' }
  ];
  const pantryDetail = roomId === 'kitchen'
    ? pantryItems
        .filter(item => Number.isSafeInteger(inventory[item.itemId]) && (inventory[item.itemId] ?? 0) > 0)
        .map(item => item.name)
    : [];
  const inventoryFeedback = pantryDetail.length
    ? ' The groceries you have brought home are on hand: ' + pantryDetail.join(', ') + '.'
    : '';
  const details = [latest?.detail, ...recentlyWatered].filter((detail): detail is string => Boolean(detail));
  return details.length || inventoryFeedback
    ? room.description + ' ' + details.join(' ') + inventoryFeedback
    : room.description;
}
