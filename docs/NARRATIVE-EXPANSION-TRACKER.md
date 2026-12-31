# Chapter 1 Narrative Expansion Tracker

**Status:** In progress  
**Current source:** `src/story/chapter-1.ts`  
**Purpose:** Expand the playable story itself—not inflate the beat count or count mutually exclusive branches as if one player sees all of them.

## Historical source audit — 28 December 2026 (before callback/menu consolidation)

The new-game entry now begins with a short Monday-morning family-home prologue before the existing town-arrival beat. One player-facing choice records why Candy is looking forward to the longer stay: unhurried time with Ajja and Ajji, seeing the neighbourhood as it is now, or experiencing a different everyday rhythm. The three branches converge before the existing arrival scene and cutscene. Existing saves already at `arrival` are not reset or replayed through the prologue.

The selected motivation is stored as exactly one of:
- `stay-motivation-grandparents`
- `stay-motivation-neighbourhood`
- `stay-motivation-rhythm`

Chapter Two's C2-57 family-call screenplay uses only the recorded flag for one short callback. Legacy saves without the flag omit it. This is a memory lens, not a personality diagnosis, relationship score or route gate.

The reproducible Chapter One graph audit on the prologue-integrated code reports:
- **274 story beats**, all reachable from `prologue` through declared transitions in that earlier source snapshot.
- **24,752 all-branch words**, **5,993 shortest-path words**, **13,576 longest-path words** and the recorded graph-path count were produced by the earlier metric implementation. These values are historical and must not be quoted as current after the 29 December callback consolidation.

The earlier route test did not fully simulate positive requiresFlag eligibility. Its route figures were theoretical structural bounds, not verified player routes. Exact-head Verify run **#52192737392** passed on code head `0ede61bcd3765211e8fc9204d847f54a345e789b`; that run predates the current callback/menu changes.


## Current source audit — 29 December 2026 (callback/menu consolidation)

- **262 story beats** are present in the current Chapter One source. The latest editorial pass consolidates the repeated Wednesday bakery conversation into one shared beat after the Meera-specific and route-neutral evening branches. The quiet Saturday garden-memory scene no longer promises a Sunday morning tour that the runtime does not offer. The attended Saturday rota now clearly shows Ananya correcting a mistaken Tuesday entry to Wednesday, consistent with her earlier availability.
- An independent source-only scan found all 262 beats reachable from the prologue, no missing next/choice destinations, no backward day/period transitions, zero Kannada Unicode characters, no temporary autoChoice metadata, and no exact repeated long sentences after the Wednesday consolidation. These are static checks, not a manual playthrough or CI result.
- **Cross-chapter family continuity:** Nandini's Friday course call now keeps her at the interest/decision stage rather than claiming she has enrolled or attended a first session. This matches C2-57, where she is still exploring ideas and has not enrolled.
- **Friday sibling-call continuity:** Arjun's two closing responses now lead to distinct follow-ups: one answers Candy's update about settling in, the other answers Candy's question about Arjun's busy week. Both return cleanly to Saturday morning.
- **Chapter boundary:** the Sunday-night closing narration now makes clear that the week has ended but Candy's extended stay continues; it no longer reads as if he is leaving the town.
- **Shortest-route read-through:** the 89-beat, 5,978-word shortest flag-valid route was read in sequence. It declines the tea stall, misses Meera's first encounter, stays home on Saturday and takes a quiet Sunday. The pass caught four continuity mismatches (Ananya's name exchange, the unvisited Wednesday square, the Friday Appa reply and the week/stay boundary); each has been corrected and regression coverage added. A final re-read after those local edits remains due.
- The Saturday task selector has **three actual tasks**. The Sunday veranda hub has **six earned one-shot callbacks** plus its three independent closing responses.
- Four non-task Saturday follow-ups and twelve detailed Sunday callbacks are preserved in docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md for later ordinary interactions or the People journal.
- A fresh independent route calculation follows player-visible choices, positive/negative story-flag gates, entry flags, choice effects and the renderer's next-beat fallback. It counts **23,618 words across all visible branches**, **5,978 words on the shortest flag-valid path**, **12,043 words on the longest flag-valid path**, and **27,261,005,131,377,819,648,000** complete flag-valid graph routes. These figures are source-derived and pending exact-head automated test confirmation; they are not measured playtime.
- The Wednesday evening Meera and route-neutral branches now share one bakery conversation rather than repeating it. The existing Wednesday/Thursday continuity safeguards and the Sunday attendance/knowledge gates remain in place.
- Romanised Kannada retains the simpler spoken forms (`ee`, `aytu`, `ayta`, `hogona`, `beda`, `sasive`, `kanstide`) and normal English loanwords (`gloves`, `biscuit`, `sorry`, `Hi`). The current runtime source scan finds zero Kannada-script characters; the full character-specific editorial voice pass remains open.
- PR #371 remains open/draft/unmerged. The latest head has no pull_request or push Actions run; the earlier successful run predates these changes. No Android-device playthrough or measured playtime is claimed.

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

1. **Validate a realistic representative route:** the current flag-valid range is 5,978–12,043 words, with the longest route just above the 12,000-word lower edge of the authoring target. Identify a representative first-playthrough route and decide whether additional content is genuinely needed; do not pad optional scenes or force the player into every encounter.
2. **Strengthen cross-week continuity:** The prologue motivation is now recorded and has a Chapter Two screenplay callback. Continue carrying forward only choices and encounters the player actually experienced.
3. **Give neighbours independent lives:** Preserve selective glimpses of Ananya's family/work, Meera's photography commitments and Devika's professional responsibilities without making every scene a visit from a neighbour.
4. **Review short routes:** the first full end-to-end read-through of the shortest flag-valid path is complete. It declines the tea stall, misses Meera's first encounter, stays home on Saturday and chooses a quiet Sunday. Four local continuity fixes were made from that read; the final re-read after those edits remains open.
5. **Complete the editorial read-through:** read a representative attended route end-to-end, remove repeated explanations, and check that the opening prologue flows naturally into the existing arrival scene. The shortest route has had its first full read; the typical attended route remains.
6. **Manual pacing remains unverified:** Actual playtime still requires a real playthrough on the target Android build. Automated route metrics are not a substitute.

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
- Individual Saturday contribution flags and memories remain recorded for later ordinary interactions or the People journal. The Sunday veranda surfaces one general community callback only when the player attended the gathering; it does not add a separate prompt for each task or support role.
- The other live Sunday callbacks are gated by the actual neighbour meeting or exact grandparents' memory conversation. The three closing responses remain available regardless of callback eligibility.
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

The earlier 72-minute longest-route and 36-minute shortest-route reading estimates belong to the pre-consolidation graph and are no longer current. A fresh flag-valid route-metric run and a real Android playthrough are still required; Chapter One remains a first-week opening rather than the whole game.


## Choice-cadence consolidation — 29 December 2026

The Saturday task selector now contains only the three actual contribution tasks. Four non-task follow-ups were removed from the task menu and preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md`. The Sunday veranda hub now exposes six one-shot callbacks at most: three general neighbour callbacks, one callback for attending the Saturday gathering, and the two earned grandparents' house-memory callbacks. Twelve detailed Sunday callbacks and the four Saturday follow-up scenes are deferred for later ordinary interactions or the People journal. The live callbacks are gated by the meeting, attendance or exact conversation flags that justify them.
