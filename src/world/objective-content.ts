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
  },
  {
    id: 'weekend-plant-exchange',
    kind: 'invitation',
    title: 'Weekend plant exchange',
    description: 'Ananya is helping organise a relaxed plant exchange at the town square. Bring a cutting to swap, or simply help neighbours share what they know about keeping plants happy.',
    source: 'phone-private:ananya',
    timing: 'SATURDAY, 27 JUNE · AFTERNOON · TOWN SQUARE',
    nextStep: 'Meet the neighbours at the town square on Saturday afternoon.',
    locationId: 'square',
    requiredFlags: ['met-ananya'],
    availableFromDay: 13,
    expiresAfterDay: 19,
    scheduledDayIndex: 19,
    requiresAcceptance: true,
    completeWhen: { anyFlags: ['weekend-plant-exchange-complete'] }
  },
  {
    id: 'meera-photo-walk',
    kind: 'invitation',
    title: 'A morning photo walk',
    description: 'Meera has invited you to join her for an unhurried walk along the green path. She wants to look for small details in the morning light and compare what each of you notices.',
    source: 'phone-private:meera',
    timing: 'MONDAY, 29 JUNE · MORNING · GREEN PATH',
    nextStep: 'Meet Meera at the green path on Monday morning.',
    locationId: 'green-path',
    requiredFlags: ['met-meera'],
    availableFromDay: 14,
    expiresAfterDay: 21,
    scheduledDayIndex: 21,
    requiresAcceptance: true,
    completeWhen: { anyFlags: ['meera-photo-walk-complete'] }
  }
];
