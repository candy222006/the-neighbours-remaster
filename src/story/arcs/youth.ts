import type { CharacterKey, ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent, CharacterArcChoice } from './types';

type YouthKey = 'isha-shetty' | 'kabir-shetty' | 'rohan-nayak' | 'tara-nayak';

function effect(
  character: YouthKey,
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): ChoiceEffect[] {
  return [{ character, changes, memory, flag }];
}

function event(
  id: string,
  character: YouthKey,
  speaker: string,
  title: string,
  locationId: LocationId,
  completeFlag: string,
  text: string,
  choices: CharacterArcChoice[],
  ending?: string
): CharacterArcEvent {
  return { id, character: character as CharacterKey, speaker, title, locationId, completeFlag, text, choices, ending };
}

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

export function getIshaArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[]): CharacterArcEvent | null {
  const key: YouthKey = 'isha-shetty';
  if (!has(flags, 'met-isha')) {
    if (!['TUESDAY', 'THURSDAY'].includes(day) || period !== 'AFTERNOON' || locationId !== 'shetty-home') return null;
    return event('isha-first-meeting', key, 'Isha', 'A layout still in progress', 'shetty-home', 'met-isha',
      'Isha is sitting at the dining table with a notebook, two rough printouts and a phone propped against a steel tumbler. She is studying the same page from a distance, then leaning in to change one line. “Sorry, I thought you were coming in with Amma.” She moves a stack of paper aside. “I am trying to make a poster for our visual communication studio. The brief is simple: explain a campus event without making the page look like a noticeboard exploded.” She turns the drafts towards me. One is bright and crowded; the other has more space but feels almost too quiet. “I keep changing the heading. Everyone has an opinion about the colours. I want to know what you notice first, before I tell you what I intended.”',
      [
        { label: 'Ask what she wants a person to understand first.', response: '“That is the question I should be asking myself. If the event name is the first thing people miss, the rest is decoration.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy asked Isha about the purpose behind her visual communication project.', 'isha-first-purpose') },
        { label: 'Tell her which draft catches your eye, then explain why.', response: '“At least that is a reason I can work with. I would rather hear why something reads clearly than get another vote for a colour.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy gave Isha specific, considered feedback on her first poster drafts.', 'isha-first-feedback') },
        { label: 'Say you are not much of a design critic, but offer to be her test reader.', response: '“A test reader is actually useful. You do not have to know the software to tell me where the information gets confusing.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy offered to test Isha’s work from an ordinary reader’s perspective.', 'isha-first-test-reader') }
      ]);
  }
  if (!has(flags, 'isha-arc-1-complete')) {
    if (period !== 'AFTERNOON' || locationId !== 'shetty-home' || day !== 'THURSDAY') return null;
    const callback = has(flags, 'isha-first-purpose') ? '“You asked what someone should understand first. I have moved the event name above the sponsor strip.”'
      : has(flags, 'isha-first-test-reader') ? '“I kept your test-reader offer in mind. I printed this one instead of trusting the phone preview.”'
      : '“I tried the quieter layout you commented on, but I have not decided whether it is too empty.”';
    return event('isha-arc-brief', key, 'Isha', 'The brief is not the same as the opinion', 'shetty-home', 'isha-arc-1-complete',
      'Isha has replaced the first drafts with a cleaner version. ' + callback + ' A message from her studio group is open beside the file. One classmate wants a larger illustration; another wants every sponsor mark on the first page. “They are not wrong to care about those things. But the brief is for first-year students who need to find the event details quickly.” She taps the heading, then the date. “I can fit everything. The hard part is deciding what deserves attention first.” She is not asking me to design it for her. She wants to hear whether her reasoning makes sense when she says it out loud.',
      [
        { label: 'Keep the event details clear; give the extra marks a quieter place.', response: '“That is defensible. I can explain the hierarchy instead of treating every comment like an instruction.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy supported Isha in prioritising the audience and the purpose of her design.', 'isha-arc-hierarchy') },
        { label: 'Ask her to show the group two versions and compare what readers find.', response: '“A small comparison would settle more than another hour of arguing in the chat. I can ask them to look at both properly.”', effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy suggested that Isha test competing layouts rather than settle the debate by volume.', 'isha-arc-test') },
        { label: 'Tell her to keep one strong idea and stop trying to satisfy everyone.', response: '“I do need to stop treating every suggestion as a new brief. The final call is still mine.”', effects: effect(key, { respect: 1 }, 'Candy encouraged Isha to take responsibility for her own creative decisions.', 'isha-arc-ownership') }
      ]);
  }
  if (!has(flags, 'isha-arc-2-complete')) {
    if (period !== 'MORNING' || locationId !== 'shetty-home' || day !== 'SATURDAY') return null;
    const callback = has(flags, 'isha-arc-test') ? 'She has a small note beside the print showing what two classmates noticed first.'
      : has(flags, 'isha-arc-hierarchy') ? 'The event name and date are now clear before the smaller details.'
      : 'She has removed several extra elements and left one illustration to carry the page.';
    return event('isha-arc-review', key, 'Isha', 'A design has to survive outside the screen', 'shetty-home', 'isha-arc-2-complete',
      'A fresh print is drying on the table. ' + callback + ' Isha explains that the studio tutor asked the class to check whether their work still reads at ordinary print size. “On my laptop, everything looked balanced. On paper, the smallest line almost disappears.” She holds the page at arm’s length, then places it beside the earlier version. “I thought the hard part was making it look finished. Turns out the hard part is noticing what stops working when someone actually uses it.” She has made a list of changes, but one of them would mean giving up a decorative element she likes.',
      [
        { label: 'Choose legibility over the decorative detail.', response: '“I will miss that little flourish, but it is not doing enough to earn the space.”', effects: effect(key, { respect: 1, trust: 1 }, 'Candy backed Isha’s decision to make the design work at its intended size.', 'isha-arc-legibility') },
        { label: 'Keep the detail, but simplify something less important elsewhere.', response: '“That might work. I do not want to remove every part that makes it mine just to make the page safe.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy encouraged Isha to preserve her visual voice while solving the practical problem.', 'isha-arc-voice') },
        { label: 'Suggest asking the tutor which requirement matters most before changing it.', response: '“I can ask a more specific question this time. Not ‘do you like it?’—what is actually failing the brief?”', effects: effect(key, { respect: 1 }, 'Candy helped Isha turn vague feedback into a useful design question.', 'isha-arc-clarity') }
      ]);
  }
  if (!has(flags, 'isha-arc-3-complete')) {
    if (period !== 'AFTERNOON' || locationId !== 'shetty-home' || day !== 'TUESDAY') return null;
    const outcome = has(flags, 'isha-arc-legibility') ? 'She kept the strongest detail but made the small print readable.'
      : has(flags, 'isha-arc-voice') ? 'The final version still has the visual character she wanted, with a clearer information order.'
      : 'She asked the tutor to identify the actual brief requirement and revised the page around that answer.';
    return event('isha-arc-close', key, 'Isha', 'Putting your name on the work', 'shetty-home', 'isha-arc-3-complete',
      'Isha has the submitted version open, with the file name changed from “final-final-6” to something sensible. ' + outcome + ' The studio review was not a grand victory; the tutor asked her to explain two choices and pointed out one thing to improve in the next assignment. She seems more pleased about being able to defend the work than about the mark. “I used to think feedback meant somebody had found the correct version and I had not. Now I think it is information. I still get annoyed, obviously.” She closes the laptop. “I want the next project to be mine from the beginning, not a compromise assembled from the group chat.”',
      [
        { label: 'Tell her being able to explain her choices is part of the achievement.', response: '“I think so too. I can change a design without feeling like I have surrendered it.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy recognised Isha’s growing confidence in explaining and owning her creative decisions.', 'isha-arc-confidence') },
        { label: 'Ask what she wants to make when nobody has given her a brief.', response: '“I have a few ideas. I might show you one when it is less embarrassing to look at.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy showed interest in the creative work Isha wants to pursue independently.', 'isha-arc-personal-work') }
      ], has(flags, 'isha-arc-legibility') ? 'clear-communicator' : has(flags, 'isha-arc-voice') ? 'distinctive-voice' : 'independent-designer');
  }
  return null;
}

export function getKabirMainlineEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  // C2-78 is retained in V1 on Saturday 27 June; no week-four continuation is allowed.
  if (week >= 4) return null;
  const key: YouthKey = 'kabir-shetty';
  if (
    week === 3 &&
    day === 'SATURDAY' &&
    period === 'AFTERNOON' &&
    locationId === 'shetty-home' &&
    has(flags, 'met-kabir') &&
    !has(flags, 'c2-78-complete') &&
    !has(flags, 'chapter-two-complete')
  ) {
    const earlierContext = has(flags, 'c2-20-complete')
      ? 'He remembers the earlier question about keeping the bus turn open.'
      : 'He explains that he has been trying to fit a bus stop into the model without blocking the road.';
    return {
      id: 'c2-78-kabir-stop-card',
      character: key,
      speaker: 'Kabir',
      title: 'The stop on a separate card',
      locationId: 'shetty-home',
      completeFlag: 'c2-78-complete',
      advancesTime: false,
      text: [
        'Kabir has brought the cardboard town back to the table. The bus is beside the road, and a small rectangle of card lies near the open patch.',
        'He looks up when I arrive. “I made something.”',
        'He picks up the rectangle and holds it beside the road. There is a tiny sign drawn on one side and a short line beneath it. “This is the stop.”',
        'I ask where it goes. “That’s what I’m testing.”',
        'He places it near the bend. The bus can stop there, but the turning space becomes narrow. He moves it closer to the building. The road is clear, but the waiting figure has to stand where another person might walk.',
        'He makes a small frustrated sound and puts the card down. “It keeps being wrong.”',
        '“Maybe it is just in the wrong place,” I say.',
        'Kabir thinks about that, then moves the card again. This time he places it beside the open patch, with the sign facing the road. The bus can turn, and the waiting figure has room to stand. The stop is not attached to the cardboard base; he can move it whenever he wants.',
        '“It can go here for now. If I change the road, I can move it.”',
        'Kabir turns the bus around and tries the approach from the other side. The stop still works, but the bus has to pass the figure before it reaches the sign.',
        '“What happens if the people wait on this side?” I ask.',
        'Kabir moves the figure. The road remains clear. “You can test that without deciding both sides at once.”',
        'Kabir turns the card over and draws a small arrow on the back. He says the sign can face whichever direction the bus comes from. The waiting place does not have to be exactly beside the sign.',
        earlierContext,
        'I ask whether he is going to glue the stop down. “No. Then I can’t move it.”',
        'He says he wants to keep it loose until he has tried the bus from both sides. The little card is easier to change than the whole road, and he likes that. He puts the bus back at the starting point and moves it slowly through the turn.',
        'This time it passes without knocking over the waiting figure. “See? It works.”',
        'He pauses, then looks at the figure again. “I still don’t know if people would stand there.”',
        'He is pleased with the bus getting through, but he has not decided that the stop is finished. He places the card beside the model rather than attaching it.',
        'Kabir looks at the time and says he wants to leave the town on the table until dinner. He moves the bus away from the edge so nobody knocks it down, then leaves the model where he can see it.',
        'I ask if I can look at the stop again. “You can. Don’t move it.”',
        'I look without touching. The small card is simple, and the sign is slightly crooked. Kabir does not seem bothered by that. He has found a way to keep testing the position without pretending the answer is final.',
        '“Maybe tomorrow I’ll make another one.”',
        'He says it as though that is the best part. The model can change because he is still thinking about it. Nobody has asked him to finish it for the adults.'
      ].join('\n\n'),
      choices: [{
        label: 'Continue.',
        response: 'Kabir keeps the stop loose so he can move it again. The model remains his to change.',
        effects: [{ flag: 'kabir-arc-2-complete' }]
      }]
    };
  }

  if (
    week !== 3 ||
    day !== 'WEDNESDAY' ||
    period !== 'EVENING' ||
    locationId !== 'shetty-home' ||
    has(flags, 'c2-20-complete') ||
    has(flags, 'c2-20-missed')
  ) return null;

  const metKabir = has(flags, 'met-kabir');
  const metKiran = has(flags, 'met-kiran-shetty');
  const opening = [
    metKabir ? '' : 'Kabir looks up and gives his name. “I’m Kabir. This is my town.”',
    metKiran ? '' : 'Kiran gives his name before turning back to the model. “I’m Kiran. Where is it trying to go?”'
  ].filter(Boolean).join(' ');
  const effects: ChoiceEffect[] = [
    { flag: 'kabir-arc-2-complete' },
    ...(!metKabir ? [{
      character: key,
      changes: { familiarity: 1, respect: 1 },
      memory: 'Candy met Kabir through his cardboard town and heard him explain the road he was testing.',
      flag: 'met-kabir'
    }] : []),
    ...(!metKiran ? [{
      character: 'kiran-shetty' as CharacterKey,
      changes: { familiarity: 1 },
      memory: 'Candy met Kiran while he asked careful questions about Kabir’s model town.',
      flag: 'met-kiran-shetty'
    }] : [])
  ];

  return {
    id: 'c2-20-kabir-model',
    character: key,
    speaker: 'Kabir',
    title: 'The road in Kabir’s model',
    locationId: 'shetty-home',
    completeFlag: 'c2-20-complete',
    text: [
      opening,
      'Kabir has arranged cardboard pieces across the floor. A folded rectangle is a road. A small paper bus keeps getting stuck beside a tree made from green card. Two buildings sit close together at the far end, forcing the road into a sharp turn. A strip of tape holds one corner of the model together; pencil marks show where Kabir has already moved things.',
      'He pushes the bus along the road. Its front edge catches against the tree. He tries again with a sharper turn, but one wheel slips off the cardboard.',
      '“This is the road. The bus comes here. It has to turn.”',
      'Kiran is nearby, finishing a short note on his phone. He looks over.',
      '“Where is it trying to go?”',
      'Kabir points to the two buildings. The road reaches one, but the turn towards the other is too narrow. If he widens it, the tree and the open patch beside it will have to move.',
      'Kiran crouches beside the model without touching it. “What do you want the road to do?”',
      '“Let the bus turn. And people should still be able to walk there.”',
      '“Does the bus need the whole width, or is the turn itself the problem?”',
      'Kabir moves the tree. The bus gets through, but the open patch becomes smaller. He moves the tree back and changes the bend instead. The bus still catches.',
      'I ask whether he wants Kiran to help draw the road.',
      '“I can draw it. I want to know if it makes sense.”',
      'Kiran says he can ask questions, but Kabir is building the town and gets to decide what belongs in it. He asks whether the bus is meant to represent a large vehicle or an ordinary bus.',
      '“A normal bus. Not a giant one.”',
      '“Then test it with the bus you have. Don’t make the road wide enough for something you haven’t put in the model.”',
      'Kabir checks the narrowest point with a ruler, compares it with the paper bus and shifts the bend a little. The bus passes more easily, but the road now takes space from the open patch.',
      '“It works for the bus, but I don’t like the whole thing now.”',
      'He restores the tree and tries a smaller adjustment. Then he folds a simple paper figure and places it beside the road. The bus can turn, but the figure has to stand at the edge.',
      '“The bus can turn now. But the person has to stand here.”',
      'Kiran asks whether the figure is waiting or walking. Kabir says it is walking to one of the buildings. He moves it to the open patch and tries the bus again. This time the figure can step aside without standing in the road.',
      'Kabir adjusts the bend once more. The bus passes, and the figure has room to move.',
      '“It works now. I might change it again later.”',
      'Kiran looks at the route without touching it. “Sari. That’s a useful version. Not a final answer. A version you can test.”',
      'I ask Kabir to explain the route without pointing at the model. He gets stuck once, then describes the turn and why the open patch matters. He decides to add one small label for the road rather than naming every building.',
      '“I can see where the bus is going now. The turn makes more sense,” I say.',
      'Kabir smiles, but does not treat that as a reason to stop. He says he may look at it again tomorrow. I tell him he can change it if he thinks of something better.',
      'He asks whether I think the town needs a bigger bus stop. I say I have not seen enough of his model—or the real stop—to know. Kabir admits he has not decided where the bus should stop either.',
      '“A model can show you a question. It can’t prove what a real road will be like,” Kiran says.',
      'Kabir looks at the open patch. Sometimes he imagines people waiting there; sometimes he uses it as room for the bus to stop without blocking the road. Other times he leaves it empty so he can move the pieces around.',
      'He takes a blank piece of card and lays it beside the road. He moves the bus towards it, then places the paper figure where someone might wait. The figure ends up inside the bus’s turning space. He shifts the card closer to one building; the bus can stop there, but the road becomes narrow again. He leaves the card blank.',
      '“I know where the bus can go. I don’t know where people should stand before it comes.”',
      'Kiran does not answer for him. He asks whether everyone needs to wait in the same place. Kabir shakes his head, then moves the figure back to the open patch. The question is still there, but he has made it smaller: the stop and the waiting space do not have to be the same thing.',
      '“Does it need a name before you know what it’s for?” Kiran asks.',
      'Kabir shakes his head. If he labels it “bus stop”, he will feel he has to make it look like one. If he calls it a “park”, he will have to fill it with something. He likes that the patch can stay open.',
      'I ask whether leaving it blank makes the model look unfinished.',
      'Kabir studies it. “The road is unfinished because the bus still catches sometimes. The empty place is blank on purpose. That’s different.”',
      'Kiran smiles. He says a drawing can show an empty space without explaining it away. It may be undecided, or it may be left open deliberately; the person making it should know which.',
      'Kabir places the paper figure at the edge of the patch and moves the bus along the road. The figure can cross without standing in front of it. He tries the movement from the other side too.',
      '“It can wait here. But it doesn’t have to wait here every time.”',
      'He takes a spare cardboard building and holds it above the model, considering where it might go. It could change the road again, so he leaves it beside the town instead of gluing it down.',
      'Kiran checks the time and returns to his work. Before leaving, he tells Kabir that someone else can understand what he is testing now. He does not call it finished or offer to redraw it.',
      'When Kiran has gone, Kabir holds the bus above the road and checks the turn from another angle. The model remains his. He has found a version he can explain, while keeping enough loose pieces to change his mind.'
    ].filter(Boolean).join('\n\n'),
    choices: [{
      label: 'Continue.',
      response: 'Kabir keeps the model as his own. Kiran’s questions have helped him test the route, but the decisions remain Kabir’s.',
      effects
    }]
  };
}

export function getKabirArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], week = 1): CharacterArcEvent | null {
  const key: YouthKey = 'kabir-shetty';
  if (
    has(flags, 'c2-20-missed') &&
    !has(flags, 'c2-78-complete') &&
    !(week === 3 && day === 'SATURDAY' && period === 'AFTERNOON' && !has(flags, 'met-kabir'))
  ) return null;
  if (!has(flags, 'met-kabir')) {
    if (day !== 'SATURDAY' || period !== 'AFTERNOON' || locationId !== 'shetty-home') return null;
    return event('kabir-first-meeting', key, 'Kabir', 'The town made of cardboard', 'shetty-home', 'met-kabir',
      'Kabir is kneeling beside a cardboard town spread across the floor. Bottle caps mark the houses, a folded strip of paper is the road and a small bridge crosses a blue pencil line. He looks up when I come closer. “Careful! That one is not dry.” He points to a paper bridge held up by two blocks. “I am making a town where the rain has to go somewhere. This bridge keeps falling down, but Appa says I should try again before asking him.” He studies me for a moment. “Can you look? You can be the person who checks if the cars can cross.”',
      [
        { label: 'Ask him what he wants the bridge to do.', response: '“Cars have to go over it, and the water has to go under. Both. If the water goes on the road, the houses get wet.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy asked Kabir to explain the idea behind his cardboard town.', 'kabir-first-question') },
        { label: 'Accept the job of testing the tiny road.', response: '“Okay, but no crashing the cars! This is a test, not a race.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy joined Kabir’s cardboard-town test as a willing helper.', 'kabir-first-play') }
      ]);
  }
  if (!has(flags, 'kabir-arc-1-complete')) {
    if (day !== 'SUNDAY' || period !== 'MORNING' || locationId !== 'shetty-home') return null;
    const callback = has(flags, 'c2-kabir-priority') ? 'He has kept the tree and widened the road around it after our last conversation.'
      : has(flags, 'c2-kabir-bus') ? 'He has marked a bus stop and a tiny waiting area beside the road.'
      : has(flags, 'c2-kabir-own-town') ? 'He moved the bridge again after deciding to test the layout his own way.'
      : has(flags, 'kabir-first-question') ? 'He remembers that I asked where the water should go.'
      : 'He has made a little sign saying “TEST ROAD” and insists it is official.';
    return event('kabir-arc-bridge', key, 'Kabir', 'Why the bridge keeps falling', 'shetty-home', 'kabir-arc-1-complete',
      'The cardboard town is back on the floor. ' + callback + ' The bridge has fallen again, and Kabir is looking at it with the serious expression of someone who has already decided the bridge is being unreasonable. He pushes one block underneath, but the paper tilts. “It works when I hold it. It does not work when I let go.” He has a cup of water ready for the next test, though he has been told not to pour it near the carpet. “Maybe the bridge needs more tape. Or maybe the blocks are wrong.” He looks at me. “What should I check first?”',
      [
        { label: 'Look at whether both sides of the bridge are supported.', response: '“Oh. This side is higher. It is like a wobbly table. I can move the block.”', effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy helped Kabir notice the uneven support under his model bridge.', 'kabir-arc-balance') },
        { label: 'Suggest testing one small change at a time.', response: '“One thing first. Okay. If I change everything, I will not know what fixed it.”', effects: effect(key, { respect: 1, trust: 1 }, 'Candy encouraged Kabir to test one change at a time rather than guess.', 'kabir-arc-small-test') },
        { label: 'Tell him it is fine to take a break and try again later.', response: '“I am not giving up. I can have a snack and then come back. That is different.”', effects: effect(key, { respect: 1 }, 'Candy respected Kabir’s frustration and let him choose when to continue.', 'kabir-arc-break') }
      ]);
  }
  if (!has(flags, 'kabir-arc-2-complete')) {
    if (day !== 'WEDNESDAY' || period !== 'EVENING' || locationId !== 'shetty-home') return null;
    const callback = has(flags, 'c2-kabir-bus') ? 'He has added a tiny waiting area beside the bus stop hill, so the channel has to pass it carefully.'
      : has(flags, 'c2-kabir-priority') ? 'He kept the tree and widened the road, so the channel needs a gentler turn around them.'
      : has(flags, 'c2-kabir-own-town') ? 'He moved the bridge again to test a layout he chose himself.'
      : has(flags, 'kabir-arc-balance') ? 'He has moved the block and the bridge stands without his hand.'
      : has(flags, 'kabir-arc-small-test') ? 'He has kept a little drawing of each test beside the model.'
      : 'He has come back to the bridge after leaving it alone for a day.';
    return event('kabir-arc-waterway', key, 'Kabir', 'The water needs a way through', 'shetty-home', 'kabir-arc-2-complete',
      'Kabir has added a narrow paper channel beside the road. ' + callback + ' He pours a spoonful of water into the shallow tray under the model. It follows the pencil line, reaches the bridge and then stops at a cardboard house. “It is stuck! The water cannot go through the house.” He looks annoyed for a second, then moves the little house. “Maybe the road should go around it.” He wants to try the test again, but he is also worried the paper will tear.',
      [
        { label: 'Help him make a wider channel with a gentler turn.', response: '“A bigger turn! Then it does not get stuck at the corner. I can draw where it goes.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy helped Kabir redesign the paper water channel after observing where it stopped.', 'kabir-arc-channel') },
        { label: 'Let him decide where the houses and road should move.', response: '“I know where the houses go. I can move the road. It is my town, after all.”', effects: effect(key, { respect: 1, familiarity: 1 }, 'Candy let Kabir lead the redesign of his own cardboard town.', 'kabir-arc-agency') }
      ]);
  }
  if (!has(flags, 'kabir-arc-3-complete')) {
    if (day !== 'SATURDAY' || period !== 'EVENING' || locationId !== 'shetty-home') return null;
    const callback = has(flags, 'c2-kabir-bus') ? 'The little waiting area sits beside the bus stop hill, and the water still reaches the blue paper pond.'
      : has(flags, 'c2-kabir-priority') ? 'He has kept the tree and widened the road around it, leaving the water a clearer turn.'
      : has(flags, 'c2-kabir-own-town') ? 'He has moved the bridge again, testing the layout he chose himself.'
      : has(flags, 'kabir-arc-channel') ? 'The water follows the wider turn and reaches the blue paper pond.'
      : has(flags, 'kabir-arc-agency') ? 'He has moved the houses and drawn a new route around them.'
      : 'He has drawn arrows showing where the water should travel.';
    return event('kabir-arc-show-and-tell', key, 'Kabir', 'A town that knows where the rain goes', 'shetty-home', 'kabir-arc-3-complete',
      'Kabir has put the finished model on a low table. ' + callback + ' His school show-and-tell was not a competition; each child had to explain something they had made or noticed. He tells me he was nervous when the paper bridge wobbled during the demonstration, but he showed the class the first version too. “I told them it did not work, so I changed it. Teacher said that is what testing is for.” He is pleased with the model, but even more pleased that he can explain how the water moves. “Next time I want to make a bigger one. With a real little pond.” He looks at me to see whether that sounds possible.',
      [
        { label: 'Tell him showing the failed version made the explanation better.', response: '“Yes! Because then they can see why I changed it. I am keeping the first bridge.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy praised Kabir for explaining his process, including the parts that did not work.', 'kabir-arc-process') },
        { label: 'Ask what he would change if he built the town again.', response: '“I would make the pond first. Then I would know where the water is going. I have a plan already.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy treated Kabir’s next idea as worth hearing and let him reflect on his own work.', 'kabir-arc-next-idea') }
      ], 'curious-builder');
  }
  return null;
}

export function getRohanArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[]): CharacterArcEvent | null {
  const key: YouthKey = 'rohan-nayak';
  if (!has(flags, 'met-rohan')) {
    if (has(flags, 'c2-58-missed') && !has(flags, 'c2-26-missed')) return null;
    if (period !== 'EVENING' || locationId !== 'nayak-home') return null;
    return event('rohan-first-meeting', key, 'Rohan', 'One controller short', 'nayak-home', 'met-rohan',
      'Rohan is sitting on the living-room rug with two controllers, a charging cable and a notebook open beside him. A game menu is paused on the television. “You are Candy, right? I have heard you are staying with Ajja and Ajji.” He moves a controller away from the cable. “I am trying to get a small game night together with a few college friends. Nothing organised—just a couple of rounds after everyone is done with classes. One controller keeps disconnecting, and I am trying to work out whether it is the cable or the controller.” He gives the cable a doubtful look. “Do you play much, or have you escaped that phase?”',
      [
        { label: 'Say you have played for years, then ask what game he is setting up.', response: '“Then you know how quickly a ‘quick match’ becomes the whole evening. I am keeping this one casual. At least that is the plan.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy and Rohan found an easy first point of connection through games.', 'rohan-first-gaming') },
        { label: 'Offer to help test the controller without pretending to know the fault.', response: '“Fair. We can check the simple things first. I would rather find the actual problem than replace something for no reason.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy offered Rohan practical help with his game-night setup.', 'rohan-first-help') },
        { label: 'Ask about the music playing between matches.', response: '“That is my playlist. I keep changing it because somebody always complains about the next track.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy showed interest in Rohan’s music as well as his gaming plans.', 'rohan-first-music') }
      ]);
  }
  if (!has(flags, 'rohan-arc-1-complete')) {
    if (day !== 'WEDNESDAY' || period !== 'EVENING' || locationId !== 'cafe') return null;
    const callback = has(flags, 'c2-rohan-open-game') ? 'He has added an open game that people can join or leave without stopping the evening.'
      : has(flags, 'c2-rohan-own-fun') ? 'He has written down one slower game he actually wants to play.'
      : has(flags, 'c2-rohan-reciprocal') ? 'He has set aside a game for early arrivals without making the evening depend on me.'
      : has(flags, 'rohan-first-help') ? '“I checked the cable before buying anything. It was the loose connection, not the controller.”'
      : has(flags, 'rohan-first-music') ? 'He has changed the playlist order and kept the quieter tracks between matches.'
      : 'He has the controllers packed away and a list of who is bringing what.';
    return event('rohan-arc-game-night', key, 'Rohan', 'Making room for everyone', 'cafe', 'rohan-arc-1-complete',
      'Rohan is at a corner table with a notebook open beside his drink. ' + callback + ' The game night is taking shape, but two friends have very different ideas about it. One wants a proper bracket and a winner; another only wants to play without being eliminated after one bad round. “I like competing. I also know what it feels like when you are the person who has to sit out.” He turns the notebook around. “I could split everyone by skill, but then it stops being a night with friends and starts looking like an event. What would make it feel fair without making it boring?”',
      [
        { label: 'Use short rotating teams so nobody is out for long.', response: '“That gives everyone another chance without pretending nobody cares about winning. I can make that work.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy helped Rohan plan a game night that gives everyone a chance to participate.', 'rohan-arc-rotation') },
        { label: 'Keep a competitive bracket, but add a casual side game.', response: '“Two ways to play. People can choose what they actually came for. I was making one format do everything.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy suggested giving Rohan’s friends a choice between competition and casual play.', 'rohan-arc-choice') },
        { label: 'Tell him to ask the group instead of guessing what they want.', response: '“I should have done that before filling this page. I will ask them tonight and stop designing the whole thing alone.”', effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy encouraged Rohan to involve his friends in planning their own evening.', 'rohan-arc-ask') }
      ]);
  }
  if (!has(flags, 'rohan-arc-2-complete')) {
    if (day !== 'FRIDAY' || period !== 'AFTERNOON' || locationId !== 'green-path') return null;
    const callback = has(flags, 'c2-rohan-open-game') ? 'The plan now has one game people can join or leave without resetting the evening.'
      : has(flags, 'c2-rohan-own-fun') ? 'He has kept a slower game on the list because he wants to play it, not only because the group might like it.'
      : has(flags, 'c2-rohan-reciprocal') ? 'He has planned a simple game for early arrivals that does not depend on one person showing up.'
      : has(flags, 'rohan-arc-rotation') ? 'He has written a rotation beside the bracket so nobody waits too long.'
      : has(flags, 'rohan-arc-choice') ? 'He has kept a casual game beside the bracket and let people choose.'
      : 'He has a few replies from the group and has changed the plan around what they actually asked for.';
    return event('rohan-arc-pressure', key, 'Rohan', 'When the plan starts becoming a promise', 'green-path', 'rohan-arc-2-complete',
      'Rohan is walking back from the bus stop with his phone in his hand. ' + callback + ' One friend has cancelled, another may arrive late, and the person bringing a spare controller has not replied. Rohan laughs, but the message thread has clearly started to irritate him. “I said I would make it happen. Now everyone is asking me for details like I am running a tournament.” He locks the phone. “I do want them to have a good time. I just do not want to spend the whole evening managing people.”',
      [
        { label: 'Tell him to keep the plan small and be honest about what is ready.', response: '“A smaller evening is still an evening. I can stop promising a setup I do not have.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy supported Rohan in setting realistic expectations instead of overpromising.', 'rohan-arc-honest-plan') },
        { label: 'Suggest asking one friend to share the organising instead of carrying it alone.', response: '“I can ask. I keep saying I do not need help, then getting annoyed when nobody helps.”', effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy encouraged Rohan to share responsibility with the friends involved.', 'rohan-arc-share-work') },
        { label: 'Remind him that cancelling or postponing is also allowed.', response: '“I know. I do not want to cancel just because the plan changed, but I can stop treating the original version as sacred.”', effects: effect(key, { respect: 1 }, 'Candy reminded Rohan that changing a plan is not the same as letting people down.', 'rohan-arc-flexible') }
      ]);
  }
  if (!has(flags, 'rohan-arc-3-complete')) {
    if (day !== 'SUNDAY' || period !== 'EVENING' || locationId !== 'nayak-home') return null;
    const callback = has(flags, 'c2-rohan-open-game') ? 'People came and went between rounds without stopping the game.'
      : has(flags, 'c2-rohan-own-fun') ? 'He played the slower game he actually wanted and did not spend the whole evening managing everyone.'
      : has(flags, 'c2-rohan-reciprocal') ? 'He and a friend started the first game while others arrived; the night still worked when people were late.'
      : has(flags, 'rohan-arc-honest-plan') ? 'He kept the evening small and told everyone exactly what was working.'
      : has(flags, 'rohan-arc-share-work') ? 'One of his friends took over the setup list, which left Rohan free to actually play.'
      : 'The group changed the format as people arrived instead of forcing the original plan.';
    return event('rohan-arc-close', key, 'Rohan', 'A good evening is not a perfect setup', 'nayak-home', 'rohan-arc-3-complete',
      'Rohan is putting the controllers back in their case. ' + callback + ' Not everyone made it, and the first match had to be restarted twice. Nobody seemed to mind for long. “I thought I had to make the evening impressive because I was the one who suggested it. It was better when I stopped checking whether everyone was having the exact amount of fun I had planned.” He looks at the paused screen. “We still need a rematch. You can come if you want. No pressure to pretend you are good at the game.”',
      [
        { label: 'Accept the rematch and tell him the messy version was more fun.', response: '“Good. Next time I am not making a spreadsheet. Maybe just a list of snacks.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy accepted Rohan’s invitation to another casual game session.', 'rohan-arc-rematch') },
        { label: 'Tell him you liked seeing him enjoy the evening instead of managing it.', response: '“That is the part I want to keep. I like organising things, but I also want to be there when they happen.”', effects: effect(key, { respect: 1, trust: 1 }, 'Candy recognised Rohan’s effort to share responsibility and enjoy his own plans.', 'rohan-arc-recognised') }
      ], 'growing-friendship');
  }
  return null;
}

export function getTaraArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], week = 1): CharacterArcEvent | null {
  const key: YouthKey = 'tara-nayak';
  if (!has(flags, 'met-tara')) {
    if (!['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'].includes(day) || period !== 'AFTERNOON' || locationId !== 'nayak-home') return null;
    const firstMeeting = event('tara-first-meeting', key, 'Tara', 'A set list with one blank space', 'nayak-home', 'met-tara',
      'Tara is sitting at the dining table with one earbud in, tapping a rhythm against the edge of a notebook. A page beside her has a set list written in three different inks. “You must be Candy. I am Tara.” She takes out the earbud. “Our college music group is putting together a short set for a campus event. I have the order mostly sorted, except everyone keeps wanting to move the last song.” She points to the page. “I think the ending matters. If you finish too quietly, people remember the wrong thing. But I also know I get a little competitive about this.” She gives me a quick grin. “What do you think makes a set feel finished?”',
      [
        { label: 'Ask what feeling she wants the last song to leave behind.', response: '“That is better than asking which song is the biggest. I want people to leave feeling like the whole set went somewhere.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy asked Tara about the shape and feeling of her group’s music set.', 'tara-first-intent') },
        { label: 'Tell her the strongest ending is the one the group can deliver together.', response: '“I know. I just get attached to the version in my head. I should hear how the others want to play it.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy reminded Tara that the group’s performance matters more than one person’s preferred ending.', 'tara-first-group') },
        { label: 'Ask her to play a little of the arrangement.', response: '“Only a little. If I play the whole thing now, you will be here until dinner.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy showed interest in Tara’s music and let her share it on her own terms.', 'tara-first-music') }
      ]);
    if (week === 3 && day === 'WEDNESDAY') firstMeeting.advancesTime = false;
    return firstMeeting;
  }
  if (!has(flags, 'tara-arc-1-complete')) {
    if (day !== 'SATURDAY' || period !== 'EVENING' || locationId !== 'square') return null;
    const callback = has(flags, 'tara-first-intent') ? 'She remembers that I asked what the ending should make people feel.'
      : has(flags, 'tara-first-group') ? 'She has written the other players’ suggestions beside her preferred ending.'
      : 'She has added a note to listen to the full arrangement before making the final call.';
    const chapterTwoCallback = has(flags, 'c2-tara-intention')
      ? 'She has started each rehearsal message with the musical intention before listing the count.'
      : has(flags, 'c2-tara-communication')
        ? 'The shared notes now include one clear reference recording and a specific note about each change.'
        : has(flags, 'c2-tara-accountability')
          ? 'She has been more direct about naming her own changes instead of expecting the others to guess.'
          : '';
    return event('tara-arc-arrangement', key, 'Tara', 'Not every change is a challenge', 'square', 'tara-arc-1-complete',
      'Tara is sitting on the low wall near the square, tapping the set list against her knee. ' + callback + ' ' + chapterTwoCallback + ' One of the other students wants to change the transition into the final song. Tara thinks the current version is stronger, and she has already argued for it twice. “I know I sound like I am defending a throne. I just spent ages getting the timing right.” She looks down at the page. “If I let the transition change, I do not want the whole thing to lose its shape. But I also do not want the others to feel like I only asked for their input after I had decided.”',
      [
        { label: 'Suggest trying both transitions once before deciding.', response: '“A rehearsal test. Fine. Then we are arguing about what we hear, not who came up with it.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy suggested that Tara compare the arrangements in rehearsal rather than win the argument.', 'tara-arc-rehearse') },
        { label: 'Tell her to explain what the current transition is meant to achieve.', response: '“I can explain the reason without making it sound like the other idea is stupid. That would be a start.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy encouraged Tara to explain her musical reasoning without dismissing her collaborators.', 'tara-arc-explain') },
        { label: 'Ask whether she has listened to the other student’s full version.', response: '“Not properly. I heard the first change and decided I hated it. Maybe I should hear the whole thing.”', effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy encouraged Tara to listen to the complete alternative before rejecting it.', 'tara-arc-listen') }
      ]);
  }
  if (!has(flags, 'tara-arc-2-complete')) {
    if (day !== 'TUESDAY' || period !== 'EVENING' || locationId !== 'cafe') return null;
    const callback = has(flags, 'tara-arc-rehearse') ? 'They tried both transitions in rehearsal and kept a little of each.'
      : has(flags, 'tara-arc-explain') ? 'She explained the timing behind her version, then asked the others what they heard.'
      : 'She listened to the full alternative and found one part she genuinely liked.';
    return event('tara-arc-mistake', key, 'Tara', 'Owning the part you got wrong', 'cafe', 'tara-arc-2-complete',
      'Tara is at a table with a notebook open and a drink she has barely touched. ' + callback + ' She tells me the rehearsal went badly for a reason she cannot blame on anyone else: she changed the tempo in the shared recording without telling the others, then became annoyed when they followed the old count. “I thought they would notice. That is not a real excuse.” She has already sent a message acknowledging it, but she is still embarrassed. “I can be competitive and still be fair. I know that. I just have to remember it when I am irritated.”',
      [
        { label: 'Tell her to apologise clearly and explain the change before the next rehearsal.', response: '“I have sent the apology. I will put the count in the shared notes this time, so nobody has to guess.”', effects: effect(key, { trust: 1, respect: 1 }, 'Candy supported Tara in taking responsibility for a rehearsal change she had not communicated.', 'tara-arc-owned-mistake') },
        { label: 'Ask what she would want someone else to do if they changed the arrangement.', response: '“Tell me before rehearsal, obviously. It sounds very simple when I put it that way.”', effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy helped Tara apply the same standard to herself that she expects from her collaborators.', 'tara-arc-perspective') },
        { label: 'Remind her that one mistake does not decide how the group sees her.', response: '“I know. I do not want reassurance to become an excuse, though. I still have to fix the practical part.”', effects: effect(key, { trust: 1 }, 'Candy reassured Tara while keeping the focus on repairing the mistake.', 'tara-arc-repair') }
      ]);
  }
  if (!has(flags, 'tara-arc-3-complete')) {
    if (day !== 'FRIDAY' || period !== 'EVENING' || locationId !== 'nayak-home') return null;
    const callback = has(flags, 'tara-arc-owned-mistake') ? 'She shared the updated count before rehearsal and the group used it.'
      : has(flags, 'tara-arc-perspective') ? 'She has been more careful about giving the others the information she would expect herself.'
      : 'She checked the shared notes twice and made sure the new arrangement was clear to everyone.';
    return event('tara-arc-close', key, 'Tara', 'The last note belongs to everyone', 'nayak-home', 'tara-arc-3-complete',
      'Tara is home after the campus performance. ' + callback + ' The set did not go exactly as rehearsed: one entry was late, and the final transition was a little rough. But the group stayed together, and the audience followed them to the last song. “I still wanted the ending to be perfect. I think I wanted it because I was scared the whole thing would feel ordinary.” She smiles at that. “It was not perfect. It was ours.” She asks whether I would come to another campus performance sometime. The invitation is friendly and unforced; she is already thinking about what the group might try next.',
      [
        { label: 'Tell her you would be happy to come along as a friend.', response: '“Good. I will send you the date when we know it. No promises about perfect timing next time.”', effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy accepted Tara’s friendly invitation to a future campus performance.', 'tara-arc-friend-invite') },
        { label: 'Tell her the best part was hearing the group stay together.', response: '“That is what I wanted, even when I was pretending the final note was the only thing that mattered.”', effects: effect(key, { respect: 1, trust: 1 }, 'Candy recognised Tara’s growth as a collaborator rather than judging the performance by perfection.', 'tara-arc-collaboration') }
      ], 'creative-confidence');
  }
  return null;
}

export function getYouthCharacterArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], week = 1): CharacterArcEvent | null {
  return getIshaArcEvent(day, period, locationId, flags)
    ?? getKabirArcEvent(day, period, locationId, flags, week)
    ?? getTaraArcEvent(day, period, locationId, flags, week)
    ?? getRohanArcEvent(day, period, locationId, flags);
}


export function getKabirChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'kabir-shetty';
  if (
    week < 3 ||
    !has(flags, 'met-kabir') ||
    day !== 'SATURDAY' ||
    period !== 'AFTERNOON' ||
    locationId !== 'shetty-home' ||
    has(flags, 'c2-kabir-bridge-complete')
  ) return null;

  const modelState = has(flags, 'kabir-arc-3-complete')
    ? 'The model he showed at school is still on the low table. Beside it he has started a second version, and this one is still unfinished.'
    : has(flags, 'kabir-arc-2-complete')
      ? 'The bridge has been moved, and the waterway now bends around a small block he calls the “bus stop hill”.'
      : has(flags, 'kabir-arc-1-complete')
        ? 'The bridge has been moved away from the road and its supports hold more often. The waterway is still a blue pencil line around a small block he calls the “bus stop hill”.'
        : 'The bridge has been moved away from the road, though its paper supports still need testing. The waterway is a blue pencil line around a small block he calls the “bus stop hill”.';

  const earlierIdea = has(flags, 'kabir-arc-balance')
    ? 'He has kept the bridge level since we looked at the supports.'
    : has(flags, 'kabir-arc-small-test')
      ? 'A little page of test drawings is tucked beside the model.'
      : has(flags, 'kabir-arc-break')
        ? 'He came back to the model after taking the break he chose for himself.'
        : '';

  return event(
    'c2-kabir-bridge',
    key,
    'Kabir',
    'A bridge with a different idea',
    'shetty-home',
    'c2-kabir-bridge-complete',
    'Kabir has added a little paper bench beside the cardboard road. ' + modelState + ' ' + earlierIdea +
      ' “The old bridge was too close to the road. The bus would crash into it.” He looks at the model, then at me. “I made the road wider. But now the tree has no place.” He is not upset. He is deciding whether the tree should move or whether the road should change again.',
    [
      {
        label: 'Ask him which part he wants to keep most.',
        response: '“The tree. It was here first. I can move the road around it.” He shifts the paper strip and checks that the cars still fit.',
        effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy asked Kabir which part of his model town mattered most to him; Kabir chose to keep the tree and widen the road around it.', 'c2-kabir-priority')
      },
      {
        label: 'Ask him whether the bus needs to go through the town or stop there.',
        response: '“It needs a stop! People cannot jump off while it is moving.” He adds a tiny waiting area beside the road.',
        effects: effect(key, { trust: 1, familiarity: 1 }, 'Candy asked Kabir how the bus should use the town; Kabir added a stop and a small waiting area.', 'c2-kabir-bus')
      },
      {
        label: 'Tell him it is his town, so he gets to change the plan.',
        response: '“I know.” He moves the bridge anyway, then checks the road again to see whether the new space works.',
        effects: effect(key, { respect: 1, trust: 1 }, 'Candy left the model decision with Kabir, who chose to move the bridge and test the layout himself.', 'c2-kabir-own-town')
      }
    ]
  );
}


export function getRohanMainlineInviteEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'rohan-nayak';
  if (
    week !== 3 ||
    day !== 'MONDAY' ||
    period !== 'EVENING' ||
    locationId !== 'nayak-home' ||
    has(flags, 'c2-58-complete') ||
    has(flags, 'c2-58-missed')
  ) return null;

  const opening = has(flags, 'met-rohan')
    ? ''
    : 'Rohan looks up from the phone. “I’m Rohan. You’re staying with your grandparents, right? I don’t think we’ve properly met.” I introduce myself. He moves the controller away from the charging cable and shows me the message draft.';
  const text = [
    opening,
    'Rohan is sitting on the floor beside the low table. His phone is open to a message draft. A game controller lies near his knee, but the console is off.',
    '“Ayyo, I have written this four times. It’s an invitation, not a railway timetable.”',
    'I ask what he is trying to organise.',
    '“Another game night. Not a big one. Just a few people, something to play, maybe food if everyone is hungry. But every time I write it, I start adding details.”',
    'He shows me the draft. It has a proposed start time, three game options, a backup game, a note about snacks and a question about how late everyone can stay. He has even written a line saying people can leave whenever they want, then added a second line explaining what time the last round might end.',
    '“You have already planned the part where people leave.”',
    '“I know. That’s how bad it got.”',
    'He laughs at himself, but he is not entirely joking. The last group evening was enjoyable. People arrived, played, talked and went home. The difficulty was that Rohan spent most of it checking the time and trying to keep the plan moving. When two people wanted different games, he treated it as a problem he had to solve immediately.',
    'A friend arrived after the first round had started and stood near the doorway, trying to work out whether to join. Rohan stopped the game to explain the rules, then realised another friend had to leave in ten minutes. He switched to something shorter. A third person had only just settled into the first game and asked whether they could finish it before changing.',
    'Nobody argued. They adjusted, played another round and carried on. Rohan remembers the evening as a good one, but he also remembers watching the room more than the screen. He kept checking whether the late arrival was included, whether the person leaving had enjoyed enough of the game and whether the change had annoyed the friend who wanted to finish the first round.',
    '“I was trying to make every person feel like the evening had been planned for them.”',
    '“Did anyone ask you to do that?”',
    '“No. They were just there to play. I kept turning normal differences into things I had to fix.”',
    'The late arrival found a place in the next round, the friend who had to leave went home, and the person who wanted to finish the first game stayed. The evening had adjusted without anyone needing Rohan to make every difference disappear.',
    'He looks at the draft and deletes the request for everyone to state their preferences in advance. Some people will not know what they want until they arrive.',
    '“I think I was trying to prevent the awkward bit where people decide what they want at different times.”',
    '“That’s usually the bit where people start talking to each other.”',
    'He laughs and leaves the question out of the message.',
    'He says he wants another evening with the group, but he does not want to send a message that makes people feel they have agreed to a whole schedule. He also does not want the invitation to be so vague that nobody knows what he is asking.',
    'I ask whether he actually wants to play the games he listed.',
    '“One of them. Maybe two. The rest are there because I thought someone else might prefer them.”',
    'He looks at the screen again. The draft is not wrong; it is simply trying to answer every possible question before anyone has asked one.',
    'He asks what I would change. I look at the message again. It can tell people what he wants to play without making him responsible for every minute of the evening.'
  ].filter(Boolean).join('\n\n');

  const introductionEffects = has(flags, 'met-rohan')
    ? []
    : effect(key, { familiarity: 1, respect: 1 }, 'Candy met Rohan while he was rewriting a low-pressure invitation to a small game night.', 'met-rohan');
  const sharedEnding = [
    'Whichever approach he chooses, Rohan reads the message once more. He does not add a second explanation. If he sends it, the replies can arrive when people have time. If he leaves it unsent, the evening remains his and he can decide another day.',
    '“I think I was trying to make sure nobody had a bad time before they even arrived.”',
    'I say nobody can promise that. Someone might dislike the game, get a call or leave early; none of those things means the evening failed.',
    'He likes bringing different friends into the same room. He just does not want to spend the whole evening watching them for signs that they are bored.',
    'I tell him I sometimes wait too long before joining a conversation because I cannot tell whether people are already in the middle of something. It is easier when somebody makes the invitation ordinary, without making it sound as if my arrival will change the whole evening.',
    'Rohan thinks about that. He says he has done the opposite: he tries to make the invitation so complete that nobody has to wonder what they are walking into. He had not considered that too much explanation could make a casual evening feel like something people have to prepare for.',
    "“Maybe the message only needs to say what I\'m doing. People can decide whether they want to be part of it.”",
    'I say that sounds easier to answer than a list of things everyone is expected to enjoy. He nods, then looks at the draft again. Even if someone comes for one round and leaves, that does not mean the invitation failed. It means they had time for one round.',
    'I tell him I would rather know that I can come by without having to stay until the end. Rohan says that is the kind of thing he can make clear without turning the message into a set of rules. The invitation can be open without asking anyone to account for how long they stay.',
    'He does not ask me to promise I will come. We are talking about how to invite people, not arranging a date for me. The thought seems to take some weight off the draft. He can say he wants to play, let people answer when they can and allow the evening to become whatever it becomes.',
    'The controller is still beside him. He picks it up, checks the battery and puts it down again.',
    '“I still want to play something. I just do not need to turn tonight into a test run for the next group evening.”',
    "We talk for a little while about the games he actually enjoys, rather than the ones he listed because he thought someone else might prefer them. He admits that he had almost forgotten to choose something for himself. The controller stays beside him; tonight\'s visit does not need to become a second game night.",
    'Before Candy leaves, Rohan checks the draft one last time. He has either sent a simpler invitation, asked a friend to choose one part, removed the schedule or left it unsent. He does not ask Candy to monitor the replies or help organise the evening.',
    '“If it happens, it happens. If it does not, I will still see people.”',
    'He says it more to himself than to me. Then he puts the phone away and asks whether Candy wants to come by again sometime. The question is open; there is no date attached.'
  ].join('\n\n');

  const choices: CharacterArcChoice[] = [
    {
      label: 'Keep one game and leave the rest for later.',
      response: '“Tell them what you want to play first. If somebody wants something else, you can decide when they get there.” Rohan removes the backup list. He keeps one game he actually wants to play and adds that people can bring another suggestion if they feel like it. The invitation becomes shorter without pretending everyone will want the same thing. He reads it once more and leaves the rest for the evening itself.' + '\n\n' + sharedEnding,
      effects: [...introductionEffects, ...effect(key, { familiarity: 1, respect: 1 }, 'Candy suggested keeping one game in Rohan’s invitation and leaving other choices for later.', 'r2-invite-one-game')]
    },
    {
      label: 'Ask one friend to choose the second game.',
      response: '“You don’t have to be the person who picks every round. Ask someone else what they want to play.” Rohan considers it, then adds a line asking one of the regulars to bring a choice. He says he likes having something to look forward to, but he does not need to control every part of the evening. The invitation now shares one small decision instead of assigning him every detail.' + '\n\n' + sharedEnding,
      effects: [...introductionEffects, ...effect(key, { trust: 1, respect: 1 }, 'Candy suggested asking one friend to choose the second game rather than carrying every decision alone.', 'r2-invite-delegate')]
    },
    {
      label: 'Remove the start-to-finish schedule.',
      response: '“Give them a time to arrive. Don’t decide when every round has to end.” Rohan deletes the round timings and keeps a simple start time. He leaves the end open. If someone needs to leave early, they can; if the group wants to keep playing, they can decide then. He stops trying to solve the whole evening before anyone has replied.' + '\n\n' + sharedEnding,
      effects: [...introductionEffects, ...effect(key, { familiarity: 1, trust: 1 }, 'Candy suggested removing the round-by-round schedule and leaving the evening open.', 'r2-invite-open-time')]
    },
    {
      label: 'Leave the draft unsent tonight.',
      response: '“You can wait until you actually feel like inviting people. It doesn’t have to happen because you wrote the message.” Rohan locks the phone and puts it beside the controller. He says he still wants to see the group, but he does not want to turn the invitation into another thing he has to finish before he can relax. The draft can stay there until he is ready.' + '\n\n' + sharedEnding,
      effects: [...introductionEffects, ...effect(key, { trust: 1, familiarity: 1 }, 'Candy supported Rohan in leaving the invitation unsent until he genuinely wanted to send it.', 'r2-invite-unsent')]
    }
  ];

  return {
    id: 'c2-58-rohan-invitation',
    character: key,
    speaker: 'Narration',
    title: 'The invitation he keeps rewriting',
    locationId: 'nayak-home',
    completeFlag: 'c2-58-complete',
    requiresCharacterPresence: true,
    advancesTime: false,
    text,
    choices
  };
}

export function getRohanChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'rohan-nayak';
  if (
    week !== 3 ||
    day !== 'THURSDAY' ||
    period !== 'EVENING' ||
    locationId !== 'nayak-home' ||
    has(flags, 'c2-26-complete') ||
    has(flags, 'c2-26-missed')
  ) return null;

  const opening = has(flags, 'met-rohan')
    ? ''
    : 'Rohan looks up from the controller. “I’m Rohan. You’re staying with your grandparents, right? I don’t think we’ve properly met.” I introduce myself. He gives me the same brief introduction he would give someone joining the game, without assuming I saw any earlier message draft.';
  const inviteCallback = has(flags, 'c2-58-complete') && has(flags, 'r2-invite-one-game')
    ? '“I kept the invitation to one game. It feels less like I’m trying to plan everybody’s evening.”'
    : has(flags, 'c2-58-complete') && has(flags, 'r2-invite-delegate')
      ? '“I left room for someone else to choose the next game. I don’t have to decide every round.”'
      : has(flags, 'c2-58-complete') && has(flags, 'r2-invite-open-time')
        ? '“I removed the schedule. People can decide when they’re ready to leave.”'
        : has(flags, 'c2-58-complete') && has(flags, 'r2-invite-unsent')
          ? '“I left the message unsent. I still want to see them; I just don’t need to force a plan tonight.”'
          : '';
  const missedContext = has(flags, 'c2-58-missed')
    ? '“I had a list of games, a time for each one, a backup in case somebody didn’t like the first one. I even thought about snacks. Then two people arrived late, one person wanted to leave early, and I started trying to rearrange everything while we were supposed to be playing.”'
    : '';
  const introductionEffects = has(flags, 'met-rohan')
    ? []
    : effect(key, { familiarity: 1, respect: 1 }, 'Candy met Rohan during the shared game at the Nayak home.', 'met-rohan');
  return {
    id: 'c2-26-rohan-game-without-host',
    character: key,
    speaker: 'Narration',
    title: 'A game without a host',
    locationId: 'nayak-home',
    completeFlag: 'c2-26-complete',
    requiresCharacterPresence: true,
    text: [
      opening,
      "Rohan has a controller beside him, but the screen is paused. He is scrolling through a list of games without choosing one. A glass of water sits near the edge of the table, and a second controller is still in its charging dock.",
      "“I keep making plans that need a spreadsheet.”",
      "I ask what happened to the game night.",
      "“Nothing happened. That's the problem. I planned it so carefully that I spent the whole evening checking whether everyone was having fun.”",
      "He puts the phone down and leans back.",
      inviteCallback,
      missedContext,
      "He says the people were fine. He enjoyed seeing them. What wore him out was monitoring every pause: whether someone was bored, whether the next round was ready, whether the evening was still going according to plan. By the time everyone left, he had barely played.",
      "“I want people to feel welcome. I don't want to manage their evening.”",
      "The controller rests beside him. I nod towards it.",
      "“Then let's play one round. No event. No schedule.”",
      "Rohan laughs.",
      "“One round I can manage.”",
      "He scrolls past the complicated game he had picked for the group and chooses one with short rounds and simple controls. He demonstrates the basic movement once, then hands me the second controller.",
      "The first round starts before he has finished explaining a button. I press the wrong one and walk straight into an obstacle.",
      "“That's one way to test the wall.”",
      "“I was checking whether it was solid.”",
      "“Very thorough.”",
      "He shows me the control again and lets me try without hovering. The next round goes better. We still lose, but I understand the game. Rohan waits until I ask before explaining a shortcut.",
      "“I like games where people can talk while they're playing. Competition's fine. I just don't want anyone feeling like they're being trained for an exam.”",
      "He admits that, in trying to make a group comfortable, he keeps choosing games he does not particularly want to play.",
      "“Do you still want to have everyone over again?”",
      "“Yes. I liked having them here. I just want to play too.”",
      "He would rather send one straightforward invitation and let people decide. Someone arriving late can join the next round; someone leaving early does not mean the evening has failed. He says it as a practical adjustment, not a grand new rule.",
      "The next round is close. Rohan wins by a small margin.",
      "“I could say I let you get comfortable first.”",
      "“You could.”",
      "“But I won't. It was close.”",
      "For the next game he chooses a short co-operative level. One character holds a switch while the other crosses a moving platform. He explains the timing once and leaves the controller in my hands. I press too early; the platform moves before his character reaches it, and both of us fall.",
      "He waits for the level to restart instead of taking over.",
      "“I thought the switch was the important part.”",
      "“It is. Just not before I get there.”",
      "The second attempt works. I hold the switch until he signals, then cross after him. Rohan gives a small, satisfied nod.",
      "“That's better. I think I forget this when there are more people. I start watching everybody instead of playing with them.”",
      "He gets more water. The game sits paused while I look through the menu. There are several titles I have never tried, but neither of us turns the moment into a plan for the next visit.",
      "Before I leave, he notices a slower game lower down the menu. He has kept it out of the group list because it takes longer to learn and is not ideal for people dropping in.",
      "“Maybe I'll play that when I don't have to explain it to anyone.”",
      "He opens it. The title music is quiet beneath the fan. I stay for a few minutes, asking one question about the opening scene. He gives me the short version and returns to playing. The silence between questions is comfortable.",
      "A character on the screen reaches a fork in a narrow path. Rohan pauses, then takes the longer route, away from the marker that points towards the next objective. The path leads past an abandoned station and a row of houses with their lights still on.",
      "“Is there anything there?”",
      "“Not much. That's why I like it.”",
      "He moves slowly through the area, looking at the details instead of following the marker. A radio plays somewhere behind one of the houses. The sound fades when he moves farther down the road.",
      "“The game doesn't tell you to come here. You can finish it without seeing this part. I like finding places that are there just because somebody made them.”",
      "He says he does not always have the patience for a long game, but this one lets him stop whenever he wants. He can play for twenty minutes, leave it alone for a few days and return without feeling that he has fallen behind. The story will still be there.",
      "“So you don't need to finish it every time you open it.”",
      "“Exactly. Sometimes I just want to see what's around the next corner.”",
      "He lets the character stand beside the station for a moment, then returns to the path. There is no achievement notification and no reward for taking the longer route. Rohan seems perfectly happy with that.",
      "After a while, he asks whether I play much myself. I tell him I used to spend years on one mobile game. I stopped recently, partly because it had become something I opened out of habit even on days when I wasn't enjoying it.",
      "“Do you miss it?”",
      "I think about that. I miss knowing exactly what I was doing when I opened it. I don't miss feeling that I had to keep playing just because I had played for so long.",
      "“Maybe I miss the routine more than the game.”",
      "Rohan nods. He has games he keeps installed because he likes the idea of returning to them, though sometimes he spends longer browsing than playing. He asks whether I prefer mobile or a controller; I say it depends, though I am more used to playing on a phone. He hands me the controller so I can move through the menu at my own pace.",
      "We look through a few titles. I tell him I judge a game by whether I want to return after the first session, not by how many hours I have already spent on it. He says that is probably a better test. Neither of us tries to find a replacement for the game I stopped playing; the conversation is enough for now.",
      "When I stand, he pauses the game.",
      "“Thanks for not making me plan another plan.”",
      "“It was one round.”",
      "“Exactly. One round was enough.”",
      "He unpauses after I reach the doorway. The second controller is still charged.",
      "“It's here if you feel like another round some other time.”"
    ].filter(Boolean).join('\n\n'),
    choices: [{
      label: 'Continue.',
      response: 'The evening stays an ordinary shared game, not a commitment to become a regular player. Rohan can keep playing at his own pace.',
      effects: [
        ...introductionEffects,
        ...effect(key, { familiarity: 1, trust: 1 }, 'Candy and Rohan shared a relaxed game without making either person responsible for hosting the evening.', 'c2-26-shared-game')
      ]
    }]
  };
}

export function getTaraChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'tara-nayak';
  if (
    week < 3 ||
    !has(flags, 'met-tara') ||
    !['MONDAY', 'WEDNESDAY', 'THURSDAY'].includes(day) ||
    period !== 'AFTERNOON' ||
    locationId !== 'nayak-home' ||
    has(flags, 'c2-tara-rehearsal-message-complete')
  ) return null;

  const callback = has(flags, 'tara-first-intent')
    ? 'She is still thinking about the feeling she wants the full set to leave behind.'
    : has(flags, 'tara-first-group')
      ? 'She has kept the other players’ suggestions beside her own notes.'
      : has(flags, 'tara-first-music')
        ? 'The short recording she played for me is still saved beside the rehearsal notes.'
        : '';

  return event(
    'c2-tara-rehearsal-message',
    key,
    'Tara',
    'The message after rehearsal',
    'nayak-home',
    'c2-tara-rehearsal-message-complete',
    'Tara has a rehearsal recording open on her laptop. She plays a short section, stops it, and listens again. ' + callback + ' “I changed the transition after rehearsal. I thought everyone understood what I meant, but apparently I explained it in the least useful way possible.” She rolls her eyes at herself. “One person followed the old arrangement, another tried the new one, and I got annoyed because they were not doing the same thing. Which is, technically, my fault.” She looks at the message thread, then back at the recording. “I want to send something useful while everyone still remembers what happened. I just need to work out what I should actually say.” She does not wait for me to write it for her; the phone is already in her hand.',
    [
      {
        label: 'Ask what she wants the transition to sound like before discussing the instructions.',
        response: '“The feeling first, then the count. I can send a reference recording that makes the intention clear instead of assuming they heard it in my head.”',
        effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy helped Tara clarify the musical intention before explaining the rehearsal change.', 'c2-tara-intention')
      },
      {
        label: 'Suggest sending the revised arrangement with one specific note about the change.',
        response: '“One note, one recording, and the exact bar where it changes. That is much better than another paragraph in the group chat.”',
        effects: effect(key, { trust: 1, respect: 1 }, 'Candy suggested a concise, specific rehearsal message so the group could follow the new arrangement.', 'c2-tara-communication')
      },
      {
        label: 'Tell her it is good that she noticed her own part in the confusion.',
        response: '“I can own that without turning the whole rehearsal into a disaster. I will say what I changed and what I should have told them.”',
        effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy encouraged Tara to take responsibility for the unclear rehearsal change without catastrophising it.', 'c2-tara-accountability')
      }
    ]
  );
}


export function getIshaMainlineDesignEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'isha-shetty';
  if (
    week !== 3 ||
    day !== 'SATURDAY' ||
    period !== 'MORNING' ||
    locationId !== 'shetty-home' ||
    has(flags, 'c2-60-complete') ||
    has(flags, 'c2-60-missed')
  ) return null;

  const ishaOpening = has(flags, 'met-isha')
    ? ''
    : 'Isha looks up from the prints. “I’m Isha. I live here with my parents. You’re staying with your grandparents, right? I don’t think we’ve properly met.” I introduce myself. She moves the ruler aside and makes room at the table.';
  const noticeCallback = has(flags, 'c2-22-isha-spoke')
    ? 'Isha says the noticeboard exercise made her think about what a newcomer needs to understand quickly. This assignment is deliberately different: it is not giving instructions or explaining a neighbourhood decision.'
    : '';
  const deepaOpening = has(flags, 'met-deepa-shetty')
    ? 'A quiet movement comes from the veranda. Deepa comes in with a small tray and pauses when she sees the prints. “Is this the college work you were telling me about?” Isha says it is the assignment and she is still deciding what it is.'
    : 'A quiet movement comes from the veranda. Deepa comes in with a small tray and pauses when she sees the prints. “I’m Deepa, Isha and Kabir’s mother.” I introduce myself. She says she has finished watering the pots for now and is carrying a glass back towards the kitchen. “Is this the college work you were telling me about?” Isha says it is the assignment and she is still deciding what it is.';
  const text = [
    ishaOpening,
    'Isha has spread three printed designs across the dining table. Her laptop is open beside them, but the screen has gone dark. A ruler, a pencil and a small stack of scrap paper sit near her elbow. She has placed a glass of water on the far corner, well away from the prints.',
    '“Don’t look at the left one first.”',
    'I ask why.',
    '“Because I already know what I don’t like about it. I want to see whether the other two say anything before I tell you what they’re supposed to say.”',
    noticeCallback,
    'The assignment is a one-page visual composition using only type, spacing and a few geometric shapes. Isha chose to build it around the movement of rain: the first drops, the brief pause when the roof begins to fill, and the uneven rhythm as the water runs off.',
    'The three versions approach the same idea differently. One is orderly, with the words arranged in a clean vertical line. Another uses a broad dark shape that breaks the page in two. The third has more empty space than text, with small marks gathering near the lower edge.',
    '“I wanted it to feel like listening from inside. You hear the rain before you look outside. Then it gets quiet for a second, and you think it has stopped. It hasn’t.”',
    'She taps the second design. The dark shape is meant to be the roofline. The small marks below it are drops, though they could also be read as punctuation. The heading sits too close to the edge.',
    '“Chennagide, but I know it isn’t behaving.”',
    deepaOpening,
    '“Look. But don’t ask what it’s meant to be yet.”',
    'Deepa studies the second print, then the third. She points to the broad dark shape.',
    '“I read that as a roof. The little marks underneath look like rain, but they are close together. I don’t know whether that’s the feeling you wanted.”',
    'Isha does not defend the design. She turns the print a few degrees and looks at the space between the marks.',
    '“That’s useful. I know what it is because I made it. You only know what’s on the page.”',
    'Deepa sets the tray down away from the paper.',
    '“Then I won’t ask you to explain it. I can tell you what I see. You decide whether it helps.”',
    'Isha nods. She says the preview she sent to a classmate raised a similar question, but she wants to check the actual print before changing anything. The confusion might come from the design, the small preview or the distance. She makes a note to look at the page from farther away rather than changing the marks immediately.',
    'Isha turns the prints so I can see them without leaning over the table.',
    'I ask whether she wants me to choose the best version.',
    '“No. I want to know what you noticed before I explain it. That’s different.”',
    'She asks how I would look at the three versions. I can describe the first impression, ask about the feeling she wants the viewer to have, check the page from the doorway, or decline to pretend I am the judge. The decision about what to submit remains hers.'
  ].filter(Boolean).join('\n\n');

  const ishaIntroductionEffects = has(flags, 'met-isha')
    ? []
    : effect(key, { familiarity: 1, respect: 1 }, 'Candy met Isha at the Shetty home while she was working on her independent visual-communication coursework.', 'met-isha');
  const deepaIntroductionEffects: ChoiceEffect[] = has(flags, 'met-deepa-shetty')
    ? []
    : [{
        character: 'deepa-shetty',
        changes: { familiarity: 1, respect: 1 },
        memory: 'Candy met Deepa at the Shetty home when she came in to look at Isha’s coursework.',
        flag: 'met-deepa-shetty'
      }];
  const sharedIntroductions = [...ishaIntroductionEffects, ...deepaIntroductionEffects];
  const deepaResponse = [
    'Deepa looks at the third version once more. “I like that one because I can see the pause. But I don’t know what you are trying to say, and I don’t need to. That’s your part.”',
    '“I wanted to know whether the page could hold that feeling before I explained it.”',
    'Deepa gives the prints back to her. She does not choose one or ask when the assignment is due. She takes the tray into the kitchen, leaving Isha with the decision.'
  ].join(' ');

  const sharedAfterChoice = [
    'Isha puts the three prints side by side again. The broad shape in the second version still catches her eye, but now she sees that it divides the page too sharply. The rain marks look like decoration beneath it instead of part of the same movement.',
    'She takes a scrap sheet and draws only the roofline and the marks beneath it. Without the heading, the composition feels less like a poster and more like a moment. She adds a small gap between two groups of marks.',
    '“There. That’s the part I was trying to get to. Not the rain itself. The second when you think it’s stopped.”',
    'She looks at the clock and closes the laptop. She has spent enough of the morning moving the same elements around. The next useful step is to print the revised spacing and look at it after a break, not keep adjusting it until every version begins to look identical.',
    'I ask whether she will show the next version to her classmate.',
    '“Maybe. I’ll ask what they think it is before I tell them. If I explain first, I’ll just be testing whether they listened to me.”',
    'She gathers the prints, but leaves the scrap sheet beside the laptop. The noticeboard design and the coursework are separate. The first needed to be understood by people arriving late; this one is meant to hold a feeling without explaining it away.',
    'Isha says the difference is harder to describe than she expected. When she designs something practical, she starts by asking what the person needs to find and how quickly they need to find it. The answer gives her a place to begin. With this assignment, she has to decide how much to reveal and how much to leave for someone looking at it.',
    '“If I explain the whole thing, then the page doesn’t get to do anything. But if I hide too much, it just looks like I forgot to finish it.”',
    'She turns the scrap sheet around again and points to the gap between the marks. She likes that the viewer can notice the pause without being told exactly what it represents. The heading can guide the eye, but it should not force one interpretation before the image has had a chance to work.',
    'I tell her that the page seems to be asking someone to look twice rather than understand everything immediately.',
    'She considers that, then writes the phrase in the margin. She says it is closer to what she wants than the description she had been using. It does not tell her how to finish the page, but it gives her a reason not to fill every empty space.',
    '“I can test whether it makes someone look again. I don’t have to explain what they should see.”',
    '“I like doing the practical stuff. I just don’t want every page I make to become a notice for somebody else.”',
    'She says it lightly, without complaint. The neighbourhood notice was useful work, and she is glad she could help. This assignment belongs to her in a different way. It does not need to solve a problem for the whole street or make everyone agree on what they are seeing.',
    'Her phone lights beside the laptop. A message from Tara asks whether the rain page has survived. Isha replies that it is still being negotiated; she is trying not to fill every gap. Tara answers that she is trying to stop filling every pause in the music, so perhaps they are both learning to leave things alone.',
    'Isha reads the message again and smiles. She does not change the page for Tara, and Tara has not asked her to design anything. It is a small check-in between friends who happen to be wrestling with different kinds of creative work. Isha puts the phone face down and returns to the print.',
    'Before I leave, she turns the scrap sheet around so the roofline is upside down. The marks beneath it now look like a row of small commas.',
    '“That’s interesting. I might keep that version. Or I might hate it tomorrow.”',
    'She puts the sheet beneath her notebook instead of throwing it away.'
  ].join('\\n\\n');

  const choices: CharacterArcChoice[] = [
    {
      label: 'Describe what catches your eye first, without choosing a winner.',
      response: 'I mention the dark roofline, the scattered marks and the large quiet space, without ranking the designs. Isha asks whether that first impression matches the feeling of waiting for rain to pass. She writes down the observation, but does not treat it as an instruction.' + deepaResponse + '\\n\\n' + sharedAfterChoice,
      effects: [...sharedIntroductions, ...effect(key, { familiarity: 1, respect: 1 }, 'Candy described his first impression of Isha’s three coursework designs without choosing a winner.', 'c2-60-first-impression')]
    },
    {
      label: 'Ask what she wants the viewer to feel before reading the words.',
      response: 'Isha describes the brief pause between the sound of rain and the moment it starts again. Saying it aloud makes her realise that the orderly first version feels too much like a timetable. She keeps it as a reference for spacing, not as the design she will submit.' + deepaResponse + '\\n\\n' + sharedAfterChoice,
      effects: [...sharedIntroductions, ...effect(key, { trust: 1, respect: 1 }, 'Candy asked Isha what she wanted the viewer to feel before reading the words.', 'c2-60-emotion')]
    },
    {
      label: 'Ask whether the page still makes sense from the doorway.',
      response: 'She carries the print to the doorway and holds it at arm’s length. The small marks disappear, leaving only the roofline and heading. She decides the relationship between those two elements needs another test; she does not simply enlarge everything.' + deepaResponse + '\\n\\n' + sharedAfterChoice,
      effects: [...sharedIntroductions, ...effect(key, { familiarity: 1, respect: 1 }, 'Candy asked Isha to test whether the page still made sense from the doorway.', 'c2-60-doorway')]
    },
    {
      label: 'Tell her you would rather not pretend to be the judge.',
      response: 'Isha nods. “Fair. I don’t need somebody to pick the prettiest one.” She explains the idea in her own words, then notices that the third version has the most room for the pause she wants to show. She keeps the decision to herself.' + deepaResponse + '\\n\\n' + sharedAfterChoice,
      effects: [...sharedIntroductions, ...effect(key, { trust: 1, respect: 1 }, 'Candy declined to judge Isha’s coursework and left the final design decision with her.', 'c2-60-no-judgment')]
    }
  ];

  return {
    id: 'c2-60-isha-coursework',
    character: key,
    speaker: 'Isha',
    title: 'A page that belongs to her',
    locationId: 'shetty-home',
    completeFlag: 'c2-60-complete',
    requiresCharacterPresence: true,
    advancesTime: false,
    text,
    choices
  };
}

export function getIshaChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: YouthKey = 'isha-shetty';
  if (
    week < 4 ||
    !has(flags, 'isha-arc-3-complete') ||
    day !== 'SATURDAY' ||
    period !== 'MORNING' ||
    locationId !== 'shetty-home' ||
    has(flags, 'c2-isha-print-test-complete')
  ) return null;

  const callback = has(flags, 'isha-arc-legibility')
    ? 'She has kept the information readable, even where that meant giving up a decorative detail.'
    : has(flags, 'isha-arc-voice')
      ? 'The illustration still has a place, but the information now has room to breathe.'
      : has(flags, 'isha-arc-clarity')
        ? 'She has been asking more specific questions about what the brief actually requires.'
        : 'The submitted project is behind her, but she still has the earlier print beside the new draft.';

  return event(
    'c2-isha-print-test',
    key,
    'Isha',
    'Print it at the size people will read',
    'shetty-home',
    'c2-isha-print-test-complete',
    'Isha has a printout on the table. She stands several steps away, then comes closer and marks one line with a pencil. ' + callback + ' “The layout looked balanced on my laptop. Printed, the date is too small. I kept protecting the illustration because it looked good, but the information is what people came for.” She turns the page around. “I am going to test it with someone who has not seen the brief. If they cannot find the time and place quickly, I have not finished.”',
    [
      {
        label: 'Read it once from a distance and say what catches your eye first.',
        response: 'Isha listens without defending the layout. “That is useful. I can compare what you noticed with what I wanted people to see, then decide whether the hierarchy is doing its job.”',
        effects: effect(key, { familiarity: 1, respect: 1 }, 'Candy tested Isha’s printed design from a distance and described what caught his eye first.', 'c2-isha-distance-test')
      },
      {
        label: 'Ask her to explain which information must be found fastest.',
        response: '“The event, the date and the location. If those three things are not obvious, the illustration is taking up space it has not earned.” She moves the information herself, then checks the page again.',
        effects: effect(key, { trust: 1, respect: 1 }, 'Candy asked Isha to identify the information readers need first; she revised the hierarchy herself.', 'c2-isha-hierarchy')
      },
      {
        label: 'Tell her the illustration can stay if the layout gives the information room.',
        response: '“Right. The image is not the enemy. I just gave it the space that the details needed.” She reduces the illustration slightly and saves another version.',
        effects: effect(key, { familiarity: 1, trust: 1 }, 'Candy encouraged Isha to preserve the illustration while making room for the essential information.', 'c2-isha-balance')
      }
    ]
  );
}
