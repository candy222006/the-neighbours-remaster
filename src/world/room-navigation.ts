import { HOME_ROOMS, type HomeRoom } from './home-rooms';
import {
  canEnterNeighbourRoom,
  getNeighbourHome,
  getNeighbourRoom,
  type NeighbourHouseId
} from './neighbour-homes';

export type RoomAccessContext = {
  invited: boolean;
  familyAccess: boolean;
};

export type RoomNavigationContext =
  | { kind: 'grandparents'; currentRoomId: string }
  | { kind: 'neighbour'; homeId: NeighbourHouseId; currentRoomId: string; access: RoomAccessContext };

export type RoomNavigationOption = {
  roomId: string;
  title: string;
  accessible: boolean;
  lockedReason?: 'invitation-required' | 'family-only';
};

export type RoomNavigationFailure = 'unknown-home' | 'unknown-room' | 'not-connected' | 'room-locked';

export type RoomNavigationResult =
  | { ok: true; roomId: string; title: string }
  | { ok: false; reason: RoomNavigationFailure };

function grandparentsRoom(roomId: string): HomeRoom | undefined {
  return HOME_ROOMS.find(room => room.id === roomId);
}

/**
 * Lists only direct exits from the current room. Both home explorers use this
 * read-only view of their existing content registries; it does not duplicate
 * room definitions or persist derived navigation state.
 */
export function getRoomNavigationOptions(context: RoomNavigationContext): RoomNavigationOption[] {
  if (context.kind === 'grandparents') {
    const current = grandparentsRoom(context.currentRoomId);
    if (!current) return [];
    return current.connections.flatMap(roomId => {
      const target = grandparentsRoom(roomId);
      return target ? [{ roomId: target.id, title: target.title, accessible: true }] : [];
    });
  }

  const home = getNeighbourHome(context.homeId);
  if (!home) return [];
  const current = getNeighbourRoom(context.homeId, context.currentRoomId);
  if (!current) return [];

  return (current.connections ?? []).flatMap(roomId => {
    const target = getNeighbourRoom(context.homeId, roomId);
    if (!target) return [];
    const accessible = canEnterNeighbourRoom(target, context.access);
    return [{
      roomId: target.id,
      title: target.title,
      accessible,
      ...(!accessible ? {
        lockedReason: target.access === 'family-only' ? 'family-only' as const : 'invitation-required' as const
      } : {})
    }];
  });
}

/**
 * Validates a requested doorway move against the same graph used to render
 * navigation. A destination must exist, be directly connected and be open to
 * the current visitor.
 */
export function resolveRoomNavigation(
  context: RoomNavigationContext,
  targetRoomId: string
): RoomNavigationResult {
  if (context.kind === 'grandparents') {
    const current = grandparentsRoom(context.currentRoomId);
    if (!current) return { ok: false, reason: 'unknown-room' };
    const target = grandparentsRoom(targetRoomId);
    if (!target) return { ok: false, reason: 'unknown-room' };
    if (!current.connections.some(connectionId => connectionId === targetRoomId)) return { ok: false, reason: 'not-connected' };
    return { ok: true, roomId: target.id, title: target.title };
  }

  if (!getNeighbourHome(context.homeId)) return { ok: false, reason: 'unknown-home' };
  const current = getNeighbourRoom(context.homeId, context.currentRoomId);
  if (!current) return { ok: false, reason: 'unknown-room' };
  const target = getNeighbourRoom(context.homeId, targetRoomId);
  if (!target) return { ok: false, reason: 'unknown-room' };
  if (!(current.connections ?? []).includes(targetRoomId)) return { ok: false, reason: 'not-connected' };
  if (!canEnterNeighbourRoom(target, context.access)) return { ok: false, reason: 'room-locked' };
  return { ok: true, roomId: target.id, title: target.title };
}

/** Registry integrity checks shared by CI and future content-authoring tools. */
export function validateGrandparentsRoomGraph(rooms: readonly HomeRoom[] = HOME_ROOMS): string[] {
  const errors: string[] = [];
  const roomIds = new Set<string>();

  for (const room of rooms) {
    if (roomIds.has(room.id)) errors.push('Duplicate grandparents room id: ' + room.id);
    roomIds.add(room.id);
  }

  for (const room of rooms) {
    const hotspotIds = new Set<string>();
    for (const hotspot of room.hotspots) {
      if (hotspotIds.has(hotspot.id)) errors.push(room.id + ': duplicate hotspot id ' + hotspot.id);
      hotspotIds.add(hotspot.id);
      if (!hotspot.name.trim() || !hotspot.detail.trim()) errors.push(room.id + ': hotspot ' + hotspot.id + ' has missing descriptive text');
      if (hotspot.actions.length === 0) errors.push(room.id + ': hotspot ' + hotspot.id + ' has no actions');
      if (!Number.isFinite(hotspot.x) || !Number.isFinite(hotspot.y) || hotspot.x < 0 || hotspot.x > 100 || hotspot.y < 0 || hotspot.y > 100) {
        errors.push(room.id + ': hotspot ' + hotspot.id + ' has invalid scene coordinates');
      }
    }

    for (const targetId of room.connections) {
      const target = rooms.find(candidate => candidate.id === targetId);
      if (!target) errors.push(room.id + ': connects to missing room ' + targetId);
      else if (!target.connections.includes(room.id)) errors.push(room.id + ': connection to ' + targetId + ' is not reciprocal');
    }
  }

  const arrival = rooms.find(room => room.id === 'living-room');
  if (!arrival) errors.push('Grandparents home is missing its living-room arrival space');
  else {
    const reached = new Set<string>([arrival.id]);
    const queue = [arrival.id];
    while (queue.length) {
      const currentId = queue.shift();
      const current = rooms.find(room => room.id === currentId);
      for (const targetId of current?.connections ?? []) {
        if (roomIds.has(targetId) && !reached.has(targetId)) {
          reached.add(targetId);
          queue.push(targetId);
        }
      }
    }
    for (const room of rooms) if (!reached.has(room.id)) errors.push('Grandparents room is disconnected from arrival: ' + room.id);
  }

  return errors;
}
