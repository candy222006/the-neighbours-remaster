import type { PersonalActivityEvent } from '../world/personal-activities';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

/**
 * C2-62 is the quiet family midpoint after the Shetty-home visit on
 * Wednesday 24 June 2026. It records the book's move from the bag to the
 * drawer, which C2-84 later uses for its attended/missed continuity.
 */
export function getChapterTwoFamilyMidpointEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[]
): PersonalActivityEvent | null {
  if (
    dayIndex !== 16 ||
    periodIndex !== 3 ||
    locationId !== 'home' ||
    !has(flags, 'c2-20-complete') ||
    has(flags, 'c2-62-complete') ||
    has(flags, 'chapter-two-complete')
  ) return null;

  const text = [
    'The house has settled by the time I come in. The kitchen light is still on. I put my keys on the small shelf and go in for water.',
    'Ajji is wiping the counter. The vessels are on the rack, and tomorrow’s food is covered. She looks up.',
    '“You’re back. Did you eat something there?”',
    'I say I did. She checks that I am filling the bottle rather than looking for another meal, then moves aside so I can reach the tap. A steel plate is drying near the window. She turns it once, decides it can stay and switches off the smaller light.',
    '“Keep the bottle away from the edge. Somebody will knock it down.”',
    'I move it towards the centre. She nods, satisfied, and carries the cloth to the sink. It is the sort of correction that belongs to a house where people have stopped treating every small thing as a conversation.',
    'Ajja is on the veranda with the newspaper folded beside him. His glasses are off. He is cleaning one lens with the corner of his handkerchief.',
    '“You went to the Shetty house?”',
    'I tell him I went to see Kabir’s model. The bus can make the turn past the tree now, and Kabir is still deciding what to do with the open patch.',
    'Ajja smiles. “He’ll change it again tomorrow. That’s how he finds out what works.”',
    'He does not ask me to describe every part. He has understood enough, and the model belongs to Kabir. Ajja puts his glasses back on and returns to the page.',
    'I sit in the other chair. The veranda is cooler now. A gate closes somewhere down the lane; a scooter passes and fades towards the main road.',
    'Ajja asks whether I am getting used to the house. I say mostly, though I still look for things in the places I remember from earlier visits.',
    '“We have moved a few things. Your grandmother says it makes the house easier to use. I say she gets bored of seeing the same arrangement.”',
    'From the kitchen, Ajji answers without looking up. “You can find your newspaper because I leave it where you put it. That is not the same thing.”',
    'Ajja glances towards the doorway. “The house has its own arguments. You don’t have to join all of them.”',
    'I laugh. Ajji comes out with a small bowl of fruit and puts it on the table. There are only a few pieces left from the afternoon. I take one. Ajja takes another, then asks whether she has kept some for herself.',
    '“I have. You don’t have to inspect the bowl.”',
    'She sits for a moment. The kitchen is finished for the night; she has chosen to rest rather than being summoned by us.',
    'I look towards the room where my bag is still open. Some clothes are in the drawer now. The charger is on the bedside table, but the book is still inside the bag.',
    '“Did you expect me to settle in faster?” I ask.',
    'Ajji asks what I mean. I tell them that they cleared the drawer and made space for me. I know they wanted me to stay, but I sometimes wait for somebody to tell me what we are doing next. I do not want them to feel they have to rearrange every evening because I am here.',
    'Ajja folds the newspaper. “We asked you to come because we wanted you here. Not because we needed you to fill a space.”',
    'He says the house has been running for years. Ajji knows what she wants to finish before dinner; he knows when he wants to read or go out. Their routines do not need to change just because I am staying longer.',
    '“A short visit makes everyone plan. A longer stay gives us time to stop planning so much.”',
    'Ajji says the drawer is there because it is useful to have somewhere for my things. It is not an instruction to unpack everything.',
    '“Leave the book in the bag if you like. It will still be there tomorrow.”',
    'I tell them I thought a longer stay might make me feel less like a visitor. Instead, I sometimes feel as though I am waiting for the house to tell me where I belong.',
    'Ajja looks at me for a moment before answering. “You can have your own day while we have ours. That is part of living in the same house.”',
    'Ajji says she likes having me at the table, but she does not want to cook a special meal every evening or guess what I might want. She would rather make the food they usually eat and let me join them. If I want something different, I can say so.',
    '“If you want to help, you can. If you don’t, sit and eat. I am not keeping a score.”',
    'I smile. I tell her I was not expecting one.',
    '“Good. I would lose the paper before the week was over.”',
    'Ajja laughs. He says she would remember every item without writing it down and deny that she had been keeping track. Ajji tells him he has used that joke for years. He says it remains accurate.',
    'The conversation drifts. Ajja asks whether the walk with him would still interest me if I did not feel obliged to go. I say yes, when I feel like it. He nods.',
    '“Then come when you want. If you don’t, I’ll still go. A routine should be pleasant, not something another person has to maintain for you.”',
    'Ajji gathers the empty bowl. She asks whether I have enough water for the night. I lift the bottle. She nods and goes upstairs.',
    'Ajja folds the newspaper and leaves the last page for tomorrow. He does not need to finish it tonight. When he gets up, he takes his glasses with him and tells me goodnight without asking what I plan to do next.',
    'I return to my room. The bag is still open on the chair. I take the book out and put it in the drawer. The rest can stay where it is.',
    'Ajji’s voice comes from the stairwell before I sit down again. “You used to bring a book every time you came here.”',
    'I look towards the doorway. “I don’t remember finishing any of them.”',
    '“You didn’t. You would keep it in your bag until the last evening, then suddenly read half of it.”',
    'Ajja pauses on his way down the hall. “And you used to tell me the ending afterwards, whether I had asked or not.”',
    '“I thought you weren’t listening.”',
    '“I was listening. I just didn’t always understand why you were telling me the ending before I knew the beginning.”',
    'Ajji laughs from the stairs. I remember taking the book out of the bag and putting it in the drawer beside the folded clothes. I look at it there now. I had not remembered that habit until she mentioned it. Maybe I liked knowing it was there, something familiar I could take out when the visit was nearly over. This time I have put it away on the first night I felt like reading it. That does not make the stay permanent, and it does not mean I have to decide how long I belong here. It is only a book in a drawer, where I can find it tomorrow.',
    'The laptop is still in its sleeve. I take it out and set it on the desk, more out of habit than a plan. A science video I saved earlier is paused halfway through an explanation of gravity assists. I rewind a few seconds because I missed the diagram while reading the captions. The presenter explains how a spacecraft can change its path by passing a planet, using the planet’s motion rather than carrying all the fuel it would otherwise need.',
    'I watch the diagram again. Then I let the video continue. One section leads into another, and for a while I stop noticing the quiet outside my door. I am not looking anything up for the square or trying to turn the evening into something useful. I just want to understand how the manoeuvre works.',
    'Ajja passes the open doorway on his way to his room. He pauses when he hears the audio. “Is that one of those explanations that takes an hour to reach the point?”',
    '“It has already taken forty minutes to get here.”',
    'He looks at the moving diagram for a moment. “Then it must be important.”',
    'I tell him it is about how spacecraft use a planet’s movement to change direction. He nods, then looks back at the diagram.',
    '“So the planet pulls it towards itself?”',
    'I say yes, but the spacecraft does not simply fall into it. It passes at a distance, and the planet’s gravity bends its path. Because the planet is moving too, the spacecraft can leave with a different speed and direction compared with where it started.',
    'Ajja studies the coloured line on the screen. He asks whether the spacecraft has to aim at the planet exactly. I explain that the path has to be planned very carefully; getting the distance and angle wrong would change the result. The diagram makes it look like a neat curve, but the actual calculation is much more complicated.',
    '“It borrows the movement without taking the planet anywhere.”',
    'I laugh and say that is one way to put it. The planet barely notices, while the spacecraft gets a different route. He repeats the phrase under his breath, as if testing whether it makes sense, then looks at the time.',
    '“All right. Don’t let me interrupt the planet. I’ll ask you tomorrow if I remember what I wanted to ask.”',
    'He continues down the hall. I watch until the next natural break, then save the video and close the laptop. The time is later than I expected. I put the phone face down and leave the next section for another night.',
    'It is a small change, but it is mine. Nobody has asked me to unpack everything, join every routine or prove that I am settling in. I can come home, get water, sit with them for a while, spend an hour following something that interests me and go upstairs when I am ready. The house has made room for me without making itself revolve around me.'
  ].join('\n\n');

  return {
    id: 'c2-62-house-after-last-light',
    title: 'The house after the last light',
    category: 'personal',
    completeFlag: 'c2-62-complete',
    text,
    choices: [{
      label: 'Continue.',
      response: 'The book is in the drawer, and the rest of the evening can stay ordinary. I can return to the page whenever I want.',
      flag: 'c2-62-book-put-away'
    }]
  };
}
