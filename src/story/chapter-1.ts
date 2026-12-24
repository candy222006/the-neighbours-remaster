import type { Story } from './types';

/**
 * Chapter 1 opening vertical slice.
 * Monday arrival and Tuesday's first local outing form the current playable slice.
 * Scene effects are deliberately lightweight CSS layers, independent of artwork.
 */
export const chapterOneStory: Story = {
  arrival: {
    speaker: 'Narration',
    background: 'arrival',
    effect: 'breeze',
    next: 'gate',
    text: 'The town road is still busy when the car turns into the quieter residential lane. Scooters pass beneath the rain trees. A pressure cooker whistles somewhere behind a compound wall. I remember this road being narrower. Maybe I was just smaller.'
  },
  gate: {
    speaker: 'Narration',
    background: 'arrival',
    next: 'grandmother',
    text: 'Ajja and Ajji’s house appears behind its familiar compound wall. The veranda is shaded, the garden has grown thicker, and the old gate still makes the same small scraping sound when it opens. I have visited before. Staying here is different.'
  },
  grandmother: {
    speaker: 'Saraswathi',
    background: 'veranda',
    text: 'ಅಯ್ಯೋ, ಬಂದ್ಯಾ! ಬಾ ಕಣೋ, ಒಳಗೆ ಬಾ. ತುಂಬಾ ಸುಸ್ತಾಗಿರಬೇಕು. (There you are! Come inside, you must be tired.)',
    choices: [
      { label: 'Smile and greet her warmly.', next: 'warm-reply' },
      { label: 'Tease her about worrying.', next: 'tease-reply' }
    ]
  },
  'warm-reply': {
    speaker: 'Candy',
    background: 'veranda',
    next: 'grandfather',
    text: 'ನಿಮ್ಮನ್ನ ನೋಡಿದ್ದು ತುಂಬಾ ಖುಷಿಯಾಯ್ತು, ಅಜ್ಜಿ. (It’s really good to see you, Ajji.) I give her a quick hug.'
  },
  'tease-reply': {
    speaker: 'Candy',
    background: 'veranda',
    next: 'grandfather',
    text: 'ಅಜ್ಜಿ, ನಾನು ಬಂದೇ ಬಿಟ್ಟೆ. ಇಷ್ಟು ಟೆನ್ಷನ್ ಯಾಕೆ? (Ajji, I’m here now. Why all the tension?)'
  },
  grandfather: {
    speaker: 'Srinivasa',
    background: 'veranda',
    text: 'ಹೌದಾ, ಮಹಾರಾಯ ಬಂದಿದ್ದಾನೆ! ಪ್ರಯಾಣ ಹೇಗಿತ್ತು? (Ah, the important man has arrived! How was the journey?)',
    choices: [
      { label: '“Not bad, Ajja. The roads were busy.”', next: 'road-reply' },
      { label: '“ಸ್ವಲ್ಪ ಟ್ರಾಫಿಕ್ ಇತ್ತು. Otherwise, fine.”', next: 'traffic-reply' }
    ]
  },
  'road-reply': {
    speaker: 'Srinivasa',
    background: 'living-room',
    next: 'inside',
    text: 'ರಸ್ತೆ ಚೆನ್ನಾಗಿದೆ ಈಗ. ಜನರ ಡ್ರೈವಿಂಗ್ ಮಾತ್ರ ಸುಧಾರಿಸಿಲ್ಲ. (The road is better now. The driving hasn’t improved.) He folds his newspaper and steps aside.'
  },
  'traffic-reply': {
    speaker: 'Srinivasa',
    background: 'living-room',
    next: 'inside',
    text: 'ಅದು ಇಲ್ಲಿ ಯಾವಾಗಲೂ ಇರುತ್ತೆ. ನಿಧಾನವಾಗಿ ಹೋಗಬೇಕು ಅಷ್ಟೇ. (That’s always the case here. You just have to take it slowly.) He folds his newspaper and steps aside.'
  },
  inside: {
    speaker: 'Narration',
    background: 'living-room',
    next: 'room',
    text: 'The house smells faintly of filter coffee and the damp air that follows the monsoon. The furniture is familiar, but the small details have changed. A new calendar hangs beside the kitchen. Ajja’s reading glasses rest on the newspaper.'
  },
  room: {
    speaker: 'Saraswathi',
    background: 'living-room',
    text: 'ನಿನ್ನ ರೂಮ್ ಮೇಲ್ಗಡೆ ಇದೆ. ಹೋಗಿ ಫ್ರೆಶ್ ಆಗು. ಆಮೇಲೆ ಕಾಫಿ ಕುಡಿಯೋಣ. (Your room is upstairs. Go freshen up; then we’ll have coffee.)',
    choices: [
      { label: '“ಸರಿ ಅಜ್ಜಿ, ಐದು ನಿಮಿಷ.”', next: 'settle-room' },
      { label: '“ಮೊದಲು ಕಾಫಿ, ಆಮೇಲೆ ರೂಮ್!”', next: 'coffee-first' }
    ]
  },
  'settle-room': {
    speaker: 'Narration',
    background: 'living-room',
    next: 'veranda-evening',
    text: 'I leave my bag in the guest room. The bed has fresh sheets, and the desk has been moved closer to the window. Someone has made the room ready without making it feel like a hotel.'
  },
  'coffee-first': {
    speaker: 'Saraswathi',
    background: 'living-room',
    next: 'veranda-evening',
    text: 'ಅಯ್ಯೋ, ಮೊದಲು ಕಾಫಿನಾ? ಸರಿ, ಬಾ. (Oh, coffee first? Fine, come.) She laughs and reaches for the cups.'
  },
  'veranda-evening': {
    speaker: 'Srinivasa',
    background: 'veranda',
    effect: 'breeze',
    text: 'ಇಲ್ಲಿ ಕೂತ್ಕೋ. ಸಂಜೆ ಹೊತ್ತಿಗೆ ಈ ಜಾಗ ಚೆನ್ನಾಗಿರುತ್ತೆ. (Sit here. This place is lovely in the evening.)',
    choices: [
      { label: 'Ask what has changed in the neighbourhood.', next: 'town-changes' },
      { label: 'Ask about the people living nearby.', next: 'neighbours' },
      { label: 'Just sit with him for a while.', next: 'quiet-evening' }
    ]
  },
  'town-changes': {
    speaker: 'Srinivasa',
    background: 'veranda',
    next: 'dinner',
    text: 'ಕೆಲವು ಮನೆಗಳು ಬದಲಾಗಿವೆ, ಅಂಗಡಿಗಳೂ ಹೊಸದಾಗಿವೆ. ಹಳೆಯ ಬೇಕರಿ ಮಾತ್ರ ಮುಚ್ಚಿಬಿಟ್ಟರು. (A few houses and shops have changed. The old bakery has closed.) You ask him about it, and he gives you a look. “ಅದನ್ನ ಬಿಟ್ಟು ಬೇರೆ ಏನಾದರೂ ಕೇಳು. (Ask me something else.)”'
  },
  neighbours: {
    speaker: 'Srinivasa',
    background: 'veranda',
    next: 'dinner',
    text: 'ಕೆಲವರು ತುಂಬಾ ವರ್ಷಗಳಿಂದ ಇಲ್ಲಿದ್ದಾರೆ. ಇನ್ನೂ ಕೆಲವರು ಹೊಸದಾಗಿ ಬಂದಿದ್ದಾರೆ. ನಿಧಾನವಾಗಿ ಪರಿಚಯ ಆಗುತ್ತೆ. (Some have lived here for years; others are newer. You’ll get to know them gradually.)'
  },
  'quiet-evening': {
    speaker: 'Narration',
    background: 'veranda',
    next: 'dinner',
    text: 'We sit without saying much. A scooter passes, a gate clicks shut farther down the lane, and the evening settles around the house. I don’t feel the need to fill the silence.'
  },
  dinner: {
    speaker: 'Saraswathi',
    background: 'living-room',
    text: 'ಇನ್ನೂ ಸ್ವಲ್ಪ ತಗೋ. ಇಷ್ಟು ಕಡಿಮೆ ತಿಂದರೆ ಹೇಗೆ? (Take a little more. How can you eat so little?)',
    choices: [
      { label: '“ಅಜ್ಜಿ, ಸಾಕು! ಹೊಟ್ಟೆ ತುಂಬಿದೆ.”', next: 'dinner-full' },
      { label: '“ಸ್ವಲ್ಪ ಇನ್ನೂ ಹಾಕಿ.”', next: 'dinner-more' }
    ]
  },
  'dinner-full': {
    speaker: 'Srinivasa',
    background: 'living-room',
    next: 'day-end',
    text: 'ಅವಳ ಜೊತೆ ವಾದ ಮಾಡಬೇಡ. ಕೊನೆಗೆ ಇನ್ನೂ ಜಾಸ್ತಿ ಹಾಕ್ತಾಳೆ. (Don’t argue with her. She’ll only serve you more.)'
  },
  'dinner-more': {
    speaker: 'Saraswathi',
    background: 'living-room',
    next: 'day-end',
    text: 'ಹೀಗೆ ಹೇಳಬೇಕು! ಇನ್ನೊಂದು ಸ್ವಲ್ಪ. (That’s more like it! Just a little more.)'
  },
  'day-end': {
    speaker: 'Narration',
    background: 'living-room',
    next: 'tuesday-breakfast',
    text: 'The house settles slowly. A tap runs somewhere near the back. A television murmurs behind a closed door. I know this house from visits, but waking up here every day might feel different.'
  },
  'tuesday-breakfast': {
    speaker: 'Saraswathi',
    background: 'living-room',
    text: 'ಎದ್ದೆಯಾ? ಬಾ, ತಿಂಡಿ ತಿನ್ನು. ಅಂಗಡಿಯಿಂದ ಎರಡು ವಸ್ತು ತರಬೇಕು. (You’re up? Come have breakfast. I need two things from the shop.)',
    choices: [
      { label: 'Take the shopping list.', next: 'tuesday-lane' },
      { label: 'Offer to go without the list.', next: 'tuesday-lane' },
      { label: 'Say you’ll go a little later.', next: 'tuesday-later' }
    ]
  },
  'tuesday-later': {
    speaker: 'Saraswathi',
    background: 'living-room',
    next: 'tuesday-lane',
    text: 'ಸರಿ, ಆತುರ ಏನಿಲ್ಲ. ಹೊರಗೆ ಹೋಗುವಾಗ ಹೇಳು. (All right, no hurry. Tell me when you head out.) A little later, I decide to stretch my legs and take the list anyway.'
  },
  'tuesday-lane': {
    speaker: 'Narration',
    background: 'morning-lane',
    effect: 'breeze',
    next: 'tuesday-shop',
    text: 'The lane looks different in daylight. Someone sweeps their front step; a delivery rider checks an address beneath the big tree. A handwritten notice mentions a residents’ activity on Saturday. The leaves move gently overhead.'
  },
  'tuesday-shop': {
    speaker: 'Shopkeeper',
    background: 'shop',
    text: 'ಓಹೋ, ರಾವ್ ಅವರ ಮೊಮ್ಮಗನಾ? ಚಿಕ್ಕವನಿದ್ದಾಗ ಬಿಸ್ಕತ್ ಡಬ್ಬಿಗಳನ್ನೇ ನೋಡ್ತಿದ್ದೆ! (Oh, Srinivasa’s grandson? When you were little, you only looked at the biscuit jars!)',
    choices: [
      { label: '“That still sounds like me.”', next: 'tuesday-shop-chat' },
      { label: '“ನಿಮಗೆ ಇನ್ನೂ ನೆನಪಿದೆಯಾ?” (You still remember?)', next: 'tuesday-shop-chat' }
    ]
  },
  'tuesday-shop-chat': {
    speaker: 'Candy',
    background: 'shop',
    next: 'tuesday-tea',
    text: 'ನನಗೆ ಅಂಗಡಿ ಅಷ್ಟು ನೆನಪಿಲ್ಲ. ಆದರೆ ಬಿಸ್ಕತ್ ಮಾತ್ರ ಖಂಡಿತ ನೆನಪಿರುತ್ತೆ. (I don’t remember the shop very well. But I definitely remember the biscuits.) The shopkeeper laughs and points down the junction. “ಚಹಾ ಅಂಗಡಿ ಅಲ್ಲೇ ಇದೆ. ಕೆಟ್ಲಿ ಸದ್ದು ಕೇಳಿಸುತ್ತೆ.” (The tea stall is right there. You’ll hear the kettle.)'
  },
  'tuesday-tea': {
    speaker: 'Tea-stall owner',
    background: 'tea-stall',
    effect: 'steam',
    text: 'ಚಹಾ ಬೇಕಾ? ಸಕ್ಕರೆ ಕಡಿಮೆಯಾ? (Tea? Less sugar?)',
    choices: [
      { label: '“ಹೌದು, ಒಂದು ಚಹಾ. ಸಕ್ಕರೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ.”', next: 'tuesday-regulars' },
      { label: '“ಬೇಡ, ಧನ್ಯವಾದ. ಮನೆಗೆ ಹೋಗಬೇಕು.”', next: 'tuesday-ananya' }
    ]
  },
  'tuesday-regulars': {
    speaker: 'Regular 1',
    background: 'tea-stall',
    effect: 'steam',
    next: 'tuesday-ananya',
    text: 'ಶ್ರೀನಿವಾಸರ ಮನೆಯ ಹುಡುಗನಾ? ಅಜ್ಜನಿಗೆ ನಮ್ಮ ನಮಸ್ಕಾರ ಹೇಳಪ್ಪ. (You’re from Srinivasa’s house? Give your grandfather our regards.) The two older men return to their Kannada argument about the road. “ನಿನ್ನ ಕಾಲದಲ್ಲಿ ಎಲ್ಲವೂ ಚೆನ್ನಾಗಿತ್ತಂತೆ!” “ಹೌದು, ನಿನ್ನ ಕಾಲದಲ್ಲಿ ಮಾತ್ರ ಗುಂಡಿಗಳೇ ಇರಲಿಲ್ಲ!” Their laughter follows me as I leave.'
  },
  'tuesday-ananya': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    effect: 'breeze',
    text: 'ಹಾಯ್! ನೀನು ಶ್ರೀನಿವಾಸ ಅಂಕಲ್ ಅವರ ಮೊಮ್ಮಗ ಅಲ್ವಾ? ನಾನು ಅನನ್ಯ. (Hi! You’re Srinivasa uncle’s grandson, right? I’m Ananya.)',
    choices: [
      { label: '“Yeah. Candy. Still getting used to the place.”', next: 'tuesday-ananya-bye', effects: [{ character: 'ananya', changes: { familiarity: 1 }, memory: 'Their first proper introduction in the neighbourhood.' }] },
      { label: '“ಹೌದು. ನಿಮ್ಮನ್ನು ಹಿಂದೆ ನೋಡಿದ ನೆನಪಿದೆ.” (Yes. I think I’ve seen you before.)', next: 'tuesday-ananya-bye', effects: [{ character: 'ananya', changes: { familiarity: 2 }, memory: 'Candy recognises Ananya from an earlier visit.' }] }
    ]
  },
  'tuesday-ananya-bye': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    next: 'tuesday-end',
    text: 'ಚೆನ್ನಾಗಿದೆ. ಆರಾಮಾಗಿ ಹೊಂದಿಕೊಳ್ಳು. ಈಗ ಸ್ವಲ್ಪ ಕೆಲಸ ಇದೆ, ಮತ್ತೆ ಸಿಗೋಣ. (That’s nice. Settle in at your own pace. I have a little work to finish; see you around.) She shifts the parcel in her arms and gives me a friendly smile. No long introduction, no awkward attempt to keep me there.'
  },
  'tuesday-end': {
    speaker: 'Narration',
    background: 'morning-lane',
    effect: 'breeze',
    day: 'TUESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-morning',
    text: 'The walk back feels shorter. I have a shopping list in my hand, tea in my system, and one new name to remember. This neighbourhood is beginning to look less like a place I visit and more like somewhere I might actually stay.'
  },
  'wednesday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: 'ಇವತ್ತು ಸ್ವಲ್ಪ ಬಿಡುವಿದೆಯಾ? ಮನೆಲ್ಲೇ ಕೂತಿರಬೇಡ. ಹೊರಗೆ ಹೋಗಿ ಬಾ. (Are you free today? Don’t sit indoors all day. Go out for a bit.)',
    choices: [
      { label: 'Take a walk along the green path.', next: 'wednesday-path' },
      { label: 'Head towards the small town square.', next: 'wednesday-square' },
      { label: 'Ask Ajja what is nearby.', next: 'wednesday-ask' }
    ]
  },
  'wednesday-ask': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-path',
    text: 'ಹಸಿರು ದಾರಿ ಹಿಡಿದು ಹೋಗು. ಕೆರೆಯ ಕಡೆ ಹೋಗುವ ಮೊದಲು ಒಂದು ಚಿಕ್ಕ ದಾರಿ ಬರುತ್ತೆ. ಅಲ್ಲಿ ಶಾಂತಿಯಾಗಿರುತ್ತೆ. (Take the green path. There’s a small lane before the route towards the lake. It’s quiet there.)'
  },
  'wednesday-path': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-meera',
    text: 'The path follows the edge of a broad green strip behind the houses. A few people walk dogs; a woman waters potted plants near a low wall. The town is close enough to hear, but the trees soften the noise.'
  },
  'wednesday-square': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-meera',
    text: 'The small town square is more practical than picturesque: a bus stop, a pharmacy, a bakery, a photocopy shop and a few shaded benches. People cross it without making an occasion of it.'
  },
  'wednesday-meera': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: 'A woman crouches near the flowering hedge, adjusting the angle of a camera. She takes two photographs, checks the screen and notices me looking.',
    choices: [
      { label: 'Offer a small greeting.', next: 'wednesday-meera-hello', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'A first greeting on the green path.' }] },
      { label: 'Wait until she finishes.', next: 'wednesday-meera-wait', effects: [{ character: 'meera', changes: { respect: 1 }, memory: 'Candy gives Meera space to finish taking photographs.' }] },
      { label: 'Keep walking; maybe another time.', next: 'wednesday-meera-missed' }
    ]
  },
  'wednesday-meera-hello': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: 'ಹಾಯ್. ನೀನು ಹೊಸದಾಗಿ ಬಂದಿದ್ದೀಯಾ? ಈ ಕಡೆ ಮೊದಲು ನೋಡಿದ ನೆನಪಿಲ್ಲ. (Hi. Are you new around here? I don’t remember seeing you here before.)',
    choices: [
      { label: '“I’m staying with Srinivasa and Saraswathi.”', next: 'wednesday-meera-intro' },
      { label: '“ಹೌದು, ಕೆಲವು ದಿನಗಳ ಹಿಂದೆ ಬಂದೆ.” (Yes, I arrived a few days ago.)', next: 'wednesday-meera-intro' }
    ]
  },
  'wednesday-meera-wait': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-meera-intro',
    text: 'She lowers the camera and gives me an easy smile. “ಒಂದು ನಿಮಿಷ ಆಯ್ತಾ? ಸಾರಿ, ಬೆಳಕು ಬದಲಾಗ್ತಿತ್ತು.” (Was that a minute? Sorry, the light was changing.)'
  },
  'wednesday-meera-intro': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: 'ನಾನು ಮೀರಾ. ಇಲ್ಲೇ ಹತ್ತಿರ ಇರುತ್ತೇನೆ. ಫೋಟೋಗ್ರಫಿ ಕೆಲಸ ಮಾಡ್ತೀನಿ. (I’m Meera. I live nearby. I work in photography.)',
    choices: [
      { label: 'Ask what she was photographing.', next: 'wednesday-meera-photo', effects: [{ character: 'meera', changes: { familiarity: 1, chemistry: 1 }, memory: 'Meera shares a photograph of flowers caught in a patch of afternoon light.' }] },
      { label: 'Introduce yourself and keep it brief.', next: 'wednesday-meera-brief', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'A brief introduction before Meera heads back to work.' }] }
    ]
  },
  'wednesday-meera-photo': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-meera-close',
    text: 'ಈ ಹೂವಿನ ಮೇಲೆ ಬೆಳಕು ಬೀಳೋ ರೀತಿ ಚೆನ್ನಾಗಿತ್ತು. ಸ್ವಲ್ಪ ಹೊತ್ತು ಮಾತ್ರ ಇರುತ್ತೆ. (The way the light falls on these flowers was lovely. It only lasts a little while.) She shows me the picture. It is mostly light and colour, with the flowers barely in focus.'
  },
  'wednesday-meera-brief': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-meera-close',
    text: 'ಸರಿ, ಮತ್ತೆ ಸಿಗೋಣ. ಈ ದಾರಿ ಸಂಜೆ ಹೊತ್ತಿಗೆ ಇನ್ನೂ ಚೆನ್ನಾಗಿರುತ್ತೆ. (All right, see you around. This path is even nicer in the evening.) She slips the camera strap over her shoulder.'
  },
  'wednesday-meera-close': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-afternoon',
    text: 'ನಿನ್ನ ಹೆಸರು? Candy? ಸರಿ, ನೆನಪಿಟ್ಟುಕೊಳ್ತೀನಿ. (Your name? Candy? All right, I’ll remember.) She checks the time on her phone. “ನಾನು ಹೋಗಬೇಕು. ಫೋಟೋ ಕಳಿಸಬೇಕು.” (I should go. I have to send these photos.) The conversation ends naturally, with no attempt to stretch it.'
  },
  'wednesday-meera-missed': {
    speaker: 'Narration',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    next: 'wednesday-afternoon',
    text: 'I leave her to her photographs. There will be other chances to say hello. The path bends towards the main road, where the town is beginning to get busy.'
  },
  'wednesday-afternoon': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'WEDNESDAY',
    period: 'AFTERNOON',
    next: 'wednesday-evening',
    text: 'The afternoon passes without a plan. I pick up a few things, walk past the bus stop and recognise the turn towards the tea stall. Small landmarks are starting to stick.'
  },
  'wednesday-evening': {
    speaker: 'Srinivasa',
    background: 'veranda',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'EVENING',
    text: 'ಇವತ್ತು ಹೊರಗೆ ಹೋಗಿದ್ದೆಯಾ? ಏನಾದರೂ ಹೊಸದಾಗಿ ನೋಡಿದಿಯಾ? (You went out today? See anything new?)',
    choices: [
      { label: 'Tell him about Meera.', next: 'wednesday-tell-meera' },
      { label: 'Just say you explored a little.', next: 'wednesday-quiet' }
    ]
  },
  'wednesday-tell-meera': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'WEDNESDAY',
    period: 'EVENING',
    next: 'wednesday-end',
    text: 'ಅವಳಾ? ಮೀರಾ ಒಳ್ಳೆಯ ಹುಡುಗಿ. ಯಾವಾಗಲೂ ಕ್ಯಾಮೆರಾ ಹಿಡ್ಕೊಂಡೇ ಓಡಾಡ್ತಿರ್ತಾಳೆ. (Her? Meera’s a good person. She’s always walking around with that camera.) He says it as a passing observation, not a biography.'
  },
  'wednesday-quiet': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'WEDNESDAY',
    period: 'EVENING',
    next: 'wednesday-end',
    text: 'ಚೆನ್ನಾಗಿದೆ. ನಿಧಾನವಾಗಿ ಊರು ಪರಿಚಯ ಆಗುತ್ತೆ. (That’s good. You’ll get to know the town gradually.) She asks whether I want coffee.'
  },
  'wednesday-end': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'WEDNESDAY',
    period: 'NIGHT',
    next: 'thursday-morning',
    text: 'By the third evening, I have a few more landmarks in my head. A quiet path, a small square, and a photographer who seems to notice details most people walk past.'
  },
  'thursday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'Candy, ಮಾರುಕಟ್ಟೆಗೆ ಹೋಗ್ತೀಯಾ? ಕಾಫಿ ಪುಡಿ ಮುಗಿದಿದೆ. ಇನ್ನೂ ಎರಡು ಸಾಮಾನು ಬೇಕು. (Would you go to the market? We’re out of coffee powder, and there are two other things.)',
    choices: [
      { label: 'Offer to go now.', next: 'thursday-market' },
      { label: 'Ask Ajji to write everything down first.', next: 'thursday-list' },
      { label: 'Ask Ajja which route is easiest.', next: 'thursday-route' }
    ]
  },
  'thursday-list': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-market',
    text: 'ಅಯ್ಯೋ, ಬರೀತೀನಿ ಬಿಡು. ಕಾಫಿ ಪುಡಿ, ಬೆಲ್ಲ, ಸಾಸಿವೆ. ಮರೆತ್ಬಿಡಬೇಡ! (All right, I’ll write it down. Coffee powder, jaggery, mustard seeds. Don’t forget!) She adds one more item after handing me the list.'
  },
  'thursday-route': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-market',
    text: 'ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಹೋಗು. ಮಳೆ ಬಂದರೆ ಹಳೆಯ ಬಸ್ ನಿಲ್ದಾಣದ ಶೆಡ್ ಕೆಳಗೆ ನಿಲ್ಲಬಹುದು. (Take the main road. If it rains, you can wait under the old bus-stop shelter.) He folds his newspaper. “ಮತ್ತೆ ದಾರಿ ತಪ್ಪಿದ್ರೆ ಯಾರನ್ನಾದರೂ ಕೇಳು. ನಕ್ಷೆಗಿಂತ ಜನ ಒಳ್ಳೆಯದು.” (If you get lost, ask someone. People are better than maps.)'
  },
  'thursday-market': {
    speaker: 'Narration',
    background: 'market-street',
    effect: 'breeze',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: 'The market street is busier than the square. A vegetable cart is being unloaded, two scooters wait behind a delivery van, and the bakery has propped its side door open. I check Ajji’s list before stepping around a puddle.',
    choices: [
      { label: 'Finish the shopping first.', next: 'thursday-shopping' },
      { label: 'Stop beneath the awning while the drizzle passes.', next: 'thursday-awning' }
    ]
  },
  'thursday-shopping': {
    speaker: 'Shopkeeper',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    next: 'thursday-encounter',
    text: 'ಕಾಫಿ ಪುಡಿ ಯಾವದು ಬೇಕು? ಅದೇ ಹಳೆಯ ಬ್ರ್ಯಾಂಡಾ? (Which coffee powder? The same old brand?) I show him the list. He reads it twice, then adds, “ಬೆಲ್ಲ ಇಲ್ಲಿ ಇದೆ. ಸಾಸಿವೆ ಮಾತ್ರ ಪಕ್ಕದ ಅಂಗಡಿಯಲ್ಲಿ ಸಿಗುತ್ತೆ.” (Jaggery is here. You’ll get mustard seeds at the next shop.)'
  },
  'thursday-awning': {
    speaker: 'Narration',
    background: 'market-street',
    effect: 'rain',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    next: 'thursday-encounter',
    text: 'The drizzle gathers into a proper shower for a minute. A few people squeeze beneath the awning, making room without much conversation. When it eases, I step back onto the pavement.'
  },
  'thursday-encounter': {
    speaker: 'Narration',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: 'A slim folder slips from a woman’s open tote and lands near the edge of the pavement. She has already taken two steps before noticing. I pick it up before the passing scooters can splash it.',
    choices: [
      { label: 'Call out and hand it back.', next: 'thursday-devika-hello', effects: [{ character: 'devika', changes: { familiarity: 1, trust: 1 }, memory: 'Candy returns Devika’s folder before it gets caught in the rain.' }] },
      { label: 'Walk over and return it quietly.', next: 'thursday-devika-return', effects: [{ character: 'devika', changes: { familiarity: 1, respect: 1 }, memory: 'Candy quietly returns Devika’s folder in the market.' }] }
    ]
  },
  'thursday-devika-hello': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: 'ಅಯ್ಯೋ, ನನ್ನ ಫೈಲ್! Thank you. I was wondering where I’d put it. (Oh, my file!) She checks the papers quickly, then looks up. “At least the rain has not managed to reorganise my entire morning.”',
    choices: [
      { label: '“It looked important. I didn’t want the rain to get to it.”', next: 'thursday-devika-intro' },
      { label: '“ನಿಮ್ಮದು ಅಂತ ಅನಿಸಿತು. (I thought it was yours.)”', next: 'thursday-devika-intro' }
    ]
  },
  'thursday-devika-return': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    next: 'thursday-devika-intro',
    text: 'Thank you. ನಿಜವಾಗಿಯೂ ಉಪಕಾರ ಆಯ್ತು. (That was genuinely helpful.) She takes the folder, checks that the papers are still inside, and gives you a brief, appreciative nod.'
  },
  'thursday-devika-intro': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: 'ನಾನು ದೇವಿಕಾ ಮೆನನ್. ಇಲ್ಲೇ ಹತ್ತಿರ ಕೆಲಸ ಇದೆ. (I’m Devika Menon. I work nearby.) She tucks the folder safely into her bag. “You’re Srinivasa uncle’s grandson, aren’t you? I’ve seen you around this week.”',
    choices: [
      { label: '“Candy. I’m staying with my grandparents for a while.”', next: 'thursday-devika-chat', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika learns Candy is staying with Srinivasa and Saraswathi.' }] },
      { label: '“ಹೌದು, ಅವರ ಮನೆಯಲ್ಲೇ ಇದ್ದೀನಿ. (Yes, I’m staying at their house.)”', next: 'thursday-devika-chat', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika learns Candy is staying with Srinivasa and Saraswathi.' }] }
    ]
  },
  'thursday-devika-chat': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: 'ಸರಿ, Candy. ಮತ್ತೆ ಸಿಗೋಣ. (All right, Candy. See you around.) Her phone vibrates. She glances at the screen and exhales. “Work has found me even here. Enjoy the rest of your morning.”',
    choices: [
      { label: 'Wish her a good day and let her go.', next: 'thursday-devika-close' },
      { label: 'Ask if she needs help with anything else.', next: 'thursday-devika-help', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy offers further help, and Devika politely declines.' }] }
    ]
  },
  'thursday-devika-help': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    next: 'thursday-devika-close',
    text: 'That’s kind of you, but I’m all right. ಧನ್ಯವಾದ. (Thank you.) She gives a small smile, already composing a reply as she walks towards the parked scooters.'
  },
  'thursday-devika-close': {
    speaker: 'Narration',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    next: 'thursday-home',
    text: 'The exchange is brief. Devika seems polite, observant, and a little preoccupied—not unfriendly, just carrying a day that was already in motion before I arrived.'
  },
  'thursday-home': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    text: 'ಎಲ್ಲಾ ತಂದೆಯಾ? ಮಳೆ ಜಾಸ್ತಿ ಆಯ್ತಾ? (Did you get everything? Was the rain heavy?)',
    choices: [
      { label: 'Tell her about the brief delay in the rain.', next: 'thursday-rain-story' },
      { label: 'Mention returning someone’s folder.', next: 'thursday-devika-story' },
      { label: 'Just hand over the shopping and sit down.', next: 'thursday-quiet' }
    ]
  },
  'thursday-rain-story': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    next: 'thursday-end',
    text: 'ಮಳೆ ಬಂದರೆ ಸ್ವಲ್ಪ ಕಾಯಬೇಕು ಅಷ್ಟೇ. ಬಟ್ಟೆ ಒದ್ದೆ ಮಾಡ್ಕೊಂಡು ಬರೋದು ಬೇಡ. (When it rains, you just wait a little. No need to come home drenched.) She checks the groceries and immediately notices the extra jaggery she had not asked for.'
  },
  'thursday-devika-story': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    next: 'thursday-end',
    text: 'ದೇವಿಕಾ ಮೆನನ್ ಅಲ್ವಾ? ಕೆಲಸದಲ್ಲಿ ತುಂಬಾ ಕಟ್ಟುನಿಟ್ಟು, ಆದರೆ ಒಳ್ಳೆಯವರು. (Devika Menon, is it? Very particular about her work, but a good person.) He returns to his newspaper before the comment can become a full explanation.'
  },
  'thursday-quiet': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    next: 'thursday-end',
    text: 'ಸರಿ, ಮೊದಲು ಕೈ ತೊಳೆದು ಬಾ. ಕಾಫಿ ಮಾಡ್ತೀನಿ. (All right, wash your hands first. I’ll make coffee.) The familiar rhythm of the house resumes around the kitchen.'
  },
  'thursday-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'THURSDAY',
    period: 'NIGHT',
    next: 'friday-morning',
    text: 'By Thursday night, the town has begun to acquire faces as well as landmarks. I still know very little about the people I have met, and that feels about right.'
  }
};
