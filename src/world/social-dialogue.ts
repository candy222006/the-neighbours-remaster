import type { WorldDay, WorldPeriod } from './daily-loop';

type SocialCharacterId = 'ajja' | 'ajji' | 'isha-shetty' | 'kabir-shetty' | 'rohan-nayak' | 'tara-nayak' | 'shankar-tea-regular' | 'basavaraj-tea-regular';

const everydayLines: Record<SocialCharacterId, string[]> = {
  ajja: [
    'Ajja folds the newspaper and points out a small change to the bus route. He is pleased that the new shelter is finally being used.',
    'Ajja mentions that the lake looked different in the morning light. He says it is worth walking there before the day becomes noisy.',
    'Ajja adjusts the radio volume and asks whether the signal is clearer from the veranda or the living room. He has been testing it for no particular reason.',
    'Ajja has been reading a book he bought months ago. He tells you the first chapter took longer than expected, but he is enjoying it.'
  ],
  ajji: [
    'Ajji checks the soil in two plant pots and explains that the top can look dry while the roots are still damp.',
    'Ajji tells you which vegetables looked freshest at the market and which ones she decided to leave behind.',
    'Ajji has rearranged a small shelf in the kitchen. She says it is easier to find things now, although she may change it again next week.',
    'Ajji notices a new leaf on the veranda and points it out as if it were a small but important piece of news.'
  ],
  'isha-shetty': [
    'Isha is comparing two signboards on the lane. She says the better-looking one is not necessarily the easier one to read from a moving scooter.',
    'Isha mentions a class brief that sounded simple until the group started interpreting it in four different ways.',
    'Isha shows you a small layout on her phone, then asks whether the heading is clear before explaining what it is meant to say.',
    'Isha is listening to a playlist while she works. She says music helps with repetitive tasks, but anything with lyrics distracts her when she is writing.'
  ],
  'kabir-shetty': [
    'Kabir asks you to guess which bottle cap is the fastest car in his cardboard town. He has already decided the answer, but wants to see if you can work it out.',
    'Kabir has found a new use for an empty box. He explains the rules of the invention before you have even asked what it does.',
    'Kabir tells you that a paper plane needs a better runway. He is willing to demonstrate, provided nobody stands in the way.',
    'Kabir has a question about why rainwater runs downhill. He listens carefully, then comes up with another question that is even more complicated.'
  ],
  'rohan-nayak': [
    'Rohan is choosing between two tracks for a playlist. He says the order matters more than people admit, especially when everyone has different taste.',
    'Rohan mentions a game his college friends have been arguing about. He is more interested in whether it stays fun after the first few rounds.',
    'Rohan has been looking at a small tech problem on his phone. He says he likes fixing things, as long as they do not turn into an entire weekend.',
    'Rohan asks what you have been playing lately, then offers a recommendation without insisting you try it.'
  ],
  'tara-nayak': [
    'Tara is tapping a rhythm against her notebook. She says she keeps hearing a better transition for the music set while doing completely unrelated things.',
    'Tara talks about a campus activity she joined. She is competitive about it, but admits that the people make it worth showing up.',
    'Tara is choosing a song for practice and rejects three suggestions before laughing at how quickly she became difficult to please.',
    'Tara says the best part of group practice is when everyone finally lands the same rhythm without having to count aloud.'
  ],
  'shankar-tea-regular': [
    'Shankar lowers the newspaper and says the bus route notice has finally been updated. “ಇಷ್ಟು ದಿನ ಆಯ್ತು. Better late than never,” he says, folding the page along its old crease.',
    'Shankar remembers when the junction had fewer shops, but he is more interested in the new shelter than in telling old stories. He says the shade is useful for everyone waiting in the rain.',
    'Shankar taps a small timetable printed in the paper. He is checking whether the Sunday service still runs early enough for the market.',
    'Shankar listens to the argument at the next table, then quietly points out that both men are remembering different versions of the same bus route.'
  ],
  'basavaraj-tea-regular': [
    'Basavaraj sets his helmet beside the bench and asks whether the road near the school is still slow. “Morning full traffic, saar. ಮಕ್ಕಳು ಎಲ್ಲರೂ ಒಂದೇ time,” he says with a tired grin.',
    'Basavaraj says a passenger left an umbrella in his auto. He has kept it safe at the stand and is waiting for someone to recognise it.',
    'Basavaraj checks the rain clouds before ordering another tea. He says the short trips are fine, but wet roads make every turn take longer.',
    'Basavaraj laughs about a customer who gave him exact directions and then changed them at every corner. He says at least the fare was fair.'
  ]
};

const storyCallbacks: Partial<Record<SocialCharacterId, { flag: string; text: string }[]>> = {
  ajja: [
    { flag: 'ajja-arc-4-complete', text: 'Ajja says he has kept one afternoon free for his own walk. The notebook is staying at home today.' },
    { flag: 'ajja-arc-3-complete', text: 'Ajja mentions the two lakeside loops and says people can choose whichever suits them that day.' }
  ],
  ajji: [
    { flag: 'ajji-arc-4-complete', text: 'Ajji checks the veranda plants and says the little exchange went well. She is already deciding what she wants to grow next.' },
    { flag: 'ajji-arc-3-complete', text: 'Ajji remembers who took which cutting and hopes the plants have settled into their new homes.' }
  ],
  'isha-shetty': [
    { flag: 'isha-arc-3-complete', text: 'Isha has started a personal design idea with no class brief attached. She says it feels strange in a good way.' },
    { flag: 'isha-arc-2-complete', text: 'Isha says the printed version of her project finally reads the way she intended. She is keeping the first draft to remember what changed.' }
  ],
  'kabir-shetty': [
    { flag: 'kabir-arc-3-complete', text: 'Kabir says his cardboard town is still standing. He has already planned a bigger pond for the next version.' },
    { flag: 'kabir-arc-2-complete', text: 'Kabir tells you the water channel worked after he moved the little houses. He wants to test it again with a paper boat.' }
  ],
  'rohan-nayak': [
    { flag: 'rohan-arc-3-complete', text: 'Rohan says his friends are already asking when the next game night will happen. This time he is not making a spreadsheet.' },
    { flag: 'rohan-arc-2-complete', text: 'Rohan says the plan is smaller now, but everyone knows what to expect. He sounds relieved.' }
  ],
  'tara-nayak': [
    { flag: 'tara-arc-3-complete', text: 'Tara is thinking about the next campus performance. She says the group has a new arrangement to argue about, in the good way.' },
    { flag: 'tara-arc-2-complete', text: 'Tara says the shared rehearsal notes are finally up to date. She has decided that nobody should have to guess the count again.' }
  ]
};

export function getDailySocialExchange(
  characterId: string,
  day: WorldDay,
  period: WorldPeriod,
  dayIndex: number,
  periodIndex: number,
  flags: string[]
): string | null {
  const key = characterId as SocialCharacterId;
  const lines = everydayLines[key];
  if (!lines) return null;
  const callback = storyCallbacks[key]?.find(item => flags.includes(item.flag));
  if (callback) return callback.text;
  const dayOffset = day.split('').reduce((total, letter) => total + letter.charCodeAt(0), 0);
  const periodOffset = period.split('').reduce((total, letter) => total + letter.charCodeAt(0), 0);
  const index = Math.abs(dayIndex * 7 + periodIndex * 3 + dayOffset + periodOffset) % lines.length;
  return lines[index];
}
