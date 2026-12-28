import type { Choice, Story } from './types';

const sundayEveningChoices: Choice[] = [
      { label: '“I’m starting to recognise the place—and the people.”', next: 'sunday-close-people' },
      { label: '“I liked having a few quiet days.”', next: 'sunday-close-quiet' },
      { label: '“There’s still a lot I haven’t seen.”', next: 'sunday-close-town' },
      { label: 'Ask Ajja what Ananya has been working on lately.', next: 'sunday-relationship-ananya', effects: [{ flag: 'sunday-callback-seen:sunday-relationship-ananya' }], requiresNotFlag: 'sunday-callback-seen:sunday-relationship-ananya' },
      { label: 'Ask whether Ananya finished the kitchen drawings.', next: 'sunday-ananya-work-callback', requiresFlag: 'ananya-work-talk', effects: [{ flag: 'sunday-callback-seen:sunday-ananya-work-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-ananya-work-callback' },
      { label: 'Ask whether Meera has lived here long.', next: 'sunday-relationship-meera', effects: [{ flag: 'sunday-callback-seen:sunday-relationship-meera' }], requiresNotFlag: 'sunday-callback-seen:sunday-relationship-meera' },
      { label: 'Ask Ajji how Devika became involved in the neighbourhood.', next: 'sunday-relationship-devika', effects: [{ flag: 'sunday-callback-seen:sunday-relationship-devika' }], requiresNotFlag: 'sunday-callback-seen:sunday-relationship-devika' },
      { label: 'Ask Ajji whether Devika was relieved to have the rota organised.', next: 'sunday-rota-devika', requiresFlag: 'saturday-contribution-rota', effects: [{ flag: 'sunday-callback-seen:sunday-rota-devika' }], requiresNotFlag: 'sunday-callback-seen:sunday-rota-devika' },
      { label: 'Ask Ajja whether Ananya appreciated having time to hear everyone out.', next: 'sunday-listened-ananya', requiresFlag: 'saturday-contribution-listened', effects: [{ flag: 'sunday-callback-seen:sunday-listened-ananya' }], requiresNotFlag: 'sunday-callback-seen:sunday-listened-ananya' },
      { label: 'Ask Ajji whether Meera got her camera gear back in one piece.', next: 'sunday-tools-meera', requiresFlag: 'saturday-contribution-tools', effects: [{ flag: 'sunday-callback-seen:sunday-tools-meera' }], requiresNotFlag: 'sunday-callback-seen:sunday-tools-meera' },
      { label: 'Mention helping Ananya with the saplings.', next: 'sunday-callback-ananya', requiresFlag: 'saturday-contribution-ananya', effects: [{ flag: 'sunday-callback-seen:sunday-callback-ananya' }], requiresNotFlag: 'sunday-callback-seen:sunday-callback-ananya' },
      { label: 'Mention helping Meera document the morning.', next: 'sunday-callback-meera', requiresFlag: 'saturday-contribution-meera', effects: [{ flag: 'sunday-callback-seen:sunday-callback-meera' }], requiresNotFlag: 'sunday-callback-seen:sunday-callback-meera' },
      { label: 'Mention helping Devika organise the work.', next: 'sunday-callback-devika', requiresFlag: 'saturday-contribution-devika', effects: [{ flag: 'sunday-callback-seen:sunday-callback-devika' }], requiresNotFlag: 'sunday-callback-seen:sunday-callback-devika' },
      { label: 'Ask Ajja whether Ananya still finds time for her garden.', next: 'sunday-ananya-routine-callback', requiresFlag: 'ananya-personal-routine-talk', effects: [{ flag: 'sunday-callback-seen:sunday-ananya-routine-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-ananya-routine-callback' },
      { label: 'Ask whether Ananya has always approached design so practically.', next: 'sunday-ananya-design-callback', requiresFlag: 'ananya-design-values-talk', effects: [{ flag: 'sunday-callback-seen:sunday-ananya-design-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-ananya-design-callback' },
      { label: 'Mention the personal photograph Meera showed you.', next: 'sunday-meera-photo-callback', requiresFlag: 'meera-shared-personal-photo', effects: [{ flag: 'sunday-callback-seen:sunday-meera-photo-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-meera-photo-callback' },
      { label: 'Ask whether Meera would take another walk along the path.', next: 'sunday-meera-walk-callback', requiresFlag: 'meera-photo-walk-interest', effects: [{ flag: 'sunday-callback-seen:sunday-meera-walk-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-meera-walk-callback' },
      { label: 'Ask Ajji whether Devika has managed to protect her quiet time.', next: 'sunday-devika-boundary-callback', requiresFlag: 'devika-work-boundaries-talk', effects: [{ flag: 'sunday-callback-seen:sunday-devika-boundary-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-devika-boundary-callback' },
      { label: 'Ask Ajja about the old house details he told you on Monday.', next: 'sunday-grandfather-memory-callback', requiresFlag: 'asked-ajjas-house-memory', effects: [{ flag: 'sunday-callback-seen:sunday-grandfather-memory-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-grandfather-memory-callback' },
      { label: 'Ask Ajji about the changes she made to the guest room.', next: 'sunday-grandmother-memory-callback', requiresFlag: 'asked-ajjis-house-changes', effects: [{ flag: 'sunday-callback-seen:sunday-grandmother-memory-callback' }], requiresNotFlag: 'sunday-callback-seen:sunday-grandmother-memory-callback' },
    ];

/**
 * Chapter 1's first-week story, from Monday's arrival through Sunday's closing scene.
 * Scene effects are deliberately lightweight CSS layers, independent of artwork.
 */
export const chapterOneStory: Story = {
  prologue: {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'bedroom',
    next: 'prologue-motivation',
    text: 'The bag is open on the bed. This time I have packed for more than a weekend. Ajja asked a few weeks ago whether I would stay longer than my usual short visits. Ajji made sure I knew it was an invitation, not an obligation. We talked about it at home, and I said yes. Amma checks the side pocket and finds the charger where I left it. “Your Ajji has cleared a drawer for you,” she says. “You can unpack properly instead of living out of that bag.” I tell her she did not have to do that. “gottu. She wanted to.” The room is still moving through an ordinary morning. Nobody is treating the journey like a farewell.',
  },
  'prologue-motivation': {
    speaker: 'Nandini',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'bedroom',
    text: 'Nandini moves one of her papers so the bag can pass without catching the table. She looks at me for a moment. “A few weeks is long enough to learn the house again. So what are you actually looking forward to?”',
    choices: [
      { label: 'Having unhurried time with Ajja and Ajji.', next: 'prologue-motivation-grandparents', effects: [{ flag: 'stay-motivation-grandparents' }] },
      { label: 'Seeing the neighbourhood as it is now.', next: 'prologue-motivation-neighbourhood', effects: [{ flag: 'stay-motivation-neighbourhood' }] },
      { label: 'Living at a different everyday rhythm for a while.', next: 'prologue-motivation-rhythm', effects: [{ flag: 'stay-motivation-rhythm' }] }
    ]
  },
  'prologue-motivation-grandparents': {
    speaker: 'Candy',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'bedroom',
    next: 'prologue-departure',
    text: '“I want to be there for the ordinary parts too. Not just the meals and the one outing everyone plans because I am visiting.” Amma nods. “Then do not try to make every evening special. Sit with them when nothing particular is happening. They will like that.”',
  },
  'prologue-motivation-neighbourhood': {
    speaker: 'Candy',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'bedroom',
    next: 'prologue-departure',
    text: '“I remember bits of the place, but I do not know what has changed or who lives there now. I would like to find out without being shown everything in one afternoon.” Nandini smiles. “Ajja will give you directions to one shop and consider the tour complete. You will have to discover the rest yourself.”',
  },
  'prologue-motivation-rhythm': {
    speaker: 'Candy',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'bedroom',
    next: 'prologue-departure',
    text: '“I want a few weeks where the days do not have to be planned around a visit. I can settle in and see what each day becomes.” Amma says I should give myself time. I do not have to fill the first day or prove that I made the most of it.',
  },
  'prologue-departure': {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'MORNING',
    background: 'morning-lane',
    next: 'arrival',
    text: 'Amma checks that the water bottle is in the side pocket. “Message when you reach. Not every ten minutes. Just when you get there.” Nandini stays by the doorway, already half-turned towards her own work. “Try not to decide what the whole town is like before breakfast.” I tell her I will wait until lunch. She laughs. I get into the car. Nobody is watching as if I am leaving for the last time. The house will carry on with its morning, and I will be back after the stay. The road out of Bengaluru opens ahead of us. By the time the town grows quieter, I recognise the turn before the driver signals.',
  },
  arrival: {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'arrival',
    effect: 'breeze',
    next: 'gate',
    text: 'The town road is still busy when the car turns into the quieter residential lane. Scooters pass beneath the rain trees. A pressure cooker whistles somewhere behind a compound wall. I remember this road being narrower. Maybe I was just smaller.'
  },
  gate: {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'arrival',
    next: 'grandmother',
    text: 'Ajja and Ajji’s house appears behind its familiar compound wall. The veranda is shaded, the garden has grown thicker, and the old gate still makes the same small scraping sound when it opens. I have visited before. Staying here is different.'
  },
  grandmother: {
    speaker: 'Saraswathi',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'veranda',
    text: 'ayyo, bandya! baa kanoo, olage baa. You must be tunbaa sustaagirabeku after that journey.',
    choices: [
      { label: 'Smile and greet her warmly.', next: 'warm-reply' },
      { label: 'Tease her about worrying.', next: 'tease-reply' }
    ]
  },
  'warm-reply': {
    speaker: 'Candy',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'veranda',
    next: 'grandfather',
    text: 'nimmanna noodiddu tunbaa khushiyaaytu, ajji. Really missed this place. I give her a quick hug.'
  },
  'tease-reply': {
    speaker: 'Candy',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'veranda',
    next: 'grandfather',
    text: 'ajji, naanu bandee bitte. ishtu tenshan yaake?'
  },
  grandfather: {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'veranda',
    text: 'howdaa, mahaaraaya bandiddaane! dodda manushya banda haage ide. How was the journey, maga?',
    autoChoice: 0,
    choices: [
      { label: '“Not bad, Ajja. The roads were busy.”', next: 'road-reply' },
      { label: '“svalpa traaphik ittu. Otherwise, fine.”', next: 'traffic-reply' }
    ]
  },
  'road-reply': {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    next: 'inside',
    text: 'raste chennaagide iiga. Road is better, but janara driving maatra innuu sudhaarisilla. He folds his newspaper and steps aside.'
  },
  'traffic-reply': {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    next: 'inside',
    text: 'adu illi yaavaagaluu irutte. nidhaanavaagi hoogabeku ashtee. He folds his newspaper and steps aside.'
  },
  inside: {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    next: 'room',
    text: 'The house smells faintly of filter coffee and the damp air that follows the monsoon. The furniture is familiar, but the small details have changed. A new calendar hangs beside the kitchen. Ajja’s reading glasses rest on the newspaper.'
  },
  room: {
    speaker: 'Saraswathi',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    text: 'ninna room meelgade ide. Go freshen up, amele kaaphi kudiyoona.',
    autoChoice: 0,
    choices: [
      { label: '“sari ajji, aidu nimisha.”', next: 'settle-room' },
      { label: '“modalu kaaphi, amele ruum!”', next: 'coffee-first' }
    ]
  },
  'settle-room': {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    next: 'arrival-unpack',
    text: 'I leave my bag in the guest room. The bed has fresh sheets, and the desk has been moved closer to the window. Someone has made the room ready without making it feel like a hotel.'
  },
  'coffee-first': {
    speaker: 'Saraswathi',
    day: 'MONDAY',
    period: 'AFTERNOON',
    background: 'living-room',
    next: 'arrival-unpack',
    text: 'ayyo, modalu kaaphina? sari, baa. She laughs and reaches for the cups.'
  },
  "arrival-unpack": {
    "speaker": "Narration",
    "background": "living-room",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "arrival-window",
    "text": "I carry my bag upstairs and leave it beside the wardrobe. The room has been prepared with the particular care of someone who knows my habits but has not seen them up close in a while: a clean towel folded over the chair, a spare phone charger near the desk, the curtains drawn just enough to keep the afternoon heat out. I open the window. From here I can see the back garden, the neighbour's tiled roof and a strip of sky caught between coconut leaves. A pressure cooker whistles somewhere nearby. A dog answers it as if the two of them have an arrangement."
  },
  "arrival-window": {
    "speaker": "Narration",
    "background": "living-room",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "arrival-kitchen",
    "text": "I unpack only what I need. The rest can wait. There is a small stack of old books on the lower shelf, most of them Ajja's, and a notebook with a few blank pages left. I recognise the desk lamp but not the little ceramic bowl beside it. When I turn it over, there is a price sticker from a shop I have never heard of. The room is familiar in outline, unfamiliar in its details. Maybe that is what staying somewhere does: it makes me notice all the things a short visit lets me ignore."
  },
  "arrival-kitchen": {
    "speaker": "Saraswathi",
    "background": "living-room",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "text": "kaaphi maadtiini. Before that, uutakke eenaadaruu beekaa? You must be hungry by now. I made rice, saaru and beans palya. Nothing fancy, just proper home food. She looks at the bag I have brought downstairs. 'adannellaa amele noodabahudu. First eat.'",
    "choices": [
      {
        "label": "Offer to help her in the kitchen.",
        "next": "arrival-help"
      },
      {
        "label": "Tell her you'll unpack later and sit with her.",
        "next": "arrival-rest"
      },
      { label: 'Ask Ajji how the house has changed since the last time you stayed here.', next: 'arrival-grandmother-memory', effects: [{ flag: 'asked-ajjis-house-changes' }] }
    ]
  },
  "arrival-help": {
    "speaker": "Candy",
    "background": "living-room",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "arrival-coffee-chat",
    "text": "naanu help maadtiini, ajji. She gives me a look that says she had not expected the offer but is pleased by it. There is no grand task waiting: just carrying the steel bowls to the table, rinsing a few curry leaves and moving a vessel away from the edge of the counter. She tells me not to touch the hot pan, then immediately asks me to pass the spoon beside it. 'alli ide, careful.' I do as I'm told. It feels good to be useful without having to make a whole thing of it."
  },
  "arrival-rest": {
    "speaker": "Saraswathi",
    "background": "living-room",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "arrival-coffee-chat",
    "text": "sari, kuutkoo. You have time. She brings a glass of water and places it within reach before returning to the kitchen. I hear the tap run, a vessel scrape against the counter, and her quiet commentary to herself as she checks what is ready. Every so often she asks a question from the kitchen—whether the room is comfortable, whether the fan works, whether I found the extra bedsheet. The questions are practical, but each one carries the same message: she has been thinking about my arrival for days."
  },
  "arrival-coffee-chat": {
    "speaker": "Srinivasa",
    "background": "veranda",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "text": "Coffee aaytaa? Come sit outside for a bit. The sun is still strong, but the veranda stays cool. He moves the newspaper aside and makes room on the bench. 'ninna trip heegittu anta keelide. But you haven't told us what you've been doing lately.' He says it casually, without turning the question into an interview. Ajji calls from inside that the coffee will get cold. 'avalige ellavuu timege beku,' he murmurs, smiling into his cup.",
    "choices": [
      {
        "label": "Tell him about the ordinary things you've been doing.",
        "next": "arrival-family-chat"
      },
      {
        "label": "Ask what has changed around town since your last visit.",
        "next": "arrival-town-chat"
      },
      {
        "label": "Admit you're still settling in and enjoy the quiet.",
        "next": "arrival-quiet-chat"
      },
      { label: 'Ask Ajja what he remembers about the house when everyone was younger.', next: 'arrival-grandfather-memory', effects: [{ flag: 'asked-ajjas-house-memory' }] }
    ]
  },
  "arrival-family-chat": {
    "speaker": "Srinivasa",
    "background": "veranda",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "veranda-evening",
    "text": "I tell him a little about the last few months—not a polished summary, just the small things that come to mind. He listens without interrupting, except to ask one or two questions when a detail catches his attention. 'howdaa? haagaadre dinagalu busy aagiddavalla.' He tells me that the house has been quieter on weekdays lately. Ajji has started keeping a list of small repairs she wants done, while he has become the unofficial person everyone asks about the road, the water supply and whose tree is dropping leaves over whose wall. 'Retirement andre kelasa mugiyitu antalla,' he says. 'kelasa maatra beere tara aagutte.'"
  },
  "arrival-town-chat": {
    "speaker": "Srinivasa",
    "background": "veranda",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "veranda-evening",
    "text": "He points beyond the gate with his newspaper. The old bakery changed owners, the pharmacy has expanded, and the bus stop has a proper shelter now. A small café opened near the square, though he insists the tea stall still makes better tea. 'hosadu bandare ellaruu alli hoogtaare. eradu tingala nantara matte haleya jaagakke baruttaare.' He tells me the main road gets crowded near school closing time and that the lane is quieter if I take the path behind the houses. It is useful information, but he gives it in fragments, remembering one thing only after the previous one has led him somewhere else."
  },
  "arrival-quiet-chat": {
    "speaker": "Narration",
    "background": "veranda",
    "day": "MONDAY",
    "period": "AFTERNOON",
    "next": "veranda-evening",
    "text": "I tell him I am still getting used to being here. He nods as though that is a complete answer. For a while we watch the lane. A delivery rider checks his phone beneath the rain tree; a woman across the road shakes a doormat over her wall; somewhere a child practises the same three notes on a keyboard. Ajja does not fill the silence with advice. After a while he asks whether I want another coffee. I say maybe later. 'sari. illi yaaruu oodisuttilla,' he says. Nobody is rushing me."
  },
  'veranda-evening': {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'EVENING',
    background: 'veranda',
    effect: 'breeze',
    text: 'illi kuutkoo. Evening hottige ii jaaga tunbaa chennaagirutte.',
    autoChoice: 0,
    choices: [
      { label: 'Ask what has changed in the neighbourhood.', next: 'town-changes' },
      { label: 'Ask about the people living nearby.', next: 'neighbours' },
      { label: 'Just sit with him for a while.', next: 'quiet-evening' }
    ]
  },
  'town-changes': {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'EVENING',
    background: 'veranda',
    next: 'dinner',
    text: "kelavu manegalu badalaagive, angadigaluu hosadaagive. haleya beekari maatra muchchibittaru. Ajja tells me the new owner kept the old signboard for a few weeks before replacing it. He had complained about it at the tea stall, apparently, because one of the regulars said the sign was older than both of them. 'adanna bittu beere eenaadaruu keelu,' he says, catching my smile. I ask whether the neighbourhood is still mostly the same people. 'Same people, different knees,' he replies. 'manegalu badalaaguttave, janaru nidhaanavaagi badalaaguttaare. But the evening noise is almost the same.'"
  },
  neighbours: {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'EVENING',
    background: 'veranda',
    next: 'dinner',
    text: "kelavaru tunbaa varshagalinda illiddaare. innuu kelavaru hosadaagi bandiddaare. nidhaanavaagi parichaya aagutte. He names a few houses, then stops himself before turning the whole lane into a directory. One family moved closer to their daughter's school; another house is being renovated room by room. 'mundina mane yaaraddu anta tilkondare saakaagalla. avaru yaavaaga horage baruttaare, yaavaaga kelasakke hooguttaare, adannuu nidhaanavaagi gottaagutte.' He looks down the lane. “Give it a few days. You'll start recognising people without trying.” I ask whether he knows everyone. He looks at me over his glasses. 'nanage gottilla anta heelidre naale ellaruu beesara maadkoltaare.'"
  },
  'quiet-evening': {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'EVENING',
    background: 'veranda',
    next: 'dinner',
    text: "We sit without saying much. A scooter passes, a gate clicks shut farther down the lane, and the evening settles around the house. Ajja turns a page of the newspaper but does not seem to be reading. From the kitchen, Ajji asks whether we want the fan on. He says no, then changes his mind when the air goes still. I watch a small moth circle the veranda light. There is something reassuring about being allowed to sit without performing interest or inventing conversation. After a while he points out a bird settling in the rain tree. 'naale belagge idakkinta jaasti saddu maadutte,' he says. I believe him."
  },
  dinner: {
    speaker: 'Saraswathi',
    day: 'MONDAY',
    period: 'NIGHT',
    background: 'living-room',
    text: 'innuu svalpa tagoo. ishtu kadime tindare heege? You barely touched the sambar!',
    autoChoice: 0,
    choices: [
      { label: '“ajji, saaku! hotte tunbide.”', next: 'dinner-full' },
      { label: '“svalpa innuu haaki.”', next: 'dinner-more' }
    ]
  },
  'dinner-full': {
    speaker: 'Srinivasa',
    day: 'MONDAY',
    period: 'NIGHT',
    background: 'living-room',
    next: 'day-end',
    text: "avala jote vaada maadabeeda. konege innuu jaasti haaktaale. I tell him I can hear that. Ajji pretends not to notice us talking about her and asks whether the sambar needs more salt. Ajja says it is perfect; she says he says that about everything. The argument lasts exactly long enough for her to add one more spoon to his plate. 'noodu,' he says quietly. I laugh, and Ajji catches us both. 'eenadu? ibbaruu seeri eenu planning maadtiddiiraa?' Neither of us answers quickly enough."
  },
  'dinner-more': {
    speaker: 'Saraswathi',
    day: 'MONDAY',
    period: 'NIGHT',
    background: 'living-room',
    next: 'day-end',
    text: "hiige heelabeku! innondu svalpa. She serves a little more, then sits down at last. The conversation drifts to the rain, the price of vegetables and a small leak near the back step that Ajja says he has already fixed. Ajji disagrees with the word fixed. 'niivu ondu batte kattidre repair aaytaa?' He says it is holding perfectly well. She gives me a look as if asking me to judge. I stay diplomatically quiet. 'sari, niinu hosadaagi bandiddiiya. innuu namma jagalakke judge aagabeeda,' she says, smiling."
  },
  'day-end': {
    speaker: 'Narration',
    day: 'MONDAY',
    period: 'NIGHT',
    background: 'living-room',
    next: 'tuesday-breakfast',
    text: "The house settles slowly. A tap runs somewhere near the back. A television murmurs behind a closed door. I know this house from visits, but waking up here every day might feel different. Before going upstairs, Ajji checks whether I have kept my phone charger near the bed and reminds me where the extra towel is. Ajja turns off the veranda light, then turns it back on because he has forgotten his newspaper. From the landing I hear them exchange a few quiet words in Kannada about tomorrow's breakfast. The sounds are small and familiar, and I realise I have not once checked how late it is. My phone shows two new family check-ins, one from Amma and one from Nandini. I can open their messages now or answer later; nobody is waiting for a report tonight. I put the phone on charge and let the house settle."
  },
  'tuesday-breakfast': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'TUESDAY',
    period: 'MORNING',
    text: 'eddeyaa? baa, tindi tinnu. Breakfast maadkondu angadiyinda eradu vastu tarabeku.',
    choices: [
      { label: 'Take the shopping list and help Ajji pack a small parcel.', next: 'tuesday-breakfast-help' },
      { label: 'Stay for a moment and talk over breakfast.', next: 'tuesday-breakfast-chat' },
      { label: 'Say you’ll go a little later.', next: 'tuesday-later' }
    ]
  },
  "tuesday-breakfast-help": {
    speaker: "Saraswathi", background: "living-room", day: "TUESDAY", period: "MORNING", next: "tuesday-lane",
    text: "ayyo, niinu sahaaya maadtiiyaa? sari, ii dabbige svalpa tindi haaku. I’m sending a small parcel to your aunt later, so the kitchen is already in a state. She asks whether I slept comfortably, then remembers the fan made a noise last night and insists she will ask someone to look at it. I tell her it was fine. 'niivu banda meele manege matte svalpa gaddala bandide,' she says, sounding pleased rather than inconvenienced. She wraps the parcel in newspaper and tells me not to forget the shopping list."
  },
  "tuesday-breakfast-chat": {
    speaker: "Saraswathi", background: "living-room", day: "TUESDAY", period: "MORNING", next: "tuesday-lane",
    text: "She places dosa and chutney on the table and sits for a moment instead of immediately returning to the kitchen. 'ivattu horage hoodare angadiyinda kottanbari kuuda tandubidu. But don't buy too much; the bunches are enormous this week.' I ask whether she needs anything else. She thinks, names two things, forgets one, then remembers it just as I stand up. 'ayyo, sakkare! See, this is why I write lists.' She slides the paper towards me with a small smile."
  },
  "tuesday-shop-followup": {
    speaker: "Shopkeeper", background: "shop", day: "TUESDAY", period: "MORNING", next: "tuesday-tea",
    text: "He gathers the things from the shelf without asking me to repeat the list. “nimma ajji yaavaagaluu idee brand tagootaare. Last time she said the packet was smaller. I told her everything is getting smaller except the price.” He weighs the coriander, shakes off the loose leaves and adds a little extra. I ask whether he has been here long. “nanna tande shurumaadiddu. I was shorter than that counter when I first started helping.” He taps the wooden edge as if it were an old friend. He remembers when the shop sold fewer packaged goods and more things weighed out by hand. The shelves have changed, but the old wooden counter has not. “People come in for one thing and remember three more while they are standing here. That is why I keep a pencil behind the register.” He writes Ajji’s usual items on a small slip, folds it and puts it beside the till. “Next time, bring this. I will still ask what you forgot.”"
  },
  "tuesday-regulars-chat": {
    speaker: "Regular 1", background: "tea-stall", day: "TUESDAY", period: "MORNING", next: "tuesday-ananya",
    text: "“ninna ajja innuu belagge paper ooduttaaraa?” the older man asks. Before I can answer, his friend cuts in: “Paper oodoodu sari, aadare news keeli blood pressure eerisikollabaaradu.” They disagree about whether the road repair has actually improved traffic. The tea-stall owner sets down another glass and tells them both to move their elbows before somebody’s tea ends up on the newspaper. Their argument pauses for exactly three sips. One of them asks whether I am staying with Srinivasa and Saraswathi. When I say yes, he nods as though a piece of local information has been confirmed. “Then you will hear the same road story every morning. Your grandfather has been telling it since the first pothole.” His friend insists the pothole was smaller then. Neither can agree on the year. They ask whether I have tried the tea without sugar, then immediately tell me not to. “First learn the place,” the owner says. “After that, you can start having opinions.”"
  },
  "tuesday-ananya-open": {
    speaker: "Ananya", background: "ananya-garden", day: "TUESDAY", period: "MORNING",
    text: "'Candy, right? I’m Ananya. I think I saw you when you were much shorter and very serious about the biscuit tin.' She shifts a parcel of potting mix against her hip. 'I’m trying to finish this before I have to leave for school pickup. The garden has chosen today to demand attention.' She says it with the weary affection of someone negotiating with a familiar, slightly unreasonable housemate.",
    autoChoice: 0,
    choices: [
      { label: 'Ask what she is trying to grow.', next: 'tuesday-ananya-garden-chat' },
      { label: 'Ask whether interior design keeps her this busy.', next: 'tuesday-ananya-work-chat' },
      { label: 'Wish her luck and let her finish.', next: 'tuesday-ananya-bye' }
    ]
  },
  "tuesday-ananya-brief": {
    speaker: "Ananya", background: "ananya-garden", day: "TUESDAY", period: "MORNING",
    text: "'Candy, okay. Nice to meet you properly.' She gives a quick nod, keeping one hand on the parcel so it does not slide. 'I’m in the middle of a small garden emergency, so forgive me if I’m not very sociable today. ii gidagalige timing sense illa.' A leaf has caught on her sleeve; she notices it and brushes it away.",
    autoChoice: 0,
    choices: [
      { label: 'Ask what happened to the plants.', next: 'tuesday-ananya-garden-chat' },
      { label: 'Ask whether she works from home often.', next: 'tuesday-ananya-work-chat' },
      { label: 'Smile and let her get back to it.', next: 'tuesday-ananya-bye' }
    ]
  },
  "tuesday-ananya-task": {
    speaker: "Ananya", background: "ananya-garden", day: "TUESDAY", period: "MORNING",
    text: "She sets the parcel down and checks the soil near a row of pots. 'idakke niiru haakidre saaku anta anistu, but apparently I nearly drowned it.' Her phone lights up on the veranda table. She glances at the message, smiles to herself and turns it face down again. 'I can add you to the lane WhatsApp group if you want. Mostly water-supply notices and parcels delivered to the wrong house. Useful, occasionally noisy.' She leaves the phone in her hand and waits for my answer. 'Anyway, welcome back to the lane. If you need directions, ask Ajja. If you need the actual current version, ask someone under forty.' She laughs, then returns to the plants.",
    choices: [
      { label: 'Sure, add me.', next: 'tuesday-ananya-group-joined', effects: [{ flag: 'joined-lane-group' }] },
      { label: 'Maybe later. I’ll ask if I need it.', next: 'tuesday-end' }
    ]
  },
  "tuesday-ananya-group-joined": {
    speaker: "Narration", background: "ananya-garden", day: "TUESDAY", period: "MORNING", next: "tuesday-end",
    text: "A moment later my phone buzzes. Ananya has added me to the lane group. The first message is a water-supply reminder, followed by a question about a parcel at the wrong gate. I can already see what she meant by occasionally noisy."
  },
  "wednesday-path-detail": {
    speaker: "Narration", background: "green-path", day: "WEDNESDAY", period: "MORNING", next: "wednesday-meera",
    text: "The path narrows where the rain trees lean over it. A man in a faded cricket shirt is trying to coax a reluctant dog past a puddle. Near the wall, someone has left a row of small clay pots to catch the runoff from a drainpipe. The place is not untouched nature; it is a green strip that people keep adjusting to fit their ordinary lives. I slow down where the path opens again. A woman carrying a cloth bag steps aside to let a cyclist pass, then returns to speaking on the phone. The drain channel is partly hidden by grass, but the water is moving. A few leaves have collected where the path dips. I can hear traffic from the main road without seeing it. There is a bench farther ahead, its paint worn where people rest their hands. I sit for a moment, then stand again when a pair of schoolchildren come around the bend, arguing about whose turn it is to carry a project model."
  },
  "wednesday-square-detail": {
    speaker: "Narration", background: "town-square", day: "WEDNESDAY", period: "MORNING", next: "wednesday-square-return",
    text: "A bus pulls away with a rattle, leaving behind the smell of wet dust and diesel. At the bakery, a worker carries a tray through the side door. Two college students share one earbud while waiting near the photocopy shop. I buy a bottle of water and check the street names on the small board beside the bus shelter. The square is easier to understand when I stop treating it like a landmark and watch what people use it for. A delivery rider waits near the curb while a shopkeeper checks a parcel label. A woman crosses with a bag of vegetables balanced against her hip. The bus shelter has a faded route map, but the handwritten timings taped beside it look newer. I ask the photocopy-shop owner whether the café is farther down the road. He points with his chin and says it is easier to walk than explain. I follow the direction, passing a row of low buildings with open shutters and potted plants near their entrances."
  },
  "wednesday-square-return": {
    speaker: "Narration", background: "town-square", day: "WEDNESDAY", period: "MORNING", next: "wednesday-meera",
    text: "After looking around the square, I take the quieter side street back towards the residential edge. The shopfronts thin out, and the green strip behind the houses comes back into view. By the time I reach the flowering hedge, the traffic has faded behind the trees."
  },
  "wednesday-meera-work": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING", next: "wednesday-meera-intro",
    text: "'I’m trying to finish a small set of photographs before the light changes. Client wants something that feels local, not like a travel brochure.' She checks the camera screen, then looks back at the hedge. 'ellaruu huuvannee photo tegiitaare. I’m trying to get the rain marks on the leaves without making the whole thing look staged.' She says it lightly, but her attention has already returned to the frame."
  },
  "wednesday-meera-photo-followup": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING",
    text: "'See the corner here? It’s not technically perfect. The focus slips a little, but I like that the background is still alive.' She zooms in, then out again. 'kelavomme perfect photo beeda. It should feel like you were standing there.' She asks whether I take pictures often. Before I can give a proper answer, a cyclist rings a bell behind us and she steps aside to let him pass.",
    choices: [
      { label: "Ask how she balances a client's brief with her own eye.", next: "wednesday-meera-client-work", effects: [{ character: "meera", changes: { familiarity: 1 }, memory: "Meera explained how she balances a client's brief with her own photographic judgement.", flag: "meera-client-work-talk" }] },
      { label: "Ask what makes an ordinary place worth photographing.", next: "wednesday-meera-photo-eye", effects: [{ character: "meera", changes: { chemistry: 1 }, memory: "Meera shared what draws her to overlooked details in familiar places." }] },
      { label: "Let her get back to the deadline.", next: "wednesday-meera-give-space", effects: [{ character: "meera", changes: { respect: 1 }, memory: "Candy let Meera return to her deadline without extending the conversation." }] }
    ]
  },
  "wednesday-meera-client-work": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING",
    text: "She glances at the message preview on her phone. 'The client wants the place to look welcoming, but they keep sending examples where nobody lives there. No wires, no laundry, no people crossing the frame.' She laughs softly. 'namma uuru haage illa. A real place has all those things. I can make the picture clean without pretending the town is empty.' She says the client is not difficult, exactly; they are trying to imagine what will make someone book a stay. Her job is to understand that and still make something honest. 'Sometimes the brief gets better after you ask what they actually mean.'",
    autoChoice: 0,
    choices: [
      { label: 'Ask what she photographs when nobody is paying her.', next: 'wednesday-meera-personal-work' },
      { label: 'Ask whether she ever disagrees with a client about the final image.', next: 'wednesday-meera-personal-photo' },
      { label: 'Let her get back to the deadline.', next: 'wednesday-meera-close' }
    ]
  },
  "wednesday-meera-photo-eye": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING",
    text: "She looks back towards the hedge. 'Usually something people stopped noticing.' A cracked blue pot with a stubborn plant in it. The light on a bus window. Someone's slippers lined up outside a house. 'naanu peoplenna pose maadisoodakkinta, avaru tamma kelasa maadtiroodu capture maadoodu ishta.' “I like photographing people as they are. If I ask them to pose, they stop doing whatever caught my eye.” Then she shrugs, as if she has said more than she intended. 'Maybe that's why I like this lane. Nothing here is trying to impress anybody.'",
    autoChoice: 0,
    choices: [
      { label: 'Ask her to show you one photograph she took just for herself.', next: 'wednesday-meera-personal-photo' },
      { label: 'Offer to walk a little farther while she looks for another frame.', next: 'wednesday-meera-path-walk' },
      { label: 'Tell her you understand and leave her to work.', next: 'wednesday-meera-close' }
    ]
  },
  "wednesday-meera-give-space": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING", next: "wednesday-meera-close",
    text: "I tell her I should let her finish before the light changes again. 'ayyo, thanks. I was trying not to look at the time every ten seconds.' She checks the preview once more and slips the phone into her pocket. 'Freelance work has flexible hours, which is a polite way of saying the deadline follows you everywhere.' She smiles, not asking me to stay. 'Next time, if you see me taking a picture, you can tell me whether it looks like the place you remember.' It is an easy invitation, not an appointment.",
  },
  "wednesday-meera-brief-followup": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING", next: "wednesday-meera-close",
    text: "'No worries. I won’t keep you standing here.' She adjusts the strap on her shoulder and checks a message. 'I have to send a preview before lunch. Freelance life andre freedom ide, but deadlines kuuda ive.' She says it with a grin that suggests she has made peace with the contradiction, at least for this morning."
  },
  "wednesday-meera-close-extra": {
    speaker: "Meera", background: "green-path", day: "WEDNESDAY", period: "MORNING", next: "wednesday-afternoon",
    text: "'niinu illi kelavu dina irtiiyaa? Then we’ll probably run into each other again.' It is not a promise or an invitation, just the practical confidence of someone who knows the paths cross. She lifts the camera in a small goodbye. 'sari, take care. And watch that muddy turn near the stream.' She walks back towards the hedge, already looking for the next patch of light."
  },
  "wednesday-evening-detail": {
    speaker: "Srinivasa", background: "veranda", day: "WEDNESDAY", period: "EVENING", next: "wednesday-tell-meera",
    text: "He listens while I describe the walk and the route back towards the main road. “alli belagge jana jaasti iruttaare. Evening hottige makkalu aata aadtaare.” I mention the photographer. “miiraa irabeku. avalu belakannee hinbaalisuttaale,” he says. He asks whether she was working or simply taking pictures for herself. I admit I am not sure. “adu olleyadu. modala dinavee ellavannuu tilkollabeekilla.” He returns to his newspaper, then asks whether I found the bakery. I tell him I have not gone in yet. He gives me a brief description of the side street and adds that the bakery changes its display depending on the day. “Your grandmother knows which things are fresh. Ask her before you buy too much.” He folds the page and asks whether I want to go there together later in the week. It is not a plan yet, only an idea left on the table."
  },
  "wednesday-evening-places": {
    speaker: "Srinivasa", background: "veranda", day: "WEDNESDAY", period: "EVENING", next: "wednesday-end",
    text: "He listens while I describe the route back towards the residential edge and the green strip behind the houses. “alli belagge jana jaasti iruttaare. Evening hottige makkalu aata aadtaare.” He says the green path gives people a quieter way between the houses and the main road. I tell him the traffic faded as I got closer to the flowering hedge. He asks whether I found the bakery. I tell him I have not gone in yet. He gives me a brief description of the side street and adds that the bakery changes its display depending on the day. “Your grandmother knows which things are fresh. Ask her before you buy too much.” He folds the page and asks whether I want to go there together later in the week. It is not a plan yet, only an idea left on the table."
  },
  "wednesday-evening-quiet-extra": {
    speaker: "Saraswathi", background: "veranda", day: "WEDNESDAY", period: "EVENING", next: "wednesday-quiet",
    text: "'sari, svalpa nadedaadidare saaku. uuru nidhaanavaagi parichaya aagutte.' She asks whether the sun was too strong and whether I remembered to carry water. When I say yes, she looks satisfied. 'naale maarukattege hoogabeku. If you’re free, you can come with me.' She says it as an option, not an assignment, then turns to ask Ajja whether the coriander seeds have arrived."
  },
  'tuesday-later': {
    speaker: 'Saraswathi',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'living-room',
    next: 'tuesday-lane',
    text: 'sari, aatura eenilla. horage hooguvaaga heelu. A little later, I decide to stretch my legs and take the list anyway.'
  },
  'tuesday-lane': {
    speaker: 'Narration',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'morning-lane',
    effect: 'breeze',
    next: 'tuesday-shop',
    text: 'The lane looks different in daylight. Someone sweeps their front step; a delivery rider checks an address beneath the big tree. A handwritten notice mentions a residents’ activity on Saturday. The leaves move gently overhead.'
  },
  'tuesday-shop': {
    speaker: 'Shopkeeper',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'shop',
    text: 'oohoo, raav avara mommaganaa? chikkavaniddaaga biscuit dabbigalannee noodtidde! Still the same, ah?',
    choices: [
      { label: '“That still sounds like me.”', next: 'tuesday-shop-chat' },
      { label: '“nimage innuu nenapideyaa?” (You still remember?)', next: 'tuesday-shop-chat' }
    ]
  },
  'tuesday-shop-chat': {
    speaker: 'Candy',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'shop',
    next: 'tuesday-shop-followup',
    text: 'nanage angadi ashtu nenapilla. aadare biskat maatra khandita nenapirutte. The shopkeeper laughs and points down the junction. “chahaa angadi allee ide. ketli saddu keelisutte.”'
  },
  'tuesday-tea': {
    speaker: 'Tea-stall owner',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'tea-stall',
    effect: 'steam',
    text: 'chahaa beekaa? Sugar kadimeyaa, jaastiyaa?',
    choices: [
      { label: '“howdu, ondu chahaa. sakkare svalpa kadime.”', next: 'tuesday-regulars', effects: [{ flag: 'visited-tea-stall' }] },
      { label: '“beeda, dhanyavaada. manege hoogabeku.”', next: 'tuesday-ananya', effects: [{ flag: 'visited-tea-stall' }] }
    ]
  },
  'tuesday-regulars': {
    speaker: 'Regular 1',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'tea-stall',
    effect: 'steam',
    next: 'tuesday-regulars-chat',
    text: 'shriinivaasara maneya huduganaa? ajjanige namma namaskaara heelappa. The two older men return to their Kannada argument about the road. “ninna kaaladalli ellavuu chennaagittante!” “howdu, ninna kaaladalli maatra gundigalee iralilla!” Their laughter follows me as I leave.'
  },
  'tuesday-ananya': {
    speaker: 'Ananya',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'ananya-garden',
    effect: 'breeze',
    text: 'haay! niinu Srinivasa uncle avara mommaga alvaa? I’m Ananya. ninna hesaru?',
    choices: [
      { label: '“Yeah. Candy. Still getting used to the place.”', next: 'tuesday-ananya-open', effects: [{ character: 'ananya', changes: { familiarity: 1 }, memory: 'Their first proper introduction in the neighbourhood.', flag: 'met-ananya' }] },
      { label: '“howdu. nimmannu hinde noodida nenapide.” (Yes. I think I’ve seen you before.)', next: 'tuesday-ananya-brief', effects: [{ character: 'ananya', changes: { familiarity: 2 }, memory: 'Candy recognises Ananya from an earlier visit.', flag: 'met-ananya' }] }
    ]
  },
  'tuesday-ananya-bye': {
    speaker: 'Ananya',
    day: 'TUESDAY',
    period: 'MORNING',
    background: 'ananya-garden',
    next: 'tuesday-ananya-task',
    text: 'chennaagide. aaraamaagi hondikollu. Take your time, okay? iiga svalpa kelasa ide, matte sigoona. She shifts the parcel in her arms and gives me a friendly smile. No long introduction, no awkward attempt to keep me there.'
  },
  'tuesday-end': {
    speaker: 'Narration',
    background: 'morning-lane',
    effect: 'breeze',
    day: 'TUESDAY',
    period: 'MORNING',
    next: 'tuesday-homecoming',
    text: 'The walk back feels shorter. I have a shopping list in my hand, a better sense of the junction, and one new name to remember. This neighbourhood is beginning to look less like a place I visit and more like somewhere I might actually stay.'
  },
  'wednesday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: 'ivattu svalpa free ideyaa? manellee kuutirabeeda. Go out, svalpa walk maadi baa.',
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
    text: 'hasiru daari hididu hoogu. kereya kade hooguva modalu ondu chikka daari barutte. alli shaantiyaagirutte. (Take the green path. There’s a small lane before the route towards the lake. It’s quiet there.)'
  },
  'wednesday-path': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-path-detail',
    text: 'The path follows the edge of a broad green strip behind the houses. A few people walk dogs; a woman waters potted plants near a low wall. The town is close enough to hear, but the trees soften the noise.'
  },
  'wednesday-square': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-square-detail',
    text: 'The small town square is more practical than picturesque: a bus stop, a pharmacy, a bakery, a photocopy shop and a few shaded benches. People cross it without making an occasion of it.'
  },
  'wednesday-meera': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: 'A woman crouches near the flowering hedge, adjusting the angle of a camera. She takes two photographs, checks the screen and notices me looking.',
    choices: [
      { label: 'Offer a small greeting.', next: 'wednesday-meera-hello', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'A first greeting on the green path.', flag: 'met-meera' }] },
      { label: 'Wait until she finishes.', next: 'wednesday-meera-wait', effects: [{ character: 'meera', changes: { respect: 1 }, memory: 'Candy gives Meera space to finish taking photographs.', flag: 'met-meera' }] },
      { label: 'Keep walking; maybe another time.', next: 'wednesday-meera-missed' }
    ]
  },
  'wednesday-meera-hello': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: 'haay. niinu hosadaagi bandiddiiyaa? ii kade modalu noodida nenapilla. I don’t think we’ve met.',
    choices: [
      { label: '“I’m staying with Srinivasa and Saraswathi.”', next: 'wednesday-meera-work' },
      { label: '“howdu, kelavu dinagala hinde bande.” (Yes, I arrived a few days ago.)', next: 'wednesday-meera-work' }
    ]
  },
  'wednesday-meera-wait': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-meera-work',
    text: 'She lowers the camera and gives me an easy smile. “ondu nimisha aaytaa? saari, belaku badalaagtittu.”'
  },
  'wednesday-meera-intro': {
    speaker: 'Meera',
    enterFlags: ['met-meera'],
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: 'naanu miiraa. I live just nearby. Photography kelasa maadtiini, mostly freelance.',
    choices: [
      { label: 'Ask what she was photographing.', next: 'wednesday-meera-photo', effects: [{ character: 'meera', changes: { familiarity: 1, chemistry: 1 }, memory: 'Meera shares a photograph of flowers caught in a patch of afternoon light.', flag: 'asked-meera-about-photography' }] },
      { label: 'Introduce yourself and keep it brief.', next: 'wednesday-meera-brief', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'A brief introduction before Meera heads back to work.' }] }
    ]
  },
  'wednesday-meera-photo': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-meera-photo-followup',
    text: 'ii huuvina meele belaku biiloo riiti chennaagittu. svalpa hottu maatra irutte. She shows me the picture. It is mostly light and colour, with the flowers barely in focus.'
  },
  'wednesday-meera-brief': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-meera-brief-followup',
    text: 'sari, matte sigoona. Evening hottige ii daari innuu chennaagirutte. The light is lovely then. She slips the camera strap over her shoulder.'
  },
  'wednesday-meera-close': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
    next: 'wednesday-meera-close-extra',
    text: 'ninna hesaru? Candy? sari, nenapittukoltiini. She checks the time on her phone. “naanu hoogabeku. phootoo kalisabeku.” The conversation ends naturally, with no attempt to stretch it.'
  },
  'wednesday-meera-missed': {
    speaker: 'Narration',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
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
    text: 'ivattu horage hoogiddeyaa? eenaadaruu hosadaagi noodidiyaa?',
    autoChoice: 0,
    choices: [
      { label: 'Tell him about the photographer near the hedge.', next: 'wednesday-evening-detail', requiresFlag: 'met-meera' },
      { label: 'Tell him about the walk.', next: 'wednesday-evening-places' },
      { label: 'Keep the answer general.', next: 'wednesday-evening-quiet-extra' }
    ]
  },
  'wednesday-tell-meera': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'WEDNESDAY',
    period: 'EVENING',
    next: 'wednesday-end',
    text: 'avalaa? miiraa olleya hudugi. yaavaagaluu kyaameraa hidkondee oodaadtirtaale. He says it as a passing observation, not a biography.'
  },
  'wednesday-quiet': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'WEDNESDAY',
    period: 'EVENING',
    next: 'wednesday-end',
    text: 'chennaagide. nidhaanavaagi uuru parichaya aagutte. She asks whether I want coffee.'
  },
  'wednesday-end': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'WEDNESDAY',
    period: 'NIGHT',
    next: 'wednesday-homecoming',
    text: 'By the third evening, I have a few more landmarks in my head. The quiet path, the small square and the turns between them are beginning to feel less like directions and more like places.'
  },
  'thursday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'Candy, maarukattege hoogtiiyaa? Coffee powder mugidide. innuu eradu saamaanu beku. List baredu ittiddiini—coffee powder, bella, saasive, and a small bunch of coriander.',
    choices: [
      { label: 'Offer to go now.', next: 'thursday-market' },
      { label: 'Ask Ajji to check the list with you.', next: 'thursday-list' },
      { label: 'Ask Ajja which route is easiest.', next: 'thursday-route' }
    ]
  },
  'thursday-list': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-market',
    text: 'She hands me the list and reads it back: coffee powder, jaggery, mustard seeds and a small bunch of coriander. She circles the smaller jaggery packet. “idu chikkadu saaku. Don’t bring the large one unless they have run out.”'
  },
  'thursday-route': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-market',
    text: 'mukhya rasteyalli hoogu. male bandare haleya bas nildaanada shed kelage nillabahudu. (Take the main road. If it rains, you can wait under the old bus-stop shelter.) He folds his newspaper. “matte daari tappidre yaarannaadaruu keelu. naksheginta jana olleyadu.” (If you get lost, ask someone. People are better than maps.)'
  },
  'thursday-market': {
    speaker: 'Narration',
    background: 'market-street',
    effect: 'breeze',
    day: 'THURSDAY',
    period: 'MORNING',
    text: "The market street is busier than the square. A vegetable cart is being unloaded, two scooters wait behind a delivery van, and the bakery has propped its side door open. I check Ajji’s list before stepping around a puddle. A flower seller is arranging jasmine into small strings while a customer waits with exact change ready in her palm. The vegetable vendor calls out the price of tomatoes, then changes it when he sees the rain starting again. A man carries a sack of rice into a provision store. Nobody moves quickly, but everyone seems to know where they need to stand. I pause near the flower stall to let a family pass with a child holding a paper windmill. The windmill turns in the wet air. By the time I reach the shop, one corner of Ajji’s list has softened from the damp. I fold it inward and keep it in my pocket.",
    choices: [
      { label: 'Finish the shopping first.', next: 'thursday-shopping' },
      { label: 'Stop beneath the awning while the drizzle passes.', next: 'thursday-awning' }
    ]
  },
  'thursday-shopping': {
    speaker: 'Shopkeeper',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-market-chat',
    text: "“kaaphi pudi yaavadu beku? adee haleya bryaandaa?” (Which coffee powder? The same old brand?) I show him the list. He reads it twice, then adds, “bella illi ide. saasive maatra pakkada angadiyalli sigutte.” (Jaggery is here. You’ll get mustard seeds at the next shop.) He asks whether Saraswathi is still buying the smaller jaggery packet. I say I think so. “She will tell me if I get it wrong.” He checks the back shelf, then shakes his head. “The smaller one is finished today. Take this one; it is only a little more.” I accept the next size. He weighs the coriander too, adds it to the bag and wraps the coffee powder and jaggery separately. He points out the next shop and tells me to take the inside path because the van is blocking the road. I thank him and tuck the bag under my arm."
  },
  'thursday-awning': {
    speaker: 'Narration',
    background: 'market-street',
    effect: 'rain',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-shopping',
    text: 'The drizzle gathers into a proper shower for a minute. A few people squeeze beneath the awning, making room without much conversation. When it eases, I step back onto the pavement.'
  },
  'thursday-encounter': {
    speaker: 'Narration',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'A slim folder slips from a woman’s open tote and lands near the edge of the pavement. She has already taken two steps before noticing. I pick it up before the passing scooters can splash it.',
    choices: [
      { label: 'Call out and hand it back.', next: 'thursday-devika-hello', effects: [{ character: 'devika', changes: { familiarity: 1, trust: 1 }, memory: 'Candy returns Devika’s folder before it gets caught in the rain.', flag: 'returned-devika-folder' }] },
      { label: 'Walk over and return it quietly.', next: 'thursday-devika-return', effects: [{ character: 'devika', changes: { familiarity: 1, respect: 1 }, memory: 'Candy quietly returns Devika’s folder in the market.', flag: 'returned-devika-folder' }] }
    ]
  },
  'thursday-devika-hello': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'ayyo, nanna phail! Thank you. I was wondering where I’d put it. She checks the papers quickly, then looks up. “At least the rain has not managed to reorganise my entire morning.”',
    choices: [
      { label: '“It looked important. I didn’t want the rain to get to it.”', next: 'thursday-devika-intro' },
      { label: '“nimmadu anta anisitu. (I thought it was yours.)”', next: 'thursday-devika-intro' }
    ]
  },
  'thursday-devika-return': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-devika-intro',
    text: 'Thank you. nijavaagiyuu upakaara aaytu. She takes the folder, checks that the papers are still inside, and gives me a brief, appreciative nod.'
  },
  'thursday-devika-intro': {
    speaker: 'Devika',
    enterFlags: ['met-devika'],
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'naanu deevikaa menan. illee hattira kelasa ide. (I’m Devika Menon. I work nearby.) She tucks the folder safely into her bag. “You’re Srinivasa uncle’s grandson, aren’t you? I’ve seen you around this week.”',
    choices: [
      { label: '“Candy. I’m staying with my grandparents for a while.”', next: 'thursday-devika-chat', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika learns Candy is staying with Srinivasa and Saraswathi.' }] },
      { label: '“howdu, avara maneyallee iddiini. (Yes, I’m staying at their house.)”', next: 'thursday-devika-chat', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika learns Candy is staying with Srinivasa and Saraswathi.' }] }
    ]
  },
  'thursday-devika-chat': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: 'sari, Candy. matte sigoona. Her phone vibrates. She glances at the screen and exhales. “Work has found me even here. Enjoy the rest of your morning.”',
    choices: [
      { label: 'Wish her a good day and let her go.', next: 'thursday-devika-close' },
      { label: 'Ask what kind of work she does nearby.', next: 'thursday-devika-work', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika briefly explains her legal consulting work before returning to a deadline.' }] },
      { label: 'Ask if she needs help with anything else.', next: 'thursday-devika-help', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy offers further help, and Devika politely declines.' }] }
    ]
  },
  'thursday-devika-help': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-devika-close',
    text: 'That’s kind of you, but I’m all right. dhanyavaada. She gives a small smile, already composing a reply as she walks towards the parked scooters.'
  },
  'thursday-devika-close': {
    speaker: 'Narration',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    next: 'thursday-home',
    text: 'The exchange is brief. Devika seems polite, observant, and a little preoccupied—not unfriendly, just carrying a day that was already in motion before I arrived.'
  },
  'thursday-home': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    text: 'ellaa tandeyaa? male jaasti aaytaa?',
    autoChoice: 0,
    choices: [
      { label: 'Tell her about the rain and the market traffic.', next: 'thursday-rain-story' },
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
    text: "“male bandare svalpa kaayabeku ashtee. batte odde maadkondu baroodu beeda.” She checks the groceries and immediately notices the larger jaggery packet. “idu yaake doddadu?” I explain that the smaller packet was out of stock. She turns it over and checks the weight. “He said that last month too.” She does not sound annoyed; she sounds like someone who has heard the same excuse from the same person for twenty years. She asks whether the rain caused much trouble. I tell her it slowed the market for a few minutes and the delivery van had blocked the road. “That is why I sent you before the afternoon. The market becomes a different place when everyone is trying to get home at once.” She gives me a towel for my damp sleeve, then returns to putting the groceries in their usual places."
  },
  'thursday-devika-story': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    next: 'thursday-end',
    text: 'deevikaa menan alvaa? kelasadalli tunbaa kattunittu, aadare olleyavaru. He returns to his newspaper before the comment can become a full explanation.'
  },
  'thursday-quiet': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'THURSDAY',
    period: 'AFTERNOON',
    next: 'thursday-end',
    text: 'sari, modalu kai toledu baa. kaaphi maadtiini. The familiar rhythm of the house resumes around the kitchen.'
  },
  'thursday-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'THURSDAY',
    period: 'NIGHT',
    next: 'thursday-homecoming',
    text: 'By Thursday night, the town has begun to acquire faces as well as landmarks. I still know very little about the people I have met, and that feels about right.'
  },
  'friday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'MORNING',
    text: 'ivattu yaava plan illavaa? haagidre aaraamaagi iru. But belaggeyee phone hidkondu malagabeeda, svalpa horage hoogu.',
    choices: [
      { label: 'Spend some time reading with Ajja.', next: 'friday-reading' },
      { label: 'Help Ajji with the garden.', next: 'friday-garden' },
      { label: 'Go for a walk along the green path.', next: 'friday-path' }
    ]
  },
  'friday-reading': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'FRIDAY',
    period: 'MORNING',
    next: 'friday-noticeboard',
    text: "“oodalu pustaka beekaa, illaa nanna peepar oodtiiyaa? eraduu svalpa boor aagabahudu.” He shifts the folded paper towards me. We spend a quiet half-hour reading different things, occasionally pointing out a headline. Ajja reads the local page first, then the sports section, then returns to the same paragraph as if it has changed while he was away. I find an article about a road closure and ask whether it affects the market route. He says it should not, unless the workers leave the barriers in the wrong place again. When I ask whether he always reads the paper in this order, he says the order depends on how irritating the headlines are. Ajji calls from the kitchen to ask whether either of us wants coffee. Ajja answers yes before I can decide. He folds the paper carefully and says, “See? This is why reading at home is better. Someone eventually brings coffee.”"
  },
  'friday-garden': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'FRIDAY',
    period: 'MORNING',
    next: 'friday-garden-ananya',
    text: 'aa kundige svalpa niiru haaku. jaasti beeda, beeru koleyutte. She shows me which plants need attention and which ones are fine. The work is simple, and she talks as she goes—about a neighbour’s new plant, the rain, and a shop that has changed owners.'
  },
  'friday-path': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'FRIDAY',
    period: 'MORNING',
    next: 'friday-path-pause',
    text: "The green path is quieter than the main road. The ground is still dark from last night’s rain, and tiny drops cling to the leaves. A cyclist passes with a small bell-ring and a polite nod. Nobody seems to be in a hurry. I walk past the bench and notice a newspaper folded beneath one end to keep it level. The paper has softened at the edges. Someone has left a small packet of biscuits beside it, still unopened. I look around, but there is nobody close enough to claim either. The water in the drainage channel moves slowly, carrying a few yellow leaves towards the bend. A pair of children are drawing something in the damp soil with a stick. They stop when I pass, then return to their argument about whether the shape is a house or a bus. I keep walking until the path meets the wider road, then turn back before the traffic gets busy."
  },
  'friday-path-pause': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'FRIDAY',
    period: 'MORNING',
    text: 'Near the bend, the path opens beside a narrow stream. Water moves slowly beneath the plants, carrying a few fallen leaves. I stop at the railing for a moment. It is not a spectacular view. That might be why I like it.',
    choices: [
      { label: 'Stay a little longer and enjoy the quiet.', next: 'friday-path-stay' },
      { label: 'Continue towards the neighbourhood corner.', next: 'friday-noticeboard' }
    ]
  },
  'friday-path-stay': {
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'FRIDAY',
    period: 'MORNING',
    next: 'friday-noticeboard',
    text: 'I let the morning pass without checking the time. A pair of older walkers discuss the price of vegetables in Kannada as they pass. Their conversation fades around the bend, leaving the soft sound of water and leaves.'
  },
  'friday-noticeboard': {
    speaker: 'Narration',
    background: 'afternoon-lane',
    day: 'FRIDAY',
    period: 'AFTERNOON',
    text: "At the neighbourhood corner, someone has pinned a fresh notice beneath the shade tree. Saturday morning: a small clean-up and planting activity, followed by tea. Residents are asked to bring gloves if they have them. A handwritten note at the bottom says, “bandare saaku. kelasa hanchikolloona.” (Just come if you can. We’ll share the work.) I read the notice twice. There is no long list of instructions, only a time, a few practical requests and a phone number for anyone who needs to borrow tools. Someone has drawn a small leaf in the corner. A woman stops beside me and asks whether I am coming. I say I am not sure yet. She nods and tells me that people usually arrive late, so I should not worry about being exactly on time. Then she points to the line about gloves. “If you do not have any, there are extra pairs. Just do not take the ones with the holes.”",
    choices: [
      { label: 'Read the details and consider joining.', next: 'friday-notice-read' },
      { label: 'Take a quick look and head home.', next: 'friday-home' }
    ]
  },
  'friday-notice-read': {
    speaker: 'Narration',
    background: 'afternoon-lane',
    day: 'FRIDAY',
    period: 'AFTERNOON',
    next: 'friday-neighbour-note',
    text: 'It is not a formal event. A few residents want to clear the overgrown edge near the shared path, add some hardy plants and tidy the corner. Tea afterwards. No speeches, no grand plans—just a couple of hours of work.'
  },
  'friday-home': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'EVENING',
    text: 'nootis noodidiyaa? naale hoogoona anta yoochane ideyaa?',
    choices: [
      { label: '“I’ll go for a while. Could be nice.”', next: 'friday-prepare', effects: [{ flag: 'saturday-plan-accepted' }] },
      { label: '“Maybe. I’ll decide in the morning.”', next: 'friday-undecided', effects: [{ flag: 'saturday-plan-undecided' }] },
      { label: '“I think I’ll stay home tomorrow.”', next: 'friday-decline', effects: [{ flag: 'saturday-plan-declined' }] }
    ]
  },
  'friday-prepare': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'EVENING',
    next: 'friday-gloves',
    text: 'sari. haleya glauvs ellive anta noodtiini. chahaa kudidu baa, amele tooristiini. She says it casually, already thinking about what needs to be done at home.'
  },
  'friday-undecided': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'FRIDAY',
    period: 'EVENING',
    next: 'friday-end',
    text: 'paravaagilla. belagge noodoona. hoogaleebeku anta eenilla. He returns to his newspaper, leaving the decision where it belongs—with me.'
  },
  'friday-decline': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'EVENING',
    next: 'friday-end',
    text: 'sari kanoo. manassilla andre beeda. naanu mattu ajja hoogi barutteeve. She asks whether I want coffee, as if the subject is settled.'
  },
  'friday-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: 'Friday ends without anything especially remarkable happening. The day has settled into the ordinary rhythm of the house and the neighbourhood. Still, the week feels less like a visit and more like a routine I am beginning to understand.',
    choices: [
      { label: 'Call home before the night gets too late.', next: 'friday-call-home' },
      { label: 'Keep the evening to yourself and get some rest.', next: 'friday-personal-evening' }
    ]
  },
  'saturday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'chahaa kudi. horage jana seeruttiddaare. Feel like joining andre iiga hoogabahudu.',
    choices: [
      { label: 'Join Ajja and Ajji early, as you said you would.', next: 'saturday-arrival-accepted', requiresFlag: 'saturday-plan-accepted' },
      { label: 'Make your decision now and join them.', next: 'saturday-arrival-undecided', requiresFlag: 'saturday-plan-undecided' },
      { label: 'Change your mind and join them after all.', next: 'saturday-arrival-reconsidered', requiresFlag: 'saturday-plan-declined' },
      { label: 'Help Ajji pack the supplies first.', next: 'saturday-supplies' },
      { label: 'Stay home and enjoy a quiet morning.', next: 'saturday-home' }
    ]
  },
  'saturday-arrival-accepted': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-arrival',
    text: 'You said yesterday that you might come, so I kept the spare gloves near the door. ashtee, no special preparation. He hands me the pair with a small smile. “baa, hoogoona. We can see what needs doing when we get there.” It feels less like being recruited and more like following through on an ordinary plan.'
  },
  'saturday-arrival-undecided': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-arrival',
    text: '“ninne decide maadtiini andidde alvaa?” Ajji asks, tying the cloth bag closed. I tell her I feel like going now. “sari, haagidre baa. There is no need to hurry.” She gives me a small pair of gloves and reminds me that we can come home whenever we have had enough. The decision is mine; the morning can take care of itself.'
  },
  'saturday-arrival-reconsidered': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-arrival',
    text: '“ayyo, manassu badalaayitaa?” Ajja asks when I come downstairs. There is no disappointment in his voice, only mild amusement. I say I thought I would rather get out of the house after all. “olleyadee. But don’t come because you think you have to.” He waits while I find my shoes, then we leave together without making the change of plan into a big announcement.'
  },
  'saturday-supplies': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-arrival',
    text: 'ii chikka dabbiyalli niiru, innondaralli biskat. glauvs maretbeeda. We pack a few practical things. She adds extra cups, then removes half of them after deciding someone else will bring cups.'
  },
  'saturday-home': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'I decide to stay back. Through the open veranda, I can hear people talking near the corner and the occasional scrape of a garden tool. The house is peaceful. There is no particular reason to feel guilty about choosing it. Ajji and Ajja are still getting ready to leave, and neither makes a production of my decision.',
    choices: [
      { label: 'Help Ajji prepare a small snack tin before she goes.', next: 'saturday-home-kitchen' },
      { label: 'Help Ajja check the tools he is lending to the neighbours.', next: 'saturday-home-tools' },
      { label: 'Make yourself comfortable on the veranda and let the morning stay quiet.', next: 'saturday-home-quiet' }
    ]
  },
  'saturday-home-kitchen': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-home-later',
    text: '“illi baa, svalpa sahaaya maadu.” Ajji has set out a small steel box, a bowl of sliced cucumber and a plate of avalakki. She is making something simple for the volunteers to share if the work runs long. “iirulli svalpa. menasinakaayi jaasti beeda. Last time everyone drank water for ten minutes.” She hands me the curry leaves. The kitchen fills with the smell of warm oil, mustard seeds and roasted peanuts.\n\nI ask whether she always makes extra food when people come over. “yaaraadaruu bandare eenaadaruu kodabeku. That is not a special occasion,” she says, as though the question itself is slightly strange. She shows me how to fold the banana leaf lining into the tin so the snack does not turn soggy. My first attempt slips loose. She fixes it without taking over the whole job.\n\n“niinu chikkavaniddaaga adugemane baagilalli nintu eenu maadtiddiivi anta keeltidde,” she says. I cannot remember it clearly, but her certainty makes the picture easy to imagine: a smaller version of me waiting for an answer and probably getting in the way. She closes the lid, checks the latch, and puts the tin beside her bag. “aaytu. iiga naanu hoogi barutteene. You can have the rest of the morning exactly as you planned.”'
  },
  'saturday-home-tools': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-home-later',
    text: 'Ajja has gathered a few tools near the veranda steps: a hand trowel, pruning shears and a small spanner. “idannellaa koduva modalu noodabeku. Returned tools are not always the same tools,” he says. One of the shears sticks when he opens it. He asks me to hold the handle steady while he loosens the hinge and adds a drop of oil.\n\nThe repair takes less than a minute. The conversation lasts longer. He tells me the neighbours have borrowed things from one another for years—ladders, spare chairs, a pump during the dry months. “obbarigobbaru sahaaya maadoodu dodda vishaya alla. But you must return what you borrow.” He checks each item and ties the tools together with a length of cord.\n\nI ask whether he is going to supervise the whole activity. “naanunaa? I will stand around and give unnecessary advice,” he says, completely serious. Then his smile gives him away. He puts the bundle beside the gate, ready to carry when he leaves. “You stay. There is no shortage of people to tell me what to do already.”'
  },
  'saturday-home-quiet': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-home-later',
    text: 'I take a book outside and settle into the chair nearest the open side of the veranda. The ceiling fan turns lazily overhead. From the lane comes the uneven rhythm of a broom against the pavement, then a burst of laughter, then the soft clink of someone setting down a steel vessel.\n\nI read the same paragraph twice before realising I have been listening to the neighbourhood instead. A scooter starts and fades away. Somewhere beyond the houses, a pressure cooker whistles. The breeze carries the smell of wet earth from the garden. I do not need to turn any of it into an activity. For a while, being here is enough.'
  },
  'saturday-home-later': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    text: 'Ajja and Ajji return with the unhurried look of people who have done a little work and spoken to twice as many people as they expected. Ajja sets a small packet of biscuits on the table. “chahaa ulidittu. ninaguu tandiddeeve.” There is a faint streak of soil near his wrist. Ajji puts her bag down and asks whether the house was too quiet without them.\n\n“chennaagittu. svalpa kelasa aaytu, svalpa janara jote maataadidevu,” Ajja says. The corner has been cleared, the new plants are in, and somebody has already volunteered to water them next week. The account is interrupted twice by small corrections from Ajji, who remembers which neighbour brought the extra gloves and who forgot to take their umbrella home.',
    autoChoice: 0,
    choices: [
      { label: 'Ask what changed at the shared corner.', next: 'saturday-home-return-work' },
      { label: 'Ask who came by and what everyone talked about.', next: 'saturday-home-return-people' },
      { label: 'Pour the tea and enjoy the story without asking for details.', next: 'saturday-home-return-quiet' }
    ]
  },
  'saturday-home-return-work': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    next: 'saturday-home-end',
    text: '“modalu alli kasa tunbikondittu. iiga svalpa jaaga kaanuttide.” Ajja describes how the residents moved the stones away from the path before planting anything. One sapling had to be shifted because its roots would have been too close to the drain. “Small things matter. If water cannot escape when it rains, all the nice planting becomes a problem.” He taps the arm of his chair. The corner is not transformed, he says. It is simply easier to walk past without stepping around a pile of leaves.'
  },
  'saturday-home-return-people': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    next: 'saturday-home-end',
    text: '“ellaruu bandiddaru antalla. But enough people came, and the work got shared.” Ajji lists a few ordinary moments: one child kept counting the plants, a neighbour arrived late with a flask, and two people who usually only waved from their gates ended up talking over the same bag of soil. She laughs about a disagreement over where to put a pot. “antuu ellaruu oppikondaru. Nobody needed to win.”'
  },
  'saturday-home-return-quiet': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    next: 'saturday-home-end',
    text: 'I pour the tea into the steel tumbler and let Ajja and Ajji talk around me. Their account drifts from the planting to the price of vegetables, then to whether the rain will hold off tomorrow. I do not have to keep the conversation moving. The biscuits are a little soft from the packet, the tea is still warm, and the veranda feels like a place I know how to spend an afternoon.'
  },
  'saturday-home-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'EVENING',
    next: 'saturday-evening-home',
    text: 'The afternoon settles around the house. The tea Ajja brought back has left a faint ring on the veranda table, and the packet of biscuits sits open beside it. I can hear a few voices farther down the lane, but I do not feel any need to go out just to prove I was part of the morning. The day has been full enough from here.'
  },
  'saturday-arrival': {
    speaker: 'Narration',
    background: 'town-square',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'MORNING',
    enterFlags: ['met-ananya', 'met-meera', 'met-devika'],
    next: 'saturday-task-choice',
    text: 'The shared corner has become a small work site. A few residents are clearing weeds near the path while others sort saplings, gloves and bags. Someone has brought a steel flask of coffee. Nobody is wearing matching shirts or holding a microphone. A resident asks where the spare gloves went; another points towards the wall. Ananya is checking the plant labels, Meera is framing a photograph around the moving hands, and Devika is trying to keep the sign-up sheet away from the damp ground. Ananya notices me and gives a quick nod. Meera lifts one hand from behind the camera in greeting. Devika passes me the sign-up sheet and asks me to keep it away from the wet ground. The exchanges are brief, but I have a reason to speak to each of them before the morning gets busy.'
  },
  'saturday-task-choice': {
    speaker: 'Ananya',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'Candy! Good timing. We’re splitting into small groups. yaava group seertiiyaa?',
    choices: [
      { label: 'Help Ananya sort and label the saplings.', next: 'saturday-ananya', effects: [{ character: 'ananya', changes: { familiarity: 1, respect: 1 }, memory: 'Candy helped Ananya organise and label the saplings during the neighbourhood morning.', flag: 'saturday-contribution-ananya' }] },
      { label: 'Help Meera take a few before-and-after photographs.', next: 'saturday-meera', effects: [{ character: 'meera', changes: { familiarity: 1, chemistry: 1 }, memory: 'Candy helped Meera document the neighbourhood clean-up.', flag: 'saturday-contribution-meera' }] },
      { label: 'Help Devika organise the residents’ sign-up table.', next: 'saturday-devika', effects: [{ character: 'devika', changes: { familiarity: 1, respect: 1 }, memory: 'Candy helped Devika organise the residents’ sign-up table.', flag: 'saturday-contribution-devika' }] },
      { label: 'Ask Meera how the photographs turned out.', next: 'saturday-meera-callback', requiresFlag: 'asked-meera-about-photography', effects: [{ character: 'meera', changes: { familiarity: 1, chemistry: 1 }, memory: 'Candy helped Meera document the neighbourhood clean-up.', flag: 'saturday-contribution-meera' }] },
      { label: 'Check whether Devika’s papers survived the rain.', next: 'saturday-devika-callback', requiresFlag: 'returned-devika-folder', effects: [{ character: 'devika', changes: { familiarity: 1, respect: 1 }, memory: 'Candy helped Devika organise the residents’ sign-up table.', flag: 'saturday-contribution-devika' }] },
      { label: 'Greet Ananya again before joining the work.', next: 'saturday-ananya-callback', requiresFlag: 'met-ananya', effects: [{ character: 'ananya', changes: { familiarity: 1, respect: 1 }, memory: 'Candy helped Ananya organise and label the saplings during the neighbourhood morning.', flag: 'saturday-contribution-ananya' }] },
      { label: 'Mention the tea-stall regulars who recognised Ajja.', next: 'saturday-tea-stall-callback', requiresFlag: 'visited-tea-stall' }
    ]
  },
  'saturday-ananya': {
    speaker: 'Ananya',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'ii hesarugalannu sariyaagi antisu. illadiddare yaaraadaruu tulasige badanekaayi anta hesaridtaare. (Stick these labels on properly. Otherwise someone will call a tulsi plant an aubergine.) She checks the list while I sort the small pots. “ninna ajji heelidru niinu sahaaya maadtiiya anta. Thanks for coming.”',
    choices: [
      { label: 'Continue the task with Ananya.', next: 'saturday-team' },
      { label: 'Stay for a more personal conversation.', next: 'saturday-ananya-personal' }
    ]
  },
  'saturday-meera': {
    speaker: 'Meera',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'svalpa hinde nillu, belaku chennaagide. She takes a photograph of the volunteers at work, then shows me how the same corner looked in an older picture. “It used to be almost hidden by weeds. This will look different by next month.”',
    choices: [
      { label: 'Continue the task with Meera.', next: 'saturday-team' },
      { label: 'Stay for a more personal conversation.', next: 'saturday-meera-personal' }
    ]
  },
  'saturday-devika': {
    speaker: 'Devika',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: 'ii hesarugalanna omme parishiilisabahudaa? eradu manegala vilaasa ondee tara kaanuttide. (Could you check these names once? Two house addresses look similar.) She hands me the sheet. “Nothing complicated. Just making sure the plants go to the people who asked for them.”',
    choices: [
      { label: 'Continue the task with Devika.', next: 'saturday-team' },
      { label: 'Stay for a more personal conversation.', next: 'saturday-devika-personal' }
    ]
  },
  'saturday-meera-callback': {
    speaker: 'Meera', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-meera',
    text: '“You asked about that photograph on Wednesday, right?” Meera unlocks her phone and shows me the finished frame. The rain marks are still visible on the leaves, but the light has shifted since then. “Client liked this one. Said it felt like an actual place instead of a brochure.” She pockets the phone and nods towards the camera in her hand. “Today I’m documenting what changes when people actually do something here. Want to help me get the before-and-after shots?”'
  },
  'saturday-devika-callback': {
    speaker: 'Devika', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-devika',
    text: '“You were the one who picked up my folder in the market.” Devika checks the papers clipped to her board. “Everything survived, thankfully. I have learned to close that tote properly.” Her tone is dry, but the small smile is genuine. She points to the sign-up sheets. “Since you have already rescued one set of papers, would you mind helping me keep these in order?”'
  },
  'saturday-ananya-callback': {
    speaker: 'Ananya', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-ananya',
    text: '“Candy, hello again. Settling in a little better?” Ananya is sorting a tray of small labels beside the saplings. She remembers that I am staying with Srinivasa and Saraswathi, but does not pretend we know each other well. “We’re trying to match each plant to the right corner. If you don’t mind helping, I could use another pair of eyes.”'
  },
  'saturday-tea-stall-callback': {
    speaker: 'Tea-stall owner',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-team',
    text: '“ayyo, Srinivasa avara mommaga!” The tea-stall owner calls from beside the flask table, recognising me from Tuesday. “You stopped by with Saraswathi’s shopping list, remember? I hope you found everything.” One of the regulars leans over to ask whether Ajja still reads the newspaper from cover to cover. I tell them he does. “haagaadre avarige heelu, next time tea namminda,” the owner says. He has brought a flask for the volunteers and is already pouring small paper cups. The little exchange makes the gathering feel less like a room full of strangers and more like the same neighbourhood seen from another corner. “hoogu, kelasa maadu. Tea mugida meele innondu sigutte,” he adds, waving me towards the saplings.'
  },
  'saturday-team': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-team-ananya',
    text: 'The work moves along in fits and starts. Ananya negotiates over where the flowering shrubs should go. Meera steps around a muddy patch to get a better photograph. Devika quietly resolves a disagreement about who borrowed the spare tools. They know one another well enough to disagree without making a performance of it. I spend more time listening than talking, and nobody seems to mind.'
  },
  'saturday-tea': {
    speaker: 'Srinivasa',
    background: 'town-square',
    effect: 'steam',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    text: 'aaytu, iiga kelasa saaku. First things first—chahaa kudi.',
    choices: [
      { label: 'Join the group and listen to the conversation.', next: 'saturday-chat' },
      { label: 'Find a quieter spot with a cup of tea.', next: 'saturday-quiet' }
    ]
  },
  'saturday-chat': {
    speaker: 'Ananya',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    next: 'saturday-chat-meera',
    text: 'mundina tingalu matte maadoona anta maataadtiddaare. Meera says the corner needs more colour. Devika points out that someone will have to water the plants after the first week. “That,” Ananya says, “is how every good idea becomes a committee.” A few people laugh.'
  },
  'saturday-quiet': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'AFTERNOON',
    next: 'saturday-end',
    text: 'I take my tea to the low wall beside the tree. The conversations overlap: Kannada, English, a little of both. A child is trying to convince someone that the smallest sapling should be planted in the biggest pot. For a while, I am content to watch.'
  },
  'saturday-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SATURDAY',
    period: 'EVENING',
    next: 'saturday-evening-home',
    text: 'I step out for a moment before dinner. When I pass the shared corner, the new plants are in place, and the last conversations have drifted back towards the houses. A glove is still on the wall; someone has left a steel tumbler beside the bench. Devika folds the watering rota into her bag, and Meera checks one last photograph before she leaves. The smell of damp soil carries down the lane.'
  },
  'sunday-morning': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'MORNING',
    text: 'ivattu Sunday. belagge eenaadaruu horage hoogoonavaa? kereya kade chennaagirutte, weather kuuda olleyaagide.',
    choices: [
      { label: 'Go to the lake with Ajja and Ajji.', next: 'sunday-family' },
      { label: 'Go on your own and take your time.', next: 'sunday-solo' },
      { label: 'Stay home and enjoy a slow Sunday.', next: 'sunday-home' }
    ]
  },
  'sunday-family': {
    locationId: 'lake',
    speaker: 'Srinivasa',
    background: 'green-path',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'MORNING',
    next: 'sunday-family-chat',
    text: 'baa, nidhaanavaagi nadeyoona. illi belagge jana kadime. He points out a bend where the water widens. Saraswathi has brought a small packet of snacks, naturally.'
  },
  'sunday-family-chat': {
    locationId: 'lake',
    speaker: 'Saraswathi',
    background: 'green-path',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'MORNING',
    text: `Saraswathi catches up beside us and opens the snack packet she has been carrying. “nidhaanavaagi tinnu. We have not even reached the quiet part yet.” Ajja says the quiet part keeps moving because she stops whenever she sees somebody she knows. She points out a couple walking along the far side of the lake and tells me they have been coming here for years. Their routine changed after the road was repaired, but they still arrive on Sunday mornings. I ask whether Ajja and Ajji used to come here when my father and his siblings were young. “Sometimes,” Ajja says. “Not every week. There were mornings when everyone wanted to sleep, and mornings when we came because the house was too noisy.” Ajji says the children complained about the walk until they reached the snack stall. Ajja remembers that they always asked for something different and then wanted a bite of everybody else's food. “That part has not changed,” he says, glancing at the packet in her hand. She tells him to stop making the snacks sound like a family investigation. We continue at an easy pace, with the conversation drifting between old routines and the small things they notice now.`,
    choices: [
      { label: 'Ask Ajja about the changes he has noticed around the lake.', next: 'sunday-family-changes' },
      { label: 'Go with Ajji to see what the tea cart is serving.', next: 'sunday-family-tea' },
      { label: 'Let them talk and walk beside them quietly.', next: 'sunday-family-listen' }
    ]
  },

  'sunday-solo': {
    locationId: 'lake',
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'MORNING',
    next: 'sunday-solo-stop',
    text: 'I take the quieter route towards the lake. The town gradually falls behind the trees. A couple of walkers pass, and a fisherman is checking a net near the far bank. I find a place to sit without getting in anyone’s way.'
  },
  'sunday-home': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'MORNING',
    text: 'sari, aaraamaagi iru. madhyaahna eenaadaruu beekaadare heelu. She returns to the kitchen. The house moves through its Sunday rhythm: a little cleaning, a radio programme, and the sound of someone watering the plants.',
    choices: [
      { label: 'Join Ajji in the kitchen and help with lunch.', next: 'sunday-home-kitchen' },
      { label: 'Sit with Ajja and listen to the Sunday radio programme.', next: 'sunday-home-radio' },
      { label: 'Keep the morning to yourself and rest.', next: 'sunday-home-rest' },
      { label: 'Take a short walk and see who is around.', next: 'sunday-neighbour-walk' },
      { label: 'Call home with Ajja and Ajji nearby.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] }
    ]
  },
  'sunday-home-kitchen': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    choices: [
      { label: 'Join the family group call before dinner.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
      { label: 'Leave the phone for another day and continue to the evening.', next: 'sunday-evening' }
    ],
    text: 'Ajji has already taken the vegetables out, but she leaves the cutting board for me. “sautekaayi sannadaagi kattarisu. Not too thin, otherwise it disappears into the kosambari.” I ask whether Sunday lunch is always this elaborate. “Elaborate? idu saamaanya uuta. You should see what I make when everyone comes.” She says it with a straight face, then smiles when I look at the number of bowls on the counter.\n\nWe work without needing to fill every pause. She tells me which vegetables come from the weekly market and which ones a neighbour sometimes brings from her garden. When I reach for the wrong tin, she corrects me gently. “innuu nenapillavaa? The one with the blue lid.” I find it on the second shelf.\n\nShe asks whether I used to help at home. I admit that I mostly appeared when the food was ready. “adu kuuda ondu talent,” she says. “But now you know where the coriander is.” By the time the rice is done, I know where two more things belong, and she has found a new reason to tease me about the third.'
  },
  'sunday-home-radio': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    choices: [
      { label: 'Join the family group call before dinner.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
      { label: 'Leave the phone for another day and continue to the evening.', next: 'sunday-evening' }
    ],
    text: 'Ajja has tuned the small radio to a Sunday programme of old film songs and listener requests. The signal slips for a moment whenever a vehicle passes the lane. “idakke patience beku,” he says, tapping the side once. “The radio, not the songs.” He lowers the volume while the presenter reads a message from someone asking for a song for their parents’ anniversary.\n\nI ask whether he listens every week. “Most weeks. Sometimes the programme is good, sometimes the advertisements are better entertainment.” He tells me he used to keep the radio on while reading the newspaper, but Ajji complained that he never heard her calling him. “iiga volume kadime maadiddiini. Problem solved.” From the kitchen she calls that the volume is still too high. He looks at me as if the evidence has been unfairly presented.\n\nWe listen through one song. He does not explain its history or turn it into a lesson. He simply knows the words, quietly enough that I only notice when the chorus comes around.'
  },
  'sunday-home-rest': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    choices: [
      { label: 'Join the family group call before dinner.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
      { label: 'Leave the phone for another day and continue to the evening.', next: 'sunday-evening' }
    ],
    text: 'I take the quiet room upstairs and leave the curtains partly open. The fan turns above me while the house carries on below: a cupboard closing, Ajji asking where the coriander went, Ajja answering from the veranda that he has no idea. I hear the radio for a while, then lose track of the programme.\n\nNobody comes looking for me. Later, a glass of water appears outside the door, placed there without a knock. I do not know whether Ajji left it or Ajja did. I drink it, set the glass aside, and let the afternoon pass without trying to make it useful.'
  },
  'sunday-lakeside': {
    locationId: 'lake',
    speaker: 'Narration',
    background: 'green-path',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'MORNING',
    choices: [
      { label: 'Head home and enjoy the rest of the afternoon.', next: 'sunday-evening' },
      { label: 'Take a short detour through the lane before heading home.', next: 'sunday-neighbour-walk' },
      { label: 'Return home and make the family group call with Ajja and Ajji.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
    ],
    text: 'The lake is wider than it looked from the path. The water catches the pale morning light, and the hills sit low beyond the far bank. Nothing dramatic happens. I watch a bird skim the surface and disappear among the reeds. For once, I do not feel the need to reach for my phone.'
  },
  'sunday-evening': {
    speaker: 'Srinivasa',
    background: 'veranda',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'EVENING',
    text: 'haagaadare, ii vaara heegittu? uuru svalpa familiar aaytaa? Slowly ellavuu parichaya aagtideyaa?',
    choices: sundayEveningChoices
  },
  'sunday-evening-followup': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'EVENING',
    text: 'Ajja lets the conversation settle for a moment. The evening breeze moves through the veranda, and his newspaper rests on his knee. There are still a few things I could ask about, but I do not need to fit the whole week into one conversation.',
    choices: sundayEveningChoices
  },
  'sunday-relationship-ananya': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'ananyanaa? She has been doing interior work for a few families around town, and somehow still finds time to keep an eye on that garden. She likes things to feel lived-in, not just look finished. He pauses, then adds that she has a good way of getting people to help without making them feel ordered around.'
  },

  'sunday-ananya-work-callback': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'howdu, adannee heeltiddalu. The family agreed to keep the old floor and change only what needed changing. She was pleased about that. Apparently the grandmother had been worried they would remove it without asking her. Ajja folds the corner of his newspaper. “ondu mane andre goode maatra alla. People have their habits.” He says Ananya understands that part of the work. I remember the way she spoke about the shelves and the washing machine—not as a design problem, but as a family trying to fit their lives into one room.'
  },
  'sunday-relationship-meera': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Meera has been here for a few years now. modalu svalpa quiet aagiddalu, I think, but once she knows someone she can talk for ten minutes without noticing the time. She takes photographs of ordinary things most people walk past. Ajji says the town looks different when Meera shows her the pictures.'
  },
  'sunday-relationship-devika': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Devika started helping with the residents’ paperwork after the association had trouble keeping its records straight. She is careful about what she takes on, and that is probably wise. He says she does not talk much about herself, but she is dependable when she agrees to help.'
  },
  'sunday-rota-devika': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'avalige adu ishta aaytu. Devika sent a message to the residents’ group after she got home, just to make sure everyone had the same version of the rota. Ajji says Devika is careful with shared responsibilities because she knows how quickly a small misunderstanding can become somebody else’s extra work. “You made that part easier for her.”'
  },
  'sunday-listened-ananya': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'ananya ellara maatannuu keeltaale, but she does not always get the chance to step back and let somebody else take the lead. He says she seemed pleased that the group reached its own decision. “Sometimes helping is not adding another idea. It is giving the others enough room to finish theirs.”'
  },
  'sunday-tools-meera': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Meera came by after lunch to return the spare cloth she had used to wrap the camera bag. Apparently the seedling tray was heavier than she expected to carry with the bag tucked under one arm, and she has decided that next time she will bring a proper shoulder strap. Ajji laughs. “avalu photo tegedare ellavuu interesting aagutte. Even carrying an empty tray, it seems.”'
  },
  'sunday-callback-ananya': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'ananya jote sasigalannu joodisiddiiyalla? She mentioned that the labels finally stayed in the right order. Ajja says the useful part was that nobody had to redo the work. It sounds like a small thing, but the lane will see those plants every day.'
  },
  'sunday-callback-meera': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Meera got her photographs, then? Good. She has been talking about taking a proper before-and-after picture for weeks. He asks whether she managed to keep the camera away from the soil this time.'
  },
  'sunday-callback-devika': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Devika likes things organised, alvaa? Ajja says two houses might still have been assigned the same plants if she had not checked the sign-up sheet. He sounds amused, but there is real appreciation in it.'
  },
  'sunday-close-people': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-end',
    text: 'adu olleyadu. ellarannuu ondee dinadalli tilkollooke aagalla. nidhaanavaagi aagutte. (That’s good. You can’t get to know everyone in one day. It happens gradually.) She smiles and asks whether I want coffee.'
  },
  'sunday-close-quiet': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-end',
    text: 'aduu mukhya. yaavaagaluu eenaadaruu maadtirabeku antilla. He folds the newspaper and settles back into his chair.'
  },
  'sunday-close-town': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-end',
    text: 'howdu, innuu tunbaa ide. mundina vaara noodoona. He points towards the road beyond the gate. “ondu uuru andre angadigala patti maatra alla. svalpa samaya kodu.” (A town is more than a list of shops. Give it a little time.)'
  },
  "thursday-market-chat": {
    "speaker": "Shopkeeper",
    "background": "market-street",
    "day": "THURSDAY",
    "period": "MORNING",
    "next": "thursday-encounter",
    "text": "He folds the empty paper bag and glances towards the road. 'male bandare ii raste svalpa gondala aagutte. The drain near the bakery always takes its time.' I ask whether the market is usually this busy. 'ivattu kadime. Friday bandare noodabeku.' He points out the shop where I can find mustard seeds, then refuses the extra coin I offer for the coriander. 'nimma ajji lekka sariyaagi idtaare. You don't need to pay twice.' I follow his directions, buy a small packet of mustard seeds from the next shop and return to the market street."
  },
  "friday-neighbour-note": {
    "speaker": "Narration",
    "background": "morning-lane",
    "day": "FRIDAY",
    "period": "AFTERNOON",
    "next": "friday-home",
    "text": "I read the smaller note beneath the main notice. Ananya has written a list of plants that should tolerate the rain and the afternoon sun. Someone else has added, in a different handwriting, that the corner needs a proper watering rota. A third person has circled the words 'tea afterwards' twice. The plan is already being edited by people who have not yet arrived. It feels less like an organised event and more like the neighbourhood slowly agreeing to do something."
  },
  "friday-gloves": {
    "speaker": "Saraswathi",
    "background": "living-room",
    "day": "FRIDAY",
    "period": "EVENING",
    "next": "friday-end",
    "text": "She finds a pair of old gardening gloves in the utility cupboard, checks the seams and puts them aside. 'ivu svalpa doddadaagirabahudu. But they'll do.' She adds a small towel and a bottle of water, then remembers the soil near the corner can be sticky after rain. 'Shoes haleyadu haaku. New ones spoil aaguttave.' It is a simple list of practical advice, delivered with the seriousness of a field briefing."
  },
  "saturday-team-ananya": {
    "speaker": "Ananya",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-team-meera",
    "text": "'No, not right beside the drain. The roots will sit in water,' Ananya says, moving one pot a little further along the wall. Meera lowers her camera. 'naanu photo tegeda meele niinu matte move maadabahudu. I need one picture before everything gets muddy.' 'You said that ten minutes ago.' 'And the light was good ten minutes ago.' Neither sounds annoyed. Ananya shifts the pot back, then leaves it there while Meera takes the photograph."
  },
  "saturday-team-meera": {
    "speaker": "Meera",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-team-devika",
    "text": "Meera checks the photograph and turns the screen towards Devika. 'Look, you can actually see the old wall behind the weeds.' Devika studies it for a moment. 'That might be useful for the residents' update. Do we have permission to share faces?' Meera nods. 'I’m taking mostly hands, tools and the corner. yaariguu awkward aagabaaradu.' Devika relaxes and points out a resident who asked not to be photographed. Meera adjusts her angle without making a fuss."
  },
  "saturday-team-devika": {
    "speaker": "Devika",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-team-choice",
    "text": "Devika looks at the handwritten list. 'The plants are the easy part. Who is watering them next week?' Ananya raises a muddy glove. 'I can do Monday and Wednesday. Not every day, though.' Meera offers Friday if the light is good. Devika gives her a look. 'niiru haakooke belaku beekilla.' 'It helps morale,' Meera replies. A nearby resident volunteers for Tuesday. The rota fills in through small negotiations rather than one person taking charge."
  },
  "saturday-team-choice": {
    "speaker": "Narration",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-tea",
    "text": "The work is nearly finished, but the group has not quite settled what to do with the last few minutes.",
    "choices": [
      {
        "label": "Help write the watering rota clearly.",
        "next": "saturday-team-rota", "effects": [{ "character": "devika", "changes": { "respect": 1 }, "memory": "Candy helped Devika write the watering rota.", "flag": "saturday-contribution-rota" }]
      },
      {
        "label": "Listen as the neighbours settle the remaining details.",
        "next": "saturday-team-listen", "effects": [{ "character": "ananya", "changes": { "trust": 1 }, "memory": "Candy listened while the neighbours settled the garden plans together.", "flag": "saturday-contribution-listened" }]
      },
      {
        "label": "Offer to carry the remaining tools back.",
        "next": "saturday-team-tools", "effects": [{ "character": "meera", "changes": { "familiarity": 1 }, "memory": "Candy helped carry the tools after the planting work.", "flag": "saturday-contribution-tools" }]
      },
      { label: 'Ask how the group will keep the corner cared for after today.', next: 'saturday-team-maintenance' }
    ]
  },
  "saturday-team-rota": {
    "speaker": "Devika",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-tea",
    "text": "'That’s readable. Thank you.' She checks the names once more and passes the sheet to Ananya. 'I’ll take a photograph of this and send it to the residents’ group.' Ananya adds one small correction. 'mangalavaara alla, budhavaara. Tuesday I have school pickup.' The list is fixed before anyone has time to forget."
  },
  "saturday-team-listen": {
    "speaker": "Narration",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-tea",
    "text": "I stay near the wall while the conversation moves around me. Ananya and a neighbour debate whether the flowering shrub will block the path. She starts to answer, then lets the neighbour finish before suggesting they shift the pot a little further along the wall. Meera is already thinking about a second photograph next month. Devika checks that the borrowed tools have been counted. Their familiarity shows in the little interruptions: nobody waits for a formal turn to speak, and nobody seems to take offence."
  },
  "saturday-team-tools": {
    "speaker": "Ananya",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "MORNING",
    "next": "saturday-tea",
    "text": "'Careful, that handle is loose,' Ananya says as I pick up the spade. Devika reaches for the other end. 'I’ll take this one. The store room is closer from that side.' Meera lifts the empty seedling tray, then takes a spare cloth from her tote and wraps it around her camera bag before tucking the bag under one arm. 'nanage idu kodi. At least I can carry something without getting soil on the camera.' Ananya laughs. 'You already have soil on the camera strap.'"
  },
  "saturday-chat-meera": {
    "speaker": "Meera",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "AFTERNOON",
    "next": "saturday-chat-devika",
    "text": "Meera leans her camera against the bench and accepts a steel tumbler of tea. 'Next month I want a picture from exactly the same spot. Same angle, same time if possible.' Ananya says the plants may have other plans. 'avugalige schedule kodabeku ansutte,' Meera replies. Devika asks whether the photograph can be shared in the residents' group. Meera says yes, once she has checked that nobody is caught in an unflattering expression."
  },
  "saturday-chat-devika": {
    "speaker": "Devika",
    "background": "town-square",
    "day": "SATURDAY",
    "period": "AFTERNOON",
    "next": "saturday-end",
    "text": "Devika sets her cup down beside the sign-up sheet. 'I’ll send the rota tonight. If anyone wants to swap days, tell me before Monday.' Ananya groans theatrically. 'ivattu Saturday. Please don't say Monday yet.' Meera laughs into her tea. Devika's expression barely changes, but the corner of her mouth lifts. 'That is precisely why I’m saying it now.' The conversation drifts to ordinary plans for the rest of the weekend."
  },
  "sunday-family-changes": {
    "speaker": "Srinivasa",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `Ajja points across the water rather than answering immediately. A low stone step has been repaired near the reeds, and the path on the opposite bank looks wider than he remembers. 'idu hosadu. modalu male bandare illi niiru nintukolluttittu.' He explains that residents asked the local council to clear the blocked drain after several monsoon seasons. It was not a grand project: a few complaints, a site visit, and a repair that took longer than anyone expected. I ask whether he misses the older, quieter version of the place. 'svalpa. But people use it more now. A place should belong to the people who live around it.' He does not sound entirely convinced by his own answer. Then he points out a familiar tree and tells me it has survived two storms that brought down younger ones nearby.`
  },
  "sunday-family-tea": {
    "speaker": "Saraswathi",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `The cart has tea, coffee and a tin of small banana fritters. Ajji asks for three teas, then changes one to coffee because Ajja has been complaining about the strength of tea all week. The vendor recognises them and asks whether the house repairs are finally finished. 'ayyo, innuu svalpa kelasa ide,' Ajji says. Their conversation moves through a leaking tap, a cousin visiting next month and the price of coconuts. I stand beside the cart holding the paper cups while Ajja searches for exact change. He eventually gives the vendor a note and waves away the coins. 'Keep it. Next time you can charge me correctly.' Ajji gives him a look that suggests this is not how exact change works. We carry the drinks towards the shade, careful not to spill them.`
  },
  "sunday-family-listen": {
    "speaker": "Narration",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `I walk between them while their conversation wanders. Ajji asks whether the neighbour near the old bus stop has found someone to repair the gate. Ajja says he offered to look at it, but she insists on finding a professional. They disagree about whether the gate is actually broken or simply difficult to close. Neither asks me to take a side. Their voices rise and fall with the path, sometimes slipping into Kannada too quickly for me to follow every word. I catch the names, the occasional complaint and the familiar rhythm of two people who have had this conversation in several different forms. When they finally notice I have fallen a step behind, Ajja slows down without announcing it.`
  },
  "sunday-solo-stop": {
    "speaker": "Narration",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "text": `I take the last stretch alone. The path is damp under the trees, and the occasional sound of a bicycle bell carries from behind. At the water, a fisherman is untangling a line while two walkers compare the weather forecast on a phone. Nobody pays me much attention. I find that oddly comforting; I can be part of the morning without needing to join every conversation. The bank curves in two directions, one towards the reeds and another towards a row of old trees. I have enough time to take either route.`,
    "choices": [
      { "label": "Follow the path beside the reeds and watch the water.", "next": "sunday-solo-reeds" },
      { "label": "Stay near the old trees and observe the morning walkers.", "next": "sunday-solo-walkers" },
      { "label": "Find a quiet place to sit and leave the phone in your pocket.", "next": "sunday-solo-quiet" }
    ]
  },
  "sunday-solo-reeds": {
    "speaker": "Narration",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `The path narrows beside the reeds. A dragonfly hovers above the water, then darts away when a small fish breaks the surface. I stop near a rough wooden post where someone has tied a faded strip of cloth. It might be a marker for the fishing nets; I cannot tell. Further along, an older man rinses mud from a pair of sandals and nods when he notices me looking. We exchange the kind of greeting that asks for nothing more. The lake is not silent, exactly. There are insects in the grass, distant traffic beyond the trees and water touching the bank in small, irregular movements. I follow the curve until the reeds thin out.`
  },
  "sunday-solo-walkers": {
    "speaker": "Narration",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `The old trees cast a broken pattern of shade across the path. Two women walk side by side, discussing a school timetable; a man jogs past them, slows down to answer a call and then gives up pretending he is still exercising. Near a bench, a child tries to convince his father that a fallen branch is a walking stick worth keeping. Nobody seems to be performing a perfect Sunday morning. They are simply using the place in their own ways. I sit on the far end of the bench for a minute, leaving enough room between myself and the family. Their small argument about the branch follows them down the path, and I continue towards the water.`
  },
  "sunday-solo-quiet": {
    "speaker": "Narration",
    "background": "green-path",
    "effect": "breeze",
    "day": "SUNDAY",
    "period": "MORNING",
    "next": "sunday-lakeside",
    "text": `I choose a low stone wall beneath the trees and sit with my hands resting on my knees. My phone stays in my pocket. At first I keep noticing the things I could check: messages, the time, the weather, whatever has accumulated since breakfast. Then the list loses its urgency. A cyclist passes twice, which probably means he has taken the loop around the far bank. Somewhere behind me, a steel tumbler clinks against a railing. I do not feel transformed by the quiet, and there is no sudden answer waiting in it. It is just a little space in the morning that belongs to nobody in particular.`
  },
  "thursday-devika-work": {
    speaker: "Devika",
    background: "market-street",
    day: "THURSDAY",
    period: "MORNING",
    text: "'Legal consulting,' she says, shifting the folder beneath her arm. 'Mostly reviewing agreements and helping people understand what they are signing. The work is less dramatic than people imagine.' Her phone vibrates again. 'Today I have a document to finish before lunch, which is why I should stop talking and actually go.' She gives a small, almost apologetic smile. 'It was nice meeting you, Candy. See you around.'",
    choices: [
      { label: "Ask what makes an agreement difficult to explain.", next: "thursday-devika-plain-language", effects: [{ character: "devika", changes: { familiarity: 1 }, memory: "Devika explained why clear language matters in legal agreements.", flag: "devika-plain-language-talk" }] },
      { label: "Ask whether people usually listen when she points out a problem.", next: "thursday-devika-client-pressure", effects: [{ character: "devika", changes: { respect: 1 }, memory: "Candy heard Devika describe the responsibility of giving clients advice they may not want to hear.", flag: "devika-client-pressure-talk" }] },
      { label: "Wish her luck with the deadline and let her leave.", next: "thursday-devika-deadline", effects: [{ character: "devika", changes: { respect: 1 }, memory: "Candy respected Devika's deadline instead of extending their first conversation.", flag: "devika-respected-deadline" }] },
      { label: 'Ask how she keeps work from taking over the rest of her day.', next: 'thursday-devika-boundaries', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Devika spoke about protecting the boundary between work and private time.', flag: 'devika-work-boundaries-talk' }] }
    ]
  },
  "thursday-devika-plain-language": {
    speaker: "Devika", background: "market-street", day: "THURSDAY", period: "MORNING", next: "thursday-devika-close",
    text: "She considers the question for a moment. 'Usually, the difficult part isn't the law itself. It's that two people use the same ordinary word and assume it means the same thing.' She taps the folder lightly. 'The trouble starts when both sides read the same line and each thinks it says something different. Then I have to ask who is meant to do what, and by when.' She says she often rewrites a paragraph in plain language before discussing it with a client. 'If I need five technical words to explain it, I go back and read the clause again.' A scooter passes through the wet street, its tyres whispering over the road. Devika steps back from the edge of the awning. 'Anyway, that is enough free legal philosophy for one morning. I really should finish that document.'",
  },
  "thursday-devika-client-pressure": {
    speaker: "Devika", background: "market-street", day: "THURSDAY", period: "MORNING", next: "thursday-devika-close",
    text: "A brief, humourless smile crosses her face. 'Sometimes. People come to me after they have already decided what they want the document to say. They are hoping I will find a sentence that makes the decision safe.' She adjusts the folder against her side. 'If I see a risk, I have to say so. I can explain it clearly, offer another way to write the agreement, and answer every question. I cannot make someone hear it.' She does not sound bitter; more like someone who has learned where her responsibility ends. 'I can tell them what might go wrong and suggest a different wording. Whether they use it is up to them.' Her phone vibrates again. She glances at it, then pockets it without replying. 'That sounded more serious than I intended. The rain does that to conversations.'",
  },
  "thursday-devika-deadline": {
    speaker: "Devika", background: "market-street", day: "THURSDAY", period: "MORNING", next: "thursday-devika-close",
    text: "She gives a small nod, and the tension around her eyes eases. 'Thank you. I have a habit of saying I can finish one more thing before lunch, and then lunch becomes a theoretical concept.' She checks that the folder is properly closed this time. 'It was nice meeting you, Candy. Maybe we will have a less hurried conversation another day.' She starts towards the row of parked scooters, already looking over the notes in her head. The meeting ends without a promise or an awkward attempt to keep her there; just a neighbour returning to the day she had planned.",
  },
  "friday-garden-ananya": {
    "speaker": "Ananya",
    "enterFlags": ["met-ananya"],
    "background": "ananya-garden",
    "effect": "breeze",
    "day": "FRIDAY",
    "period": "MORNING",
    "text": "A gate clicks open next door. Ananya comes through carrying a cloth tote and a folded umbrella, speaking into her phone in a low voice. 'Yes, I saw the drawings. I'll send the revised measurements after lunch.' She ends the call when she notices us. 'Morning. School pickup done, one client call survived. Now I have exactly twelve minutes before somebody remembers they need a chart for Monday.' She glances at the plants Ajji is watering. 'ayyo, ii gida innuu badukideyaa? Good work.' She asks Ajji about the rain, exchanges two quick neighbourhood updates, then turns to leave. Her day is already moving, but she has a moment before going inside.",
    "choices": [
      {
        "label": "Ask what she is working on.",
        "next": "friday-ananya-work",
        "effects": [
          {
            "character": "ananya",
            "changes": { "familiarity": 1, "respect": 1 },
            "memory": "Candy hears Ananya explain how she balances client work with family routines.",
            "flag": "ananya-work-talk"
          }
        ]
      },
      {
        "label": "Wish her luck with the Monday chart and let her go.",
        "next": "friday-noticeboard"
      }
    ]
  },

  "friday-ananya-work": {
    "speaker": "Ananya",
    "background": "ananya-garden",
    "day": "FRIDAY",
    "period": "MORNING",
    "next": "friday-noticeboard",
    "text": "I ask about the drawings she mentioned on the phone. 'An old house near the bus stand. The family wants to redo the kitchen, but they want to keep the red oxide floor.' She opens the folder just enough to show a few measured lines. 'The difficult part isn't choosing tiles. It's finding out how people actually use a room. The grandmother wants the shelves lower, her son wants an open kitchen, and everyone has a different idea of where the washing machine should go.' She smiles at the page. 'If I only make it look pretty, I've done half the job.' A phone notification lights up. She glances at it, then turns the screen face down. 'My daughter has a chart due Monday. Apparently it needs more glitter. So that's the second project today.' I ask whether she ever gets a quiet hour. 'Sometimes. I have to protect it, otherwise the day fills itself. svalpa samaya nanagaagiyuu ittukollabeku.' She folds the drawings away. 'Anyway, I promised myself I'd finish the measurements before lunch. Nice talking to you, Candy. See you tomorrow, maybe.'"
  },
  'sunday-end': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'NIGHT',
    text: 'The fan turns slowly above the living room. Ajji has left a steel tumbler near the sink; Ajja’s newspaper is folded on the armrest. Outside, a scooter passes the gate and the rain tree moves once in the evening breeze. I can hear the tea stall closing somewhere down the road. Tomorrow the lane will start again without waiting for me. I set my phone down and leave the curtain open.'
  },
  'tuesday-ananya-garden-chat': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'TUESDAY',
    period: 'MORNING',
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
    period: 'MORNING',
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
    period: 'MORNING',
    text: `“I used to think I needed a completely free afternoon to do anything for myself,” she says. “Now I take ten minutes when I find them. Water the plants, finish a page of a book, sit outside with tea before somebody asks where the scissors went.” She looks towards the house as another muffled question comes from inside. “I love them. I also like being a person who can finish a cup of tea while it is still hot.” There is no complaint in her voice, only a small, amused truth. “My husband is away for work quite often, so the calendar gets interesting. We manage. Some days better than others.” She gathers the empty paper wrapping from the parcel. “Anyway, I have already used up more than five of my imaginary free minutes.”`,
    next: 'tuesday-ananya-bye'
  },

  'wednesday-meera-personal-work': {
    speaker: 'Meera',
    background: 'green-path',
    day: 'WEDNESDAY',
    period: 'MORNING',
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
    period: 'MORNING',
    text: `“I do, when I remember to,” she says. “A photograph on a screen is easy to forget. A print takes up space. You have to decide whether you really want it around.” She finds one of a rain-darkened wall with a tiny patch of sunlight near the bottom. “This one is from last month. Nothing important happened. I was waiting for a client and the light moved while I stood there.” She lets me look without explaining what I should see. “I like that it doesn't announce itself. You notice something different each time.” A cyclist passes, and she lowers the camera to let him through. “I should finish the paid set before I start collecting more walls.”`,
    choices: [
      { label: 'Tell her what caught your eye in the photograph.', next: 'wednesday-meera-path-walk', effects: [{ character: 'meera', changes: { chemistry: 1 }, memory: 'Candy shared his own reading of Meera’s personal photograph.', flag: 'meera-shared-personal-photo' }] },
      { label: 'Wish her luck with the client set and leave her to it.', next: 'wednesday-meera-close' }
    ]
  },

  'wednesday-meera-path-walk': {
    speaker: 'Meera',
    background: 'green-path',
    effect: 'breeze',
    day: 'WEDNESDAY',
    period: 'MORNING',
    text: `We walk only as far as the bend where the path opens towards the watercourse. Meera keeps stopping, not to take a photograph every time, but to look. “I keep stopping even when the camera is in my bag,” she says. She points out a pale line where rain has run down a compound wall, a torn leaf caught in the railing and a small reflection trembling in a puddle. “That wall always looks darker after rain.” She turns towards the path again. “I don't want every walk to become work. I just keep noticing things.” She checks the time and finally raises the camera again. “This was a useful detour. I can be late by three minutes. Four would be unprofessional.”`,
    choices: [
      { label: 'Ask if she would like company on another walk sometime.', next: 'wednesday-meera-close-extra', effects: [{ character: 'meera', changes: { familiarity: 1 }, memory: 'Candy expressed interest in another unhurried photo walk.', flag: 'meera-photo-walk-interest' }] },
      { label: 'Thank her for showing you the path and head back.', next: 'wednesday-meera-close' }
    ]
  },

  'thursday-devika-boundaries': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: `She considers the question before answering. “I have to be deliberate about it. If I answer every message the moment it arrives, the work expands to fill the whole day.” She silences the phone and slips it into her bag. “People sometimes assume that because I work independently, I am available all the time. I am not. I try to keep a proper end to the working day, even if I do not always succeed. sanje aadmeele phoon svalpa duura idtiini.” A vendor calls to her from the next stall. She raises a finger to say she will be there in a moment. “That is one reason I like doing errands on foot. It gives me a little space between one obligation and the next.”`,
    choices: [
      { label: 'Say that having a clear boundary sounds sensible.', next: 'thursday-devika-personal', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy respected Devika’s effort to keep work and private time separate.', flag: 'devika-boundary-respected' }] },
      { label: 'Let her finish her errand without keeping her.', next: 'thursday-devika-close' }
    ]
  },

  'thursday-devika-personal': {
    speaker: 'Devika',
    background: 'market-street',
    day: 'THURSDAY',
    period: 'MORNING',
    text: `“It is sensible in theory,” she says, with a dry smile. “In practice, there is always one more email that claims to be urgent.” She adjusts the strap of her bag. “I have become better at deciding which things genuinely need an answer today. It took longer than I expected.” For a moment she seems ready to say more, then chooses a simpler truth. “nanage sanje svalpa nemmadi beku. A book, something decent to eat, and no one asking me to interpret a paragraph.” Her phone stays in her bag. “That is enough personal information for a Thursday morning, I think.” The line is delivered lightly, but the boundary is clear. I let it stand.`,
    next: 'thursday-devika-close'
  },

  'friday-call-home': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `The house is quieter after dinner. Ajji has gone to put away the last of the dishes, and Ajja is listening to the radio at a low volume. I sit near the window with my phone and scroll through the family chat. There are a few messages I have not answered, a photograph of something on the dining table and a reminder from Amma to call when I have time. I could send one message to everyone. Instead, I decide to call someone properly.`,
    choices: [
      { label: 'Video call Nandini.', next: 'friday-call-nandini', effects: [{ character: 'nandini', memory: 'Candy and Nandini shared an individual Week One video call about the grandparents’ house and her weekend course.' }] },
      { label: 'Call Arjun.', next: 'friday-call-arjun', effects: [{ character: 'arjun', memory: 'Candy and Arjun shared a short Week One call about the grandparents, the town and how Candy was settling in.' }] },
      { label: 'Video call Amma.', next: 'friday-call-amma', effects: [{ character: 'lakshmi', memory: 'Candy and Lakshmi shared an individual Week One video call about home, her daily life and how Candy was settling in.' }] },
      { label: 'Call Appa.', next: 'friday-call-appa', effects: [{ character: 'raghav', memory: 'Candy and Raghav shared a short Week One call about the grandparents and Candy’s time in town.' }] }
    ]
  },

  'friday-call-nandini': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `I tap the video-call icon. Nandini answers with the camera pointed at the ceiling, then her face fills the screen. “Wait, don't judge the room. I was in the middle of cleaning.” A pile of folded clothes is visible behind her. She asks whether Ajji has already started feeding me as though I have returned from a month at sea. I turn the camera towards the veranda. “That corner bench is still there!” she says. “I thought Ajja was going to replace it.” I tell her he has probably decided it has another twenty years in it. She laughs, then props her phone against something and tells me she has been trying to make time for a weekend course she signed up for. The first session is tomorrow, but she is already tempted to postpone it. “I keep saying I'll do things when the week is less busy. The week has not agreed.” Her expression softens when she asks what the house feels like now that I am staying there rather than visiting. I say it is familiar, but the days are slower. “Good. You always leave before you get used to the place.”`,
    autoChoice: 0,
    choices: [
      { label: 'Ask what is making her hesitate about the course.', next: 'friday-nandini-course' },
      { label: 'Tease her about the ambitious cleaning operation behind her.', next: 'friday-nandini-banter' }
    ]
  },
  'friday-nandini-course': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'friday-nandini-course-talk',
    text: `“Nothing dramatic. I just signed up because I was interested, and now the actual Saturday has arrived.” She explains that she has been putting off a short design course because work and family errands keep taking the available hours. I tell her she could try one session before deciding whether it deserves a place in her routine. “Look at you giving sensible advice from Ajji's house. Must be the atmosphere.” She does not promise to go, but she opens the course reminder on her phone before the call ends.`
  },
  'friday-nandini-banter': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'friday-nandini-room-tour',
    text: `“This is not cleaning. This is moving the same three things from one chair to another until I feel productive.” She turns the camera towards the room to prove her point, then catches sight of a cushion on the floor and quietly puts it back. I ask whether the cushion is part of the cleaning plan. “It is now. Don't interfere with the process.” She grins and asks me to send a photograph of the garden when it rains.`
  },

  'friday-call-arjun': {
    speaker: 'Arjun',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `Arjun answers after the second ring. “Everything working? Phone charged? Did you find the shop?” I tell him I managed to find the shop without needing a rescue team. “Good. I was going to send you a map, but then I remembered you have lived in a city before.” He asks whether Ajja is still arguing with the newspaper and whether the old veranda chair is still making that noise. I say both are exactly as expected. His laugh comes through clearly. He tells me he has been busy and asks whether I am getting enough time to myself. It is a practical question, but he waits for the answer instead of immediately changing the subject.`,
    autoChoice: 0,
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
    text: `I start a video call. Amma answers from the dining table, where a steel bowl and a half-folded kitchen towel sit beside her. “There you are. I wanted to see your face, not just get a thumbs-up in the family group.” She asks whether the journey was tiring and whether the room is comfortable, but she watches me while I answer. Behind her, someone moves through the kitchen and asks where the coriander has gone. Amma turns to answer without taking the phone away. She tells me about the delivery that arrived late, a small repair that Appa keeps saying he will arrange, and something Nandini said that made everyone laugh. Then she asks whether I have been eating properly. I point the camera towards the veranda and tell her Ajji is feeding me very well. “Good. Then I don't have to worry about that one.” Her voice softens as she asks whether I am settling in. “You don't have to make every day busy just because you're somewhere new. Go outside, meet people, and call when you feel like talking. Not only when something is wrong.”`,
    autoChoice: 0,
    choices: [
      { label: 'Ask Amma what she has been doing for herself lately.', next: 'friday-amma-her-day' },
      { label: 'Show her the room and tell her what has started to feel familiar.', next: 'friday-amma-room' }
    ]
  },
  'friday-amma-her-day': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'friday-amma-walk',
    text: `Amma looks briefly surprised by the question. “What I have been doing? Same things, mostly.” She tells me she has started taking a short evening walk with a neighbour when the weather allows, though she still finds reasons to skip it. She has also been trying a new recipe that Nandini keeps rating like a television judge. “Apparently the first attempt was a six. The second was a seven and a half. I told her she can cook next time.” She laughs, and for a moment the call feels less like a check-in and more like sitting at the dining table together.`
  },
  'friday-amma-room': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'friday-amma-room-detail',
    text: `I turn the camera towards the room, the old desk and the window that looks onto the garden. Amma recognises the curtains and says Ajji must have kept them because she liked the pattern. She asks whether the desk lamp still flickers. I say it does. “Tell Ajja. He will say it is working perfectly until the day it stops working completely.” She smiles at the familiar view. “It is nice seeing you there. That house has always felt full, even when it is quiet.”`
  },

  'friday-call-appa': {
    speaker: 'Raghav',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `Appa answers from somewhere quiet. He asks whether I have settled in and whether the house needs anything repaired. I tell him Ajja seems to have a list already. “That is not surprising,” he says. He asks about the road, the journey and whether I have been able to rest. The conversation is not especially long. He has work in the morning, and I can hear him checking something on his desk. Before we hang up, he says to give his regards to Ajja and Ajji. Then, after a brief pause, he adds, “And enjoy being there. Don't turn the whole week into a list of things to finish.”`,
    autoChoice: 0,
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
    text: `Ananya checks the labels, then steps back to see how the row of pots looks together. “I know this is a small thing, but I like when a place starts looking cared for without looking arranged for a photograph.” She notices a message from home and smiles. “The children will come later and immediately ask why the plants are not in the exact order they imagined.” She puts the phone away. “They'll move one anyway. I might as well let them choose which.” She checks the labels again, already expecting the discussion when the children arrive.`,
    autoChoice: 0,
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
    text: `Meera lowers the camera and checks the last frame. “I am trying not to photograph only the finished result. The useful part is usually the middle: someone carrying a bucket, a person changing their mind about where a plant should go, the moment everyone realises the soil is heavier than expected.” She shows me a frame where two residents are laughing over a crooked row of pots. “I like this one. You can see the mud on their hands, and nobody noticed I was taking it.” She slips the camera strap back over her shoulder and joins the others.`,
    autoChoice: 0,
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
    autoChoice: 0,
    choices: [
      { label: 'Wish her a peaceful five minutes.', next: 'saturday-team' },
      { label: 'Offer to return the pen and papers for her.', next: 'saturday-team' }
    ]
  },

  'sunday-neighbour-walk': {
    speaker: 'Narration',
    background: 'afternoon-lane',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `The lane is quieter than it was on Saturday. A few gates are open, but nobody seems to be waiting for visitors. I walk without a particular destination, passing the shared corner and the houses I have started to recognise. A scooter is being washed near one gate. Somewhere a pressure cooker gives its short, impatient whistle. I could keep walking until the road reaches the main junction, or stop if I happen to see someone I know. For once, I do not feel as though I need to make the outing productive.`,
    choices: [
      { label: 'Stop by Ananya’s garden if she is outside.', next: 'sunday-ananya-personal', effects: [{ character: 'ananya', memory: 'Candy shared an unhurried Sunday moment with Ananya and her family.', flag: 'met-ananya' }] },
      { label: 'Take the path past Meera’s studio and see if she is around.', next: 'sunday-meera-personal', effects: [{ character: 'meera', memory: 'Candy spent a quiet Sunday afternoon talking with Meera about her personal photographs.', flag: 'met-meera' }] },
      { label: 'Stop at the tea stall; Devika sometimes takes a quiet break there.', next: 'sunday-devika-personal', effects: [{ character: 'devika', memory: 'Candy shared a quiet Sunday tea break with Devika outside their usual practical conversations.', flag: 'met-devika' }] },
      { label: 'Keep walking and enjoy the afternoon alone.', next: 'sunday-evening' },
      { label: 'Head home and join the family group call.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
    ]
  },

  'sunday-ananya-personal': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    effect: 'breeze',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Ananya is sitting on the low garden wall while one of her children tries to persuade a paper bridge to stay upright. A half-finished cup of tea rests beside her. She looks up as I approach and gives me an easy smile. “Hello. How is your first week going? Settling in at Srinivasa uncle’s place?” I tell her it is beginning to feel familiar. “Good. We are having a structural disagreement here,” she says, nodding towards the paper bridge. “The engineer wants the bridge to be taller. The person paying for the materials wants it to remain on the table.” The child looks up and asks whether I know anything about bridges. I say only enough to be dangerous. Ananya laughs and moves the glue away from the edge. “That is usually how these projects begin.” When the child goes inside for another sheet of paper, she leans back and lets the quiet return. “I like Sundays when nobody has to be anywhere at a particular time. It does not happen often, so I try not to fill it with plans.”`,
    choices: [
      { label: 'Ask whether she gets to keep any of the finished school projects.', next: 'sunday-evening', effects: [{ character: 'ananya', changes: { familiarity: 1 }, memory: 'Candy shared an unhurried Sunday moment with Ananya and her family.' }] },
      { label: 'Tell her you should let her enjoy the rest of the afternoon.', next: 'sunday-evening', effects: [{ character: 'ananya', changes: { respect: 1 }, memory: 'Candy let Ananya enjoy a quiet family afternoon without extending the visit.' }] },
      { label: 'Ask whether she still makes time for the small crafts she used to enjoy.', next: 'sunday-ananya-hobby' },
      { label: 'Head home and join the family group call.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
    ]
  },

  'sunday-meera-personal': {
    speaker: 'Meera',
    background: 'meera-studio',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Meera is sorting a small stack of prints on a table near the window. The camera is on the shelf, not in her hands. She looks up and smiles when I stop by. “You have caught me on a day when the camera is staying on the shelf. I promised myself I would not edit today,” she says, moving one photograph from the finished pile to the maybe pile. “This is not editing. This is negotiating with paper.” She shows me a few pictures from the lane: a wet umbrella left outside a gate, a pair of sandals turned towards the sun, the shadow of the rain tree crossing an empty bench. None of them looks like a tourist photograph. They look like things that would disappear if nobody paid attention. “I want to make a small series that belongs to the people who live here. Not an advertisement. Just a record of what an ordinary week looks like.” She asks which picture I would keep. I take my time before answering.`,
    choices: [
      { label: 'Choose the photograph that feels most like the neighbourhood.', next: 'sunday-evening', effects: [{ character: 'meera', changes: { familiarity: 1, trust: 1 }, memory: 'Candy helped Meera choose a photograph for her personal neighbourhood series.' }] },
      { label: 'Tell her you like the pictures but leave the final choice to her.', next: 'sunday-evening', effects: [{ character: 'meera', changes: { respect: 1 }, memory: 'Candy appreciated Meera’s work without taking ownership of her creative decision.' }] },
      { label: 'Ask whether she keeps photographs she never plans to show anyone.', next: 'sunday-meera-private-archive' },
      { label: 'Head home and join the family group call.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
    ]
  },

  'sunday-devika-personal': {
    speaker: 'Devika',
    background: 'tea-stall',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Devika has a book open beside a glass of water. She notices me, gives a small nod and marks her page with a receipt. “ivattu kelasada maatee beeda,” she says before I can ask. “I am reading something that has absolutely nothing to do with agreements.” The tea-stall owner sets down a fresh cup and asks whether she wants the usual. She nods. “This is my attempt at having a routine that does not involve a deadline.” She tells me she likes coming here when the stall is quiet because nobody expects her to solve anything. We talk about the book for a little while, then about how difficult it can be to keep a day free once other people know you are available. She does not offer a life lesson. She simply turns the page when she is ready.`,
    choices: [
      { label: 'Ask what she is reading, then let her return to it.', next: 'sunday-evening', effects: [{ character: 'devika', changes: { familiarity: 1 }, memory: 'Candy shared a quiet Sunday tea break with Devika outside their usual practical conversations.' }] },
      { label: 'Wish her a peaceful afternoon and leave her to read.', next: 'sunday-evening', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy respected Devika’s quiet time and did not turn it into another appointment.' }] },
      { label: 'Ask what she is reading, and why she chose it.', next: 'sunday-devika-reading' },
      { label: 'Head home and join the family group call.', next: 'sunday-family-video-call', effects: [
        { character: 'lakshmi', memory: 'Lakshmi joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'raghav', memory: 'Raghav joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'nandini', memory: 'Nandini joined the optional Sunday Week One family video call with Candy and the grandparents.' },
        { character: 'arjun', memory: 'Arjun joined the optional Sunday Week One family video call with Candy and the grandparents.' }
      ] },
    ]
  },

  'sunday-family-video-call': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Ajji brings her phone from the kitchen and asks whether the family group is awake. Ajja says it is Sunday, so at least one person should be. The call takes a moment to connect. First Amma appears, then Nandini leans into the frame from somewhere beside her. Arjun joins a few seconds later, and Appa's voice comes from off-screen before he finally sits down. The screen fills with familiar faces and overlapping questions. Ajji complains that everyone is talking at once. Nobody stops.`,
    next: 'sunday-family-call-nandini'
  },

  'sunday-family-call-nandini': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `“Show me the garden. Amma says you have been going outside.” I turn the phone towards the window, then towards the veranda. Nandini asks whether the old corner bench is still there and whether Ajja has finally replaced the noisy ceiling fan. He answers from behind me that the fan is working perfectly. “That means it is still noisy,” she says. She tells me she has been busy and has not had time to do the thing she planned for the weekend. I ask what it was. “Nothing interesting. I was going to sleep properly and then I remembered I have responsibilities.” She grins. “You should enjoy the slower pace while you have it.”`,
    next: 'sunday-family-call-arjun'
  },

  'sunday-family-call-arjun': {
    speaker: 'Arjun',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Arjun takes the phone from Nandini and asks whether Ajja has finally admitted that the tea stall is the town's most important landmark. Ajja protests that it is simply convenient. “Convenient enough to spend half your mornings there?” Arjun asks. “Not half.” “We'll need a spreadsheet.” I laugh. He asks whether I have been doing anything besides eating and walking. I tell him I have been getting used to the house and the lane, noticing small things and figuring out what I would like to explore next. He says that sounds like a decent start, though Ajja will probably provide a full itinerary whether I ask or not.`,
    next: 'sunday-family-call-amma'
  },

  'sunday-family-call-amma': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Amma waits until the others stop teasing before asking how I am actually feeling. Not whether the room is comfortable or whether the food is good. Whether I am settling in. I tell her it is strange at first, but the days are starting to feel less unfamiliar. She nods. “That is what I hoped. You do not have to become busy just because you are somewhere new.” She asks whether I have been sleeping properly. I give her an answer that is honest enough to avoid a lecture and incomplete enough to invite one. She notices, but lets it go for now. “Call me if you need anything. Not only when something is wrong.”`,
    next: 'sunday-family-call-appa'
  },

  'sunday-family-call-appa': {
    speaker: 'Raghav',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Appa takes the phone after Amma reminds him that he has not asked a single question. He asks how Ajja and Ajji are managing, whether the house needs anything and whether the road outside is still being repaired. I tell him the house seems fine and Ajja has enough opinions to supervise an entire road crew. He smiles. “That sounds like him.” He asks what I want to do next week. I say I have not decided. “Good. Decide after you have had a chance to see what is there.” He hands the phone back to Amma, then calls out a reminder to give his regards to everyone.`,
    next: 'sunday-family-call-close'
  },

  'sunday-family-call-close': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening',
    text: `The call ends in the usual disorder: somebody forgets to say goodbye, somebody else remembers one last thing, and Ajji insists that everyone should visit when they can. Ajja returns the phone to the table. “There. Whole family accounted for.” I sit with them for another minute while the radio continues in the background. The house feels connected to the one I left, not separated from it.`
  },

  'saturday-team-maintenance': {
    speaker: 'Narration',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    text: `I look at the new plants, the tools and the people already beginning to drift towards the tea stall. “What happens after today?” I ask. “Who makes sure this does not look exactly the same in two weeks?” Ananya wipes soil from her fingers. “The design can make it easier, but it cannot make people care. If the path is awkward or the plants are in the way, nobody will use the space properly.” Meera lifts the camera strap off her shoulder. “I can take another set of photographs next month. Not to prove that everything is perfect. Just to show what changed and what did not.” Devika folds the rota once, then opens it again to check the names. “And the schedule only works if people tell us when they cannot make it. Silence is not a substitute for volunteering.” A resident nearby says the group is making a simple garden sound like a municipal department. Ananya laughs. “It is a garden. It is also six households, three opinions and one tap that leaks.” The others laugh with her. Nobody has solved the future. They have made it a little easier to talk about.`,
    choices: [
      { label: 'Agree with Ananya that the space has to be practical to use.', next: 'saturday-team-maintenance-ananya', effects: [{ character: 'ananya', changes: { respect: 1 }, memory: 'Candy agreed with Ananya that good design must work in everyday use.' }] },
      { label: 'Support Meera documenting changes without making the place look staged.', next: 'saturday-team-maintenance-meera', effects: [{ character: 'meera', changes: { trust: 1 }, memory: 'Candy supported Meera’s honest record of how the neighbourhood changes.' }] },
      { label: 'Tell Devika the rota is only fair if people can be honest about availability.', next: 'saturday-team-maintenance-devika', effects: [{ character: 'devika', changes: { respect: 1 }, memory: 'Candy supported Devika’s practical approach to shared responsibility.' }] }
    ]
  },

  'saturday-team-maintenance-ananya': {
    speaker: 'Ananya',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-tea',
    text: `Ananya checks the sketch beside the rain tree. “The bench can go here, but leave enough room for people to pass. I don't want anyone squeezing around it.” She looks at the plant boxes. “And let's choose things that can survive a missed watering day. Nobody has time to become a full-time gardener.” She asks me whether I think the bench should face the lane or the green edge. I tell her I would rather sit where I can see both. “That is an irritatingly reasonable answer,” she says, smiling. “I will have to draw it again.”`
  },

  'saturday-team-maintenance-meera': {
    speaker: 'Meera',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-tea',
    text: `“I do not want a before-and-after picture where the after looks like a brochure,” Meera says. “If the plants grow unevenly, that is what I want to photograph. If somebody leaves a watering can beside the bench, that belongs in the picture too.” She checks the camera battery and slips it into the side pocket. “The place should still look like people live around it.” She asks whether I would recognise the corner in a photograph six months from now. I say probably, but the tree will give it away before the bench does. “Good,” she says. “Then I will make sure the tree gets a proper portrait.”`
  },

  'saturday-team-maintenance-devika': {
    speaker: 'Devika',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-tea',
    text: `Devika nods. “That is the part people avoid saying. They agree to help because everyone is standing here and it feels easy to say yes. Then Monday arrives.” She does not sound cynical. She sounds like someone who has seen a plan fail for a very ordinary reason. “I would rather have three people volunteer for one day each than ten people promise to do everything. oppikondu baradiddare ulidavarige tondare aaguttade.” She writes a small note at the bottom of the rota: if someone cannot make their turn, they should tell the group early. “It is not a punishment. It is just information the others need.” She hands me the sheet to hold while she takes a photograph of it. “There. Now the paper has a record of what we actually agreed.”`
  },
  'arrival-grandfather-memory': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'MONDAY',
    period: 'AFTERNOON',
    text: `Ajja looks towards the house before answering. “When your father was young, this veranda was smaller. We had fewer plants and more space for bicycles. Your grandmother wanted to keep every old thing, and I wanted to throw away anything that did not have a clear use.” He points towards a mark near the doorframe. “That was from a cupboard we moved. It took two people and a great deal of arguing.” I ask whether he misses the older house. “Sometimes. But a house is not a photograph. You cannot keep it exactly as it was and still expect people to live in it.” He tells me about the years when the children were all at home, the noise at breakfast and the arguments over who had left the gate open. He does not make the past sound perfect. “There were difficult days too. We remember the funny parts more easily.”`,
    autoChoice: 0,
    choices: [
      { label: 'Ask which family habit has stayed the same.', next: 'arrival-grandfather-house' },
      { label: 'Ask whether he ever wanted to move somewhere else.', next: 'arrival-grandfather-family' }
    ]
  },

  'arrival-grandfather-house': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'MONDAY',
    period: 'AFTERNOON',
    next: 'veranda-evening',
    text: `“Your grandmother still checks whether everyone has eaten before she sits down,” Ajja says. “Even when there are only two of us.” From inside, Saraswathi calls that she can hear him. He raises his voice just enough to answer that he was praising her. She replies that he should try doing it without making it sound like a complaint. He smiles into his coffee. “That is the habit. We argue about small things, then remember to ask whether the other person wants more coffee.” He looks at the gate. “You will learn the house again. It has not changed as much as you think. You have.”`
  },

  'arrival-grandfather-family': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'MONDAY',
    period: 'AFTERNOON',
    next: 'veranda-evening',
    text: `“Move where?” he asks. “We had work here, family here, and enough space to be comfortable. I thought about it once when the road was being widened and the dust came into every room. Your grandmother said she would rather clean the same house than learn a new kitchen.” He laughs. “She had a point. A new place does not come with the old neighbours, the tree or the shopkeeper who knows exactly how much sugar I pretend not to use.” He takes another sip. “The house changed even though we stayed. The road was widened, the shop changed hands, and your grandmother moved half the furniture around. We didn't stay exactly the same either.”`
  },

  'arrival-grandmother-memory': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'MONDAY',
    period: 'AFTERNOON',
    text: `“Changed? Of course it has changed,” Ajji says. “Your grandfather still keeps things in the wrong drawer, but now there are more drawers.” She shows me the shelf where she keeps the everyday steel containers and explains that she moved the heavier ones lower after her shoulder started hurting. The old dining table was repaired rather than replaced. The curtains are new because the old ones had faded unevenly in the sun. “I don't want every old thing sitting here just because it belonged to us. If we use it, we keep it. If not, we find it another home.” She pauses at the doorway and looks towards the guest room. “I kept your room simple. You can move things around if you want. It should be comfortable for you, not arranged for somebody who is only visiting.”`,
    autoChoice: 0,
    choices: [
      { label: 'Tell her the room already feels comfortable.', next: 'arrival-grandmother-routine' },
      { label: 'Ask whether she still changes things around the house often.', next: 'arrival-grandmother-help' }
    ]
  },

  'arrival-grandmother-routine': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'MONDAY',
    period: 'AFTERNOON',
    next: 'veranda-evening',
    text: `“Good. Then I have done my job,” she says, though she still checks whether the fan is working. She tells me the room is used for guests only a few times a year, so she tries not to fill it with things nobody needs. The desk was moved because the afternoon sun used to fall directly across it. The spare charger is there because she remembers that I once borrowed one and forgot to return it. “I am not keeping a record,” she says when I point that out. “I simply remember things.” She adjusts the curtain by a few centimetres and asks whether I want another glass of water. I say no. She asks again in a different way, as if the answer might improve.`
  },

  'arrival-grandmother-help': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'MONDAY',
    period: 'AFTERNOON',
    next: 'veranda-evening',
    text: `“Only when something stops working or when I get tired of looking at it,” she says. “Your grandfather thinks every repair can wait until next month. I think next month is a very crowded place.” She tells me about a cupboard hinge she has been meaning to fix and a patch of paint near the kitchen window that has started peeling after the rains. She does not ask me to do either job. She simply explains what she has noticed, then laughs at herself for turning a conversation about the house into a repair list. “You have only just arrived. I will give you at least one day before I start asking for help.”`
  },

  'friday-personal-evening': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `I put my phone down and let the evening become quiet. The room is familiar enough now that I know where the light switch is without looking. My bag is unpacked, but a few things are still sitting on the desk where I left them. The week has been full of small introductions. I do not want to spend every free minute trying to remember names or plan the next outing. There is a notebook in the drawer and a little time before I should sleep.`,
    choices: [
      { label: 'Open the old notebook and write down a few things from the week.', next: 'friday-personal-notebook' },
      { label: 'Go sit with Ajja and Ajji for a while instead.', next: 'friday-personal-veranda' }
    ]
  },

  'friday-personal-notebook': {
    speaker: 'Narration',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `The notebook has a few old pages at the front and a long stretch of blank paper after them. I try to write down the week as a list: the first coffee on the veranda, the newspaper Ajja keeps folding and unfolding, and Ajji's habit of finding one more thing to put on the table. I stop because it looks like homework. I try again, writing down the small details that have stayed with me instead—the sound of the lane after rain, the fan turning in the afternoon, the way the house changes after dinner. Some things I joined; others I only noticed from the house. The page looks less organised, but more like the week I actually had. I close the notebook before I can turn it into a schedule.`
  },

  'friday-personal-veranda': {
    speaker: 'Narration',
    background: 'veranda',
    effect: 'breeze',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `Ajja is listening to the radio while Ajji folds a few dry towels near the doorway. I sit on the other side of the veranda. Nobody asks what I am doing tomorrow. The radio announcer reads out the weather, then moves to a song that Ajji recognises before the first line is finished. She hums along while pretending not to. Ajja taps his fingers against the armrest. I ask whether they always listen to this programme. “Not always,” he says. “Only when the other channels become unbearable.” Ajji says he listens every Friday. He tells her that is an exaggeration. She does not answer; she simply keeps humming. I stay until the programme changes.`
  },
  'sunday-ananya-routine-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `“Ananya does find time for the garden,” Ajji says. “Not every day. Some days she comes out for five minutes and spends four of them answering a phone call.” I tell her Ananya said she likes having something outside that does not care about client feedback. Ajji laughs. “That sounds like her. She likes things that grow at their own pace. The children are less patient.” She tells me that Ananya used to bring home small plants even when she had no place to put them. “She has a garden now, but she still asks me to keep a pot aside for her.” Ajji looks towards the lane. “I keep telling her to finish the pots she already has. She says she will, and then brings home another one.”`
  },

  'sunday-ananya-design-callback': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I tell Ajja that Ananya spoke about designing homes around how people actually live in them. He nods. “That is a good way to work. A house can look beautiful and still make ordinary things difficult.” He remembers an older couple who asked her to help with a kitchen. They wanted to keep the old floor and move only what was necessary. “She listened to them. That is why they trusted her.” He folds the newspaper on his lap. “A person who listens before changing things is useful in any neighbourhood.”`
  },

  'sunday-meera-photo-callback': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I mention the photograph Meera showed me: a wall after rain, with a small patch of sunlight near the bottom. Ajja smiles. “She notices things like that. I have seen her stop in the middle of the road because the light was falling on a broken pot.” He says she has always been more interested in ordinary details than in taking posed pictures of people. “It is a good habit, if you remember to look where you are walking.” He glances towards the gate. “She will probably photograph that old hinge one day and tell us it has character.”`
  },

  'sunday-meera-walk-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `“Meera likes the green path,” Ajji says. “She goes there when she needs to think. Sometimes she comes back with photographs. Sometimes she comes back with nothing and says the walk was enough.” I tell her that Meera said she does not want every walk to become work. Ajji nods. “That's sensible. Let the walk be a walk sometimes. You don't have to bring back a photograph every time.” She asks whether I liked the path. I say I did. “Then go again. You do not need a reason every time.”`
  },

  'sunday-devika-boundary-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I mention that Devika spoke about protecting the line between work and private time. Ajji nods as if that is something she already knows. “She is careful with her time. People sometimes mistake that for being distant, but she is not rude. She simply does not promise what she cannot give.” Ajji says Devika has helped the residents with practical matters because she understands how to explain things clearly. “If she says she is busy, believe her. If she says she will come, she will.” The radio changes songs. Ajji reaches for her cup and leaves the subject there.`
  },

  'sunday-grandfather-memory-callback': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `Ajja smiles when I remind him of the cupboard that took two people and an argument to move. “Your father tried to help. He held the wrong end.” He tells me the cupboard is still in the same room, though the shelves have been repaired twice. He says the house has kept many small marks from the years: a line on the wall, a hinge that never closes quietly, a patch of floor that sounds different after rain. “You only start noticing those marks after you've spent enough time in the house.”`
  },

  'sunday-grandmother-memory-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `Ajji tells me the guest room used to have a heavier cupboard, but she moved it because the afternoon light was better near the window. She says the charger is there because she remembers I once borrowed one and left without it. “You think I remember every little thing?” she asks. I say yes. She laughs. “Only the things that matter. The rest I write on a list and then forget where I kept the list.” She looks towards the kitchen, where the blue-lidded tin sits in its proper place. “Some things are easier to remember when they stay where they belong.”`
  },
  'sunday-ananya-hobby': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `“I used to do small embroidery pieces,” Ananya says. “Nothing impressive. Borders, little flowers, the occasional shape that was supposed to be a bird.” She looks towards the house. “I stopped for a while because every time I took it out, somebody wanted to help. Which is sweet. It is also difficult to finish a straight line when a small person is holding the other end of the thread.” She smiles at the memory. “I started again recently. Ten minutes here, ten minutes there. I can do a few stitches while the kettle boils.” A child calls from inside. Ananya answers that she will come in a minute, then stays seated for a few seconds longer. “If I put it away every time someone calls, I'll never get past the first flower.”`,
    autoChoice: 0,
    choices: [
      { label: 'Ask how she protects time for a hobby when the house is busy.', next: 'sunday-ananya-routine-detail' },
      { label: 'Ask whether design and embroidery use the same part of her mind.', next: 'sunday-ananya-work-detail' }
    ]
  },

  'sunday-meera-private-archive': {
    speaker: 'Meera',
    background: 'meera-studio',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `“I keep some photographs to myself,” Meera says. “Not because they are secret. They just belong to a moment I do not want to explain.” She opens a folder with a few prints that are not part of the neighbourhood series. One shows a bus window reflecting a cloudy sky. Another is a close view of rainwater gathered in the hollow of a stone. “I took these on days when I had no assignment. I was just outside, waiting for something else.” She asks whether I think a photograph needs a story behind it. I say not always. “Good. Sometimes I want to look at something without having to turn it into a sentence.” She puts the prints away carefully, then returns to the picture of the lane.`,
    autoChoice: 0,
    choices: [
      { label: 'Ask what makes a photograph feel private to her.', next: 'sunday-meera-photo-detail' },
      { label: 'Ask whether she plans to print any of these for herself.', next: 'sunday-meera-print-detail' }
    ]
  },

  'sunday-devika-reading': {
    speaker: 'Devika',
    background: 'tea-stall',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    text: `Devika turns the book so I can see the cover, then closes it around her finger to keep the page. “A novel. No contracts, no case notes, no one asking me to explain a clause.” She says she likes reading something that has no practical use at all. “I spend enough of the week looking for what a sentence commits somebody to. With a novel, I can just read and see where it goes. Nobody is waiting for me to explain it.” I ask whether she always reads at the tea stall. “Not always. At home, usually. But here I can stop whenever I want, and the owner does not ask why I have been sitting with one cup for forty minutes.” She takes a sip and opens the book again. The conversation ends because she returns to the page, not because either of us runs out of things to say.`,
    autoChoice: 0,
    choices: [
      { label: 'Ask how she chooses what to read after a difficult week.', next: 'sunday-devika-reading-detail' },
      { label: 'Ask what a genuinely free day looks like for her.', next: 'sunday-devika-free-day' }
    ]
  },
  'sunday-ananya-routine-detail': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“If I wait until the kitchen is clean and the school bags are ready, I'll never sit down,” Ananya says. “Sometimes I leave the lunch boxes on the counter, make tea and sit here for ten minutes. They can wait.” She glances towards the house. “Otherwise I'll be doing dishes at nine and wondering where the afternoon went.”`
  },

  'sunday-ananya-work-detail': {
    speaker: 'Ananya',
    background: 'ananya-garden',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“With a room, I'm trying to make things work for the people who use it. With this, I can put a stitch wherever I like.” She shows me the back of the cloth, where the threads cross in a less tidy pattern than the front. “The back is a mess. I don't mind; nobody has to see it unless I turn it over.” She folds the cloth and puts it away before the next household question arrives. “I should probably finish the bird before I tell anyone it is a bird.”`
  },

  'sunday-meera-photo-detail': {
    speaker: 'Meera',
    background: 'meera-studio',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“I don't show these around much,” Meera says. “Nobody else has to like them. I remember where I was when I took them, and that's usually enough for me.” She turns one print over and checks the date written on the back. “This one was just after the rain. I remember because the road outside was still wet when I packed up.” She puts it back in the folder, not hiding it, just returning it to its place.`
  },

  'sunday-meera-print-detail': {
    speaker: 'Meera',
    background: 'meera-studio',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“I will print some of them,” Meera says. “Not all. If I print everything, the walls will become a storage system.” She has a small box of photographs she wants to give to people who appear in them, but only after asking whether they want a copy. “Some people might not like the way they look in a candid photo. I'd rather ask before I hand it over.” She closes the box and moves it away from the edge of the table. “Maybe I will start with the rain tree. It has been in half my photographs this month and has not complained once.”`
  },

  'sunday-devika-reading-detail': {
    speaker: 'Devika',
    background: 'tea-stall',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“I choose something that does not remind me of work,” Devika says. “If the first page contains a courtroom, I put it back.” She explains that she likes a book that gives her a different rhythm for a while. “Some weeks I want something quiet. Other weeks I want a story where everyone makes terrible decisions and I am not responsible for advising any of them.” She smiles at the page. “I spend enough of the week answering questions. It's nice to read something where I don't have to know the answer.”`
  },

  'sunday-devika-free-day': {
    speaker: 'Devika',
    background: 'tea-stall',
    day: 'SUNDAY',
    period: 'AFTERNOON',
    next: 'sunday-evening-followup',
    text: `“I like waking up and not checking the time straight away,” Devika says. “I might go to the market, stay here with the book, or do absolutely nothing. Depends how I feel.” She admits that she sometimes makes a list even for a day off, then deliberately ignores it. “I am not particularly spontaneous. I just like knowing that I could change my mind.” She closes the book around her finger. “That is probably enough about my ideal Sunday. If I describe it in more detail, someone will try to organise it for me.”`
  },

  'friday-nandini-course-talk': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    text: `She turns the phone towards the reminder on her laptop. It is a short weekend course, a practical one she chose because she wanted to learn something outside the things she already does every day. “I saved the brochure, sent it to three people, and then behaved as if sending the brochure counted as attending.” I ask what made her interested in it. She says she misses having something that is hers simply because she enjoys it. Work is fine, family things are fine, but most of her week is organised around what needs doing. “I don't want to make it sound tragic. It is just easy to postpone the things that are only for yourself.” A notification appears. She glances at it, then puts the phone face down.`,
    choices: [
      { label: 'Ask her to tell you what she hopes to learn.', next: 'friday-nandini-course-interest', effects: [{ flag: 'nandini-course-interest-talk' }] },
      { label: 'Tell her one session is enough to decide whether she likes it.', next: 'friday-nandini-course-plan', effects: [{ flag: 'nandini-course-first-step' }] }
    ]
  },

  'friday-nandini-course-interest': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `“I want to learn the proper basics instead of watching random videos and pretending I have a plan.” She laughs at herself. The course covers a few practical design skills, but what interests her most is having a reason to make something from start to finish. She talks about a small project she has been imagining: rearranging one corner of her room so it feels less like a place where unfinished tasks go to wait. “Nothing dramatic. A lamp, a shelf, maybe a pinboard. I want to make a decision and keep it for more than two days.” I tell her that sounds like a perfectly reasonable project. “You are being suspiciously supportive. I was expecting at least one joke.” She smiles, then asks me to remind her next week to tell me how the first session went.`
  },

  'friday-nandini-course-plan': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `“One session. That sounds manageable.” She opens the registration message and checks the address again. The class is not far, but she had been treating the journey and the preparation as if they were separate projects. She puts a reminder in her calendar and sets out a notebook on the desk. “There. If I cancel now, I will have to look at the notebook and feel judged by stationery.” I tell her the notebook is probably neutral. “You don't know its history.” She laughs, then asks what I have planned for Saturday. I describe the neighbourhood gathering and she says it sounds more interesting than spending the whole day indoors. Before ending the call, she tells me to send a photograph if anything funny happens.`
  },

  'friday-nandini-room-tour': {
    speaker: 'Nandini',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `She gives me a deliberately slow tour of the room: the chair with clothes on it, the shelf she has reorganised twice, and a small stack of books she insists is temporary. “This is the part where you say it looks fine.” I tell her it looks like a room belonging to someone who lives in it. “That is a very diplomatic answer.” She picks up a notebook from the desk and explains that she has been making lists of small things she wants to do, then losing the lists under other things. One page has a rough sketch of a shelf arrangement. She holds it up for half a second before putting it away. “Don't ask. It is still in the experimental stage.” I tell her I will wait for the grand reveal. “You may be waiting a long time.” The teasing settles into the easy quiet of a call between siblings who do not need to manufacture a topic.`
  },

  'friday-amma-walk': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `Amma says the evening walk began because a neighbour kept asking whether she wanted company. At first she went only when the weather was pleasant. Then the two of them started taking the same route even when there was nothing special to discuss. “Sometimes we talk about the price of vegetables. Sometimes we walk quietly. It is nice not to have to organise everything.” She tells me about a flowering tree near the end of the road and how its petals collect along the pavement after rain. She has started carrying her phone less often, except when she wants to take a picture to show Ajji. I ask whether she enjoys having that time. “I do. I should probably stop describing it as a small thing. It has become part of my day.” Before we hang up, she reminds me that she is allowed to have plans that do not involve the family.`
  },

  'friday-amma-room-detail': {
    speaker: 'Lakshmi',
    background: 'living-room',
    day: 'FRIDAY',
    period: 'NIGHT',
    next: 'saturday-morning',
    text: `She asks me to move the camera slowly, taking in the desk, the cupboard and the window. “Ajji has kept that little brass lamp, hasn't she?” I find it on the shelf. Amma says it used to sit in the old room before the furniture was moved. She remembers helping Ajji clean it during one of our visits, though I barely remember the day. Then she notices a book on the desk and asks whether I have started reading again. I say I have been meaning to. “Meaning to is not the same as doing it,” she says, with the familiar gentleness of someone who has used that line before. She does not turn it into a lecture. Instead, she asks what the garden looks like in the morning and listens while I describe the light through the leaves. “I am glad you can see that from your window,” she says. “It is a good thing to wake up to.”`
  },



  'tuesday-homecoming': {
    speaker: 'Saraswathi', background: 'veranda', day: 'TUESDAY', period: 'AFTERNOON',
    text: `By the time I get back, the sun has shifted behind the house. Ajji is sorting vegetables on a wide steel plate, separating the good leaves from the ones that need trimming. She looks up when the gate clicks. “bandeyaa? angadiyalli ella sikkitaa?” I tell her the shopkeeper remembered her usual brand and complained about the price before I had even asked. She laughs. “avanu haagee. Every time he says the packet has become smaller. Every time he sells it to me anyway.” Ajja calls from the veranda that the shopkeeper has been saying the same thing since before the packets became small. Ajji tells him that at least the shopkeeper notices things. I put the shopping bag on the table and help her arrange the vegetables. She asks what the town felt like on foot. I describe the tea stall and the road that bends behind the junction. She listens without turning it into a quiz. “olleyadu. Slowly learn the place. You don't have to remember every road today.”`,
    choices: [
      { label: 'Help Ajji finish sorting the vegetables.', next: 'tuesday-homecoming-kitchen' },
      { label: 'Sit with Ajja and tell him about the tea stall.', next: 'tuesday-homecoming-veranda' }
    ]
  },
  'tuesday-homecoming-kitchen': {
    speaker: 'Saraswathi', background: 'living-room', day: 'TUESDAY', period: 'AFTERNOON', next: 'tuesday-evening',
    text: `She moves the plate closer and shows me which leaves can still be used. The work is simple, but she has a particular order: wash first, trim after, keep the stems separate. I ask whether she always did it this way. “Not always. Your great-grandmother had a different method, and I spent years insisting mine was faster.” She smiles at the memory. “Then I realised I had copied half of hers without noticing.” A little later she asks whether I remember helping her with this when I was small. I remember sitting on the floor and being trusted with the easiest pieces. “You were very serious about it,” she says. “You thought every leaf had to be perfect.” She taps the plate. “Now you can be less serious. This is only lunch.”`
  },
  'tuesday-homecoming-veranda': {
    speaker: 'Srinivasa', background: 'veranda', day: 'TUESDAY', period: 'AFTERNOON', next: 'tuesday-evening',
    text: `Ajja listens while I describe the tea stall and the owner recognising the family. He smiles when I mention the junction. “The regulars have been arguing about the road for years,” he says. He recognises one of them from the sound of his complaints. “He has been predicting the end of that road for fifteen years.” I ask whether he goes there every morning. “Not every morning. Some mornings I go to the other stall.” He says this as though he has revealed a complicated secret. I ask what the difference is. “At one place they make stronger tea. At the other, people mind their own business.” He considers the question again. “Actually, the people are the same. It depends on what mood I am in.” He tells me the stall used to have a wooden bench outside, before the owner replaced it with plastic chairs. He still prefers standing near the counter. “Come by a few more times. Then you'll know which stall you like better.”`
  },
  'tuesday-evening': {
    speaker: 'Narration',
    background: 'living-room',
    effect: 'breeze',
    day: 'TUESDAY',
    period: 'EVENING',
    text: `The afternoon heat loosens as the light moves away from the veranda. Dinner is still some time off. Ajji is in the kitchen, sorting out the last things for the meal; Ajja has taken his newspaper outside. Neither of them assumes I need to be occupied. I can spend a little more time with them, or let the evening be mine.`,
    choices: [
      { label: 'Help Ajji set the table and stay for dinner.', next: 'tuesday-evening-table' },
      { label: 'Join Ajja on the veranda for a quiet conversation.', next: 'tuesday-evening-veranda' },
      { label: 'Take the evening to yourself and settle upstairs.', next: 'tuesday-evening-quiet' }
    ]
  },
  'tuesday-evening-table': {
    speaker: 'Saraswathi',
    background: 'living-room',
    day: 'TUESDAY',
    period: 'EVENING',
    next: 'wednesday-morning',
    text: `I help Ajji carry the plates in and place the water jug near the end of the table. She checks the arrangement once, then leaves it alone. “saaku, chennaagide. Nobody is coming to inspect it.” Ajja comes in with the newspaper folded under his arm and asks whether the table has passed the test. “nimma paper oodi. Dinner will get cold,” she tells him.

We eat without trying to turn the day into a report. Ajji asks whether getting around the places I stopped along the lane felt manageable. I say I am beginning to recognise the turns, though I would still get lost if someone gave me directions too quickly. Ajja says that is how he knows I am learning: I have stopped pretending I remember every road. Ajji asks what I would like to see next, then adds that there is no need to decide tonight. The question is left open while they talk about tomorrow's vegetables and a neighbour who has promised to return a container.

After dinner I carry my plate to the sink. Ajji tells me to leave it; I rinse it anyway. She gives me a look that says she noticed, but does not make a ceremony of it.`
  },
  'tuesday-evening-veranda': {
    speaker: 'Srinivasa',
    background: 'veranda',
    effect: 'breeze',
    day: 'TUESDAY',
    period: 'EVENING',
    next: 'wednesday-morning',
    text: `Ajja shifts his newspaper to one side so I can sit. For a while we watch the lane settle: a gate closes, someone brings a scooter inside, and a child is called back from the road. Nothing happens that needs explaining.

He asks whether staying here feels different from coming for a visit. I tell him that visits have an end date, so there is less to learn. He nods. “When you are here for a few days, you remember the house. When you stay longer, you start noticing how the day fits around it.” He folds the newspaper along its old crease. I ask whether he ever gets tired of the same routine. “Sometimes. That is why I change the tea stall,” he says, entirely serious for a moment before the corner of his mouth gives him away.

Ajji calls from inside to ask whether we are planning to sit there until dinner disappears. Ajja answers that he is keeping an eye on it. We go in before she has to ask twice.`
  },
  'tuesday-evening-quiet': {
    speaker: 'Narration',
    background: 'bedroom',
    effect: 'breeze',
    day: 'TUESDAY',
    period: 'EVENING',
    next: 'wednesday-morning',
    text: `I tell them I am going to take a little time upstairs. Ajji asks me to come down when dinner is ready; Ajja lifts his newspaper in acknowledgement. Neither makes the choice sound like a rejection.

I put away the things I brought back from the shop and straighten the few items still sitting in my bag. The room is quieter now. Through the open window I can see the veranda light come on, and hear the low movement of the house below: a cupboard closing, Ajji speaking to Ajja, the tap running for a moment. I sit for a while without looking for something else to do. When dinner is ready, I go downstairs and join them. The conversation has already moved on to tomorrow's breakfast, and nobody asks me to account for the time I spent upstairs.`
  },
  'wednesday-homecoming': {
    speaker: 'Srinivasa', background: 'living-room', day: 'WEDNESDAY', period: 'NIGHT',
    text: `Dinner is nearly finished when Ajja asks whether I found the green strip behind the houses as quiet as people say. I tell him about the path bending towards the flowering hedge and how the traffic fades behind the trees. Ajji asks whether I enjoyed having somewhere green so close to the houses. I say I did; it was nice to find a place people use without making a big occasion of it. Ajja nods. “adee chennaagide. It's good having somewhere nearby to walk when you need a bit of air.” He asks whether I noticed how people use the path at different times; I say I only saw a little. The conversation moves to the weather, then to whether the back gate needs oiling. Nothing is announced as important, but I find myself listening more carefully than I expected.`,
    autoChoice: 0,
    choices: [
      { label: 'Ask Ajji about the old path she used to walk.', next: 'wednesday-homecoming-memory' },
      { label: 'Offer to oil the back gate tomorrow.', next: 'wednesday-homecoming-gate' }
    ]
  },
  'wednesday-homecoming-memory': {
    speaker: 'Saraswathi', background: 'living-room', day: 'WEDNESDAY', period: 'NIGHT', next: 'thursday-morning',
    text: `Ajji says the path was narrower when she first started walking there. A few houses had not been built, and the trees made the route feel farther from town than it really was. She used to walk with a neighbour after the morning chores, sometimes carrying a small cloth bag in case someone needed something from the market. “We did not call it exercise. We were going somewhere, or coming back.” She remembers the places where the ground used to flood and the tree whose branches made a natural shelter. Some things have changed; some have simply grown older. “You should go again when it rains lightly. The smell is different.” She does not insist that I do it. She just returns to clearing the plates, leaving the suggestion where it can stay until I want it.`
  },
  'wednesday-homecoming-gate': {
    speaker: 'Srinivasa', background: 'veranda', day: 'WEDNESDAY', period: 'NIGHT', next: 'thursday-morning',
    text: `Ajja looks towards the back of the house as if he has forgotten the gate until this moment. “It has been making that sound for a week.” I ask why he has not fixed it. “Because it still opens.” Ajji calls from the kitchen that this is his answer to everything. He says he will bring the oil in the morning, but I can help if I want to. We agree to look at it after breakfast, without turning it into a project. He explains which hinge catches when the weather is damp and how the latch needs to be lifted slightly. I realise he has been noticing the sound every time someone comes through, even if he has not done anything about it. “If we leave it another week, the hinge will start sticking even more,” he says, then adds that this is advice he rarely follows himself.`
  },
  'thursday-homecoming': {
    speaker: 'Saraswathi', background: 'living-room', day: 'THURSDAY', period: 'NIGHT',
    text: `The market bag is on the counter, and Ajji is checking the coffee powder before putting it away. She asks whether I found everything on the list. I tell her the smaller jaggery packet was out of stock, so I bought the next size, and that the shopkeeper pointed me to the next stall for mustard seeds. She checks the coffee powder and says at least that is the right one; Ajja will complain if the filter coffee tastes different. Ajja looks up from the newspaper. “I only complain when it tastes different.” Ajji says he starts complaining before he has tasted it. He folds the paper as though the matter is settled. The conversation drifts to the rain, the market and whether the coriander will last until the weekend. She puts the coffee tin away and asks whether I want to help make dosa batter tomorrow. The question is so ordinary that I answer before thinking about it.`,
    autoChoice: 0,
    choices: [
      { label: 'Ask Ajji to show you how she checks the batter.', next: 'thursday-homecoming-kitchen' },
      { label: 'Ask Ajja what he thinks makes a good neighbour.', next: 'thursday-homecoming-neighbour' }
    ]
  },
  'thursday-homecoming-kitchen': {
    speaker: 'Saraswathi', background: 'living-room', day: 'THURSDAY', period: 'NIGHT', next: 'friday-morning',
    text: `She explains that the batter should be thick enough to hold its shape but loose enough to spread without a fight. I ask whether she measures anything. “anubhavadinda gottaagutte. You learn by doing it.” She tells me that the first time she made it after marriage, she added too much water and tried to fix it by adding more rice flour. The result was heavy enough to qualify as a building material. Ajja, without looking up, says he remembers. “You ate it,” she replies. “I was being supportive.” She laughs and tells me not to use him as a reliable witness. Then she gives me a small container to hold while she finishes the preparation. It is not a lesson with a beginning and an end. It is simply how the kitchen works when someone is willing to stand nearby.`
  },
  'thursday-homecoming-neighbour': {
    speaker: 'Srinivasa', background: 'veranda', day: 'THURSDAY', period: 'NIGHT', next: 'friday-morning',
    text: `Ajja folds the newspaper and thinks about the question. “A good neighbour doesn't have to be available every minute. Sometimes you just need someone to check the house while you're away.” He gives the example of a man who once watched the house during a long trip and refused payment, but accepted a bag of mangoes later. “If they won't take payment, take them some mangoes later. That's enough.” He says that living close to people means learning when to speak, when to offer help and when to leave them alone. I ask whether he has always been good at that. He gives me a look. “No. Your grandmother has corrected me for decades.” From the kitchen, Ajji says she is still working on it. The conversation ends with all three of us laughing, and the newspaper returns to his lap.`
  },
  'saturday-evening-home': {
    speaker: 'Saraswathi', background: 'living-room', day: 'SATURDAY', period: 'EVENING',
    next: 'saturday-evening-home-reflection',
    text: `The house is quieter than the shared corner. Ajji has kept dinner simple, and Ajja washes the last soil from his hands at the back tap. They talk about the plants, tools and rota. I add what I noticed earlier in the week; Ajja and Ajji fill in the morning's details. Ajja says everyone likes planting things on the first day. Remembering to water them next week is the harder part. Ajji asks whether everyone seemed willing to take responsibility. He says nobody promised to do everything, which made the promises more believable. “adu mukhya. People should say what they can actually do.” He says the best part often comes after the work, when people talk. From what they describe, there was plenty. He asks whether the morning made the neighbourhood feel more familiar. I say it seems to have, though I'm still learning where I fit. “That is normal. You don't have to know everyone in one day.”`
  },
  'saturday-evening-home-reflection': {
    speaker: 'Saraswathi', background: 'living-room', day: 'SATURDAY', period: 'EVENING',
    text: `Ajji puts another serving bowl on the table and asks if I remember working in the garden with her. I remember a watering can that was too heavy and someone laughing when I spilled half of it. She says that counts. Ajja asks whether the neighbourhood still feels unfamiliar when people speak as though they have known one another for years. I admit it does. “It looks easy when you see them together now,” he says. I haven't seen all the times they had to get used to one another. Then the neighbours' names come up as Ajja and Ajji remember small moments from the morning. I realise I know only a fraction of what each person brought to it. I still don't know them well, but I understand there is more to learn. He says that's enough learning for one Saturday. He asks me to pass the water, and dinner settles into its slower rhythm.`,
    choices: [
      { label: 'Ask what the family garden used to look like.', next: 'saturday-evening-garden' },
      { label: 'Talk about what each neighbour brought to the gathering.', next: 'saturday-evening-neighbours' }
    ]
  },
  'saturday-evening-garden': {
    speaker: 'Saraswathi', background: 'living-room', day: 'SATURDAY', period: 'EVENING', next: 'sunday-morning',
    text: `Ajji describes a small patch near the old wall where she grew curry leaves, jasmine and a few vegetables. The children used to treat the watering can as a toy until somebody explained that the plants needed a little water, not a flood. Ajja remembers moving a stone border twice because the first version made it difficult to reach the tap. Their memories disagree about who suggested the change. “You did,” Ajji says. “You said the plants should be easy to water.” Ajja says he only agreed after seeing the first arrangement fail. They both look at me as if I might settle the matter. I refuse to take sides. Ajji says that is probably wise. The old patch is smaller now, but a few plants remain. She offers to show me the corner in the morning if I want.`
  },
  'saturday-evening-neighbours': {
    speaker: 'Srinivasa', background: 'living-room', day: 'SATURDAY', period: 'EVENING', next: 'sunday-morning',
    text: `I ask what each of the three neighbours contributed beyond the work itself. Ajja says Ananya kept thinking about how the space would be used after the work was done. Meera noticed what people were doing and asked before taking photographs. Devika made sure the jobs were clear and nobody was quietly assigned more than they had agreed to do. Ajji says those are three useful qualities, though they do not always fit neatly together. She says the neighbourhood needs all three. I ask whether they have known the women for long. They describe small moments rather than giving me a list of biographies: Ananya bringing food to a neighbour after an illness, Meera helping someone recover a lost photograph, Devika reading through a confusing notice before a meeting. None of the stories is dramatic. They are the kinds of things people remember because they made an ordinary day easier.`
  },

};
