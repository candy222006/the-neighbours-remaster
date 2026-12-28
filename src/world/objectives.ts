import type { LocationId } from '../story/types';
import { isKnownTownLocation } from './places';

export type ObjectiveKind = 'story' | 'personal' | 'invitation' | 'discovery';

export type ObjectiveStatus = 'locked' | 'available' | 'active' | 'completed' | 'declined' | 'missed';

export type ObjectiveDefinition = {
  id: string;
  kind: ObjectiveKind;
  title: string;
  description: string;
  source: string;
  timing?: string;
  nextStep?: string;
  /** Canonical town-map destination for a scheduled commitment. */
  locationId?: LocationId;
  requiredFlags?: readonly string[];
  blockedFlags?: readonly string[];
  availableFromDay?: number;
  expiresAfterDay?: number;
  scheduledDayIndex?: number;
  requiresAcceptance?: boolean;
  completeWhen?: {
    allFlags?: readonly string[];
    anyFlags?: readonly string[];
  };
};

export type ObjectiveContext = {
  flags: readonly string[];
  dayIndex: number;
};

export type ObjectiveTransition = {
  ok: boolean;
  status: ObjectiveStatus;
  flags: string[];
  reason?: 'not-available' | 'acceptance-required' | 'already-resolved';
};

export type ObjectiveAction = 'accept' | 'decline' | 'complete';

const OBJECTIVE_FLAG_PREFIX = 'objective:';

export function objectiveFlag(id: string, state: 'accepted' | 'declined' | 'completed' | 'missed'): string {
  return OBJECTIVE_FLAG_PREFIX + id + ':' + state;
}

const OBJECTIVE_STATE_FLAG_PATTERN = /^objective:[a-z0-9][a-z0-9-]*:(accepted|declined|completed|missed)$/;

/** Keep explicit objective lifecycle state beyond the general save flag-count cap. */
export function retainObjectiveFlags(
  flags: string[],
  retainedFlags: string[],
  definitions: readonly ObjectiveDefinition[] = []
): string[] {
  const objectiveRelatedFlags = new Set(definitions.flatMap(definition => [
    ...(definition.requiredFlags ?? []),
    ...(definition.blockedFlags ?? []),
    ...(definition.completeWhen?.allFlags ?? []),
    ...(definition.completeWhen?.anyFlags ?? [])
  ]));
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => OBJECTIVE_STATE_FLAG_PATTERN.test(flag) || objectiveRelatedFlags.has(flag))
  ])];
}

function hasAll(flags: readonly string[], required: readonly string[] = []): boolean {
  return required.every(flag => flags.includes(flag));
}

function hasAny(flags: readonly string[], candidates: readonly string[] = []): boolean {
  return candidates.some(flag => flags.includes(flag));
}

export function getObjectiveStatus(definition: ObjectiveDefinition, context: ObjectiveContext): ObjectiveStatus {
  const { flags, dayIndex } = context;

  if (flags.includes(objectiveFlag(definition.id, 'completed'))) return 'completed';
  if (flags.includes(objectiveFlag(definition.id, 'declined'))) return 'declined';
  if (flags.includes(objectiveFlag(definition.id, 'missed'))) return 'missed';

  if (!hasAll(flags, definition.requiredFlags) || hasAny(flags, definition.blockedFlags)) return 'locked';
  if (definition.availableFromDay !== undefined && dayIndex < definition.availableFromDay) return 'locked';

  const completion = definition.completeWhen;
  if (completion && (
    (completion.allFlags !== undefined && hasAll(flags, completion.allFlags)) ||
    (completion.anyFlags !== undefined && hasAny(flags, completion.anyFlags))
  )) return 'completed';

  if (definition.expiresAfterDay !== undefined && dayIndex > definition.expiresAfterDay) return 'missed';

  if (definition.requiresAcceptance && flags.includes(objectiveFlag(definition.id, 'accepted'))) return 'active';
  return 'available';
}

export function transitionObjective(
  definition: ObjectiveDefinition,
  context: ObjectiveContext,
  action: ObjectiveAction
): ObjectiveTransition {
  const current = getObjectiveStatus(definition, context);
  const flags = [...context.flags];

  if (current === 'completed' || current === 'declined' || current === 'missed') {
    return { ok: false, status: current, flags, reason: 'already-resolved' };
  }

  if (action === 'accept') {
    if (current !== 'available') return { ok: false, status: current, flags, reason: 'not-available' };
    if (!definition.requiresAcceptance) return { ok: false, status: current, flags, reason: 'not-available' };
    flags.push(objectiveFlag(definition.id, 'accepted'));
  } else if (action === 'decline') {
    if (current !== 'available' && current !== 'active') {
      return { ok: false, status: current, flags, reason: 'not-available' };
    }
    flags.push(objectiveFlag(definition.id, 'declined'));
  } else {
    if (current !== 'available' && current !== 'active') {
      return { ok: false, status: current, flags, reason: 'not-available' };
    }
    if (definition.requiresAcceptance && current !== 'active') {
      return { ok: false, status: current, flags, reason: 'acceptance-required' };
    }
    flags.push(objectiveFlag(definition.id, 'completed'));
  }

  const nextContext = { ...context, flags };
  return { ok: true, status: getObjectiveStatus(definition, nextContext), flags };
}

export function validateObjectiveDefinitions(definitions: readonly ObjectiveDefinition[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const definition of definitions) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(definition.id)) errors.push('Invalid objective id: ' + definition.id);
    if (ids.has(definition.id)) errors.push('Duplicate objective id: ' + definition.id);
    ids.add(definition.id);

    if (!definition.title.trim()) errors.push('Objective ' + definition.id + ' needs a title.');
    if (!definition.description.trim()) errors.push('Objective ' + definition.id + ' needs a description.');
    if (!definition.source.trim()) errors.push('Objective ' + definition.id + ' needs a source.');
    if (definition.availableFromDay !== undefined && definition.availableFromDay < 0) {
      errors.push('Objective ' + definition.id + ' has an invalid availability day.');
    }
    if (definition.expiresAfterDay !== undefined && definition.expiresAfterDay < 0) {
      errors.push('Objective ' + definition.id + ' has an invalid expiry day.');
    }
    if (definition.locationId !== undefined && !isKnownTownLocation(definition.locationId)) {
      errors.push('Objective ' + definition.id + ' has an unknown town location.');
    }
    if (definition.scheduledDayIndex !== undefined && definition.scheduledDayIndex < 0) {
      errors.push('Objective ' + definition.id + ' has an invalid scheduled day.');
    }
    if (definition.scheduledDayIndex !== undefined && definition.availableFromDay !== undefined && definition.scheduledDayIndex < definition.availableFromDay) {
      errors.push('Objective ' + definition.id + ' is scheduled before it becomes available.');
    }
    if (definition.scheduledDayIndex !== undefined && definition.expiresAfterDay !== undefined && definition.scheduledDayIndex > definition.expiresAfterDay) {
      errors.push('Objective ' + definition.id + ' is scheduled after it expires.');
    }
    if (
      definition.availableFromDay !== undefined &&
      definition.expiresAfterDay !== undefined &&
      definition.expiresAfterDay < definition.availableFromDay
    ) errors.push('Objective ' + definition.id + ' expires before it becomes available.');

    if (definition.completeWhen?.allFlags?.length === 0) {
      errors.push('Objective ' + definition.id + ' has an empty allFlags completion condition.');
    }
    if (definition.completeWhen?.anyFlags?.length === 0) {
      errors.push('Objective ' + definition.id + ' has an empty anyFlags completion condition.');
    }
  }

  return errors;
}


/** Return only active or completed objectives scheduled for the selected calendar day. */
export function getScheduledObjectivesForDay(
  definitions: readonly ObjectiveDefinition[],
  scheduledDayIndex: number,
  context: ObjectiveContext
): ObjectiveDefinition[] {
  return definitions
    .filter(definition => definition.scheduledDayIndex === scheduledDayIndex)
    .filter(definition => {
      const status = getObjectiveStatus(definition, context);
      return status === 'active' || status === 'completed';
    });
}
