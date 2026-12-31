# Chapter One deferred callback reserve

**Status:** Authoring reserve only. None of the scene nodes in this document are reachable in the current Chapter One runtime.

## Why these scenes are preserved here

The updated master plan says the Sunday veranda conversation should surface only a small number of the most relevant callbacks, rather than asking the player to browse every remembered detail. It also identifies four non-task follow-ups that had been mixed into the Saturday task selector. The current runtime therefore keeps three actual Saturday tasks, a single general Saturday-community callback, three general neighbour callbacks and the two earned grandparents' house-memory callbacks.

The detailed material below is retained for later ordinary interactions, Chapter Two continuity or the People journal. Do not restore these as a 17-option Sunday menu or as additional Saturday task choices without a deliberate narrative review.

## Removed Saturday follow-ups

These four options were not tasks. They were removed from `saturday-task-choice` and preserved for later use:

- Meera photograph follow-up — required `asked-meera-about-photography`.
- Devika folder/rain follow-up — required `returned-devika-folder`.
- Ananya re-greeting — required `met-ananya`.
- Tea-stall regulars recognising Ajja — required `visited-tea-stall`.

### Original seven-option task selector (reference snapshot)

```ts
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
  }
```

## Deferred Sunday callbacks

The following twelve detailed callbacks were removed from the Sunday veranda menu. Their original nodes are preserved verbatim below, including the prose and scene metadata.

### `saturday-meera-callback` — Saturday follow-up removed from the task selector

```ts
  'saturday-meera-callback': {
    speaker: 'Meera', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-meera',
    text: '“You asked about that photograph on Wednesday, right?” Meera unlocks her phone and shows me the finished frame. The rain marks are still visible on the leaves, but the light has shifted since then. “Client liked this one. Said it felt like an actual place instead of a brochure.” She pockets the phone and nods towards the camera in her hand. “Today I’m documenting what changes when people actually do something here. Want to help me get the before-and-after shots?”'
  }
```

### `saturday-devika-callback` — Saturday follow-up removed from the task selector

```ts
  'saturday-devika-callback': {
    speaker: 'Devika', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-devika',
    text: '“You were the one who picked up my folder in the market.” Devika checks the papers clipped to her board. “Everything survived, thankfully. I have learned to close that tote properly.” Her tone is dry, but the small smile is genuine. She points to the sign-up sheets. “Since you have already rescued one set of papers, would you mind helping me keep these in order?”'
  }
```

### `saturday-ananya-callback` — Saturday follow-up removed from the task selector

```ts
  'saturday-ananya-callback': {
    speaker: 'Ananya', background: 'town-square', day: 'SATURDAY', period: 'MORNING',
    next: 'saturday-ananya',
    text: '“Candy, hello again. Settling in a little better?” Ananya is sorting a tray of small labels beside the saplings. She remembers that I am staying with Srinivasa and Saraswathi, but does not pretend we know each other well. “We’re trying to match each plant to the right corner. If you don’t mind helping, I could use another pair of eyes.”'
  }
```

### `saturday-tea-stall-callback` — Saturday follow-up removed from the task selector

```ts
  'saturday-tea-stall-callback': {
    speaker: 'Tea-stall owner',
    background: 'town-square',
    day: 'SATURDAY',
    period: 'MORNING',
    next: 'saturday-team',
    text: '“ayyo, Srinivasa avara mommaga!” The tea-stall owner calls from beside the flask table, recognising me from Tuesday. “You stopped by with Saraswathi’s shopping list, remember? I hope you found everything.” One of the regulars leans over to ask whether Ajja still reads the newspaper from cover to cover. I tell them he does. “hagadre avarige helu, next time tea namminda,” the owner says. He has brought a flask for the volunteers and is already pouring small paper cups. The little exchange makes the gathering feel less like a room full of strangers and more like the same neighbourhood seen from another corner. “hogu, kelasa maadu. Tea mugida mele innondu sigutte,” he adds, waving me towards the saplings.'
  }
```

### `sunday-ananya-work-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-ananya-work-callback': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'howdu, adannee heeltiddalu. The family agreed to keep the old floor and change only what needed changing. She was pleased about that. Apparently the grandmother had been worried they would remove it without asking her. Ajja folds the corner of his newspaper. “ondu mane andre goode matra alla. People have their habits.” He says Ananya understands that part of the work. I remember the way she spoke about the shelves and the washing machine—not as a design problem, but as a family trying to fit their lives into one room.'
  }
```

### `sunday-rota-devika` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-rota-devika': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'avalige adu ishta aaytu. Devika sent a message to the residents’ group after she got home, just to make sure everyone had the same version of the rota. Ajji says Devika is careful with shared responsibilities because she knows how quickly a small misunderstanding can become somebody else’s extra work. “You made that part easier for her.”'
  }
```

### `sunday-listened-ananya` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-listened-ananya': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'ananya ellara maatannuu keeltaale, but she does not always get the chance to step back and let somebody else take the lead. He says she seemed pleased that the group reached its own decision. “Sometimes helping is not adding another idea. It is giving the others enough room to finish theirs.”'
  }
```

### `sunday-tools-meera` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-tools-meera': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Meera came by after lunch to return the spare cloth she had used to wrap the camera bag. Apparently the seedling tray was heavier than she expected to carry with the bag tucked under one arm, and she has decided that next time she will bring a proper shoulder strap. Ajji laughs. “avalu photo tegedare ellavu interesting agutte. Even carrying an empty tray, it seems.”'
  }
```

### `sunday-callback-ananya` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-callback-ananya': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'ananya jote sasigalannu jodisidiyalla? She mentioned that the labels finally stayed in the right order. Ajja says the useful part was that nobody had to redo the work. It sounds like a small thing, but the lane will see those plants every day.'
  }
```

### `sunday-callback-meera` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-callback-meera': {
    speaker: 'Srinivasa', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Meera got her photographs, then? Good. She has been talking about taking a proper before-and-after picture for weeks. He asks whether she managed to keep the camera away from the soil this time.'
  }
```

### `sunday-callback-devika` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-callback-devika': {
    speaker: 'Saraswathi', background: 'veranda', day: 'SUNDAY', period: 'EVENING', next: 'sunday-evening-followup',
    text: 'Devika likes things organised, alva? Ajja says two houses might still have been assigned the same plants if she had not checked the sign-up sheet. He sounds amused, but there is real appreciation in it.'
  }
```

### `sunday-ananya-routine-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-ananya-routine-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `“Ananya does find time for the garden,” Ajji says. “Not every day. Some days she comes out for five minutes and spends four of them answering a phone call.” I tell her Ananya said she likes having something outside that does not care about client feedback. Ajji laughs. “That sounds like her. She likes things that grow at their own pace. The children are less patient.” She tells me that Ananya used to bring home small plants even when she had no place to put them. “She has a garden now, but she still asks me to keep a pot aside for her.” Ajji looks towards the lane. “I keep telling her to finish the pots she already has. She says she will, and then brings home another one.”`
  }
```

### `sunday-ananya-design-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-ananya-design-callback': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I tell Ajja that Ananya spoke about designing homes around how people actually live in them. He nods. “That is a good way to work. A house can look beautiful and still make ordinary things difficult.” He remembers an older couple who asked her to help with a kitchen. They wanted to keep the old floor and move only what was necessary. “She listened to them. That is why they trusted her.” He folds the newspaper on his lap. “A person who listens before changing things is useful in any neighbourhood.”`
  }
```

### `sunday-meera-photo-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-meera-photo-callback': {
    speaker: 'Srinivasa',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I mention the photograph Meera showed me: a wall after rain, with a small patch of sunlight near the bottom. Ajja smiles. “She notices things like that. I have seen her stop in the middle of the road because the light was falling on a broken pot.” He says she has always been more interested in ordinary details than in taking posed pictures of people. “It is a good habit, if you remember to look where you are walking.” He glances towards the gate. “She will probably photograph that old hinge one day and tell us it has character.”`
  }
```

### `sunday-meera-walk-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-meera-walk-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `“Meera likes the green path,” Ajji says. “She goes there when she needs to think. Sometimes she comes back with photographs. Sometimes she comes back with nothing and says the walk was enough.” I tell her that Meera said she does not want every walk to become work. Ajji nods. “That's sensible. Let the walk be a walk sometimes. You don't have to bring back a photograph every time.” She asks whether I liked the path. I say I did. “Then go again. You do not need a reason every time.”`
  }
```

### `sunday-devika-boundary-callback` — Sunday detailed callback deferred from the veranda menu

```ts
  'sunday-devika-boundary-callback': {
    speaker: 'Saraswathi',
    background: 'veranda',
    day: 'SUNDAY',
    period: 'EVENING',
    next: 'sunday-evening-followup',
    text: `I mention that Devika spoke about protecting the line between work and private time. Ajji nods as if that is something she already knows. “She is careful with her time. People sometimes mistake that for being distant, but she is not rude. She simply does not promise what she cannot give.” Ajji says Devika has helped the residents with practical matters because she understands how to explain things clearly. “If she says she is busy, believe her. If she says she will come, she will.” The radio changes songs. Ajji reaches for her cup and leaves the subject there.`
  }
```

## Original Sunday callback menu (reference snapshot)

The prior menu is retained here to preserve its exact labels and gating/one-shot conditions for future reuse. The current runtime intentionally uses a smaller six-callback hub instead.

```ts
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
```

## Current Chapter One callback structure

The live Sunday hub contains:
1. Ananya's general neighbour callback, available only after `met-ananya`.
2. Meera's general neighbour callback, available only after `met-meera`.
3. Devika's general neighbour callback, available only after `met-devika`.
4. One general Saturday-community callback, available only after `attended-saturday-gathering`.
5. Ajja's house-memory callback, available only after `asked-ajjas-house-memory`.
6. Ajji's guest-room callback, available only after `asked-ajjis-house-changes`.

Each callback is one-shot and returns to `sunday-evening-followup`. The three closing responses remain available independently of callback eligibility.
