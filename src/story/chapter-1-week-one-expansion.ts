import type { Story } from './types';

/**
 * Additional first-week scenes. These are authored narrative branches only:
 * they use the existing dialogue/choice/flag model and add no gameplay systems.
 */
export const chapterOneWeekOneExpansion: Story = {
  'tuesday-ananya-garden-chat': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'TUESDAY',
    period: 'LATE MORNING',
    text: `She follows my glance towards the row of pots. “That one is supposed to be easy to keep alive. It has taken my comments personally.” She lifts a leaf between two fingers and checks the soil. “I like having something outside that does not care about client feedback. Plants are very clear. Too much water, they complain. Too little, they complain. At least they are honest.” A small voice calls from inside the house asking where the blue pencil case is. “On the dining table, kanna!” she calls back, then looks at me. “I have been told this answer is wrong. Apparently the pencil case has moved since breakfast.” She smiles, not embarrassed by the interruption. “This is most of my day, really. Work, home, one small emergency, then another.”`,
    choices: [
      { label: 'Ask whether she enjoys having a garden to herself.', next: 'tuesday-ananya-personal-life', effects: [{ character: 'ananya', changes: { familiarity: 1 }, memory: 'Ananya spoke about the small routines she keeps for herself between work and family.', flag: 'ananya-personal-routine-talk' }] },
      { label: 'Offer to let her get back to the plants and the pencil case.', next: 'tuesday-ananya-bye' }
    ]
  },

  'tuesday-ananya-work-chat': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'TUESDAY',
    period: 'LATE MORNING',
    text: `“Interior design,” she says, shifting the parcel onto the low wall. “Though most people think that means choosing cushions and telling them which wall should be beige.” She laughs. “A client can show you a beautiful picture, but then you have to ask where the school bags go, whether the grandmother can reach the shelves, where the wet umbrellas dry, and who actually cooks.” She taps the parcel with her foot. “I like the problem-solving part. A room should make somebody’s ordinary Tuesday easier. If it only looks good in a photograph, I have not finished the job.” Her phone lights up again. She reads the preview, sighs at it theatrically, and turns it face down. “I am going to pretend I did not see that for another five minutes.”`,
    choices: [
      { label: 'Ask whether she has always thought about rooms that way.', next: 'tuesday-ananya-personal-life', effects: [{ character: 'ananya', changes: { respect: 1 }, memory: 'Candy asked Ananya about the thinking behind her work, not just its appearance.', flag: 'ananya-design-values-talk' }] },
      { label: 'Tell her you should let her have those five minutes.', next: 'tuesday-ananya-bye' }
    ]
  },

  'tuesday-ananya-personal-life': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'TUESDAY',
    period: 'LATE MORNING',
    text: `“I used to think I needed a completely free afternoon to do anything for myself,” she says. “Now I take ten minutes when I find them. Water the plants, finish a page of a book, sit outside with tea before somebody asks where the scissors went.” She looks towards the house as another muffled question comes from inside. “I love them. I also like being a person who can finish a cup of tea while it is still hot.” There is no complaint in her voice, only a small, amused truth. “My husband is away for work quite often, so the calendar gets interesting. We manage. Some days better than others.” She gathers the empty paper wrapping from the parcel. “Anyway, I have already used up more than five of my imaginary free minutes.”`,
    next: 'tuesday-ananya-bye'
  },

  'wednesday-meera-personal-work': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: `“When nobody is paying, I take pictures of things I might otherwise forget,” she says. “A half-painted wall. A bus stop after rain. Someone's old plant pot that has survived three moves.” She scrolls through a folder that is not arranged for a client. The photographs are not all technically perfect. One is slightly blurred; another catches a reflection that cuts the subject in half. “I keep telling myself I will organise these properly. Then I take another hundred.” She looks at the screen for a moment longer. “The paid work teaches me discipline. The personal work reminds me why I picked up a camera in the first place.”`,
    choices: [
      { label: 'Ask her to show you a photograph she keeps returning to.', next: 'wednesday-meera-path-walk', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'Meera shared a personal photograph outside her client work.', flag: 'meera-shared-personal-photo' }] },
      { label: 'Ask whether she ever prints her own photographs.', next: 'wednesday-meera-personal-photo' }
    ]
  },

  'wednesday-meera-personal-photo': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: `“I do, when I remember to,” she says. “A photograph on a screen is easy to forget. A print takes up space. You have to decide whether you really want it around.” She finds one of a rain-darkened wall with a tiny patch of sunlight near the bottom. “This one is from last month. Nothing important happened. I was waiting for a client and the light moved while I stood there.” She lets me look without explaining what I should see. “I like that it doesn't announce itself. You notice something different each time.” A cyclist passes, and she lowers the camera to let him through. “I should finish the paid set before I start collecting more walls.”`,
    choices: [
      { label: 'Tell her what caught your eye in the photograph.', next: 'wednesday-meera-path-walk', effects: [{ character: 'meera', changes: { chemistry: 1 }, memory: 'Candy shared his own reading of Meera’s personal photograph.' }] },
      { label: 'Wish her luck with the client set and leave her to it.', next: 'wednesday-meera-close' }
    ]
  },

  'wednesday-meera-path-walk': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    text: `We walk only as far as the bend where the path opens towards the watercourse. Meera keeps stopping, not to take a photograph every time, but to look. “People think the camera is the part that makes you notice things. Sometimes it is the other way around. You notice something and then wish you had brought the camera.” She points out a pale line where rain has run down a compound wall, a torn leaf caught in the railing and a small reflection trembling in a puddle. None of them becomes a grand subject. “I don't want to turn every walk into work,” she says. “But I also don't want to stop seeing.” She checks the time and finally raises the camera again. “This was a useful detour. I can be late by three minutes. Four would be unprofessional.”`,
    choices: [
      { label: 'Ask if she would like company on another walk sometime.', next: 'wednesday-meera-close-extra', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'Candy expressed interest in another unhurried photo walk.', flag: 'meera-photo-walk-interest' }] },
      { label: 'Thank her for showing you the path and head back.', next: 'wednesday-meera-close' }
    ]
  },

  'thursday-devika-boundaries': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: `She considers the question before answering. “I have to be deliberate about it. If I answer every message the moment it arrives, the work expands to fill the whole day.” She silences the phone and slips it into her bag. “People sometimes assume that because I work independently, I am available all the time. I am not. I try to keep a proper end to the working day, even if I do not always succeed.” A vendor calls to her from the next stall. She raises a finger to say she will be there in a moment. “That is one reason I like doing errands on foot. It gives me a little space between one obligation and the next.”`,
    choices: [
      { label: 'Say that having a clear boundary sounds sensible.', next: 'thursday-devika-personal', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy respected Devika’s effort to keep work and private time separate.', flag: 'devika-boundary-respected' }] },
      { label: 'Let her finish her errand without keeping her.', next: 'thursday-devika-close' }
    ]
  },

  'thursday-devika-personal': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    text: `“It is sensible in theory,” she says, with a dry smile. “In practice, there is always one more email that claims to be urgent.” She adjusts the strap of her bag. “I have become better at deciding which things genuinely need an answer today. It took longer than I expected.” For a moment she seems ready to say more, then chooses a simpler truth. “I like a quiet evening. A book, something decent to eat, and no one asking me to interpret a paragraph.” Her phone stays in her bag. “That is enough personal information for a Thursday morning, I think.” The line is delivered lightly, but the boundary is clear. I let it stand.`,
    next: 'thursday-devika-close'
  },

  'friday-call-home': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `The house is quieter after dinner. Ajji has gone to put away the last of the dishes, and Ajja is listening to the radio at a low volume. I sit near the window with my phone and scroll through the family chat. There are a few messages I have not answered, a photograph of something on the dining table and a reminder from Amma to call when I have time. I could send one message to everyone. Instead, I decide to call someone properly.`,
    choices: [
      { label: 'Call Nandini.', next: 'friday-call-nandini' },
      { label: 'Call Arjun.', next: 'friday-call-arjun' },
      { label: 'Call Amma.', next: 'friday-call-amma' },
      { label: 'Call Appa.', next: 'friday-call-appa' }
    ]
  },

  'friday-call-nandini': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `“Oh, look who remembered that phones can make calls.” Nandini sounds amused rather than annoyed. There is background noise on her end, followed by a door closing. She asks whether Ajji has already started feeding me as though I have returned from a month at sea. I tell her the food is good and that Ajja has been giving me updates about every road in town. “That sounds like him. Did he tell you the bakery closed? He told me three times.” She asks what the house feels like now that I am staying there rather than visiting. I say it is familiar, but the days are slower. “Good,” she says. “You always leave before you get used to the place.” She pauses, then asks me to send a photograph of the garden when it rains.`,
    choices: [
      { label: 'Promise to send her a picture when the rain comes.', next: 'saturday-morning' },
      { label: 'Tell her you will call again when you have more to report.', next: 'saturday-morning' }
    ]
  },

  'friday-call-arjun': {
    speaker: 'Arjun',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `Arjun answers after the second ring. “Everything working? Phone charged? Did you find the shop?” I tell him I managed to find the shop without needing a rescue team. “Good. I was going to send you a map, but then I remembered you have lived in a city before.” He asks whether Ajja is still arguing with the newspaper and whether the old veranda chair is still making that noise. I say both are exactly as expected. His laugh comes through clearly. He tells me he has been busy and asks whether I am getting enough time to myself. It is a practical question, but he waits for the answer instead of immediately changing the subject.`,
    choices: [
      { label: 'Tell him you are settling in and enjoying the slower pace.', next: 'saturday-morning' },
      { label: 'Ask what he has been busy with lately.', next: 'saturday-morning' }
    ]
  },

  'friday-call-amma': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `“Finally. I was going to call you tomorrow.” Amma asks whether the journey was tiring, whether the room is comfortable and whether Ajji is making me eat on time. I answer each question, then ask how things are at home. She tells me about a small household problem that has already been solved, a delivery that arrived late and something Nandini said that made everyone laugh. Nothing important, but I can picture the kitchen while she talks. Before ending the call, she asks whether I have had a chance to go outside and see the neighbourhood. “Don't spend the whole week inside. You came all this way.”`,
    choices: [
      { label: 'Tell her you have started getting to know the neighbours.', next: 'saturday-morning' },
      { label: 'Tell her you are taking the week slowly.', next: 'saturday-morning' }
    ]
  },

  'friday-call-appa': {
    speaker: 'Raghav',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `Appa answers from somewhere quiet. He asks whether I have settled in and whether the house needs anything repaired. I tell him Ajja seems to have a list already. “That is not surprising,” he says. He asks about the road, the journey and whether I have been able to rest. The conversation is not especially long. He has work in the morning, and I can hear him checking something on his desk. Before we hang up, he says to give his regards to Ajja and Ajji. Then, after a brief pause, he adds, “And enjoy being there. Don't turn the whole week into a list of things to finish.”`,
    choices: [
      { label: 'Tell him you will try to enjoy the time instead of rushing.', next: 'saturday-morning' },
      { label: 'Ask him to call Ajja himself when he has time.', next: 'saturday-morning' }
    ]
  },

  'saturday-ananya-personal': {
    speaker: 'Ananya',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: `Ananya checks the labels, then steps back to see how the row of pots looks together. “I know this is a small thing, but I like when a place starts looking cared for without looking arranged for a photograph.” She notices a message from home and smiles. “The children will come later and immediately ask why the plants are not in the exact order they imagined.” She puts the phone away. “I should probably let them rearrange one pot. It is their neighbourhood too.” She says it with the ease of someone who has learned that a plan is only a suggestion once the family gets involved.`,
    choices: [
      { label: 'Ask which plant she would let them choose.', next: 'saturday-team' },
      { label: 'Tell her the place already looks more welcoming.', next: 'saturday-team' }
    ]
  },

  'saturday-meera-personal': {
    speaker: 'Meera',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: `Meera lowers the camera and checks the last frame. “I am trying not to photograph only the finished result. The useful part is usually the middle: someone carrying a bucket, a person changing their mind about where a plant should go, the moment everyone realises the soil is heavier than expected.” She shows me a frame where two residents are laughing over a crooked row of pots. “That is the picture I want to keep. Not because it is perfect. Because it is true.” She slips the camera strap back over her shoulder and joins the others.`,
    choices: [
      { label: 'Tell her the candid frame feels more alive.', next: 'saturday-team' },
      { label: 'Ask whether she plans to print a small set for the residents.', next: 'saturday-team' }
    ]
  },

  'saturday-devika-personal': {
    speaker: 'Devika',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: `Devika checks the names once more and draws a neat line beneath the last entry. “I prefer lists that tell people what happens next. A sign-up sheet should not become a puzzle.” She hands the page to another resident, then finally puts her pen away. “I have done enough organising for one morning.” There is a trace of amusement in her expression. “I am going to buy something from the tea stall and spend five minutes not being responsible for anybody's handwriting.” She says goodbye to the group without waiting for a response, already heading towards the shade.`,
    choices: [
      { label: 'Wish her a peaceful five minutes.', next: 'saturday-team' },
      { label: 'Offer to return the pen and papers for her.', next: 'saturday-team' }
    ]
  }
};
