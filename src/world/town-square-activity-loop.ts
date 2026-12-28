import type { PersonalActivityEvent } from './personal-activities';
import type { WorldDay, WorldPeriod } from './daily-loop';
import type { PublicPlaceCrowdSummary } from './public-place-crowds';

export type TownSquareActivityContext = {
  day: WorldDay;
  period: WorldPeriod;
  weather: string;
  crowd: PublicPlaceCrowdSummary | null;
};

function weatherDetail(weather: string): string {
  if (['drizzle', 'rain', 'showers'].includes(weather)) return 'The paving is darkened by rain, and people keep to the covered edge of the noticeboard.';
  if (weather === 'clear' || weather === 'partly-cloudy') return 'Sunlight reaches the open paving while the benches beneath the trees stay comfortably shaded.';
  return 'A mild breeze moves through the square and stirs the corners of the pinned notices.';
}

/** A repeatable, low-pressure square visit contextualized by the shared world. */
export function getTownSquareActivityEvent(context: TownSquareActivityContext): PersonalActivityEvent {
  const crowdDetail = context.crowd?.level === 'BUSY'
    ? 'Several scheduled neighbours are here, and the square has a lively, overlapping rhythm.'
    : context.crowd?.level === 'STEADY'
      ? 'A small cluster of scheduled neighbours gives the square a gentle sense of activity.'
      : 'The square is quiet, with plenty of room to take things at your own pace.';
  const periodDetail: Record<WorldPeriod, string> = {
    MORNING: 'The day is just getting underway; fresh paper stands out against the older notices.',
    AFTERNOON: 'The afternoon light falls across the noticeboard and the planted edges.',
    EVENING: 'The light is softening, and people are beginning to make their way home.',
    NIGHT: 'The square is mostly still, with the noticeboard difficult to read in the low light.'
  };
  const choices = [
    {
      label: 'Read the newer notices on the board.',
      response: 'You read the latest community notices, including a reminder about the next shared-space meeting and a small announcement about a weekend plant exchange. Nothing needs your attention right now, but you have a better sense of what is happening around town.',
      flag: 'personal-square-noticeboard'
    },
    {
      label: 'Sit on a bench and watch the square go by.',
      response: 'You choose a shaded bench and let the square carry on around you. Two neighbours stop to compare shopping bags, a child tries to keep a paper pinwheel turning, and someone pauses to straighten a notice that has come loose.',
      flag: 'personal-square-bench'
    },
    {
      label: 'Walk around the edges and look at the small details.',
      response: 'You take an easy loop around the square. A newly watered planter darkens the paving, the old paint on one bench has begun to peel, and the noticeboard creaks softly when the breeze catches it.',
      flag: 'personal-square-loop'
    }
  ];
  return {
    id: 'square-visit',
    title: 'A little time at the town square',
    category: 'activity',
    text: periodDetail[context.period] + ' ' + weatherDetail(context.weather) + ' ' + crowdDetail,
    choices
  };
}
