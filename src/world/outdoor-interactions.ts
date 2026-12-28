import type { LocationId } from '../story/types';

export type OutdoorObservation = {
  locationId: Extract<LocationId, 'lane' | 'green-path' | 'square' | 'lake' | 'market' | 'boathouse'>;
  label: string;
};

const OBSERVATIONS: readonly OutdoorObservation[] = [
  { locationId: 'lane', label: 'the rain-tree roots along the verge' },
  { locationId: 'green-path', label: 'the rainwater channel' },
  { locationId: 'square', label: 'the planted edge beside the benches' },
  { locationId: 'lake', label: 'the reedbed along the shoreline' },
  { locationId: 'market', label: 'the baskets of seasonal greens beneath the awnings' },
  { locationId: 'boathouse', label: 'the worn timber grain along the landing' }
];

export function getOutdoorObservation(locationId: string): OutdoorObservation | null {
  return OBSERVATIONS.find(observation => observation.locationId === locationId) ?? null;
}

export function getOutdoorObservationFlag(locationId: string): string {
  return 'outdoor-observation:v1:' + locationId;
}

export function hasOutdoorObservation(flags: readonly string[], locationId: string): boolean {
  return flags.includes(getOutdoorObservationFlag(locationId));
}

export function recordOutdoorObservation(flags: string[], locationId: string): boolean {
  if (!getOutdoorObservation(locationId) || hasOutdoorObservation(flags, locationId)) return false;
  flags.push(getOutdoorObservationFlag(locationId));
  return true;
}
