import type { ArcContext, AnanyaEvent } from './shared';
import { has, makeChoice, makeEvent, sceneReady } from './shared';

export function getAnanyaWeekThree(c: ArcContext): AnanyaEvent | null {
  const f = c.flags;
  if (!has(f, 'ananya-ch1-w2-square-complete') || has(f, 'ananya-ch1-complete')) return null;

  if (!has(f, 'ananya-ch1-w3-market-complete')) {
    if (!sceneReady(c, 3, 'THURSDAY', 'MORNING', 'market')) return null;
    const scene = has(f, 'ananya-ch1-w2-curious')
      ? 'Ananya has spread two fabric samples over the fruit stall counter, using the striped awning as a makeshift lightbox.\n\nAnanya: “You asked how I think through a design. This is the unglamorous part. The same colour looks different under this awning, in the rain and inside someone’s house.”\nYou: “You brought a client sample to buy bananas?”\nAnanya: “I brought the sample because I was already coming here. Multitasking. Very advanced.” She turns the swatch once more, then folds it carefully away.'
      : has(f, 'ananya-ch1-w2-playful')
        ? 'She spots you before you reach the fruit stall and holds up a green banana. “Tell me honestly. Is this monsoon sage or unripe banana?”\n\nYou: “Depends how much you paid for it.”\nAnanya: “You are not allowed near my invoices.” She laughs, then admits she has been using the paint samples as bookmarks and has lost the one she liked best. “I am blaming you. You started the colour discussion.”'
        : 'Ananya is on a voice note when you arrive. “No, the waterfall cannot go on the sofa. We discussed this.” She ends the message and shows you a photograph of a paper bridge balanced over a cereal box.\n\nAnanya: “They made this without me. I am proud and slightly concerned about the structural engineering.”\nYou: “Looks like it survived.”\nAnanya: “For now. I have brought groceries and chart paper. If I forget either, the household committee will convene.”';
    return makeEvent(
      'ananya-ch1-w3-market',
      'A list with two handwriting styles',
      'market',
      'ananya-ch1-w3-market-complete',
      'The market is still shaking off the morning drizzle. Ananya stands beside a fruit stall with a cloth bag over one shoulder and a list in her hand. She is comparing two bunches of bananas with the seriousness of a court hearing.\n\n' + scene + '\n\nShe looks at you, half amused and half exhausted. “Do you ever make a list and then discover the list has become a second job?” She holds out the paper. There are two columns, one for groceries and one for the square. “I am trying not to let the project eat the rest of the week.”',
      [
        makeChoice('Help her sort the household list from the project list.', '“Thank you. Groceries first, then the square. If I buy another roll of tracing paper before coriander, Ajji will hear about it.”', { trust: 1, familiarity: 1 }, 'Candy helped Ananya separate household errands from community work.', 'ananya-ch1-w3-list-help'),
        makeChoice('Ask about the children’s school project instead of the square.', 'Her face softens. “He wants the waterfall to have a little bridge. She says the bridge is structurally unsound. They are both eight kinds of stubborn.”', { affection: 1, familiarity: 1 }, 'Candy showed interest in Ananya’s family life without prying into her marriage.', 'ananya-ch1-w3-family-talk'),
        makeChoice('Make a joke about the banana committee and let her finish shopping.', '“I will report you to the fruit tribunal.” She laughs, then points the bag at you. “Go on. Before I give you the coriander list too.”', { chemistry: 1, respect: 1 }, 'Candy shared an easy joke with Ananya and let her continue her errand.', 'ananya-ch1-w3-market-joke')
      ]
    );
  }

  if (!has(f, 'ananya-ch1-w3-rain-complete')) {
    if (!sceneReady(c, 3, 'SATURDAY', 'MORNING', 'square')) return null;
    const callback = has(f, 'ananya-ch1-w3-list-help')
      ? 'She hands you the revised list, with the household shopping crossed off in blue ink.'
      : has(f, 'ananya-ch1-w3-family-talk')
        ? 'She has a small paper waterfall model tucked beside the drawings. “The bridge survived. Barely.”'
        : 'She spots you and raises the cloth bag. “No bananas were harmed in the making of this design.”';
    const layout = has(f, 'ananya-ch1-w2-listened')
      ? 'The path is marked wider near the turn, where the parent with the stroller struggled.'
      : has(f, 'ananya-ch1-w2-principle')
        ? 'The bench line curves around the rain tree roots, leaving the old trunk untouched.'
        : 'The chalk plan has been redrawn after residents tried walking it with a bicycle and a pushchair.';
    return makeEvent(
      'ananya-ch1-w3-rain',
      'The rain finds the weak point',
      'square',
      'ananya-ch1-w3-rain-complete',
      'A night of heavy rain has left the square smelling of wet earth. The temporary chalk lines are blurred, but the layout is still visible. ' + callback + '\n\n' + layout + '\n\nAnanya crouches beside a shallow pool near the planting bed. “There. That is the bit I was worried about.”\nYou: “Could the water run towards the lane?”\nAnanya: “It could. And then the shopkeeper gets a new problem because we wanted a dry bench. I am not doing that.”\n\nA resident suggests raising the whole path. Ananya shakes her head. “That sends the water somewhere else. We need to follow it, not bully it.” She looks up at you. “Will you help me check the slope, or would you rather ask the people who use this turn to walk it once more?”',
      [
        makeChoice('Follow the water line with her before changing the paving.', '“That is what I wanted to do. Come on—watch where it slips under the edge. There is a smaller fix here.”', { trust: 1, respect: 1 }, 'Candy helped Ananya trace the drainage before choosing a repair.', 'ananya-ch1-w3-drainage'),
        makeChoice('Ask a parent to test the turn with the stroller again.', '“Yes. The drawing is not the test. The person pushing the stroller is. I will ask her to come back after lunch.”', { trust: 1, familiarity: 1 }, 'Candy helped Ananya keep the design grounded in residents’ actual use.', 'ananya-ch1-w3-user-test'),
        makeChoice('Tell her the project is taking too long.', 'Ananya stands, wiping rainwater from her palm. “Then you can be impatient. I still have to be responsible for what gets built.”', { respect: -2, trust: -1 }, 'Candy pressured Ananya to rush a safety decision.', 'ananya-ch1-w3-rushed')
      ]
    );
  }
  return null;
}
