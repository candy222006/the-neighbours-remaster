import type { LocationId } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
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
  week = 1
): CharacterArcEvent | null {
  if (week !== 2) return null;


  if (day === 'TUESDAY' && period === 'MORNING' && locationId === 'tea' && !has(flags, 'c2-16-complete')) {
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
      ].join('\\n\\n'),
      choices: continuation('I keep Basavaraj’s simple receipt sketch as a reminder. It is useful, not a test of whether I know every road.')
    };
  }

  if (day === 'MONDAY' && period === 'MORNING' && locationId === 'home' && !has(flags, 'c2-15-complete')) {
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

  if (day === 'WEDNESDAY' && period === 'MORNING' && locationId === 'green-path' && !has(flags, 'c2-17-complete')) {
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
        '**MEERA:** Ayyo, I don’t want the picture to answer a question nobody asked the person in it.',
        'I ask whether she could simply photograph the space when it is empty.',
        '**MEERA:** Yes. But then I have to be honest about what the picture shows. An empty square at one moment doesn’t mean nobody uses it. It means I took the picture when nobody happened to be in that part of the frame.',
        'She says the residents want a small record of how the shared space looks during the trial, especially if the bench or the open patch changes. It is not a formal report and it is not a vote. Meera offered to take a few consistent photographs because she already carries a camera and knows how to keep the viewpoint steady.',
        'She lifts the camera again, but does not take another picture. Instead, she shifts half a step to the left and studies the screen. A bright patch of water near the wall catches the light and pulls attention away from the bench. From this angle, the path looks wider than it did a moment ago. She moves back to the original position.',
        '**CANDY:** You’re checking the frame even though you already know where you want to stand.',
        '**MEERA:** The place is the same. The picture isn’t. A little change in light can make one thing look more important than it is.',
        'She says that keeping a viewpoint steady does not mean pretending the conditions are identical. The weather, shade and people will change. The useful comparison is that the camera is looking from the same place, so those changes can be seen rather than hidden.',
        '**MEERA:** A cleaner picture isn’t always a clearer one.',
        'She points to the line where the paving meets the green strip. It is not the most attractive part of the frame, but it helps show where the walking route begins. If she crops it out, the bench becomes more prominent and the space looks simpler than it is. She keeps the wider composition.',
        '**MEERA:** I can show where the bench was. I can show the shade. I can show whether the path looks clear from this angle. I cannot show that everyone agrees with the arrangement.',
        'A cyclist passes, followed by two people walking in the opposite direction. Meera waits until they have gone before checking the view again. She does not ask anyone to repeat the walk or move aside for the camera.',
        '**MEERA:** I can take another one from the same place. If the bench moves, the difference will be visible. If it doesn’t, that is useful to know too.',
        'I suggest a fixed viewpoint and a clear date-and-time note so people can compare the physical arrangement without guessing when the photograph was taken.',
        '**MEERA:** That gives the photographs a fair purpose. They can show what changed, not tell people what to think about it.',
        'I add that anyone recognisable in a frame should be asked before the image is used, and that agreeing to a photograph should not be treated as agreeing with the trial itself.',
        '**MEERA:** Yes. Those are two different questions. I can ask someone whether they are comfortable being photographed, but I can’t turn that into approval of the layout.',
        'She says that if she wants to include a recognisable person later, she will explain where the image may appear and ask directly. A casual smile or a lack of objection will not count as permission.',
        '**CANDY:** And you don’t need to photograph the discussion to show what the layout looks like.',
        '**MEERA:** Exactly. The residents can speak for themselves. The camera doesn’t need to sit between them.',
        'She decides to take one empty-layout photograph from the same position. She records the time, camera angle and weather in her notebook, keeping the frame wide enough to show the walking route even if the bench is not the most attractive part of the composition. The second image stays in her private working folder. It may help her remember the morning, but it will not be used to make a claim about how people feel.',
        '**CANDY:** Are you disappointed about leaving the stronger frame unused?',
        '**MEERA:** A little. It has more life in it. But I don’t want somebody else’s ordinary morning to become decoration just because the composition works.',
        'She checks that the lens cap is back in her pocket, then lowers the camera. She does not write a caption yet; she wants to see what the later photographs actually show before deciding how to describe the sequence.',
        '**MEERA:** I can keep a record without turning it into a verdict.',
        'She mentions that she has another set of photographs at home, taken around town after the rain. They are personal work, not part of the square record or a client delivery. She plans to sort through them later that evening and says I can stop by if I am around. She leaves it as an open invitation, not an appointment I have to keep.'
      ].join('\n\n'),
      choices: continuation('Meera keeps the wider, empty-layout frame for comparison. The image with the passer-by stays private, and her consent decision remains hers.', meetingEffects)
    };
  }

  if (day === 'FRIDAY' && period === 'MORNING' && locationId === 'ananya' && has(flags, 'met-ananya') && !has(flags, 'c2-19-complete')) {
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


  if (day === 'MONDAY' && period === 'EVENING' && locationId === 'home' && !has(flags, 'c2-29-complete')) {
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
      ].join('\\n\\n'),
      choices: continuation('I leave the laptop closed and follow Ajji to dinner. The observation stays a small part of the evening, not a report or a new responsibility.')
    };
  }

  return null;
}
