import {
  canEnterNeighbourRoom,
  getNeighbourHome,
  getNeighbourRoom,
  NEIGHBOUR_HOMES,
  type NeighbourHomeAction,
  type NeighbourHomeHotspot,
  type NeighbourHouseId
} from './neighbour-homes';
import { resolveRoomNavigation } from './room-navigation';

export function neighbourHomeActionRequiresResident(action: NeighbourHomeAction): boolean {
  return action === 'talk' || action === 'knock' || action === 'play';
}

export function neighbourHomeActionConsumesTime(action: NeighbourHomeAction): boolean {
  return action === 'talk' || action === 'sit' || action === 'help' || action === 'play';
}

/** Keep an in-progress visit aligned with the world day and reset only its daily action ledger. */
export function synchronizeNeighbourHomeVisitDay(
  state: NeighbourHomeVisit | null,
  dayIndex: number
): NeighbourHomeVisit | null {
  if (!state || state.dayIndex === dayIndex) return state;
  return { ...state, dayIndex, completedActions: [] };
}

export function getMissingNeighbourHomeActionResidents(
  hotspot: NeighbourHomeHotspot,
  action: NeighbourHomeAction,
  availableResidentIds: string[]
): string[] {
  const available = new Set(availableResidentIds);
  return (hotspot.requiredResidentIds?.[action] ?? []).filter(residentId => !available.has(residentId));
}

export type NeighbourHomeVisit = {
  homeId: NeighbourHouseId;
  roomId: string;
  dayIndex: number;
  visitNumber: number;
  /** Stable keys make daily interaction limits save-friendly. */
  completedActions: string[];
};

export type NeighbourHomeAccess = {
  invited: boolean;
  familyAccess: boolean;
};

export type NeighbourHomeResult =
  | { ok: true; state: NeighbourHomeVisit; hotspot?: NeighbourHomeHotspot; action?: NeighbourHomeAction; responseText?: string; storyFlag?: string; invited?: boolean }
  | { ok: false; state: NeighbourHomeVisit | null; reason: 'not-visiting' | 'unknown-home' | 'unknown-room' | 'room-locked' | 'unknown-hotspot' | 'action-unavailable' | 'already-done' | 'not-connected' | 'wrong-house' | 'visit-number-exhausted' | 'resident-unavailable' | 'required-resident-unavailable' };

export function beginNeighbourHomeVisit(
  homeId: NeighbourHouseId,
  dayIndex: number,
  access: NeighbourHomeAccess,
  previousVisitNumber = 0
): NeighbourHomeResult {
  const home = getNeighbourHome(homeId);
  if (!home) return { ok: false, state: null, reason: 'unknown-home' };
  const room = getNeighbourRoom(homeId, home.arrivalRoomId);
  if (!room) return { ok: false, state: null, reason: 'unknown-room' };
  if (!canEnterNeighbourRoom(room, access)) return { ok: false, state: null, reason: 'room-locked' };

  if (previousVisitNumber === Number.MAX_SAFE_INTEGER) {
    return { ok: false, state: null, reason: 'visit-number-exhausted' };
  }
  const safePreviousVisitNumber = Number.isSafeInteger(previousVisitNumber) && previousVisitNumber >= 0
    ? previousVisitNumber
    : 0;
  return {
    ok: true,
    state: {
      homeId,
      roomId: room.id,
      dayIndex,
      visitNumber: safePreviousVisitNumber + 1,
      completedActions: []
    }
  };
}

export function moveWithinNeighbourHome(
  state: NeighbourHomeVisit | null,
  targetRoomId: string,
  access: NeighbourHomeAccess
): NeighbourHomeResult {
  if (!state) return { ok: false, state: null, reason: 'not-visiting' };
  if (!getNeighbourHome(state.homeId)) return { ok: false, state, reason: 'unknown-home' };
  const navigation = resolveRoomNavigation({
    kind: 'neighbour',
    homeId: state.homeId,
    currentRoomId: state.roomId,
    access
  }, targetRoomId);
  if (!navigation.ok) return { ok: false, state, reason: navigation.reason };
  return { ok: true, state: { ...state, roomId: navigation.roomId } };
}

export function performNeighbourHomeAction(
  state: NeighbourHomeVisit | null,
  roomId: string,
  hotspotId: string,
  action: NeighbourHomeAction,
  availableResidentIds: string[]
): NeighbourHomeResult {
  if (!state) return { ok: false, state: null, reason: 'not-visiting' };
  if (!getNeighbourHome(state.homeId)) return { ok: false, state, reason: 'unknown-home' };
  if (roomId !== state.roomId) return { ok: false, state, reason: 'wrong-house' };

  const room = getNeighbourRoom(state.homeId, roomId);
  if (!room) return { ok: false, state, reason: 'unknown-room' };
  const hotspot = room.hotspots.find(candidate => candidate.id === hotspotId);
  if (!hotspot) return { ok: false, state, reason: 'unknown-hotspot' };
  if (!hotspot.actions.includes(action)) return { ok: false, state, reason: 'action-unavailable' };
  if (neighbourHomeActionRequiresResident(action) && availableResidentIds.length === 0) {
    return { ok: false, state, reason: 'resident-unavailable' };
  }
  if (getMissingNeighbourHomeActionResidents(hotspot, action, availableResidentIds).length > 0) {
    return { ok: false, state, reason: 'required-resident-unavailable' };
  }

  const actionKey = [state.dayIndex, state.homeId, roomId, hotspotId, action].join(':');
  if (state.completedActions.includes(actionKey)) {
    return { ok: false, state, reason: 'already-done' };
  }

  return {
    ok: true,
    state: { ...state, completedActions: [...state.completedActions, actionKey] },
    hotspot,
    action,
    responseText: hotspot.actionResponses?.[action],
    storyFlag: hotspot.storyFlag,
    invited: action === 'knock' || action === 'talk'
  };
}

export function endNeighbourHomeVisit(_state: NeighbourHomeVisit | null): NeighbourHomeVisit | null {
  return null;
}

/** Restore a saved visit only when its household, room, day and access still agree. */
export function restoreNeighbourHomeVisitSnapshot(
  raw: unknown,
  dayIndex: number,
  access: NeighbourHomeAccess
): NeighbourHomeVisit | null {
  if (typeof raw !== 'string' || raw.length > 12000) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const value = parsed as Record<string, unknown>;
    if (typeof value.homeId !== 'string' || typeof value.roomId !== 'string') return null;
    if (!Number.isSafeInteger(value.dayIndex) || value.dayIndex !== dayIndex) return null;
    if (!Number.isSafeInteger(value.visitNumber) || (value.visitNumber as number) < 1) return null;
    if (!Array.isArray(value.completedActions) || value.completedActions.length > 500) return null;
    const home = getNeighbourHome(value.homeId as NeighbourHouseId);
    if (!home) return null;
    const room = getNeighbourRoom(home.id, value.roomId);
    if (!room || !canEnterNeighbourRoom(room, access)) return null;
    const validActionKeys = new Set(home.rooms.flatMap(candidateRoom =>
      candidateRoom.hotspots.flatMap(hotspot =>
        hotspot.actions.map(action => [dayIndex, home.id, candidateRoom.id, hotspot.id, action].join(':'))
      )
    ));
    const completedActions = [...new Set(value.completedActions.filter((item): item is string =>
      typeof item === 'string' && item.length <= 300 && validActionKeys.has(item)
    ))];
    return {
      homeId: home.id,
      roomId: room.id,
      dayIndex,
      visitNumber: value.visitNumber as number,
      completedActions: [...new Set(completedActions)]
    };
  } catch {
    return null;
  }
}

/** A compact, serialisable snapshot suitable for the existing save flags. */
export function getNeighbourHomeVisitSnapshot(state: NeighbourHomeVisit | null): string | null {
  if (!state) return null;
  return JSON.stringify({
    homeId: state.homeId,
    roomId: state.roomId,
    dayIndex: state.dayIndex,
    visitNumber: state.visitNumber,
    completedActions: state.completedActions
  });
}


export type NeighbourHomeVisitNumbers = Record<NeighbourHouseId, number>;

/** Reconcile saved visit high-water marks with any history still retained by older saves. */
export function normalizeNeighbourHomeVisitNumbers(
  raw: unknown,
  flags: string[] = []
): NeighbourHomeVisitNumbers {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw)
    ? raw as Record<string, unknown>
    : {};
  return Object.fromEntries(NEIGHBOUR_HOMES.map(home => {
    const saved = source[home.id];
    const highWater = Number.isSafeInteger(saved) && (saved as number) >= 0 ? saved as number : 0;
    return [home.id, Math.max(highWater, getHighestNeighbourHomeVisitNumber(flags, home.id))];
  })) as NeighbourHomeVisitNumbers;
}

function getHighestNeighbourHomeVisitNumber(flags: string[], homeId: NeighbourHouseId): number {
  const prefix = 'neighbour-home-visit:' + homeId + ':';
  let highest = 0;
  for (const flag of flags) {
    if (!flag.startsWith(prefix)) continue;
    const suffix = flag.slice(prefix.length);
    if (!/^\d+$/.test(suffix)) continue;
    const value = Number(suffix);
    if (Number.isSafeInteger(value) && value > highest) highest = value;
  }
  return highest;
}

/** Derive the next visit number from saved high-water state and any retained history. */
export function getNextNeighbourHomeVisitNumber(
  flags: string[],
  homeId: NeighbourHouseId,
  previousNumber = 0
): number | null {
  const savedHighWater = Number.isSafeInteger(previousNumber) && previousNumber >= 0 ? previousNumber : 0;
  const highestKnownNumber = Math.max(savedHighWater, getHighestNeighbourHomeVisitNumber(flags, homeId));
  return highestKnownNumber >= Number.MAX_SAFE_INTEGER ? null : highestKnownNumber + 1;
}


/** Keep authored household state and current-day action limits beyond the general save flag cap. */
export function retainNeighbourHomeCriticalFlags(flags: string[], retainedFlags: string[], dayIndex: number): string[] {
  const persistentFlags = new Set(NEIGHBOUR_HOMES.flatMap(home => [
    'home-invited:' + home.id,
    'visited-neighbour-home:' + home.id,
    ...home.rooms.flatMap(room => room.hotspots.flatMap(hotspot => hotspot.storyFlag ? [hotspot.storyFlag] : []))
  ]));
  const dailyActionFlags = new Set<string>();
  if (Number.isSafeInteger(dayIndex) && dayIndex >= 0) {
    for (const home of NEIGHBOUR_HOMES) {
      for (const room of home.rooms) {
        for (const hotspot of room.hotspots) {
          for (const action of hotspot.actions) {
            dailyActionFlags.add(['neighbour-home-action', dayIndex, home.id, room.id, hotspot.id, action].join(':'));
          }
        }
      }
    }
  }
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => persistentFlags.has(flag) || dailyActionFlags.has(flag))
  ])];
}
