import type { PersonalActivityEvent } from './personal-activities';
import type { WorldDay, WorldPeriod } from './daily-loop';

export type OutdoorActivityContext = {
  day: WorldDay;
  period: WorldPeriod;
  weather: string;
  people: readonly { name: string; status: string }[];
};

const OUTDOOR_FLAGS = [
  'personal-green-path-waterline',
  'personal-green-path-canopy',
  'personal-green-path-footbridge'
] as const;

const PERIOD_DETAILS: Record<WorldPeriod, string> = {
  MORNING: 'The path is still cool, and the first light reaches the water between the trees.',
  AFTERNOON: 'The shade breaks the afternoon heat into small, moving patches along the path.',
  EVENING: 'The light is softer now, and the path is settling into its quieter evening rhythm.',
  NIGHT: 'The path is dim and quiet; the water is mostly a sound beneath the trees.'
};

function weatherDetail(weather: string): string {
  if (['drizzle', 'rain', 'showers'].includes(weather)) return 'Rain has darkened the stones and the channel carries a little more water.';
  if (weather === 'clear' || weather === 'partly-cloudy') return 'A little breeze moves through the leaves and keeps the open stretches comfortable.';
  return 'The air is still, with the leaves making most of the movement overhead.';
}

/** A repeatable, choice-led Green Path outing whose scene responds to the shared world. */
export function getOutdoorActivityEvent(context: OutdoorActivityContext): PersonalActivityEvent {
  const company = context.people.filter(person => person.status === 'around').map(person => person.name);
  const presence = company.length
    ? 'You notice ' + company.join(' and ') + ' nearby, each occupied with their own part of the day.'
    : 'There is no one you need to catch up with, so you can take the path at your own pace.';
  return {
    id: 'green-walk',
    title: 'A closer look along the Green Path',
    category: 'activity',
    text: PERIOD_DETAILS[context.period] + ' ' + weatherDetail(context.weather) + ' ' + presence,
    choices: [
      {
        label: 'Follow the water channel and look for what has changed.',
        response: 'You follow the channel around its bend, noticing where the water has gathered and where small leaves have caught against the stones. The route feels a little different from the last time you walked it.',
        flag: OUTDOOR_FLAGS[0]
      },
      {
        label: 'Take the shaded side and look up through the canopy.',
        response: 'You slow down beneath the larger trees. The overlapping branches make a shifting pattern overhead, and you pick out a few small gaps where the sky shows through.',
        flag: OUTDOOR_FLAGS[1]
      },
      {
        label: 'Pause by the footbridge before heading back.',
        response: 'You stop at the footbridge and let the path carry on around you for a while. A few ordinary sounds drift across the water, then fade as you turn back.',
        flag: OUTDOOR_FLAGS[2]
      }
    ]
  };
}

export function getOutdoorActivityFlags(): readonly string[] {
  return OUTDOOR_FLAGS;
}
