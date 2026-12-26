# Chapter 1 Narrative Expansion Tracker

**Status:** In progress  
**Current source:** `src/story/chapter-1.ts`  
**Purpose:** Expand the playable story itself—not inflate the beat count or count mutually exclusive branches as if one player sees all of them.

## Measured progress

The first audit of the original 102-beat implementation found:

- 4,087 words across all beat text.
- Approximately 3,425 words on the longest single route.
- About 23 minutes of reading on that route at 150 words per minute.

After the Monday–Wednesday passes:

- 126 story beats.
- 6,735 words across all beat text.
- Approximately 5,139 words on the longest single route.
- All 126 beats reachable from the opening.

After the Thursday–Sunday pass:

- **142 story beats.**
- **7,947 words across all beat text.**
- **Approximately 6,098 words on the longest single route.**
- **About 41 minutes of reading** on that route at 150 words per minute.
- All 142 beats are reachable from the opening, with every route converging on the Sunday ending.

These are automated estimates. They include narration and choice labels as well as dialogue; they do not include optional inspection text or time spent considering choices. They are not a claim that the chapter is finished or already meets its intended playtime.

## Chapter-length target

Aim for approximately **12,000–16,000 words on a representative first-playthrough route**, with meaningful optional scenes that add further content on replay. At 150 words per minute, that is roughly 80–107 minutes of reading before player pauses, exploration and choice consideration. The intended experience is around 1.5–2.5 hours, but actual playtime must be tested rather than inferred from word count alone.

A short route chosen by declining an activity should still feel complete and substantial. Do not force the player into every optional encounter just to hit a timer.

## Completed pass — Monday arrival and first evening

- Added a fuller unpacking and first afternoon sequence.
- Added a choice to help Ajji in the kitchen or rest while she prepares food.
- Added a longer veranda conversation with Ajja, with different routes for talking about recent life, changes around town, or simply settling in quietly.
- Expanded the neighbourhood conversation, the quiet veranda scene and the family dinner exchanges.
- Preserved the low-key tone: no forced emotional confession, no instant transformation and no exposition dump.

## Completed pass — Tuesday and Wednesday: local rhythm and first neighbour encounters

- Added distinct breakfast branches with Ajji before the first walk through the neighbourhood.
- Expanded the provision-shop exchange with the shopkeeper's family history and everyday observations.
- Added a fuller tea-stall exchange with older regulars whose argument continues independently of Candy.
- Gave Ananya two different introduction tones, depending on the player's response, and a follow-up beat that shows her balancing garden work and family responsibilities.
- Expanded both the green-path and town-square routes with distinct everyday details before they converge on Meera.
- Gave Meera a work-focused introduction, a more substantial photography conversation for curious players, and a separate brief route that respects her deadline.
- Added evening callbacks with the grandparents while preserving the original follow-up scenes.
- Kept the missed-Meera encounter available; skipping her still leads cleanly into the afternoon.

## Completed pass — Thursday through Sunday: work, community and a first-week close

- Expanded the market shopping route with a shopkeeper exchange about the town's daily rhythm and the practicalities of the rainy season.
- Added an optional conversation in which Devika briefly explains her legal consulting work while maintaining her deadline and personal boundaries.
- Added a Friday garden cameo that shows Ananya balancing school pickup, a client call and ordinary neighbourly conversation; it is brief because she has other responsibilities.
- Expanded the Friday noticeboard moment and added practical preparation with Ajji for the next morning.
- Rebuilt Saturday's central sequence as an ensemble scene: Ananya, Meera and Devika discuss planting, photography permissions and the watering rota with one another, not only through Candy.
- Added three player responses to the final shared task: help write the rota, listen to the neighbours, or carry tools. Each rejoins the tea gathering cleanly.
- Extended the optional group-tea conversation so the three neighbours continue discussing the event and its follow-up plans.
- Preserved the quiet Saturday-at-home route for players who decline the gathering.
- Added distinct family and solo scenes on Sunday's lakeside outing before the routes converge. The home route still reaches the complete Sunday close.
- Added regression tests for these Thursday–Sunday branches and raised the narrative-length floor.

## Remaining narrative work

1. **Deepen the representative route:** The longest route is now about 6,100 words, still well below the 12,000–16,000 target. Expand through meaningful character-led scenes, not repeated descriptions or filler.
2. **Strengthen continuity:** Make later scenes reflect whether Candy met Meera, what he chose to do at the gathering, and the tone of his conversations. Use only a small number of relevant callbacks at a time.
3. **Give the neighbours more independent life:** Add selective glimpses of Ananya's family and work, Meera's photography commitments and Devika's professional responsibilities without making every scene a visit from a neighbour.
4. **Review the short routes:** Declining the tea stall, Meera encounter, Saturday event or Sunday outing must remain satisfying and coherent.
5. **Manual pacing review:** Read a representative route end-to-end, calculate both longest and shortest complete routes, then test actual playtime on an Android device.

## Writing and quality rules

- English remains the main reading language; Kannada-English code-switching is frequent and character-specific.
- Do not append parenthetical translations to every Kannada sentence. Use context, response and action to make meaning clear.
- Every major character has a distinct voice, schedule, priorities and relationships outside Candy.
- Ananya's marriage and children remain part of her real life; Meera has work and independent friendships; Devika has professional commitments and personal boundaries.
- No instant intimacy, forced romance, repetitive compliments or relationship-score grinding.
- Give scenes room to breathe, but cut any line that only repeats information.
- Choices should change tone, information, memories or later callbacks when appropriate. Not every choice needs a numerical relationship effect.
- Optional scenes must be worthwhile, and skipping them must not punish the player.
- Keep the story first-person and the setting grounded in contemporary coastal Karnataka.

## Automated guardrails

The story test suite validates route destinations, reachability, loop-free endings, relationship effects, character presentation metadata, exploration interactions, Kannada-English coverage, key Thursday–Sunday branch continuity and a growing minimum narrative length.

The current length test is an early floor, not the final acceptance target. Before calling Chapter 1 complete, calculate the longest and shortest complete routes, review a representative route manually, and test the chapter on a device for actual pacing.


## Completed pass — Meaningful Saturday-to-Sunday continuity

- Added named persistent flags for the six distinct Saturday contributions.
- Sunday evening now offers a specific callback only when the player made the matching contribution. These are optional conversational choices, not automatic recaps.
- Added six distinct Saturday contribution outcomes across the community task and its follow-up. The watering rota, listening and equipment routes each have a distinct relationship effect and a matching Sunday conversation.
- Each contribution has one corresponding Sunday callback; duplicate alternatives for the same flag were removed so the evening conversation stays clear and does not offer two versions of the same follow-up.
- Sunday callbacks are shown only when the player made the corresponding contribution; the ordinary Sunday responses remain available to every player.
- Existing saves remain compatible because the new flags are additive; older saves simply see the Sunday choices available to them.
- Added regression coverage for the contribution effects, saved flags, relationship gates and exact flag-to-scene destinations.

- Follow-up verification: the first CI attempt exposed an over-escaped test regex (the game logic and 14 other tests passed); the assertion has been simplified to exact source-string checks and committed for a fresh full run.


## Completed pass — Saturday at home becomes a full alternative route

- Replaced the single short stay-home beat with three distinct morning choices: help Ajji prepare a snack tin, help Ajja check and repair borrowed garden tools, or spend the morning quietly on the veranda.
- Added a return-home conversation with three follow-up tones: ask about the practical work, hear about the neighbours who came, or simply share tea while the grandparents talk.
- The home route remains self-contained and rejoins the existing Saturday ending. It does not pretend Candy attended the gathering, and it does not punish the player for opting out.
- Added route tests for all six branch destinations and their convergence.
- Kept the social-event route unchanged. The new material is additive and uses the existing dialogue, save and choice systems.

- Verification note: the first CI run caught one outdated regression assertion that still expected the old direct home-route transition. The test now validates the new three-way branch and convergence instead; the story data itself passed the new branch tests.


## Scope correction — Chapter One is the original seven-day arc

- Chapter One remains Monday through Sunday, as defined in the game design foundation.
- The playable week-two extension was premature and has been removed from the active Chapter One route. Its commits remain in repository history; those scenes are not part of the current playable chapter.
- Chapter Two will be planned and written separately after Chapter One is complete and reviewed.
- Chapter One is grouped into three acts: **Act I — Arrival (Monday)**, **Act II — Familiar Faces (Tuesday–Thursday)** and **Act III — A Place in the Neighbourhood (Friday–Sunday)**.
- Current priority is completion, coherence and essential interaction systems—not extending the calendar or polishing already-working details.


## Completed pass — Wednesday: Meera's photography conversation gains three distinct routes

- Expanded the optional photography conversation beyond a single explanatory exchange.
- Added a client-work route about translating a commercial brief into photographs that still feel like a real local place.
- Added an artistic route about noticing overlooked everyday details and photographing people without turning them into props.
- Added a boundary-respecting route where Candy lets Meera return to her deadline; it remains a complete interaction rather than a failed conversation.
- Each route rejoins the existing introduction close, so the chapter's pacing and later Saturday callback remain intact.
- Added restrained, distinct relationship effects and a persistent memory for the client-work conversation; no branch forces intimacy or makes Meera's work secondary to Candy.
- Added regression coverage for the three routes, their destinations, content depth and relationship effects.
- Verification: GitHub Actions run [51770384508](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51770384508) completed successfully: **40 tests passed**, TypeScript/build checks passed, and the production build completed.


## Long-form campaign planning — 26 December 2026

A new production proposal is under review in [PR #41 — Plan the long-form Neighbours narrative campaign](https://github.com/candy222006/the-neighbours-remaster/pull/41), in `docs/LONGFORM-NARRATIVE-CAMPAIGN.md`. It establishes a multi-chapter direction beyond the existing seven-day Chapter One, a two-week Chapter Two concept, independent ensemble trajectories, cross-character continuity rules, honest playtime accounting and production gates. This is a proposal only; no new chapter is playable and no new canon is locked.

### Measurement reconciliation required

This tracker still contains the earlier 142-beat / 7,947-total-word / 6,098-longest-route snapshot. The current Chapter One script separately reports approximately 23,170 authored words across branches and a 12,144-word longest route. These figures conflict and must not be blended or selectively quoted. The script's figures are the newer stated snapshot, but both need to be reproduced from the current executable scene graph and route-analysis tests before either is treated as verified. Preserve the older figures as historical context; replace the current headline metrics only after a fresh reproducible audit.

### Next work

1. Recalculate Chapter One route counts from current source and reconcile this tracker with the script's measurement note.
2. Review and reconcile open PR #26 (Ananya's six-room home) against current main; do not assume it is merged or safe to merge without inspecting the full diff and CI.
3. Complete the outstanding clean-save and migrated-save manual checks for Lakshmi/Nandini calls.
4. Write Chapter Two as a separate script and implementation plan after the above gates; do not extend Chapter One's seven-day route.

## Reproducible source audit — 26 December 2026

The new route-measurement test in PR #41 runs against the current `src/story/chapter-1.ts` graph and passed in GitHub Actions run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704).

- **258 story beats**
- **23,302 words across all branches**, counting beat text, all choice labels and all choice responses
- **5,486 words on the shortest complete route**
- **10,283 words on the longest complete route**
- **42,488,519,175,438,336,000 complete graph routes**, calculated using exact integer arithmetic

The route figures count only the executable story graph and the stated text fields. They exclude exploration copy, UI time, travel, time spent choosing and any optional interactions outside the chapter graph. The route count is a mathematical graph count, not a realistic number of distinct player experiences.

This reproducible measurement supersedes the older 142-beat / 7,947-word / 6,098-longest-route snapshot above. It also does not reproduce the previous screenplay note's approximate 12,144-word longest route; that older estimate is retained as historical context, not a current verified figure. The current route test is the source for future comparisons unless its counting definition changes.

At 150 words per minute, the longest route is about 69 minutes of reading and the shortest about 37 minutes. This is not a measured playtime. A real playthrough still needs to be timed, and Chapter One remains a first-week opening rather than the whole game.


## Chapter One focus reset — 26 December 2026

The user has asked to complete and polish Chapter One before moving to Chapter Two. Keep the seven-day boundary intact.

### Current reproducible route audit
The audit added in PR #41 is now merged into main. It measures the executable `src/story/chapter-1.ts` graph by counting beat text, all choice labels and all choice responses, and following `next` and choice destinations.

- **258 story beats**
- **23,302 words across all branches**
- **5,486 words on the shortest complete route**
- **10,283 words on the longest complete route**

These are not measured playtime. The existing 12,000–16,000-word representative-route target is not yet demonstrated by these measurements. Do not inflate the story to satisfy a target without first reading a representative route and identifying where more material would improve character, pacing or consequence.

### Current editorial pass
Draft PR [#42 — Polish Chapter One Kannada-English dialogue](https://github.com/candy222006/the-neighbours-remaster/pull/42) removes 35 of 51 routine parenthetical English translations and retains 16 for choice clarity or practical information. This aligns the screenplay more closely with the voice guide, which asks for natural Kannada-English dialogue and context-led comprehension. CI passed in run [51906172355](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51906172355), including story/relationship validation, TypeScript and production build. Native Kannada fluency review remains separate.

### Next narrative review
1. Complete the current dialogue edit and CI review.
2. Read one representative route end-to-end and one meaningful alternate route.
3. Review every day for distinct character voices, natural pacing, route continuity, optional-scene value and callbacks that only reference events the player actually experienced.
4. Record real playthrough duration and issues only after a clean-save browser/device playtest.
5. Expand only scenes where the review identifies a specific character or story need. Chapter Two remains out of scope until Chapter One is accepted.


### Post-edit measurement

After the Chapter One dialogue pass in PR #42, the same source-derived route audit reports 258 beats, 22,950 words across all branches, a 5,332-word shortest route and a 10,094-word longest route. The 352-word reduction is explanatory parenthetical text removed from the screenplay; no scene or choice route was deleted. These are reading-content measures, not playtime.
