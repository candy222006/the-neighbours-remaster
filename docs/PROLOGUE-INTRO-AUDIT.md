# Prologue and Opening Audit — THE NEIGHBOURS

**Date:** 27 December 2026  
**Status:** Structural review complete; P01–P03 screenplay written and P04 handed off to existing M01 in `docs/CHAPTER-1-SCRIPT.md` on 28 December 2026. Runtime unchanged. Dialogue polish and final Kannada proofreading deliberately deferred.  
**Source reviewed:** `src/story/chapter-1.ts`, `docs/CHAPTER-1-SCRIPT.md`, `docs/GAME-DESIGN.md`, `docs/WORLD-BIBLE.md`, `docs/CHARACTER-BIBLE.md`, and `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`.  
**Runtime changes:** None.

## Finding

The current playable Chapter One has no separate prologue. It begins directly with the `arrival` beat: a car turns into a residential lane, Candy notices the road, then sees the grandparents' house. The next beats move through the gate, a welcome from Ajji, a brief exchange with Ajja about the journey, and the guest room.

The sequence establishes place and family warmth, but it does **not** establish:
- why Candy is coming now;
- why this is an extended stay rather than one of his usual short visits;
- what Candy and his family agreed the stay would be;
- what Candy hopes to get from being there, beyond simply arriving.

The first interactive exchanges also spend early choice slots on low-information tone variations:
- greeting Ajji warmly or teasing her about worrying;
- answering Ajja with either a generic road or traffic observation;
- choosing coffee before unpacking or unpacking before coffee.

Those options are not inherently unusable, but in combination they make the opening feel interchangeable. They do not yet let the player define a meaningful part of Candy's situation or establish the relationships through specific shared history.

The first afternoon later contains useful domestic texture and optional family-memory conversations. The problem is not a lack of descriptive writing; it is that the story starts before it has given the player a clear reason to care about this particular arrival.

## Canon-safe story foundation

The existing design canon establishes that:
- Candy is 20, male, and from a wealthy/comfortable family with good family relationships.
- The grandparents' home is an existing paternal family property; Candy does not own it.
- Candy has visited occasionally, usually once or twice a year, mostly during childhood.
- He knows his grandparents but is not deeply familiar with their current routines or the neighbourhood's present social life.
- The story must not rely on poverty, family breakdown, abuse, being sent away, or an escape-from-home premise.

**Recommended motivation (proposal, not locked canon):** this time, the grandparents invite Candy to stay for a genuinely extended stretch rather than another brief visit. Candy accepts willingly. He has not had much chance to spend ordinary, unhurried time with them as an adult, and he is curious about the place beyond the short visits he remembers. His family supports the arrangement. There is no emergency or ultimatum behind it.

This is deliberately a modest but concrete reason. It gives the stay a human beginning without imposing a career, education, romance, medical crisis, family conflict, or fixed personality on the player. The player's own reason for welcoming the opportunity can be expressed through a small number of meaningful choices.

## Proposed opening structure

### Prologue — Before the journey
A short playable scene before the existing road arrival:
1. Establish that the longer stay was discussed and agreed in advance, not improvised at the gate.
2. Show one specific interaction with immediate family that conveys familiarity and support. Use a call/message or an in-person exchange only if the current cast/presentation can support it cleanly.
3. Let the player choose what most appeals to Candy about the stay: time with the grandparents, getting to know the neighbourhood as it is now, or having a different everyday rhythm for a while. These are different motivations, not three generic tones. Record only the distinctions that later scenes can naturally acknowledge.
4. Establish the practical expectation that Candy is staying for weeks, with the arrangement flexible and family contact continuing normally.

### Arrival — The road and the house
Retain the sensory arrival, but give it a specific emotional frame:
- Contrast childhood visits with arriving as an adult who will actually live the household routine.
- Include one remembered detail that is genuinely specific to the grandparents' home, alongside one changed detail that signals time has passed.
- Do not narrate a full biography or explain the whole neighbourhood before the player can encounter it.

### First meeting — Ajji and Ajja
Rebuild the opening exchanges around established family familiarity:
- Ajji should react to something concrete about Candy's arrival or preparation, not deliver a generic welcome line.
- Ajja's first exchange should reveal his particular humour and relationship with Candy, not ask a question whose two answers both amount to "the traffic was fine."
- The first choices should reveal what Candy notices, remembers, or wants to ask; each option should lead to a distinct response or remembered detail where appropriate.
- Keep Kannada-English code-switching natural and specific to the speaker. Do not add Kannada merely to decorate otherwise generic dialogue.

### Settling in — The house becomes lived-in
Preserve the room, kitchen, coffee and veranda material, but make it build on the prologue:
- The prepared room can show the grandparents anticipated a longer stay, not just a one-night guest visit.
- Let a household routine or small practical adjustment demonstrate that Candy is joining an existing life rather than being hosted in a static guest room.
- Use the first afternoon to introduce the grandparents as people with their own current habits and opinions, not as tour guides.

## Choice-design standard for the opening

Every early choice should do at least one of these:
- reveal a specific memory or motivation;
- change the conversational subject in a way that matters;
- show a distinct aspect of an established relationship;
- create a callback that can be paid off later.

Avoid pairs where the only difference is "friendly" versus "teasing" while both responses lead to the same generic exchange. Avoid choices that ask the player to select a synonym for an answer already implied by the narration.

Not every choice needs a relationship-score effect. A remembered detail, a different response, or a change in what Candy learns is enough.

## Consolidation order

1. **Complete:** the prologue structure and first-draft P01–P03 screenplay are now in the Chapter One master script; P04 transitions to existing M01.
2. Resolve any timeline and character-knowledge implications against the Chapter Two–Seven drafts.
3. Only after the chapter stories are stitched together, perform the full dialogue voice pass: natural speech, distinct character cadence, specific subtext, Kannada-English accuracy, less exposition, and removal of repetitive AI-sounding phrasing.
4. Reconcile the accepted opening with runtime scene keys, flags, schedule/progression rules, save compatibility and tests before implementation.
5. Do not claim the new prologue is playable until runtime implementation and verification are complete.

## Explicitly deferred

- Line-by-line dialogue polish.
- Final Kannada proofreading.
- New character art, portrait expressions, backgrounds, cinematic staging or audio.
- Runtime implementation and route tests.

The immediate result of this audit is a clear opening problem and a canon-safe structural direction. It is not a rewritten or playable prologue.


## Drafting progress — 27 December 2026

A structural prologue sequence (P01–P04) is now included in the Chapter One screenplay before Monday's existing arrival material. It establishes the agreed longer stay, Candy's willing choice, family support, and a motivation choice that can be paid off later without locking his personality. The arrival redesign notes now give Ajji and Ajja distinct dramatic jobs and identify low-information choices to replace during the later dialogue pass. This remains screenplay planning only; the runtime opening is unchanged.


## Screenplay draft completed — 28 December 2026

The Chapter One master screenplay now contains a drafted P01–P04 prologue before the road arrival. It establishes that the grandparents invited Candy to stay for several weeks, that he accepted willingly, and that his immediate family supports the arrangement. P02 gives one motivation lens—unhurried time with grandparents, curiosity about the present-day neighbourhood, or a different everyday rhythm. This is not a fifth central story choice, route gate or personality diagnosis; it is a small memory callback only.

The Monday M01–M05 screenplay has also been revised. The arrival now carries the extended-stay context; Ajja and Ajji greet Candy with specific family familiarity; the guest room is prepared for a longer stay; the veranda exchange introduces one changed detail about the neighbourhood; and dinner mentions Saturday's resident activity without asking Candy to commit. The former low-information arrival/greeting/coffee/town-question menus have been removed from the screenplay. The four central Chapter One choices remain unchanged.

**Boundary:** screenplay only. The executable runtime still starts at `arrival`; no runtime scene key, flag, save state, schedule or test was changed. The proposed `stay_motivation` is a screenplay memory placeholder, not an implemented runtime flag. Dialogue polish and Kannada proofreading remain deferred until campaign stitching is complete.


## Motivation callback audit — 28 December 2026

P02's `stay_motivation` is acknowledged once at the gate in M02 through one short, speaker-appropriate response from Ajja or Ajji. The Sunday U04 reflection and U05 closing image do not assume or repeat the selected motivation; they remain valid for all three paths. Chapters Two–Seven contain no `stay_motivation` dependency. The choice is therefore a framing memory, not a hidden prerequisite, personality label or route branch. Do not add further callbacks unless a later scene gains a genuinely new consequence from one of the motivations.

The revised P04 ends before the residential-lane turn, which is then shown once in M01. The first-week four-choice contract is unchanged. The screenplay is still not runtime content.


## Drafting result — 28 December 2026

The prologue now has actual first-draft screenplay text in the Chapter One master script:

- **P01 — The plan is real:** establishes that Ajja and Ajji invited Candy to stay for a few weeks, that he accepted willingly, and that they want him present rather than needing him to provide care or solve a problem. One motivation choice asks what he is looking forward to most: unhurried time with his grandparents, getting to know the neighbourhood as it is now, or experiencing a different everyday rhythm. No crisis, escape, poverty, illness, career/education break or romantic premise is introduced.
- **P02 — Family shorthand:** Amma and Nandini support the plan through an ordinary family exchange. No additional player menu or permission scene is used.
- **P03 — Leaving:** the departure is calm and chosen, with no extra choice or forced goodbye.
- **P04 — The road:** is the handoff into existing M01, not a separate menu or repeated arrival scene.

The motivation choice is now central story choice #1 in the four-choice Chapter One target. Friday/Saturday participation remains an explicit opt-in activity/social decision, not a fifth major dialogue choice. M02 at the gate and U04 at the first-week close have short motivation callbacks; neither changes the route or relationship scores.

**Runtime boundary:** src/story/chapter-1.ts remains unchanged and still begins at arrival. The screenplay's stay_motivation marker is not a runtime flag. No runtime scene keys, flags, save data, progression or tests were changed. The prologue is not yet playable. Dialogue polish and Kannada proofreading remain deferred until the campaign stories are stitched.
