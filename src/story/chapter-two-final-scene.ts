import type { PersonalActivityEvent } from '../world/personal-activities';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

/**
 * C2-84 is the final scheduled mainline scene. It is available at the
 * grandparents' home on Monday 6 July 2026, during the morning period.
 * The player may miss it; C2-14 then closes after that period.
 */
export function getChapterTwoFinalSceneEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[]
): PersonalActivityEvent | null {
  if (
    dayIndex !== 28 ||
    periodIndex !== 0 ||
    locationId !== 'home' ||
    has(flags, 'c2-84-complete') ||
    has(flags, 'chapter-two-complete')
  ) return null;

  const attendedMidpoint = has(flags, 'c2-62-complete');
  const text = [
    'The book is still where I left it.',
    attendedMidpoint
      ? 'I find it in the drawer where I put it after the family conversation.'
      : 'I find it in the bag where I left it after arriving.',
    'The cover is facing down, and the bookmark is tucked near the middle. The drawer has collected a few other things since then: a folded receipt, a spare cable and a pen I thought I had lost.',
    'I take the book out and sit on the edge of the bed. The bookmark has not moved much. I read the first few lines on the page, then turn back a little because I cannot remember exactly where I stopped.',
    'The room is quiet. From somewhere downstairs I hear Ajji moving a vessel across the kitchen counter. A cupboard closes. Ajja says something I cannot make out, and she answers without raising her voice.',
    'I look at the desk. There is enough space on the shelf beside the books already there. I could put this one away again and take it out whenever I want. It would be easy to leave it where it has been.',
    'Instead, I clear a small space between two other books and set it there. The cover does not match the others. It sits slightly forward because its spine is thicker, and I have to move the next book a little to make room. The shelf looks less tidy than it did before, but the book is visible.',
    'I pick it up once more and check the bookmark. I have not finished it. There is no reason I need to finish it today.',
    attendedMidpoint
      ? 'I remember Ajja’s story about how I used to bring the book packed and only open it near the end of a visit.'
      : '',
    'I go downstairs with the book in my hand. Ajji is at the kitchen counter, and Ajja is reading near the veranda door.',
    '“You’re carrying that around now?” Ajji asks.',
    'I say I have put it on the shelf.',
    attendedMidpoint
      ? '“Good. It was taking up space in the drawer.”'
      : '“Good. Now you’ll know where to find it.”',
    'Ajja looks over the top of his newspaper. “Have you finished it?”',
    'I tell him I have not. I only read a few pages.',
    '“Then it is still doing its job,” he says.',
    'Ajji says that if I leave it on the shelf, I will have to remember where I put it. I tell her I think I can manage that. She points towards the row of books in my room and says she will believe it when I find the one I was looking for yesterday.',
    'I ask whether she moved it.',
    '“I didn’t move it. I put it somewhere sensible.”',
    'Ajja folds the newspaper. “That’s usually how it disappears.”',
    'She gives him a look, then returns to the kitchen. The exchange is ordinary, and neither of them treats the book as a sign that I have decided to stay longer. It is simply something I wanted to read, and now it has a place where I can see it.',
    'I take the book back upstairs and leave it on the shelf. My charger is still on the bedside table, where I left it. I pick it up and plug in my phone.',
    'The room has not changed in any large way. The suitcase is still in the corner. The desk is still the same desk. The book is simply no longer tucked away.',
    'I sit down for a few minutes and read another page. I stop when I reach the end of the section, place the bookmark between the pages and return the book to the shelf.',
    'The next page can wait. I leave the bookmark where it is; I do not need to finish the book to make room for it.',
    'The shelf looks a little untidy now, but I can reach the book without emptying the drawer or unpacking the bag again. It is the one thing I moved because I wanted to.',
    'Downstairs, Ajja turns a page of his newspaper. Ajji is speaking to someone near the kitchen, her voice carrying through the hallway and then fading. The house has not stopped for my small decision. I like that. I can be part of the day without needing the day to revolve around me.',
    'I leave the room with the book on the shelf and the charger in my hand. I have not finished the story, but I know where I will find it when I want to continue. The suitcase is still in the corner. I have not decided what the next month will look like, and moving one book does not decide it for me.',
    'Later, when I pass the room again, I see the cover from the doorway. I do not stop to check whether it is still in the right place. It is where I left it. The small change has already become ordinary, which is probably why it feels different from unpacking everything at once.',
    'I think about how often I have treated a visit as something that has to be kept ready for departure. The suitcase stays easy to close, the drawer stays mostly empty and anything I might want later remains packed. There is nothing wrong with that when a visit is short. But this one has lasted long enough for me to find a few things I want within reach.',
    'The distinction is small, but it feels honest. I can be comfortable here without making a decision about the future. The house does not ask me to define what the next month will look like. For now, the book has a place, and I have a morning.'
  ].filter(Boolean).join('\n\n');

  return {
    id: 'c2-84-book-on-shelf',
    title: 'The book on the shelf',
    category: 'personal',
    completeFlag: 'c2-84-complete',
    text,
    choices: [{
      label: 'Leave the book where I can reach it.',
      response: 'I leave the bookmark where it is and let the next page wait. The book has a place now; I do not need to decide anything else today.',
      flag: 'c2-84-book-shelved'
    }]
  };
}
