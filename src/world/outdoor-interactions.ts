import type { LocationId } from '../story/types';

export type OutdoorObservation = {
  locationId: Extract<LocationId, 'lane' | 'green-path' | 'square' | 'lake'>;
  label: string;
};

const OBSERVATIONS: readonly OutdoorObservation[] = [
  { locationId: 'lane', label: 'the rain-tree roots along the verge' },
  { locationId: 'green-path', label: 'the rainwater channel' },
  { locationId: 'square', label: 'the planted edge beside the benches' },
  { locationId: 'lake', label: 'the reedbed along the shoreline' }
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
