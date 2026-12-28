import type { PersonalActivityEvent } from './personal-activities';
import type { WorldDay, WorldPeriod } from './daily-loop';

export type LaneActivityContext = {
  day: WorldDay;
  period: WorldPeriod;
  weather: string;
  people: readonly { name: string; status: string }[];
};

const LANE_ACTIVITY_FLAGS = [
  'personal-lane-doorstep-gardens',
  'personal-lane-rain-tree-shade',
  'personal-lane-everyday-rhythm'
] as const;

const PERIOD_DETAILS: Record<WorldPeriod, string> = {
  MORNING: 'The lane is easing into the morning. A few gates are open, and the light is still soft beneath the rain tree.',
  AFTERNOON: 'The afternoon has settled over the lane, with the rain tree casting a broad patch of shade across the paving.',
  EVENING: 'The light is lowering along the lane as people begin returning to their homes and the day grows quieter.',
  NIGHT: 'The lane is quiet at night, with the nearest verandas and gate lights marking the edges of the path.'
};

function weatherDetail(weather: string): string {
  if (['drizzle', 'rain', 'showers'].includes(weather)) {
    return 'Rain has darkened the paving, and small streams follow the edge where leaves have gathered.';
  }
  if (weather === 'clear' || weather === 'partly-cloudy') {
    return 'The air is clear, and shifting patches of sunlight reach the walls and doorstep plants.';
  }
  return 'The light is muted, and the lane feels cooler beneath the still canopy.';
}

/** A repeatable lane visit focused on shared-space details, not a generic walk or authored event. */
export function getLaneActivityEvent(context: LaneActivityContext): PersonalActivityEvent {
  const company = context.people.filter(person => person.status === 'around').map(person => person.name);
  const presence = company.length
    ? 'You notice ' + company.join(' and ') + ' nearby, each carrying on with an ordinary part of the day.'
    : 'The lane is unhurried, and you can take in the small details without needing to catch up with anyone.';
  const dayDetail = context.day === 'SATURDAY' || context.day === 'SUNDAY'
    ? 'The weekend gives the neighbourhood a little more room to move at its own pace.'
    : 'It is an ordinary weekday, and the lane keeps its familiar rhythm.';
  return {
    id: 'walk-lane',
    title: 'The small rhythms of the neighbourhood lane',
    category: 'activity',
    text: PERIOD_DETAILS[context.period] + ' ' + weatherDetail(context.weather) + ' ' + dayDetail + ' ' + presence,
    choices: [
      {
        label: 'Notice the small gardens and pots along the verandas.',
        response: 'You take in the little green corners outside the homes: a fresh leaf, a terracotta saucer catching a drip, and a pot turned towards the light. You leave everything as it is and simply enjoy how these small details soften the lane.',
        flag: LANE_ACTIVITY_FLAGS[0]
      },
      {
        label: 'Look at the changing shade beneath the rain tree.',
        response: 'You pause beneath the rain tree and watch the canopy break the light into uneven patches. A few leaves have gathered near the roots, and the familiar stretch of paving looks different from this angle.',
        flag: LANE_ACTIVITY_FLAGS[1]
      },
      {
        label: 'Pause at the bend and take in the lane’s everyday rhythm.',
        response: 'You stop at the shaded bend for a few minutes. A gate opens, footsteps pass and fade, and someone adjusts a pot near a doorway. Nothing asks for your attention; the ordinary rhythm is enough.',
        flag: LANE_ACTIVITY_FLAGS[2]
      }
    ]
  };
}

export function getLaneActivityFlags(): readonly string[] {
  return LANE_ACTIVITY_FLAGS;
}
