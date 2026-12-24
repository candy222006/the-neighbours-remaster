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
      { label: '“Yeah. Candy. Still getting used to the place.”', next: 'tuesday-ananya-bye' },
      { label: '“ಹೌದು. ನಿಮ್ಮನ್ನು ಹಿಂದೆ ನೋಡಿದ ನೆನಪಿದೆ.” (Yes. I think I’ve seen you before.)', next: 'tuesday-ananya-bye' }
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
    text: 'The walk back feels shorter. I have a shopping list in my hand, tea in my system, and one new name to remember. This neighbourhood is beginning to look less like a place I visit and more like somewhere I might actually stay.'
  }
};
