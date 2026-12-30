import type { LocationId } from '../story/types';
import type { WorldPeriod, WorldState } from './daily-loop';
import type { PersonalActivityEvent } from './personal-activities';

export const WORLD_START_DATE = new Date(2026, 5, 8);

export type WeatherCondition = 'clear' | 'partly-cloudy' | 'cloudy' | 'humid' | 'drizzle' | 'rain' | 'showers' | 'overcast';

export type WeatherProfile = {
  condition: WeatherCondition;
  label: string;
  icon: string;
  temperature: number;
  description: string;
};

export type TownFestival = {
  id: string;
  name: string;
  month: number;
  day: number;
  locationId: LocationId;
  description: string;
  /** Additional world periods when this event keeps its location open beyond normal hours. */
  extendedPeriods?: WorldPeriod[];
};

export const TOWN_FESTIVALS: TownFestival[] = [
  {
    id: 'monsoon-market',
    name: 'Monsoon Welcome Market',
    month: 6,
    day: 20,
    locationId: 'market',
    description: 'The market stays open later than usual. Local stalls put out seasonal produce, snacks and handmade things, while neighbours stop to catch up under the awnings.',
    extendedPeriods: ['EVENING']
  },
  {
    id: 'lake-lights',
    name: 'Lake Lights Evening',
    month: 6,
    day: 21,
    locationId: 'lake',
    description: 'Residents gather near the lake for a quiet evening of lamps, food stalls and music. The organisers keep the lights away from the water and leave the walking path clear.'
  },
  {
    id: 'independence-day',
    name: 'Independence Day Gathering',
    month: 8,
    day: 15,
    locationId: 'square',
    description: 'The school and neighbourhood association hold a morning flag ceremony, followed by a small programme and breakfast for anyone who wants to stay.'
  },
  {
    id: 'teachers-day',
    name: 'Teachers’ Day Programme',
    month: 9,
    day: 5,
    locationId: 'square',
    description: 'Former students and local families gather to thank the teachers who shaped the town. There are speeches, old photographs and a table of handwritten notes.'
  },
  {
    id: 'service-day',
    name: 'Neighbourhood Service Day',
    month: 10,
    day: 2,
    locationId: 'square',
    description: 'Residents organise a practical morning of cleaning shared paths, sorting supplies and checking the public noticeboards before the festive season.'
  },
  {
    id: 'rajyotsava',
    name: 'Karnataka Rajyotsava',
    month: 11,
    day: 1,
    locationId: 'square',
    description: 'The town marks Karnataka Rajyotsava with Kannada songs, a small cultural programme, local food stalls and a gathering of families.'
  },
  {
    id: 'kambala-weekend',
    name: 'Kambala Weekend',
    month: 11,
    day: 21,
    locationId: 'market',
    description: 'A nearby Kambala association hosts its annual race-day outing. The market becomes a meeting point for families heading out together, with food stalls and a return bus in the evening.'
  },
  {
    id: 'christmas-lunch',
    name: 'Christmas Community Lunch',
    month: 12,
    day: 25,
    locationId: 'square',
    description: 'Neighbours share a long community lunch, with homemade food, a few songs and enough extra plates for anyone who arrives late.'
  },
  {
    id: 'republic-day',
    name: 'Republic Day Gathering',
    month: 1,
    day: 26,
    locationId: 'square',
    description: 'The school ground hosts a flag ceremony and a short community programme. Families stay afterwards for tea and conversation.'
  }
];

const monsoonPatterns: WeatherCondition[][] = [
  ['cloudy', 'drizzle', 'partly-cloudy', 'rain', 'humid', 'clear', 'showers'],
  ['humid', 'cloudy', 'drizzle', 'partly-cloudy', 'showers', 'clear', 'overcast'],
  ['overcast', 'rain', 'cloudy', 'drizzle', 'humid', 'partly-cloudy', 'clear']
];
const postMonsoonPatterns: WeatherCondition[][] = [
  ['cloudy', 'humid', 'showers', 'partly-cloudy', 'overcast', 'clear', 'drizzle'],
  ['partly-cloudy', 'cloudy', 'drizzle', 'humid', 'showers', 'clear', 'cloudy'],
  ['overcast', 'partly-cloudy', 'humid', 'showers', 'cloudy', 'clear', 'drizzle']
];
const drySeasonPatterns: WeatherCondition[][] = [
  ['clear', 'partly-cloudy', 'clear', 'cloudy', 'clear', 'partly-cloudy', 'clear'],
  ['partly-cloudy', 'clear', 'humid', 'clear', 'cloudy', 'clear', 'partly-cloudy'],
  ['clear', 'clear', 'partly-cloudy', 'humid', 'clear', 'cloudy', 'clear']
];
const summerPatterns: WeatherCondition[][] = [
  ['clear', 'humid', 'clear', 'partly-cloudy', 'humid', 'clear', 'partly-cloudy'],
  ['humid', 'clear', 'cloudy', 'clear', 'humid', 'partly-cloudy', 'clear'],
  ['clear', 'partly-cloudy', 'humid', 'clear', 'cloudy', 'clear', 'humid']
];

const weatherDetails: Record<WeatherCondition, Omit<WeatherProfile, 'condition' | 'temperature'>> = {
  clear: { label: 'Clear skies', icon: '☀️', description: 'Warm sunlight, a little sea breeze and good visibility across town.' },
  'partly-cloudy': { label: 'Partly cloudy', icon: '🌤️', description: 'Patches of sunlight move between slow clouds. The air stays warm.' },
  cloudy: { label: 'Cloudy', icon: '☁️', description: 'A grey, humid sky hangs over the rooftops. Rain may arrive later.' },
  humid: { label: 'Warm and humid', icon: '🌥️', description: 'The air feels heavy, even in the shade. The afternoon may bring a shower.' },
  drizzle: { label: 'Light drizzle', icon: '🌦️', description: 'Fine rain comes and goes. The paths are damp but still easy to walk.' },
  rain: { label: 'Steady rain', icon: '🌧️', description: 'Rain settles over the neighbourhood, tapping on tiled roofs and collecting along the road.' },
  showers: { label: 'Passing showers', icon: '🌦️', description: 'Short bursts of rain pass through, with brighter breaks in between.' },
  overcast: { label: 'Overcast', icon: '☁️', description: 'The sky is covered from horizon to horizon. The light is soft and the air is close.' }
};

function dayOffset(date: Date): number {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const start = new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate());
  return Math.floor((local.getTime() - start.getTime()) / 86400000);
}

export function getWorldDate(world: WorldState): Date {
  return new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate() + world.dayIndex);
}

export function formatWorldDate(date: Date, includeYear = true): string {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(includeYear ? { year: 'numeric' } : {})
  }).format(date);
}

export function formatWorldMonth(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(date);
}

export function getWeatherForDate(date: Date): WeatherProfile {
  const offset = dayOffset(date);
  const month = date.getMonth() + 1;
  const patterns = month >= 6 && month <= 9
    ? monsoonPatterns
    : month === 10 || month === 11
      ? postMonsoonPatterns
      : [12, 1, 2].includes(month)
        ? drySeasonPatterns
        : summerPatterns;
  const cycle = ((Math.floor(offset / 7) % patterns.length) + patterns.length) % patterns.length;
  const weekday = ((offset % 7) + 7) % 7;
  const condition = patterns[cycle][weekday];
  const details = weatherDetails[condition];
  const temperature = month >= 6 && month <= 9
    ? 26 + (Math.abs(offset) % 4)
    : month === 10 || month === 11
      ? 27 + (Math.abs(offset) % 4)
      : [12, 1, 2].includes(month)
        ? 24 + (Math.abs(offset) % 5)
        : 30 + (Math.abs(offset) % 5);
  return { condition, ...details, temperature };
}

export function getFestivalsForDate(date: Date): TownFestival[] {
  return TOWN_FESTIVALS.filter(festival => festival.month === date.getMonth() + 1 && festival.day === date.getDate());
}

/** Resolve the authored festival schedule against the game's deterministic day index. */
export function getFestivalsForDayIndex(dayIndex: number): TownFestival[] {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return [];
  const date = new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate() + dayIndex);
  return getFestivalsForDate(date);
}

/** Return whether a festival explicitly extends this location's opening period. */
export function hasFestivalOpeningOverride(locationId: LocationId, period: WorldPeriod, dayIndex: number): boolean {
  return getFestivalsForDayIndex(dayIndex).some(festival =>
    festival.locationId === locationId && festival.extendedPeriods?.includes(period)
  );
}

export function getUpcomingFestivals(date: Date, limit = 5): Array<{ festival: TownFestival; date: Date }> {
  const events: Array<{ festival: TownFestival; date: Date }> = [];
  for (let year = date.getFullYear(); year <= date.getFullYear() + 1; year++) {
    for (const festival of TOWN_FESTIVALS) {
      const eventDate = new Date(year, festival.month - 1, festival.day);
      if (eventDate.getTime() >= new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()) {
        events.push({ festival, date: eventDate });
      }
    }
  }
  return events.sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, limit);
}

const festivalChoices: Record<string, PersonalActivityEvent['choices']> = {
  'monsoon-market': [
    { label: 'Walk through the stalls and try something local.', response: 'You take the longer route between the stalls, stopping for a warm snack and a conversation with a vendor who remembers your grandparents.', flag: 'festival-monsoon-market-stalls' },
    { label: 'Help a vendor move the last crates beneath the awning.', response: 'The crates are heavier than they looked. By the time the rain starts again, the stall is ready and the vendor insists you take a small packet of roasted groundnuts.', flag: 'festival-monsoon-market-helped' },
    { label: 'Find a dry place and watch the market settle into evening.', response: 'The market grows louder and then slowly softer as families finish their shopping. You watch the rain bead along the awnings and let the evening unfold.', flag: 'festival-monsoon-market-watched' }
  ],
  'lake-lights': [
    { label: 'Help arrange the lamps along the path.', response: 'You help place the lamps where they can be seen without getting close to the water. When the first ones are lit, the lake catches a long, wavering line of light.', flag: 'festival-lake-lights-helped' },
    { label: 'Walk around and take in the gathering.', response: 'Families move between the food stalls and the lakeside path. Someone is tuning a small speaker, children are comparing paper lanterns, and the whole place feels gently busy.', flag: 'festival-lake-lights-walked' },
    { label: 'Sit back and watch the lights come on.', response: 'You find a place away from the crowd. The lamps appear one by one, and the reflections move whenever the breeze touches the water.', flag: 'festival-lake-lights-watched' }
  ],
  'independence-day': [
    { label: 'Attend the flag ceremony.', response: 'The flag rises above the school ground while the morning programme begins. You stay for the short speech and the children’s carefully rehearsed song.', flag: 'festival-independence-ceremony' },
    { label: 'Help arrange chairs and water for the families.', response: 'You move a few chairs into the shade and refill the water containers. It is a small job, but it makes the gathering easier for everyone.', flag: 'festival-independence-helped' },
    { label: 'Stay for the school programme.', response: 'The programme is uneven in the charming way school programmes often are. A microphone squeals, one child forgets a line, and the audience applauds anyway.', flag: 'festival-independence-programme' }
  ],
  'teachers-day': [
    { label: 'Read the notes former students left for their teachers.', response: 'The notes are simple and specific: a teacher who stayed after class, someone who lent a book, someone who noticed when a student went quiet. You read more than you expected.', flag: 'festival-teachers-notes' },
    { label: 'Help arrange the old photographs.', response: 'You sort the photographs by year and help identify a few familiar faces. The teachers disagree about one date, then laugh when the back of the print settles it.', flag: 'festival-teachers-photos' },
    { label: 'Stay for the short programme.', response: 'The speeches are brief, the tea is strong, and the applause feels sincere. A few teachers look surprised by how many former students came back.', flag: 'festival-teachers-programme' }
  ],
  'service-day': [
    { label: 'Join the clean-up along the shared path.', response: 'You collect fallen branches and clear the edges of the path. The work is ordinary and a little muddy, but the route looks better by the time you finish.', flag: 'festival-service-cleanup' },
    { label: 'Sort supplies and refill the water station.', response: 'You organise gloves, bags and drinking water so people can take what they need without searching through every box.', flag: 'festival-service-supplies' },
    { label: 'Help update the public noticeboard.', response: 'You remove old notices, straighten the new sheets and make sure the meeting details are easy to read from the path.', flag: 'festival-service-noticeboard' }
  ],
  'rajyotsava': [
    { label: 'Stay for the Kannada cultural programme.', response: 'A group of students sings first, followed by an older man who knows every verse. The sound carries across the square, familiar even when you do not know every word.', flag: 'festival-rajyotsava-programme' },
    { label: 'Try something from the local food stalls.', response: 'You follow the smell of fresh snacks and end up trying something you have not eaten in years. The vendor asks which part of the state your family is from.', flag: 'festival-rajyotsava-food' },
    { label: 'Help welcome the families arriving at the square.', response: 'You point people towards the seating and make room for a family carrying too many bags. The programme begins while the square fills up.', flag: 'festival-rajyotsava-welcomed' }
  ],
  'kambala-weekend': [
    { label: 'Join the group heading to the nearby race ground.', response: 'The bus is crowded and cheerful. People talk about previous seasons, argue about the best place to stand and pass snacks down the row.', flag: 'festival-kambala-outing' },
    { label: 'Help at the market meeting point.', response: 'You help the organisers keep the queue clear and point families towards the right bus. The work gives you a reason to talk to people you have only seen around town.', flag: 'festival-kambala-helped' },
    { label: 'Browse the stalls before the group leaves.', response: 'You wander between the food and craft stalls, listening to people compare this year’s event with the last one.', flag: 'festival-kambala-stalls' }
  ],
  'christmas-lunch': [
    { label: 'Help serve lunch.', response: 'You carry plates between the tables and refill the serving dishes. People keep telling you to eat something yourself before the food gets cold.', flag: 'festival-christmas-served' },
    { label: 'Sit with the neighbours and share the meal.', response: 'The conversation moves from food to old stories and back again. Someone saves you the last piece of a dish you liked, without making a point of it.', flag: 'festival-christmas-lunch' },
    { label: 'Stay for the songs after lunch.', response: 'The singing is informal, with a few missed notes and plenty of laughter. You stay longer than you planned.', flag: 'festival-christmas-songs' }
  ],
  'republic-day': [
    { label: 'Attend the flag ceremony.', response: 'You stand with the families as the flag is raised. The programme is short, and the morning air is still cool when everyone moves towards the tea stall.', flag: 'festival-republic-ceremony' },
    { label: 'Help the school volunteers arrange the ground.', response: 'You move chairs, collect paper cups and help clear a path for the younger children. The volunteers thank you and point you towards the tea.', flag: 'festival-republic-helped' },
    { label: 'Stay for the students’ performances.', response: 'The performances are a mixture of confidence and nerves. You find yourself applauding harder than you expected.', flag: 'festival-republic-programme' }
  ]
};

export function getFestivalActivityEvent(festival: TownFestival, year = WORLD_START_DATE.getFullYear()): PersonalActivityEvent {
  return {
    id: 'festival-' + festival.id,
    title: festival.name,
    text: festival.description,
    completeFlag: 'festival-' + festival.id + '-' + year + '-visited',
    choices: festivalChoices[festival.id] ?? [
      { label: 'Join the gathering.', response: 'You spend some time with the neighbours and enjoy the day’s programme.', flag: 'festival-' + festival.id + '-joined' },
      { label: 'Help with a small task.', response: 'You lend a hand and make the gathering a little easier for everyone.', flag: 'festival-' + festival.id + '-helped' }
    ]
  };
}


/** Keep festival choice and year-specific completion records beyond the generic save cap. */
export function retainFestivalActivityFlags(flags: string[], retainedFlags: string[]): string[] {
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => flag.startsWith('festival-'))
  ])];
}
