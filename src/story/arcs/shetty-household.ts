import type { CharacterKey, ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

type ShettyAdult = 'deepa-shetty' | 'kiran-shetty';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function effects(
  character: ShettyAdult,
  changes: Partial<RelationshipStats>,
  memory: string,
  meetingFlag: string,
  outcomeFlag: string
): ChoiceEffect[] {
  return [
    { character, changes, memory, flag: meetingFlag },
    { flag: outcomeFlag }
  ];
}

function deepaEvent(): CharacterArcEvent {
  const character: ShettyAdult = 'deepa-shetty';
  return {
    id: 'c2-deepa-shade',
    character: character as CharacterKey,
    speaker: 'Deepa',
    title: 'What the shade is for',
    locationId: 'shetty-home',
    completeFlag: 'c2-deepa-shade-complete',
    text: 'Deepa is moving two pots away from the edge of the veranda. One has a new shoot; the other has leaves marked by the rain. A school folder is open on the table, with a steel tumbler beside it. “Bisilu jaasti aagutte after eleven. People think the tree is enough shade, but the bench is on the wrong side once the light moves.” She shifts a pot, checks the soil with one finger and puts it back. “I do not want to turn the place into a garden nobody can walk through. Plants need care, but people need room too. Kabir thinks every empty patch is somewhere he can build something.” She smiles, then glances at the folder. “At school, we have been discussing how children use shared spaces. Adults often decide what a place is for before asking the children who actually spend time there.”',
    choices: [
      {
        label: 'Ask whether she has a plant that would manage the square’s changing light.',
        response: '“A few might. But I would want to see where the shade falls at different times first. And someone has to be willing to water them; choosing a plant is the easy part.”',
        effects: effects(character, { familiarity: 1, respect: 1 }, 'Candy asked Deepa about plants that could manage the square’s changing light and the care they would need.', 'met-deepa-shetty', 'c2-deepa-light')
      },
      {
        label: 'Ask what Kabir and the other children do when they use the square.',
        response: '“They make a game out of whatever space is left. A clear path matters when someone is carrying a bag or walking slowly. It is easy to forget that when you only look at a plan.”',
        effects: effects(character, { familiarity: 1, trust: 1 }, 'Candy asked Deepa how children use the shared square and why the walking space matters.', 'met-deepa-shetty', 'c2-deepa-children')
      },
      {
        label: 'Say the space may need fewer things rather than more.',
        response: '“That may be right. An empty patch can still be useful. I do not want to fill it just because somebody thinks it looks unfinished.”',
        effects: effects(character, { respect: 1 }, 'Candy and Deepa discussed leaving useful open space rather than filling every part of the square.', 'met-deepa-shetty', 'c2-deepa-space')
      }
    ]
  };
}

function kiranEvent(): CharacterArcEvent {
  const character: ShettyAdult = 'kiran-shetty';
  return {
    id: 'c2-kiran-repair',
    character: character as CharacterKey,
    speaker: 'Kiran',
    title: 'A repair is not a rota',
    locationId: 'shetty-home',
    completeFlag: 'c2-kiran-repair-complete',
    text: 'Kiran has a folded site plan on the table. It is not a plan of the square; it is work he has brought home and is checking before sending it to a client. He taps a note in the margin. “I heard they are discussing the paving near the tree. There is one stone that has started rocking. That is a repair. The rest is a question of how people use the path.” He points to a rough note. “I can tell you whether something looks unsafe. I cannot tell the residents what they should want the place to look like. And I will not promise a repair before someone checks what is underneath.” He folds the plan back along its old crease. “Adu bere vishaya.”',
    choices: [
      {
        label: 'Ask what can be checked safely before anyone calls a contractor.',
        response: '“A loose surface stone can be checked for movement. If it is shifting because the base underneath is failing, someone needs to inspect that properly. You do not pour concrete over a guess.”',
        effects: effects(character, { familiarity: 1, trust: 1 }, 'Candy asked Kiran how to distinguish a loose surface stone from a problem that needs a proper inspection.', 'met-kiran-shetty', 'c2-kiran-safety')
      },
      {
        label: 'Ask whether he has time to look at it himself.',
        response: '“I can have a look when I am already passing. That is a quick visual check, not a professional inspection. If it needs work, it should go through the proper route.”',
        effects: effects(character, { respect: 1, familiarity: 1 }, 'Candy asked Kiran about inspecting the loose paving; Kiran kept a clear boundary between a neighbourly look and professional work.', 'met-kiran-shetty', 'c2-kiran-boundary')
      },
      {
        label: 'Say the residents should decide the layout before anyone starts work.',
        response: '“Exactly. Otherwise somebody pays to move a bench twice.”',
        effects: effects(character, { respect: 1, trust: 1 }, 'Candy agreed with Kiran that residents should settle the intended layout before paying for work.', 'met-kiran-shetty', 'c2-kiran-sequence')
      }
    ]
  };
}

export function getShettyHouseholdArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  if (locationId !== 'shetty-home' || week < 2) return null;

  // Deepa is present every morning; the scene remains available on later mornings if missed.
  if (period === 'MORNING' && !has(flags, 'c2-deepa-shade-complete') && !has(flags, 'c2-42-complete')) {
    return deepaEvent();
  }

  // Kiran is only home on Monday, Wednesday and Friday evenings. Keep the event
  // recoverable at those actual schedule windows rather than inventing availability.
  if (
    period === 'EVENING' &&
    ['MONDAY', 'WEDNESDAY', 'FRIDAY'].includes(day) &&
    !has(flags, 'c2-kiran-repair-complete') &&
    !has(flags, 'c2-44-complete') &&
    !has(flags, 'c2-20-complete') &&
    !has(flags, 'c2-21-complete')
  ) {
    return kiranEvent();
  }

  return null;
}
