import type { ArcContext, AnanyaEvent } from './shared';
import { has, makeChoice, makeEvent, sceneReady } from './shared';

export function getAnanyaWeekFour(c: ArcContext): AnanyaEvent | null {
  const f = c.flags;
  if (!has(f, 'ananya-ch1-w3-rain-complete') || has(f, 'ananya-ch1-complete')) return null;

  if (!has(f, 'ananya-ch1-w4-garden-complete')) {
    if (!sceneReady(c, 4, 'TUESDAY', 'MORNING', 'ananya')) return null;
    const scene = has(f, 'ananya-ch1-w3-drainage')
      ? 'She has a small drainage sketch beside the embroidery hoop. “We followed the water after the next shower. The fix was smaller than the one everyone first suggested.” She draws a short line with her finger. “Sometimes the answer is not to rebuild the whole thing. It is to stop making the same mistake in three places.”'
      : has(f, 'ananya-ch1-w3-user-test')
        ? 'A parent has sent Ananya a photograph of the stroller turning cleanly through the revised path. She shows it to you, smiling. “She tested it twice. Then she sent me a list of things she wants fixed at the school too. I think I have accidentally acquired a project partner.”'
        : 'The contractor’s revised estimate is folded beside her tea. “I told him we were not signing off until the water stopped running towards the shop. He was not thrilled.” She looks at you. “I was not especially thrilled either. But I would rather have an awkward conversation now than a neighbour mopping their doorway for six months.”';
    return makeEvent(
      'ananya-ch1-w4-garden',
      'A little room for herself',
      'ananya',
      'ananya-ch1-w4-garden-complete',
      'Ananya is on the veranda this time, not at the sketch table. A half-finished embroidery hoop rests beside her tea. She is stitching a tiny yellow sun onto a piece of blue cloth.\n\nAnanya: “Do not look so surprised. I used to do this before the children decided every quiet hobby was a group activity.”\nYou: “It looks good.”\nAnanya: “It is a sun. If it looked bad, I would have to reconsider the entire sky.”\n\n' + scene + '\n\nHer phone rings. The name on the screen is her husband’s. She answers, asks whether he has reached the hotel, then listens while looking at the unfinished stitching. “No, Friday is fine. I will take them to the school thing. Send me the train details when you know.” She ends the call and places the phone down.\n\nAnanya: “He is away again. It is work, and it is what it is. Some weeks I manage it well. Some weeks I put the wrong lunchbox in the wrong bag and everyone gets a lecture.” She grins. “I am not asking you to solve it. I am allowed to complain for thirty seconds.”',
      [
        makeChoice('Let her complain without trying to fix the situation.', '“Thirty seconds? Generous. I was going to allow forty-five.” She laughs, shoulders loosening. “You are learning.”', { trust: 1, affection: 1 }, 'Candy listened while Ananya vented about an ordinary difficult week.', 'ananya-ch1-w4-listened'),
        makeChoice('Ask about the embroidery and what she used to make before family life got busy.', '“Mostly little things. Borders, flowers, terrible attempts at birds. I liked making something slowly, with no client waiting for a revision.”', { familiarity: 1, affection: 1 }, 'Candy showed interest in Ananya’s personal creative life beyond her work.', 'ananya-ch1-w4-hobby'),
        makeChoice('Offer to take one small task off her hands, only if she wants.', '“I might take you up on that. Not today, though. Today I want to finish this sun before someone asks me to make it a volcano.”', { trust: 1, respect: 1 }, 'Candy offered practical support while leaving Ananya in control.', 'ananya-ch1-w4-offer')
      ]
    );
  }

  if (!has(f, 'ananya-ch1-w4-tea-complete')) {
    if (!sceneReady(c, 4, 'FRIDAY', 'EVENING', 'tea')) return null;
    const scene = has(f, 'ananya-ch1-w4-hobby')
      ? 'She has a tiny thread bracelet tied around her wrist. “The sun is finished. I am not showing you the bird yet.”\\n\\nYou: “There is a bird?”\\nAnanya: “There is an attempt. It may become a cloud. I have not decided.” She turns the bracelet around her wrist, pleased with it in spite of herself.'
      : has(f, 'ananya-ch1-w4-listened')
        ? 'She slides into the space beside the counter and exhales. “I complained for thirty seconds and you did not turn it into a life plan. Unexpectedly pleasant.”\\n\\nYou: “I was saving the life plan for the second cup.”\\nAnanya: “Then I am leaving before you get ideas.” She laughs and asks whether your week has been any less chaotic.'
        : 'She notices you and lifts the paper cup. “I did not need rescuing this week. The school group found the chart paper, the contractor found the drain and I found ten minutes.”\\n\\nYou: “A productive week.”\\nAnanya: “Do not say that too loudly. Someone will give me another task.” She looks genuinely relieved to have reached the tea stall on her own time.';
    return makeEvent(
      'ananya-ch1-w4-tea',
      'One cup before going home',
      'tea',
      'ananya-ch1-w4-tea-complete',
      'The tea stall is quieter than usual. Ananya stands at the counter with her phone in one hand and a paper cup in the other. A school pickup bag rests by her feet.\n\nAnanya: “I have exactly twelve minutes before I need to be home. If I sit down, I will start telling you about the science project, and then it will become twenty.”\nYou: “You could tell me the short version.”\nAnanya: “There is no short version. It has a bridge now.”\n\n' + scene + '\n\nA message appears. She reads it, smiles at the screen, and sends a voice note: “Yes, I bought the chart paper. It is in the blue folder. Please do not build the waterfall on the sofa.”\n\nShe slips the phone away. “I like this place because nobody expects me to be efficient for five minutes. The owner gives you tea and the regulars give you three opinions you did not ask for.” She glances at you. “You have become one of the regulars, apparently. How tragic.”',
      [
        makeChoice('Sit with her for the few minutes she has, keeping the conversation light.', '“Good. Tell me something completely unimportant.” She looks pleased that you did not ask her to explain the week again.', { familiarity: 1, affection: 1 }, 'Candy shared a brief, easy tea break with Ananya before she went home.', 'ananya-ch1-w4-tea-light'),
        makeChoice('Ask what she would do with a free afternoon that belonged only to her.', '“A bookshop, maybe. Then lunch somewhere with no children’s menu. I would buy a ridiculous notebook and not justify it to anyone.”', { familiarity: 1, trust: 1 }, 'Candy asked Ananya about a small wish of her own, apart from work and family.', 'ananya-ch1-w4-free-time'),
        makeChoice('Tell her you should let her get home and leave first.', 'She lifts the paper cup in a small salute. “Thank you. I really do have to go. The bridge is apparently waiting for adult supervision.”', { respect: 1 }, 'Candy respected Ananya’s time and let her leave for home.', 'ananya-ch1-w4-time')
      ]
    );
  }
  return null;
}
