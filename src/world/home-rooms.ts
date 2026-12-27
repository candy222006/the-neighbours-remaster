export type HomeActionId = 'inspect' | 'computer' | 'phone' | 'rest' | 'cook' | 'listen' | 'sit' | 'wardrobe';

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
  id: 'living-room' | 'kitchen' | 'veranda' | 'bedroom';
  title: string;
  subtitle: string;
  description: string;
  connections: HomeRoom['id'][];
  hotspots: HomeHotspot[];
};

export const HOME_ROOMS: HomeRoom[] = [
  {
    id: 'living-room',
    connections: ['kitchen', 'veranda', 'bedroom'],
    title: 'The living room',
    subtitle: 'THE HEART OF THE HOUSE',
    description: 'The room is comfortable in the way familiar rooms tend to be. The old wooden cabinet still stands beside the window, and the ceiling fan turns with its usual soft rhythm.',
    hotspots: [
      { id: 'family-photograph', name: 'Family photograph', detail: 'A framed photograph from years ago. The edges have faded a little, but everyone in it is looking in a different direction and Ajji is laughing at something outside the frame.', x: 24, y: 36, actions: [{ id: 'inspect', label: 'LOOK CLOSER' }] },
      { id: 'old-radio', name: 'The old radio', detail: 'The radio sits on the cabinet, its tuning dial worn smooth. Ajja usually keeps it low enough that the sound becomes part of the room rather than something anyone has to listen to.', x: 73, y: 43, actions: [{ id: 'listen', label: 'TURN ON THE RADIO' }] },
      { id: 'window-seat', name: 'The window', detail: 'From here you can see a little of the lane through the rain tree branches. A scooter passes, then the street settles again.', x: 50, y: 20, actions: [{ id: 'inspect', label: 'LOOK OUTSIDE' }] }
    ]
  },
  {
    id: 'kitchen',
    connections: ['living-room'],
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
    connections: ['living-room'],
    title: 'The veranda',
    subtitle: 'A LITTLE SPACE BETWEEN HOME AND THE LANE',
    description: 'The shaded veranda catches the breeze before it reaches the rest of the house. Plant pots line the edge, and the lane is never entirely quiet.',
    hotspots: [
      { id: 'veranda-chair', name: 'The wooden chair', detail: 'The chair has a shallow dip where someone has sat for years. It is a good place to spend a few minutes without needing to do anything.', x: 28, y: 67, actions: [{ id: 'sit', label: 'SIT FOR A WHILE' }] },
      { id: 'jasmine-pot', name: 'The jasmine plant', detail: 'A few fresh buds have appeared near the end of one branch. The soil is dark from the last watering, and a fallen leaf rests against the pot.', x: 73, y: 55, actions: [{ id: 'inspect', label: 'CHECK THE PLANT' }] },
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
      { id: 'bedroom-bed', name: 'The bed', detail: 'The sheets are slightly rumpled. You could lie down and let the next part of the day arrive without rushing it.', x: 28, y: 69, actions: [{ id: 'rest', label: 'REST UNTIL THE NEXT PERIOD' }] },
      { id: 'bedroom-phone', name: 'Your phone', detail: 'Your phone is within reach. There may be messages waiting, or you can check the contacts you have collected so far.', x: 47, y: 49, actions: [{ id: 'phone', label: 'PICK UP YOUR PHONE' }] },
      { id: 'bedroom-wardrobe', name: 'The wardrobe', detail: 'Your clothes are arranged in familiar sections: things for staying in, everyday outfits and a few better pieces for going out. You can choose what to wear before heading into town.', x: 82, y: 34, actions: [{ id: 'wardrobe', label: 'BROWSE YOUR CLOTHES' }] }
    ]
  }
];

export function getHomeRoom(roomId: HomeRoom['id']): HomeRoom {
  return HOME_ROOMS.find(room => room.id === roomId) ?? HOME_ROOMS[0];
}
