# Chapter 1 Narrative Expansion Tracker

**Status:** In progress  
**Current source:** `src/story/chapter-1.ts`  
**Purpose:** Expand the playable story itself—not inflate the beat count or count mutually exclusive branches as if one player sees all of them.

## Latest reproducible source audit — 27 December 2026 (Sunday callback hub)

The existing route-metrics regression test in `tests/story.test.mjs` measures the declared Chapter One transition graph. Exact-head CI [#52005138396](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52005138396) passed all 334 tests, story/relationship validation, TypeScript checking and the production build on the refreshed callback-hub audit.

- **264 story beats**, all 264 reachable from `arrival` through declared transitions.
- **23,654 all-branch words**, counting beat text, every choice label and every choice response.
- **5,415 words on the shortest declared path** and **12,923 on the longest declared path**, counting beat text plus the selected choice label/response along that path.
- **110,917,061,754,494,913,147,486,416,928,768 declared graph paths**, calculated with exact integer arithmetic.
- The Sunday veranda hub now supports **17 one-shot optional callbacks**. The player can explore multiple callbacks, each disappears after selection, and the three chapter-closing choices remain available throughout.

**Important metric limitation:** these are structural graph metrics, not a simulation of every selectable player route. The test respects `requiresNotFlag` so one-shot callbacks cannot loop forever, but it deliberately does not resolve positive `requiresFlag` eligibility. The longest declared path and graph-path count can therefore include combinations that are mutually exclusive or unavailable in a particular playthrough. Treat 12,923 as a theoretical upper bound, not a normal-route length or a playtime claim. The separate missed-encounter tests verify that contextual callbacks are reachable after their required flags are earned.

At 150 words per minute, the shortest declared path is about 36 minutes of reading and the theoretical longest path about 86 minutes. Neither is measured gameplay time. These metrics exclude optional inspection copy, exploration, travel, everyday activities, time spent considering choices and the later free-roam game.

**Separate conservative floor:** the legacy floor test uses Unicode tokenisation for scene text and counts every visible choice label at each visited beat. It logged 23,266 scene-text tokens and a 17,856-word path floor. This is a different diagnostic definition, not a competing route metric.

Earlier 142-beat/7,947-word, 258-beat/23,302-word, and 263-beat/23,433-word snapshots, along with the screenplay's approximate 12,144-word estimate, are historical only. The current source/test definitions above govern future comparisons.

This audit and callback fix do **not** complete the line-by-line dialogue, knowledge-ownership, character-voice, Kannada-English or optional-scene pacing review, and they do not prove the intended 1.5–2.5-hour player experience. A real timed playthrough remains unclaimed and is reserved for the completed Android build.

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

### Historical measurement notes

Earlier snapshots (142 beats / 7,947 words / 6,098 longest-route words; 258 beats / 23,302 words / 10,283 longest-route words; and the screenplay's approximate 12,144-word estimate) are retained below for provenance only. They use older source states or counting definitions and must not be quoted as current metrics.

### Next work

1. Continue the seven-day line-by-line continuity and knowledge-ownership audit against current runtime.
2. Review the open draft PR #1 only for safe environment-document material; do not treat its asset inspections or character-art notes as current approval while the upload hold is active.
3. Complete the outstanding clean-save and migrated-save manual checks for Lakshmi/Nandini calls.
4. Keep Chapter Two separate from Chapter One's seven-day route and expand it against the approved 5–6-hour story-only acceptance target.

## Reproducible source audit — 26 December 2026

The new route-measurement test in PR #41 runs against the current `src/story/chapter-1.ts` graph and passed in GitHub Actions run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704).

- **258 story beats**
- **23,302 words across all branches**, counting beat text, all choice labels and all choice responses
- **5,486 words on the shortest complete route**
- **10,283 words on the longest complete route**
- **42,488,519,175,438,336,000 complete graph routes**, calculated using exact integer arithmetic

The route figures count only the executable story graph and the stated text fields. They exclude exploration copy, UI time, travel, time spent choosing and any optional interactions outside the chapter graph. The route count is a mathematical graph count, not a realistic number of distinct player experiences.

This 26 December 2026 measurement (258 beats / 23,302 all-branch words / 5,486 shortest / 10,283 longest) was superseded by the 27 December 2026 audit at the top of this tracker. The 142-beat snapshot and approximate 12,144-word screenplay estimate are also historical. The current route test is the source for future comparisons unless its counting definition changes.

At 150 words per minute, the current longest measured route is about 72 minutes of reading and the shortest about 36 minutes, before pauses or exploration. This is not a measured playtime. A real playthrough still needs to be timed, and Chapter One remains a first-week opening rather than the whole game.
