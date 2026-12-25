import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { CharacterArcChoice, CharacterArcEvent } from './types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';

export type AnanyaArcChoice = CharacterArcChoice;
export type AnanyaArcEvent = CharacterArcEvent;

const gardenDays: WorldDay[] = ['TUESDAY', 'THURSDAY', 'FRIDAY'];
const squarePeriods: WorldPeriod[] = ['MORNING', 'AFTERNOON'];

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'ananya', changes, memory, flag }];
}

function choice(label: string, response: string, changes: Partial<RelationshipStats>, memory: string, flag: string): AnanyaArcChoice {
  return { label, response, effects: effect(changes, memory, flag) };
}

function event(
  id: string,
  title: string,
  locationId: LocationId,
  completeFlag: string,
  text: string,
  choices: AnanyaArcChoice[],
  ending?: string
): AnanyaArcEvent {
  return { id, character: 'ananya', speaker: 'Ananya', title, locationId, completeFlag, text, choices, ...(ending ? { ending } : {}) };
}

/**
 * Ananya's neighbourhood project unfolds over five in-game weeks. The week
 * gates are intentional: the shared space needs time to be discussed, tested
 * in the rain and used by residents before it can have a credible opening.
 */
export function getAnanyaArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): AnanyaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (!has('met-ananya') || has('ananya-arc-complete')) return null;

  const atGarden = locationId === 'ananya' && period === 'MORNING' && gardenDays.includes(day);
  const atSquare = locationId === 'square' && day === 'SATURDAY' && squarePeriods.includes(period);
  const callbacks = [
    has('ananya-work-talk') ? 'She remembers the old-house project you discussed during the first week. “They kept the red oxide floor. I still think that was the right call.”' : '',
    has('saturday-contribution-ananya') ? 'She remembers you helping with the first round of labels and materials.' : '',
    has('saturday-contribution-listened') ? 'She remembers that you let the residents finish speaking before offering an idea.' : '',
    has('ananya-arc-design-interest') ? '“You asked about the design rather than just whether it looked nice. I appreciated that.”' : '',
    has('ananya-arc-practical-interest') ? '“You were interested in how people would actually use the place. That is the difficult part.”' : '',
    has('ananya-arc-respected-time') ? '“And thank you for letting me get back to my own list that morning.”' : ''
  ].filter(Boolean).join(' ');

  if (!has('ananya-arc-1-complete')) {
    if (week < 2 || !atGarden) return null;
    return event(
      'ananya-arc-garden',
      'A corner that belongs to everyone',
      'ananya',
      'ananya-arc-1-complete',
      'It is the second week since the residents began talking about the neglected corner of the town square. Ananya is in the garden beside a low table, sorting three sketches while a school lunchbox dries near the back door. ' +
      (callbacks ? callbacks + ' ' : '') +
      '“I have been asked to make this corner useful again. Not a makeover for photographs. Somewhere people can sit in the shade, read the noticeboard or wait for a child without standing in the road.” She shows you a rough drawing: a bench beneath the rain tree, a low planting bed and a path that does not force anyone around the broken edge. “I can draw ten versions. What matters is whether I understand the people who use it.” Her phone lights up with a school-group message. She checks it, answers quickly, then returns to the sketches. “I have a little time before the next errand. What do you think?”',
      [
        choice('Ask what the residents have said so far.', '“Mostly practical things. Shade, a place for older people to sit, and enough room for a pram. Nobody has asked for anything impressive. They want it to work.”', { familiarity: 1, respect: 1 }, 'Candy asked Ananya about the residents’ needs before judging the design.', 'ananya-arc-design-interest'),
        choice('Offer to help gather measurements or feedback if she needs it.', '“That could be useful once I have a clearer list. I will ask rather than assume you are free, okay?”', { trust: 1 }, 'Candy offered practical help without taking ownership of Ananya’s project.', 'ananya-arc-practical-interest'),
        choice('Tell her the idea sounds good and let her return to work.', '“Thanks. I have to reply to the school group before the messages disappear under fifty more messages.” She smiles, not unkindly.', { respect: 1 }, 'Candy kept the first conversation brief and respected Ananya’s time.', 'ananya-arc-respected-time')
      ]
    );
  }

  if (!has('ananya-arc-2-complete')) {
    if (week < 2 || !atSquare) return null;
    const callback = has('ananya-arc-practical-interest')
      ? 'She gives you the feedback sheet, remembering that you offered to help with the practical details.'
      : has('ananya-arc-design-interest')
        ? 'She points out the places where the residents’ comments changed the original sketch.'
        : 'She shows you the latest sketch and asks you to look at the corner as someone who might simply come here to sit.';
    return event(
      'ananya-arc-residents',
      'Whose idea of a good space?',
      'square',
      'ananya-arc-2-complete',
      'On Saturday morning, the square is busier than usual. Two residents have stopped beside Ananya’s board, and a parent is trying to manoeuvre a stroller around the broken path. ' + callback + ' An older resident wants the rain tree left untouched. Someone else says the noticeboard is useless if it cannot be read from the bench. Ananya listens, asks two precise questions and writes down the answers instead of defending her drawing. “There is no perfect version. We need to decide what matters most, then make the compromises visible.” She turns to you. “What should we protect first?”',
      [
        choice('Keep the rain tree and build the seating around its shade.', '“Agreed. The roots need room, and the bench can follow the shade. We should design around what is already working.”', { familiarity: 1, respect: 1 }, 'Candy supported preserving the old rain tree and making its shade useful.', 'ananya-arc-plan-shade'),
        choice('Prioritise a clear path and a noticeboard everyone can reach.', '“That has to come first. A lovely bench is no use if someone has to climb over a broken edge to reach it.”', { trust: 1, respect: 1 }, 'Candy prioritised access and practical use over decoration.', 'ananya-arc-plan-access'),
        choice('Ask residents to rank their needs before choosing the layout.', '“It means another round of questions, but it is better than pretending I can guess for everyone.”', { trust: 1, familiarity: 1 }, 'Candy encouraged Ananya to let residents shape the final design.', 'ananya-arc-plan-community')
      ]
    );
  }

  if (!has('ananya-arc-3-complete')) {
    if (week < 3 || !atGarden) return null;
    const plan = has('ananya-arc-plan-shade')
      ? 'The new drawing keeps the rain tree at the centre and moves the bench to follow its shade.'
      : has('ananya-arc-plan-access')
        ? 'The new drawing widens the path and lowers the noticeboard so it can be read from the bench.'
        : 'The new drawing carries the residents’ ranked suggestions, with the agreed compromises written in the margin.';
    return event(
      'ananya-arc-family',
      'The shape of a busy week',
      'ananya',
      'ananya-arc-3-complete',
      'A week has passed. The garden looks much the same, but the sketch in Ananya’s hands has changed. ' + plan + ' Her phone lights up twice while she speaks. “The children have a school event on Friday, my husband is travelling for work, and a client wants revised measurements before the weekend. I like the work. I like being involved here. But I do not want every free hour to become another responsibility.” She says it plainly, without fishing for sympathy. “I am learning to say what I can do instead of promising everything.” She folds the drawing and looks at you.',
      [
        choice('Tell her the project can wait; she does not owe everyone every spare minute.', '“I needed to hear that without someone adding another deadline. I will tell the residents when I can be here, and leave the rest for next week.”', { trust: 1, respect: 1 }, 'Candy respected Ananya’s family time and her right to set limits.', 'ananya-arc-respected-schedule'),
        choice('Offer to take a practical task if she decides it would help.', '“That might help later. I will leave a manageable list with Devika and ask before handing anything over.”', { trust: 1, familiarity: 1 }, 'Candy offered practical support without assuming Ananya needed rescuing.', 'ananya-arc-offered-help'),
        choice('Ask whether her husband helps enough with all of this.', 'Her expression becomes more reserved. “That is personal, Candy. I was talking about organising my week, not asking for an opinion on my marriage. I would rather keep that part private.”', { trust: -1, respect: -1 }, 'Candy asked Ananya a personal question about her marriage that she did not invite.', 'ananya-arc-crossed-boundary')
      ]
    );
  }

  if (!has('ananya-arc-4-complete')) {
    if (week < 3 || !atSquare) return null;
    const response = has('ananya-arc-plan-access')
      ? 'The wider path has made it easier for a parent to bring a stroller through, but the first shower has exposed a shallow dip near the planting bed.'
      : has('ananya-arc-plan-shade')
        ? 'The bench sits in the right shade, but the first shower has left a slick patch where the old path meets the roots.'
        : 'The residents’ preferred layout is taking shape, though the first shower has exposed a shallow dip near the planting bed.';
    return event(
      'ananya-arc-rain-test',
      'The first proper rain',
      'square',
      'ananya-arc-4-complete',
      'It is Saturday of the third week. A night of monsoon rain has left the square smelling of wet earth. ' + response + ' Ananya is checking the temporary chalk markings with a small notebook. “This is why I wanted to test the space before anyone called it finished. A drawing does not show where water collects, or where someone’s foot catches.” A resident suggests raising the whole path. Another worries that will send water towards the nearby shop. Ananya looks at you, then back at the ground. “We have time to correct one thing properly. What would you do first?”',
      [
        choice('Trace where the water actually goes before changing the level.', '“Yes. Let us watch the next shower and mark the flow. I would rather take a day longer than send the problem to somebody else’s doorstep.”', { trust: 1, respect: 1 }, 'Candy encouraged Ananya to test the drainage instead of rushing into a cosmetic fix.', 'ananya-arc-noticed-drainage'),
        choice('Ask the parent who uses the path to test the temporary route.', '“Good. They should be able to tell us what is awkward in practice, not just what looks clear on paper.”', { trust: 1, familiarity: 1 }, 'Candy asked the people who use the path to test the design.', 'ananya-arc-listened-to-parent'),
        choice('Tell her the project is taking too long and should be finished.', '“I understand wanting it done, but the whole point is to make something that lasts. I am not going to sign off on a problem because we are impatient.”', { respect: -1 }, 'Candy pushed Ananya to finish before the design had been properly tested.', 'ananya-arc-rushed-finish')
      ]
    );
  }

  if (!has('ananya-arc-5-complete')) {
    if (week < 4 || !atGarden) return null;
    const callback = has('ananya-arc-noticed-drainage')
      ? '“We followed the water after the next shower. The fix is smaller than the one people first suggested.”'
      : has('ananya-arc-listened-to-parent')
        ? '“The parent who tested the route caught a turn that was still too tight. We changed it before the materials arrived.”'
        : has('ananya-arc-rushed-finish')
          ? '“I did not rush it. A week later, I am glad I trusted the testing.”'
          : '“The residents agreed on a smaller fix after we tested the corner in the rain.”';
    return event(
      'ananya-arc-workload',
      'A project, not a rescue mission',
      'ananya',
      'ananya-arc-5-complete',
      'It is the fourth week. Ananya has a roll of revised measurements on the garden table and a cup of coffee that has gone cold. ' + callback + ' “The contractor can fit us in next week, but the client work is busy too. I have had to turn down one extra job. Not a tragedy. Just a decision.” She glances at the family calendar pinned near the kitchen door. “I am trying to make room for the things I choose, not only the things people ask me to do.” She seems more comfortable talking with you now, though she still keeps one eye on the time.',
      [
        choice('Support her decision to turn down work that does not fit.', '“Exactly. Saying no to one thing leaves room to do the others properly. I am getting better at that.”', { trust: 1, respect: 1 }, 'Candy supported Ananya’s decision to protect time for work and family.', 'ananya-arc-made-room'),
        choice('Suggest she delegate one manageable task to the residents.', '“I can do that. I should not be the only person who knows where everything is. Shared work has to mean shared responsibility.”', { trust: 1, familiarity: 1 }, 'Candy suggested a practical way to share responsibility without taking control.', 'ananya-arc-suggested-delegate'),
        choice('Tell her she should take the extra client job anyway.', '“I have already made the decision. I am not looking for someone to talk me out of it.”', { respect: -1 }, 'Candy pushed Ananya to ignore a boundary she had set for herself.', 'ananya-arc-pushed-deadline')
      ]
    );
  }

  if (!has('ananya-arc-6-complete')) {
    if (week < 4 || !atSquare) return null;
    const result = has('ananya-arc-noticed-drainage')
      ? 'The drainage channel now follows the route you suggested testing, and the paving has stayed dry through the last shower.'
      : has('ananya-arc-listened-to-parent')
        ? 'The path has a wider turn where the parent tested it, and the temporary markings are gone.'
        : 'The residents’ final layout has been marked out, with the drainage and access checks written into the handover notes.';
    return event(
      'ananya-arc-trial',
      'A place in ordinary use',
      'square',
      'ananya-arc-6-complete',
      'Saturday of the fourth week brings the first proper trial. ' + result + ' A few residents use the bench while Ananya checks the noticeboard height. One person likes the planting bed; another thinks it will need less ambitious maintenance. Ananya listens, then laughs softly. “The real test is whether people still use it when nobody is standing here explaining the design.” She looks less like someone presenting a project and more like someone sharing a place she helped make.',
      [
        choice('Invite the residents to leave honest feedback after using it for a week.', '“That is sensible. We can make a small list and review it after people have lived with the space.”', { trust: 1, respect: 1 }, 'Candy encouraged an honest trial period instead of treating the first response as final.', 'ananya-arc-welcomed-feedback'),
        choice('Defend the design and explain why each choice was made.', '“I can explain the reasoning, but I do not want the space to become a debate people are afraid to join.”', { familiarity: 1, respect: -1 }, 'Candy defended the design when Ananya wanted residents to keep giving feedback.', 'ananya-arc-defended-design'),
        choice('Stay nearby and let Ananya handle the residents’ questions.', '“Thanks. I can manage the questions. It is useful to have someone here without needing them to take over.”', { respect: 1 }, 'Candy gave Ananya room to lead the project herself.', 'ananya-arc-quietly-observed')
      ]
    );
  }

  if (!has('ananya-arc-7-complete')) {
    if (week < 5 || !atGarden) return null;
    const callback = has('ananya-arc-respected-schedule') || has('ananya-arc-made-room')
      ? '“You were right about protecting the time. The client work is caught up, and I did not have to cancel the children’s plans.”'
      : has('ananya-arc-offered-help') || has('ananya-arc-suggested-delegate')
        ? '“The shared list helped. I am not carrying every small job around in my head now.”'
        : '“It has been a busy month, but the project is finally close to being ready.”';
    const boundary = has('ananya-arc-crossed-boundary')
      ? ' There was that awkward conversation about her marriage. She has not brought it up again, and the distance is still there unless you have shown that you understand the boundary.'
      : '';
    return event(
      'ananya-arc-reflection',
      'The things that stay with us',
      'ananya',
      'ananya-arc-7-complete',
      'The fifth week has arrived. The garden is quieter than usual; a school bag rests beside the door, and Ananya is watering the jasmine before the afternoon heat. ' + callback + boundary + ' She tells you the children have started arguing over who gets to choose the first notice for the new board. “They think it is their project now.” She smiles. “I suppose that is a good sign.” After a pause, she asks, “When you first came here, did you expect to become part of the neighbourhood, or were you just waiting for the days to pass?” It is the first time she has asked much about your life rather than the work.',
      has('ananya-arc-crossed-boundary')
        ? [
            choice('Apologise for asking about her marriage and make clear you will respect her privacy.', '“Thank you, Candy. I know it was not meant badly. I appreciate you understanding now. We can leave it there.”', { respect: 1 }, 'Candy apologised for crossing Ananya’s boundary without asking her to reassure him.', 'ananya-arc-apologised'),
            choice('Acknowledge that the subject is private and return to the project.', '“That is fair. I should not have asked. I am happy to keep our conversations to what you are comfortable sharing.”', { respect: 1 }, 'Candy accepted Ananya’s boundary and promised to keep future conversations comfortable.', 'ananya-arc-accepted-boundary')
          ]
        : [
            choice('Tell her honestly that the routine felt unfamiliar, but the people are becoming familiar.', '“I understand that. Familiarity is not one big moment, is it? It is a collection of small ones. I am glad you have found a few here.”', { familiarity: 1, trust: 1 }, 'Candy shared an honest reflection about settling into the neighbourhood.', 'ananya-arc-shared-memory'),
            choice('Ask what she hopes to do after the square is finished.', '“I have a client project waiting, and I want a few days with no community committee messages. After that, perhaps I will sketch something just for myself.”', { familiarity: 1, respect: 1 }, 'Candy asked Ananya about her own ambitions beyond the neighbourhood project.', 'ananya-arc-asked-future'),
            choice('Keep the conversation light and let her enjoy the quiet.', '“That is probably wise. I have ten minutes before school pickup, and I would like to enjoy them without looking at my phone.”', { respect: 1 }, 'Candy let Ananya enjoy a quiet moment before her family routine resumed.', 'ananya-arc-kept-space')
          ]
    );
  }

  if (week < 5 || !atSquare) return null;

  let ending = 'warm-familiarity';
  let endingText = 'The square opens without a speech or a ribbon. Someone has already left a handwritten notice on the board, two older residents are talking beneath the rain tree, and a child has claimed the bench as a place to finish a snack. Ananya watches the ordinary scene with quiet satisfaction. “It is being used. That is what I wanted.” The two of you have become familiar neighbours, with a shared history and an easy way of speaking. Nothing more needs to be declared.';
  if (has('ananya-arc-crossed-boundary')) {
    if (has('ananya-arc-apologised') || has('ananya-arc-accepted-boundary')) {
      ending = stats.respect >= 3 ? 'repaired-boundary' : 'cordial-distance';
      endingText = ending === 'repaired-boundary'
        ? 'The square opens quietly. Ananya thanks you for the practical help, then pauses. “I appreciated that you understood when I said something was private. We can be friendly without having to discuss everything.” The warmth is careful but genuine. The boundary remains, and so does the possibility of a better neighbourly connection.'
        : 'The project is complete, and Ananya is polite. She is comfortable discussing the square, the residents and ordinary neighbourhood matters, but the personal conversation still sits between you. Accepting a boundary matters; it does not instantly rebuild trust. You leave the opening on cordial terms, with more time needed before she feels at ease.';
    } else {
      ending = 'cordial-distance';
      endingText = 'The square opens, and Ananya thanks you for coming. She keeps the conversation on the project and the residents. You never acknowledged the earlier question that crossed a line, so she has no reason to assume you understood. There is no argument, only a clear and reasonable distance. The neighbourhood connection remains, but the friendship you might have built did not happen.';
    }
  } else if (stats.trust >= 3 && stats.respect >= 3 && (has('ananya-arc-offered-help') || has('ananya-arc-suggested-delegate') || has('ananya-arc-welcomed-feedback'))) {
    ending = 'trusted-neighbour';
    endingText = 'When the square opens, Ananya introduces you to the residents as someone who helped the project become useful, not just someone who happened to be nearby. She asks whether you would be willing to take one watering turn when you are around. “You have been reliable, and you never made this about yourself.” It is a small invitation, but it carries the weight of several weeks of earned trust. Her family arrives soon after, and the afternoon continues around them.';
  } else if (stats.respect >= 3 && (has('ananya-arc-design-interest') || has('ananya-arc-plan-shade') || has('ananya-arc-plan-access') || has('ananya-arc-plan-community'))) {
    ending = 'creative-collaborator';
    endingText = 'Ananya brings out the final drawing and compares it with the real space. “You kept noticing how people would use it, not only how it would look. That is the part I care about.” She mentions a small design idea she may explore for herself and says she would value your honest opinion sometime. It is an invitation to exchange ideas, not a promise that you will be folded into every part of her life.';
  } else if (stats.familiarity >= 4 && stats.respect >= 2) {
    ending = 'warm-familiarity';
    endingText = 'The opening is modest, but the square feels lived in already. Ananya talks with you easily while the residents drift in and out. You have not become part of her inner circle, but you are no longer a stranger who happens to live nearby. The familiarity is real, comfortable and allowed to grow at its own pace.';
  }

  const endingChoices = has('ananya-arc-crossed-boundary')
    ? [
        choice('Thank her for letting the conversation settle and keep the focus on the square.', '“I am glad we could finish the project together. The corner feels like it belongs to everyone now.”', { respect: 1 }, 'Candy kept the conversation respectful after acknowledging Ananya’s boundary.', 'ananya-arc-respectful-close')
      ]
    : [
        choice('Offer to take a watering turn when you are around.', '“I will put you down for a turn when you are free. It will be nice not to have the same two people doing everything.”', { trust: 1, respect: 1 }, 'Candy offered to help maintain the shared space after the project ended.', 'ananya-arc-watering-rota'),
        choice('Tell her the corner feels like it belongs to the residents now.', '“That was the idea. If people use it without thinking about who designed it, then we have done it properly.”', { familiarity: 1, affection: 1 }, 'Candy told Ananya the finished corner feels welcoming and genuinely shared.', 'ananya-arc-kind-word'),
        choice('Thank her and give her family the rest of the afternoon.', '“The children are waiting to show me something, and I promised I would not be late this time.”', { respect: 1 }, 'Candy let Ananya return to her family after the community project.', 'ananya-arc-respectful-close')
      ];

  return event('ananya-arc-ending', 'A place people will use', 'square', 'ananya-arc-complete', endingText, endingChoices, ending);
}
