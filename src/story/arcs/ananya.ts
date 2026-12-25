import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';

export type AnanyaArcChoice = {
  label: string;
  response: string;
  effects: ChoiceEffect[];
};

export type AnanyaArcEvent = {
  id: string;
  title: string;
  locationId: LocationId;
  completeFlag: string;
  text: string;
  ending?: 'trusted-neighbour' | 'creative-collaborator' | 'warm-familiarity' | 'repaired-boundary' | 'cordial-distance';
  choices: AnanyaArcChoice[];
};

const gardenDays: WorldDay[] = ['TUESDAY', 'THURSDAY', 'FRIDAY'];
const squarePeriods: WorldPeriod[] = ['MORNING', 'AFTERNOON'];

function effect(
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): ChoiceEffect[] {
  return [{ character: 'ananya', changes, memory, flag }];
}

/**
 * A four-part, repeatable-by-schedule story arc. Each part becomes available
 * at Ananya's next suitable scheduled appearance, so missing one day never
 * permanently locks the player out.
 */
export function getAnanyaArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  stats: RelationshipStats
): AnanyaArcEvent | null {
  if (!flags.includes('met-ananya') || flags.includes('ananya-arc-complete')) return null;

  const has = (flag: string) => flags.includes(flag);
  const atGarden = locationId === 'ananya' && period === 'MORNING' && gardenDays.includes(day);
  const atSquare = locationId === 'square' && day === 'SATURDAY' && squarePeriods.includes(period);

  if (!has('ananya-arc-1-complete')) {
    if (!atGarden) return null;
    const callbacks = [
      has('ananya-work-talk')
        ? 'She remembers Friday’s conversation about the old house and its red oxide floor. “You were right to ask about that. The family finally agreed to keep it.”'
        : '',
      has('saturday-contribution-ananya')
        ? 'She also remembers you sorting the sapling labels. “Those labels are still readable. That is a surprisingly rare achievement at the square.”'
        : '',
      has('saturday-contribution-listened')
        ? 'She mentions that you let the residents finish their discussion on Saturday. “It helped. People were more willing to speak when nobody rushed to solve it for them.”'
        : ''
    ].filter(Boolean).join(' ');
    const choices: AnanyaArcChoice[] = [
      {
        label: has('ananya-work-talk') ? 'Ask how the old-house project turned out.' : 'Ask what she is sketching for the town square.',
        response: has('ananya-work-talk')
          ? '“They kept the floor. The grandmother was relieved, and the son found another way to get the open kitchen he wanted. It was a good reminder that a compromise does not have to make everyone lose something.”'
          : '“A shaded bench, a low planting bed and a noticeboard people can actually read. I want it to feel like a place people use, not a picture someone takes once and forgets.”',
        effects: effect(
          { familiarity: 1, respect: 1 },
          has('ananya-work-talk')
            ? 'Candy followed up on the old-house design project Ananya had mentioned earlier.'
            : 'Candy asked Ananya about the shared-space design she is preparing for the town square.',
          has('ananya-work-talk') ? 'ananya-arc-old-house-followup' : 'ananya-arc-design-interest'
        )
      },
      {
        label: has('saturday-contribution-ananya') ? 'Offer to help with the practical details again.' : 'Ask whether the residents have been consulted about the design.',
        response: '“I have started asking them. Everyone notices something different. I would rather make one useful space together than spend a week defending a drawing nobody asked for.”',
        effects: effect(
          { trust: 1, familiarity: 1 },
          'Candy offered practical support and asked that the neighbourhood have a say in its shared space.',
          'ananya-arc-practical-interest'
        )
      },
      {
        label: 'Wish her luck and let her get back to the work she planned.',
        response: '“Thanks. I appreciate that. I have a school message to answer before I forget, and then I can get back to this.”',
        effects: effect(
          { respect: 1 },
          'Candy respected Ananya’s time while she was working.',
          'ananya-arc-respected-time'
        )
      }
    ];
    return {
      id: 'ananya-arc-garden',
      title: 'A corner that belongs to everyone',
      locationId: 'ananya',
      completeFlag: 'ananya-arc-1-complete',
      text: 'Ananya is kneeling beside a tray of paper sketches, weighing one corner down with a small terracotta pot. “I’m trying to make the square’s old waiting corner useful again. Not a makeover for photographs. A place where someone can sit in the shade, read the noticeboard, or wait for a child without standing in the road.” She shows me a rough drawing: a bench beneath the rain tree, a low planting bed and a noticeboard that can be reached without stepping over the broken edge of the path. ' + (callbacks ? callbacks + ' ' : '') + '“The residents have different ideas, which is fair. It is their space. I can draw ten versions, but I only get somewhere when I understand how people actually use it.” Her phone lights up with a school-group message. She turns it face down for a moment. “I have a little time before the next errand. What do you think?”',
      choices
    };
  }

  if (!has('ananya-arc-2-complete')) {
    if (!atSquare) return null;
    const callback = has('ananya-arc-old-house-followup')
      ? 'She brings up the way the old-house family disagreed about their kitchen, then smiles. “Same problem, smaller scale. A space belongs to the people who use it.”'
      : has('ananya-arc-design-interest')
        ? 'She remembers that I asked about the square sketch and points out how the bench and noticeboard fit together.'
        : has('ananya-arc-practical-interest')
          ? 'She hands me the resident feedback sheet, remembering that I offered to help with the practical details.'
          : has('ananya-arc-respected-time')
            ? 'She thanks me for not turning every conversation into another task, then shows me the latest sketch.'
            : 'She gives me the sketch and asks me to look at the corner as someone who might simply come here to sit.';
    return {
      id: 'ananya-arc-residents',
      title: 'Whose idea of a good space?',
      locationId: 'square',
      completeFlag: 'ananya-arc-2-complete',
      text: 'The old corner looks different in daylight. Ananya has pinned three layout sketches to a board, and a few residents have stopped to compare them. ' + callback + ' One older resident wants the rain tree left untouched. A parent wants a clear path for a stroller. Someone else says the noticeboard is useless if people cannot read it from the bench. Ananya listens, asks two precise questions, and writes down the answers instead of defending her drawing. “There isn’t one perfect solution. We have to decide what matters most, then make the compromises visible.” She turns to me. “If you had to choose what we protect first, what would it be?”',
      choices: [
        {
          label: 'Keep the rain tree and build the seating around its shade.',
          response: '“That tree is older than most of the houses around it. If we keep the roots clear, the bench can follow the shade without getting in the way.”',
          effects: effect(
            { respect: 1, familiarity: 1 },
            'Candy supported a design that preserved the old rain tree and made the shade useful.',
            'ananya-arc-plan-shade'
          )
        },
        {
          label: 'Prioritise a clear, accessible path and a noticeboard everyone can reach.',
          response: '“Good point. A lovely bench is no use if someone has to climb over a broken edge to reach it. I will widen the path first.”',
          effects: effect(
            { trust: 1, respect: 1 },
            'Candy prioritised access and practical use over a purely decorative redesign.',
            'ananya-arc-plan-access'
          )
        },
        {
          label: 'Ask the residents to rank their needs before choosing the layout.',
          response: '“That will take another round of questions, but it may save us from guessing. I can put the options up and let people mark what matters most.”',
          effects: effect(
            { trust: 1, familiarity: 1 },
            'Candy encouraged Ananya to let residents shape the final design together.',
            'ananya-arc-plan-community'
          )
        }
      ]
    };
  }

  if (!has('ananya-arc-3-complete')) {
    if (!atGarden) return null;
    const plan = has('ananya-arc-plan-shade')
      ? 'She has kept the rain tree as the centre of the layout and moved the bench to follow its shade.'
      : has('ananya-arc-plan-access')
        ? 'She has widened the path on the latest sketch and lowered the noticeboard so it can be read from the bench.'
        : 'She has added the residents’ ranked suggestions to the drawing, with notes beside the compromises they agreed to.';
    return {
      id: 'ananya-arc-family',
      title: 'The shape of a busy week',
      locationId: 'ananya',
      completeFlag: 'ananya-arc-3-complete',
      text: 'The new drawing is rolled beneath Ananya’s arm. ' + plan + ' She looks pleased, though her phone has been lighting up every few minutes. “The children have a school event on Friday, and my husband is out of town for work this week. I also promised a client I would send the revised measurements before the weekend.” She says it matter-of-factly, not as a complaint. “I like my work. I like being involved here. I also don’t want every free hour to become another responsibility. Those things have to fit around an actual family and an actual day.” She folds the sketch and looks at me. “I’m learning to say what I can do, rather than pretending I can do everything.”',
      choices: [
        {
          label: 'Tell her the project can wait; she does not owe everyone every spare minute.',
          response: '“I needed to hear that from someone who is not adding another deadline. I can tell the residents when I am available, and leave the rest for next week.”',
          effects: effect(
            { respect: 1, trust: 1 },
            'Candy respected Ananya’s family time and her right to set limits on community work.',
            'ananya-arc-respected-schedule'
          )
        },
        {
          label: 'Offer to take a practical task at the square if she decides it would help.',
          response: '“That could help. I will leave the materials list with Devika, and if there is something manageable I will ask. No need to rearrange your day for it.”',
          effects: effect(
            { trust: 1, familiarity: 1 },
            'Candy offered practical help without assuming Ananya needed rescuing.',
            'ananya-arc-offered-help'
          )
        },
        {
          label: 'Ask whether her husband ever helps enough with all of this.',
          response: '“Candy, that is personal. I was talking about how I organise my week, not asking for an opinion on my marriage. I would rather keep that part private.”',
          effects: [
            { character: 'ananya', changes: { trust: -1, respect: -1 }, memory: 'Candy asked Ananya a personal question about her marriage that she did not want to discuss.', flag: 'ananya-arc-crossed-boundary' }
          ]
        }
      ]
    };
  }

  if (!atSquare) return null;

  let ending: AnanyaArcEvent['ending'] = 'warm-familiarity';
  let endingText = 'The corner is finished without looking newly built. The bench sits beneath the rain tree, the path is clear, and the noticeboard has room for the things residents actually need. Ananya’s children arrive with her after their morning plans; one of them tests the bench while the other reads the notices aloud. “It is being used already,” Ananya says, looking quietly satisfied. She thanks me for being part of the work. We have become familiar enough to talk easily, but there is no grand declaration—just a neighbourly connection that now has a shared history.';
  if (has('ananya-arc-crossed-boundary')) {
    ending = stats.respect >= 3 ? 'repaired-boundary' : 'cordial-distance';
    endingText = ending === 'repaired-boundary'
      ? 'The corner is finished: a clear path, a readable noticeboard and a bench beneath the rain tree. Ananya thanks me for the help. Our earlier conversation about her marriage still sits between us, but she notices that I did not press the subject again. “I appreciate that,” she says. “I like being able to talk to a neighbour without having to explain every part of my private life.” The warmth is real, and so is the boundary. We leave it there, with room for a better kind of familiarity to grow.'
      : 'The corner is finished, and Ananya is pleased with the result. She is friendly when she thanks me, but keeps the conversation on the residents’ plans and the work itself. I understand why. I had asked something personal that she had not invited me to discuss. She has not turned it into a quarrel; she has simply made the distance clearer. The neighbourhood connection remains possible, but trust will take longer than one apology or one afternoon.';
  } else if (has('ananya-arc-offered-help') || (has('saturday-contribution-ananya') && stats.trust >= 1)) {
    ending = 'trusted-neighbour';
    endingText = 'The corner is finished, and the first few residents are already using it. Ananya’s children arrive with her, carrying a school project between them. She introduces me as someone who helped make the space work, not just someone who happened to be standing nearby. “You were useful without taking over,” she says with a small smile. She asks whether I would be willing to take one watering turn when I am around. It is an ordinary invitation, but it means she trusts me with something that will continue after today.';
  } else if (has('ananya-arc-old-house-followup') || has('ananya-arc-design-interest') || has('ananya-arc-plan-shade') || has('ananya-arc-plan-access')) {
    ending = 'creative-collaborator';
    endingText = 'The corner is finished, and the layout has kept the things the residents cared about: shade, access and a noticeboard that can actually be read. Ananya shows me the final drawing beside the real space. “You noticed how people use it, not just how it looks. That is the part I keep trying to explain to clients.” She mentions another small project she is considering and says she would value an honest opinion when the time comes. It is not a promise of constant access to her life; it is a genuine invitation to keep exchanging ideas.';
  }

  const finalChoices: AnanyaArcChoice[] = has('ananya-arc-crossed-boundary')
    ? [
        {
          label: 'Acknowledge that you crossed a line and apologise.',
          response: '“Thank you for saying that. I know you did not mean to make things uncomfortable. We can leave it there and get on with the day.”',
          effects: effect({ respect: 1 }, 'Candy acknowledged Ananya’s boundary and apologised without asking her to reassure him.', 'ananya-arc-apologised')
        },
        {
          label: 'Thank her for the conversation and keep the focus on the completed space.',
          response: '“That is fine. I am happy to talk about the work. The corner has turned out better than I expected.”',
          effects: effect({ respect: 1 }, 'Candy accepted the boundary and kept their conversation comfortable.', 'ananya-arc-accepted-boundary')
        }
      ]
    : [
        {
          label: 'Offer to take a watering turn when you are around.',
          response: '“I will put you down for a turn when you are free. It will be nice not to have the same two people doing everything.”',
          effects: effect({ trust: 1, respect: 1 }, 'Candy offered to help maintain the shared space after the project ended.', 'ananya-arc-watering-rota')
        },
        {
          label: 'Tell her the corner feels like it belongs to the residents now.',
          response: '“That was the idea. If people use it without thinking about who designed it, then we have done it properly.”',
          effects: effect({ familiarity: 1, affection: 1 }, 'Candy told Ananya that the finished corner feels welcoming and genuinely shared.', 'ananya-arc-kind-word')
        },
        {
          label: 'Thank her and give her family the rest of the afternoon.',
          response: '“Thank you. The children are waiting to show me something, and I promised I would not be late this time.”',
          effects: effect({ respect: 1 }, 'Candy let Ananya return to her family after the community project.', 'ananya-arc-respectful-close')
        }
      ];
  return {
    id: 'ananya-arc-ending',
    title: 'A place people will use',
    locationId: 'square',
    completeFlag: 'ananya-arc-complete',
    ending,
    text: endingText,
    choices: finalChoices
  };
}
