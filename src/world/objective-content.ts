import type { ObjectiveDefinition } from './objectives';

export const OBJECTIVES: ObjectiveDefinition[] = [
  {
    id: 'ananya-lane-cleanup',
    kind: 'invitation',
    title: 'Saturday lane clean-up',
    description: 'Ananya and a few neighbours are organising a small clean-up along the shared lane. She asked whether you could spare a little time.',
    source: 'phone-private:ananya',
    timing: 'SATURDAY, 20 JUNE · MORNING · THE NEIGHBOURHOOD LANE',
    nextStep: 'Go to the lane on Saturday morning and join the neighbours.',
    locationId: 'lane',
    requiredFlags: ['met-ananya'],
    availableFromDay: 1,
    expiresAfterDay: 12,
    scheduledDayIndex: 12,
    requiresAcceptance: true,
    completeWhen: { anyFlags: ['ananya-lane-cleanup-complete'] }
  }
];
