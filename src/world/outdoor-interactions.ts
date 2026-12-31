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

const OUTDOOR_OBSERVATION_PREFIX = 'outdoor-observation:v1:';
const OUTDOOR_OBSERVATION_FLAGS = new Set(
  OBSERVATIONS.map(observation => OUTDOOR_OBSERVATION_PREFIX + observation.locationId)
);

/**
 * Preserve the six known outdoor observations beyond the generic save-flag cap.
 * Unknown/malformed markers are discarded and duplicate markers are canonicalized.
 */
export function retainOutdoorObservationFlags(
  flags: readonly string[],
  retainedFlags: readonly string[]
): string[] {
  const retained = retainedFlags.filter(flag => !flag.startsWith(OUTDOOR_OBSERVATION_PREFIX));
  const observations = flags.filter(flag => OUTDOOR_OBSERVATION_FLAGS.has(flag));
  return [...new Set([...retained, ...observations])];
}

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
