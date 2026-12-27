import {
  canEnterNeighbourRoom,
  getNeighbourHome,
  getNeighbourRoom,
  type NeighbourHomeAction,
  type NeighbourHomeHotspot,
  type NeighbourHouseId
} from './neighbour-homes';
import { resolveRoomNavigation } from './room-navigation';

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
  | { ok: false; state: NeighbourHomeVisit | null; reason: 'not-visiting' | 'unknown-home' | 'unknown-room' | 'room-locked' | 'unknown-hotspot' | 'action-unavailable' | 'already-done' | 'not-connected' | 'wrong-house' };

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

  return {
    ok: true,
    state: {
      homeId,
      roomId: room.id,
      dayIndex,
      visitNumber: previousVisitNumber + 1,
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
  const current = getNeighbourRoom(state.homeId, state.roomId);
  if (!current) return { ok: false, state, reason: 'unknown-room' };
  const target = getNeighbourRoom(state.homeId, targetRoomId);
  if (!target) return { ok: false, state, reason: 'unknown-room' };
  if (!(current.connections ?? []).includes(targetRoomId)) return { ok: false, state, reason: 'not-connected' };
  if (!canEnterNeighbourRoom(target, access)) return { ok: false, state, reason: 'room-locked' };
  return { ok: true, state: { ...state, roomId: target.id } };
}

export function performNeighbourHomeAction(
  state: NeighbourHomeVisit | null,
  roomId: string,
  hotspotId: string,
  action: NeighbourHomeAction
): NeighbourHomeResult {
  if (!state) return { ok: false, state: null, reason: 'not-visiting' };
  if (!getNeighbourHome(state.homeId)) return { ok: false, state, reason: 'unknown-home' };
  if (roomId !== state.roomId) return { ok: false, state, reason: 'wrong-house' };

  const room = getNeighbourRoom(state.homeId, roomId);
  if (!room) return { ok: false, state, reason: 'unknown-room' };
  const hotspot = room.hotspots.find(candidate => candidate.id === hotspotId);
  if (!hotspot) return { ok: false, state, reason: 'unknown-hotspot' };
  if (!hotspot.actions.includes(action)) return { ok: false, state, reason: 'action-unavailable' };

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
