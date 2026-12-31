import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'isha-shetty', changes, memory, flag }];
}

function continuation(response: string, effects: CharacterArcEvent['choices'][number]['effects'] = []) {
  return [{ label: 'Continue', response, effects }];
}

/**
 * Early Chapter Two screenplay scenes that need their own scheduled runtime
 * beats. These are linear continuations, not additional player-facing choices.
 */
export function getChapterTwoEarlyMainlineEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week = 1,
  relationships: Record<string, RelationshipStats> = {}
): CharacterArcEvent | null {
  if (week !== 2 && week !== 3) return null;














  if (week === 2 && day === 'THURSDAY' && period === 'MORNING' && locationId === 'market' && !has(flags, 'c2-51-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-ananya')
      ? ''
      : 'Ananya glances up. “You must be Srinivasa uncle’s grandson. I’m Ananya. We have crossed paths, but I do not think we have actually spoken.” I introduce myself.';
    const introductionEffects: CharacterArcEvent['choices'][number]['effects'] = has(flags, 'met-ananya')
      ? []
      : [{
          character: 'ananya',
          changes: { familiarity: 1, respect: 1 },
          memory: 'Candy met Ananya at the morning market and heard how she tests a client’s room request against the way people actually use the space.',
          flag: 'met-ananya'
        }];
    return {
      id: 'c2-51-ananya-market-brief',
      character: 'ananya',
      speaker: 'Narration',
      title: 'The sample in the daylight',
      locationId: 'market',
      completeFlag: 'c2-51-complete',
      requiresCharacterPresence: true,
      text: [
        opening,
        "I notice Ananya near the edge of the market, standing just beyond the shade of a fabric awning. A cloth shopping bag hangs from one hand; in the other she holds a flat envelope with two sample cards resting on top.",
        "She holds one card against the daylight, then moves it beneath the awning.",
        "“Ayyo, this is a ridiculous place to compare these.”",
        "She says it is also the best light she has had all morning. The warmer sample looks pale in the sun and richer in the shade. The cooler one appears crisp against the white envelope, but makes the wooden cabinet in her phone photograph look darker.",
        "I ask what she is choosing.",
        "The client wants a room to feel quieter. Several people use it at different times: one reads there, another takes calls, and the family sits together in the evening. They first asked for a new colour scheme, but Ananya realised that the room's noise was not only visual. People cross through the middle whenever someone needs to reach the window.",
        "“They asked me to make it calmer. I could give them a softer colour and still leave the room annoying to use.”",
        "She says the samples matter, but they cannot settle the brief by themselves. The client likes the warmer one in a photograph. Ananya wants to understand what they like about it before deciding whether that warmth belongs on the walls, in the lighting or somewhere else.",
        "“A sample card is a question. It isn't the answer.”",
        "She has asked to see the room when it feels most crowded. She wants to observe where people sit, when they move, and whether anyone has to shift furniture before using the space. The client had suggested replacing a table because it looked too large. On an earlier visit, Ananya noticed that the chairs were pushed close to the wall; pulling them out sent them into the walking route. Moving the chairs might solve more than buying a smaller table.",
        "“I don't want to sell someone a new table when moving the old one might be enough.”",
        "A vendor calls to ask whether she wants another bag. Ananya folds the samples into their sleeves and buys a small amount of vegetables. She thanks him and steps aside for the next customer.",
        "She tells me the client initially described the room as \"too busy\". That phrase could mean too many colours, too many objects, too much movement or simply that nobody has a comfortable place to sit. Ananya had sent a few questions before choosing any materials. The answers changed the direction of the work.",
        "The client had assumed the table was the problem because it was the largest object in the room. But when Ananya asked which part of the day felt most difficult, the answer was the evening, when two people wanted to talk and another needed to pass through to the window. The table was not necessarily too large. Its position and the chair route were making the room feel crowded.",
        "“If I replace the table, I might spend their money and leave the actual problem where it was.”",
        "She says the next visit will be about testing the room's use before recommending a purchase. She can bring the warmer sample and a second lighting reference, but she wants to see the room at the hour the family described. A colour that feels calm in the morning may look dull beneath the evening light. A chair that appears small in a photograph may still block the route when someone pulls it out.",
        "I ask whether clients usually know how to explain what they want.",
        "“Sometimes. Sometimes they know exactly what bothers them but use the wrong word for it. That's not their fault. It's my job to ask enough questions before I start solving the wrong problem.”",
        "She tells me about a client who asked for a \"minimal\" room but later explained that they did not want to lose the objects they had collected over years. They wanted less visual clutter, not an empty room. Ananya had to understand what mattered to them before deciding what could move.",
        "She says that is why she keeps asking people to show her how they use a room. A design can look elegant and still make someone feel they have to ask permission to sit down, move a chair or leave a book where they can find it.",
        "“The room belongs to the people living in it. I'm there to make it work better for them, not make them live inside my photograph.”",
        "She puts the sample cards away. The warmer one remains a possibility, not a decision. She will compare them in the actual room and explain the trade-off before recommending anything.",
        "Her phone lights up with a reminder for the next call. She checks it, then slips the envelope into her bag. The market is busy around us, and she has not turned the conversation into a client consultation. She has simply let me see how she thinks when a brief sounds simple but the answer may be somewhere else.",
        "“You ask more questions than you give answers.”",
        "“That's usually cheaper for the client.”",
        "She smiles and slips the samples into the side pocket of her bag, separate from the vegetables. The room remains unchanged for now; she has a clearer question for the next visit, not a decision she needs to make in the market.",
        "She checks the time and looks at the shopping bag.",
        "“I have to get these home before I forget what I bought. Then I have a client call. A glamorous life.”",
        "She says it with a smile, not as a complaint. Her work and household routine are travelling together this morning, and neither needs to become Candy's responsibility.",
        "Before leaving, she asks whether I have started noticing how people arrange the rooms and spaces they use. I say I am beginning to notice that the same place can feel different depending on what someone is trying to do.",
        "“That's a good place to start. Just don't assume you know the answer because you've noticed one thing.”",
        "She heads towards the lane with the groceries and the envelope held separately. The client will decide what belongs in the room. Ananya's work is to make sure the choice responds to how the room is actually lived in."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Ananya keeps the client’s decision with the client. Her work is to understand the room before recommending what belongs in it.', introductionEffects)
    };
  }







  if (week === 3 && day === 'WEDNESDAY' && period === 'AFTERNOON' && locationId === 'lake' && !has(flags, 'c2-55-complete') && !has(flags, 'chapter-two-complete')) {
    return {
      id: 'c2-55-ajjas-lake-walk',
      character: 'ajja',
      speaker: 'Srinivasa',
      title: 'The walk that can turn back early',
      locationId: 'lake',
      completeFlag: 'c2-55-complete',
      requiresCharacterPresence: true,
      advancesTime: false,
      text: [
        "Ajja is already near the gate when I come out. He has his walking shoes on and a folded handkerchief tucked into one pocket.",
        "**AJJA:** I'm going as far as the lake. You can come if you feel like it.",
        "He says it as an invitation, not a plan he expects me to accept. I fall into step beside him.",
        "The road is still quiet. A scooter passes near the junction, and someone is sweeping the front of a shop. Ajja walks at a steady pace without checking whether I am behind him.",
        "When we reach the lake path, the water is pale under the afternoon light. A few people are already walking. One man stands near the railing with a paper cup. Two women pass in the opposite direction, talking about something that happened at a school. A cyclist slows near the bend and rings the bell once before passing.",
        "Ajja nods to one of the walkers. The man nods back but does not stop.",
        "**CANDY:** Do you know him?",
        "**AJJA:** I've seen him here for years. I know his face. I don't know what he does for a living.",
        "They sometimes exchange a few words, usually about the weather or the path. That is enough for Ajja; recognising someone does not mean either person owes the other a conversation.",
        "We continue along the water. Ajja points out a section where the path becomes uneven after heavy rain. He usually steps around it, but he does not know whether it has been repaired recently.",
        "**AJJA:** I come here to walk. If I notice something, I can mention it to the right person. I don't need to turn every walk into an inspection.",
        "I ask whether he comes here every day. He says he usually walks on Monday, Wednesday and Friday, with Sunday when the week allows. If he slept badly, the weather is unpleasant or something else needs doing, he stays home or changes the day.",
        "When he first retired, he kept leaving the house at the same hour he used to. The walk was quieter then, and he would come home before the shops had properly opened. After a while he shifted it later. He liked seeing the lake in the afternoon, and there was no reason to keep following a workday clock once work had stopped.",
        "**AJJA:** Took me a while to stop checking the time as if somebody was waiting for me.",
        "He says it with a small shrug, then slows near a bench. A woman is sitting there with a small bag on her lap. Ajja waits until she looks up before asking whether the other end is free.",
        "She says it is. He sits down, leaving a comfortable space between them. I remain standing for a moment, then sit on the low wall nearby.",
        "The woman recognises Ajja and asks whether he has been walking less. He says he has been walking the same amount, but she may have changed her timing. She laughs and says she has been coming later because the mornings have been cooler.",
        "They exchange a few ordinary remarks. She asks whether his grandson is visiting. Ajja says I am staying with them for a longer stretch this time. She looks at me and says I have grown since the last time she saw me. I do not know whether she remembers me or is simply being polite.",
        "**WOMAN:** Did you used to come here with him?",
        "I say I remember the water and the walk more clearly than the people. She says that is fair; the path looks different when you are small. She started coming regularly after her work hours changed. Some weeks she comes often; other weeks she misses several days.",
        "Ajja lets the conversation settle without trying to keep it going. The woman checks her phone, puts it away and stands. She says she might see him later in the week. Ajja says perhaps and wishes her a good afternoon. She continues along the path.",
        "When she has gone, I ask Ajja whether they know each other well.",
        "**AJJA:** We've spoken here for years. Sometimes she comes earlier, sometimes later. I know her face and the kind of weather she complains about. That's about it.",
        "He smiles. There are a few people he recognises along the path. Some stop for a conversation; others only nod. He does not seem disappointed when a familiar person is absent. Today, he had not expected to meet anyone in particular.",
        "I ask whether he would miss the conversations if they stopped meeting.",
        "**AJJA:** Yes, probably. I would wonder where they had gone. But I wouldn't go looking for them.",
        "He says the woman has her own work and family, and he has his own day. They happen to use the same path. If they meet, they talk; if they do not, there is still the water and the walk.",
        "He adjusts the handkerchief in his pocket and looks back towards the lake. A person turns back, a cyclist slows, someone pauses to tie a shoe and then continues. Ajja watches for a moment, then stands when he is ready.",
        "We reach the point where the path curves back towards the road. Ajja asks whether I want to continue to the far end or turn back. We walk a little farther, then stop near the railing. A bird moves across the water and disappears behind the reeds. Ajja does not try to identify it. He says he used to know more of the local birds, but he has forgotten a few names.",
        "We stand for a few minutes, then turn back without making the extra distance feel like an achievement. On the way home, Ajja asks whether I liked the walk. I say it was quieter than I expected.",
        "**AJJA:** It depends on the hour. Some days there are more people. Some days you hardly see anyone.",
        "He likes being able to come here without arranging to meet someone. If he sees a familiar face, he says hello. If nobody is around, the walk is still worth doing.",
        "I ask whether he ever gets bored of the same route.",
        "**AJJA:** Sometimes. Then I take the other side. I don't need to invent a new life every Wednesday.",
        "He says the lake is not a place he has to show me. It is simply somewhere he goes. If I want to come again, I can. If I prefer another part of town, that is fine too.",
        "When we reach the gate, he checks the time and says he will read the newspaper before dinner. I have seen a small part of his routine, and he has let me join it without turning it into a special occasion."
      ].join('\n\n'),
      choices: continuation('Ajja says the walk can stay an ordinary part of his week. I can join him another time if I want to.', [])
    };
  }
  if (week === 2 && day === 'TUESDAY' && period === 'EVENING' && locationId === 'provision' && !has(flags, 'c2-56-complete') && !has(flags, 'chapter-two-complete')) {
    const discoveryEffects: CharacterArcEvent['choices'][number]['effects'] =
      has(flags, 'visited-provision') ? [] : [{ flag: 'visited-provision' }];
    return {
      id: 'c2-56-ravi-remembers-the-house',
      character: 'candy',
      speaker: 'Narration',
      title: 'Ravi uncle remembers the house',
      locationId: 'provision',
      completeFlag: 'c2-56-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        "The store is bright under its tube lights. A ceiling fan hums above the biscuit jars, and a small radio plays behind the counter. The shelves are close together, with packets of rice and lentils stacked near the back and household essentials arranged beside the counter.",
        "Ravi looks up when I enter.",
        "**RAVI:** Ah. You're Saraswathi aunty's grandson, aren't you?",
        "I stop for a moment. He smiles as if he has already decided that I am.",
        "**RAVI:** I thought so. You used to come here with your grandparents. Smaller than the counter, I think.",
        "I say I remember the store, but not every visit.",
        "**RAVI:** That's all right. You were here for the biscuits. I was the person asking your grandfather whether he needed anything else.",
        "He does not seem offended that I cannot place him immediately. He asks how Ajja and Ajji are doing. I tell him they are well, and that I am staying with them for a longer stretch this time.",
        "**RAVI:** Good. They like having someone around. Your grandfather still walks past in the mornings?",
        "I say he does. Ravi nods. Sometimes Ajja buys something small; sometimes he only waves from the road. Ravi seems content with either.",
        "He asks whether I need anything. I look at the shelves. I came in because I wanted to see the store properly, but now that I am here I realise I do not have a particular item in mind.",
        "**CANDY:** Has the store changed much?",
        "**RAVI:** Enough that you won't find everything where you remember it. Not that you were old enough to remember the shelves.",
        "He points towards the back. The rice and flour used to be on the other side. He moved them after changing the counter layout. The biscuit jars are still near the front because children can see them, though he says he has learned not to keep the expensive packets on the lowest shelf.",
        "**RAVI:** People get used to a place. If I move everything at once, they'll spend a week asking where their usual things have gone.",
        "A customer enters and asks for a particular packet. Ravi reaches towards its usual shelf, then notices the space is empty. He checks the stock list and says the delivery should arrive tomorrow. The customer asks whether another brand is similar.",
        "Ravi takes down two packets and explains the difference: one is cheaper but has a slightly different texture; the other is closer to the familiar brand but costs a little more. He does not steer the customer towards the expensive one. The customer chooses the smaller packet of the familiar brand and leaves.",
        "Ravi puts the other packet back.",
        "**RAVI:** If I don't have what someone came for, I should say so. Making them buy something they don't want only means they won't trust me next time.",
        "I ask whether he remembers every customer.",
        "**RAVI:** Every name? No. Sometimes I remember what they usually buy. Sometimes I remember a face. Sometimes I only remember that someone asked me to keep a thing aside and I must check whether I actually did.",
        "He says he remembers my grandparents because they have been coming to the store for years. He remembers me as a child only in pieces: a small figure near the counter, a question about biscuits, and a habit of looking at the shelves while the adults talked.",
        "**RAVI:** You don't have to remember me. I remember the house. That's enough to start.",
        "The sentence is casual. He turns to straighten a stack of packets, leaving me room to decide whether to continue the conversation.",
        "I admit that I remember the jars and the fan more clearly than the store itself. Ravi laughs and says the fan has been there longer than most of the shelves. He tells me which counter used to stand near the entrance, then asks whether I want to look around.",
        "I ask what Ajja and Ajji usually buy. Ravi says he will not list their shopping for me. Ajji prefers checking produce herself at the market; the store is for the things that keep. He says that is how many households shop, each with their own habits.",
        "I ask whether the neighbourhood has changed. Ravi says some families have moved, some children have grown up and some shops have changed hands. The lane is still familiar, but the people using it are not frozen in the same year. He notices the changes most when an old customer brings a younger family member.",
        "**RAVI:** The shop stays in one place. The people don't.",
        "He glances towards the entrance as another customer passes outside, then returns to the small stack he was arranging. He does not ask me to stay or find another reason to keep talking.",
        "I ask whether he remembers what my grandparents usually buy because they have been regular customers for so long.",
        "**RAVI:** I remember the broad things. I don't keep a list of their lives.",
        "He says Ajji knows what she needs and will ask if she wants something kept aside. Ajja sometimes comes in for one item and leaves with another because he noticed it near the counter. Ravi can recognise their habits without assuming he has a right to know their plans.",
        "He tells me that when a familiar customer comes in with someone younger, he sometimes remembers the child before the adult remembers him. That can be a pleasant way to begin a conversation, but he tries not to make the person feel they owe him a memory.",
        "**RAVI:** People change. A child who came for biscuits is not still that child. I can say I remember the family. I can't tell someone who they were.",
        "I look at the jars near the counter. I remember them because they were at my eye level when I was small. Now they are lower than my shoulder. The store has not changed its shelves to preserve my memory; I have simply grown past the height from which I used to see them.",
        "Ravi notices where I am looking.",
        "**RAVI:** You used to stand there and decide for a long time.",
        "**CANDY:** I was choosing carefully.",
        "**RAVI:** You were choosing between two packets that cost almost the same.",
        "He laughs, and I do too. I do not remember the choice, but I can imagine the seriousness of it. Ravi does not insist that I should remember. He has given me a small picture of the old visits without claiming that we were close.",
        "The customer leaves with the other items. Ravi returns to the counter and straightens the stock list. He says the shop has to keep changing with the people who use it, but not so quickly that everyone loses the place they know. He has moved the shelves, changed the counter and learned to order differently. The fan still turns above us.",
        "**RAVI:** Some things stay because they work. Some stay because people like seeing them there. You have to know which is which.",
        "I look around once more. The jars, the narrow aisle and the fan are familiar in a way that does not require me to remember every visit. I can begin again from here, as an adult who knows the shop is part of the neighbourhood, not as a child expected to recognise everything.",
        "Ravi folds the stock list and puts it beneath the counter. He does not ask whether I will come back tomorrow. The store will be open when it is open, and I can return when I have a reason.",
        "I leave without buying anything. Ravi simply says to come by whenever I need something.",
        "**RAVI:** Tell your Ajji I said hello. And tell your Ajja the fan still works.",
        "I say I will. Outside, the lane looks the same as it did when I entered, but I know one more person who belongs to its ordinary rhythm.",
      ].join('\n\n'),
      choices: continuation('Ravi remembers Candy through his long familiarity with the grandparents. The visit records the established provision store without creating an errand, purchase or household shopping duty.', discoveryEffects)
    };
  }

  if (week === 2 && day === 'SUNDAY' && period === 'AFTERNOON' && locationId === 'bakery' && !has(flags, 'c2-54-complete') && !has(flags, 'chapter-two-complete')) {
    const kavyaKnown = has(flags, 'bakery-talked-to-kavya');
    const opening = kavyaKnown ? '' : "**KAVYA:** I'm Kavya, by the way. I run this bakery.";
    const discoveryEffects: CharacterArcEvent['choices'][number]['effects'] = [
      ...(!has(flags, 'visited-bakery') ? [{ flag: 'visited-bakery' }] : []),
      ...(!kavyaKnown ? [{ flag: 'bakery-talked-to-kavya' }] : [])
    ];
    return {
      id: 'c2-54-kavya-bakery-afternoon',
      character: 'candy',
      speaker: 'Narration',
      title: "The last tray isn't the last batch",
      locationId: 'bakery',
      completeFlag: 'c2-54-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        "The bakery is warm near the ovens and cooler by the front window. A tray of small buns sits behind the glass. There are only a few left, and Kavya has placed a small card beside them rather than taking the tray away.",
        "She is writing in a pad when I step inside.",
        "**KAVYA:** If you're looking at the buns, there are still a few. If you're looking at the empty space beside them, that's tomorrow's problem.",
        opening,
        "She says it with a quick smile. I ask whether she is making another batch.",
        "**KAVYA:** I haven't decided. The morning was busy. The afternoon is quieter, but not finished.",
        "A customer near the door asks whether there will be more buns later. Kavya says she might make a smaller batch, but she cannot promise until she has checked how much time the dough needs and what else is left to prepare. The customer says she may come back if there are any, then leaves without asking Kavya to hold one.",
        "Kavya watches the door close, then looks at the tray again.",
        "**KAVYA:** That's one person who might come back. It's useful to know, but it isn't the same as knowing how many people will want them.",
        "She turns the pad around. It has a few short notes: what she baked in the morning, what sold, what remains and which items people asked about. It is not a complicated ledger. She keeps it because the tray in front of her can look almost empty while the notes remind her how quickly the morning moved.",
        "She says the morning crowd is different from the afternoon crowd. Some people want something they can eat while walking. Others come after lunch and buy a small packet to take home. The same item can sell quickly one day and sit untouched the next.",
        "**KAVYA:** I used to think a popular item would always be popular at the same hour. It doesn't work like that.",
        "**CANDY:** You could just make a lot. People will buy them.",
        "**KAVYA:** Maybe. Or I'll be eating buns for two days and pretending that's a business plan.",
        "She checks the time needed for another batch against the remaining work. The dough needs time, and she does not want to prepare more than she can sell while it is fresh. A full second tray would be a guess made too early. A smaller one would leave room for the customer who asked without turning that single question into a guarantee.",
        "A customer comes in and asks whether the coconut biscuits are fresh. Kavya says they were made that morning. The customer buys a small packet and leaves. Kavya makes a note, then looks at me.",
        "**KAVYA:** Are you taking something home, or just checking what survived the morning?",
        "I say I should take something for the house. She points to the coconut biscuits. They came out later than the buns, so they are the freshest item on the counter. I ask whether there will be more tomorrow. She says probably, but she will decide after checking what is left at closing. She packs a small packet without insisting that I buy more.",
        "By then, she has settled on a smaller second batch of buns. The people who asked may return, and there is still enough afternoon for a short bake. She writes the quantity on the pad.",
        "**KAVYA:** A smaller batch gives me room to be wrong without throwing away half the work.",
        "She says the decision is not only about money. She dislikes wasting ingredients and time. If she makes too little, someone may miss out; if she makes too much, the food is no longer at its best the next day. There is no perfect number, so she adjusts the next batch to what she has actually seen.",
        "I ask whether she enjoys the busy mornings more than the quiet afternoons.",
        "**KAVYA:** They're different. In the morning, I move quickly. In the afternoon, I can finish one thing properly before the next person comes in.",
        "She turns the small card beside the tray so it faces the entrance again. The remaining buns are still available, but nobody has been promised another batch. She moves the tray away from the front display so she can clear the counter and prepare the dough.",
        "Before I leave, she asks whether the biscuits are for me or for the house. I say they are for the house, and she wraps them so they do not get crushed. The next customer arrives before I reach the door. Kavya turns to them with the same quick attention she gave me. The bakery continues, and the next batch is her decision to make.",
        "A little later, the customer who asked about the buns returns. She looks at the tray and notices that the remaining pieces have been moved away from the front.",
        "**CUSTOMER:** I thought you might have made another batch.",
        "**KAVYA:** I have started one. It won't be ready immediately.",
        "The customer glances at the small card, then asks whether Kavya can keep two aside when they are done. Kavya looks towards the oven and checks the time written in her pad.",
        "**KAVYA:** I can tell you when they're ready if you're still here. I can't promise to hold them until evening.",
        "The customer considers this, then says she may come back after finishing an errand. Kavya nods. She has not refused the request; she has explained what she can realistically offer. When the customer leaves again, Kavya writes a small mark beside the batch note. It is a reminder of interest, not a guaranteed sale.",
        "I ask whether she could have promised to keep the buns aside.",
        "**KAVYA:** I could say the words. Then I'd have to remember who asked, how many, when they're coming and whether the batch is ready. If I promise too much, I spend the afternoon managing promises instead of baking.",
        "She checks the dough. It has begun to rise, but it needs more time. She does not press it down or rush the next step because a customer may return. The batch has its own timing, and the oven has other work to do before it can take the buns.",
        "I ask whether she ever gets the quantity exactly right.",
        "**KAVYA:** No. If I get it right every day, I'll start believing I can predict people. That's when I'll make a ridiculous amount.",
        "The first tray has cooled enough to move. Kavya breaks one bun open, checks the centre and sets it on a small plate.",
        "**KAVYA:** This one is right. The next batch might need a little less time because the oven is holding heat.",
        "**CANDY:** You check every batch like that?",
        "**KAVYA:** Not every piece. I check enough to know whether the oven is behaving the way I expected.",
        "She says the written recipe gives her a starting point, but the room temperature, the dough and the oven do not behave exactly the same every day. If she follows the timer without looking, she can get a tray that is technically finished but not the texture she wanted. She has learned to notice the smell before the colour gets too dark, and to check the centre rather than trusting the surface.",
        "**KAVYA:** A recipe helps me repeat something. It doesn't do the looking for me.",
        "She writes a short note beside the batch time: *check centre before the last minute*. It is not a new recipe or a special item. It is a reminder about what this oven has done today. The next batch can use the same ingredients and still need a slightly different finish.",
        "I ask whether customers notice the difference.",
        "**KAVYA:** Some do. Some only know they like it. That's enough. I don't need to explain the oven to everyone who buys a biscuit.",
        "She puts the checked bun aside for herself and wipes the small plate. The work returns to its ordinary pace. She has made one adjustment because she saw something, not because a customer demanded a different product.",
        "The light outside changes before I reach the door. A thin grey band moves across the window, then the first heavy drops strike the awning. The sound grows quickly, turning the street into a soft blur of water and moving leaves. Kavya glances towards the entrance and shifts the tray farther from the open side of the counter. She does it without rushing; the rain is sudden, but she has seen this kind of afternoon before.",
        "**KAVYA:** There it is. The sky waited until I started the next batch.",
        "She checks that the front mat is not curling up where water is blowing in. The walkway remains clear, and she moves one small display card away from the edge so it will not get damp. Outside, a scooter slows near the bakery and continues when the rider sees the rain has become heavier. Someone under the awning folds an umbrella that has turned inside out, gives it a small shake and waits for the road to ease.",
        "The air inside changes. The warmth near the oven is still there, but the open door brings in the smell of wet dust and leaves. Kavya checks the dough again. It has risen, but the surface feels softer than it did earlier.",
        "**CANDY:** Does the rain change the batch?",
        "**KAVYA:** The rain doesn't change the recipe. The air can change how the dough behaves. I watch it, then decide whether it needs more time.",
        "She presses one fingertip lightly into the dough and watches how quickly the mark settles. **KAVYA:** If I keep changing the recipe every time the weather changes, I'll never know what actually helped. First I check what the dough is doing. Then I change one thing if I need to.",
        "She leaves the tray where it is and closes the oven door. The rain is loud enough that the customer outside has to lean closer when asking whether the buns are ready. Kavya tells her they need a little longer. The customer says she can wait under the awning for a few minutes, then asks whether she should come back later.",
        "**KAVYA:** You can wait if you like. I won't ask you to stay. I'll tell you when they're ready, but I can't promise the rain will stop before then.",
        "The customer nods and returns to the shelter. Kavya does not keep looking at the door to see whether she is still there. She checks the oven, wipes a small patch of water from the counter and finishes the task she had already started.",
        "I ask whether the rain usually brings more people into the bakery.",
        "**KAVYA:** Sometimes. Some people come in because they were already nearby. Others wait until it passes. One shower isn't a forecast.",
        "A few minutes later, the customer under the awning checks the road and decides to leave before the rain becomes heavier again. She waves through the glass. Kavya raises a hand in reply, then returns to the oven. The batch is still rising. Nobody has been disappointed by a promise she never made.",
        "The shower eases as quickly as it arrived. Water runs along the edge of the road, carrying a few leaves towards the drain. Kavya waits until the entrance is no longer being sprayed before moving the tray back to its usual place. She checks the dough once more and decides it needs a little longer. The decision is small, but it belongs to what she can see now, not to what she expected when the afternoon began.",
        "I take the packet of biscuits and move towards the door. Behind me, Kavya sets the next tray in place and checks the timer. The bakery's rhythm is made of decisions that look small from the counter: what to bake, when to stop, what to promise and what to leave open. She is not trying to make every customer happy in advance. She is trying to make good food without pretending she can know exactly what the day will bring.",
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Kavya keeps the batch decision with herself. The visit records the bakery and the conversation without creating a purchase obligation or a job for Candy.', discoveryEffects)
    };
  }

  if (week === 2 && day === 'SUNDAY' && period === 'EVENING' && locationId === 'lake' && !has(flags, 'c2-67-complete') && !has(flags, 'chapter-two-complete')) {
    return {
      id: 'c2-67-lake-lights-evening',
      character: 'ajja',
      speaker: 'Narration',
      title: 'A lake full of small lights',
      locationId: 'lake',
      completeFlag: 'c2-67-complete',
      requiresCharacterPresence: true,
      advancesTime: false,
      text: [
        "The road to the lake is busier than it was when Ajja and I walked here earlier in the week. People are arriving in small groups, some carrying folded mats and others with food containers tucked into cloth bags. The lamps are already being placed along the path, set back from the water so that the light reaches the ground without shining directly across the lake.",
        "Ajji walks beside me, keeping her pace steady. Ajja has brought a light shawl over one shoulder, though the evening is still warm.",
        "**AJJI:** You said it would be a short walk.",
        "**AJJA:** It is a short walk.",
        "**AJJI:** You said that before the last turn too.",
        "He smiles and keeps going. I stay beside Ajji as the path opens towards the water.",
        "The lake looks different under the lamps. The surface is dark where the trees cover it, then catches a broken line of light where the water is open. A few food stalls have been set up near the wider part of the path. Someone is playing soft music through a small speaker, quiet enough that people can talk without raising their voices.",
        "There is no stage announcement telling everyone where to stand. The organisers have left the walking path open and placed the lamps away from the water. Families spread out along the grass, while other people remain near the food stalls or walk slowly around the edge.",
        "Ajja pauses near the railing. He looks at the lights for a while without saying anything.",
        "**CANDY:** Is this the same route you take on your usual walk?",
        "**AJJA:** Mostly. Today there are more people, so I take the wider side.",
        "He points towards a gap between two groups. Someone carrying a tray passes through it, and the people nearby move aside without being asked.",
        "**AJJA:** The path is the same. The way people use it changes.",
        "Ajji gives him a small look.",
        "**AJJI:** Don't start measuring the whole lake now.",
        "**AJJA:** I was only looking.",
        "**AJJI:** You can look after you've had something to eat.",
        "She has already noticed a stall selling warm snacks. We follow her towards it.",
        "The vendor is serving small portions in paper cups. Ajji asks what is fresh, listens to the answer and chooses something that can be shared. She hands me the first piece before taking one herself.",
        "**AJJI:** Try it while it's hot.",
        "The snack is crisp and lightly spiced. I tell her it is good, and she says that is why she bought it. Ajja takes one and says it would be better with tea. Ajji replies that he can have tea when they get home.",
        "A little farther along, a group of children are arranging small battery lamps on the grass. An adult asks them to keep the lights away from the water. They shift the lamps closer to the path, where they make a soft line between the trees and the open area. The children are satisfied with the new arrangement and return to deciding which lamp is brightest.",
        "**MEERA:** The water is doing most of the work tonight.",
        "**CANDY:** No camera?",
        "**MEERA:** I have it. I'm deciding whether I want to use it.",
        "She lifts the camera, checks the view, then lowers it again.",
        "**MEERA:** The lamps are easy to photograph. The people are harder. I don't want to turn someone's evening into the background of mine.",
        "She smiles, not disappointed. The moment does not need a photograph to count as something she noticed.",
        "The lake remains open around the gathering. Some people sit on the grass, some walk, and others stay near the stalls. A few lamps tremble when the breeze crosses the water. The music changes to a slower song, and a couple near the railing begins moving in time with it without making a performance of the moment.",
        "I stand beside Ajja and watch the reflections. The lights do not form a perfect line. They break where the water moves, then join again farther along. The lake is not brighter everywhere; it is simply easier to see certain parts of it.",
        "**AJJA:** You can come here on an ordinary evening too. It doesn't always need all this.",
        "**CANDY:** I know.",
        "**AJJA:** Good. Then you won't think the lake only belongs to a festival.",
        "He says it lightly and turns towards the path. Ajji is already a few steps ahead, checking whether there is somewhere to sit before they go back.",
        "We find a place near the edge of the grass. The lamps are bright enough to see the path, but not so bright that the water loses its darkness. Ajji settles beside me and takes the last piece of snack from the paper cup.",
        "**AJJI:** Next time we come, we should bring something from home.",
        "**AJJA:** Next time we can decide when there is a next time.",
        "She looks at him.",
        "**AJJI:** You always leave the planning until later.",
        "**AJJA:** It seems to work.",
        "Their exchange is familiar and easy. Neither is making a promise about another visit. They are simply enjoying the evening they have.",
        "I look around once more. The lake is full of small groups and separate conversations. Nobody needs to know everyone else to share the same place. The lamps will be taken away later, the stalls will close and the path will return to its ordinary quiet. For now, it is enough that people have come out to spend an evening near the water.",
        "We leave before the crowd begins to thin. Ajja takes the wider path back, and Ajji reminds him that the road is not going anywhere. He says he knows, but he keeps the slower pace."
      ].join('\n\n'),
      choices: continuation('The Lake Lights gathering remains a separate public activity. This story scene creates no festival task, purchase or festival-completion flag.', [])
    };
  }

  if (week === 3 && day === 'TUESDAY' && period === 'EVENING' && locationId === 'home' && !has(flags, 'c2-57-complete') && !has(flags, 'chapter-two-complete')) {
    const motivationCallback = has(flags, 'stay-motivation-grandparents')
      ? '**CANDY:** I wanted the ordinary time with Ajja and Ajji. I think that is what I am getting used to most—not having to wait for a special plan to sit with them. **AMMA:** That\'s the part I hoped you would have. The rest can happen around it.'
      : has(flags, 'stay-motivation-neighbourhood')
        ? '**CANDY:** I wanted to see what the neighbourhood is like now. I have started noticing that knowing a road and knowing the people who use it are two different things. **NANDINI:** That\'s a better discovery than a list of shops.'
        : has(flags, 'stay-motivation-rhythm')
          ? '**CANDY:** I wanted a few ordinary weeks without planning every day around the visit. I am still settling in, but the days are beginning to feel less like an itinerary. **AMMA:** Good. You don\'t have to make them prove anything.'
          : '';
    return {
      id: 'c2-57-family-call',
      character: 'candy',
      speaker: 'Narration',
      title: 'A call that is not a report',
      locationId: 'home',
      completeFlag: 'c2-57-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        "The house has settled into its evening rhythm. Ajji is finishing something in the kitchen, and Ajja has taken his newspaper to the veranda. My phone lights up with Amma's name.",
        "I answer from the sitting room. Nandini is already beside her on the video call, leaning into the edge of the frame.",
        "**NANDINI:** There he is. The temporary resident.",
        "**CANDY:** Temporary?",
        "**NANDINI:** You've been there just over a week. I need a more official title.",
        "Amma tells her not to start. She asks whether the call is coming through clearly and adjusts the phone so both of them fit on the screen. They are at home in Bengaluru. A half-folded cloth and a steel tumbler sit on the table beside them; the evening has not stopped just because they are calling.",
        "**AMMA:** We thought we'd call properly today. The short messages are useful, but they don't tell us much.",
        "She does not ask for a list of places Candy has visited or people he has met. She asks whether the longer stay is beginning to feel different from the usual short visit.",
        motivationCallback,
        "**AMMA:** When you came for a week, you were always looking at the calendar. This time you don't have to fit everything into two or three days.",
        "I say it is different, though I am still learning which parts of the day belong to which people. Some places are familiar from childhood. The way people use them now is not.",
        "Nandini asks whether the neighbourhood has changed or whether Candy is only noticing it because he has more time.",
        "**NANDINI:** Maybe both. You used to come home and say you went to the shop and then came back. Now you're learning which person is at the shop and when.",
        "**CANDY:** That sounds like a very detailed report.",
        "**NANDINI:** I'm trying to understand the research.",
        "Amma laughs and asks Nandini to let him answer in his own way. She says the point of the stay was never to collect experiences or prove that he could become part of a place. His grandparents wanted more time with him, and he wanted to stay long enough to find out what ordinary days there felt like. The reason he chose before leaving home was one thing he hoped to find, not a promise to turn the visit into a project. Everything else could happen naturally.",
        "**AMMA:** If you have a good day, tell us. If you have an ordinary day, that's also a day. You don't need to make it sound interesting for us.",
        "I look towards the veranda. The doorway is open, and I can hear the newspaper move when Ajja turns a page.",
        "**CANDY:** It is mostly the same. I think I notice more of it now.",
        "**NANDINI:** Such as?",
        "**CANDY:** The times when everyone is doing something different. Ajji is in the kitchen, Ajja is outside with the paper, and nobody is waiting for the next plan.",
        "Nandini says that sounds like the part of a visit she usually misses. When she comes for a short stay, everyone tries to make time for her. There is always somewhere to go or something to do. By the time she settles into the house, it is nearly time to leave.",
        "**NANDINI:** I remember the veranda as the place where the day ended. I never thought about what everyone was doing before that.",
        "**AMMA:** Because you were usually asking when we were going out.",
        "**NANDINI:** I was young. I had priorities.",
        "**CANDY:** Apparently the newspaper was not one of them.",
        "Amma smiles. She says Ajja has always liked reading in the same place, but the rest of the house changes around him. Some evenings the kitchen is busy; other evenings Ajji finishes early and sits with him. A longer visit makes those differences easier to notice. Candy does not have to join every conversation or turn each quiet hour into an activity.",
        "**AMMA:** That's what I wanted you to have. Not a schedule. Just enough time that nobody has to stop being themselves because you're visiting.",
        "Nandini looks away from the screen for a moment. Someone has called to her from another room, but she answers that she is still on the call. She comes back into frame with the same half-smile.",
        "**NANDINI:** I think I understand it. When we visit, we become the event. When we stay longer, we become part of the ordinary day.",
        "**CANDY:** That sounds more official than temporary resident.",
        "**NANDINI:** Don't get promoted too quickly.",
        "Amma says she likes hearing about the small things, but she does not need a message every time something happens. The occasional ordinary update is enough.",
        "I ask what their week has been like. Amma says it was mostly ordinary. She finally finished a small task she had been postponing, then spent the rest of the afternoon doing something else instead of finding another task to replace it. Nandini says that is not the same as having a free afternoon.",
        "**AMMA:** It is if I decide it is.",
        "**NANDINI:** Fair.",
        "Nandini says she has been collecting ideas for her course but has not settled on one. She has stopped trying to make every idea useful before she has even explored it. Amma says that sounds sensible, then immediately asks whether she has written any of them down. Nandini says she has, but she is not showing the list on camera.",
        "**NANDINI:** It's a working list. It isn't ready for inspection.",
        "**CANDY:** I know that feeling.",
        "**NANDINI:** You are not allowed to inspect it either.",
        "The exchange is light, but I can hear that they have been talking about it without needing me to take part. Amma asks one question about the course, Nandini answers, then asks Amma whether she has finished the task she mentioned. Their conversation moves back and forth without either of them waiting for me to keep it going.",
        "Nandini shifts the phone and turns the camera towards the small table beside her. A notebook is open next to a page of course information. Several questions are written in the margin, each with a small tick or a line beside it.",
        "**NANDINI:** This is the course I'm looking at. I keep reading the same page and noticing a different thing I haven't checked.",
        "She turns the notebook so I can see the headings. She has separated what interests her from what she still needs to find out: how much time the lessons take, whether the material is available when she is free, and what she would be expected to finish before moving on. She has not written a decision at the bottom.",
        "**CANDY:** So what part is making you hesitate?",
        "Nandini taps the list. She says the subject interests her, but she does not want to choose it only because the description sounds impressive. She wants to know what the ordinary week would look like once the first burst of enthusiasm has passed.",
        "**NANDINI:** I keep imagining the version where I do everything on time. I should probably check whether the actual version of me has room for it.",
        "Amma laughs. She says that is a better question than asking whether Nandini can somehow make time appear. Nandini agrees. She has not enrolled yet, and she is not asking anyone to decide for her. She wants to compare the time commitment with the rest of her week before making a promise to herself.",
        "She adds one final question: whether she can look at a sample lesson before signing up. She has saved the course information and will check the sample and time commitment when she has a quiet hour.",
        "**AMMA:** That's sensible. You can be interested and still take a little time to decide.",
        "Amma says she went for her own evening walk earlier in the week and ended up talking with a neighbour longer than she expected. She had planned to return home quickly, but the conversation was pleasant and she let the evening run on. She says it felt good not to turn the walk into another task to complete.",
        "**NANDINI:** You always say you don't have time, and then you come back with a whole story.",
        "**AMMA:** I had time because I stopped trying to fit three other things into it.",
        "She smiles as she says it. She has not made a new routine or promised to meet the neighbour every evening. She simply enjoyed the walk and the conversation. Nandini asks what they talked about, and Amma begins explaining before remembering that the call is supposed to include me too. She asks whether I have anything else to tell them, but the question feels open rather than like a turn in an interview.",
        "I realise I have been listening more than speaking. Nobody seems to mind. The call is not an interview, and the silence between replies is not a problem to fill.",
        "Nandini asks whether I have found a place I would take them if they came to visit. I say I might choose the market or the lake, depending on the day. She says they can decide when they are there. She does not assume a date or ask me to organise the visit.",
        "Amma says they may come down later in the year if work and Nandini's plans allow. It is a possibility, not a promise. She does not ask me to reserve a weekend or make arrangements with the grandparents.",
        "**AMMA:** We'll see when it works. No need to plan the whole thing tonight.",
        "Nandini asks whether Ajja and Ajji are nearby. I say they are in the house. Amma asks me to tell them she called, and Nandini adds that she wants to hear about the lake walk when she visits. It is a simple message, not a new task.",
        "The call has lasted longer than the usual check-in, but it has not become a list of things I have done. Amma and Nandini have shared their own week, too.",
        "Before Amma ends the call, she asks whether I have been sleeping in the same room every night or moving between the spare room and the old room. I tell her I have mostly stayed in the room I was given. She asks whether the cupboard door still sticks.",
        "I say it does, but only if I pull it from the wrong side.",
        "**AMMA:** It always did that. Your Ajja said he would fix it, and then we learned which side to pull.",
        "Nandini laughs. She says that is how the house works: every object has one small instruction nobody wrote down. I tell her the fan in the back room has started making a sound, and she says that one is probably a family heirloom by now.",
        "**AMMA:** You can tell us if something feels different. You don't have to take charge of it.",
        "I say I know. The answer comes more quickly than I expect, and she notices.",
        "**AMMA:** I mean it. You're staying there, not taking over the house.",
        "Nandini says the same rule should apply to the course list. She is allowed to look at it without turning it into a promise, and I am allowed to spend a week somewhere without turning it into a project. Amma says that is not quite the same thing, but she agrees with the principle.",
        "I ask whether they miss having me around at home. The question comes out more plainly than I intended. Amma looks at the screen for a moment before answering.",
        "**AMMA:** Of course we do. The house is quieter in a different way. But missing you doesn't mean we want you to cut the stay short.",
        "Nandini says she misses having someone to send into the kitchen when she does not want to get up. I tell her she has Amma for that. Amma says she is not accepting the transfer.",
        "They laugh, and the moment becomes easier without being dismissed. Amma says she likes knowing I am somewhere familiar, with people who have their own routines and do not need me to entertain them. She wants me to enjoy the time rather than keep checking whether everyone at home is managing without me.",
        "**AMMA:** We'll be here when you come back. You don't have to keep proving you remember us while you're away.",
        "I look down at the phone. The call has not solved anything or made the distance disappear. It has made it possible to say that I miss them without treating the feeling as a reason to end the visit.",
        "I ask what they are having for dinner. Amma turns the camera briefly towards the kitchen. There is a covered bowl on the counter and a plate waiting beside it. She says she has not decided whether to finish what is already there or make something fresh. Nandini says that is not a decision; it is a negotiation with the refrigerator.",
        "I tell them Ajji is doing something in the kitchen too. Amma says to give her a greeting, then corrects herself and says not to interrupt if she is busy. I can tell her later.",
        "The call ends with no new plan. I put the phone down and listen to the house. Ajji is still in the kitchen. Ajja is on the veranda. The distance between the two homes remains, but it no longer feels like something I have to explain away. I can miss one place while being present in another."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('The call ends without a new plan, a status report or an optional family-call stage being completed.', [])
    };
  }

  if (week === 2 && day === 'TUESDAY' && period === 'AFTERNOON' && locationId === 'market' && !has(flags, 'c2-50-complete') && !has(flags, 'chapter-two-complete')) {
    const discoveryEffects: CharacterArcEvent['choices'][number]['effects'] = has(flags, 'visited-market')
      ? []
      : [{ flag: 'visited-market' }];
    return {
      id: 'c2-50-ajji-market-outing',
      character: 'ajji',
      speaker: 'Saraswathi',
      title: 'The list Ajji already knows',
      locationId: 'market',
      completeFlag: 'c2-50-complete',
      requiresCharacterPresence: true,
      advancesTime: false,
      text: [
        "Ajji is already near the gate when I come downstairs. She has a cloth bag folded over one arm and a small purse tucked into the other.",
        "**AJJI:** If you're coming, come now. I want to check what is left before Leela packs up.",
        "She says it lightly, as if the market is a place she visits often enough that the timing is part of her afternoon. I ask whether she has a list.",
        "She taps the side of her purse.",
        "**AJJI:** Ayyo, I have a list. I also have eyes. The list doesn't know what the vegetables look like today.",
        "On the way, she tells me what she expects to buy, but the order changes as she remembers what is already at home. She is not asking me to carry the bag or keep track of the prices. She wants company, and she seems happy to explain the small decisions as they occur.",
        "The market is easing towards its quieter afternoon stretch. Ramesh is serving customers and weighing produce at his stall. Leela is packing the last bundles and checking the greens at the next one. A man near the entrance is negotiating over a basket of bananas while a child waits beside him, looking at a packet of biscuits.",
        "Ajji greets Leela by name. They exchange a quick remark about the weather and a relative who has been away. Leela asks whether Ajji is buying for the whole household today. Ajji says only for the next couple of meals. Leela nods and continues packing a bundle for the customer waiting beside her.",
        "Leela glances at me as she ties the paper around the greens.",
        "**LEELA:** Is this your grandson? He's grown.",
        "Ajji says yes. Leela smiles, says hello, and turns back to the next customer. She is busy, but the greeting is familiar enough to make it clear that Ajji has been coming here for years.",
        "Ajji checks the greens, turns one bunch over and sets it back.",
        "**AJJI:** These are fresh, but I don't need this much.",
        "Leela says she can make a smaller bundle. She unties the larger one, separates the leaves that have begun to soften at the edges and checks the stems before folding the paper around the amount Ajji asked for. The movement is quick and practiced; she keeps the fresher leaves together rather than pressing everything into one tight packet.",
        "**LEELA:** I used to make the same size for everyone. Then half the people would tell me it was too much, and the other half would ask why I had made it so small.",
        "Ajji smiles. She says the quantity depends on how many people are eating and what else is already in the kitchen. Leela says she has learned to ask instead of guessing. Some customers want enough for two meals; others want only what they can finish that evening. She does not treat a smaller purchase as a complaint or a larger one as a better sale.",
        "Ajji asks whether the leaves will keep until the following day. Leela says they will if kept wrapped in a damp cloth. Ajji nods and chooses the smaller amount.",
        "I ask why she did not simply buy the first bunch.",
        "**AJJI:** Because we would have thrown some away. Buying something is easy. Using it properly is the part that matters.",
        "At Ramesh's stall, the tomatoes are larger than she expected. She picks up two, checks their firmness and puts one back. Ramesh says the smaller ones are better for today's meal, while the larger ones will keep a little longer. Ajji asks whether that is because of the batch or because he wants to sell the larger ones first. Ramesh laughs and points out the softer skin on one of the smaller tomatoes. She checks it herself and chooses a few.",
        "**RAMESH:** You ask the same question every time.",
        "**AJJI:** Because the answer changes every time.",
        "Ramesh says that is fair. He moves the remaining tomatoes into a shallower tray so they are easier to see. He does not insist that she buy more.",
        "The list in her purse is still folded. She has not needed to open it.",
        "**CANDY:** Then why bring the list?",
        "**AJJI:** So I remember what we are low on. Not so I stop thinking.",
        "She says she used to make a longer list when the household was busier. Now she buys less at a time. Some things are easier to get fresh, and some things are not worth carrying home if nobody has asked for them. She has learned to leave a stall without buying anything, even when the seller knows her.",
        "A familiar vendor offers her a little extra coriander. Ajji thanks her but says the smaller bundle is enough. The vendor laughs and says she has become very exact. Ajji replies that she has always been exact; people only notice when she says no.",
        "We move towards the fruit stalls. Ajji pauses at a display of guavas. She presses one gently and asks the seller which ones will be ready today and which need another day. He points out a smaller pile. She chooses two from it. Ramesh tells her the softer one should be eaten first. Ajji says she knows, then asks him to tell her again next week when she inevitably forgets.",
        "**AJJI:** If I buy the ones that need another day, I have to remember them tomorrow. I would rather buy what we can eat now.",
        "She asks whether I want anything from the market. I say I can carry the bag, but she tells me to walk beside her instead of trying to take everything. At the first stall she chooses something familiar, then pauses at another display and asks the vendor which variety is easiest to eat today. She does not turn the choice into a challenge. If I want to try it, we can bring a small amount home; if not, she has already found what she came for.",
        "At the next stall, Ajji notices that the price of a familiar item has changed. She asks Ramesh whether the quality is different or whether the price has simply gone up. He says the supply has been uneven. She considers it, buys a smaller quantity and says she will see how it lasts.",
        "**CANDY:** Does it bother you having to change what you buy?",
        "**AJJI:** Why would I mind? The market changes. I change what I bring home. That's ordinary.",
        "She says she does not need every visit to be exactly the same. Some days she finds what she wants quickly. Other days she comes home without one thing and makes something else. The kitchen is not a fixed plan that the market must obey.",
        "On the way back, she asks whether the market feels different from the one I remember. I say I remember the colours and the noise more clearly than the stalls themselves.",
        "**AJJI:** You were smaller. You mostly watched the people and asked for something sweet.",
        "She remembers that I used to walk a little ahead, then turn around to check whether she was still behind me. She says I stopped doing that once I became familiar with the route. I do not remember the exact moment.",
        "**AJJI:** You don't have to remember every visit. I remember enough for both of us.",
        "She does not make the line sentimental. She is watching the road while she says it, checking for a scooter before crossing.",
        "When we reach the house, she puts the bag on the kitchen counter and begins sorting what needs to be washed first. She does not ask me to unpack everything. I put one small thing away when she points to the shelf, then leave her to continue at her own pace.",
        "She takes the folded list from her purse and checks it. One item is still missing. She looks at the kitchen shelf, considers what is already there and crosses it off.",
        "**AJJI:** We can manage without it today.",
        "The list goes back into the purse. The visit has not changed her routine or made me responsible for it. I have simply seen how much of her ordinary knowledge lives in small decisions she makes without announcing them. I also know two names now that I used to pass without noticing: Ramesh, who remembers the produce by the batch, and Leela, who knows how much Ajji will actually use."
      ].join('\n\n'),
      choices: continuation('The visit counts as discovering the market. Ajji keeps her own list and routine; Candy has not been assigned an errand or household duty.', discoveryEffects)
    };
  }

  if (week === 2 && day === 'WEDNESDAY' && period === 'AFTERNOON' && locationId === 'cafe' && !has(flags, 'c2-52-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'cafe-talked-to-nikhil')
      ? ''
      : 'Nikhil glances over. “I’m Nikhil, by the way. I run the café.” I give him my name.';
    const discoveryEffects: CharacterArcEvent['choices'][number]['effects'] = [
      ...(!has(flags, 'visited-cafe') ? [{ flag: 'visited-cafe' }] : []),
      ...(!has(flags, 'cafe-talked-to-nikhil') ? [{ flag: 'cafe-talked-to-nikhil' }] : [])
    ];
    return {
      id: 'c2-52-nikhil-window-table',
      character: 'candy',
      speaker: 'Narration',
      title: 'The window table changes hands',
      locationId: 'cafe',
      completeFlag: 'c2-52-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        "The café is cooler than the lane outside. The ceiling fan turns slowly above the tables, and the smell of coffee sits beneath the sharper scent of something toasted. A spoon taps once against a glass near the counter.",
        "Nikhil is clearing a small table by the window. A book lies open beside an almost-empty glass. He lifts the glass, checks the table and leaves the book where it is.",
        "**NIKHIL:** She's just stepped out to take a call. Asked me to keep an eye on the book for a minute.",
        opening,
        "He says it because I am looking at the empty chair, not because he expects me to wait. There are other tables free: one near the counter, one against the side wall and a smaller one where the fan reaches only when it turns in the right direction.",
        "A customer comes in behind me and looks at the window table. Nikhil explains that the person who was sitting there will probably be back shortly. He does not tell the customer to wait. The man glances at the side-wall table and says that one will do.",
        "Nikhil clears a few crumbs, brings over a glass of water and returns to the counter. The customer unfolds a newspaper. Nobody has had to decide who deserves the better seat.",
        "I take the smaller table near the counter. It is not the most comfortable place in the room, but it gives me a view of the entrance and leaves the quieter tables free. Nikhil brings the menu and lets me read it without standing over me.",
        "The woman returns while I am still deciding. She thanks him, slides into the window seat and checks the page where she left off. The customer at the side wall has already opened his newspaper. The two people have found different places without needing a rule about who should move.",
        "**NIKHIL:** What can I get you?",
        "I order a drink and ask whether the window table is always the most popular.",
        "**NIKHIL:** Depends on the hour. In the morning people want to be near the door so they can leave quickly. In the afternoon they like the light. In the evening, families sometimes push two tables together and then spend five minutes deciding who sits where.",
        "He says he remembers a few preferences, but he does not keep a fixed list. Some people like the window because they can watch the lane. Others choose the side wall because they would rather not feel as though the whole room can hear them. A table can be someone's favourite without becoming theirs.",
        "A customer near the counter asks whether the bakery delivery has arrived. Nikhil says it has not, but he expects it later. The customer asks him to keep one item aside if it comes. Nikhil says he can try, but he will not promise to hold it indefinitely. The customer laughs and says that is fair.",
        "**CANDY:** Do you remember what everyone orders?",
        "**NIKHIL:** Some people make it easy. Same thing, same time, same table. Others change their mind when they see the menu. I remember what helps, not every detail.",
        "He says the difficult part is not that people want different things. That is normal. It becomes difficult when someone expects him to know what they want without asking, or assumes that a small favour will remain available all afternoon.",
        "He gives the counter a quick wipe, then checks the water jug. It is nearly empty. He fills it and places it back where customers can reach it. The work is small and continuous: clearing a glass, answering a question, noticing when a table needs another chair. He does not describe any of it as special.",
        "I ask whether he ever gets tired of the requests.",
        "**NIKHIL:** Of course. Usually when three people ask for three different things at once. But that's the job. I get more tired when someone is unhappy and refuses to tell me why.",
        "He says he would rather hear that the fan is too strong or the tea is too sweet. Those are things he can understand. He cannot do much with a person who sits quietly, says everything is fine and then leaves annoyed.",
        "A customer at the side wall raises a hand. Nikhil goes over, listens, then looks at the glass on the table.",
        "**CUSTOMER:** It's a little sweeter than I expected.",
        "**NIKHIL:** Would you like me to make another?",
        "The customer looks at the drink, considers it and says it is already more than half-finished. They are not asking for a replacement; they only wanted to mention it.",
        "Nikhil asks whether the problem is the sweetness or the strength. The customer says the tea itself is fine, just a little less sugar next time. Nikhil nods and repeats the preference back, making sure he has understood. He does not promise that he will recognise the customer or remember the request every time. He says they can mention it when they order, and he will make it that way.",
        "**NIKHIL:** Better to ask than guess. If I make it less sweet without checking, someone else will tell me I've ruined their tea.",
        "The woman by the window turns a page. Nikhil glances towards her table, then looks away again. He says some people come in because they want a little conversation; others only want somewhere to sit and read. He tries to stay available without making a quiet customer feel as though they have to keep responding to him.",
        "**NIKHIL:** If they need something, they can ask. If they don't, the table is doing its job.",
        "The woman by the window closes her book. She puts the glass on the tray and thanks Nikhil again for keeping her place. He nods, takes the tray and clears the table after she leaves. The newspaper customer is still reading. Someone else comes in and chooses the window seat without asking whether it is the best one.",
        "I finish my drink. Nikhil asks whether I want another or whether I am heading out. There is no pressure in the question; he is checking whether to leave the table as it is or clear it.",
        "**CANDY:** I'm heading out.",
        "**NIKHIL:** All right. Come by when you feel like it.",
        "He collects the glass and returns to the counter. I have not become a regular in one afternoon. I know his name, the café's quieter table and the fact that the window seat is not promised to anyone. That is enough to make the place feel less unfamiliar the next time I pass it.",
        "As I step outside, the heat feels stronger than it did when I came in. Through the window, the customer with the newspaper has moved to the table near the counter. Someone else is sitting where he was. The café keeps changing hands in small ways, without making a ceremony of any of them."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('The café remains a place Candy can return to without claiming a particular table or Nikhil’s time.', discoveryEffects)
    };
  }

  if (week === 2 && day === 'THURSDAY' && period === 'AFTERNOON' && locationId === 'shetty-home' && !has(flags, 'c2-49-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-isha')
      ? ''
      : 'Isha looks up from the paper. “I’m Isha. I live here with my parents. You’re staying with your grandparents, right? I don’t think we’ve properly met.” I introduce myself.';
    const introductionEffects = has(flags, 'met-isha')
      ? []
      : effect(
          { familiarity: 1, respect: 1 },
          'Candy met Isha while she was testing how a notice layout communicates what is known and what remains undecided.',
          'met-isha'
        );
    return {
      id: 'c2-49-isha-design-page',
      character: 'isha-shetty',
      speaker: 'Narration',
      title: 'The page before the notice',
      locationId: 'shetty-home',
      completeFlag: 'c2-49-complete',
      requiresCharacterPresence: true,
      advancesTime: false,
      text: [
        opening,
        "Isha has a sheet of paper on the table with three blocks of text and a few lines around them. She has not written the words yet. She is comparing the space each block might need.",
        "“I know what I want the page to say. I don't know what someone will read first.”",
        "She has been looking at the noticeboard near the square. Some sheets are easy to read up close but not from the path; others have large headings and tiny details. She has not been asked to redesign it. She is thinking about how she would approach the problem if the residents wanted help.",
        "“Would you make a new notice?”",
        "“Not until I know what it needs to say. I don't want to make a beautiful page for information nobody has agreed on.”",
        "She draws three boxes:\n- What is being tried.\n- What people should know while using it.\n- What has not yet been decided.",
        "The third box is the difficult one. She draws a thin line beneath it, then erases the line. It makes the unfinished information look like a footnote.",
        "“I keep putting the uncertain bit at the bottom because I don't know how to make it look important without making it look like a warning.”",
        "She tries placing the boxes side by side. The layout looks balanced, but it also makes all three pieces of information seem equally settled. After studying it, she writes a small heading above the third box: *Still being decided*. The first two boxes explain the current situation; the third shows where certainty ends.",
        "“If I make the page look complete, people might think the decision is complete too.”",
        "She says visual hierarchy is not decoration. A large heading can make a temporary suggestion sound official, while a tiny note can make an important limitation look optional.",
        "“So the page can accidentally sound more certain than the person who wrote it.”",
        "“Exactly. And then everyone blames the words, even though the layout helped create the misunderstanding.”",
        "She takes a photograph of the rough page for her own reference, then puts the phone down. She is not sending it to anyone. The exercise is about learning how the page behaves, not offering the residents a finished design.",
        "I ask which version she prefers.",
        "“The boxes are easier to scan, but I like giving the undecided part its own heading. I need to see whether both can work without making the page crowded.”",
        "She places the drafts beside each other. The difference gives her a clearer test: can someone understand what is happening, what people need to know and what remains open without confusing one for another?",
        "She does not want to turn the neighbourhood notice into a portfolio piece. The square belongs to the people who use it. If the residents ask for help later, she can show them a draft and listen to what they need. Until then, the exercise remains hers.",
        "“I can make a blank space look intentional. I can't make an undecided answer true.”",
        "She puts the page on the wall at eye level and steps back towards the doorway. From the table, the boxes looked balanced. From here, the heading is easy to see but the third box nearly disappears.",
        "“If someone is walking past, they won't read it the way I do while I'm sitting here.”",
        "She asks me to look again without telling me what she changed. I can see the heading, but the undecided section is still easy to miss. Isha moves it higher and shortens the first heading. The page becomes less symmetrical, but its reading order is clearer.",
        "She writes a reminder at the bottom: *Test with someone who has not seen the draft.*",
        "“I'd rather hear that it's confusing while it's still easy to change than after someone has printed twenty copies.”",
        "She slides the sheet into her folder. It is not a public notice and has not been approved by anyone. She has found a useful way to test information before making it attractive, and she may keep practising even if the residents never ask her to help."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Isha slides the draft into her folder. It remains her private exercise; the residents have not assigned her a redesign or approved a notice.', introductionEffects)
    };
  }

  if (week === 2 && day === 'SUNDAY' && period === 'MORNING' && locationId === 'nayak-home' && !has(flags, 'c2-45-complete') && !has(flags, 'chapter-two-complete')) {
    const kavithaKnown = (relationships['kavitha-nayak']?.familiarity ?? 0) > 0;
    const sandeepKnown = (relationships['sandeep-nayak']?.familiarity ?? 0) > 0;
    const introductions = [
      !kavithaKnown ? 'Kavitha looks up from the lesson plan. “I’m Kavitha, Rohan and Tara’s mother. Rohan mentioned you were staying with your grandparents.”' : '',
      !sandeepKnown ? 'Sandeep puts his phone down. “I’m Sandeep. We’ve crossed paths, but I don’t think we’ve properly met.”' : ''
    ].filter(Boolean);
    const introductionEffects: CharacterArcEvent['choices'][number]['effects'] = [
      ...(!kavithaKnown ? [{
        character: 'kavitha-nayak' as const,
        changes: { familiarity: 1, respect: 1 },
        memory: 'Candy met Kavitha at the Nayak home and heard how she balances teaching with family time.'
      }] : []),
      ...(!sandeepKnown ? [{
        character: 'sandeep-nayak' as const,
        changes: { familiarity: 1, respect: 1 },
        memory: 'Candy met Sandeep at the Nayak home and heard how he adjusts work plans when conditions change.'
      }] : [])
    ];
    return {
      id: 'c2-45-nayak-availability',
      character: 'sandeep-nayak' as const,
      speaker: 'Narration',
      title: 'The time they can actually give',
      locationId: 'nayak-home',
      completeFlag: 'c2-45-complete',
      requiresCharacterPresence: true,
      text: [
        ...introductions,
        "Kavitha is at the table with a lesson plan open beside her tea. Sandeep is checking a few work messages before the day gets busy. He has put his phone face down between replies, but it lights up again.",
        "Sandeep answers the call and listens without interrupting. The person on the other end is asking about a delivery that has been delayed on a road outside town. Sandeep asks whether the vehicle is stopped somewhere safe and whether the driver can see the water across the lower stretch. He does not tell him to push through it. He asks what the driver can confirm from where he is, then considers the alternative route and the time it would add.",
        "“Don't send the vehicle through water you can't judge. Wait until you know the road is clear. I'll move the delivery window.”",
        "He makes a short note, confirms that the customer can be told about the delay, and ends the call. It has taken less than a minute, but he does not immediately return to the phone. He looks at the time and says the change will affect the next part of the route as well. He will have to adjust two other deliveries rather than pretend the original plan can still happen exactly as written.",
        "Kavitha checks a message on her own phone. Tara has asked whether one of them can collect her after the next rehearsal. Kavitha looks at Sandeep, but he does not answer before checking the time and the route he has just changed.",
        "“I might be able to. Let me see what the revised deliveries look like before I tell her yes.”",
        "“I can go if you can't. She only asked so she knows what to plan.”",
        "They do not turn it into a disagreement. Kavitha says she will reply that they will confirm later, and Sandeep nods. He adds that Tara should be asked whether she wants a lift or would rather come back with a friend; they should not decide the arrangement before hearing what she needs. Kavitha sends a short reply and puts the phone down.",
        "I notice how quickly the conversation moves from one person's work to the other's family plan without either of them assuming that the other will automatically take over. They are not making a permanent arrangement. They are checking what is possible, then leaving room for Tara to answer.",
        "I ask whether that happens often.",
        "“Not every day. Often enough that I don't build a plan around everything going right.”",
        "He says a route can look efficient on a screen or on paper and still be wrong for the person driving it. A delay is inconvenient, but a rushed decision can make a small problem much worse. He does not describe the work as heroic. Most of it is checking details, calling people back and making sure nobody is left waiting for information that has changed.",
        "He puts the phone face down again. The delivery will arrive later; the person waiting for it will be told; the rest of the day can be adjusted. He has not solved the weather or made the road passable. He has made a decision that can be explained to the people affected by it.",
        "They have heard that residents are discussing the temporary square arrangement. They have not attended the conversation. Kavitha says she has not had a free evening that lined up with the time people chose. Sandeep says his work schedule changes often enough that he cannot promise to be available at the same hour every week.",
        "“I can be free one evening and completely tied up the next. It isn't a statement about whether I care.”",
        "Kavitha says she can read a notice or answer a question when she is home, but she does not want to be treated as the person who speaks for every household that misses a meeting.",
        "She turns the lesson plan towards herself and checks the next day's page. A note in the margin reminds her to bring a different set of examples for one class. She says she has been adjusting the lesson in small ways because the students do not all understand a new idea at the same speed. She can prepare the material, but she cannot make every person arrive at the same point at the same time.",
        "The page is about how plants respond to their surroundings. Kavitha has drawn two leaves in the margin: one broad and flat, the other narrow with a pointed tip. She says the class had started arguing about whether the shape alone could tell them where a plant would grow. One student had brought up a plant from a shaded corner near their home that did not fit the example in the textbook.",
        "“I like when they bring me something that makes the neat explanation less neat.”",
        "She has written a question beside the drawing: *What else would you need to observe before deciding?* The lesson is not meant to make the students memorise a list of leaf shapes. She wants them to notice that light, water, soil and the way a plant grows around nearby objects all matter. A single detail can suggest an answer without proving it.",
        "I ask whether she will take the class outside.",
        "“If the weather behaves. Otherwise I'll use the photographs they brought. I don't want the lesson to depend on everybody having the same plant near their house.”",
        "She checks the examples again and removes one that would take too long to explain. The class has limited time, and she wants room for students to ask questions rather than rush through every point. She does not know which example will interest them most. She has prepared enough to let the discussion move without deciding every answer in advance.",
        "Sandeep leans over the page when he comes back from putting his phone down. He studies the two leaf drawings with the concentration he gave the route message.",
        "“The narrow one looks as if it would be easier to pack.”",
        "Kavitha looks at him.",
        "“Ayyo, they are leaves, not parcels.”",
        "“I know. I was trying to contribute.”",
        "She turns the page towards him and asks what he would need to know before deciding where a plant could grow. He says how much water it gets and whether the place is exposed to the sun. She adds soil and the surrounding plants. He points out that the student's example has made her change the lesson, which seems like a good result for one question.",
        "“That's the part I like. They notice something outside the textbook, and I have to make room for it.”",
        "Sandeep says he can understand that. A route plan is useful until the road changes; then the person looking at the road has to tell him what the plan missed. Kavitha says the comparison is not perfect, but she lets him have it. He smiles and returns to his tea.",
        "Kavitha turns the page back towards herself and moves the student's photograph ahead of the textbook diagram. She circles the question in the margin, leaving room for the class to challenge the example rather than treating it as a finished explanation. Sandeep moves his tea away from the papers.",
        "She closes the lesson plan and slides it beneath a thin, soft-cover notebook beside her bag. A few leaves are pressed between its pages. The notes are short: dates, places, a local name now and then, and question marks where she never identified the plant.",
        "“Is that another class resource?”",
        "“No. This one is mine. I started keeping it before I began teaching. I could recognise a plant and still forget where I had seen it.”",
        "Sandeep glances over.",
        "“You still have that notebook?”",
        "“Of course. You thought I had stopped adding to it.”",
        "He says he remembers one leaf she brought home years ago, holding it flat between two sheets of paper because she did not want it to curl. Kavitha says he offered to carry it; Sandeep says he was trying to stop it blowing away. She tells him that is a very practical version of the story. He smiles and returns to his tea.",
        "I ask whether she still adds to it.",
        "“Sometimes. Not every time I see something interesting. I don't want to turn it into another register I have to maintain.”",
        "She opens to a page with a leaf whose name was never written down. She still likes its shape, and the blank label does not bother her. The notebook is not a school record or a collection she needs to complete. It is simply something she has kept because she enjoys looking back at what caught her attention.",
        "She closes it and puts it beside her bag. The lesson plan can be changed for tomorrow; the little notebook belongs to her.",
        "Sandeep's phone lights again. He reads the message, types a short reply and puts it face down. He says his work has been like that all week: a quiet hour can become busy without warning, and a free evening can disappear if something needs his attention. He does not want to say yes to a meeting and then cancel at the last minute.",
        "“I'd rather say I can't make it than tell someone I'll come and leave them waiting.”",
        "Kavitha agrees. She would like to attend some discussions, but she cannot promise that her teaching schedule will allow it. Their absence from one conversation does not mean they have stopped caring, and it should not be recorded as approval or opposition.",
        "They agree that a short note is enough. It will say that they could not attend, that they understand the layout is temporary, and that they have not approved or rejected a permanent arrangement. They will raise a specific concern when one appears; they are not asking for a special meeting, a new contact channel or a promise that the discussion wait for them.",
        "Kavitha writes the note while Sandeep checks the wording. He removes a sentence that sounds as if they are requesting an exception from a rota. No rota exists, and they are not asking to be excused from one. They add that the trial can continue while they are busy, and that they would like the notice to explain the temporary bench position and the route that should remain clear.",
        "They compare their note with the trial notice. One explains what is being tested; the other explains their availability. Neither document claims that every household has agreed. They do not ask Candy to carry it or explain it. The conversation ends because they have other things to do, not because they have settled the residents' decision."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('They have explained what time they can actually give. Their absence from a discussion is not indifference or consent.', introductionEffects)
    };
  }



  if (week === 3 && day === 'TUESDAY' && period === 'MORNING' && locationId === 'ananya' && !has(flags, 'c2-46-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-ananya')
      ? ''
      : 'Ananya looks up from the photographs. “You must be Srinivasa uncle’s grandson. I’m Ananya. We have crossed paths, but I do not think we have actually spoken.” I introduce myself.';
    const clientContext = has(flags, 'c2-51-complete')
      ? 'At the market, Ananya was comparing samples for a client who wanted a quieter room. She has now returned to the room to test how people actually use it.'
      : 'Ananya explains that a client wants the room to feel quieter. She is observing how people use it before recommending a change.';
    const introductionEffects: CharacterArcEvent['choices'][number]['effects'] = has(flags, 'met-ananya')
      ? []
      : [{
          character: 'ananya',
          changes: { familiarity: 1, respect: 1 },
          memory: 'Candy met Ananya while she was reviewing photographs of a client room and explaining why practical use matters more than an imagined perfect layout.',
          flag: 'met-ananya'
        }];
    return {
      id: 'c2-46-ananya-room-followup',
      character: 'ananya',
      speaker: 'Narration',
      title: 'A room that has to be lived in',
      locationId: 'ananya',
      completeFlag: 'c2-46-complete',
      requiresCharacterPresence: true,
      text: [
        opening,
        clientContext,
        "Ananya has spread a few photographs across the dining table. They show the same room from different corners: a wooden table near the window, two chairs that do not quite line up, a low cabinet and a lamp that seems to have been moved more than once. There is a small notebook beside the photographs, open to a page of measurements.",
        "She looks up when I come in.",
        "“I went back to the room yesterday. The client was right about one thing. It feels busy. Just not for the reason they thought.”",
        "She turns the first photograph towards me. The table is not especially large. The problem is the space around it. One chair has to be pulled back into the route people use to reach the window. The lamp sits behind it, so whoever moves the chair has to shift the lamp as well.",
        "“They asked me to find a smaller table. I think they need to stop fighting with the chairs first.”",
        "She has measured the distance between the table and the cabinet. There is enough room for the furniture itself, but not enough room for someone to sit comfortably and let another person pass behind them. The client had been moving the chairs after every meal, then putting them back where they looked balanced.",
        "Ananya places a second photograph beside the first. In this one, the table has been moved a little away from the window. The chair nearest the cabinet can stay in place, while the other chair turns slightly towards the room. The route to the window is clearer, but the table no longer catches as much morning light.",
        "“So the table wasn't the problem.”",
        "“Not by itself. The room was asking people to move the same things every time they used it.”",
        "Ananya opens her notebook. She has written two possible arrangements. One keeps the table near the window and moves the lamp to the cabinet. The other turns the table slightly and gives the chairs a more direct route into the room. Neither requires buying new furniture.",
        "“I want to show them the version that uses what they already own before I suggest replacing anything.”",
        "I ask whether the client might feel disappointed if she tells them they do not need a new table.",
        "“They might. People sometimes want to see a change they can point to. Moving a chair doesn't look like much in a photograph.”",
        "“I can explain why it works. I can't decide whether they'll like living with it until they try.”",
        "She will ask the client to use the arrangement for a few days before ordering anything. If it works, they can keep it; if the table still feels too large, they can discuss alternatives with a clearer idea of what the room needs.",
        "A message arrives. Ananya reads it and laughs quietly. The client has sent a photograph of the room with one chair already moved. They have tried the arrangement themselves after she left.",
        "“Look at that. They have moved it before I've even sent the drawing.”",
        "The photograph is slightly crooked. The chair is not in the exact position she marked, and the lamp is still on the table. But the route behind the chair is clearer.",
        "“They didn't wait for the professional version.”",
        "“Good. It's their room.”",
        "She replies that the change is worth testing and asks whether the lamp feels comfortable where it is now. She does not tell them to keep the arrangement or praise it as a finished solution. The client sends another message saying the table feels easier to use, but the corner beside the cabinet is now darker.",
        "Ananya looks at the lamp in the photograph.",
        "“That's useful. We solved one irritation and uncovered another. It doesn't mean the first change was wrong.”",
        "She draws a small lamp symbol beside the cabinet and writes a question mark. She might suggest a different lamp position or a warmer bulb, but she wants to see the room at the time the client uses it most. She does not want to choose a light based on a photograph taken in the morning.",
        "I ask whether this is the part of the job she enjoys.",
        "“I like when someone starts seeing their own room differently. Not because I've told them what to buy. Because they realise there was another way to use what they already had.”",
        "She gathers the photographs into a neat stack. The first request was for a smaller table. The next step is to test the chair position and see whether the lamp needs to move. The client has already made one adjustment without waiting for her, and Ananya seems pleased by that. It means the work has become something they can participate in rather than a plan they have to accept.",
        "Her phone rings. She checks the name and says she needs to take the call. Before answering, she moves the photographs away from the edge of the table so they will not get mixed with the school notebook beside them.",
        "“The room belongs to them. I only get to visit it for a while.”",
        "She answers, turning slightly towards the window. I hear only the other person's quick voice and the occasional pause while Ananya listens.",
        "“No, don't add more tape yet. Leave the bridge where it is. I'll look at it when I get home.”",
        "She listens again, then laughs.",
        "“Yesterday it was a waterfall. Today it's structural engineering. All right. Keep the pieces on the tray so nothing gets lost.”",
        "She ends the call and gives me a small, apologetic smile.",
        "“One of the children has decided the school project needs another revision. Apparently the bridge has developed opinions.”",
        "The photographs remain on the table, showing a room that is not finished or transformed. It is simply becoming easier for the people who use it.",
        "Ananya checks the time and puts the phone beside the photographs. She does not reopen the client's message. For a moment, neither of us says anything. The light has shifted across the table, and the corner of the top photograph is beginning to curl.",
        "“You went quiet. Have I made you think about your own room?”",
        "I tell her that I have, a little. The room at Ajja and Ajji's house is comfortable, but I have not decided where everything should stay. My laptop moves between the desk and the bed depending on what I feel like doing. Some days I use it for hours. Other days I barely open it.",
        "“Then you already know something useful. You don't use the room the same way every day.”",
        "I say I keep thinking I should arrange it properly, as if there is one correct version I have not found yet.",
        "She glances towards the photographs, then back at me.",
        "“That's how a room becomes a project instead of a place to live. You can move the desk three times on paper and still not know whether you like sitting there until you've spent an ordinary evening in it.”",
        "“You're telling me not to plan a room. That's a strange thing for a designer to say.”",
        "“I'm telling you not to design it for an imaginary version of yourself.”",
        "She says it lightly, without turning the conversation into a consultation. If I want to change something later, I can. For now, I can notice whether the window glare bothers me, whether I reach for the laptop from the desk or the bed, and whether I prefer having the door in view. None of those observations needs to become a list or a deadline.",
        "I tell her the desk is probably fine. I just keep moving things because I haven't decided where they belong.",
        "“Then let them be undecided for a while.”",
        "She smiles and gathers the photographs into their folder. The advice is not a plan, and she has not offered to redesign my room. It is simply permission to use a space before trying to settle every detail of it.",
        "I look once more at the client's room in the top photograph. The chair is no longer blocking the route, but the lamp still needs another look. Ananya has left that question open for the person who lives there.",
        "“I think I'll leave my desk where it is for now.”",
        "“Good. You can change your mind after you've actually lived with it.”",
        "She returns the folder to the table and reaches for her water. The call has not changed the client's next step, and our conversation has not created a job for either of us. I leave with the small thought that my own room does not need to be finished before it can feel like mine."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Ananya keeps the client’s decision with the client. Her recommendation remains a practical test, not a finished design or a task for Candy.', introductionEffects)
    };
  }

  if (week === 3 && day === 'MONDAY' && period === 'MORNING' && locationId === 'shetty-home' && !has(flags, 'c2-42-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-deepa-shetty')
      ? ''
      : 'Deepa looks up from the two pots. “I’m Deepa, Isha and Kabir’s mother. We’ve seen each other around, but I don’t think we’ve properly met.” I introduce myself.';
    const introductionEffects: CharacterArcEvent['choices'][number]['effects'] = has(flags, 'met-deepa-shetty')
      ? []
      : [{
          character: 'deepa-shetty',
          changes: { familiarity: 1, respect: 1 },
          memory: 'Candy met Deepa while she was explaining privacy, care and the limits of informal help in shared spaces.',
          flag: 'met-deepa-shetty'
        }];
    return {
      id: 'c2-42-deepa-shade-and-privacy',
      character: 'deepa-shetty',
      speaker: 'Narration',
      title: 'The shade changes before the day does',
      locationId: 'shetty-home',
      completeFlag: 'c2-42-complete',
      requiresCharacterPresence: true,
      text: [
        opening,
        "Deepa is moving two pots away from the edge of the veranda. One has a new shoot; the other has leaves with small rain marks. A school folder is open on the table, and a steel tumbler sits beside it. She shifts the first pot, checks the soil with one finger and turns it a little so the leaves face the light.",
        "Her phone lights with a message from the school office. A teacher has asked whether one of the children's drawings can be included in a short parent notice about the classroom activity. Deepa opens the folder and checks the permission sheet clipped inside. It allows the drawings to be displayed within the class, but says nothing about sharing them outside it.",
        "“Sari, I'll ask before I say yes. The teacher only wants to show the parents what the children made, but the form still matters.”",
        "She replies that the notice can go ahead without the drawing while she checks with the family. It is a small delay, not a problem. The school can explain the activity in words; the child's work does not have to become an illustration simply because it is available.",
        "I ask whether she has to check these things herself.",
        "“Part of my job is making sure a useful idea doesn't skip the person it belongs to. Teachers have enough to think about in class. I can help with the paperwork, but I can't turn a classroom page into public material because it happens to be on my desk.”",
        "She puts the phone aside and returns to the pots. The folder stays open, but the drawings remain inside it.",
        "“The square gets a lot of sun after eleven. People think the tree is enough shade, but the bench is on the wrong side once the light moves.”",
        "She is not talking about a design drawing. She has noticed the light changing across the place at different times, and she has seen people pause near the tree rather than use the bench. She says the shade is not a fixed object. The tree gives one kind of shelter in the morning; later, the shadow moves and the ground near the trunk can become crowded.",
        "“Would more plants help?”",
        "“Maybe. But plants need care, and people need room. I don't want to turn the place into a garden that nobody can walk through.”",
        "She points to the two pots. One would tolerate more sun than the other, but neither is suited to being left in a place where people might knock it over. She says a plant can make a corner pleasant, but it can also narrow a route if it is placed without thinking about how people pass.",
        "She says she enjoys looking after plants at home because she can see when they need water and move them if the light changes. A shared space is different. If she brings a plant there, someone else may have to notice when it dries out. She does not want a kind offer to become a silent obligation.",
        "“I can give something. I can't promise to be there every day to look after it.”",
        "She asks whether I have noticed the shade myself. I say I have seen people stand beneath the tree, but I have not paid attention to how long they stay. Deepa listens without correcting me. She says the point is not to collect one perfect opinion. It is to remember that people use the same place differently.",
        "She says the open patch may be useful precisely because it does not have a fixed purpose. The residents should be careful not to fill every empty space with an object just because they want the square to look finished.",
        "I ask whether she has a plant that could tolerate the changing light. She names a hardy option, then explains that the residents should decide where it would go and who can realistically care for it. She may offer a small cutting if the place and responsibility are clear, but she does not promise daily watering or ongoing maintenance.",
        "She says she will come to the trial if her schedule allows, but she does not want to promise that she will stay the whole afternoon. She can use the square when she is there. That is different from being responsible for watching it.",
        "The school folder stays on the table. Deepa has work to finish, and she returns to it. The two pots remain on the veranda, where she can care for them herself.",
        "She turns one page in the folder and checks the drawings again. I ask whether the children were surprised when she asked them to draw somewhere they liked waiting instead of somewhere they liked playing.",
        "“A few of them asked if waiting counted as an activity. They thought I wanted a playground.”",
        "She says the question changed the way they approached the page. Some drew a place where they could see the person they were waiting for. Others drew a corner where they could stand without being in the middle of everyone else's movement. One child drew a bench with no one sitting on it and explained that the empty space beside it was where a friend could join later.",
        "Deepa says she had expected drawings of swings, slides or open ground. Instead, the children had shown her how much of a place is made up of small moments between one activity and another.",
        "“I was asking what they wanted added. Some of them were showing me what they wanted left alone.”",
        "She does not treat the drawings as a vote. They came from a classroom exercise, not a public consultation, and the children were not asked to decide what the square should become. She says the drawings are useful because they remind an adult to ask a better question, not because they provide an answer that can be carried into a residents' discussion without context.",
        "I ask whether she will show the drawings to the other residents.",
        "“Not the children's work. I can explain the thought without passing their pages around. If I wanted to show a drawing outside the class, I'd need to ask first.”",
        "She closes the folder halfway, leaving the page visible to herself. There is a small note in the margin where she has written *space to wait is not the same as space to play*. She says she may use that distinction when she talks about the square, but she will not tell the residents that children have asked for a particular layout. They have not.",
        "The distinction seems important to her. She can care about the square without making herself the voice of every family. She can offer a plant without becoming responsible for watering it. She can share what she has noticed without turning a child's drawing into public evidence.",
        "“It sounds like you have to be careful even when you're trying to help.”",
        "“Especially then. Good intentions can make you take up more space than you meant to.”",
        "She says she likes a place that gives people a few choices without telling them what they must do. At home, she can move a pot when the sun changes or bring it inside when the rain is too heavy. In the square, the same decision affects people she may not see. That is why she would rather leave the open patch open until the residents know what they want it to do.",
        "She puts the folder away from the edge of the table and takes a sip from the tumbler. The school work is not finished, and neither is the question about the square. She does not look troubled by that. Some things need another conversation; others need to remain undecided until the people involved are ready.",
        "I look at the two pots beside the veranda wall. One catches more light than the other. Deepa turns the smaller one slightly, then leaves it where it is. She has noticed what it needs without deciding that every corner must be filled."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Deepa returns to her school folder and the two pots. Her offer stays within what she can genuinely care for.', introductionEffects)
    };
  }

  if (week === 3 && day === 'MONDAY' && period === 'EVENING' && locationId === 'shetty-home' && !has(flags, 'c2-44-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-kiran-shetty')
      ? ''
      : 'Kiran turns from the drawing. “I’m Kiran, Isha and Kabir’s father. I don’t think we’ve properly met.” I introduce myself.';
    const introductionEffects = has(flags, 'met-kiran-shetty')
      ? []
      : [{
          character: 'kiran-shetty' as const,
          changes: { familiarity: 1, respect: 1 },
          memory: 'Candy met Kiran while he was explaining the limits of what a photograph can establish about a site.',
          flag: 'met-kiran-shetty'
        }];
    return {
      id: 'c2-44-kiran-professional-boundary',
      character: 'kiran-shetty' as const,
      speaker: 'Narration',
      title: 'A professional answer has edges',
      locationId: 'shetty-home',
      completeFlag: 'c2-44-complete',
      requiresCharacterPresence: true,
      text: [
        opening,
        "Kiran has a folded site plan on the table, a ruler beside it. He is checking work for a client before a site visit tomorrow. His phone vibrates once, face down.",
        "He notices Candy looking at the drawing.",
        "“Not the square. This one is for a site visit tomorrow.”",
        "He turns the page. A small mark near the edge shows where a client noticed a surface change. The photograph is clear enough to show the change, but not its cause.",
        "“A photograph can tell me where to look. It can't always tell me what I'm looking at.”",
        "The client wants to know whether the change is cosmetic so they can decide whether to postpone work. Kiran understands the pressure to give a quick answer, but a confident guess could be repeated as an assurance that the surface is safe.",
        "“Can't you usually tell from experience?”",
        "“Experience helps me know what questions to ask. It doesn't make the missing information appear.”",
        "He separates noticing a concern, making a preliminary observation and carrying out a professional inspection. A neighbour can record where something was seen and what happened. That is not the same as testing the surface, identifying the cause or deciding what repair is needed. The responsible person must arrange whatever qualified inspection the issue requires.",
        "Kiran has learned this boundary through awkward conversations. Someone asks him to look at a problem; he offers an observation, then later hears that he supposedly agreed to fix it. He does not blame people for wanting certainty, but he has to correct the promise before it grows.",
        "He points to an arrow on the plan. It records the direction water was seen moving. It does not identify where the water began.",
        "“If I draw the arrow too confidently, people may think I've found the source. I haven't. I've recorded what was visible.”",
        "I study the mark.",
        "“It shows where the water was moving, not where it started.”",
        "Kiran nods. The surface is uneven too, but neither detail proves the cause. The useful first question is what someone actually saw, and when. The next question belongs to whoever is qualified to inspect it.",
        "His phone vibrates again. The client has repeated the request for confirmation that the change is only cosmetic. Kiran reads the message, opens a reply and types that it is probably superficial. He looks at the photograph once more, then deletes the sentence.",
        "“‘Probably’ is the word that gets repeated as ‘he said it was fine.’”",
        "He writes again: the photograph shows a visible surface change, but does not establish its cause or whether an underlying issue is present. He can discuss a site visit and the scope of an inspection separately; he cannot certify the condition from an image. He reads the reply aloud, checking that it claims no more than he knows.",
        "“It sounds less reassuring than the answer they wanted.”",
        "“It is less reassuring than a guess. It is more useful than one.”",
        "He sends it. The question remains open until someone with the right responsibility can inspect the site. Kiran says a boundary is not a way to avoid helping. It makes the help accurate: he will describe an observation as an observation, explain what an inspection covers if he carries one out, and refer the issue elsewhere when it belongs to another specialist.",
        "“People can decide what to do with an honest limit. They can't make a good decision with a promise I had no basis to give.”",
        "He does not ask Candy to remember the wording or repeat it to anyone. He closes the plan and puts it beside his work bag.",
        "I tell him I've mostly been passing through the square. I haven't noticed anything I could describe confidently.",
        "Kiran accepts that without asking me to monitor the place. If I notice something later, I can say what I saw and when; I do not need to investigate it. He has no wish to make residents afraid to use the square. A concern should be reported and assessed, but ordinary use should continue unless the responsible person says otherwise.",
        "“The point is to be careful about what we know, not to make people afraid of what we don't.”",
        "He returns to his site plan. The workday has not ended just because he is home, but he is beginning to put it away. He tells Candy he can ask a question if he is genuinely curious; he does not want the square to become a second job."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('Kiran returns to the site plan. The useful answer is the accurate one, and the responsibility stays with the people qualified to act.', introductionEffects)
    };
  }

  if (week === 3 && day === 'FRIDAY' && period === 'EVENING' && locationId === 'shetty-home' && !has(flags, 'c2-21-complete') && !has(flags, 'chapter-two-complete')) {
    const opening = has(flags, 'met-kiran-shetty')
      ? ''
      : 'Kiran looks up from the photograph. “I’m Kiran Shetty. I live here with my family. I don’t think we’ve properly met.” I introduce myself.';
    const c244Callback = has(flags, 'c2-44-complete')
      ? '“We spoke about this before. A photograph shows the surface; it doesn’t tell us what’s underneath.”'
      : '“This image shows an uneven surface. It doesn’t tell us the cause or whether anyone has inspected it.”';
    const introductionEffects = has(flags, 'met-kiran-shetty')
      ? []
      : [{
          character: 'kiran-shetty' as const,
          changes: { familiarity: 1, respect: 1 },
          memory: 'Candy met Kiran while discussing a photograph of an uneven paving stone without inventing a cause or a repair.',
          flag: 'met-kiran-shetty'
        }];
    return {
      id: 'c2-21-kiran-report-boundary',
      character: 'kiran-shetty' as const,
      speaker: 'Narration',
      title: 'The work that cannot be promised',
      locationId: 'shetty-home',
      completeFlag: 'c2-21-complete',
      requiresCharacterPresence: true,
      text: [
        opening,
        "Kiran has returned from a site visit. His work bag is beside the chair, and a rolled drawing is tucked under one arm. A photograph is open on his phone.",
        "It shows one paving stone near the edge of the square. The angle is close enough to show that the surface is uneven, but it does not show what lies beneath it.",
        "“Someone sent this because the stone looks loose. They want to know whether it needs fixing.”",
        "He turns the phone towards me, then puts it down.",
        c244Callback,
        "“What can we actually say from this picture?”",
        "I look again. The edge of the paving stone is raised slightly. The surrounding surface is partly visible, but the photograph is close and cuts off the rest of the path.",
        "“The stone looks uneven near the edge. That's all I can tell.”",
        "Kiran nods.",
        "“Good. That's a useful report. We don't need to add a reason we haven't checked.”",
        "The person who noticed it has already done the useful part: identified the location and sent a picture. There is no need to step on the stone repeatedly, lift it or test it.",
        "A message appears beneath the photograph. The sender asks whether Kiran can come and fix it when he has time.",
        "Kiran takes a moment before replying.",
        "“This is where a friendly answer can become a promise.”",
        "He says he can help make the report clear, but he cannot accept a repair from a photograph or let the sender tell others that the paving has been inspected. He writes down the location, the visible uneven edge and when it was noticed. He leaves the cause blank.",
        "“Should the report ask someone to inspect it?”",
        "“It can ask for an assessment. It shouldn't say that I've accepted the work.”",
        "He adds a request for whoever is responsible for the square to decide what assessment is appropriate. If a temporary warning is needed, they can arrange one for that exact spot. Kiran does not put up a barrier or label the whole path unsafe.",
        "The sender replies that they understand the distinction. No repair or inspection has been agreed.",
        "I ask whether Kiran is worried the sender will take it personally.",
        "“They may be disappointed. That's different from being wronged. I'd rather explain the limit now than let them rely on a promise I didn't make.”",
        "He puts the phone face down and returns to the rolled drawing.",
        "“Does it get tiring, having to explain that?”",
        "“Sometimes. But I don't want to become the person everyone waits for before they can report something. They can tell the right person and carry on with their day.”",
        "He has experience with building work, but that does not make him the inspector for every shared place in town. If he accepts a task, he wants to know exactly what it includes and who has agreed to it. He does not ask me to check the square or follow up on the report. The concern has been described and passed on; it has not become a repair, a safety certificate or a maintenance rota.",
        "He tells me about a small consultancy job where a drawing showed enough clearance for a doorway, but the first visit revealed that people carrying equipment had to turn awkwardly around a cabinet. The measurements were not wrong. They simply had not answered the question about how the room would be used.",
        "“We changed the layout after seeing the route in person. Nobody had made a mistake. We had only been looking at one part of the problem.”",
        "“So you have to know what the picture can answer before you decide what it means.”",
        "“Yes. And sometimes the honest answer is that it gives us the next question, not the conclusion.”",
        "I ask whether he ever misses the days when he could simply fix something without explaining the limits first.",
        "He smiles.",
        "“I still fix things when they're mine to fix. At home, if a hinge is loose, I don't need a committee. But a shared place is different. The person who notices a problem, the person who assesses it and the person who pays for a repair may not be the same person.”",
        "He gathers the rolled drawing and puts it beside his work bag. The evening is moving on, and he has no reason to turn one photograph into an entire work session. He has described what is visible, refused to invent a cause and left the next decision with the people who have authority to make it.",
        "“So the useful answer is sometimes just the accurate one.”",
        "“That's usually where the useful answer starts.”",
        "The phone stays face down. The report has not vanished, but it has stopped being an undefined favour waiting for Kiran to accept it. He returns to his drawing, and I leave him to finish the work that is actually his."
      ].filter(Boolean).join('\n\n'),
      choices: continuation('The report has been described and passed on. It has not become a repair, an inspection or a promise.', introductionEffects)
    };
  }

  if (week === 3 && day === 'SUNDAY' && period === 'EVENING' && locationId === 'home' && !has(flags, 'c2-32-complete')) {
    return {
      id: 'c2-32-grandparents-evening',
      character: 'ajja',
      speaker: 'Narration',
      title: 'The hour when nobody stops',
      locationId: 'home',
      completeFlag: 'c2-32-complete',
      requiresCharacterPresence: true,
      text: [
        "The square is nearly empty when I pass it on the way home. The bench is unoccupied. The tree moves slightly in the evening air. Nothing looks wrong. There simply isn't anyone there at that moment.",
        "At home, Ajja is on the veranda with the radio playing softly. Ajji is moving a small seat away from the doorway. It is one of the light wooden ones that can be carried with one hand. Ajja looks up from his chair.",
        "**AJJA:** I thought we were keeping it there.",
        "**AJJI:** We were. It keeps getting in the way when someone carries something through.",
        "**AJJA:** It is easy enough to move.",
        "**AJJI:** Then it is easy enough to put back.",
        "They both pause. Ajja says he likes having the seat near the doorway because he can sit there after his walk. Ajji says she likes the passage clear, especially when she has a tray or a bag in her hands. Neither is angry. They are describing two ordinary uses of the same space.",
        "I ask whether they want me to move it.",
        "Ajji says I can if I want, but she does not want to make it my job. Ajja says it is not heavy. They look at each other, then at the seat.",
        "I reach for the seat, but Ajji lifts one hand.",
        "**AJJI:** Wait. Let me try the passage with the tray before we move it. If we shift it every time someone passes, we'll spend the evening moving furniture.",
        "Ajja looks at the narrow space beside the doorway.",
        "**AJJA:** It was fine there yesterday.",
        "**AJJI:** Yesterday nobody carried the tray through while you were sitting on it.",
        "She picks up the tray and tries to pass. Its edge catches against the seat. She stops, looks at the gap, then steps back. I move the seat towards the veranda wall, leaving enough room for Ajja to pull it closer when he wants to sit. Ajji walks through again, this time without turning sideways.",
        "**AJJI:** That works for tonight.",
        "**AJJA:** Tonight, then.",
        "He tests the seat, moving it a little nearer to the wall. Ajji checks the passage once more and returns to the kitchen. When I sit nearby, Ajja turns the radio down but does not switch it off.",
        "After a while, he asks whether I expected the square to be busier.",
        "I say I had imagined people would be there most evenings.",
        "**AJJA:** Some evenings, yes. Not every evening.",
        "He says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.",
        "I ask whether he minds when someone he knows walks past without stopping.",
        "**AJJA:** Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.",
        "He remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.",
        "**AJJA:** You don't have to make a visit out of every evening.",
        "Ajji carries the tray through the doorway and puts it down. She asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.",
        "**AJJI:** You say yes very quickly.",
        "**CANDY:** I did eat.",
        "**AJJI:** I didn't ask whether you ate. I asked whether it was enough.",
        "Ajja looks over the rim of his cup.",
        "**AJJA:** This is a more difficult question than the bench.",
        "Ajji tells him not to encourage me. She moves the tray closer and sits down for a few minutes. The conversation drifts to a small repair in the kitchen and whether the fan in the back room is making a new sound. Ajja says he will look at it tomorrow. Ajji says he can look, but she does not want him taking the cover off unless he has the right screwdriver.",
        "**AJJA:** I have the right screwdriver.",
        "**AJJI:** You have several screwdrivers. That is not the same thing.",
        "He gives me a look that suggests this is an old argument. I ask whether they always disagree about small things.",
        "**AJJA:** Only the important ones.",
        "**AJJI:** He means the things I notice before he does.",
        "Ajja laughs and leaves the radio playing.",
        "Ajja settles back into his chair and turns the radio up by one small notch. A presenter introduces an old song. Ajja recognises it before the first notes have finished.",
        "**AJJA:** This one used to come on when we were travelling.",
        "Ajji pauses in the doorway.",
        "**AJJI:** You say that about every song.",
        "**AJJA:** Not every song. Only the good ones.",
        "She says he remembers the tune because he likes the singer, not because it was playing on a particular journey. Ajja insists he heard it on a rainy bus ride years ago: the window fogged, the road slowed, and the conductor asked people to move their bags away from the aisle.",
        "I ask whether they were travelling together.",
        "Ajji says they were travelling together to visit relatives and spent most of the ride discussing whether they had packed enough food. Ajja says that was important; Ajji replies that he had packed enough for twice as many people as were travelling.",
        "Before the song reaches its second verse, Ajja asks whether I remember the road. I remember the bus window and the bags in the aisle, but not the destination. He thinks for a moment, then admits he may have combined two journeys: one had the rain, another the crowded bus and extra food.",
        "**AJJA:** I remember the rain. Maybe I've put it on the wrong trip.",
        "**AJJI:** Ayyo, that is a convenient way to defend a story when the dates have gone missing. Ajja tells her she remembers the destination differently every time too. She replies that she remembers the destination perfectly; she simply refuses to pretend the bus ride was an adventure.",
        "Ajja says they were tired when they arrived and went straight to the house. Ajji says they first had to find the food bag he had packed separately and then forgotten. He says it was safe; she says it was safe because she found it.",
        "Their versions do not quite match, but neither tries to prove the other wrong. Ajja remembers the road and the song; Ajji remembers the bag, the delay and getting everyone where they needed to be.",
        "**AJJI:** He remembers the part that sounds good when he tells it. I remember what we had to do.",
        "**AJJA:** We were both on the bus. We just paid attention to different things.",
        "She gives him a look that says she is not conceding the argument, but she does not continue it. The song has moved on. Ajja taps the arm of his chair once, quietly keeping time.",
        "I ask whether they still travel together when they can.",
        "Ajji says they still travel together, though they do not always choose the same kind of day. Ajja likes early starts and seeing how far they can go before lunch; she prefers knowing where they will stop and whether they can sit comfortably. Sometimes they take the longer route for him; sometimes they return early because she has had enough of the heat.",
        "**AJJA:** We don't have to enjoy every minute in the same way.",
        "He says that when they were younger, they sometimes mistook different preferences for disagreement about the whole trip. Now one can continue while the other turns back. Ajji teases him for calling a long route \"just a little farther\"; he says she is ready to leave before finding her sandals. Their smiles make the familiar argument feel safe.",
        "I look at the seat near the wall. It works for both of them tonight; tomorrow they may want it somewhere else. They have made the adjustment they need without turning it into a permanent agreement.",
        "Ajja asks whether I have found that staying longer changes the way I remember a place. I say that a short visit leaves me with the things we did. This time I remember what happened between them: the radio being turned down, someone moving a chair, the kitchen light going off, the same conversation continuing after nobody has anything important to say.",
        "**AJJA:** You stay longer, you see what we do when we're not showing you around.",
        "Ajji says that is probably because I have stopped asking what we are doing next. I tell her I still ask sometimes. She says she knows; she has heard me.",
        "**AJJI:** The radio is better.",
        "Ajja stops humming and laughs. He says she has never appreciated a live performance. She tells him that she appreciates one when it is in tune.",
        "The song continues beneath their conversation. Nobody tries to turn the memory into a lesson or settle which details belong to which journey. Ajji returns to her chair with the tray; Ajja leaves the radio where it is. Their different memories can stay different."
      ].join('\n\n'),
      choices: continuation('The seat stays where it works for tonight. Their different memories can stay different, too.')
    };
  }

  if (week === 3 && day === 'TUESDAY' && period === 'AFTERNOON' && locationId === 'green-path' && !has(flags, 'c2-23-complete')) {
    return {
      id: 'c2-23-rain-changes-route',
      character: 'candy',
      speaker: 'Narration',
      title: 'The rain changes the route',
      locationId: 'green-path',
      completeFlag: 'c2-23-complete',
      requiresCharacterPresence: false,
      text: [
        "The rain has stopped, but the path is still dark with water. Drops fall from the leaves at uneven intervals. Near the bend, a shallow stream crosses the edge of the paving and disappears into the soil beside the green strip.",
        "I slow down before reaching it. The wet patch is not especially wide, but it changes the route. The dry strip on the other side is narrow, and someone coming from the opposite direction would have to choose where to pass.",
        "A cyclist approaches, eases off the pedals and takes the wider turn. A little later, someone with a folded umbrella waits beneath the tree until a scooter has passed on the road. The movements are small and unremarkable. Still, the path feels different from the one I crossed yesterday.",
        "The person with the umbrella glances towards me, then at the shallow stream.",
        "**PASSER-BY:** Is it deep there?",
        "I look at the water and the darker paving around it.",
        "**CANDY:** I can't tell from here. The strip beyond the bend looks drier, though.",
        "They follow my glance, consider it, then take the wider approach. There is no complaint or dramatic pause, just a nod before they continue. I watch until they reach the other side.",
        "I take the wider approach rather than stepping across the wet groove. The surface gives a soft squeak under my shoes, and a small leaf turns slowly in the water before catching against the edge. The person with the umbrella reaches the dry strip first. I wait until they clear the bend, then follow. It takes only a few seconds; neither of us has to ask the other to move.",
        "From the far side, the wet patch looks smaller. The tree hides part of it, and the path appears wider because I can see the dry edge continuing beyond the bend. Looking back towards the entrance, I can see why the same patch felt more difficult from the other direction. The view changes with where I stand, and so does the amount of space I think is available.",
        "I notice my shoes are damp at the edges. It is not enough to bother me, but I find myself placing my feet more carefully than I usually do. When the path is dry, I hardly notice where one paving stone ends and the next begins. Today I do. The route has not become unusable; it has simply asked me to pay attention.",
        "The air smells of wet soil and leaves. Somewhere behind the houses, a pressure pump starts and stops. Water keeps moving along the edge of the paving, but the little stream is already thinner than it was when I first arrived. A few drops fall from the tree and break the surface.",
        "I stay on the dry side. The bench is a little farther along, its legs dry while the ground around the tree remains damp. The rain has changed how comfortable the square is to use, but it has not told me whether the bench should move. That is a different question, and I don't need to answer it just because I am standing here.",
        "A bus passes on the road beyond the lane. Its tyres send a brief hiss across the wet surface. For a moment, the smell of rain becomes sharper, then fades again. I notice that I have stopped looking at the square as one arrangement. The route, the tree and the bench each feel different depending on where I am standing and what the weather has left behind.",
        "I think about the drawings Ananya showed me. A dry plan can show the width of a route and the position of a bench. It cannot show exactly how water will travel after a particular shower. Meera's photographs could record the wet patch, but a frame would only hold one moment. Neither would tell me where the water came from.",
        "At the entrance, I pause and look back. The wet patch has begun to shrink at the edges, though a narrow line of water still follows the shallow groove. By evening it may be gone. Tomorrow's rain, if there is any, may leave it somewhere else.",
        "My phone is already in my hand. I put it away; a picture would preserve the wet paving, not the passer-by's reason for waiting or the feel of the surface beneath their shoes.",
        "Nothing has been settled by this afternoon. The square continues around me: someone crosses near the wall, another pauses beneath the tree, and a child calls from somewhere beyond the green strip. I have learned only that rain changes a route temporarily, and noticing that difference does not tell me its cause."
      ].join('\n\n'),
      choices: continuation('I leave the afternoon as an observation, not a diagnosis or a decision. The rain changed how the route felt; it did not tell me what should be moved or repaired.')
    };
  }

  if (week === 2 && day === 'TUESDAY' && period === 'MORNING' && locationId === 'tea' && !has(flags, 'c2-16-complete')) {
    return {
      id: 'c2-16-route-people-take',
      character: 'basavaraj-tea-regular',
      speaker: 'Basavaraj',
      title: 'The route people take',
      locationId: 'tea',
      completeFlag: 'c2-16-complete',
      requiresCharacterPresence: true,
      text: [
        'The tea stall is already busy when I arrive. The kettle makes a low, steady sound behind the counter. A newspaper is folded beside a steel tumbler, and somebody has left a helmet on the empty chair near the wall.',
        'Basavaraj’s auto is parked where it will not block the entrance. He stands beside it with a glass of tea, looking towards the junction between sips. He has the look of someone taking a break without quite stopping work.',
        'A customer with a cloth bag asks whether the main road or the narrower lane behind the shops is quicker for reaching the morning market.',
        '**BASAVARAJ:** What time do you need to reach?',
        'The customer has no fixed time, but would rather avoid the school traffic. They are going by auto and will be carrying vegetables on the way back.',
        '**BASAVARAJ:** Take this way. The lane can save a few minutes when it is clear, but the turn behind the shops gets crowded. With bags, the wider road will be easier.',
        'The customer asks whether the main road is not slower.',
        '**BASAVARAJ:** Sometimes. But you can get down closer to the entrance. You won’t have to manage the bags through that narrow turn.',
        'The customer thanks him and leaves. Basavaraj has not declared one road better. He has asked what the person needs to do after reaching the destination.',
        'He turns back towards the counter, then notices me waiting to order.',
        '**BASAVARAJ:** I’m Basavaraj. I drive an auto around town. I stop here for tea between trips.',
        'A woman with a small parcel tucked beneath one arm arrives a few minutes later. She asks for the quickest walking route to Sahana Pharmacy. She has time, she says, but would rather avoid squeezing through the busiest part of the market.',
        'Basavaraj asks whether she minds taking the wider road. She says she does not. He points out the turn towards the pharmacy and mentions that the lane would be fine at a quieter hour, but the pavement on the main road gives her more room to carry the parcel.',
        'She repeats the directions once. Basavaraj corrects one turn, then lets her go.',
        'I notice that he has not given the same answer twice. The first customer wanted a convenient return with bags. The second wanted a less crowded walk. Both asked about familiar places; their needs changed the route.',
        '**BASAVARAJ:** People ask for the shortest road because that’s the easiest question. Sometimes it isn’t what they mean.',
        'He says he has learned to ask one or two things before giving directions. If someone is carrying something, walking with a child, unfamiliar with the area or trying to reach a particular entrance, the answer can change. He does not need their whole story. He only needs enough to avoid giving an answer that sounds simple and becomes inconvenient.',
        'I order tea and mention that I am still learning the neighbourhood. I recognise the turn towards my grandparents’ lane, the tea stall and the green path, but I do not always know which route makes sense for a particular errand.',
        '**BASAVARAJ:** Sari, that’s normal. Knowing the name of a road and knowing how to use it are different things.',
        'He takes a folded receipt from his pocket and uses the blank back to sketch two lines. It is not a full map: just the main road, the narrow lane, the market entrance and the turn where the shops begin.',
        '**BASAVARAJ:** The main road is wider. The lane is shorter. That’s enough to start with. If you’re carrying two bags, you may want the wider approach. If it’s raining, you may prefer the road where you know the surface. And traffic can change the answer again.',
        'I ask whether he always takes the same route when he drives.',
        '**BASAVARAJ:** No. I have regular routes, but I don’t repeat them blindly. A school trip, a market trip and someone carrying a parcel are three different journeys.',
        'He says a school run can change because a parent is late or a vehicle is parked badly. Market trips change when someone wants to stop near one shop and then walk to another. The route that saves time for the first stop can make the second one awkward.',
        '**BASAVARAJ:** If I ask only, “Where are you going?” I know the destination. If I ask what you need to do when you get there, I know a little more.',
        'A scooter passes the stall and turns towards the lane. Basavaraj watches it go.',
        '**BASAVARAJ:** That person may be going to the market too. They may be carrying nothing. Same destination, different trip.',
        'I mention that I sometimes follow somebody else through the neighbourhood rather than choosing my own way. When I am alone, I hesitate at turns because I am not sure whether the road comes out where I expect.',
        'He asks whether I remember the route back after following someone. I say usually, but not always.',
        '**BASAVARAJ:** Next time, look at one landmark. Not ten. A shop sign, a turn, a compound wall. If you remember every detail, you’ll forget the route before you get home.',
        'He smiles slightly.',
        '**BASAVARAJ:** And if you’re not sure, ask. Nobody is giving marks for knowing every lane.',
        'I tell him I usually prefer a route I recognise, even if it takes a little longer.',
        '**BASAVARAJ:** That’s sensible. Just learn one alternative before you need it.',
        'He points to the landmark at the lane entrance and the wider turn near the market. A road can feel quiet in the morning and become busy when deliveries arrive. If I want to learn an unfamiliar route, he says, I should walk it once in daylight and notice the one place where I would otherwise hesitate.',
        'Before putting the receipt away, he asks where I would send someone who had just arrived in town and wanted to find my grandparents’ house. I start with the tea stall and the turn near the junction. Then I mention the bakery, but I am unsure whether to send them past it or tell them to turn before it.',
        '**BASAVARAJ:** You know the route when you’re walking it. Explaining it is different.',
        'He asks me to imagine the person standing on the main road, unable to see the tea stall. I try again. I describe the shopfront, the turning and the gate. I give too many details and lose the direction halfway through.',
        'Basavaraj listens, then asks which landmark the person would notice first. I say the bakery sign.',
        '**BASAVARAJ:** Good. Start there. One landmark they can see, then the next turn. Don’t give them every wall and every gate. They’ll be looking at the road, not trying to remember your whole speech.',
        'He sketches a simpler line on the receipt: the bakery, the turn, my grandparents’ lane and a small mark for the gate.',
        '**BASAVARAJ:** If they reach the bakery, they can ask again. You don’t have to guide them all the way from here.',
        'I look at the drawing. It is almost embarrassingly simple. I had been trying to prove that I knew the route instead of making it easy for someone else to follow.',
        '**CANDY:** I think I was explaining it the way I remember it, not the way someone else would see it.',
        '**BASAVARAJ:** That’s common. We give directions from inside our own head. The other person is standing somewhere else.',
        'He offers me the sketch. I take it, fold it once and put it in my pocket. It is not a test of whether I have learned the town; it is a useful reminder for the next time someone asks.',
        'The conversation moves away from directions. Basavaraj asks whether I have found a place in town where I like to pause. I mention the tea stall, though I have not decided whether I prefer the morning or evening crowd. He says the tea is good when the kettle has just been filled, but the stall gets noisy once the school traffic passes. He prefers the quieter stretch before the next rush.',
        'A customer comes to the counter and asks for a tea parcel. Basavaraj turns to help. I finish my drink without feeling that I have to keep the conversation going.',
        'As I leave, the road divides around a parked delivery vehicle. One person waits; another takes the wider side. Neither route is universally right. They make a small adjustment and continue.',
        'The town is beginning to feel less like a map I have to memorise and more like a set of places connected by reasons. I do not know every road yet. I know a little more about how to choose one.'
      ].join('\n\n'),
      choices: continuation('I keep Basavaraj’s simple receipt sketch as a reminder. It is useful, not a test of whether I know every road.')
    };
  }

  if (week === 2 && day === 'MONDAY' && period === 'MORNING' && locationId === 'home' && !has(flags, 'c2-15-complete')) {
    return {
      id: 'c2-15-ajjas-morning-observation',
      character: 'ajja',
      speaker: 'Ajja',
      title: 'The hour before the square fills',
      locationId: 'home',
      completeFlag: 'c2-15-complete',
      requiresCharacterPresence: true,
      text: [
        'I leave the house after breakfast, when the lane has started to wake properly but the heat has not settled over it yet. A scooter passes the gate. Somewhere behind one of the compound walls, a pressure cooker releases a short hiss. The square is quiet enough that I can hear the leaves moving above the bench.',
        'The bench is mostly in shade. From where I stand, the path beside it looks wide enough for someone to pass without slowing down. The open patch near the low wall is empty. A paper cup has been left near the base of the tree, and a thin line of water from somebody’s watering can darkens the edge of the paving.',
        'I sit for a minute, not because I need the bench but because I want to see what the place looks like when nobody is using it. A little later, a woman carrying two full shopping bags slows beside a cyclist who has stopped near the bend. She shifts one bag and takes the narrow strip beside the bench. The bag brushes the edge. She turns her shoulder slightly, gets through and continues towards the lane.',
        'Nothing dramatic happens. Nobody argues. The cyclist moves on a moment later. The square becomes quiet again.',
        'A man comes from the lane and sits on the bench. He leaves enough room for someone to pass, but his bag rests near the edge. A woman approaches carrying a folded umbrella. She waits until he lifts the bag onto his lap, then walks through without changing direction. A child later runs across the open patch and stops near the tree. The same place has felt narrow to one person, comfortable to another and irrelevant to someone who only crossed the open patch.',
        'I cannot tell whether the woman with the shopping bags found the detour irritating, whether she takes that route every day, or whether the cyclist happened to stop in an awkward place. I do not know if the bench made the path difficult or if the timing did. I have watched two people use the same space in different ways; I have not proved that the bench always blocks the route.',
        'At home, Ajja is in his usual chair with the newspaper open. He has not been to the square this morning; he is keeping an eye on the lane from the veranda between pages.',
        '**AJJA:** You saw one person having to change direction?',
        'I describe the shopping bags, the cyclist and the narrow space beside the bench. I tell him the path looked wide when I first arrived.',
        '**AJJA:** And then it wasn’t wide enough for the two of them at the same time.',
        'He asks whether the woman had to stop completely. I say she slowed down, moved a bag and went around.',
        '**AJJA:** All right. That is more useful than saying she couldn’t pass. She did pass. She also had to adjust.',
        'He asks if I think the bench should move. I have not thought far enough ahead to know.',
        '**AJJA:** I use it sometimes after my walk. I like being able to sit where I can see the lane. But I don’t want my morning convenience to become everybody else’s rule.',
        'He usually sees the square before it fills. He goes out when the air is cooler and returns before the school traffic becomes busy. The people who use the square later may have a different experience. He does not want to speak for them, and he does not want me to turn one observation into a verdict.',
        '**AJJA:** If you had seen the same thing three mornings in a row, that would be three observations. Still not a final answer, but at least you would know it wasn’t only one awkward moment.',
        'He admits that he likes the bench and that his own preference can colour what he notices. If someone sits comfortably, he remembers that; if somebody has to move around it, he might decide they were in a hurry. He is still going to use the bench, but he is willing to describe his own routine rather than speak for everyone.',
        'He remembers taking me to the lake when I was younger. I remember the birds, but not the pauses between one place and the next. He remembers waiting while I watched them cross the water. Neither version has to replace the other.',
        '**AJJA:** I remember what I saw. You don’t have to remember it the same way.',
        'I tell him I still do not know whether the awkward moment happens often or whether the cyclist simply stopped in an inconvenient place. He nods. The uncertainty is part of what I need to remember, not a reason to invent an answer.',
        '**CANDY:** Would you want the residents to check the same spot at a busier hour?',
        '**AJJA:** Yes. We shouldn’t decide from the quiet hour alone. But I won’t turn my walk into an inspection. If I happen to pass later, I may notice something. Someone who uses the square at that hour may have a better view than I do.',
        'He says the two accounts can both be true. The man could sit comfortably, and the woman could still have to change direction when the path narrowed. One awkward moment does not prove the whole arrangement has failed; one comfortable moment does not prove it works for everyone.',
        '**CANDY:** Would you miss the bench if it moved?',
        '**AJJA:** A little. I like the shade there after my walk, but I could find another place to sit.',
        'I ask what he would tell someone who wanted him to choose a position.',
        '**AJJA:** I’d tell them where I use it, not where it should go. If I decided alone, I would put it where I like it. That’s exactly why I shouldn’t decide alone.',
        'He says that if a resident asks, he will describe where he uses the bench, not where it should go. The residents can listen to different accounts without making one cancel the other. I tell him I am not sure I have enough experience to offer an opinion yet.',
        '**AJJA:** That’s all right. You don’t have to have an opinion about every corner just because you’re staying here.',
        'He asks whether I want to join him on another lake walk. He usually goes Monday, Wednesday, Friday and Sunday afternoons, but he will not wait at the door if I have other plans.',
        '**AJJA:** We can walk without discussing the square, you know.',
        'I say that sounds possible.',
        '**AJJA:** Good. I was beginning to think every conversation this week would be about that bench.',
        'The lane has grown louder by the time I step into the veranda. The observation remains small. It has not become a complaint, a measurement or a decision. It gives the residents a reason to look again, and gives me a first glimpse of how differently a familiar place can be experienced.'
      ].join('\n\n'),
      choices: continuation('I leave the observation as it is: useful, limited and not a verdict. Ajja’s preference for the bench remains his own, and his lake walk invitation stays open.')
    };
  }

  if (week === 2 && day === 'WEDNESDAY' && period === 'MORNING' && locationId === 'green-path' && !has(flags, 'c2-17-complete')) {
    const firstMeeting = !has(flags, 'met-meera');
    const introduction = firstMeeting
      ? '**MEERA:** I’m Meera. I take photographs for work, mostly freelance. You’re staying with Srinivasa uncle, right? I have seen you around, but we haven’t properly met.'
      : '**MEERA:** You came back to the green path. Either you like the shade or you’re beginning to suspect this is where the interesting things happen.';
    const meetingEffects = firstMeeting
      ? [{ character: 'meera' as const, changes: { familiarity: 1, respect: 1 }, memory: 'Candy met Meera on the green path while she was considering how to document the shared square without turning people into unasked-for subjects.', flag: 'met-meera' }]
      : [];

    return {
      id: 'c2-17-meera-photograph-can-wait',
      character: 'meera',
      speaker: 'Meera',
      title: 'A photograph can wait',
      locationId: 'green-path',
      completeFlag: 'c2-17-complete',
      requiresCharacterPresence: true,
      text: [
        'The green path is cooler than the lane. The trees hold the morning shade close to the ground, and a narrow line of rainwater runs through the channel beside the wall. A bicycle leans near the bend.',
        'I notice a camera before I notice the person holding it. Meera stands just beyond the tree’s shade with the camera lowered in one hand. The lens cap is still on. She has chosen a place where she can see the bench and most of the walking path without standing in anyone’s way. She is looking at the space, not through the viewfinder.',
        introduction,
        'She gestures towards the path. “I was going to take a photograph of the layout. I haven’t decided whether I should.” She turns the camera screen towards me. Two pictures are visible. The first is an empty view of the bench and path, taken earlier in the morning. The second includes a person crossing near the edge of the frame. Their face is not clear, but their presence changes the feeling of the image.',
        '**MEERA:** The first one shows where things were. The second one looks more like the place feels when people are here. But I don’t know whether that person would want to become part of my picture.',
        'She is not asking whether the person supports the temporary trial. Those are different questions. Someone might agree with the bench arrangement and still not want to be photographed. Someone might agree to a photograph and still dislike the arrangement.',
        'Meera turns the camera off.',
        '**MEERA:** Ayyo, I don’t want the picture to answer a question nobody asked the person in it.',
        'I ask whether she could simply photograph the space when it is empty.',
        '**MEERA:** Yes. But then I have to be honest about what the picture shows. An empty square at one moment doesn’t mean nobody uses it. It means I took the picture when nobody happened to be in that part of the frame.',
        'She says the residents want a small record of how the shared space looks during the trial, especially if the bench or the open patch changes. It is not a formal report and it is not a vote. Meera offered to take a few consistent photographs because she already carries a camera and knows how to keep the viewpoint steady.',
        'She lifts the camera again, but does not take another picture. Instead, she shifts half a step to the left and studies the screen. A bright patch of water near the wall catches the light and pulls attention away from the bench. From this angle, the path looks wider than it did a moment ago. She moves back to the original position.',
        '**CANDY:** You’re checking the frame even though you already know where you want to stand.',
        '**MEERA:** The place is the same. The picture isn’t. A little change in light can make one thing look more important than it is.',
        'She says that keeping a viewpoint steady does not mean pretending the conditions are identical. The weather, shade and people will change. The useful comparison is that the camera is looking from the same place, so those changes can be seen rather than hidden. She wants the photographs to leave room for the ordinary differences, not make the trial look more orderly than it is.',
        'I ask whether she usually knows what she wants from a photograph before taking it.',
        '**MEERA:** Sometimes. Sometimes I only know what I don’t want to lose. The difficult part is waiting long enough to see whether the picture is actually about that.',
        'She points to the line where the paving meets the green strip. It is not the most attractive part of the frame, but it helps show where the walking route begins. If she crops it out, the bench becomes more prominent and the space looks simpler than it is. She keeps the wider composition.',
        '**MEERA:** A cleaner picture isn’t always a clearer one.',
        'She lowers the camera again. The decision is not dramatic; she has simply found a frame that shows the parts people need to compare without pretending that the square has only one use.',
        '**MEERA:** I can show where the bench was. I can show the shade. I can show whether the path looks clear from this angle. I cannot show that everyone agrees with the arrangement.',
        'A cyclist passes, followed by two people walking in the opposite direction. Meera waits until they have gone before checking the view again. She does not ask anyone to repeat the walk or move aside for the camera.',
        '**MEERA:** I can take another one from the same place. If the bench moves, the difference will be visible. If it doesn’t, that is useful to know too.',
        'Meera asks whether I think she should keep the camera in the same position if she returns after the trial has been running for a while. I say that a fixed viewpoint and a clear date-and-time note would let people compare the physical arrangement without guessing when the photograph was taken.',
        '**MEERA:** That gives the photographs a fair purpose. They can show what changed, not tell people what to think about it.',
        'I add that anyone recognisable in a frame should be asked before the image is used, and that agreeing to a photograph should not be treated as agreeing with the trial itself.',
        '**MEERA:** Yes. Those are two different questions. I can ask someone whether they are comfortable being photographed, but I can’t turn that into approval of the layout.',
        'She looks at the second photograph again. The person in the frame is not recognisable from a distance, but Meera still does not want to use the image simply because it gives the composition more life. She says that if she wants to include a recognisable person later, she will explain where the image may appear and ask directly. A casual smile or a lack of objection will not count as permission.',
        '**CANDY:** And you don’t need to photograph the discussion to show what the layout looks like.',
        '**MEERA:** Exactly. The residents can speak for themselves. The camera doesn’t need to sit between them.',
        'She decides to take one empty-layout photograph from the same position. She records the time, camera angle and weather in her notebook, keeping the frame wide enough to show the walking route even if the bench is not the most attractive part of the composition. The second image stays in her private working folder. It may help her remember the morning, but it will not be used to make a claim about how people feel.',
        'I ask whether she is disappointed about leaving the stronger frame unused.',
        '**MEERA:** A little. It has more life in it. But I don’t want somebody else’s ordinary morning to become decoration just because the composition works.',
        'She checks that the lens cap is back in her pocket, then lowers the camera. She does not write a caption yet; she wants to see what the later photographs actually show before deciding how to describe the sequence.',
        '**MEERA:** I can keep a record without turning it into a verdict.',
        'She mentions that she has another set of photographs at home, taken around town after the rain. They are personal work, not part of the square record or a client delivery. She plans to sort through them later that evening and says I can stop by if I am around; she is still deciding what the pictures are trying to say. I tell her I might. She leaves it as an open invitation, not an appointment I have to keep.'
      ].join('\n\n'),
      choices: continuation('Meera keeps the wider, empty-layout frame for comparison. The image with the passer-by stays private, and her consent decision remains hers.', meetingEffects)
    };
  }

  if (week === 2 && day === 'FRIDAY' && period === 'MORNING' && locationId === 'ananya' && has(flags, 'met-ananya') && !has(flags, 'c2-19-complete')) {
    return {
      id: 'c2-19-ananya-drawing-from-entrance',
      character: 'ananya',
      speaker: 'Ananya',
      title: 'The drawing from the entrance',
      locationId: 'ananya',
      completeFlag: 'c2-19-complete',
      requiresCharacterPresence: true,
      text: [
        'Ananya has two sheets on the table. Neither is marked final. One keeps the bench closer to the tree, where the shade reaches it earlier. The other moves it farther from the walking line, but leaves the seat exposed for part of the afternoon.',
        'The room is clearly used for more than one thing. A pencil case and water bottle have been moved to the far end; a child’s drawing is held to the refrigerator with a magnet. A school notebook and folded fabric remain near the wall. The table has been cleared just enough for the client drawings.',
        '**ANANYA:** It becomes a homework table again when everyone gets back. I have a little window before the afternoon starts.',
        'Her phone lights with a message. The client’s return time has shifted again because of work travel. She puts the phone face down. She has learned not to promise the children a plan around a travel time that may change, but they still make ordinary plans and adjust if needed. It is not a problem she is asking me to solve.',
        'She turns the drawings towards me. The first shows the square from the residential entrance; the second, from the green path. The bench, noticeboard and walking line are visible in both, but the tree and bench overlap in the second view.',
        '**ANANYA:** I could make either one look convincing if I only showed you the drawing.',
        'From the entrance, the open patch seems generous. From the green path, the bench appears closer to the turn. The measurements have not changed; the first thing a person notices has.',
        '**ANANYA:** A person doesn’t arrive from a drawing. They arrive from somewhere.',
        'She says she has learned how easy it is to make a room look calm on a plan. A chair can move three centimetres on paper; someone carrying a laundry basket cannot always move three centimetres sideways in real life. A doorway may meet its measurement and still feel awkward when two people meet there.',
        '**ANANYA:** A drawing is useful because it lets you test an idea before you move anything. It becomes a problem when people treat it as if it has already tested the idea for them.',
        'She points to the two bench positions. The shaded one is comfortable for someone sitting there. The farther one leaves more room for people walking through, but the seat loses some shade later in the day. Neither option solves every use.',
        'I ask which she prefers.',
        '**ANANYA:** I think the route should stay comfortable when the bench is occupied, even if the seat loses some shade later. But I don’t want the residents to mistake my preference for a guarantee.',
        'She writes two questions beneath the sketches: can someone pass comfortably while the bench is occupied, and is there still a useful place to pause when the shade moves? The trial should answer them through ordinary use, not staged demonstrations.',
        'A phone vibrates. Ananya glances at it.',
        '**ANANYA:** I have about twenty minutes before my next call. Enough time to show you this, not enough time to redesign the whole square.',
        'She mentions a client who wanted a room to feel larger without removing furniture. They changed the route through the room instead of changing the number of things in it.',
        '**ANANYA:** People sometimes ask for more space when what they need is a better way through the space they have.',
        'Then she looks back at the drawings.',
        '**ANANYA:** That’s not automatically the answer here. The square isn’t a living room. People aren’t in it for the same reasons or for the same length of time.',
        'I ask whether she would be disappointed if the residents chose the option she likes less.',
        '**ANANYA:** I’d have an opinion. I don’t have to win.',
        'She says a recommendation should be clear enough to question. Hiding her preference would make the options seem identical; presenting it as the only sensible choice would make the decision appear settled before the residents had tested anything.',
        'She asks me to stand near the doorway and look again. From there, the second drawing is easier to understand. She writes “Ananya’s recommendation” beside it and adds the loss-of-shade trade-off. Her preference is visible, but it is not disguised as a measurement or a decision made by everyone.',
        'She lays tracing paper over the drawings and marks two approach lines, one from the residential entrance and one from the green path. They meet near the bench. A small paper rectangle represents the seat. Moving it farther from the tree opens the walking line but reduces the shaded area; moving it back improves the shade and brings the approach lines closer together.',
        '**ANANYA:** There. I can make one problem smaller by making another one bigger.',
        'I ask whether there is a position that avoids the trade-off.',
        '**ANANYA:** Maybe. But if I keep searching for a perfect position on paper, I’ll start believing it exists. The trial is there because the drawing can’t tell us how people actually move.',
        'She writes the two practical questions again in a shorter form: what happens when someone is sitting and another person passes from the green-path side; and whether the shaded seat remains useful when the afternoon sun moves. Beneath them she adds: “Do not ask people to repeat a movement for the drawing.”',
        '**ANANYA:** I don’t want to make someone carry a bag through the same gap five times just so I can feel certain.',
        'The tracing paper makes the uncertainty visible; it does not solve it. Ananya folds it between the drawings and puts everything in a clear sleeve. She will bring the pages to the residents at the next review, but she will not ask Candy to carry them or explain them on her behalf.',
        '**ANANYA:** If someone disagrees with the drawing, I want them to tell me what they actually need from the space. Not just which line they dislike.',
        'Her phone vibrates again. She replies, closes the sketchbook and gathers her things.',
        '**ANANYA:** That’s my twenty minutes gone. Very efficient. I managed to discuss a bench and avoid finishing my client work.',
        'She has chosen to take the break. Now she is returning to her own day.',
        'The drawings stay in their sleeve. They are ready to be tested, not ready to be obeyed.'
      ].join('\n\n'),
      choices: continuation('I leave Ananya’s drawings with her. Her professional preference is clear, but the residents still own the decision and the trial.')
    };
  }



  if (week === 2 && day === 'FRIDAY' && period === 'EVENING' && locationId === 'nayak-home' && !has(flags, 'c2-48-complete')) {
    const firstMeeting = !has(flags, 'met-tara');
    const opening = firstMeeting
      ? '**TARA:** I’m Tara. I live at the Nayak house. We’ve crossed paths, but I don’t think we’ve properly met.'
      : 'Tara gives me a familiar nod, then turns the phone so I can see the two recordings.';
    const meetingEffects = firstMeeting
      ? [{ character: 'tara-nayak' as const, memory: 'Candy met Tara at the Nayak home after her campus performance. She shared two unfinished rehearsal transitions and explained that she wanted the group to give useful feedback without making her responsible for every version.', flag: 'met-tara' }]
      : [];

    return {
      id: 'c2-48-version-she-hasnt-sent',
      character: 'tara-nayak',
      speaker: 'Tara',
      title: 'The version she hasn’t sent',
      locationId: 'nayak-home',
      completeFlag: 'c2-48-complete',
      requiresCharacterPresence: true,
      text: [
        'Tara has a phone propped against a stack of books. Two short audio recordings are open on the screen. She plays the first, stops it, then plays the second.',
        'The difference is small. One version holds the transition for a moment longer. The other moves into the next section sooner.',
        opening,
        '**TARA:** I have listened to these so many times that I can’t tell whether either one sounds normal anymore.',
        'She explains that the group has been trying to make the transition smoother. Everyone agrees it needs a little more space, but they have different ideas about where the pause should sit. Tara has recorded several versions at home. She has not sent them to the group because she is worried they will spend the next rehearsal discussing a detail that might disappear once everyone plays together.',
        '**CANDY:** Why not send both?',
        '**TARA:** Because then they’ll ask which one I prefer. I don’t know. I want them to tell me what they hear before I decide.',
        'She says she used to send a recording only when she thought it was finished. That made feedback feel like a judgement on the whole thing. Now she is trying to share an unfinished section with one clear question, but she is not sure how to do it without making the group listen to every version she has tried.',
        'She plays the first recording again, then the second. In the longer version, there is room to breathe before the next phrase; in the shorter one, the movement feels natural but the entrance arrives sooner.',
        '**CANDY:** They don’t feel like two different answers. More like two ways of getting into the same next part.',
        'Tara looks at the waveform and nods.',
        '**TARA:** That’s what I keep missing when I listen alone. I hear the pause as a gap that needs fixing. In rehearsal, someone else might hear it as the moment they need to come in.',
        'She turns the phone so the screen faces away from me.',
        '**TARA:** Swalpa wait. Listen without looking. Tell me when you think the next part should begin.',
        'She plays the longer version. I tap the table a little too early, then stop when the next phrase arrives.',
        'Tara grins.',
        '**TARA:** Confident. Incorrect, but confident.',
        '**CANDY:** I was testing whether you would notice.',
        '**TARA:** Of course. Very generous of you.',
        'She plays the shorter version. This time I wait longer than I need to. Tara laughs, not unkindly, and taps the beat where the next part actually enters.',
        '**TARA:** That’s the annoying bit. The recording makes you listen for the pause. In the room, somebody has to make the entrance.',
        'She says the group has already tried the transition in two different ways. In one rehearsal, the pause felt too long because the next part was waiting for a cue that never quite arrived. In another, everyone entered so quickly that the previous phrase seemed to disappear before it had finished. Nobody was being difficult. They were listening for different things.',
        'Tara had tried to solve both concerns by changing the length of the pause herself. Each new version made one part feel better and another part feel less certain. She had been collecting preferences instead of finding out what the group was actually trying to hear.',
        '**CANDY:** So they were answering what they liked, not what the transition needed.',
        '**TARA:** Exactly. And I was treating every suggestion like a competition I had to win.',
        'She says that is the part she wants to change. She still likes the longer version. She has spent more time adjusting it, and she would probably be pleased if the group chose it. But she does not want the others to accept it just because she has arrived with the most polished recording.',
        '**TARA:** I want to be right. I also want the piece to work. Those aren’t always the same thing.',
        'She taps the rhythm once, marking the end of the phrase and the place where the next part begins. The group might need a clearer cue, a different balance between parts or simply another attempt with everyone listening for the same thing. A longer pause is one possible response, not automatically the right one.',
        '**CANDY:** You can bring them the problem without bringing them a solution they have to approve.',
        'Tara considers that, then writes a short question in the folder: *Can you hear the next entrance clearly?* Beneath it she adds: *Try both in the full arrangement before choosing.*',
        'She puts the phone down and taps the rhythm against the table, this time without playing either recording. The phrase before the transition comes easily. She hums it once, then repeats it with a small change in emphasis.',
        '**TARA:** This part is fine. I like this part.',
        '**CANDY:** You sound more certain about it.',
        '**TARA:** Because I know what I want it to do. I want it to feel like the whole group is moving together, not like everyone is waiting for me to tell them when to start.',
        'She says she joined the group because she liked the feeling of several people finding the same rhythm. She enjoys getting a difficult passage right, and she still likes the little satisfaction of being the person who notices a mistake first. But if she spends all her time correcting the transition, she misses the part she joined for.',
        '**TARA:** I like getting it right. I also like playing it. Sometimes I forget those are meant to happen in the same room.',
        'She tries the phrase again, softer this time. It is not a performance and she does not ask me to judge it. She seems pleased simply to hear the part without stopping halfway through to inspect the pause.',
        '**CANDY:** That sounded like you were enjoying it again.',
        '**TARA:** Don’t make a big thing of it. I might become unbearable.',
        'She grins and puts the phone away. The next rehearsal can answer the question about the transition. For now, she has remembered that the music is more than the problem she has been trying to fix.',
        '**TARA:** That’s better than asking which one they like. At least then we’re listening for the same thing.',
        'She says she wants to be able to bring an idea she cares about and still let someone else have a better one. If the group finds a stronger transition, she wants that to be because they have heard what it does, not because she has spent the most time defending it.',
        'I ask whether she will be disappointed if they choose the shorter pause.',
        '**TARA:** Maybe for five minutes. Then I’ll get over myself.',
        'She smiles at her own answer. The recordings remain in the folder. She does not send a preview or ask for an immediate response. At the next rehearsal, she will let the group hear both excerpts in sequence and test the transition with the instruments together.',
        'For a moment, she listens to the quiet room as though it might contain the missing entrance. Then she laughs.',
        '**TARA:** I’m doing it again. Trying to rehearse everyone else’s part in my head.',
        '**CANDY:** At least you caught yourself.',
        '**TARA:** That’s progress, apparently.',
        'She puts the phone away. The unfinished versions no longer look like evidence that she has failed to decide. They are material she can bring to the people whose timing matters.',
        'Tara independently decides to bring both versions to rehearsal. Candy’s conversational response does not create a hidden choice or friendship flag, and the group has not chosen a final arrangement.'
      ].join('\n\n'),
      choices: continuation('Tara keeps both versions for the next rehearsal and takes one clear question to the group.', meetingEffects)
    };
  }

  if (week === 2 && day === 'MONDAY' && period === 'EVENING' && locationId === 'home' && !has(flags, 'c2-29-complete')) {
    return {
      id: 'c2-29-edge-of-shade',
      character: 'ajji',
      speaker: 'Ajji',
      title: 'The edge of the shade',
      locationId: 'home',
      completeFlag: 'c2-29-complete',
      requiresCharacterPresence: true,
      text: [
        'The sun is lower now. The shade has moved away from most of the bench and fallen across a strip of paving near the tree. The air is cooler, though the stone still holds some of the day’s warmth.',
        'A person stands beneath the tree to finish a phone call, then moves on. Someone else pauses to adjust a bag before continuing along the path. Neither uses the bench. They are not staying long enough to need a seat; they only need somewhere to stop for a moment without standing in the middle of the route.',
        'The person with the bag looks towards the bench, then chooses the strip of shade beside the tree. They set the bag down long enough to loosen the strap and check that nothing inside has shifted. A second person approaches from the lane and slows, unsure whether the first person is waiting or simply passing through.',
        '**PASSER-BY:** Are you using this bit?',
        'The first person shakes their head and lifts the bag again. They say they are only waiting for a call. The second person nods and stands near the low wall, leaving enough room between them for someone else to pass. Neither asks for the bench to be moved or for another place to be added. They use the space for a minute, then continue in different directions.',
        'I notice how little has to happen for the edge of the square to become useful. The bench is still available, but it is not the answer to every pause. The tree gives someone a place to stand out of the way; the low wall gives another person somewhere to lean. The path remains open because neither person has to occupy its centre.',
        'I stand near the tree and look towards the entrance. The bench is visible, but the path feels narrower because the tree and the seat line up. I move a little to the side. The route opens. From that position, the shaded strip is still available without making the walking line feel like a place where people have to queue.',
        'The person who stopped beneath the tree has already moved on. The square has not been rearranged, but I have noticed a use that would be easy to miss if I only looked at the furniture.',
        'I think about how a drawing might show a bench, a path and a tree as separate objects. It might not show the person who stops for twenty seconds, or the person who waits for someone without wanting to sit. Those moments are not dramatic enough to become a formal activity, but they are still part of how a public place works.',
        'I take my phone out, then realise I have not been waiting for a message. It is only the habit of checking something whenever I stop moving. The screen is quiet. I put it away and let the minute continue without giving it another purpose.',
        'I have been treating the visit as if I should be able to say what I did whenever I get home. I noticed the shade, watched two people pause and changed my own position to see the route differently. None of that needs to become a report. I can remember it without turning it into something I have to explain.',
        'The thought is small, but it lets me stay where I am for a little longer. I do not need to sit on the bench to justify being here, and I do not need to leave just because I have finished looking. The shade is enough for this moment. When I am ready, I can walk home.',
        'I consider whether the bench could move slightly. It might make the tree-side space feel less crowded, but it could also change how much shade reaches the seat. I do not know which trade-off would matter more at another hour. The square is too small to accommodate every use perfectly, but that does not mean every open patch needs a fixed purpose.',
        'I leave without deciding what should be moved. The residents may later choose to keep the edge clear, adjust the bench or leave the arrangement as it is. A quiet evening has given me another way to look at the space, not a final recommendation.',
        'At home, I leave my phone on the desk and open my laptop. I had meant to check one thing, then a video about how phone cameras handle low light catches my attention. The explanation moves from sensor size to exposure and image processing. I pause once to look up a term, then find another video that goes further into it.',
        'I do not notice how much time has passed until the room has grown darker and I hear Ajji moving around in the kitchen. I close the laptop with the last tab still open. I have not made anything or finished a task. I was curious, and that was enough for the evening.',
        'Ajji appears at the doorway with a steel tumbler in her hand. She looks at the laptop, then at me.',
        '**AJJI:** Innu nodta idiya? You’ve been there a while.',
        'I tell her I started with a question about why phone photographs look grainy at night. One explanation led to another, and I ended up reading about sensors and how the camera processes the image.',
        '**AJJI:** So the phone is trying to make the dark look bright?',
        '**CANDY:** A little. It has to gather enough light. If there’s very little, it brightens the picture, but that can make it look rough. And if something moves while it’s taking the picture, it can blur.',
        'She considers that for a moment.',
        '**AJJI:** Then the camera is also waiting for the right moment.',
        '**CANDY:** More or less. Just much faster than we do.',
        'She gives a small nod, not as if she has learned a new subject, but as if the answer is enough for now. Then she looks towards the kitchen.',
        '**AJJI:** Sari, ba. Oota ready. You can explain the rest another day.',
        'I follow her out, leaving the laptop closed and the video unfinished. She has not asked me to fix anything or show her how to use the camera. We have only exchanged a few sentences before dinner, and the evening continues around us.'
      ].join('\n\n'),
      choices: continuation('I leave the laptop closed and follow Ajji to dinner. The observation stays a small part of the evening, not a report or a new responsibility.')
    };
  }


  if (week === 3 && day === 'MONDAY' && period === 'AFTERNOON' && locationId === 'square' && !has(flags, 'c2-25-complete')) {
    return {
      id: 'c2-25-message-for-busy-residents',
      character: 'candy',
      speaker: 'Candy',
      title: 'The message for people who are busy',
      locationId: 'square',
      completeFlag: 'c2-25-complete',
      requiresCharacterPresence: false,
      text: [
        'The noticeboard has collected another layer of paper. A faded tuition notice curls at one corner. Someone has pinned a lost-key message beneath a small advertisement for a tailoring service. The temporary-trial notice is near the middle, where it can be seen from the path without covering the older announcements.',
        'I stop because there is a handwritten note beneath it. It is dated and signed by Kavitha and Sandeep.',
        '**NOTE:** We could not attend the discussion. We understand that the residents are considering a temporary trial. Please do not treat our absence as approval or opposition. If we notice a specific concern, we will raise it when we next speak with a neighbour.',
        'The note is short, but I read it twice. It says they would like the proposal to be easy to understand when they pass through. If they notice a specific problem, they will raise it in the ordinary way they speak with neighbours. They are not volunteering to collect comments from other households or to maintain the noticeboard.',
        'The wording is careful without sounding formal. They are not asking for a separate meeting or demanding that the trial wait for them. They are simply making sure nobody mistakes silence for approval.',
        'The notice above it carries Devika’s revised wording for the proposed trial. It explains that the marked route is intended to remain clear while people may still pause beside the bench if they do not block the route. The contact method for maintenance concerns is not yet settled, and no resident is expected to carry out repairs. The page does not pretend that a permanent arrangement has been approved; any later discussion about expenses or maintenance remains separate from the current trial.',
        'I look from one page to the other. The notice explains the proposed arrangement; the handwritten note explains what cannot be inferred from the people who missed the discussion. People have work, family routines and reasons to be elsewhere. A meeting can be useful without representing everyone. Kavitha and Sandeep’s note is neither approval nor opposition: they know what is being considered, can continue using the space as usual and have not agreed to anything beyond that. The review-date space remains blank; the contact route is unsettled, and no coordinator has been invented.',
        'A person comes through the entrance carrying a folded umbrella. They stop near the board and read the larger heading, then lean closer to the smaller lines. I move a little to one side so they can see the page without having to ask me to move.',
        '**PASSER-BY:** Is this the arrangement they’re considering?',
        'I say that the notice describes it as a proposal; the trial has not started yet. They read the three points again, looking from the words to the square beyond the board.',
        '**PASSER-BY:** So the bench might move?',
        'I tell them that is one of the possibilities the residents are considering. The person looks towards the bench, then back at the page.',
        '**PASSER-BY:** And if something needs fixing?',
        'I read the final line again. The residents have not agreed a contact route yet. I do not know who will receive a report, and the notice does not name anyone.',
        '**CANDY:** It says they’re still deciding how comments should be received. I don’t think there’s a name or number yet.',
        'The person nods. They do not seem angry, only interested in knowing what to do if they notice something. They say they will ask one of the residents when they next see them. That is an ordinary conversation, not a new reporting arrangement.',
        'They read the note from Kavitha and Sandeep as well. Their eyes pause on the sentence about absence not being approval or opposition.',
        '**PASSER-BY:** That’s fair. People aren’t always free when everyone else is.',
        'They fold the umbrella more tightly and continue towards the square. They have not endorsed the trial or objected to it. They have understood what is being considered, what is still undecided and why the notice does not give them a contact that the residents have not agreed to provide.',
        'I remain by the board for another moment. The page cannot answer every question, and it should not pretend to. It gives someone arriving before the trial enough information to understand the proposal and enough honesty to know what remains open. That is more useful than a polished notice that quietly invents certainty.',
        'As I leave the square, the page is still there for the next person who wants to understand what is happening.'
      ].join('\n\n'),
      choices: continuation('I leave the note beside the notice. Kavitha and Sandeep’s absence remains neither approval nor opposition, and no new contact duty is created.')
    };
  }

  if (week === 3 && day === 'WEDNESDAY' && period === 'AFTERNOON' && locationId === 'square' && !has(flags, 'c2-24-complete')) {
    return {
      id: 'c2-24-corner-after-school',
      character: 'candy',
      speaker: 'Candy',
      title: 'The corner after school',
      locationId: 'square',
      completeFlag: 'c2-24-complete',
      requiresCharacterPresence: false,
      text: [
        'The square sounds different after school. Several conversations overlap. A child is explaining something with both hands; another is trying to balance a bottle on the low wall. A school bag rests beside the bench while its owner ties a shoelace. A pair of younger children are moving between the tree and the open patch, making up rules as they go. The rules change every few minutes.',
        'I am coming back from the market street. The air is still damp from yesterday’s rain, but the path has dried in most places. I slow down near the entrance because the square is busier than it was in the morning.',
        'A child steps away from the bench to let someone carrying a parcel pass. Another moves towards the wall, leaving the middle open. The children are not following a plan. They are making small adjustments as they play and move around one another.',
        'The person with the parcel slows near the tree, shifts the bag to the other hand and takes the wider turn. Nobody complains. The movement is ordinary, but I notice how much space it takes when both hands are occupied.',
        'A second person comes through from the green path. They wait while the children finish crossing the open patch, then continue towards the lane. The children move back to their game without being asked. Nobody has claimed the whole square. Nobody is using it in exactly the same way.',
        'I remember being here on earlier visits, though the memory is mostly of being taken somewhere else. Ajja would point out the tree, then the lake, then a shop he thought I might like. I had not paid much attention to how long people stayed in the square or what they did after school. I was a visitor being shown the neighbourhood. The children here are not visiting. They are using a familiar place in the middle of an ordinary day.',
        'A school bag is moved from the bench to the low wall. Someone sits for a minute, then gets up when a friend calls. The bench is not occupied for long, but it matters while it is being used. The open patch is not formally a play area, but it gives the children room to turn without running into the people walking through.',
        'A child near the wall glances at the bench and asks another child whether it is going to move. The other shrugs. I realise I do not know the answer either. The trial is temporary, and the residents have not decided on a permanent arrangement. I cannot promise that the bench will stay where it is. I cannot promise that the open patch will remain exactly as it looks now.',
        'The children begin a new game. One uses the low wall as a starting line and says the tree is the finish. Another points out that anyone running straight across would cut through the space where people are walking. They stop to argue about whether the game should go around the bench or behind it.',
        'The first child says the route is too long if they go behind the bench. The second says it is not a race if somebody has to stop whenever a person passes. They try a different arrangement: the tree stays the finish, but the route bends around the open patch. The child who wanted the shorter route tests it once, then changes the starting point so the others have enough room to turn.',
        'A smaller child comes back from the lane and watches for a moment without joining. One of the others notices and asks whether they want to play. The child nods, then points to the route around the bench and says they do not want to run. The first child says the game is a race. Another says they can do one round slowly and one quickly, but the child who suggested the change complains that it will take too long.',
        'They argue for a few seconds about whether walking counts. The smaller child starts to move away, and the others realise they have not actually explained the game. One of them demonstrates the route at a walking pace, stopping where the path meets the open patch. The new child follows, then changes the finish point so nobody has to cross the place where people are passing.',
        'The first child still wants a race. They decide that the next round can be fast for anyone who wants to run, while the walking version stays available. It is not a perfectly fair rule; two children disagree about whether the same points should count. They begin anyway, then stop halfway through to argue about the score. A moment later, one of them laughs and starts again.',
        'The game has changed because another child wanted to join, but it has not become a lesson about inclusion. They are still trying to make the rules work for themselves. The game belongs to them, yet it has to fit around people passing through; they are not thinking about the temporary trial or the residents’ drawings.',
        'That uncertainty feels different when I am standing here watching people use the space. On paper, the choices are a pair of drawings. Here, each choice is also somebody’s pause, somebody’s route home, a game that stops and starts, a person carrying something awkwardly.',
        'The square is shared by people whose needs change from one minute to the next. A child may want room to turn. Someone carrying groceries may need a wider passage. A person sitting on the bench may want shade without feeling in the way. Someone passing through may not want to stop at all.',
        'I stay a little longer. The smaller child takes another turn at walking pace. The others still disagree about scoring, but leave the route open as they argue.',
        'The bench and open patch are used, then left clear. No single moment settles the layout: someone turning sideways does not make the bench wrong, just as a comfortable seat does not prove it right. I leave without taking a photograph or writing a report, carrying the afternoon as another part of the picture.'
      ].join('\n\n'),
      choices: continuation('I leave the children to their game. Their changing rules are their own; the scene is an observation, not a request for them to decide the square’s layout.')
    };
  }

  if (week === 3 && day === 'THURSDAY' && period === 'AFTERNOON' && locationId === 'square' && !has(flags, 'c2-22-complete')) {
    const devikaCallback = has(flags, 'c2-43-complete')
      ? has(flags, 'c2-devika-clear')
        ? 'The note keeps the unavailability exception in the main text, not in a footnote. Someone who cannot attend a future voluntary arrangement should not have to ask permission to be treated as unavailable.'
        : has(flags, 'c2-devika-sequence')
          ? 'A short line separates the current trial from any future maintenance agreement. There is no rota or repair duty hidden inside the notice.'
          : has(flags, 'c2-devika-plain')
            ? 'The note is shorter, but the sentence saying no resident is expected to carry out repairs remains.'
            : has(flags, 'c2-devika-task-swap')
              ? 'A small note says task-based help could be discussed only if residents later choose to organise voluntary help. It is not part of the current trial.'
              : ''
      : '';
    return {
      id: 'c2-22-notice-for-someone-arriving-late',
      character: 'candy',
      speaker: 'Candy',
      title: 'A notice for someone arriving late',
      locationId: 'square',
      completeFlag: 'c2-22-complete',
      requiresCharacterPresence: false,
      text: [
        'A draft notice is pinned to the existing board at eye level. It has a large heading, a simple diagram and three short lines.',
        '*Shared square — proposed temporary layout trial (Saturday 27 June).*',
        '- The bench may be moved during the planned trial.',
        '- The trial will test whether the marked walking route stays clear.',
        '- No permanent arrangement has been decided.',
        'A short wording note from Devika is clipped beneath the draft. It says the wording was sent for checking while the layout is still easy to change, and contains two versions of one sentence.',
        '*Residents will keep the square clear and make sure the shared area is maintained.*',
        '*During the trial, please keep the marked walking route clear. People may pause beside the bench when doing so does not block the route. The residents have not yet agreed a contact route for maintenance concerns. No resident is expected to carry out repairs.*',
        devikaCallback,
        'I read the heading first. I understand that a temporary trial is being planned, but I do not know where the marked route begins, who decided to move the bench or how long the trial will last. The diagram shows the bench and route, but the arrow is small. The review date is missing and the contact box is empty because the residents have not agreed who, if anyone, should receive comments.',
        'The note from Devika makes another problem visible. A sentence can look friendly and still assign work. The notice must not imply that every resident has accepted a maintenance rota, or that reporting a concern means following it until it is fixed.',
                "I read the word “may” again. It is doing more work than it looks like. The notice does not say the bench will be removed, or that the seat is closed. It says it may be moved during a temporary trial. That leaves room for the residents to test a position and decide later, instead of pretending the drawing has already settled the question. Someone arriving without the earlier conversations should be able to understand that this is a trial, not a permanent change.",
        "I look at the diagram from the entrance, then from the green-path side. From one angle the arrow seems to stop beside the bench; from the other it points through the narrow gap. I can work out what it means because I know the square, but someone who has not heard the conversations may not. The notice says the route should stay clear, but it could show where the route begins more clearly. A diagram should help a person orient themselves, not make them guess which line matters.",
        "The wording about the bench leaves a practical question. If it may be moved, can someone still sit there during the trial? The note says people may pause beside it when doing so does not block the route. That preserves ordinary use without promising that every position will work. It does not say the bench is reserved for anyone, or that people should avoid the area. The difference matters to a person who relies on that seat while waiting or resting.",
        "The empty contact box looks unfinished at first. I imagine someone expecting a name or number and finding nothing. But the residents have not agreed who should receive comments. Filling it with one person's details would make that person responsible before they had accepted anything. A review date would be another promise; it should not appear until the residents have decided when and how to review the trial. Leaving both blank is more honest than inventing a contact or deadline.",
        "I think about the maintenance line again. It asks people to keep the route clear, not to repair the bench, sweep the square or take responsibility for every problem. Someone can still speak to a resident when they see one, but the notice does not create a reporting channel. It is better to leave that distinction visible than to make the page sound complete by inventing a process. If residents later agree on a voluntary arrangement, it can be explained separately.",
        "From a few steps back, the heading and date are easy to see; the smaller text takes longer. A person arriving late should be able to tell what is planned, when it is planned, and whether the arrangement is permanent before reading every detail. The page does not need to retell the conversations that came before it. It needs to orient someone without making them feel they have agreed to anything or inherited a task.",
        'I do not fill the blank contact box or invent a review date. I leave the draft for the residents to review. The notice can explain what is planned without pretending that every question has an answer.',
        'The person arriving late has not been asked to catch up on every conversation. They can understand that a temporary layout is planned for testing, what the proposed change is and which details are still awaiting a decision. The open questions belong to the residents who use the square, and I have no reason to answer them on their behalf or turn a draft into a decision.'
      ].filter(Boolean).join('\n\n'),
      choices: continuation('I leave the draft as a clear proposal, not a final notice. No contact route, review date or repair responsibility is invented.')
    };
  }

  if (week === 3 && day === 'FRIDAY' && period === 'AFTERNOON' && locationId === 'square' && !has(flags, 'c2-36-complete')) {
    return {
      id: 'c2-36-day-before-the-trial',
      character: 'candy',
      speaker: 'Candy',
      title: 'The day before the trial',
      locationId: 'square',
      completeFlag: 'c2-36-complete',
      requiresCharacterPresence: false,
      text: [
        'The square looks almost unchanged. The bench is still where it was earlier in the week. The noticeboard has a cleaner sheet, but the old pinholes remain around its edges. A temporary mark sits beside the bench, faint enough that someone could miss it if they were not looking.',
        'I stop near the entrance and read the notice. It says the layout will be tried tomorrow, not finalised. The walking route should remain clear. The bench may be adjusted. The review date is still waiting to be confirmed.',
        'A person comes through from the lane with a folded shopping bag. They stop at the board and read the heading, then look towards the bench.',
        '**PASSER-BY:** Are they moving that tomorrow?',
        'I say the residents are trying a temporary arrangement tomorrow. The note says the bench may be adjusted, but it does not say that a permanent change has been decided. I do not know who will be here tomorrow or exactly what they will try.',
        'The person looks at the seat again. They say they sometimes wait there for someone after work. The shade is useful at that hour, but they have also had to move their bag when people come through behind them. They are not asking me to take a message or promise that the bench will stay. They only want to know whether the notice means the seat is no longer for ordinary use.',
        'I read the line again. It says the route should remain clear; it does not say that people cannot sit or pause. I tell them that is how I understand it. The person nods, folds the shopping bag more tightly and continues towards the market lane.',
        'I could try to explain what the residents should do with that comment, but I do not know enough to do that. The notice describes tomorrow’s temporary trial, not every answer someone might want; the person’s question can remain a question.',
        'I walk through the space as I normally would. The path is clear. From the entrance, the notice is easy to see. From the green-path side, I have to turn slightly to read it. I stop beside the bench, then walk around it with enough distance to avoid brushing the edge.',
        'I sit for a moment. The shade is comfortable. From the seat, I can see the lane and the entrance. When I stand, the route looks narrower than it did while I was sitting. I try the approach from the other side. It is not difficult, but I notice that I naturally move closer to the tree.',
        'I shift my bag from the side of the bench to my lap before standing again. It is a small movement, but it changes how much room I take up while getting to my feet. If someone had been coming through at that moment, they might have waited half a second or chosen the other side. Neither response would mean the seat was in the wrong place. It would mean two ordinary uses had met at the same point.',
        'I sit again, this time leaving the bag beside my feet rather than across the bench. The route looks a little different. I can still reach it comfortably, and there is more space for someone approaching from the entrance. I do not know whether that is how another person would sit, or whether they would carry something larger. I only know that my own position changed the space around the seat.',
        'For the first time, I understand why an empty drawing cannot settle this. It can show where the bench stands, but not how a person gets up with a bag or how the route feels to someone passing. Ananya’s drawings made the trade-off visible; sitting and standing here lets me test it from inside.',
        'I look at the temporary mark beside the bench. It is only a reference. It does not mean that every movement away from it is a mistake. Someone may need to shift the bench slightly to make room for a bag or to sit in a different patch of shade. The useful question is whether the route remains clear and whether the place still works for the people using it.',
        'I walk towards the green path and look back once. The square remains somewhere to sit, wait, cross or pause. Tomorrow is not a launch or vote, just an ordinary day that may reveal something nobody thought to ask. I can leave the question open without deciding what counts as success. I am here as an ordinary user, not an organiser or an assigned observer.'
      ].join('\n\n'),
      choices: continuation('I leave tomorrow open. I am here as an ordinary user, not an organiser or an assigned observer.')
    };
  }







  if (week === 2 && day === 'SATURDAY' && period === 'MORNING' && locationId === 'market' && !has(flags, 'c2-65-complete') && !has(flags, 'chapter-two-complete')) {
    const rameshGreeting = has(flags, 'c2-50-complete')
      ? 'Near the produce tables, Ramesh recognises me and gives a brief greeting while sorting vegetables into smaller bundles for a customer. He does not ask me to help; he is already in the middle of his morning work.'
      : 'Near the produce tables, a vendor sorts vegetables into smaller bundles while talking with a customer. I keep walking without assuming we have met.';
    const discoveryEffects: CharacterArcEvent['choices'][number]['effects'] = has(flags, 'visited-market')
      ? []
      : [{ flag: 'visited-market' }];

    return {
      id: 'c2-65-market-under-awnings',
      character: 'candy',
      speaker: 'Narration',
      title: 'The market under the awnings',
      locationId: 'market',
      completeFlag: 'c2-65-complete',
      requiresCharacterPresence: false,
      text: [
        'The market is busier than it was when I came with Ajji earlier in the week. The awnings have been pulled farther over the stalls, and a few strings of small paper decorations hang between the poles. The rain has not started, but the air carries the damp smell that arrives before it.',
        'Someone has set out baskets of seasonal fruit near the entrance. A stall farther along has small packets of roasted snacks, and another has handmade cloth bags, simple wooden toys and notebooks with stitched covers. Nothing looks especially expensive or carefully arranged for photographs. The stalls are practical, colourful and a little crowded in the way a market becomes when people have time to browse.',
        'A woman compares two bunches of greens, asks which will keep longer, then chooses the smaller one. A man carrying a folded umbrella stops to greet someone he knows. Two children try to decide whether a wooden spinning top is worth waiting for. The vendor lets them test it on a flat board, and the top wobbles once before settling into a slow turn.',
        'I walk between the stalls without trying to cover the whole market. The smell of hot oil reaches me from the food section. A vendor is turning small snacks in a pan while another person packs them into paper sleeves. The sound of conversation rises and falls beneath the awnings. Kannada carries from one stall to another, mixed with English when someone asks about a product or gives directions to a friend.',
        rameshGreeting,
        'A little farther along, the handmade stall has notebooks with different paper colours. I pause to look at the covers, then move on. The market is not asking me to buy anything or complete a route. People are here for different reasons, and most of them are carrying on with their own morning.',
        'I stop near a table of small clay cups. The vendor has arranged them by size, with the smallest ones close to the front. A customer asks whether they are all made locally. The vendor explains that some came from a nearby workshop and others from a family that makes them in smaller batches. The customer chooses one, turns it over to inspect the base and places it back carefully.',
        'There is no stage or announcement drawing everyone into one place. The festival is made from small things: people staying longer than they intended, stalls offering something seasonal, familiar faces meeting between errands. A few neighbours have come with family members. Others are here alone. Some buy things; some only look.',
        'A light breeze moves through the awnings. One of the paper decorations lifts and taps against the pole. The stallholder reaches up to secure it with another piece of string. Nobody stops the market to watch. The conversation at the next table continues, and a child asks whether the snack is too spicy before deciding to try a small piece.',
        'I take a sample when it is offered. It is warm, crisp at the edge and softer in the middle. The spice arrives after the first bite rather than all at once. I drink a little water and keep walking.',
        'At the end of the row, I can see the road leading back towards the neighbourhood. The market has not changed the town into somewhere unfamiliar. It has made a familiar place busier for a few hours, with more voices under the awnings and more reasons for people to stop.',
        'I leave before the crowd thickens. Behind me, the vendors continue arranging their tables and greeting the next people who arrive. The market will stay open later than usual today, but I do not need to spend the whole day here to have been part of it.'
      ].join('\n\n'),
      choices: continuation('I leave the market before the crowd thickens. The seasonal gathering continues without needing me to finish anything here.', discoveryEffects)
    };
  }

  return null;
}


export function getChapterTwoTaraMainlineEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  if (week === 3 && day === 'SATURDAY' && period === 'EVENING' && locationId === 'square' && !has(flags, 'chapter-two-complete') && !has(flags, 'c2-37-complete')) {
    const firstMeeting = !has(flags, 'met-tara');
    const opening = firstMeeting
      ? '**TARA:** I’m Tara. I live at the Nayak house. We’ve crossed paths, but I don’t think we’ve properly met.'
      : 'Tara is sitting near the edge of the square with her bag beside her. She has come from rehearsal and is taking a few minutes before heading home. A folded sheet of music sticks out of the side pocket.';
    const rehearsalCallback = has(flags, 'c2-48-complete')
      ? 'Tara says she brought both versions to rehearsal as planned. The group listened to them in context. They did not vote on which recording sounded better; they tried the longer pause and the shorter entrance with the instruments together.'
      : 'Tara gives a brief recap: she had been deciding whether to send a preview or wait until the group could hear the transition together. She had two unfinished versions, one with a longer pause and one that moved into the next section sooner.';
    const meetingEffects = firstMeeting
      ? [{ character: 'tara-nayak' as const, memory: 'Candy met Tara at the square after her music-group rehearsal. She spoke about the first temporary layout trial and how her group tested two versions of a transition without treating either as a final answer.', flag: 'met-tara' }]
      : [];

    return {
      id: 'c2-37-hour-after-first-try',
      character: 'tara-nayak',
      speaker: 'Tara',
      title: 'The hour after the first try',
      locationId: 'square',
      completeFlag: 'c2-37-complete',
      requiresCharacterPresence: true,
      text: [
        'The square is quieter now. The chalk is faint in one place where shoes have crossed it. The bench has shifted a little from where it began, not enough to make the layout unrecognisable, but enough to show that people have adjusted it while using the space.',
        opening,
        '**TARA:** I saw the bench was in a different place when I came through earlier. Is that part of the trial?',
        'I explain that the residents are trying a temporary arrangement. The first day has not produced a final answer. The path looked clear while the bench was empty; once someone sat down, a person carrying a bag had to slow and wait for the seated person to move their bag.',
        '**TARA:** So it worked, but not in exactly the same way for everyone.',
        'I say that is about right.',
        'She watches someone cross the square, then looks back at me.',
        '**TARA:** That’s a useful difference. If you only ask whether people got through, the answer is yes. If you ask whether they had to change what they were doing, you get a little more information.',
        'She tells me the group had a similar moment during rehearsal. They tried a transition that sounded fine when one person played it alone, then felt crowded when everyone joined in. Nobody had made a mistake. The arrangement simply needed another look.',
        '**TARA:** You only find that out when people actually use it.',
        'I ask whether the rehearsal went badly.',
        '**TARA:** No. It went fine. That’s why it was annoying. It was almost right, which means you can spend ages changing tiny things that nobody else notices.',
        'She says one part of the arrangement keeps pulling her attention. When she plays it alone, the transition feels smooth. When the group comes in, she has to choose between holding her part steady and listening for the others. She remembers the two short versions she recorded earlier in the week.',
        rehearsalCallback,
        'One player suggested keeping Tara’s opening and changing only the transition. Tara says she disliked the suggestion for about thirty seconds. She had spent the most time on the longer version, and part of her wanted the group to recognise that effort by choosing it. But they tried the suggestion anyway. One person let the last note ring a little longer; another waited for it to fade before beginning the next phrase. The transition felt less like a gap that needed filling and more like a moment when everyone had to listen.',
        'It was not perfect. When they played the full section with more energy, the shorter entrance still worked better. When they played it softly, the longer space gave the next phrase room to arrive. Tara had been trying to choose one recording as if the piece would sound the same every time. The group had shown her that the transition changed with the way they played the rest of it.',
        '**TARA:** It was irritating how much better the middle sounded when somebody else touched it.',
        'She smiles. She is pleased with the result, though letting the group change her work was not easy. The opening still carries the shape she wanted; the revised transition gives everyone room to listen.',
        'She says there was another part of the rehearsal she had not expected to enjoy. Once they stopped comparing the recordings and played the whole section, she could hear details that had been invisible when she listened alone. One person left a little more space before the next phrase. Another held the final note longer than she had in her recording. Neither change was written into her version, but both helped the transition feel like one shared movement instead of two pieces joined together.',
        '**TARA:** I used to think I had to know exactly what I wanted before I brought something to the group. Otherwise I was wasting their time.',
        'She still wants to arrive with an idea clear enough for people to try. She does not want the rehearsal to become a room where everyone guesses what she means. But she is beginning to see that a first version can be specific without being complete. It gives the others something real to respond to; their suggestions can change its shape without erasing the work that came before.',
        'I ask whether it is difficult to hear a part she wrote played differently from the way she imagined it.',
        '**TARA:** Sometimes. Especially when I know exactly where I wanted the sound to land. But then somebody plays it another way and I hear a possibility I didn’t make room for.',
        'She turns the folded sheet over and looks at the pencil marks on the back. They are not corrections so much as reminders: listen to the entrance, leave room after the phrase, don’t rush the next part. She wants to bring those reminders to the next rehearsal, but not as instructions for everyone else. They are things she wants to pay attention to herself.',
        '**TARA:** I wanted the whole thing to be mine because I’d spent time on it. But the group has to play it, not just listen to me explain it.',
        'I tell her that keeping the part that works and changing the part that doesn’t is still a decision she helped make. She nods. She does not have to defend every note to prove she contributed something.',
        '**TARA:** I can keep adjusting it forever if I don’t stop myself. But I don’t have to decide alone, either.',
        'Tara says the first run was useful, even though it was not perfect. One moment stood out: when the bench was occupied, the walking route narrowed enough that someone had to adjust their path. She does not call the whole trial a success or failure. One moment can show where the next observation should happen without proving that the entire arrangement is wrong.',
        '**CANDY:** Would you move the bench back straight away?',
        '**TARA:** Not from one moment. I’d want to know whether it happened again, and whether it changed at another hour. A first rehearsal wouldn’t make me rewrite the whole arrangement.',
        'She says her group can keep the current version for one more full rehearsal and listen for the same problem in context. If it happens again, they can compare the two attempts. If it does not, they will still have learned something about the arrangement.',
        'Tara checks that the rehearsal note is saved, then puts her phone away without replaying the recording. The group has already chosen a version to work with; she will listen at the next rehearsal before deciding whether anything needs changing.',
        'The residents’ observation is still one observation. Tara’s rehearsal decision is one current version, not a permanent answer. Both can be useful without becoming a verdict.'
      ].join('\n\n'),
      choices: continuation('Tara keeps the rehearsal decision with her group. The trial observation remains limited, and neither becomes a permanent answer.', meetingEffects)
    };
  }
  return null;
}
