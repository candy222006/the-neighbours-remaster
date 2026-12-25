import type { ArcContext, AnanyaEvent } from './shared';
import { has, makeChoice, makeEvent, sceneReady } from './shared';

export function getAnanyaWeekTwo(c: ArcContext): AnanyaEvent | null {
  const f = c.flags;
  if (!has(f, 'met-ananya') || has(f, 'ananya-ch1-complete')) return null;

  if (!has(f, 'ananya-ch1-w2-garden-complete')) {
    if (!sceneReady(c, 2, 'TUESDAY', 'MORNING', 'ananya')) return null;
    const callback = has(f, 'ananya-work-talk')
      ? '“You asked about that old house last week. The owners finally agreed to keep the red oxide floor. I sent them a photograph and a very smug voice note.”'
      : has(f, 'saturday-contribution-listened')
        ? '“You were good at the square on Saturday. You let people finish talking. That is rarer than it should be.”'
        : '“I was wondering if you would come by again. Not that I was waiting at the gate.” She gives you a look over the top of her sketchbook.';
    return makeEvent(
      'ananya-ch1-w2-garden',
      'Tuesday, before the heat',
      'ananya',
      'ananya-ch1-w2-garden-complete',
      'The garden smells of wet soil and jasmine. Ananya is crouched beside a row of paint samples, holding two against the low compound wall. A school lunchbox sits open on the step.\n\nAnanya: “This one is called monsoon sage. The other is apparently river stone. Marketing people name colours as if they have never seen a wall.”\nYou: “You could call it green and grey.”\nAnanya: “And lose the entire design industry. Terrible advice.”\n\n' + callback + '\n\nShe puts the samples down. “The residents want the square to feel less like a bus stop and more like somewhere you can stay. I have three sketches and three different arguments in my head. One has shade, one has a wider path, and one gives the noticeboard a proper place.”\n\nA phone buzzes. She checks it, then turns it face down. “My daughter has decided her science model needs a working waterfall. At home. On a school night. I have negotiated it down to a paper one.”\n\nAnanya: “Anyway. Which sketch would you look at twice?”',
      [
        makeChoice('Ask her to show you what each sketch is trying to solve.', '“That is a designer’s answer. You want the argument, not the pretty picture. Fine—come here, I will explain the terrible little arrows.”', { familiarity: 1, respect: 1 }, 'Candy asked Ananya to explain the thinking behind the square designs.', 'ananya-ch1-w2-curious'),
        makeChoice('Tease her about the colour names, then ask which one she actually likes.', '“I knew you would notice. I like the sage. It makes the wall look as if it has been here longer than the paint.” She smiles and taps the sample against your sleeve.', { familiarity: 1, chemistry: 1 }, 'Candy and Ananya shared a playful exchange over her paint samples.', 'ananya-ch1-w2-playful'),
        makeChoice('Offer to help with the paper waterfall if the science project gets out of hand.', '“Careful. I may remember that. She has already asked for a pump, a switch and what she calls ‘realistic mist’.”', { trust: 1, affection: 1 }, 'Candy offered to help with Ananya’s daughter’s school project without making assumptions.', 'ananya-ch1-w2-family-help')
      ]
    );
  }

  if (!has(f, 'ananya-ch1-w2-square-complete')) {
    if (!sceneReady(c, 2, 'SATURDAY', 'MORNING', 'square')) return null;
    const route = has(f, 'ananya-ch1-w2-curious')
      ? 'She starts with the drainage sketch and gives you the reasoning behind every line.'
      : has(f, 'ananya-ch1-w2-playful')
        ? 'She catches you looking at the paint swatches. “Do not start. I have already heard the green-and-grey proposal.”'
        : 'She has brought a folded paper model of the square. A tiny paper bench is balanced beneath the rain tree.';
    const contribution = has(f, 'saturday-contribution-ananya') || has(f, 'saturday-contribution-listened')
      ? 'She remembers the first community morning and asks whether you still agree with what you said then.'
      : 'She asks what you noticed the first time you saw the square, before anyone started discussing improvements.';
    return makeEvent(
      'ananya-ch1-w2-square',
      'A table full of opinions',
      'square',
      'ananya-ch1-w2-square-complete',
      'The square is busy with the Saturday crowd. Ananya has pinned three drawings to a temporary board. An older man wants the rain tree left alone; a mother points out the awkward turn near the broken paving; two teenagers want somewhere to sit without being told to move along.\n\n' + route + '\n\nResident: “You are the designer. Just tell us what will look best.”\nAnanya: “If I do that, you will spend the next five years telling me I got it wrong.”\nResident: “We will do that anyway.”\nAnanya: “Then at least let it be for a useful reason.”\n\n' + contribution + '\n\nShe turns to you while the others compare notes. “I can defend any of these drawings. What I cannot do is pretend they all solve the same problem. What would you ask them before choosing?”',
      [
        makeChoice('Ask the older residents and parents to describe what makes the path difficult.', '“Good. Let us hear where people actually get stuck. I can move a line on paper; they are the ones walking it in the rain.”', { trust: 1, familiarity: 1 }, 'Candy brought the conversation back to the residents’ everyday needs.', 'ananya-ch1-w2-listened'),
        makeChoice('Ask Ananya which compromise she would refuse to make.', 'She pauses, then points at the tree. “The roots stay. I will argue about benches and paving all afternoon, but I am not cutting that tree for a cleaner drawing.”', { familiarity: 1, respect: 1 }, 'Candy asked Ananya to name the principle she would stand by.', 'ananya-ch1-w2-principle'),
        makeChoice('Suggest they stop debating and test a temporary layout first.', '“You are impatient.” Her mouth twitches. “Unfortunately, you may also be right. Chalk lines on the ground tomorrow, then. No grand speeches.”', { chemistry: 1, respect: 1 }, 'Candy suggested a practical trial, and Ananya enjoyed the directness.', 'ananya-ch1-w2-test')
      ]
    );
  }
  return null;
}
