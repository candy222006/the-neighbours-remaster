import type { PersonalActivityEvent } from './personal-activities';
import type { WorldDay, WorldPeriod } from './daily-loop';

export type LakesideActivityContext = {
  day: WorldDay;
  period: WorldPeriod;
  weather: string;
  people: readonly { name: string; status: string }[];
};

const LAKESIDE_FLAGS = [
  'personal-lakeside-reeds',
  'personal-lakeside-reflections',
  'personal-lakeside-pause'
] as const;

const PERIOD_DETAILS: Record<WorldPeriod, string> = {
  MORNING: 'The lake is quiet in the early light, with a thin line of mist lifting from the far bank.',
  AFTERNOON: 'The trees cast broken shade along the bank, and the water shifts colour as the clouds pass.',
  EVENING: 'The light settles low across the water, and the walking path begins to grow quieter.',
  NIGHT: 'The lakeside is dim and still; the water is difficult to make out beyond the nearest reeds.'
};

function weatherDetail(weather: string): string {
  if (['drizzle', 'rain', 'showers'].includes(weather)) {
    return 'Small rings spread across the surface, and the damp earth carries the smell of rain.';
  }
  if (weather === 'clear' || weather === 'partly-cloudy') {
    return 'The open sky is reflected between the reeds, with a light breeze moving across the bank.';
  }
  return 'The surface is mostly calm, with only a few ripples reaching the stones at the edge.';
}

/** A repeatable, low-pressure lakeside visit distinct from paid rowboat outings. */
export function getLakesideActivityEvent(context: LakesideActivityContext): PersonalActivityEvent {
  const company = context.people.filter(person => person.status === 'around').map(person => person.name);
  const presence = company.length
    ? 'You notice ' + company.join(' and ') + ' along the path, each keeping to their own quiet stretch.'
    : 'The path is open and unhurried, so you can stay as long as you like.';
  return {
    id: 'lake-walk',
    title: 'A quiet walk beside the lake',
    category: 'activity',
    text: PERIOD_DETAILS[context.period] + ' ' + weatherDetail(context.weather) + ' ' + presence,
    choices: [
      {
        label: 'Follow the reed line for a little while.',
        response: 'You follow the bank at an easy pace, keeping a respectful distance from the reeds. A few birds move between the stems before disappearing from view.',
        flag: LAKESIDE_FLAGS[0]
      },
      {
        label: 'Watch the changing reflections on the water.',
        response: 'You pause where the trees open a view across the lake. Their reflections shift with each small ripple, never quite holding the same shape for long.',
        flag: LAKESIDE_FLAGS[1]
      },
      {
        label: 'Sit on the bank and take a quiet pause.',
        response: 'You find a dry place to sit and let the ordinary sounds around the lake settle. There is nothing you need to hurry back for.',
        flag: LAKESIDE_FLAGS[2]
      }
    ]
  };
}

export function getLakesideActivityFlags(): readonly string[] {
  return LAKESIDE_FLAGS;
}
