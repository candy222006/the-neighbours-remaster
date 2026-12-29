
## Current execution update — 29 December 2026 (Chapter One final attribution and route audit)

This section supersedes earlier Chapter One branch-head, scene-count, word-count and remaining-speaker notes below.

- PR #371 remains open, draft and unmerged. Latest source/test checkpoint: 1a67af44c84c1f7d462d9cf36934120cb6e05e20; subsequent commits update only story audit/handoff documentation. Consult PR #371 for the live branch head. Keep it on its current branch; do not rebase or merge during the story pass.
- Corrected nine remaining mixed speaker-panel beats: arrival-kitchen, arrival-coffee-chat, arrival-family-chat, arrival-town-chat, wednesday-ask, thursday-market-chat, friday-garden-ananya, friday-ananya-work and tuesday-evening-veranda. Three exchanges were split into character-led dialogue followed by Candy-POV narration; six mixed/action beats now use narration. Existing dialogue, choices, effects and destinations are preserved. Regression coverage was added in tests/chapter-one-voice.test.mjs.
- Current source inventory: 270 unique beats, zero duplicate IDs, zero unresolved destinations, no missing day/period metadata, and no backward day/period transitions. The source scan found no remaining mixed action/dialogue beats under named-character speakers.
- Fresh flag-aware source metrics: 23,309 all-branch words; 5,711 words across 91 beats on the shortest valid route; 11,815 words on the longest valid route; 2,771,278,344,478,457,856,000 complete flag-valid routes. These are static source calculations using the route-metrics test's rules, not executed test output or measured playtime.
- The shortest path declines tea, misses Meera's first meeting, stays home during Saturday's gathering, receives the event recap from Ajja and Ajji, and chooses a quiet Sunday close. A separate 110-beat, 8,148-word attended anchor route has been read end-to-end, covering all three principal introductions, Nandini's course conversation, the Saturday gathering/task and Sunday's family lake outing. That pass corrected Ananya's Saturday welcome, clarified the supplies choice, removed a repeated stay-duration exchange from Meera's first meeting while preserving the earlier few-week stay disclosure, and fixed the arrival kitchen's bag positioning. The Wednesday homecoming now uses practical town landmarks instead of repeating the path description, and consecutive Wednesday evening beats no longer repeat the same settling-in advice; Saturday's shared dinner is route-neutral and its dialogue attribution is explicit; the Sunday callback return is speaker-neutral; the Sunday close avoids literal glosses; and Ananya's second introduction choice no longer uses a parenthetical translation.
- The longest-route review removed a repeated Meera stay-duration question and a duplicate farewell; she now repeats Candy's name naturally and closes the first meeting without asking for information already given.
- A quote-aware scan of all 205 Narration beats finds no second-person address or narrator-name violations outside direct dialogue; the regression helper strips straight, curly and single-quoted dialogue before checking narrator POV.
- Exact-head Actions: no pull_request or push run is attached to the latest head. Automated tests, TypeScript check and production build remain unverified. Older successful runs do not verify this branch head.
- Remaining Chapter One gates: final cross-route callback/knowledge and missed-encounter review, screenplay/runtime reconciliation, full voice/pacing review, and exact-head automated verification. Do not reopen Chapter Two or systems integration until Chapter One clears its gates.
## Additional Chapter One continuity/presentation pass — 29 December 2026

- Extended the dialogue-attribution correction into Tuesday's Ananya follow-ups and homecoming, Wednesday's Meera follow-ups and homecoming, Thursday's deeper Devika conversation/homecoming, and Saturday's maintenance discussion.
- Corrected the Monday neighbours branch and removed a non-spoken action from traffic-reply.
- Corrected the Friday Appa response so Candy's reaction is not attributed to Appa.
- Source commits: 265747a69674c87d0a7967622670cc9cfa997076, 6f8696d919083b10f1c67cced0821da37112ffbb, 17ebdb4f55b2ad526a5b9bb0a66dfb3d2a0824e7, cecad4dbcda7a0fc498d73aabe1424bde1bf7ce3.
- Regression commits: 1c8f7e8646c5d25d6a34494b4c64680875855d24, e08adad07a0631dae746cf6e0657c78951477a2f, 3354662ad003a9f85f9d252de67b8a491a38350e, 26120a95812226e3a5dadc2442c961df8ca4d684.
- Static scene inventory: 267 Chapter One scenes. No missing commas remain where a text field is followed by another scene property.
- Remaining mixed-speaker candidates are primarily the longer Friday family-call scenes; preserve their visible family interactions while deciding whether to split them into speaker-specific beats or retain a carefully authored narration format. Do not mechanically remove all family portraits.
- Exact-head CI remains pending. The branch has not received a fresh TypeScript compile, automated test run or build in this session.

## Narrative consolidation audit update — 29 December 2026

- Added the speaker/narration attribution principle and the scope of this editorial pass to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- Audit commit: `2111b56746f7b2845414482f888eb21cd3d9a674`.
- The next remaining candidate pass should inspect the longer Friday family-call scenes and any remaining mixed character/action beats, then continue the full chronology, route-accessibility and prose-quality audit. Do not treat the current attribution pass as complete Chapter One sign-off.

## Sunday optional-neighbour and family dialogue pass — 29 December 2026

- Corrected Sunday family outing/home scenes, relationship callbacks, optional visits to Ananya/Meera/Devika, family video-call exchanges, and personal-topic follow-ups so multi-speaker/action beats use narration rather than a misleading single character speaker label.
- Kept direct replies as named speakers where the full text is genuinely their dialogue.
- Preserved all optional visit choices, relationship outcomes, memory flags, callback gates and return destinations.
- Source commits: `bb54bf1c1e13c1456f32bc542a4f38739d208afc`, `c1388dc981a02e1c43180b1cb3c8c03b2c376948`, `f0b9e2c85f382dfbb2d5611ceafb268bd9f28750`.
- Regression commit: `7d8f704a3905af5221137898ddafd476730eb310`.
- Script-reference commit: `e7763305ab859dd87ac41c0d53dd7e5e07f60e3f`.

## Follow-up source integrity check — 29 December 2026

- The editorial edits initially removed trailing commas from 31 `text` properties that are followed by other object fields. Restored all 31 commas in source commit `6aa5a1467ba72ccc1ccad4ee7467968f0b05e3f4`.
- Re-scanned the full 2,499-line Chapter One source: no remaining `text` property is missing a comma before a following scene property.
- This is a static source-structure check only, not a TypeScript compile or test run. Exact-head CI remains pending.

## Friday/Saturday and opening-family dialogue pass — 29 December 2026

- Corrected five Friday beats: the reading and garden activities now use narration for Candy's actions; the three Friday decision responses remain direct character dialogue.
- Corrected 12 Saturday beats: the accepted RSVP remains direct Ajja dialogue; reconsideration, supplies, stay-home activities, return-home conversation and the three task-specific scenes use narration where actions or multiple speakers are present.
- Corrected 13 opening/family beats: Nandini's prologue question and several direct replies remain character-led; multi-speaker motivation, neighbourhood, dinner and grandparents' house-memory scenes now use narration.
- Added regression coverage in `tests/chapter-one-voice.test.mjs`.
- Friday/Saturday source commit: `06a5073bb3453db4944904527da4bfaf52fc067d`.
- Saturday test commit: `8a3f64ccb526deb61e21e5e4ed93008e5b881f74`.
- Opening/family source commit: `5788ae112d0c1946117b2afd276b8ae0ff7ffc8c`.
- Opening/family test commit: `32867a9ff5fa5f2f5d9b69fa786091475697db12`.
- Script reference commits: `34993878904dbf0ebb0334e6f6af5d10adb996d6`, `0b4eebf8cb6d702f053b475e6f0d7a6656875496`.
- Exact-head CI remains pending. No tests/build are claimed as passing.

## Thursday dialogue-presentation pass — 29 December 2026

- Corrected 13 Thursday beats across the market errands and first Devika encounter.
- Action-heavy multi-speaker scenes now use Candy-POV narration; Devika's actual spoken greetings, introduction, thanks and brief follow-up remain character-led dialogue.
- Removed unnecessary parenthetical translations from the shopping exchange and made route instructions understandable through context.
- Preserved both folder-return approaches and their separate familiarity/trust versus familiarity/respect outcomes.
- Source commits: `7514529bf5b87494f33cabe9033907cdb520d8ff`, `18b1b95275a590ceba5a87438e765920f3983bd2`.
- Regression commits: `61cb7e546960df5e609c56b81616b8ce15f0112e`, `458cdc757d26f2b126e53c44a88a610ec6500e62`.
- Script-reference commit: `cc0692e83de0be44e3b33f19c511fb1e63899cf6`.
- Exact-head CI remains pending. No test/build success is claimed.

## Wednesday dialogue-presentation pass — 29 December 2026

- Corrected 18 Wednesday beats around Meera's first encounter and the evening family conversation.
- Candy's introduction response is now direct dialogue rather than a first-person action sentence attributed to him.
- Meera's character-led beats now contain only spoken dialogue; action-heavy photo discussions and multi-speaker family exchanges use narration.
- Preserved the existing three first-encounter approaches, familiarity/chemistry/respect outcomes, missed-encounter recovery and all onward destinations.
- Source commit: `168e0ba431cb22818fd33e93ca254c1b57431a49`.
- Regression commit: `5659d93742d9a977045ff640a1538e002f5c928b`.
- Script-reference commit: `d0521c6e833dba5ad7743f729e156eca16e50da1`.
- Exact-head CI remains pending. No test/build success is claimed.

## Tuesday dialogue-presentation pass — 29 December 2026

- Corrected eight Tuesday scenes where a named character's portrait/name was paired with third-person action narration or multiple speakers.
- Breakfast help, breakfast conversation, shopkeeper follow-up and shopkeeper directions now use Candy-POV narration with speech attributed in context.
- Ananya's introduction, brief introduction, garden/WhatsApp invitation and goodbye remain character-led, but their text is now only dialogue she could say.
- Added a regression test for the attribution rule and updated the voice guide plus Chapter One screenplay reference.
- Source commit: `0e2f9cdbec797f6c30fb8ef8601681a7e358ce37`.
- Test commit: `97de91c3ebbfcb1ae31597d87795fcfd4d729589`.
- Voice guide commit: `0ce530e8f50c7a8fafb42de71691056a51944bd3`.
- Script reference commit: `66f921f224741ff0ba1665e857a1b4b9bdc03475`.
- Exact-head CI remains pending. No tests/build are claimed as passing.

## Live branch refresh — 29 December 2026 (after editorial commits)

- Current main: `e404a64e3445d9333920d9a5dfe48250dac080d7`.
- Current Chapter One branch/PR #371 head: consult the live PR; latest source/test checkpoint: `1a67af44c84c1f7d462d9cf36934120cb6e05e20`.
- Compared with current main, the Chapter One branch is **312 commits ahead and 39 behind**; mergeability remains false. Keep the PR draft/unmerged and do not rebase during the active editorial pass. Plan a controlled integration only after the Chapter One story gates pass, preserving current main's unrelated gameplay work.
- No `pull_request` or `push` Actions run exists for the current head. The route-metric memory correction and Kannada correction are committed but not exact-head verified.

## Follow-up — 29 December 2026 (Tuesday spoken-Kannada correction)

- Corrected a clear spelling error in Saraswathi's Tuesday breakfast conversation: `hoodare` → `hodare` and `kottanbari` → `kottambari` in the shopping instruction. The line now reads naturally as a spoken request to bring coriander if Candy goes out.
- Added a voice regression asserting the corrected phrase and rejecting both old forms.
- Commits: source `05e9f5f2beaa15b7169a3974dfe82d614e0fddc0`; regression `b89a1632492db9d8a541ee2f80426715d4726b4d`.
- This is a source/editorial correction only. Exact-head CI remains unavailable for the branch's current head; no test/build success is claimed.

## Follow-up — 29 December 2026 (route-metric pruning regression)

- Added a focused regression proving that Saturday-plan flags remain relevant at Saturday morning, are discarded from the Sunday callback hub's memo key, and no gate flags remain relevant at the terminal Sunday ending.
- Test commit: `dcef0639ffcdf827fbf4146e034f7fe5ceadb0f6`.
- The same branch also contains the Chapter One script, route-accessibility matrix and narrative-audit notes documenting the OOM failure and correction.
- Latest branch head after these updates: `dcef0639ffcdf827fbf4146e034f7fe5ceadb0f6`. Exact-head CI remains pending; no local test run is claimed.

## Current execution update — 29 December 2026 (Chapter One route-metric test memory fix)

- Refreshed live state: PR #371 remains open, draft and unmerged; current head is `c5ff978dbf2d02a0cc3d2764ee034b4c2922da9b`. The PR base is still `a584c2dc838232c5f9abbde888c76179acd0f5a6`; current main has advanced, so the PR is diverged/non-mergeable. Do not rebase or merge during the editorial pass.
- The latest available Chapter One workflow attempt (#52383926022) failed because `tests/story.test.mjs` exhausted Node's 4 GB heap while evaluating the flag-aware route-metric test. The other 741 tests completed successfully; the failing test file was terminated by SIGABRT before its tests could finish. This was a test-audit scalability failure, not evidence of a narrative assertion failure.
- Fixed the route-metric memoization in `tests/story.test.mjs`: memo keys now retain only flags that can affect choices reachable from the current beat. The helper traverses the forward story graph (with cycle protection) and caches the relevant gate-flag set per beat. This prevents historical one-shot flags from creating equivalent duplicate states.
- Commit: `c5ff978dbf2d02a0cc3d2764ee034b4c2922da9b` — “Bound Chapter One route metrics to relevant future flags”.
- No workflow run exists for this exact commit on either `pull_request` or `push`; the correction is committed but not yet CI-verified. Do not report the test or build as passing.
- Next: obtain exact-head verification when a workflow can be triggered; continue the full Chapter One editorial/continuity/accessibility audit in parallel. Preserve all meaningful route and choice outcomes. Chapter Two remains second in sequence and must not be reopened until Chapter One passes its gates.

## Authoritative Version 1 scope and current story execution — 29 December 2026

**Version 1 contains exactly two authored story chapters: Chapter One and Chapter Two. Chapters Three through Seven are future-expansion material and are not part of Version 1. Do not continue Chapter Three after Chapter Two.**

Execution order:
1. Finish and polish Chapter One completely: voice, pacing, meaningful-choice cadence, chronology, character knowledge, attendance gates, missed-encounter recovery, route accessibility, screenplay/runtime reconciliation and exact-head verification.
2. Finish and polish Chapter Two completely using the same quality gates, preserving its established three-week structure and seven major choices.
3. Only after both chapters are genuinely complete, move to free-roam and other Version 1 activities/systems. Do not switch to point-and-click integration or unrelated gameplay work before the two story chapters pass their gates.
4. After the story gate, resume the agreed free-roam/activity integration work. Chapters Three–Seven remain outside the Version 1 scope.

**Current Chapter One branch:** PR #371 remains open, draft and unmerged. The latest code/test checkpoint is `1a67af44c84c1f7d462d9cf36934120cb6e05e20`; later commits are documentation-only. Consult the live PR for the exact branch head. The current source contains 270 unique beats. The final attribution pass corrected nine mixed character-panel beats, adding three narration follow-up beats while preserving existing dialogue, choices, effects and destinations. Later editorial passes corrected Wednesday homecoming repetition and grounded the revised exchange in practical town landmarks; they also removed repeated Wednesday evening advice, Saturday's stay-home/attendance continuity and dialogue attribution, Sunday callback attribution, Candy's familiar Ajji reference, literal English glosses in the Sunday close, and the remaining parenthetical translation in Ananya's introduction choice. Static source checks find no unresolved destinations, duplicate IDs, missing day/period metadata, backward calendar transitions, Kannada Unicode or known disallowed Romanised spellings. Current flag-aware source metrics are 23,309 all-branch words, 5,711 words on the 91-beat shortest route and 11,815 on the longest route. These are source calculations, not CI output or measured playtime. No Actions run is attached to the current head; tests, typecheck and production build remain unverified. The prior successful run #52381852989 applies only to its older head `5f13ac40fdde3e756390554cfd1d9b40d900c211`.

The PR branch is diverged from `main` and currently reports non-mergeable; refresh the live comparison before integration. Do not merge or rebase during the active editorial pass. Continue the Chapter One audit on its existing branch; resolve integration/mergeability after the story pass, with the current mainline changes preserved.

**Ownership:** Avi handles story/narrative and related story documentation. Mira continues to own gameplay systems and feature implementation autonomously. Do not review, redesign or change Mira-owned systems during this story phase. No Chapter Three, no free-roam integration, no APK build and no user playtest is part of the current work.

## Current handoff override — 29 December 2026 (public routine journal continuity merged)

- **Merged PR #366:** public resident routine context now carries into the journal entry when Candy spends time with a resident. Merge SHA: `294cfc5eda5f0202e0bae278d9daba73be131421`; exact-head Verify run #52370209041 passed story/relationship validation, TypeScript checking and production build at head `ff2c304a44d61132b24747374a786434603860fc`.
- **Privacy rule:** only earlier public-place routines are surfaced; household routines are excluded. The resident encounter card and journal reuse the same lookup.
- **Next step for Mira:** Phase 6 cross-system continuity — put existing scheduled/accepted objective commitments into the phone's own Calendar view. Current scheduled objectives already appear in the separate calendar upcoming list, but `renderPhoneCalendar()` currently renders custom reminders and resident schedules without the objective plans. Reuse `getScheduledObjectivesForDay(OBJECTIVES, selectedDayIndex, { flags: state.flags, dayIndex: currentDayIndex })`; show only active/completed scheduled objectives for the selected in-game date, with clear status and existing description. Do not duplicate objective state or create new flags. Add tests for scheduled active/completed inclusion, unscheduled/other-day exclusion and unchanged reminder/resident entries. Exact-head Verify and merge when green, then continue to the next distinct Phase 6 gap.
- **Boundaries:** no authored story/dialogue, art, audio, puzzle, board or card games. No manual gameplay/device testing claimed.

## Current handoff override — 29 December 2026 (off-screen resident routine ledger merged)

- **Merged PR #365:** persistent off-screen resident activity history is integrated into main as `98e90ebd95d9b9a6f671ee49069ed59c17791cc6`. Exact-head Verify run #52364590131 passed story/relationship validation, TypeScript checking and production build.
- **Feature:** save-backed v12 resident activity ledger materializes the existing authored schedule for each day/period window independently of Candy's location. It records resident, place, activity and around/busy status; refreshes changed same-window schedules; excludes ambiguous duplicate locations and away residents; retains 600 validated records. The daily-life encounter card shows the latest earlier routine only when that resident is actually around at Candy's current location. v11/v10/v9/v8 save slots migrate forward without overwriting current saves.
- **Phase 6 reconciliation:** independent resident activity is now implemented. Existing schedule-derived co-presence, off-screen NPC conversations, participant-only social memories, public-place revisit callbacks and household presence remain the supporting systems. Do not duplicate these systems or expose private/off-screen routine details as omniscient gossip.
- **Next step for Mira:** continue Phase 6 by auditing the remaining cross-system continuity deliverable against live code, focusing on a concrete missing link between existing activity commitments, place/room availability, journal/history and later world-state feedback. Choose and implement one bounded integration only where a real gap is demonstrated; don't invent new authored narrative or duplicate existing flags, schedule resolvers, memories or callbacks. Add focused integration tests, exact-head Verify and merge when green, then continue automatically.
- **Boundaries:** Avi retains authored dialogue/story beats and character assets. No audio, puzzle, board or card-game work. Android packaging remains last. No manual gameplay or Android-device testing is claimed.

## Current handoff override — 28 December 2026 (Phase 4 social comments; Phase 5 computer games)

- **PR #359 merged:** [Remove unsupported private chat links from phone contacts](https://github.com/candy222006/the-neighbours-remaster/pull/359), squash merge `17217f6c599ffd24d8126125329673c7ca1430b1`. Exact-head Verify #3029 passed.
- **PR #360 merged:** [Add player-authored comments to neighbourhood posts](https://github.com/candy222006/the-neighbours-remaster/pull/360), squash merge `8e3dceb8d82ba28fb07ff527c99ad7516a0cbda0`. Exact-head Verify #3033 passed on `c1626e4a3529317e5a93347675e65166c3e374ca`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Phase 4 status:** group/private player messages and post-specific social comments are save-backed and recorded in journal/history; legacy group messages remain readable; no fake NPC replies or relationship effects. Contacts expose only supported chat links while preserving all family call controls. Existing incoming read/unread and notification routing, persistent call history, reminder creation/edit/completion/due notifications, invitation-to-plan/calendar flow, camera/gallery and phone/computer handoffs were audited and remain integrated. No further dead-end phone control was found in this focused pass.
- **Phase 5 audit finding:** the computer already has a substantial Last Stand battle-royale/action game and Harbour Days management simulation, plus offline browser, email, workspace search, files, notes, notebooks, spreadsheets, projects, learning and phone handoffs. The clear missing game genre is a substantial adventure game. Build an original mechanics-led offline adventure/action game inside the existing computer arcade, with touch and keyboard controls, multiple stages, real movement/obstacles/collectibles, progression, clear exit/resume behaviour and save-slot progression. Do not add puzzle, board or card games. Keep it free of authored NPC dialogue, main-campaign story decisions and character art; Mira owns the technical gameplay system only.
- **Next:** implement the adventure-game foundation and first complete playable stage, with pure simulation tests and persistent unlock/best-run progress. Then expand the stage set and gameplay depth in compatible batches. Preserve existing Last Stand and Harbour Days behaviour.

## Current handoff override — 28 December 2026 (Phase 4 phone integration complete)

- **PR #357 merged:** [Add player-authored messages to the phone group chat](https://github.com/candy222006/the-neighbours-remaster/pull/357), squash merge `f0c5a002b93842b9d6ffff9d13a6333215ab2739`. Exact-head Verify #3022 passed.
- **PR #358 merged:** [Add player-authored messages to private phone threads](https://github.com/candy222006/the-neighbours-remaster/pull/358), squash merge `d2af8a6dda6fd7a0a3115566cf502a5e970cf32a`. Exact-head Verify #3025 passed.
- **PR #359 merged:** [Remove unsupported private chat links from phone contacts](https://github.com/candy222006/the-neighbours-remaster/pull/359), squash merge `17217f6c599ffd24d8126125329673c7ca1430b1`. Exact-head Verify #3029 passed.
- **PR #360 merged:** [Add player-authored comments to neighbourhood posts](https://github.com/candy222006/the-neighbours-remaster/pull/360), squash merge `c4fedf97eb7d232ef54285a36b40923418c69052`. Exact-head Verify #3033 passed on `c1626e4a3529317e5a93347675e65166c3e374ca`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Phase 4 status:** group/private player messages and post-specific social comments are save-backed and recorded in journal/history; legacy group messages remain readable; no fake NPC replies or relationship effects. Contacts expose only supported chat links while preserving all family call controls. Existing incoming read/unread and notification routing, persistent call history, reminder creation/edit/completion/due notifications, invitation-to-plan/calendar flow, camera/gallery and phone/computer handoffs were audited and remain integrated. No further dead-end phone control was found in this focused pass.
- **Next:** begin Phase 5 by auditing the existing computer workspace, browser, mail, files, notebooks, projects and spreadsheets before adding new screens. Identify a concrete incomplete workflow, preserve save-slot isolation and offline operation, and avoid puzzle/board/card games. Keep authored story/dialogue and character art outside Mira's scope.

## Current handoff override — 28 December 2026 (Phase 4 contacts and social feed)

- **PR #359 merged:** [Remove unsupported private chat links from phone contacts](https://github.com/candy222006/the-neighbours-remaster/pull/359), squash merge `17217f6c599ffd24d8126125329673c7ca1430b1`. Exact-head Verify #3029 passed on `3364e3c302982d3663e15efbc5677b2f1e42401b`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Contacts:** private-chat links now appear only for contacts with existing thread renderers (Lakshmi, Nandini, Ananya, Meera and Devika). Raghav and Arjun remain callable but no longer have a dead-end chat button.
- **Next:** implement the missing player-authored social comments in the existing neighbourhood feed. Keep comments attached to their originating post, save them per slot, render them distinctly from the post author's content, and record them in the journal/history. Reuse the player-message persistence module where appropriate. Do not invent replies, likes, relationship effects or NPC story reactions; keep the existing like/read state unchanged.
- **Next after comments:** finish the Phase 4 audit across notification routing, family call history, calendar/reminders, invitations/My Plans, camera/gallery and workspace links in roadmap order. Remove only real dead ends or incomplete flows; preserve Avi-owned dialogue and story decisions.

## Current handoff override — 28 December 2026 (Phase 4 private messaging)

- **PR #357 merged:** [Add player-authored messages to the phone group chat](https://github.com/candy222006/the-neighbours-remaster/pull/357), squash merge `f0c5a002b93842b9d6ffff9d13a6333215ab2739`. Exact-head Verify #3022 passed.
- **PR #358 merged:** [Add player-authored messages to private phone threads](https://github.com/candy222006/the-neighbours-remaster/pull/358), squash merge `d2af8a6dda6fd7a0a3115566cf502a5e970cf32a`. Exact-head Verify #3025 passed on `4815c792bf4685ee307949a1158fe66881b3bf79`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Integrated:** player-authored group and private messages are stored in the active save slot, appear in the matching conversation as “You” messages with in-game day/period, and are recorded in history/journal. The latest 100 messages across recipients are retained. Legacy group messages remain readable. No automatic NPC replies, relationship effects, unread notifications or time costs are generated.
- **Next:** fix a concrete dead-end in the Contacts app. The contact directory currently shows “OPEN PRIVATE CHAT” for Raghav and Arjun even though no private-thread renderer exists for them. Explicitly mark only the supported private-chat contacts (Lakshmi, Nandini, Ananya, Meera and Devika) as chat-enabled and render the button only for those. Keep voice-call controls for all four family members. Do not invent new threads or authored dialogue.
- **Next after contacts:** continue the Phase 4 audit across notification routing, family call history, calendar/reminders, invitations/My Plans, camera/gallery and workspace links in roadmap order. Remove only real dead ends or incomplete flows; preserve Avi-owned dialogue and story decisions.

## Current handoff override — 28 December 2026 (Phase 4 player-authored messages)

- **PR #357 merged:** [Add player-authored messages to the phone group chat](https://github.com/candy222006/the-neighbours-remaster/pull/357), squash merge `f0c5a002b93842b9d6ffff9d13a6333215ab2739`. Exact-head Verify #3022 passed on head `f097586541de9f3864e178759c484ff319f831dc`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Integrated:** the existing Lane Residents group chat now has a save-backed player composer after group membership is established. Sent messages appear as outgoing “You” bubbles with in-game day/period, and are recorded in history/journal. The latest 100 messages are retained per save slot. Sent messages do not create NPC replies, relationship effects, unread notifications or time costs; incoming read/unread handling remains unchanged.
- **Next:** continue Phase 4 private-thread integration. Existing family/neighbour private threads currently expose fixed authored reply choices but no free-form player-authored message. Add a save-backed composer to the existing private threads, display the player's sent note inside the matching thread, and preserve the current authored reply/relationship flow unchanged. Do not fabricate NPC replies or story effects; those remain Avi-owned. Reuse the player-message persistence module, extend it with recipient IDs/names, and keep messages offline/local to the active save slot.
- **Next after private threads:** audit notification routing, contact availability, family call history, calendar/reminders, invitations/My Plans, camera/gallery and workspace links in roadmap order. Remove only real dead ends or incomplete flows; preserve Avi-owned dialogue and story decisions.

## Current handoff override — 28 December 2026 (Phase 3 complete; Phase 4 phone integration begins)

- **PR #355 merged:** [Make home cooking use purchased pantry ingredients](https://github.com/candy222006/the-neighbours-remaster/pull/355), squash merge `4cfda9b129dcaedc41f480dd88c6a624e32be951`. Exact-head Verify #3011 passed.
- **PR #356 merged:** [Make barber services consume in-game time](https://github.com/candy222006/the-neighbours-remaster/pull/356), squash merge `38f9f46d279fcaf41e7a413fc33e1f18bc8f3cf9`. Exact-head Verify game run #3015 passed on head `42781bba3c9bf211f0a3b1f1de642ca4d12f1c5d`: story/relationship validation, automated tests, TypeScript and production build passed. No unresolved review threads.
- **Phase 3 status:** the remaining concrete gaps found in public-place/economy and activity consistency are integrated: Green Path, town-square and lakeside loops; Greenway Mall; interactive daily freelance work; ingredient-backed cooking; and barber services that charge one period only after successful payment. Existing shops, boating, wardrobe, shopping, stock, crowds, schedules, wallet/ledger and optional activity foundations remain in place. No broad bug-audit campaign was performed.
- **Next phase:** begin Phase 4 by auditing/integrating the existing phone systems before adding new screens. The concrete missing player-facing feature is free-form, player-authored messages: the current Messages and Private tabs only provide fixed authored incoming messages and preset reply choices. Add a save-backed player message composer to the existing group conversation, render sent messages as the player's own bubbles, and preserve offline/local-save behaviour. Do not fabricate NPC replies, notifications or relationship effects; story-authored responses remain Avi-owned. Validate input length, persistence across save/load, and clear sent-message history. Keep existing read/unread routing and notifications intact.
- **Next after player messages:** continue the Phase 4 phone audit in roadmap order across private threads, notifications, contacts, family calls, calendar/reminders, invitations/My Plans, camera/gallery and workspace links. Remove only real dead ends or incomplete flows; preserve Avi-owned dialogue and story decisions.

## Current handoff override — 28 December 2026 (Phase 3 activity consistency)

- **PR #355 merged:** [Make home cooking use purchased pantry ingredients](https://github.com/candy222006/the-neighbours-remaster/pull/355), squash merge `4cfda9b129dcaedc41f480dd88c6a624e32be951`. Exact-head Verify #3011 passed on head `e11f593f5d692c420849d24f8a31afee6a038fbb`: automated tests, story/relationship validation, TypeScript and production build passed.
- **Cooking integration:** Ravi Stores now stocks eggs, bread and semolina through the existing wallet and daily stock system. Existing omelette, upma and improvised meal choices are ingredient-gated; ingredients are atomically consumed only on confirmation. Empty pantry has a no-time/no-cost return path. Existing choice flags, journal/history and one-period cooking cost are preserved.
- **Next implementation:** the remaining activity consistency scan found a concrete grooming gap: The Corner Barber services charge the shared wallet and record outcomes but do not consume in-game time. Make each successful barber service explicitly cost one world period, advance time only after payment succeeds, and close the shop if the new period is outside its morning/afternoon/evening opening window. Insufficient-funds or invalid purchases must not advance time. Keep repeat services possible while the shop remains open, and preserve service history/journal and save compatibility. Do not change authored barber dialogue or character art.
- **Next after grooming:** continue the Phase 3 consistency pass across clothing, boating, shopping and rest. Focus on concrete missing player-facing time/cost/outcome integration only; no broad bug-audit detours. Keep Avi-owned narrative/art untouched and record the next concrete handoff after each job.

## Current handoff override — 28 December 2026 (Phase 3 cooking and work)

- **PR #351 merged:** [Make town square visits respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/351), squash merge `96669993066caadfc456f850469d9728181e1689`. Exact-head Verify #2993 passed.
- **PR #352 merged:** [Make lakeside walks respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/352), squash merge `9ed734bd2c6b42950c29b30773d0377c509babc0`. Exact-head Verify #2995 passed.
- **PR #353 merged:** [Add Greenway Mall as a repeatable town-centre destination](https://github.com/candy222006/the-neighbours-remaster/pull/353), squash merge `7f4a30ab65d0b521d06ce17f3d115092bc395164`. Exact-head Verify #3000 passed: 759 automated tests, story/relationship validation, TypeScript and production build passed.
- **PR #354 merged:** [Turn freelance work into an interactive task workflow](https://github.com/candy222006/the-neighbours-remaster/pull/354), squash merge `c747056340f03d78162c861a672f972f7b0ebad6`. Exact-head Verify #3005 passed. The rotating daily remote task now has three task-specific steps, saved progress, gated submission, shared-ledger income, journal/history and one-period completion.
- **PR #355 merged:** [Make home cooking use purchased pantry ingredients](https://github.com/candy222006/the-neighbours-remaster/pull/355), squash merge `4cfda9b129dcaedc41f480dd88c6a624e32be951`. Exact-head Verify #3011 passed on head `e11f593f5d692c420849d24f8a31afee6a038fbb`: automated tests, story/relationship validation, TypeScript and production build passed. Ravi Stores now carries eggs, bread and semolina through its normal daily-stock purchase flow. Existing omelette, upma and improvised meal choices appear only when their required groceries/produce are owned; ingredients are atomically consumed on confirmation, with no second wallet charge. An empty pantry gives a no-time, no-cost return path. Existing choice flags, activity history/journal and one-period cooking cost remain intact.
- **Next:** continue Phase 3 activity consistency across shopping, walks, boating, grooming, clothing and rest. Inspect actual main handlers for missing time/cost/outcome integration and choose the next concrete gap; avoid reworking systems already behaving consistently. Keep Avi-owned story/dialogue and character art untouched, no broad bug-audit detours, and add a concrete next-step handoff after each job.

## Current handoff override — 28 December 2026 (Phase 3 public places and meaningful work)

- **PR #351 merged:** [Make town square visits respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/351), squash merge `96669993066caadfc456f850469d9728181e1689`. Exact-head Verify #2993 passed.
- **PR #352 merged:** [Make lakeside walks respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/352), squash merge `9ed734bd2c6b42950c29b30773d0377c509babc0`. Exact-head Verify #2995 passed.
- **PR #353 merged:** [Add Greenway Mall as a repeatable town-centre destination](https://github.com/candy222006/the-neighbours-remaster/pull/353), squash merge `7f4a30ab65d0b521d06ce17f3d115092bc395164`. Exact-head Verify #3000 passed on `aa556b4ab16ab98e853fcca5fac9bdcf623584dd`: 759 automated tests, story/relationship validation, TypeScript and production build passed.
- **PR #354 merged:** [Turn freelance work into an interactive task workflow](https://github.com/candy222006/the-neighbours-remaster/pull/354), squash merge `c747056340f03d78162c861a672f972f7b0ebad6`. Exact-head Verify #3005 passed on `4b6ff16490e7b42677d7bedeb32314bae3014429`: automated tests, story/relationship validation, TypeScript and production build passed. The existing rotating ₹80–₹120 remote task now has three task-specific steps; progress persists for the current day, submission is gated until all steps are complete, and only submission pays, journals and consumes one period. The workflow remains optional and low-pressure.
- **Next implementation:** continue the Phase 3 consistency pass with cooking. The current `cook-something` personal activity is only descriptive and does not check or consume ingredients. Integrate it with the existing Ravi Stores/market inventory and shared interaction/economy rules: provide a small, sensible pantry catalogue; make the three existing meal choices available only when their ingredients are owned; consume ingredients atomically on confirmation; preserve the existing activity flags, journal/history and one-period cost; and show a clear no-ingredients state without trapping the player or charging time. Keep cooking optional; no forced chores or new save schema. Do not edit authored story/dialogue or character art.
- **Next after cooking:** continue the Phase 3 consistency pass across shopping, walks, boating, grooming, clothing and rest. Audit only missing player-facing time/cost/outcome integration; no broad bug-audit detours. Keep Avi-owned narrative/art untouched and write the next concrete handoff after each job.

## Current handoff override — 28 December 2026 (Phase 3 public destinations and economy)

- **PR #351 merged:** [Make town square visits respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/351), squash merge `96669993066caadfc456f850469d9728181e1689`. Exact-head Verify #2993 passed; no unresolved review threads or blockers.
- **PR #352 merged:** [Make lakeside walks respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/352), squash merge `9ed734bd2c6b42950c29b30773d0377c509babc0`. Exact-head Verify #2995 passed; no unresolved review threads or blockers.
- **PR #353 merged:** [Add Greenway Mall as a repeatable town-centre destination](https://github.com/candy222006/the-neighbours-remaster/pull/353), squash merge `7f4a30ab65d0b521d06ce17f3d115092bc395164`. Exact-head Verify game run #3000 passed on head `aa556b4ab16ab98e853fcca5fac9bdcf623584dd`: all 759 automated tests, story/relationship validation, TypeScript check and production build succeeded. No unresolved review threads. No manual gameplay or Android-device testing is claimed.
- **Integrated Phase 3 public-place work:** contextual Green Path, town-square and lakeside activity loops; Greenway Mall with one-time discovery, daytime/evening access, free and paid activities, shared wallet/ledger purchases, and save-backed public-place visit tracking. Existing barber, boutique and boathouse branches remain integrated. No story/dialogue or character art changes.
- **Next implementation:** finish the Phase 3 work/income loop. The current freelance computer app is only a one-click payout despite describing proofreading, document formatting and reference-sheet work. Build an honest, low-pressure, offline task workflow with task-specific steps and explicit submission; preserve the modest rotating daily task, one-period completion, shared income ledger, journal/history, no forced grind, and save compatibility. Current main already has stable transaction IDs and the inventory/economy reliability foundations; do not revive or blindly merge stale PR #211. Keep the computer app shell intact and Avi-owned narrative/art untouched.
- **Next after the work loop:** complete the Phase 3 consistency pass for cooking, shopping, walks, boating, grooming, clothing, rest and other activities, focusing only on missing player-facing rules or integration—not broad bug-audit work. Continue roadmap order and record a concrete next-step handoff after each job.

## Current handoff override — 28 December 2026 (Phase 3 contextual outdoor activities)

- **PR #351 merged:** [Make town square visits respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/351), squash merge commit `96669993066caadfc456f850469d9728181e1689`. Exact-head Verify #2993 passed; no unresolved review threads or blockers.
- **PR #352 merged:** [Make lakeside walks respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/352), squash merge commit `9ed734bd2c6b42950c29b30773d0377c509babc0`. Exact-head Verify game #2995 passed on head `98da7a91ae980af46db1af19accaedc1605c7045`: story/relationship validation, automated tests, TypeScript check and production build all succeeded. No unresolved review threads or review blockers.
- **Integrated behaviour:** Town-square and lakeside visits now respond to daypart, weather and scheduled residents actually present. Lakeside walk has three persistent player choices and remains distinct from paid boathouse rowing. Existing personal-activity UI, history, journal, time and save handling are reused. No manual gameplay or Android-device testing is claimed.
- **Next:** continue Phase 3 in roadmap order. Audit remaining existing public-place and everyday-economy branches for unfinished player-facing behaviour, especially barber, boating, boutique/mall and repeat-visit/transaction consistency. Avoid duplicating stock, orders, seating, staff availability, crowds, weather, observations or the completed Green Path, town-square and lakeside loops. Keep Avi-owned narrative/dialogue and art untouched; no broad bug-audit detours.

## Current handoff override — 28 December 2026 (Phase 3 contextual outdoor activities)

- **PR #351 merged:** [Make town square visits respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/351), squash merge commit `96669993066caadfc456f850469d9728181e1689`.
- **PR #351 exact-head verification:** Verify game run #2993 passed on head `bb07c3f6abe9e22bff4f9a335a5a72cd8c03b477`; no unresolved review threads or review blockers. The existing square visit now responds to daypart, weather and scheduled residents actually present, while preserving its three choices and existing personal-activity save/time flow.
- **Next implementation:** PR #352, [Make lakeside walks respond to the living world](https://github.com/candy222006/the-neighbours-remaster/pull/352), is open on branch `mira/contextual-lakeside-visit`, current head `98da7a91ae980af46db1af19accaedc1605c7045`. It turns the existing free `lake-walk` activity into a repeatable, choice-led lakeside visit contextualized by daypart, weather and schedule-resolved company. Its three choice flags are retained through the existing personal-activity save path. This remains distinct from paid boathouse rowing.
- **PR #352 verification:** exact-head workflow has not yet appeared at the time of this handoff update. Check the workflow for the exact current head before merge; if it passes, re-check PR head, mergeability and review threads, then squash-merge using the exact expected head SHA. No manual gameplay or Android-device testing is claimed.
- **Scope:** technical world/activity integration and focused tests only. No story/dialogue, relationship effects, schedule, save schema, assets, audio, dependencies or Android packaging changes.
- **Next after #352:** continue the next unfinished Phase 3 public-place/outdoor/economy feature. Inspect current main and open PRs before selecting it; avoid duplicating stock, orders, seating, staff availability, crowds, weather, observations, Green Path, town-square and lakeside loops. Keep Avi-owned narrative and art untouched.

## Current handoff override — 28 December 2026 (short-landscape modal and safe-area audit)

- **PR #348 merged:** [Fit modal panels inside short landscape viewports](https://github.com/candy222006/the-neighbours-remaster/pull/348), squash merge commit `8d034ab7bfeac001bdfeffa206e2e4eed702e55f`.
- **Findings and repair:** viewport-based `90vh/92vh` limits on some modal children could exceed the modal's remaining height after safe-area padding on the shortest landscape screens. All direct modal content is now constrained to the padded modal area and scrollable; the inspection card also receives an overflow fallback. The full-screen daily-life panel now applies left/right safe-area padding in short landscape.
- **Exact-head verification:** Verify game run [#2983](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52343360350) passed on PR head `b00b4a8376bf9272cf17dfb642eda28057c8ebe9`: story/relationship validation, automated tests, TypeScript checks and production build succeeded.
- **Responsive audit:** Reviewed all 28 direct modal children, existing short-landscape panel overrides, daily-life layout, phone/computer panels and touch-control layout. No further definite clipping or overflow defect was found in this static pass. No physical Android visual test is claimed.
- **Scope:** CSS and regression-test maintenance only. No gameplay, story, content or feature changes.
- **Next:** continue maintenance-only audits of existing save, navigation, interaction and responsive regressions; keep the feature freeze active.

## Current handoff override — 28 December 2026 (navigation audit)

- **PR #347 merged:** [Restore the Premium Boutique map entry](https://github.com/candy222006/the-neighbours-remaster/pull/347), squash merge commit `e92f4b2b540676e5c6ff3eb80f2e5730a9004a28`.
- **Finding and repair:** The Premium Boutique was registered as an enterable location and had a working map-click handler, but the map renderer never showed the shared entry button after the existing `visited-boutique` discovery flag was set. Added the existing discovery gate, boutique-specific entry label and closed-hours disabled state. Existing modal/travel handling is unchanged.
- **Exact-head verification:** Verify game run [#2979](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52342412756) passed on PR head `9e3451e1d9948a41a227647d08a08543d09f4fa2`: story/relationship validation, all automated tests, TypeScript checks and production build succeeded.
- **Additional navigation scan:** All registered enterable town locations now have a map-entry path; all 12 existing computer desktop app IDs have matching render branches. Static element-selector checks found no missing targets; the three apparent unbound buttons are wired dynamically during render. No other concrete unreachable map route found in this pass.
- **Scope:** Existing navigation repair and regression test only. No new location, story, activity or feature added. No manual gameplay or Android-device test is claimed.
- **Next:** continue maintenance-only responsive/layout and interaction regression checks.

## Current handoff override — 28 December 2026 (save/load reliability audit)

- **PR #346 merged:** [Report save-slot persistence failures accurately](https://github.com/candy222006/the-neighbours-remaster/pull/346), squash merge commit `d866b3648ced756447e11bf1509c138d8f4b12b9`.
- **Finding and repair:** a failed browser storage write could be swallowed while the save-slot UI still reported success. Save now reports whether the payload was stored; failed save-to-another-slot keeps the previous active slot, new-game/load flows report persistence failures accurately, and blocked save-slot reads no longer crash the slot manager.
- **Recovery:** startup now tries the selected slot, other current slots, older versioned slot namespaces (including when migration copying is blocked), then legacy save keys. An invalid newer legacy save no longer hides an older valid one.
- **Exact-head verification:** Verify game run [#2976](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52341775519) passed on PR head `3a12fc85587413145de4aee72e2f1127ebecb057`: story/relationship validation, all automated tests, TypeScript checking and production build succeeded.
- **Scope:** save/load reliability and regression tests only. No save schema, story, gameplay or progression feature added. No manual gameplay or Android-device test is claimed.
- **Next:** continue auditing existing interaction/navigation paths and landscape clipping. Keep the maintenance-only freeze active.

## Current handoff override — 28 December 2026 (maintenance audit pass 2)

- **Feature freeze remains active:** no new features. Continue only maintenance and quality assurance on existing game content and systems.
- **PR #344 merged:** [Fit existing panels to short landscape screens](https://github.com/candy222006/the-neighbours-remaster/pull/344), squash merge commit `5f9732cbe7361c7760fb66929c01463d2a781289`. Short-landscape overrides now reduce the existing home-room/map artwork, phone message/camera panels, computer desktop/app/mail/notebook minimums, while preserving internal scrolling. The late safe-area overrides are intentionally placed after modal-specific and cutscene base styles so their padding is not silently overridden by later CSS.
- **PR #344 exact-head verification:** Verify game run [#2960](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52316049672) passed on `80293a50ef0c137c1646fd16234a98a8be741d96`: story/relationship validation, TypeScript checking and production build succeeded. No Android device/manual visual test is claimed.
- **PR #345 merged:** [Avoid replaying first-visit shop descriptions](https://github.com/candy222006/the-neighbours-remaster/pull/345), squash merge commit `c72b78307e378fd4c2f3774b628c9e12c59e4ab5`. Ravi Stores and Old Junction tea stall now show their existing atmospheric arrival text on first visit and concise interaction prompts on revisits. Activity and map entry paths share the same copy source; no new save flags or story dialogue were added.
- **PR #345 exact-head verification:** Verify game run [#2967](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52316695630) passed on `a9ea4336c696160e7c681e9a5c762e8c2d67007d`: story/relationship validation, TypeScript checking and production build succeeded.
- **Additional UI integrity scan:** 47 `data-close` targets and 24 `aria-labelledby` references all resolve to declared element IDs. No missing target was found.
- **Next:** continue maintenance-only audit for real route/action, save restoration, modal clipping and landscape defects. Keep authored story/dialogue edits within Avi's ownership; do not inspect or change held character art. No feature roadmap work until Candy explicitly lifts the freeze.


## Current handoff override — 28 December 2026 (maintenance-only game audit)

- **User direction:** Freeze new feature implementation for now. Work only on auditing and repairing the existing game: broken or unreachable content, repetitive scenes/presentation and landscape-screen problems. This maintenance-only priority supersedes the feature-completion roadmap until Candy lifts the freeze. Do not start new gameplay, story, character, device, app, economy or progression features.
- **PR #343 merged:** [Keep landscape controls clear of display cutouts](https://github.com/candy222006/the-neighbours-remaster/pull/343), squash merge commit `5297baad60e1cd2e8471b92a55af51ee5ba941db`. The short-landscape layout now respects left/right safe-area insets for the top bar, chapter label, dialogue region and bottom bar, and all safe-area edges for modal and cutscene overlays. Regression assertions were added in `tests/ui-orientation.test.mjs`.
- **Exact-head verification:** Verify game run [#2956](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52315416772) passed on `55f483c63859d85571abfc34dd591f298f80d520`: dependency installation, story/relationship validation, TypeScript checking and production build all succeeded. No Android device/manual visual test is claimed.
- **Static audit results on main before PR #343:** all Chapter One authored beats were reachable according to the existing story graph test; all routes terminate under the tested one-shot callback rule. All literal story condition flags checked across 16 story source modules had at least one writer. Static UI scan found 252 declared element IDs and 395 selector references; the only unmatched selector was `cutscene-overlay`, which is created dynamically by the cutscene renderer. No missing static UI target was found.
- **Repetition scan:** 215 substantial authored dialogue blocks across the 17 integrated story source files were checked for exact duplication and high three-word-phrase similarity; no exact duplicate long blocks or high-similarity pairs were found. This is a mechanical scan, not a substitute for a human editorial read. Semantic repetition, character voice and dialogue edits remain Avi-owned; do not rewrite authored story content under Mira's technical remit.
- **Scope boundary:** Existing unmerged narrative PR #283 remains Avi-owned and untouched. No asset inspection/modification, audio work, Android packaging or device testing was performed.
- **Next:** continue maintenance-only checks for landscape overflow, modal/content clipping, existing route/action wiring and save/load regressions. Fix confirmed defects in small verified batches, then move to the next maintenance issue without asking for routine approval. Do not resume feature roadmap work until Candy explicitly lifts the freeze.


## Current handoff override — 28 December 2026 (campaign-wide sparse-choice consolidation)

- **User direction:** only a few consequential story choices per chapter; ordinary conversations should not repeatedly interrupt the story with response menus, and missing an optional conversation must not hide mainline content.
- **Choice cadence target:** Chapters One–Seven = **4 / 7 / 3 / 3 / 2 / 3 / 4** major story/dialogue moments. Chapter Two is the longer two-week chapter. Ordinary activity choices (where to go, whether to attend, what to do with free time) remain life-simulation agency and are not counted as major dialogue choices.
- **Chapter One:** the four-choice editorial map remains gathering participation, resident-led task, group-support response and closing reflection; the Sunday family/solo/home route remains an activity decision. Runtime now has three actual Saturday tasks and six earned, one-shot Sunday callbacks. Twelve detailed callbacks and four non-task Saturday follow-ups are preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions or the People journal.
- **Chapter Two:** seven major moments remain: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58, C2-60. Secondary prompt-like dialogue in C2-22, C2-43, C2-44, C2-46, C2-47 and C2-49 was converted into continuous authored conversation. Remaining FLOWING DIALOGUE VARIATIONS labels are author-only alternatives, never player prompts. C2-26's game/talk/leave is optional activity flow, not another major story choice.
- **Chapter Three:** exactly three player-facing choice moments (C3-09, C3-11, C3-12). All routine dialogue variants were rewritten as continuous scenes. C3-11 stores one framing memory and C3-17 uses only its matching conditional callback. Sixteen designated main-story sections total approximately **12,493 all-branch scene-body words**, including mutually exclusive branches and stage directions; this is not a route count or verified playtime.
- **Chapter Four:** three major choices remain. Ordinary prompts in C4-01, C4-07, C4-15, C4-18 and C4-20, plus post-choice variants in C4-04 and C4-17, were converted into continuous dialogue.
- **Chapter Five:** two major choices remain. Secondary prompts in C5-14, C5-17, C5-20 and C5-21 were converted; C5-13's choice of where to spend time is ordinary gathering/activity freedom.
- **Chapter Six:** three major choices remain. Secondary prompts in C6-04, C6-05, C6-06, C6-07 and C6-11 were converted.
- **Chapter Seven:** four major choices remain. Secondary prompts in C7-09, C7-10, C7-12 and C7-15 were converted. The C7-15 invitation is an optional encounter, not a relationship gate.
- **Writer-only variants:** remaining FLOWING DIALOGUE VARIATIONS labels in Chapters Two and Four–Seven must be folded into authored conversation during integration; they must never render as player-choice menus.
- **Updated story/design files:** docs/CHAPTER-1-SCRIPT.md, docs/CHAPTER-2-SCRIPT.md, docs/CHAPTER-3-SCRIPT.md, docs/CHAPTER-4-SCRIPT.md, docs/CHAPTER-5-SCRIPT.md, docs/CHAPTER-6-SCRIPT.md, docs/CHAPTER-7-SCRIPT.md, docs/GAME-DESIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md and this handoff. Latest content commit before this handoff update: ba2daeb6e35f65a25301545978b38dfffb357fcc.
- **Repository state:** PR #224 remains the active open draft and is unmerged. Do not merge until the exact current head has a completed green verification run.
- **Scope:** narrative/design documentation only. No gameplay systems, runtime choice resolver, save behaviour, assets, tests, Android build, APK, device test or playthrough changed/performed. Chapter One's runtime remains to be consolidated later; do not claim the campaign-wide target is already implemented in the game.
- **Next:** resume meaningful mainline expansion and the consolidated stateful route audit. Do not review Mira's feature/system work until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter One and campaign-wide choice cadence)

- **User-facing goal:** a handful of meaningful story choices per chapter, not a menu in every conversation and not a fear that one missed side conversation hides the central story.
- **Campaign cadence target:** Chapter One 4; Chapter Two 7; Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4 major story-choice moments. Chapter Two's longer two-week structure justifies the higher count. These numbers exclude ordinary life-simulation activity choices such as going for a walk, choosing to stay home or deciding whether to attend an outing.
- **Chapter One editorial map:** four major moments are (1) the Friday/Saturday decision about joining the neighbourhood gathering, with one fair Saturday reconsideration; (2) choosing one resident-led Saturday contribution; (3) choosing how to support the group as the work winds down; and (4) the Sunday closing reflection. The Sunday family/solo/home route remains an activity decision, not a major dialogue choice. The lane WhatsApp invitation remains a separate explicit opt-in; the grandparents' deeper memory conversations remain optional discoveries.
- **Chapter One runtime status:** the current executable src/story/chapter-1.ts still contains many more choice arrays, including optional conversation topics and activity routing. This pass changes only the screenplay/design target; no Chapter One runtime data, choice resolver or tests were changed. A later narrative/runtime consolidation must turn routine dialogue menus into continuous conversation while preserving meaningful activity freedom and all route/recovery safeguards.
- **Chapter Three current count:** 16 designated main-story scene sections, approximately 12,495 all-branch scene-body words including mutually exclusive branches and stage directions. This is not a shortest-path count or verified playtime.
- **Updated files:** docs/CHAPTER-1-SCRIPT.md, docs/GAME-DESIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md and this handoff.
- **Scope:** narrative design and screenplay documentation only. No runtime code, tests, features, save behaviour, assets, Android build, APK, device test or playthrough changed/performed.
- **Next:** continue the same choice-density and dialogue-flow consolidation across the remaining chapters, then perform the full stateful route audit and mainline expansion. Do not review Mira's systems/features until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter Three sparse-choice and dialogue-flow pass)

- **User direction:** Keep only a few consequential dialogue choices per chapter. Ordinary conversations should flow without repeatedly opening a choice menu; the player should not feel they must inspect every conversation to avoid missing the central story.
- **Chapter Three choice map:** exactly three player-facing dialogue-choice moments remain: C3-09 (Meera's paid-use request), C3-11 (Candy's perspective on how Ananya frames the room-design trade-off), and C3-12 (Meera's consent boundary). All other first-draft response variants across the chapter have been converted into continuous dialogue or ordinary scene flow. A screenplay audit found exactly three CHOICE markers and no remaining FLOWING DIALOGUE VARIATIONS labels or 'Candy can ask' menu prompts.
- **C3-11 / C3-17 continuity:** C3-11 now records one of three narrative memories: c3-ananya-route-first, c3-ananya-flexibility-first or c3-ananya-tradeoff-first. C3-17 uses only the matching explanatory callback; if C3-11 was missed, it uses a neutral recap. Candy influences the framing of the explanation, not the client's decision or Ananya's professional ownership.
- **Chapter Three scenes:** C3-13 was consolidated into one continuous rehearsal progression: availability changes, one specific cue is identified and sent for testing; C3-20 carries the later full run. C3-17 was rewritten as a flowing handoff payoff. Ordinary dialogue variants in C3-01, C3-04–C3-06, C3-08, C3-10, C3-13, C3-15, C3-16, C3-19 and C3-20 no longer appear as menu-like screenplay blocks.
- **Chapter cadence audit:** Chapter Two has seven major moments (two existing PLAYER CHOICES anchors C2-01/C2-12 plus five additional CHOICE markers C2-28/C2-43/C2-47/C2-58/C2-60); Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4. This is the screenplay target, not proof of runtime implementation outside the already implemented Chapter Two foundation.
- **Route count correction:** Chapter Three now has 16 designated main-story anchors and approximately 12,542 all-branch scene-body words by mechanical section count. This includes mutually exclusive branches and stage directions, not a shortest-path count or verified playtime. Earlier campaign route totals in the matrix are retired pending a fresh consolidated path audit; the eight-hour normal-playthrough target remains unmet.
- **Files changed in this pass:** docs/CHAPTER-3-SCRIPT.md; docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md; this handoff.
- **Scope:** story screenplay and narrative documentation only. No runtime choice resolver, flags, schedule, save behaviour, feature, asset, tests, Android build, APK, device test or playthrough was changed/performed by this pass.
- **Next:** continue the same sparse-choice audit through remaining screenplay material, then resume mainline expansion and the full consolidated route audit. Do not start reviewing Mira's feature/system work until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter Two choice-map correction)

- Corrected the Chapter Two choice count to **seven**, not five: existing implemented anchors C2-01 and C2-12, plus screenplay anchors C2-28, C2-43, C2-47, C2-58 and C2-60.
- C2-01 and C2-12 remain the two core shared-space decisions already implemented in the current story foundation. The other five are the intended additional consequential moments for the screenplay consolidation pass.
- Updated docs/CHAPTER-2-SCRIPT.md and docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md. No runtime code changed.
- Chapter Two remains a longer two-week chapter; seven major choices are still sparse relative to its full scene count. Optional ordinary conversations are not intended to create additional menus after the later story pass.


## Current handoff override — 28 December 2026 (grandparents' evening scene flows without a menu)

- **C2-32 — The hour when nobody stops:** converted the seat-position exchange into a single natural sequence. Ajja and Ajji make a small temporary adjustment themselves; Candy is not asked to choose or mediate. The scene then continues into the existing longer-stay family conversation.
- This preserves the household's comfortable disagreement and the rule that Candy is not assigned a chore or made responsible for resolving it.
- **C2-26 — A game without a host** also remains a continuous, menu-free encounter after its rewrite. C2-58 retains the meaningful invitation decision and conditional callback.
- **Updated:** docs/CHAPTER-2-SCRIPT.md. No runtime keys, flags, schedules, resolver logic or save behaviour changed.
- **Next:** continue the chapter-by-chapter dialogue-flow conversion and meaningful mainline expansion. The 5–6-hour Chapter Two target and eight-hour campaign route remain unmet.


## Current handoff override — 28 December 2026 (Rohan scene converted to continuous dialogue)

- **C2-26 — A game without a host:** rewritten as one continuous, menu-free encounter. Candy and Rohan play a short round, talk about group hosting and responsibility, and leave the friendship open to another game or conversation without a scheduled commitment.
- The four C2-58 invitation outcomes remain mutually exclusive and are used only as one conditional callback. If C2-58 was missed, C2-26 remains self-contained. No new flag, runtime key, system or schedule was added.
- Updated docs/CHAPTER-2-SCRIPT.md and the Rohan continuity entry in docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md.
- **Choice cadence remains:** Chapter Two 5; Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4. The remaining first-draft response variants are not player prompts and will be converted to flowing dialogue as consolidation proceeds.
- **Next:** continue the mandatory route expansion and convert the highest-value ordinary scenes from branching response variants into natural dialogue. The Chapter Two 5–6-hour target and whole-campaign eight-hour normal-playthrough target remain unmet.
- **Scope:** narrative screenplay/documentation only. No runtime implementation, automated tests, Android build, APK, device test or playthrough was performed in this turn.


## Current handoff override — 28 December 2026 (Chapter Two dialogue-choice consolidation)

- **Chapter Two choice map:** five intended player-facing moments remain: C2-28 (reversible shared-space next step), C2-43 (Devika's agreement boundary), C2-47 (Meera's consent decision), C2-58 (Rohan's invitation approach), and C2-60 (Isha's design perspective).
- **All other provisional Chapter Two CHOICE blocks** are now labelled as flowing-dialogue variations, not player prompts. This applies to the first-draft screenplay and is a target for the later consolidated screenplay/runtime pass; it does not claim the current partial runtime already follows the new cadence.
- **Updated files:** docs/CHAPTER-2-SCRIPT.md and docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md.
- **Next:** continue the mainline route expansion and integration. The 5–6-hour Chapter Two target and eight-hour normal-playthrough campaign target remain unmet. Chapter One's current runtime/story interaction density still needs its own audit.
- **Scope:** narrative documentation only; no runtime choice resolver or save behaviour changed.


## Current handoff override — 28 December 2026 (chapter choice cadence and final-chapter consolidation)

- **Branch:** story/chapter-three-first-draft; PR #224 remains the active narrative PR.
- **Creative direction clarified by Candy:** only a few important dialogue choices per chapter. Ordinary conversations should flow without repeated response menus; the player should not fear missing central story because they chose one answer.
- **Authoritative choice map:** Chapter Three 3 moments (C3-09, C3-11, C3-12); Chapter Four 3 (C4-04, C4-17, C4-19); Chapter Five 2 (C5-11, C5-14); Chapter Six 3 (C6-07, C6-11, C6-12); Chapter Seven 4 (C7-07, C7-12, C7-18, C7-19). Other draft choice blocks in those scripts are now labelled as flowing-dialogue variations, not player prompts. Chapter Three's two C3-11 draft prompts are consolidated to one intended decision.
- **Chapter Seven correction:** C7-18 owns the final open-afternoon choice. C7-19 is now an evening-only campaign close with one reflective choice; it no longer repeats C7-18's afternoon menu.
- **Design docs updated:** docs/GAME-DESIGN.md, docs/LONGFORM-NARRATIVE-CAMPAIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md, and docs/CHAPTER-3-SCRIPT.md through docs/CHAPTER-7-SCRIPT.md.
- **Scope:** screenplay and design documentation only. No runtime scene keys, flags, resolver logic, save data, features or assets changed. This is not a claim that Chapters Three–Seven are playable.
- **Next:** continue consolidating and meaningfully expanding the mandatory mainline route; Chapter Two's 5–6-hour target and the full campaign's eight-hour normal-playthrough target remain unmet. Later audit Chapters One and Two for the same low-friction choice philosophy.
- **Verification:** check exact-head GitHub Actions after the documentation updates. No Android build, APK, device test or manual playthrough is claimed.


## Current handoff override — 27 December 2026 (Chapter Two continuation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Chapter Two screenplay/source updates in this continuation end at commit `4415e436d2483c3c367de4a78b990218e7f4cbe1`.
- **Chapter Two master screenplay:** `docs/CHAPTER-2-SCRIPT.md` now contains **29 designated mainline scene units** totalling approximately **45,849 screenplay words** by mechanical section count. This includes mutually exclusive choice branches, stage directions and scene framing; it is not a player-facing shortest-route count or proof of playtime.
- **New Chapter Two mainline material:** C2-42–C2-56 are integrated into the master and chronological map. C2-42 deepens Deepa's child-centred perspective; C2-43 clarifies Devika's walking-route wording; C2-44 establishes Kiran's evidence/professional-boundary distinction; C2-45 records Kavitha and Sandeep's actual availability without treating absence as consent; C2-46 advances Ananya's layout comparison; C2-47 gives Meera an editorial consent/caption decision and a conditional resident-to-resident exchange with Isha; C2-48 introduces Tara's rehearsal-feedback process; C2-49 introduces Isha's design approach; C2-50 gives Candy and Ajji a shared morning-market outing with the established vendors Ramesh and Leela; C2-51 advances Ananya's independent client-work process; C2-52 gives Candy a first unhurried visit to Corner Café with Nikhil; C2-53 shows Devika's independent work-boundary decisions; C2-54 introduces Kavya's bakery rhythm and small-batch choice; C2-55 lets Candy join Ajja's existing lake-walk routine; C2-56 reconnects Candy with Ravi Stores through the grandparents' long-standing relationship. C2-01/C2-12 and the Ajja/Ajji beats C2-32/C2-37 were also expanded.
- **Continuity repair:** C2-37 now follows the earlier C2-48 recording decision instead of acting as though Tara's first choice never happened. C2-22 and C2-25 carry Devika's narrower route wording consistently. A schedule audit corrected five windows against `WEEKLY_SCHEDULE`: C2-50 is Tuesday 16 June afternoon (Ajji's market slot); C2-48 is Friday 19 June evening (Tara's home window); C2-55 is Friday 19 June afternoon (Ajja's lake walk); C2-42 is Monday 22 June morning (Deepa at Shetty home); and C2-46 is Tuesday 23 June morning (Ananya at home). Leela is busy at the market in the afternoon, so her greeting in C2-50 is brief while Ramesh carries the produce exchange. Meera and Isha's resident-to-resident design/photography exchange from C2-N02 is integrated conditionally into C2-47, without forcing Isha into Meera's morning schedule.
- **Chapter Two duration remains unmet:** the approved target is 5–6 hours of player-facing main authored story (72,000–86,400 words at 240 wpm). The current 38,556 figure is all-branch screenplay text and must not be treated as route duration. Continue adding meaningful mainline progression and later perform a route-by-route count; do not pad with errands, free-roam or optional content.
- **Scope:** narrative screenplay/documentation only. These new C2-42–C2-50 additions are not runtime-implemented by this work. No tests, build, browser playthrough or Android-device validation is claimed.
- **Next:** continue selective Chapter Two story integration and meaningful mainline expansion, then audit route accessibility and chronology before dialogue polish. Do not line-polish dialogue yet.

---

## Current handoff override — 27 December 2026 (Chapter Seven consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `4cb6c490de33153664cda5ca7456924e418ada04`.
- **Chapter Seven master screenplay:** `docs/CHAPTER-7-SCRIPT.md` now has 19 numbered scenes. Thirteen designated main-story anchors contain approximately **6,626 screenplay words** by mechanical count, including choice branches and stage directions. This is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** C7-01 is an ordinary-house opening; C7-02 Ananya's room/project continuation is conditional on the actual earlier outcome; C7-03 Meera's new photo folder continues her work without forcing publication; C7-05 Isha's new direction carries the completed/unfinished prior-project branch; C7-07 Rohan's availability and game-night hosting boundary are integrated; C7-08 Tara's music arrangement and larger-role decision remain hers; C7-09 Deepa's garden boundary and C7-10 Kiran's work-life boundary continue independently; C7-12 lets Candy choose between Ajja's walk, Ajji's garden or his own plan.
- **Final-week integration:** C7-14 incorporates C7-M01's non-binding next-afternoon choice; optional C7-15 incorporates C7-M02 as Rohan's single Wednesday-evening café invitation; C7-16 is an optional familiar-place callback; C7-17 is a Saturday-afternoon square convergence with Ananya, Meera and Devika only (or Candy-only fallback); new C7-18 is the final-afternoon player choice; C7-19 is the separate evening close and incorporates C7-M03 plus the house-continuation/no-ultimatum material.
- **Companion integrations:** C7-X01 into C7-01; X02 conditionally into C7-02; X03 into C7-03; X06 into C7-07; X07 into C7-08; X08 conditionally into C7-05; X09 into C7-17; X12/X13/X16 into C7-18/C7-19; X15 into C7-16. X04, X05, X10, X11 and X14 remain optional or unintegrated as documented in `docs/CHAPTER-7-EXTENDED-SCENES.md`.
- **Schedule/chronology:** C7-01 Mon 1 Feb morning at grandparents; C7-02 Thu 4 Feb evening at Ananya's; C7-03 Mon 8 Feb evening at Meera's; C7-04 Thu 11 Feb evening optional at Devika's; C7-05 Sat 20 Feb morning at Shetty home; C7-06 Sat 20 Feb afternoon optional at Shetty home; C7-07 Tue 23 Feb evening at Nayak home; C7-08 Wed 24 Feb afternoon at Nayak home; C7-09 Thu 4 Mar morning at Shetty home; C7-10 Fri 12 Mar evening at Shetty home; C7-11 Sun 7 Mar morning optional at Nayak home (Sandeep's around window); C7-12 Wed 17 Mar morning at grandparents; C7-14 Mon 19 Apr morning at grandparents; C7-15 Wed 21 Apr evening at Corner Café (Rohan); C7-16 Thu 22 Apr optional familiar place; C7-17 Sat 24 Apr afternoon at square (Ananya/Meera/Devika); C7-18 Fri 30 Apr afternoon player-selected; C7-19 Fri 30 Apr evening at grandparents.
- **Continuity:** No full-cast farewell, forced career/education/romance/move-out/permanent-stay decision, universal character-arc completion or permanent neighbourhood routine. C7-17 never forces Deepa, Kiran, Isha, Tara, Rohan, Sandeep or the grandparents into the square. C7-18 afternoon and C7-19 evening are separate scenes; no scene crosses a world-period advance.
- **Scope:** Screenplay/documentation only. No runtime scene keys, flags, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed.
- **Verification:** Recheck exact-head Actions after this handoff commit. PR #224 remains draft/unmerged; do not merge without exact-head CI green.
- **Next:** Run a cross-chapter chronology, knowledge, schedule and route-accessibility audit across Chapters One–Seven. Recalculate the shortest complete main-story path, identify the remaining duration gap, and expand only genuine central progression. Dialogue polish remains deferred until the stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Six consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `46b99ea1efc745604d893784c1e90ae4a61853ab`.
- **Chapter Six master screenplay:** `docs/CHAPTER-6-SCRIPT.md` now has 16 numbered scenes. Ten designated main-story anchors contain approximately **5,429 screenplay words** by mechanical count, including choice branches and stage directions. This is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** C6-05 uses an old photograph to introduce Ajji's memory of the preparation and workload behind the old outing; C6-06 preserves Ajja's different memory; C6-07 gives them a joint conversation and decision. C6-11 is the shared route decision; C6-12 is a conditional, weather-sensitive outing; C6-13 is a self-contained follow-up whether Candy attended or stayed home; C6-15 deepens Meera's personal photography thread; C6-16 is now a main-story close.
- **Selective integrations:** C6-X01 is folded into C6-05; C6-X05 into C6-15. C6-M01 is consolidated into C6-11/C6-12; C6-M02 (“The route is not the memory”) into C6-13. C6-X07 is redundant with C6-05–C6-07; C6-X09 is covered by C6-11–C6-13; C6-X10 is covered by C6-16. Other extended scenes remain optional. The duplicate C6-M02 ID for Bhoora's separate pet-walk candidate is corrected to **C6-PET-01** and remains optional, not a new pet-care task.
- **Schedule/chronology:** C6-02 is Thu 3 Dec (Ananya home evening); C6-04 Thu 10 Dec (Devika home evening); C6-05 Fri 18 Dec and C6-06 Sun 20 Dec at grandparents' home; C6-07 Tue 22 Dec at grandparents' home; C6-11 Mon 28 Dec evening; C6-12 Tue 29 Dec morning if weather permits; C6-13 Wed 30 Dec or the morning after a weather-postponed outing; C6-15 Fri 29 Jan at Meera's home; C6-16 Sun 31 Jan night. Optional C6-03 uses Meera's Wednesday-morning window; C6-14 uses Devika's Thursday-evening home window.
- **Continuity rules:** The outing is not a recurring schedule or a test of Candy's attendance. Weather postponement is a valid outcome. No universal holiday observance is assumed. The grandparents' memories remain distinct; Meera's private-person photography choice remains hers. Existing Lakshmi/Nandini family-call stages are not reset or auto-completed.
- **Scope:** Screenplay/documentation only. No runtime scene keys, flags, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed.
- **Verification:** Recheck exact-head Actions after this handoff commit. PR #224 remains draft/unmerged; do not merge without exact-head CI green.
- **Next:** Continue Chapter Seven consolidation, then build the cross-chapter chronology/knowledge/accessibility matrix and measure the shortest coherent campaign route. Dialogue polish remains deferred until all chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Five consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `5c6c96feb472d412d940fa94b8fd51f04261a9a3`.
- **Chapter Five master screenplay:** `docs/CHAPTER-5-SCRIPT.md` now has 21 numbered scene sections (C5-01–C5-21, with C5-18–20 retaining their original IDs). The 10 designated main-story anchors contain approximately **6,435 screenplay words** by mechanical count. This includes choice branches and stage directions; it is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** Expanded C5-01 into an outcome-aware review that preserves all four Chapter Two trial outcomes; C5-07 now carries Kabir's feedback/unfinished-model decision as a main-story beat; C5-11–C5-14 establish the event boundaries, preparation, variable attendance and responsibility disagreement; C5-16 now has one closing choice and returns props/responsibility to their owners; C5-17 retains a self-contained attended/missed aftermath; new C5-21 consolidates the post-event resident review and the decision to try one reversible change or add nothing; C5-20 is the 30 November main-story close.
- **Companion integrations:** C5-X04 is folded into C5-05 (readable invitation without implied volunteer duty); C5-X05 into C5-06 (photographic consent and the option to participate without documenting); C5-M02 into C5-07 (Kabir's model remains child-led); C5-M01 and C5-M04 are consolidated into C5-21. C5-M03 is not promoted because its fixed-duty question duplicates C5-14. C5-X07 is source material for C5-13, not a second event trigger. C5-X01, X02, X03, X06 and X08 remain optional/unintegrated as recorded in `docs/CHAPTER-5-EXTENDED-SCENES.md`.
- **Schedule reconciliation:** C5-01 uses Saturday afternoon 3 October with the square's Ananya/Meera/Devika window; C5-05 uses Isha's Tuesday-afternoon home window; C5-06 moved to Meera's Wednesday-evening home window; C5-07 uses Kabir's Saturday-afternoon Shetty-home window; C5-11 uses the Saturday-morning 24 October square window shared by Ananya/Meera/Devika; C5-12–16 are a story-specific event-presence override with variable attendance; C5-21 uses the Saturday-morning 14 November square window shared by Ananya/Meera/Devika; C5-20 closes Monday 30 November at the grandparents' home. Deepa and Kiran are not invented as co-present in C5-21; their earlier contributions are referenced only when established.
- **Creative/continuity rules:** No permanent rota, caretaker, committee, repair promise, recurring event, blanket photo consent or automatic volunteer role. Candy is not made the event organiser. The Chapter Two trial outcome is preserved; the open afternoon is small and optional. Missed scenes do not create false knowledge or commitments.
- **Scope:** Screenplay and narrative-documentation changes only. No runtime keys, flags, resolver behaviour, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed for this documentation-only pass.
- **Verification:** Exact-head Actions was queued on `9baf80e140cfc53576a8c737dcc17b65509eb94d` before the final C5-20 and handoff commits; check the new exact head after this update. PR #224 was open, draft and mergeable at the last inspection. Do not merge without exact-head CI green.
- **Next:** Continue the same consolidation through Chapters Six and Seven, then build the consolidated chronology/knowledge/accessibility matrix and measure the shortest coherent campaign route. Dialogue polish remains deferred until the stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two and Three consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `c9aa933e2e94e63e696ccdf20bf5db24793f0b81`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Chapter Two optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Chapter Two companion integration:** C2-V05's post-trial departure reflection is now a conditional closing beat inside existing C2-12, not a new encounter. C2-V01 feeds C2-29; C2-V02 into C2-22; C2-V03 into C2-21. C2-W01's rain observation is retained as Candy-only C2-23; C2-W02 and C2-W05 feed C2-28; C2-W04 feeds C2-22; C2-N04 feeds optional C2-41; C2-N05 feeds C2-32. Redundant or schedule-invalid pair scenes are explicitly not promoted.
- **Chapter Three master screenplay:** approximately **17,628 total screenplay words**, with **13 designated main-story scene sections containing 11,000 words** by mechanical count. These include all branch text and stage directions, not a player-facing shortest-route count.
- **Chapter Three mainline candidate integration:** C3-M01 into C3-14; C3-M02 into C3-11 and C3-17; C3-M03 into C3-13 and C3-20; C3-M04 into C3-18. They are replacements/expansions, not extra encounters.
- **Chapter Three extended-scene integration:** C3-X01–X05 are folded into C3-02, C3-05, C3-03, C3-04 and C3-06; C3-X08 into C3-14; C3-X10 into C3-16. C3-V02 is integrated into C3-08. C3-V05 is integrated into optional C3-X06. C3-U01, C3-U02 and C3-U05 are integrated into C3-17; C3-U03 into C3-08; C3-U04 into C3-V03.
- **Chapter Three schedule reconciliation:** checked against `WEEKLY_SCHEDULE` and the four world periods in `src/world/daily-loop.ts`. C3-05 begins at Meera's Wednesday-morning green-path window and then uses a story-specific market outing; C3-09 and C3-12 are Monday/Friday morning green-path recovery opportunities. C3-08 is Kiran-only at the Shetty home; C3-10 uses Meera's written question rather than inventing a Thursday-evening meeting. Tara/Rohan scenes use their Wednesday-evening café and Friday-evening home windows. C3-15 is a Saturday-afternoon square sharing with only scheduled residents. C3-16 uses Sunday evening family presence only if it does not pre-empt a higher-priority grandparent arc.
- **Optional Chapter Three material:** C3-X06 (Friday evening Week Three, Nayak home), C3-X07 (Sunday afternoon Week Four, lake path with Ajja), C3-X09 (Tuesday evening Week Four, tea stall with Meera), C3-V01 (Tuesday morning Week Two, Ananya home), C3-V03 (Saturday morning Week Three, Deepa at Shetty home), C3-V04 (Thursday evening Week Four, Devika home), and C3-U06 (Sunday morning Week Four, Deepa at Shetty home). These do not gate main-story outcomes.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. Chapter Two's 19,626 words include branches and stage directions and remain far below that target. Chapter Three's 11,000 main-story section words are also an all-branch count. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue meaningful mainline expansion without padding or duplicating scenes.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choices remain hers and her group's. Meera controls her photography and consent decisions. Ananya owns her professional recommendation and handoff.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue selective consolidation and meaningful mainline expansion across Chapters Four–Seven, then count the shortest complete campaign route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two companion consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `5f818b11c26e2553589d289402797916071b1ff0`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Companion material selectively integrated:** C2-V05's post-trial departure reflection is now a conditional closing beat inside existing C2-12, not a new encounter. C2-V01 feeds C2-29; C2-V02 into C2-22; C2-V03 into C2-21. C2-W01's rain observation is retained as Candy-only C2-23; C2-W02 and C2-W05 feed C2-28; C2-W04 feeds C2-22; C2-N04 feeds optional C2-41; C2-N05 feeds C2-32. Redundant or schedule-invalid pair scenes are explicitly not promoted.
- **Deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-32 (grandparents' household rhythm); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening; C2-41 uses Deepa and Kabir Sunday morning at the Shetty home.
- **C2-28 split:** Sunday morning green-path and afternoon square observations are independent segments. The optional C2-41 Shetty-home route replaces the morning green-path visit for players choosing that location. The afternoon can run after either route or if the morning was missed. Runtime must use separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue deepening the remaining structural scenes and selectively integrate distinct companion material; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two narrative deepening)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `4815becbd2d0372ee433798ddf9dac25e53337cd`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Newly deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-32 (grandparents' household rhythm); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening; C2-41 uses Deepa and Kabir Sunday morning at the Shetty home.
- **C2-28 split:** Sunday morning green-path and afternoon square observations are independent segments. The optional C2-41 Shetty-home route replaces the morning green-path visit for players choosing that location. The afternoon can run after either route or if the morning was missed. Runtime must use separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue deepening the remaining structural scenes and selectively integrate distinct companion material; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two narrative deepening)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `44f3ed4f8f0741435bb2fd336f2777b6069b06fc`.
- **Chapter Two mainline map:** now **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Newly deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening.
- **C2-28 split:** now explicitly has two independent scene segments: Sunday morning green-path comparison and Sunday afternoon square comparison. The afternoon can run if the morning was missed and supplies a neutral recap. Runtime must implement separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the remaining structural scenes and continue continuity/schedule review; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two schedule-aware consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `f735976bba292b214aa3edd9990e94bd29e01a6a`.
- **Structural work:** Chapter Two's provisional material is now consolidated into **17 standalone schedule-aware scene units**: C2-15–C2-26, C2-28, C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **10,039 words** by mechanical count. This is all-branch screenplay text, not player-facing route length.
- **Integrated cross-references:** C2-27 is folded into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra schedule triggers or encounters.
- **Schedule reconciliation:** checked against `WORLD_PERIODS = MORNING / AFTERNOON / EVENING / NIGHT` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. The map now places Ajja, Basavaraj, Meera, Devika, Ananya, Kabir, Kiran, Isha, Rohan and Tara in windows consistent with their current routines. Where no named resident is available, the scene uses Candy's observation or a written note instead of inventing attendance.
- **Multi-period caution:** C2-28 links a Sunday morning observation on the green path with an afternoon observation at the square. It needs a safe split trigger/resume rule before runtime implementation; do not implement it as a single scene that assumes the player can remain in two periods.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm. The current 17 scene units are short structural passes and are far below the target. Earlier larger counts were inflated by repeated explanatory passages, which have been removed. The remaining gap must be filled with distinct character development and meaningful interactions, not restored padding.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations and relationship thresholds do not gate mainline information. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the 17 schedule-aware scene units with meaningful interactions and consequences; then perform a shortest-route word count and continuity audit before integrating them into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two schedule-aware consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `1d914965f1a495e4b0701bf57fc6a9f1216fd31a`.
- **Structural work:** Chapter Two's provisional material has been consolidated into **18 standalone scene units**: C2-15–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **10,323 words** by mechanical count. This is all-branch screenplay text, not player-facing route length.
- **Integrated cross-references:** C2-30 is folded into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra schedule triggers or encounters.
- **Schedule reconciliation:** checked against `WORLD_PERIODS = MORNING / AFTERNOON / EVENING / NIGHT` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. The mainline map now places Ajja, Basavaraj, Meera, Devika, Ananya, Deepa, Kiran, Isha, Rohan and Tara in windows consistent with their current routines. Where no named resident is available, the scene uses Candy's observation or a written note instead of inventing attendance.
- **Multi-period caution:** C2-28 links a Sunday morning observation on the green path with an afternoon observation at the square. It needs a safe split trigger/resume rule before runtime implementation; do not implement it as a single scene that assumes the player can remain in two periods.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm. The current 18 scene units are short structural passes and are far below the target. Earlier larger counts were inflated by repeated explanatory passages, which have been removed. The remaining gap must be filled with distinct character development and meaningful interactions, not restored padding.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations and relationship thresholds do not gate mainline information. C2-40 is not a second ending.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the 18 schedule-aware scene units with meaningful interactions and consequences; then perform a shortest-route word count and continuity audit before integrating them into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two structural consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `910fbbfed9d3b250af480db13afd5e890768742a`.
- **Narrative work:** structurally consolidated Chapter Two mainline candidates C2-15–C2-39 in `docs/CHAPTER-2-MAINLINE-EXPANSION.md`. The pass removes repeated explanatory loops and gives each scene one clear dramatic task. It preserves the schedule-dependent cast fallbacks and avoids treating Candy as organiser, designer, lawyer, caretaker or technical inspector.
- **Distinct progression retained:** Ajja/Candy's bounded observation; local route knowledge; Meera's photo/consent boundary; Devika's wording and responsibility boundary; Ananya's entrance, shade and layout comparisons; Deepa/Kabir's child-use perspective; Kiran's technical-report boundary; Isha's notice design; Kavitha/Sandeep's realistic availability; Rohan's unstructured friendship; Tara's rehearsal decision; trial preparation, first result, busy-hour observation and one limited revision.
- **C2-40:** no longer a separate mandatory scene. It is an integration note; only route-accurate closing material may be folded into the existing C2-14 date-boundary transition.
- **Current draft size:** 25 standalone scene sections contain approximately **15,763 words** by mechanical count; including the C2-40 integration note gives approximately 16,267. These are all-branch screenplay words, not player-facing route words. The approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm; the current material is far below that target.
- **Editorial conclusion:** earlier aggregate counts were inflated by repeated explanatory blocks. Removing padding is necessary, but it exposes a substantial content gap. Continue by adding distinct character developments and meaningful scene interaction, not by restoring repetitive paragraphs. A shortest coherent route count has not yet been completed.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue reviewing the Chapter Two material for repeated dramatic work, then deepen the strongest scenes with concrete interactions and consequences. Integrate selected material into the master screenplay only after the route is coherent. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `6b3c7d504eb86596840292cc42b351ab1fb77675`.
- **Narrative work:** structurally revised `docs/CHAPTER-2-MAINLINE-EXPANSION.md` scenes C2-15, C2-16 and C2-17. C2-15 now centres on one bounded observation Ajja and Candy witness at the square; C2-16 centres on choosing routes according to actual needs, with schedule-dependent Shankar/Basavaraj casting; C2-17 centres on the difference between documenting a layout and claiming consent or agreement. Removed repeated explanations and duplicate endings from these scenes.
- **Current draft size:** 26 candidate scenes remain. A fresh mechanical recount is approximately **41,945 words across the scene sections** after these edits. This is all-branch screenplay text, not player-facing route length; it includes alternatives and stage directions. It does not establish the approved Chapter Two 5–6-hour target.
- **Editorial principle:** repeated explanation is not main-story duration. Continue checking C2-18–C2-40 for distinct dramatic turns and actual playable progression. The shortest coherent route still needs an explicit count; the eight-hour campaign target remains unmet.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue the same consolidation pass through C2-18–C2-40, then integrate selected mainline progression into the master Chapter Two screenplay and perform the route/knowledge/schedule audit. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest head after this pass:** `56e38355f7b707079912734a5abd456355cb0537`.
- **Latest exact-head Actions:** workflow run #1673 was queued when checked. Do not claim a pass until it completes on this exact SHA.
- **Narrative work:** revised `docs/CHAPTER-2-MAINLINE-EXPANSION.md` scenes C2-15 and C2-16. C2-15 now centres on one bounded observation Ajja and Candy actually witness at the square; it no longer repeats the same “different hours / observe before deciding / Candy can choose his own routine” point in several separate endings. C2-16 now uses one distinct tea-stall exchange about choosing routes for actual needs, with Shankar/Basavaraj cast fallback; removed repeated road-closure, familiarity and “notice should be clear” passages that duplicated later scenes.
- **Current draft size:** 26 candidate scenes remain. A fresh mechanical recount is approximately 43,311 words across the scene sections after the edits. This is all-branch screenplay text, not player-facing route length; it includes alternatives and stage directions. Do not use it as evidence of the approved Chapter Two 5–6-hour target.
- **Editorial principle:** repeated explanation is not main-story duration. Continue checking the remaining 24 scenes for duplicated beats, distinct dramatic work, and a genuine playable path before expanding the route. The shortest coherent route still needs an explicit count; the eight-hour campaign target remains unmet.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue scene-by-scene consolidation of C2-17–C2-40, then integrate the selected mainline progression into the master Chapter Two screenplay and perform the route/knowledge/schedule audit. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter One prologue screenplay draft)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative work:** Added a structural prologue (P01–P04) to `docs/CHAPTER-1-SCRIPT.md`, immediately before the existing Monday arrival section. It frames the longer stay as a choice Candy makes after an invitation from his grandparents, with immediate-family support and no crisis/escape premise. It defines meaningful motivation choices and gives the arrival/first-grandparent exchanges clearer dramatic jobs.
- **Audit:** `docs/PROLOGUE-INTRO-AUDIT.md` now records that this first structural screenplay draft exists.
- **Dialogue polish:** Deliberately deferred until the chapter stories are consolidated, as requested. The new prologue is not runtime-playable; no runtime scene keys, flags, messages, schedules, save data or assets changed.
- **Next:** Continue campaign consolidation, treating the prologue as the opening foundation. Reconcile character knowledge and chronology across Chapters One–Seven; then perform the unified dialogue voice pass and only later implement the opening.
- **Verification:** The branch has advanced since the last verified exact-head CI run. Check exact-head Actions before claiming a pass. No playthrough, Android-device test or playtime result is claimed.

## Current handoff override — 27 December 2026 (prologue and opening audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Exact-head verification before this audit:** GitHub Actions run #1667 completed successfully on prior head `3fb22612b3ff187bd6ebe17e9042462ef8235dbb`. The audit commit advances the branch; check a matching run before claiming current-head CI.
- **Opening review:** `docs/PROLOGUE-INTRO-AUDIT.md` records the review of `src/story/chapter-1.ts`, the Chapter One screenplay and canon/voice documents.
- **Finding:** Chapter One has no separate prologue. The playable opening begins directly with the car entering the lane and does not explain why Candy is coming now or why this is an extended stay. Early choices mostly vary generic greeting/traffic/coffee tones rather than establishing his motivation or specific family history.
- **Proposed direction (not locked canon):** grandparents invite Candy for a genuinely extended stay; he willingly accepts to spend unhurried time with them and get to know the neighbourhood beyond his occasional childhood visits. His family supports the arrangement. No crisis, family breakdown, ultimatum, career/education premise or escape narrative.
- **Next narrative action:** integrate a short playable prologue and rebuild the arrival's choice architecture during campaign consolidation. Dialogue polishing remains deliberately deferred until all chapter stories are stitched together.
- **Scope of this audit:** documentation only. No runtime scenes, flags, schedules, save data, assets or dialogue were changed. The new prologue is not playable.
- **PR status:** PR #224 remains open, draft and unmerged. No merge is authorized by this audit.

## Current handoff override — 27 December 2026 (Chapter Two mainline expansion pass)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest observed exact-head verification:** run #1621 passed on an earlier PR head. New Chapter Two commits have since advanced the branch; exact-head CI must be checked again. Do not claim that the current head has passed until the matching run is available.
- **Campaign material:** seven master chapter scripts, 41 companion/expansion files across Chapters Two–Seven, the campaign mainline expansion draft, and the new Chapter Two mainline expansion document.
- **Companion total:** 294 additional scenes / 96,834 raw words across 41 files. The separate campaign mainline expansion draft has 17 candidate scenes and extended branches; use as replacement/expansion candidates, not duplicates to stack.
- **Chapter Two new draft:** `docs/CHAPTER-2-MAINLINE-EXPANSION.md` contains 26 provisional mainline scene candidates (C2-15–C2-40), approximately **45,753 scene-body words** across dialogue, stage directions and choice branches. These are not player-facing route words and are not included in the earlier aggregate recount. They are not implemented; windows, cast fallbacks and resolver priority remain provisional.
- **Chapter Two duration target:** user-approved **5–6 hours of main authored story on a normal playthrough**, excluding free-roam, travel, everyday activities and optional encounters (72,000–86,400 player-facing words at 240 wpm). Current new draft is an initial pass and does not meet or verify the target. Deepen route content and measure the shortest coherent path; do not promote optional scenes or pad.
- **Aggregate first-draft benchmark:** exceeded in an earlier consistent recount (at least 118,261 working story-body words) before the new Chapter Two expansion. The current aggregate has not been recounted. This measure includes dialogue, choice text and stage directions, excludes headings, metadata and integration notes, and is not proof of route playtime.
- **Current whole-campaign mainline estimate before integrating the new Chapter Two draft:** approximately 32,471 words on Chapter One's shortest declared path, or 39,979 on its longest declared path (about 135–167 minutes at 240 wpm). This is an upper estimate including choice branches and stage directions. The eight-hour normal-route target remains unmet.
- **Chapter Three:** 13 main-story anchors / approximately 6,397 words.
- **Chapter Four:** 13 main-story anchors / approximately 5,605 words.
- **Chapter Five:** 8 main-story anchors / approximately 3,710 words.
- **Chapter Six:** 11 main-story anchors / approximately 4,403 words.
- **Chapter Seven:** 12 main-story anchors / approximately 5,495 words.
- **Scope:** screenplay and narrative-planning documentation only. No runtime scene keys, flags, schedules, resolver behaviour, save data, features or assets changed. Chapters Three–Seven remain unimplemented; C2-15–C2-40 are also not implemented.
- **Next:** continue deepening the Chapter Two normal route towards its approved 5–6-hour target, then reconcile schedule/accessibility and measure the shortest route. No playthrough, Android validation or playtime result is claimed.

## Previous handoff update — 27 December 2026 (Chapter Two Kabir model-town scene)



- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Campaign material:** seven master chapter scripts, 41 companion/expansion files across Chapters Two–Seven, and one campaign mainline expansion draft.
- **Companion total:** **294 additional scenes / 96,834 raw words across 41 files**.
- **Mainline expansion draft:** `docs/CAMPAIGN-MAINLINE-EXPANSION-DRAFT.md` contains 17 distinct mainline candidate scenes plus extended dialogue branches, approximately 11,632 raw / 10,810 story-body words. Treat these as replacement/expansion candidates, not as additional scenes to stack on equivalent master-script scenes.
- **Working first-draft total:** approximately **152,888 raw document words** and **116,944 story-body words**, 1,744 above the 115,200 benchmark. This scene-body measure includes dialogue (including bold speaker lines), choice text and stage directions, and excludes headings, metadata and integration-note sections. It is not a clean player-facing dialogue count or proof of normal-route playtime.
- **Initial audit:** `docs/NARRATIVE-CONSOLIDATION-AUDIT.md` records chapter inventory, repeated-beat clusters, Chapter Two resolver/route facts, date gaps and the limits on route/playtime claims. This is an initial editorial audit, not a complete line-by-line or playtest certification.
- **Preflight ID corrections:** Chapter Four sixth-pass scenes now use `C4-U01`–`C4-U08`; Chapter Six sixth-pass scenes now use `C6-U01`–`C6-U06`. These avoid collisions with earlier passes; no runtime IDs changed.
- **Next:** consolidate repeated material selectively, starting with Chapter Three's Ananya/Meera threads, Chapter Four's Nandini project, Chapter Five's shared-space/Kabir threads, Chapter Six's outing and Chapter Seven's repeated closure beats. Then build route/knowledge matrices before exact schedule/flag integration.
- **Scope:** documentation-only. No runtime scenes, flags, schedules, save data, features or assets changed. No playthrough, Android validation or playtime result is claimed.

## Previous handoff update — 27 December 2026 (Chapter Two Kabir model-town scene)

















- **Latest merged main:** `5c941f38b7b6c7b04905019419e7b2c4d89a8451`. PR #139, [Add Devika's Chapter Two agreement and fix alternate-route presence](https://github.com/candy222006/the-neighbours-remaster/pull/139), is merged. Exact-head CI #51998303698 and post-merge main CI #51998438122 both passed 319 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran), #137 (Ajji/callbacks) and #138 (Meera) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-kabir-bridge`, based on verified PR #139 main. Adds `getKabirChapterTwoEvent` to `src/story/arcs/youth.ts`, registers it after the existing youth resolver, and adds conditional callbacks to the shared-square trial.
- **C2-07 — Kabir:** optional Saturday-afternoon scene at `shetty-home` from world week three onward, requiring only `met-kabir`. His first-meeting event retains priority. The new scene adapts to his existing three-stage model arc; if that arc is already complete, he is working on a second unfinished layout rather than pretending the first is unfinished.
- **Forward/reverse callbacks:** the shared-square trial reflects Kabir's tree/road, bus-stop or self-directed bridge choice only when the matching `c2-kabir-*` flag exists. If C2-07 happens before his Sunday bridge, Wednesday waterway or Saturday show-and-tell arc stages, those later scenes also acknowledge the choice.
- **Verification:** current branch tests the week-three schedule, first-meeting priority, existing-arc states, three child-led outcomes, later arc callbacks, shared-square callbacks and integrated resolver priority. Exact-head CI is pending.
- **Next:** implement C2-08, Rohan's second game night, after checking his existing first-meeting/game-night/reciprocity arc and the Nayak-home schedule so the new scene adds a new stage rather than repeating the same planning problem.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04, C2-05 and C2-06 are merged; C2-07 is on this branch. C2-08 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Devika agreement)



- **Latest merged main:** `fa2c2a57e91f5d6ed2f613b4982651ffc43fed58`. PR #138, [Add Meera's Chapter Two photo-essay scene](https://github.com/candy222006/the-neighbours-remaster/pull/138), is merged. Exact-head CI #51997302791 and post-merge main CI #51997465695 both passed 312 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran) and #137 (Ajji/callbacks) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-devika-agreement`, based on verified PR #138 main. Fixes Devika's route-dependent schedule and adds `getDevikaChapterTwoEvent` to `src/story/arcs/devika.ts`, with conditional callbacks in the shared-square trial.
- **Schedule correction:** Devika's tea-stall presence no longer requires `returned-devika-folder`, so the week-two first-meeting recovery can actually appear. Her ordinary market and home schedule now requires `met-devika`, not the folder-return flag. This lets Saturday/Sunday or tea-stall first-meeting routes continue into her later arc.
- **C2-06 — Devika:** optional Tuesday/Thursday evening scene at `devika-home` from world week two onward, available after any first-meeting route. The draft adapts to whether Candy returned the folder and to earlier boundary/apology choices. It discusses access, upkeep, decisions and voluntary contributions without making Devika responsible for choosing for the residents.
- **Cross-scene callbacks:** the shared-square trial now reflects Devika's visible exception, responsibility-first sequence or plain-language choice only when the matching `c2-devika-*` flag exists.
- **Verification:** current branch tests actual schedule presence, first-meeting recovery, later tea/market arc availability without the folder flag, C2-06 route/context recovery, relationship/memory outcomes and integrated resolver priority. Shared-space tests cover all three Devika callbacks. Exact-head CI is pending.
- **Next:** implement C2-07, Kabir's bridge idea, after reconciling his existing weekend first-meeting and model-building arc so the new scene is a genuine continuation, not a duplicate.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04 and C2-05 are merged; C2-06 is on this branch. C2-07 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Meera photo essay)



- **Latest merged main:** `1815c0eb968a5bfef7924c4074277d1cd142cb84`. PR #137, [Add Ajji's Chapter Two veranda scene and shared-square callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/137), is merged. Exact-head CI #51996446412 and post-merge main CI #51996575653 both passed 307 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 (shared-space) and PR #136 (Deepa/Kiran) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-meera-photo-essay`, based on verified PR #137 main. Adds `getMeeraChapterTwoEvent` to `src/story/arcs/meera.ts`, registers it after Meera's existing arc, and adds three conditional callbacks to the shared-square trial.
- **C2-05 — Meera:** optional Monday/Wednesday/Friday evening scene at `meera-home` from world week two onward, matching her existing schedule and requiring only the general `met-meera` flag. It adapts to each stage of her existing photography arc; after `meera-arc-complete`, the conversation concerns a small local display rather than reopening the finished client brief. A crossed consent boundary keeps the tone professional without hiding the scene.
- **Cross-scene callbacks:** the shared-square trial mentions Meera's route, quiet-first or changing-light sequence only when the matching `c2-meera-*` choice flag exists.
- **Verification:** current branch tests schedule recovery, prior-arc states, consent-boundary continuity, memories/relationship effects, and integrated resolver priority. Shared-space tests cover all three Meera callbacks. Exact-head CI is pending.
- **Next:** implement C2-06, Devika's plain-language agreement, only after reconciling her existing folder-return route and actual home/tea-stall schedule. Preserve the Saturday/Sunday first-meeting recovery path and do not require the folder-return flag for ordinary interactions.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 and C2-04 are merged; C2-05 is on this branch. C2-06 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Ajji bridge)



- **Latest merged main:** `6179ab63894fd90ea3b4bcb966d2fdb3e66c63d2`. PR #136, [Add optional Deepa and Kiran Chapter Two scenes](https://github.com/candy222006/the-neighbours-remaster/pull/136), is merged. Exact-head CI #51995188839 and post-merge main CI #51995327047 both passed 301 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 remains merged with 294 tests passing on exact-head and post-merge runs. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-ajji-bridge`, based on the verified PR #136 merge. Adds `getAjjiChapterTwoEvent` to `src/story/arcs/grandparents.ts`, registers it after Ajji's existing arc, and adds conditional callbacks in `src/story/arcs/shared-space.ts`.
- **C2-04 — Ajji:** optional Tuesday/Wednesday/Friday evening scene at the grandparents' home from world week two onward. It adapts to existing `ajji-arc-*` flags so it does not repeat her independent plant exchange or contradict the jasmine she chose to keep. If Candy has not met Deepa, Ajji introduces her as someone from the Shetty house rather than implying a prior conversation.
- **Cross-scene callbacks:** the week-three shared-square trial now mentions Deepa's shade/children/open-space observations, Kiran's safety/boundary/layout notes, and Ajji's cuttings only when the corresponding C2 choice flag exists. No unearned knowledge is surfaced.
- **Verification:** new tests cover Ajji's schedule/recovery, prior plant-arc continuity, first-meeting context, relationship/memory outcomes and integrated resolver priority; shared-space tests cover conditional callbacks. Exact-head CI is pending.
- **Next:** implement C2-05, Meera's photo-essay editorial choice at her home, only after checking her real schedule and existing arc windows; then C2-06, Devika's plain-language agreement. Keep each optional and route-aware.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 are merged; C2-04 is on this branch. C2-05 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Shetty household scenes)



- **Latest merged main:** `d536c313890b1dc36122ad9517a4de4c7600fd91`. PR #135, [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), is merged. Exact-head CI #51994032852 and post-merge main CI #51994191989 both passed 294 tests, story/relationship validation, TypeScript and production build.
- **Superseded PR:** original PR #48 is closed as superseded; do not reopen or merge its stale branch.
- **Current branch:** `story/chapter-two-shetty-household`, based on the verified PR #135 merge. Adds `src/story/arcs/shetty-household.ts` and `tests/chapter-two-shetty-household.test.mjs`, then registers the events after existing arc priorities in `src/story/arcs/index.ts`.
- **C2-02 — Deepa:** optional morning scene at `shetty-home` from world week two onward. Her existing schedule has her around every morning. Choices explore changing light/plant care, children's use of shared space, or leaving useful open space. Missed scenes remain available on later mornings.
- **C2-03 — Kiran:** optional Monday/Wednesday/Friday evening scene at `shetty-home` from world week two onward, matching his existing schedule. Choices distinguish safe observation, a bounded neighbourly look and residents deciding the layout before paying for work. The dialogue does not claim an inspection or repair occurred.
- **Verification:** current branch includes tests for both schedules, missed-window recovery, meeting/memory flags, choice outcomes, non-romantic relationship effects and arc-resolver priority. Exact-head CI is pending.
- **Next:** after this PR, implement C2-04 (Ajji's small plant exchange) without overriding her existing arc, then C2-05 (Meera's photo-essay decision) and C2-06 (Devika's plain-language agreement). Keep all optional and preserve who knows what.
- **Chapter Two scope:** C2-01 and C2-12 shared-space stages are merged; C2-02 and C2-03 are on this branch. C2-04 onward, callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two shared-space slice)



- **Latest main before this work:** `fcd1d58b9916bfa97afd7980d81d2c8f01c9e7a3`; post-merge CI #51992501695 passed.
- **Open PR #135:** [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), branch `story/chapter-two-shared-space-latest`, current head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c`. This ports the original shared-space slice from stale PR #48 onto current main. It adds two optional Saturday-afternoon square stages (week 2 opening, week 3 trial), registered after the existing Ananya, Meera, Devika, youth and grandparent arc priorities.
- **Continuity fixes:** Devika's square schedule and lead selection now use the general `met-devika` flag, so Saturday/Sunday first-meeting recovery routes are recognised; `returned-devika-folder` is used only for its specific folder callback. Ananya, Meera and Devika have distinct lead dialogue at both stages. The lead is identified by the existing arc speaker heading, not repeated inside the text. The opening no longer assumes Candy has previously visited the square; Meera's empty-path photograph is explicitly established before the later callback; choosing to observe does not falsely imply Candy left the discussion.
- **Tests:** added `tests/chapter-two-shared-space.test.mjs` for availability, meeting-route recovery, resident presence, lead-specific voice, stage progression, outcomes, and arc priority. Updated `tests/story.test.mjs` for Devika's broader square-presence flag. Exact source/test head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c` passed CI #51993840610: 294 tests, story/relationship validation, TypeScript and production build. The current PR head adds only handoff/roadmap documentation on top; its exact-head CI was running at the time of this update.
- **Scope limit:** this is the first playable Chapter Two shared-space thread, not the full two-week chapter. C2-02 onward (Deepa, Kiran, Ajji, Meera's photo essay, Devika's agreement, younger residents, callbacks and date-boundary close) remain to be implemented and tested. The script remains the content plan, not playable content.
- **Superseded:** original PR #48 is stale and must not be merged as-is. After #135 merges, close #48 as superseded.
- **Next:** continue Chapter Two with the first optional household scenes, beginning with Deepa and Kiran at the Shetty home, after checking their actual schedules and existing arc priorities. Preserve the independence of their household lives and keep all scenes optional/recoverable.
- **Week One:** PRs #131, #133 and #134 are merged. The seven-day line-by-line editorial pass remains active; don't claim it complete. The first-person narration guard is merged.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Week One narration POV correction)

- **Merged PR #131:** [Clarify Week One first-meeting route coverage](https://github.com/candy222006/the-neighbours-remaster/pull/131), squash merge commit `1ae7c1332e13299a7041d33bd0374d3c0c0f0b1d`. Exact PR-head CI #51990236526 and post-merge main CI #51991119844 passed; main validation passed 282 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PR #133:** [Refresh Chapter One route metrics from current main](https://github.com/candy222006/the-neighbours-remaster/pull/133), squash merge commit `2a671ab4396f9b02376af44c2884e9cf9a12b4c6`. Exact-head CI #51991748950 and post-merge main CI #51991963109 passed. The current screenplay records 263 beats, 23,433 all-branch words, 5,415 shortest-route words, 10,865 longest-route words and 764,793,345,157,890,048,000 complete routes. These are authored-content metrics, not playtime.
- **Merged PR #134:** [Keep Chapter One narration consistently first-person](https://github.com/candy222006/the-neighbours-remaster/pull/134), squash merge commit `30435b31e2424d14dd8aa8185a7e3e94c38b6dee`. Exact-head CI #51992292798 passed 283 tests, story/relationship validation, TypeScript checking and production build. The `arrival-window` narration now stays in Candy's first-person voice; a runtime-object regression test audits every narration beat while excluding direct quotations and parenthetical translations spoken by other characters.
- **Superseded PR #132:** The earlier branch passed the source/test checks but developed a merge conflict after the separate metrics-documentation PR merged. Its changes have been reapplied on the clean latest-main branch in PR #134; close #132 as superseded rather than trying to merge conflicting history.
- **Next:** continue the seven-day Week One line-by-line pass, focusing on route-specific knowledge and optional-scene callbacks, then reconcile Chapter Two's runtime/script. Do not start Android packaging or ask for an interim playtest.
- Asset-upload hold remains active. No character artwork has been inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation merged; Week One route audit resumed)

- **Merged PR #130:** [Make landscape the canonical game orientation](https://github.com/candy222006/the-neighbours-remaster/pull/130), merge commit `f73eaa2fe9ccc124dcec1a06fbc5d2e3fa62207e`. Exact PR-head GitHub Actions run #51989119257 passed. Post-merge main run #51989820359 was queued at the time of this update; check its result before treating main verification as complete.
- Landscape is now the repository's canonical Android presentation. The responsive browser CSS and regression test are merged. The native Android activity orientation lock remains a final packaging task; do not claim it is configured until the WebView wrapper is reconciled and verified.
- **Week One continuity audit checkpoint:** Tuesday's Ananya introduction is mandatory on both tea-stall branches; Wednesday's Meera encounter can genuinely be skipped, and the meeting flag is awarded only on the greeting/wait routes; Thursday's Devika introduction follows the returned-folder exchange. Sunday recovery visits remain available without prior meeting flags. This review has not yet certified all optional callbacks or every route's knowledge state.
- A focused regression-test cleanup is in progress on branch `audit/week-one-route-access-accuracy`: clarify that the Sunday recovery test starts from an empty meeting-flag state, and explicitly guard the fact that Ananya's Tuesday introduction is unavoidable. No runtime dialogue or save data is changed by this test-only adjustment.
- **Next:** continue the seven-day line-by-line continuity/pacing pass, especially optional-scene callbacks and route-specific knowledge, then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing.
- Asset-upload hold remains active; no artwork was inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation correction)

- **User-directed canon correction:** THE NEIGHBOURS is landscape-first (horizontal) on Android, not portrait-first. The earlier portrait-friendly invariant in the repository was contradictory to the user's intended design and is superseded.
- Updated `AGENTS.md`, `README.md`, `docs/GAME-DESIGN.md`, `docs/DEVELOPMENT-ROADMAP.md`, `docs/TECHNICAL-DECISIONS.md` and `android/README.md` to make landscape the single canonical target and record the future native orientation lock.
- Added a compact short-height landscape CSS treatment in `src/style.css`: compressed top navigation, reduced portrait footprint, shorter dialogue panel, readable dialogue sizing and scroll-safe choices.
- Added `tests/ui-orientation.test.mjs` to guard the canon and landscape CSS rules.
- This is a browser UI/layout correction only. The repository does not yet contain a verified Android wrapper/manifest; native orientation locking must be configured and checked during the final Android packaging milestone. Do not claim Android device orientation is already locked.
- Asset-upload hold remains active; no artwork was inspected or changed. No APK packaging or playtest.
- Branch: `design/landscape-first-orientation`. **Open PR #130:** https://github.com/candy222006/the-neighbours-remaster/pull/130. Latest head will be refreshed after this handoff update; check its GitHub Actions result before merging.

## Current handoff override — 26 December 2026 (principal arc recovery complete)

- **Merged PR #128:** [Verify principal neighbour arc recovery through Week Six](https://github.com/candy222006/the-neighbours-remaster/pull/128), merge commit `62c010d24f118e15cd71624a41d283c68cdbeb63`. Exact PR-head CI #51987388382 and post-merge main CI #51987499586 both passed 279 tests, story/relationship validation, TypeScript checking and production build. Every authored Ananya, Meera and Devika stage is now verified through the integrated resolver in Week Six with low relationship stats and the other principal arcs completed.
- **Merged PR #127:** [Cover Ananya and Meera's final outcome matrices](https://github.com/candy222006/the-neighbours-remaster/pull/127), merge commit `696631ff934cd6e96e12bc4e8769ad565c7a05b3`; exact-head and post-merge CI #51987028964 and #51987157975 passed 278 tests. All Ananya final-outcome conditions and all five Meera endings are covered.
- **Merged PR #126:** Devika's four final outcomes, merge commit `b0574babd60178c2e627f9fe0c6a7c90df283b5f`; exact-head and post-merge CI #51986316305 and #51986428911 passed 276 tests.
- **Merged PR #125:** Week Six catch-up for all five stages of Amma and Nandini's family-call arcs, merge commit `fce0fa50d042d80cc75289befbedb7e9896d5dc6`; exact-head and post-merge CI #51986019539 and #51986130381 passed 276 tests.
- **Merged PR #124:** integrated youth/grandparent resolver access and Tara/Rohan priority fix, merge commit `82c6c5c97ccf996c5f79269cd2c36accbf6e9fc6`; exact-head and post-merge CI #51985721190 and #51985850782 passed 275 tests.
- **Merged PR #123:** Ananya final-stage completion flag fix, merge commit `50e5cc6ac8c3a8eacb6c5a0f78555bf5fa61a957`; exact-head and post-merge CI #51985082454 and #51985197411 passed 273 tests.
- **Merged PRs #117–#121:** focused voice passes for Srinivasa, Saraswathi, Meera, Ananya and Devika; exact-head and post-merge checks passed 266–270 tests.
- **Historical narrative metrics at that handoff:** 263 beats; 23,433 all-branch words; 5,415 shortest-route words; 10,865 longest-route words.
- **Accessibility status:** Week Six reachability is now covered for principal neighbour stages, youth/grandparent stages and both five-stage family-call arcs. Outcome matrices are covered for Ananya, Meera and Devika. This is strong regression coverage, not a proof of every combinatorial route or the entire later campaign.
- **Next:** complete the line-by-line Week One continuity/pacing pass, especially optional-scene callbacks and what Candy can know on each route; then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing yet.
- Asset-upload hold remains active; no artwork inspected or modified.

## Current handoff override — 26 December 2026 (Srinivasa dialogue voice pass)

- **Open PR #117:** [Ground Srinivasa's reflective dialogue in everyday details](https://github.com/candy222006/the-neighbours-remaster/pull/117). The PR is a focused runtime dialogue/test change; use the PR for the current head SHA and CI status.
- Adjusted Srinivasa's repeated polished advice across Monday, Tuesday, Wednesday, Thursday, Saturday and Sunday. The revised lines are grounded in routines on the lane, the two tea stalls, the back gate, mangoes, watering plants and neighbours getting used to one another. Stronger family-memory lines were retained where the reflective tone is earned.
- Added a regression test in `tests/chapter-one-voice.test.mjs` for the revised conversational lines and against the old repeated maxims. No scene order, choices, flags, schedules, relationships or save data changed.
- **Merged PR #116:** seven-day screenplay crosswalk completion and corrected narrative metrics, merge commit `2c50c6cf402eeb067fdbd1c269da257d158bb8c5`; exact PR-head CI run #51979545584 and post-merge main run #51979725233 passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** continue the character-specific voice pass with Saraswathi and the principal neighbours, then review optional-scene pacing and callback knowledge. Keep full campaign accessibility review separate; the three principal Week Two recovery checks do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (seven-day screenplay crosswalk complete)

- **Merged PR #115:** Monday M01–M05 runtime crosswalk, merge commit `52dbfb1467a1332088e346be9c94ca494f28513b`; exact PR-head CI run #51979093350 and post-merge main run #51979308660 both passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PRs #109–#114:** completed Sunday through Tuesday crosswalks. Their exact PR-head CI and post-merge main CI passed: #51977472538/#51977586711, #51977780985/#51977906576, #51978049344/#51978176703, #51978289721/#51978405551, #51978531213/#51978677888, #51978818525/#51978961357.
- The first-pass screenplay now has a scene-by-scene route crosswalk for every day Monday–Sunday. A static reference check found 264 runtime scene keys and no unresolved scene/flag references in the crosswalks. This validates document references only; it is not a line-by-line dialogue review or playtest.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** perform the line-by-line dialogue/voice pass, focusing on character knowledge, Kannada-English naturalness, optional-scene pacing and callback accuracy. Continue the full campaign accessibility audit separately; Week Two recovery checks cover three principal neighbour introductions but do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Monday screenplay/runtime reconciliation)

- **Open PR #115:** [Reconcile Monday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/115). Documentation-only; use the PR for the current head SHA and CI status.
- Added an M01–M05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the expanded gate welcome, room/coffee choice, kitchen and optional family-memory conversations, separate afternoon/evening veranda scenes, and ordinary dinner close.
- Explicitly marks the first-pass family-photo inspection, distant Ananya cameo and Monday gathering-introduction choice as absent from current runtime. The two actual Monday family-memory flags are documented with their Sunday callback requirements. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks scene reachability and chronological transitions; Sunday callbacks in the runtime require the matching Monday memory flags.
- **Merged PR #114:** Tuesday T01–T06 screenplay/runtime crosswalk, merge commit `e4194209ee214b6863f9eb8884ae8908f4719237`; exact PR-head CI run #51978818525 and post-merge main run #51978961357 passed.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 and post-merge main run #51978677888 passed.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** after Monday's crosswalk is merged, perform one seven-day consistency pass: confirm all first-pass sections point to current runtime IDs, all superseded choices are clearly marked, callback flags agree across days, and no day description contradicts an earlier route. Then address any genuine dialogue/voice gaps found by that pass.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Tuesday screenplay/runtime reconciliation)

- **Open PR #114:** [Reconcile Tuesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/114). Documentation-only; use the PR for the current head SHA and CI status.
- Added a T01–T06 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the breakfast/delayed-departure routes, passing noticeboard mention, provision-shop recognition, mandatory tea-stall stop with optional drink/regulars, Ananya's garden introduction and deeper optional conversation, opt-in lane group, and afternoon homecoming.
- Corrected first-pass mismatches: the Tuesday noticeboard is not interactively read in this beat, the tea-stall stop itself is not optional, and the shopkeeper questions from the first pass are not separate runtime choices. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks both tea choices record the visit, the declined route does not imply Candy heard the regulars, the Saturday tea-stall callback remains accurate, and Ananya's lane group requires acceptance.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 passed. Post-merge main run #51978677888 was queued at last check; refresh before claiming its result.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Monday, then review the whole seven-day crosswalk for consistency and remaining dialogue/voice discrepancies. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Wednesday screenplay/runtime reconciliation)

- **Open PR #113:** [Reconcile Wednesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/113). Documentation-only; use the PR for the current head SHA and CI status.
- Added a W01–W04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the path/square/directions routes, Meera's optional green-path first meeting, the missed-meeting path, deeper work/personal-photo conversation, flag-gated evening recap and later homecoming.
- Explicitly marks the first-pass veranda introduction, Wednesday café branch, automatic camera-bag departure and Ananya cameo as not part of current Wednesday runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks the town-square return to the green path; `tests/chapter-one-missed-encounters.test.mjs` checks the Meera-specific evening gate and route-neutral recap.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 passed. Post-merge main run #51978405551 was in progress at last check; refresh before claiming its result.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Tuesday, then Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Thursday screenplay/runtime reconciliation)

- **Open PR #112:** [Reconcile Thursday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/112). Documentation-only; use the PR for the current head SHA and CI status.
- Added an H01–H05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records that all current Thursday preparation choices lead to the market, the optional list/directions and rain pause, shopping-before-Devika continuity, the folder-return first meeting, optional work/boundary conversation depth, and afternoon/night home follow-ups.
- Explicitly marks the first-pass stay-home market branch and standalone stationery-shop introduction as superseded by runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks list-before-market and shopping-before-Devika rain-route continuity, plus the optional folder recap; `tests/story.test.mjs` checks neighbour boundaries and chronological transitions.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 passed. Post-merge main run #51978176703 was queued at last check; refresh before claiming its result.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Wednesday, then Tuesday and Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Friday screenplay/runtime reconciliation)

- **Open PR #111:** [Reconcile Friday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/111). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene F01–F04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the mutually exclusive reading/garden/path choices, the quiet solo path, Ananya's optional garden introduction, noticeboard read/quick-look route, Saturday-plan flags, and Friday-night family/personal branches.
- Corrected a stale first-pass direction: the optional Meera/Ananya encounter picker is not part of Friday's green-path walk. Meera's scheduled first introduction is Wednesday (with later recovery routes); Ananya's optional Friday introduction is attached to the garden activity.
- Existing coverage reviewed: `tests/story.test.mjs` checks Friday morning route-neutrality, the Ananya garden meeting flag, family follow-ups and notebook truthfulness; `tests/chapter-one-missed-encounters.test.mjs` checks notebook accuracy after missed introductions. No runtime or test files changed.
- **Merged PR #110:** Saturday S01–S05 runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 passed. Post-merge main run #51977906576 was queued at last check; refresh before claiming its result.
- **Merged PR #109:** Sunday U01–U05 runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Thursday, then Wednesday through Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Saturday screenplay/runtime reconciliation)

- **Open PR #110:** [Reconcile Saturday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/110). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene S01–S05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the Friday-plan resolution, three accepted/undecided/declined paths plus supplies-first arrival, attended versus stay-home routes, character-led tasks, the staged ensemble sequence, second contribution choice, tea/quiet split, and shared family dinner.
- Explicitly distinguishes the first-pass task list and compressed gathering sequence from the current runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks contribution outcomes, reachability and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks stay-home continuity, route-neutral dinner reflection, the three actual task choices and the attendance-gated community callback.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 passed. Post-merge main run #51977586711 was queued at last check; refresh before claiming its result.
- **Next:** continue chronological screenplay reconciliation with Friday, then Thursday through Monday. Keep code changes separate from screenplay corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Sunday screenplay/runtime reconciliation)

- **Open PR #109:** [Reconcile Sunday screenplay outline with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/109). Initial screenplay crosswalk commit: `4374d1a6a3ebc520faf6baf2356a779cbca51fdf`; handoff and roadmap updates are included on the same branch. Use PR #109 for the current head SHA and CI status; the change is documentation-only and awaits verification/merge.
- Added a scene-by-scene U01–U05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the family/solo/home branches, lake convergence, Sunday visits to Ananya/Meera/Devika including missed-introduction recovery, optional group call, flag-gated evening callbacks and terminal Sunday-night close.
- Explicitly marks the first-pass passive gate-visibility description, dining-area recap and dusk timing as design intent superseded by runtime, preventing the older draft from being mistaken for current playable sequence.
- Existing automated coverage was reviewed: `tests/story.test.mjs` checks Sunday route distinction, callback gating, home activities and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks all three Sunday first-meeting recoveries and family-call access. No runtime or test files changed in this documentation pass.
- **Next:** continue chronological screenplay reconciliation with Saturday, then work backwards through Friday and earlier days. Keep runtime changes separate from documentation corrections and add tests only for uncovered behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Week Two recovery progression verification)

- **Merged PR #107:** [Verify missed neighbour introductions continue into later arc stages](https://github.com/candy222006/the-neighbours-remaster/pull/107). Test-only merge commit: `5d7260af0c96523a3e3d37467d631ac99fe53b75`.
- Extended `tests/chapter-one-missed-encounters.test.mjs` beyond checking that the Week Two first-meeting recovery appears. The real Ananya, Meera and Devika selectors are now tested for hand-off into their next authored stage after the recovery's completion flag is present: Ananya's Week Two square-design stage, Meera's consent stage and Devika's market-agreement stage. Separate assertions confirm the completed recovery does not replay at its original time/location.
- **Exact PR-head verification:** GitHub Actions run [#51974813141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51974813141) passed on `b0e08aa8aea9dc001ebdb71e32f7789dbb663f22`. Post-merge main run #51974946831 was queued when this entry was written; refresh before claiming post-merge CI.
- Runtime story, schedules, relationships, save data and artwork were unchanged. This closes a specific progression-test gap for the three principal neighbour recoveries; it is not full campaign accessibility certification.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One optional-scene/route-continuity audit and the scene-by-scene screenplay reconciliation. Keep each identified continuity issue grounded in the current runtime and protect it with an executable regression test. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week Two missed-introduction recovery verification)

- **Merged PR #106:** [Verify Week Two recovery for missed principal-neighbour introductions](https://github.com/candy222006/the-neighbours-remaster/pull/106). Test-only merge commit: `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`.
- Added executable regression coverage in `tests/chapter-one-missed-encounters.test.mjs` for the real Ananya, Meera and Devika arc selectors. With all Week One meeting flags absent, each selector offers its authored first-meeting recovery at the correct Week Two day/period/location; every response sets that character's `met-*` flag and completes the intended introductory stage. Separate assertions confirm none of the three recovery scenes appears during Week One.
- The test helper now resolves the relative TypeScript import graph for Ananya's modular arc before importing it from the test runner. The first two CI attempts exposed, respectively, a quote typo and the test runner's data-URL limitation with relative imports; both were corrected. **Final exact-head verification:** GitHub Actions run [#51973870997](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973870997) passed story/relationship validation, TypeScript checking and production build on `7b6de0e54d83dad73a2c9fd5192030bcfb3e13f2`.
- Runtime behaviour was not changed. This verifies first-meeting recovery for the three principal neighbour leads; it is not full campaign accessibility certification.
- **Runtime main at merge:** `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`. Post-merge main run #51973983125 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One chronological continuity and optional-scene review, then reconcile the first-pass screenplay against runtime. Keep any newly found route issues backed by executable regression tests. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One Ananya/Devika voice touch-up)

- **Merged PR #105:** [Add two natural Kannada switches to Ananya and Devika's Week One scenes](https://github.com/candy222006/the-neighbours-remaster/pull/105). Runtime merge commit: `7f84c034a9656f5a67f837988a18f25f1bf1e942`.
- Added one natural Kannada-English phrase to Ananya's Friday conversation about protecting personal time (`friday-ananya-work`) and one concise Kannada reply to Devika's Saturday watering-rota exchange (`saturday-team-devika`). These were two identified English-only spoken scenes; the additions preserve Ananya's warm, practical tone and Devika's measured, dry humour.
- Added targeted assertions for both exact scenes in `tests/chapter-one-voice.test.mjs`. Only dialogue and tests changed; scene order, schedules, choices, flags, relationship effects and save data are unchanged.
- **Verification:** GitHub Actions run [#51973105492](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973105492) passed on exact PR head `22e7a2188a2582ef143f815bb1a1c08606edc35e`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51973245161 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `7f84c034a9656f5a67f837988a18f25f1bf1e942`. Next, continue the Week One chronological read-through and audit optional-scene recovery/route continuity, then reconcile the first-pass screenplay against runtime. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (complete Amma and Nandini family-arc voice pass)

- **Merged PR #104:** [Carry Amma and Nandini's Kannada-English voice through Weeks Four to Six](https://github.com/candy222006/the-neighbours-remaster/pull/104). Runtime merge commit: `76f61d778a48634b958c719dbfa20c4685f84af7`.
- Completed the contextual Kannada-English pass across all ten existing multi-week family-call stages: Lakshmi/Amma's Weeks Two–Six walking, cooking, friendship, home-memory and personal-rhythm stages; Nandini's Weeks Two–Six course, room-project, busy-week, finished-project and next-step stages. The six new Week Four–Six phrases preserve Amma's warm, grounded register and Nandini's quick, familiar sibling voice.
- Extended `tests/family-arcs.test.mjs` so each of the ten stages is checked for Kannada in its actual event text or a meaningful choice response. The PR changed only dialogue and regression tests; stage order, schedules, choices, flags, relationship effects, save data and progression rules are unchanged.
- **Verification:** GitHub Actions run [#51972131620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51972131620) passed on exact PR head `7a94aab8b243f8b7573bbd04e8714d4908407fba`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51972266502 was queued when this handoff was written; refresh before claiming post-merge CI.
- The voice guide now includes a dedicated Lakshmi/Amma direction. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `76f61d778a48634b958c719dbfa20c4685f84af7`. Next, continue the Week One voice/continuity audit across neighbours and family, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Amma and Nandini family-arc voice pass)

- **Merged PR #103:** [Bring Amma and Nandini's longer calls closer to their family voice](https://github.com/candy222006/the-neighbours-remaster/pull/103). Runtime merge commit: `80ab4d3613b43d8ccc709905a1d7975d246e81ad`.
- Added four contextual Kannada-English lines across the existing Week Two–Three family arcs: two in Lakshmi/Amma's walking and cooking conversations, and two in Nandini's course and room-project conversations. Amma stays warm and practical; Nandini stays quick, personal and lightly teasing.
- Added regression coverage in `tests/family-arcs.test.mjs` for the actual authored event text/choice responses and Kannada code points. Runtime changes are limited to dialogue; no arc stages, schedules, choice structure, flags, relationship effects or save data changed.
- **Verification:** GitHub Actions run [#51971196632](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51971196632) passed on exact PR head `9712fb6d29e9cf3b510958f2fab7bcd55350d296`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51971873298 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `80ab4d3613b43d8ccc709905a1d7975d246e81ad`. Next, continue the voice audit through the remaining Amma/Nandini arc stages and other household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Devika extended Kannada-English voice pass)

- **Merged PR #102:** [Give Devika's familiar conversations a more natural Kannada-English voice](https://github.com/candy222006/the-neighbours-remaster/pull/102). Main merge commit: `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`.
- Added restrained Kannada-English code-switching to four existing Week One conversations: Thursday's work-boundary and personal-time branches, Saturday's community rota exchange, and Sunday's tea-stall visit. Devika remains composed, precise and dryly humorous; the Kannada appears in familiar local exchanges, not as slang in her professional explanations.
- Added regression coverage in `tests/chapter-one-voice.test.mjs` for all four scenes and two phrase-level anchors. Corrected the Kannada Unicode-range assertion before final verification so it checks Kannada characters rather than accidentally matching ASCII.
- **Verification:** GitHub Actions run [#51970768175](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51970768175) passed story/relationship validation, TypeScript checking and the production build on exact PR head `aaabbb2cab81faf2c84279ffa51bcef8fa176af8`.
- No scene availability, choices, flags, relationship effects, save data, beat count or authored-word metrics changed. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest main:** `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`. Continue the Week One voice pass across other neighbour and household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Ajja/Ajji recurring-story voice pass)

- **Merged PR #101:** [Bring Ajja and Ajji's recurring stories closer to their spoken voices](https://github.com/candy222006/the-neighbours-remaster/pull/101). Main merge commit: `672f4c811c88f580d72bff6b0453dfe3e5114b49`.
- Added contextual Kannada-English speech to all eight recurring grandparent arc scenes: four for Srinivasa (Ajja) and four for Saraswathi (Ajji). Ajja's lines remain measured and quietly wry; Ajji's remain practical and matter-of-fact. No story gates, schedules, relationship effects, memories, save data or beat counts changed.
- Added a regression test in `tests/grandparent-arcs.test.mjs` requiring Kannada in spoken dialogue across all eight scenes and checking distinct Ajja/Ajji voice anchors.
- **Verification:** GitHub Actions run [#51969847174](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51969847174) passed story/relationship validation, TypeScript checking and the production build on the exact PR head `c6bef70fee6f47c1f4cb35cb1cff6da8d5023450`. The first PR run on the earlier head also passed, but the later exact-head run is the verification recorded here.
- Historical runtime metrics at that snapshot: 263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words. These are authored-content counts, not playtime.
- No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest runtime merge:** `672f4c811c88f580d72bff6b0453dfe3e5114b49` (the subsequent main commits update this handoff and roadmap only). Continue the Week One character-led voice pass through neighbour and household conversations, then finish the missed-encounter/optional-scene review and line-by-line screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday editorial correction and afternoon environment continuity)

- **Merged PR #99:** [Fix duplicated phrase in Saturday reflection](https://github.com/candy222006/the-neighbours-remaster/pull/99). Main merge commit: `ffb024827fcf377a52b4d21f4cc37ff35eb98fd9`. Corrected the duplicated wording to “I realise I know only a fraction of what each person brought to it” and added a regression assertion. GitHub Actions run [#51967021276](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51967021276) passed.
- **Merged PR #100:** [Give afternoon lane scenes the correct light](https://github.com/candy222006/the-neighbours-remaster/pull/100). Main merge commit: `c634827436ea862b6de8df37447d58492f7e9256`. Added the `afternoon-lane` background treatment and applied it to Friday's afternoon noticeboard scenes and Sunday's afternoon neighbour walk; registered it in the background type and lane location, with a regression test for all three scenes. GitHub Actions run [#51968564873](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51968564873) passed story/relationship validation, TypeScript checking and the production build.
- No narrative beat count or authored-word metrics changed in these two PRs. No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active.
- Sunday review covered the family outing, solo outing, stay-home route, optional neighbour visits, family group call and shared close. The scene/route graph and first-person narration checks were reviewed; this is not a full campaign accessibility certification or a complete line-by-line screenplay reconciliation.
- **Latest main:** `c634827436ea862b6de8df37447d58492f7e9256`. Week One remains in editorial finish. Continue chronological dialogue and code-switching review, missed-encounter recovery and optional-scene pacing, then reconcile the screenplay. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday choice-pacing and voice-direction pass)

- **Merged PR #98:** [Make Saturday reflection choice meaningful and sharpen Week One voices](https://github.com/candy222006/the-neighbours-remaster/pull/98). Main merge commit: `2a58d17f4058a2c41c5ba641a6e5a8fe6e714346`.
- The Saturday dinner setup no longer pre-answers the optional question about what Ananya, Meera and Devika contributed. The overview now stays accurate whether Candy attended or stayed home; the dedicated follow-up supplies the fuller neighbour stories only when chosen.
- Added working, character-specific voice direction for Saraswathi, Srinivasa, Ananya, Meera, Devika, Nandini and local vendors/regulars. Added regression tests for distinct voice anchors and for the Saturday follow-up not repeating its answer in the setup.
- **Verification:** GitHub Actions run [#51966310412](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51966310412) passed **255/255 tests**, story/relationship validation, TypeScript checking and the production build. Runtime metrics: **263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words.** The separate narrative-length test reports 23,258 authored scene words and a 12,815-word longest path under its own counting method; do not mix those measures. All counts are authored content, not playtime.
- Files changed: `src/story/chapter-1.ts`, `tests/chapter-one-missed-encounters.test.mjs`, `tests/chapter-one-voice.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, and `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`.
- Week One remains unfinished. Continue the seven-day character/voice review, Kannada-English naturalness pass, optional-scene and missed-encounter audit, Sunday close review and full screenplay reconciliation. No artwork was inspected or changed; the asset-upload hold remains active. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Wednesday–Saturday route-continuity pass)

- **Latest main:** `6c40191c751a453cadf51088928e4854f5111f11`. **Merged PR #97:** [Keep Wednesday and Saturday reflections route-accurate](https://github.com/candy222006/the-neighbours-remaster/pull/97).
- The seven-day review found and corrected three route/choice continuity problems: Wednesday's evening recaps now use only details shared by the green-path and town-square routes and do not imply Candy met Meera after choosing to keep walking; Thursday's later dinner no longer overrides the optional choice to tell the grandparents about Devika's folder encounter; Saturday's shared dinner reflection now has Ajja and Ajji describe the neighbours' contributions, so the stay-home route does not give Candy unearned observations. The Saturday location is consistently called the shared corner, not the separate town square.
- **Verification:** PR GitHub Actions run [#51965082539](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51965082539) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build. Historical Chapter One metrics at that snapshot: **263 beats; 23,528 all-branch words; 5,435 shortest-route words; 10,851 longest-route words.** These are authored-content metrics, not playtime.
- The runtime and screenplay reconciliation index were updated together. **Week One is still not finished:** continue the full character-specific dialogue/voice pass, natural Kannada-English review, optional-scene pacing and recovery audit, and line-by-line screenplay reconciliation. This pass corrected specific continuity issues; it is not a certification of every route or the whole campaign accessibility standard.
- No artwork was inspected, changed or integrated; the asset-upload hold remains active. Do not request interim browser playtesting. The user's first playthrough remains reserved for the completed Android build; Android packaging remains deferred.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold.

## Current handoff override — 26 December 2026 (Sunday family-call continuity pass)

- **Latest runtime main:** `190442bdda3938466f4299a99253025b4a6b8850`. Post-merge GitHub Actions run [#51962948973](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962948973) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #95:** [Keep Sunday family call accurate after missed outings](https://github.com/candy222006/the-neighbours-remaster/pull/95). Arjun's optional Sunday group-call conversation no longer claims Candy visited the tea stall, market or green path or attended Saturday's gathering. The family call remains coherent after the stay-home route and other optional-route combinations.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,617 all-branch words; 5,531 shortest-route words; 10,947 longest-route words.** These are authored-content metrics, not measured playtime.
- Friday and Saturday continuity work is recorded in the preceding handoff override and the runtime reconciliation index. **Week One is still not finished.** Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line screenplay reconciliation. The family-call pass is not a full Sunday audit.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Friday and Saturday route-continuity pass)

- **Latest runtime main:** `3368331b37617f7a6b0f406b89cdffa5f95cc56b`. Post-merge GitHub Actions run [#51962486534](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962486534) passed all **253 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #91:** [Keep Friday notebook moments within Friday's chronology](https://github.com/candy222006/the-neighbours-remaster/pull/91). Removed a Saturday photograph-permission moment from Friday night's notebook. The later PR #93 replaces the whole entry with a route-neutral reflection.
- **Merged PR #92:** [Keep Saturday stay-home and attended routes distinct](https://github.com/candy222006/the-neighbours-remaster/pull/92). The three Saturday stay-home afternoon choices now flow through their own `saturday-home-end` transition rather than the attended-only narration that sends Candy past the shared corner. The shared dinner conversation no longer assumes Candy attended the gathering. PR #90 was closed as superseded by this complete correction.
- **Merged PR #93:** [Keep Friday notebook accurate after missed introductions](https://github.com/candy222006/the-neighbours-remaster/pull/93). The optional Friday notebook now uses household moments available on every route; it no longer assumes Candy visited the shop or tea stall or met Ananya, Meera and Devika.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,620 all-branch words; 5,531 shortest-route words; 10,950 longest-route words.** These are authored-content metrics, not measured playtime.
- The structural route and chronology guards remain in place, but **Week One is not finished**. Continue the full seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line reconciliation of the first-pass screenplay against runtime.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fbaa063b9f9c09786ae92ad004caaac327483550`. Post-merge GitHub Actions run [#51957997966](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957997966) passed all **249 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating the handoff and roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene reviews it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what Saturday establishes; Ananya's listening callback is supported by the Saturday route.
- **Merged PR #86:** [Add Chapter One runtime reconciliation and refresh handoff](https://github.com/candy222006/the-neighbours-remaster/pull/86). The first-pass screenplay now contains a day-by-day runtime index and explicitly defers to runtime source for exact dialogue/flags.
- **Merged PR #87:** [Polish Sunday visit label and Friday notebook wording](https://github.com/candy222006/the-neighbours-remaster/pull/87). The Meera Sunday visit points to her studio and the notebook describes people, not roles, as people encountered.
- **Merged PR #88:** [Make Ananya's lane group invitation opt-in](https://github.com/candy222006/the-neighbours-remaster/pull/88). The group chat flag is set only after Candy accepts; declining leaves the optional group chat locked.
- Current Chapter One metrics from the post-merge verification: **262 beats; 23,542 all-branch words; 5,545 shortest-route words; 10,958 longest-route words.** These are authored-content metrics, not playtime.
- The reconciliation index is in place, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fa3df50069fe4e1c8cce58edabb17bbbdc8adabc`. Post-merge GitHub Actions run [#51957110208](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957110208) passed all **247 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter, with the purchases reflected accurately at home.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating this handoff and the roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene is now a review rather than the only route that creates it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what the Saturday scenes establish; Ananya's listening callback is supported by the Saturday route.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,475 all-branch words; 5,528 shortest-route words; 10,904 longest-route words.** These are authored-content metrics, not playtime.
- `docs/CHAPTER-1-SCRIPT.md` now has a runtime reconciliation index, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, Friday–Sunday continuity, character-specific voice and natural Kannada-English review, optional-scene pacing, and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One route-continuity pass)

- **Latest main:** `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Post-merge GitHub Actions run [#51955465441](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51955465441) passed all **244 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78), squash commit `2d509478dd976bdca86a118a94a99d718a38b9fe`. The Meera-specific Wednesday evening conversation now requires the existing `met-meera` flag; a separate path conversation remains available when Candy saw her but chose not to approach. Wednesday dinner no longer claims Candy met her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80), squash commit `b89c9b17663e4706f7bdf9193235018bd876f098`. Both Wednesday evening routes now describe the walk actually taken and do not assume the player visited the square or entered the bakery.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81), squash commit `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Tuesday records a tea-stall visit whether Candy orders tea or declines, removes an unrelated Ananya memory, and keeps the recap/callback valid for either choice. Thursday's rain-wait route now completes the shopping before Devika's encounter; the list, purchases and homecoming details agree. Saturday's tea-stall callback no longer assumes Candy bought a drink.
- PR #79 was closed as a superseded branch after the base moved; its Tuesday corrections are included in merged PR #81.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,386 all-branch words; 5,513 shortest-route words; 10,889 longest-route words.** These are authored-content metrics, not playtime.
- **Week One is still not finished.** Continue the seven-day editorial review: remaining Friday–Sunday continuity, optional-scene pacing and callbacks, character-specific voice, natural Kannada-English review, and reconciliation of `docs/CHAPTER-1-SCRIPT.md` with the runtime story. Do not expand Chapter Two or start unrelated systems work until this finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

# THE NEIGHBOURS — ChatGPT Project Handoff

## Current handoff override — 26 December 2026 (Week One editorial finish active)

- **Merged PR #73:** [Polish the Week One Saturday closing narration](https://github.com/candy222006/the-neighbours-remaster/pull/73), squash commit `decafa68b10b81cd49db089cc64bff0c0299420a`. Removed repeated Saturday closing prose and corrected three contextual Saturday callbacks so contribution flags, relationship effects and memories unlock the matching Sunday follow-ups.
- **Merged PR #74:** [Keep the Wednesday town-square route geographically coherent](https://github.com/candy222006/the-neighbours-remaster/pull/74), squash commit `af79a2fd212c18bc05066c9d082677e812d263a7`. Added a first-person return transition from the town square to the green path before Meera's encounter.
- **Merged PR #75:** [Audit Week One routes with real contextual flags](https://github.com/candy222006/the-neighbours-remaster/pull/75), squash commit `8ebda91e01df9db878a48d283593791b7042263c`. Added route-state traversal that applies scene entry flags and choice effects, verifies every authored scene is reachable under real flag requirements, and checks each contextual callback can be reached after earning its prerequisite on the same route.
- **Merged PR #76:** [Guard Week One chronology across every story choice](https://github.com/candy222006/the-neighbours-remaster/pull/76), squash commit `a833be398cff5db76d9c0c181c63d423c270d1e2`. Added regression coverage requiring all 260 scenes to declare valid day/period metadata and every story transition to move forward or stay within the same period. The source audit found no current chronology regressions.
- All four PRs passed their relevant GitHub Actions checks. Latest post-merge main verification **#51947733341 passed story/relationship validation, TypeScript checking and the production build**. Current main: `a833be398cff5db76d9c0c181c63d423c270d1e2`.
- Latest Chapter One metrics: **260 beats; 23,170 all-branch words; 5,274 shortest-route words; 10,784 longest-route words.** These are authored-content counts, not playtime.
- **Week One is not yet declared finished.** The structural route and chronology guards are in place; the next work is the full editorial read-through: scene-to-scene continuity, character-specific voice, natural Kannada-English dialogue, optional scene pacing, missed-introduction recovery, and a satisfying Sunday close. Reconcile the first-pass screenplay in `docs/CHAPTER-1-SCRIPT.md` with the final runtime story before calling the week complete.
- Do not expand Chapter Two or start unrelated systems work until Week One passes this finish gate. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Asset-upload hold remains active; do not inspect, modify, generate, review or integrate uploaded artwork. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One continuity pass merged)

- **Merged PR #71:** [Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71). Squash merge: `528d4793516d9a56fdee21f61240bcc7111ce6c3`.
- The Saturday evening reflection now grounds its description of Ananya, Meera and Devika in what Ajja and Ajji tell Candy. The optional neighbour follow-up asks the grandparents what each person contributed, so it remains coherent if Candy missed all three first introductions.
- Added regression coverage for the missed-all-introductions route. **PR verification run #51943503266 passed all 233 tests, TypeScript checking and the production build. Post-merge main verification run #51943652247 also passed.**
- Latest source-derived Chapter One metrics: **259 beats; 23,130 all-branch words; 5,272 shortest-route words; 10,781 longest-route words; 254,931,115,052,630,016,000 complete routes.** These are content metrics, not playtime.
- **Next task:** continue the seven-day editorial review, focusing on remaining day-to-day transitions, character-specific voice and optional-route continuity. Do not start Chapter Two runtime expansion until Week One is sufficiently polished. The user's first playthrough remains reserved for the completed Android build; do not request browser playtesting.
- Asset-upload hold remains active. Do not inspect or integrate artwork. Android packaging remains deferred until the game and approved assets are ready.

**Last audited:** 26 December 2026  
**Repository:** `candy222006/the-neighbours-remaster`  
**Primary branch:** `main`  
**Latest main code revision audited:** `528d4793516d9a56fdee21f61240bcc7111ce6c3` (PR #71 Week One continuity pass merged)  
**Merged PR:** [#31 — Replace placeholder homes with the canonical six-house neighbourhood](https://github.com/candy222006/the-neighbours-remaster/pull/31)  
**Merged PR:** [#30 — Add persistent project handoff and repair neighbour-home test syntax](https://github.com/candy222006/the-neighbours-remaster/pull/30) (squash merged)
**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)
**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)
**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)
**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)
**Merged PR:** [#69 — Polish Week One dialogue readability and first-person POV](https://github.com/candy222006/the-neighbours-remaster/pull/69)
**Merged PR:** [#71 — Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71)

 > This file is the session-resumption index, not a replacement for the design bibles or source code. Re-check GitHub before acting: commit heads, PRs, workflow status and code may have changed since this note was written.

## Current handoff override — 26 December 2026 (Daily family presence merged)

- **Latest family-presence code revision:** `066c63fb16ff7ea642ae95f84fbe1d0371d7ee9a` (includes the Tuesday opening-beat date tag and Nandini's Week Two course-timeline continuity correction); PR #49 was squash-merged as `96386bc7d408c753cef813e76d9b47bf74258af6`., “Bring Amma and Nandini into Candy's everyday life from Day One,” is squash-merged. Its branch-head verification run [#51930606202](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930606202) succeeded, including the repository test/relationship validation step, TypeScript check and production build. The post-merge main run [#51930732079](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930732079) was queued at this handoff update; refresh its result before relying on main verification.
- **Family presence correction is implemented:** `src/story/family-checkins.ts` contains 42 distinct daily check-ins for Lakshmi (Amma) and 42 for Nandini (Akka), one from each on every in-game day across Weeks One–Six. The phone exposes both family contacts from the opening scene, cumulative private-chat history, saved replies, unread badges/notifications and direct call actions. The messages are distinct in voice and subject; they are not just repeated food/sleep checks.
- The existing five-stage optional arcs for Lakshmi and Nandini across Weeks Two–Six remain unchanged and are layered over their already-established daily relationship. Existing Friday individual calls and Sunday group video call remain. Optional phone calls during Chapter One do not advance or overwrite its authored story clock; free-roam calls still consume their normal period. Save schema remains v9; no migration was added.
- Tests added at `tests/family-checkins.test.mjs` cover all 42 days, all 84 unique messages, replies, first-day presence, phone integration, Chapter One day continuity across untagged beats, and the Tuesday opening breakfast's explicit date. The Tuesday metadata and Nandini timeline follow-up run [#51931062757](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51931062757) succeeded, including tests, TypeScript and production build. Automated verification passed on the merged PR head. **A manual browser playthrough has not yet been performed**, so visual interaction and pacing still need a real playtest.
- Design canon and status are recorded in `docs/CHARACTER-BIBLE.md`, `docs/CHAPTER-1-SCRIPT.md`, `docs/DEVELOPMENT-ROADMAP.md` and `README.md`.
- **Other open work:** PR #48 contains the first Chapter Two shared-space story slice; its branch-head verification run [#51907466387](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51907466387) succeeded, but it remains open and must be checked for mergeability/verification against the new main. PR #42 remains a draft dialogue polish pass. PR #26 remains stale/incompatible; do not merge it as-is. PR #1 remains under the asset-upload hold and must not be inspected.
- Asset-upload hold remains active. Do not inspect, modify, generate, review or integrate uploaded art until the user explicitly lifts it. Android packaging remains the final milestone and is still deferred.


## Current handoff override — 26 December 2026 (Chapter Two writing pass)

- **Latest main:** `53e4d83f7e63286ea24f5c032621553bc67951f2`. PR #41, “Plan the long-form Neighbours narrative campaign,” was squash-merged as `db9560503db9444380617f46901fc1c654c3b07d`; PR #44, “Register adult Shetty and Nayak residents for story arcs,” was squash-merged as this latest main commit. PR #44 verification run #51906539310 succeeded, including story validation, TypeScript and production build. The merged campaign document is a production proposal, not new locked canon or playable later-chapter content.
- **Current work branch:** `story/chapter-two-script`, based on the post-PR-41 main. It contains a substantial first draft at `docs/CHAPTER-2-SCRIPT.md` for 15–28 June 2026, “The Shape of Ordinary Days.” The script centres on a resident-owned shared-space trial and includes optional scenes for the established adult neighbours, Shetty/Nayak households and grandparents, while preserving Lakshmi/Nandini's separate family-call arcs.
- The script is **documentation only** at this point. No Chapter Two runtime scenes, schedules or UI have been implemented. A first line-by-line schedule audit is recorded in `docs/CHAPTER-2-SCRIPT.md`. Its adult-character prerequisite has now been resolved by PR #44: Kiran, Deepa, Sandeep and Kavitha have their own CharacterKeys, relationship/memory records, People entries and additive version-nine save restoration. The remaining exact scene windows still need runtime tests.
- PR #41's source-derived Chapter One audit is authoritative for current metrics: 258 story beats; 23,302 words across all branches; shortest complete route 5,486 words; longest complete route 10,283 words. Do not repeat the older 12,144-word estimate as a measured route.
- Existing code baseline remains the seven-day Chapter One plus optional arcs, free-roam simulation, save schema v9 and current interaction systems. Manual browser playthrough remains outstanding; no playtime claim is made.
- **Next action:** implement the first Chapter Two shared-space slice through the existing character-arc event system, using the now-registered adult characters where appropriate. Preserve all current arc priorities and missed-scene behaviour; add route and save tests before expanding the rest of the chapter. Asset-upload hold remains active; Android packaging remains deferred.
- PR #26 remains open and stale/incompatible; do not merge it as-is. PR #1 remains under the asset hold and must not be inspected. 

## Current handoff override — 26 December 2026

Latest audited code main is f1c0f0521fd27d730b858f2b464d029c31c8828e. PRs #34–#40 are merged. PR #39 migrated Ravi Stores purchases to the shared atomic interaction engine; PR #40 migrated `recordExpense` and its service-purchase callers. Wallet and inventory changes are now applied atomically for market/pharmacy purchases; tea-stall, café and bakery payments use the same engine path. PR #40 verification run #51863288394 passed 187 tests, TypeScript and production build. Post-merge main verification run #51863363458 is queued at the time of this handoff update; refresh its status before further edits. The transaction ledger, journal outcomes and version-nine save shape are preserved. PR #38 centralized family-call routing and corrected stale docs. Neighbour-home runtime integration was completed by PRs #32/#33. Manual browser playthrough remains outstanding and is not claimed. Next safe work: audit and migrate non-purchase service actions (inspection, talk, seating, collect/wait) only where the shared engine can represent their consequences without duplicating relationship, journal or order state; then reassess connected-room navigation and manual playtesting availability.

## 1. What to read first in a fresh chat

1. `AGENTS.md` — required assistant workflow and non-negotiable rules.
2. This file — current state, blocker and exact next task.
3. `README.md` and `docs/DEVELOPMENT-ROADMAP.md` — project overview and live implementation roadmap.
4. Relevant design references:
   - `docs/GAME-DESIGN.md`
   - `docs/WORLD-BIBLE.md`
   - `docs/CHARACTER-BIBLE.md`
   - `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`
   - `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`
   - chapter-specific story/implementation specs.
5. Inspect current `main`, open PRs, latest Actions run and the source/tests for the next task. Do not assume the state below is still current without checking.

## 2. Project identity — do not regress

- Android-first, portrait-friendly, offline-capable 2D visual novel + life simulation + relationship drama.
- First-person Candy POV; no third-person Candy portrait/avatar.
- Stack: Vite, TypeScript, DOM/CSS, browser-native APIs and Anime.js 4.5.0.
- The old 3D/Three.js prototype direction was abandoned. Do not reintroduce 3D free-roam.
- Browser build is the development/test surface. Android WebView is intended; packaging and real-device validation are final-stage work.
- Current daily simulation uses morning, afternoon, evening and night periods, authored NPC schedules and time-cost actions. It is not continuous real-time simulation.
- Offline capability is a core requirement.

## 3. Canon anchors

- Candy: male, 20, 5'9", first-person protagonist, from a financially comfortable Bengaluru family.
- Candy is staying in his paternal grandparents' existing home/property. The property belongs to Srinivasa Rao and Saraswathi Rao, not Candy or his parents.
- The six principal homes are exactly:
  1. Paternal grandparents' existing home.
  2. Ananya Rao's home.
  3. Devika Menon's home.
  4. Meera Iyer's home.
  5. Shetty family home.
  6. Nayak family home.
- Current principal character ages: Ananya 34, Devika 34, Meera 28.
- New Shetty household: Kiran 46, Deepa 43, Isha 19, Kabir 7.
- New Nayak household: Sandeep 48, Kavitha 45, Rohan 20, Tara 18.
- Isha and Tara are friendship-only in the current build. Do not add romance routes or romantic flags.
- Preserve all further character histories, personalities, relationships and setting canon from the owning bibles and approved master plan. Do not compress those documents into this handoff.

## 4. Current implementation baseline (last inspected main)

Main includes PRs #30–#40. Latest audited main: f1c0f0521fd27d730b858f2b464d029c31c8828e. Refresh this value at the start of the next session.

Implemented or partially implemented foundations include:

- Seven-day Chapter One / Week One story expansion and first integrated arrival cinematic.
- Calendar and four daily periods; authored NPC availability; travel between registered locations; deterministic in-game seasonal weather and town events.
- Five local save slots, autosave, migration support (save schema version 9 at last audit), per-slot read tracking and dialogue speed/skip preferences.
- Wallet, inventory/bag and transaction history.
- Journal/history with story, conversations, activities, discoveries, purchases and festival outcomes.
- Daily/personal/festival activities and a first typed invitation/objective loop: Ananya's private message → accept/decline/undecided → My Plans → date-gated Saturday lane clean-up → journal and outcome flags.
- Town map/location registry and first-version enterable loops for Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, morning market and The Corner Café.
- Four-room grandparents' home explorer (living room, kitchen, veranda, Candy's bedroom), touch hotspots, object inspection/discovery and time-cost actions.
- In-world phone: group messages, private neighbour threads, neighbourhood feed/reactions, contacts, calendar, notifications, camera, saved gallery and first My Plans view.
- In-world bedroom computer: projects workspace, offline browser/reference articles, story-unlocked local files, games entry point and persistent Notes.
- Pure contextual-action engine with requirements, costs, effects, repeat policies and atomic validation; not all screens have migrated to it.
- Deterministic cutscene state reducer/playback controller; first skippable arrival cinematic; portrait/expression metadata, blink and entrance-motion foundations.
- Neighbour-home registry and visit lifecycle: the five authored neighbour homes are connected to the town map and daily-life explorer; resident availability uses period-based schedules; entry, room navigation, guest/invitation/family-only access, hotspot actions, per-day action limits and serialisable visit snapshots use the shared lifecycle. The grandparents' four-room explorer remains a separate path.

Use current source and roadmap for exact details. This list is a compact orientation, not a complete inventory.

## 5. Resolved CI issue — retained as debugging history

### Latest known CI failure

Workflow: **Verify game**  
Run ID: `51850768172` (run number 596)  
Commit: `50ff9a555e68df96ce2c53453cceae6b78ab71af`  
Result: failed during `npm test`; type-check/build step was skipped.

Test summary: 136 tests total, 134 passed, 2 failed:
- `tests/neighbour-home-visits.test.mjs`
- `tests/neighbour-homes.test.mjs`

Root cause identified from the job logs: `src/world/neighbour-homes.ts` contains straight apostrophes inside single-quoted strings (including `family's` and `children's`), which terminate the string and make generated JavaScript invalid. The two tests import/transpile that module, so both fail with syntax errors.

### Repair already made on the current working branch

On `chore/project-handoff-and-ci-repair`:
- Commit `eff770a0254943aa60086230514a15075b0b7f06` corrected the two `family's` string literals.
- The next CI run exposed a third invalid literal, `The children's things`; commit `c27f57954f5ede5f3f1514cdc487838ed0d46be2` corrected it.
- A source scan now finds no straight apostrophe embedded in single-quoted text in this module; remaining apostrophes occur inside double-quoted or template strings.

These are targeted syntax corrections; no home content or canon was removed.

The next CI attempt passed `tests/neighbour-homes.test.mjs` but still failed `tests/neighbour-home-visits.test.mjs`. The remaining issue was the test harness: `encodeURIComponent` leaves apostrophes unescaped, so embedding a nested `data:text/javascript` URL inside a quoted import breaks when the source contains apostrophes in double-quoted/template strings. Both neighbour-home test modules now build their temporary module URLs with base64 (`data:text/javascript;base64,...`) to avoid nested quoting/encoding corruption. Commits: `e59ba5de3f6a1bdece223af91e7f0e4d5e9aef4a` and `b78459f443b1a97609fbe8c82e3845c2fa090d50`.

### Repair result — complete

- PR #30 was squash-merged into `main` as `6b35488e983e2e677604dc01c9f1e93d1cda49b8`.
- Final PR verification run: [Verify game #51854504085](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51854504085) — **success**.
- Test result: **144 tests passed, 0 failed**.
- The same workflow completed the TypeScript/Vite production build successfully.
- The PR added `AGENTS.md`, this handoff file, a README pointer, the neighbour-home source string corrections and robust Base64 module loading in both neighbour-home test files.

The push-triggered verification for the handoff-status refresh commit `8c54ea61786afaee8a8e9dfa269e00134706c600` also completed successfully: run `51854716194` — success.

## 6. Historical task record — runtime integration (completed by PRs #32 and #33)

**Status:** Completed. The playable neighbour-home integration is recorded in the later runtime milestone section. The checklist below is retained as historical context only; do not repeat this task.

### Completed foundation — PR #31

PR #31 was squash-merged into `main` as `b33940d49add9bc9f3ad81558963d67c23788c20`.

- Replaced the three generic home placeholders with authored Meera, Devika, Shetty and Nayak home content; preserved Ananya’s established seven-room home.
- Reduced the neighbour-home content registry to exactly five neighbour homes; added `PRINCIPAL_HOUSES` as the canonical six-house directory, including the grandparents’ home whose interior remains in `home-rooms.ts`.
- Added household IDs and resident IDs to the principal-house directory; added safe unknown-home handling to the visit lifecycle.
- Added the Shetty and Nayak household profiles and relationship boundaries to `docs/CHARACTER-BIBLE.md`.
- Updated the development roadmap and interactive-world architecture to distinguish authored content/visit foundations from the not-yet-integrated playable UI.
- Added tests for the exact six-house list, the five neighbour homes, all eight new resident IDs, unknown-home handling and starting visits at the Shetty/Nayak homes.
- Verification: [Verify game #51855162908](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51855162908) succeeded — **146 tests passed, 0 failed**, TypeScript checks and production build passed.

### Original exact task checklist — completed

The following checklist described the work later completed by PRs #32 and #33:

**Wire the canonical neighbour-home system into the playable daily-life/map UI without reviving the obsolete PR #26 implementation.**

1. Audit current `main.ts`, `places.ts`, `story/types.ts`, `daily-loop.ts`, save-state flags and all home/map tests before editing.
2. Create stable location IDs for the five neighbour homes and connect them to the canonical `PRINCIPAL_HOUSES` entries. Keep the grandparents’ existing `home` location and four-room explorer intact.
3. Integrate the existing `NeighbourHomeVisit` lifecycle into the current home-exploration interface: enter/leave, room navigation, guest/invitation/family-only access, hotspot actions, visit numbering and per-day action limits. Do not create a parallel home engine.
4. Use shared NPC schedules and story flags to determine whether a resident is available and whether Candy may visit. Do not hard-code a resident as home merely because the player selected their map pin.
5. Persist meaningful visit outcomes through existing save flags/journal/world state and add save/load tests where new persistent state is genuinely needed.
6. Add resident schedules and gradual story introductions for the Shetty/Nayak families in a separate, coherent content step. Keep Isha and Tara friendship-only; do not invent instant closeness or force all eight residents into the first scene.
7. Keep art untouched until the user explicitly lifts the asset hold. Use existing layout/presentation foundations or restrained placeholders; do not create new character art.
8. Run the full verification workflow and update this handoff before merging.

Do not merge PR #26 as-is. It is based on an older main SHA and its six-room `NeighbourHomeBlueprint` is incompatible with the current seven-room Ananya content model and visit lifecycle. Its useful runtime concepts (availability gate, map entry, first-visit journal record) are captured above and should be reimplemented against current main.

At the pre-PR #32 integration inspection, src/world/neighbour-homes.ts had Ananya's authored multi-room home, minimal Meera/Devika foundations and three generic placeholders. PRs #32 and #33 subsequently connected the five authored neighbour homes to the playable map and daily-life explorer. The grandparents' home remains a separate town location/home explorer by design. This paragraph is retained as historical context, not a description of current main.

Open PR #26 (`feat/ananya-enterable-home-v2`) is based on an older main SHA and uses an earlier, incompatible six-room `NeighbourHomeBlueprint` shape. It adds a runtime UI integration for Ananya, but that branch's `ANANYA_HOME` model does not match the current seven-room `NeighbourHome` content schema and current access/visit lifecycle. Do not merge PR #26 as-is. Preserve the useful runtime idea (map visit gate, enter/leave flow, first-visit journal record) and re-implement it against the current main architecture; then close or supersede the stale PR after confirming no unique needed changes are lost.

Original required design outcome — now implemented and retained as regression constraints:
- Exactly six principal homes, including the grandparents' existing home.
- Keep Ananya, Devika and Meera as distinct existing homes.
- Replace the extra generic placeholders with Shetty and Nayak homes.
- Do not create a seventh principal household.
- Do not treat the grandparents' home as owned by Candy.
- Update typed IDs, content registry, tests and any references/consumers atomically.
- Add resident/household data only where its source of truth belongs; do not duplicate schedules or relationship state inside the home-content registry.
- Do not falsely imply all homes are fully explorable just because registry entries exist. Author meaningful room/access/hotspot foundations and tests proportionate to the milestone.
- Keep the new eight characters friendship/social content as specified; no romance flags for Isha or Tara.

Before editing, search all uses of `NeighbourHouseId`, home IDs, the six-home assumptions, map/place registries, visit lifecycle and save references. Check open PR #26 for overlap/conflicts before choosing integration strategy.

## 7. Pull requests and branches — last checked (26 December 2026)

Open PRs confirmed on 26 December 2026:
- PR #26 — `Add Ananya’s enterable six-room home`, branch `feat/ananya-enterable-home-v2`, base `main`. Still open, but based on an older main SHA and incompatible with the newer seven-room home-content/visit model. Do not merge as-is; its useful runtime visit-gate/journal ideas are captured in Section 6 for reimplementation.
- Draft PR #1 — `Add environment continuity and asset production records`, branch `art/environment-continuity`. Still open as draft; do not inspect or integrate user artwork while the asset hold remains active.

PR #37 (immediate-family long-term stories), PR #36 (everyday social dialogue), PR #35 (grandparent arcs), PR #34 (younger resident arcs), PR #33/#32 (playable neighbour-home integration), PR #31 (six-house content foundation) and PR #30 (handoff + CI repair) are merged. PRs #27, #28 and #29 (initial home registry, visit lifecycle, test-loader fix) are also confirmed merged. PR #25 is closed and unmerged; it is an earlier superseded attempt at the same Ananya-home work.

## 8. Asset hold and Android boundary

- The user is generating one master portrait for each of the eight new Shetty/Nayak residents.
- Do not inspect, modify, generate, review or integrate any user-uploaded art until the user explicitly confirms the upload batch is complete and lifts the hold.
- Full expression/pose/outfit asset packs for the new residents are deferred.
- Do not start Android APK packaging. The wrapper exists on a separate branch but is not the current priority.

## 9. Collaboration expectations

- Continue autonomously; do not pause for approval on routine implementation decisions.
- Avoid asking the user to repeat established canon or re-explain prior work.
- Do not restart from scratch or replace working systems unnecessarily.
- Be honest about what is merged, what is pending, what was tested and what was not.
- Keep the quality bar high: consistent, polished, coherent, carefully tested work; never claim superiority or completion without evidence.
- When a task is done, update this handoff and the owning docs so a fresh conversation can resume directly.


## 7. Runtime integration milestone — merged

**Merged PR:** [#32 — Integrate playable neighbour-home visits](https://github.com/candy222006/the-neighbours-remaster/pull/32)  
**Merge commit / current main at merge:** `f47782265797292e172b7837771b288b3ea89a0d`  
**Work branch:** `feat/playable-neighbour-homes`.  
**Follow-up polish PR:** [#33 — Polish neighbour-home room layout](https://github.com/candy222006/the-neighbours-remaster/pull/33), merged as `c7a4e5bde8c6bfcaca7a89cae234ccbcbfc68fff`.

The playable neighbour-home integration now connects the five authored homes to the location registry, town map and daily-life place panel. The existing visit lifecycle is used for entry, room navigation and hotspot actions; the grandparents' four-room explorer remains a separate path.

- Added stable enterable location IDs for Ananya, Meera, Devika, Shetty and Nayak homes. Home locations are preserved by world-state normalisation.
- Added period-based resident schedules for the three established neighbours and all eight Shetty/Nayak household members. Availability is derived from the current day/period and existing story gates where already defined; schedules do not create instant friendship or romance.
- A home can be entered only when a resident is scheduled there and marked available. Map and daily-life entry points share that check.
- Guest rooms are immediately accessible. Invitation rooms remain locked until Candy has a conversation at an authored talk hotspot; family-only rooms remain private.
- Room navigation and hotspot selection use the existing `NeighbourHomeVisit` lifecycle. Look/browse outcomes are journalled; social and time-spending actions advance the daily period.
- Hotspot actions are guarded by save flags per in-game day, so leaving and re-entering does not reset the daily action limit. Visit counts and invitations are also stored in existing flags; no save-schema bump is intended.
- The grandparents' explorer and existing room actions are preserved. No art was inspected or changed; no APK work was started.

**Validation passed:** [PR #32 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856435166) passed **147 tests, 0 failures**, TypeScript and production build; [post-merge main run #51856562557](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856562557) also passed. Follow-up [PR #33 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856685721) passed **148 tests, 0 failures**, TypeScript and production build. PR #32 and PR #33 are merged. [post-merge main run #51856780620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856780620) also passed **148 tests, 0 failures**, TypeScript and production build. No browser playthrough or Android device test has been claimed.

**Next task after merge:** add authored, optional first encounters and character-specific conversation/relationship callbacks for the Shetty and Nayak residents; keep Isha and Tara friendship-only and avoid forcing all household members into a single introduction scene.


### CI feedback and corrections

The first PR #32 verification attempt on `3be79deaa0ec84b7cc131b2ab070e684bb3e158f` ran 147 tests: 143 passed and four failed. Failures were test expectations that still named the old map footnote/Ananya garden label, plus the schedule test's hard-coded activity-only location set. The schedule data also needed a separator correction and non-overlapping home periods for Meera and Devika. These corrections are on the current branch; the next CI run must verify the latest head before merge.


## 10. Younger resident story milestone — merged

**Merged PR:** [#34 — Give the younger neighbours independent story arcs](https://github.com/candy222006/the-neighbours-remaster/pull/34)  
**Merge commit / current main:** `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`  
**Work branch:** `feat/young-neighbour-character-arcs`.

The user's direction is explicit: Isha, Kabir, Rohan and Tara must have meaningful independent stories comparable in care and continuity to the established neighbours and grandparents. Their parents are not the centre of these four arcs.

The current branch adds:
- A first meeting plus three follow-up story moments for each of the four younger residents (16 authored events total).
- Isha: visual-communication studio project, feedback, print legibility and creative ownership.
- Kabir: an age-appropriate cardboard town/bridge/waterway project and school show-and-tell.
- Rohan: a college-friends game night, shared responsibility and gradual friendship with Candy.
- Tara: a college music-group arrangement, owning a rehearsal mistake and collaborative confidence.
- Schedule-backed events across the authored home/public locations. Events remain optional and recur at the next authored availability if missed.
- Four new relationship/memory identities, with backward-compatible empty defaults for existing version-nine saves.
- People-directory entries using neutral initials while portraits remain under the asset-upload hold.
- A story-moment button inside the neighbour-home explorer so first meetings and home follow-ups are actually reachable without leaving the house.
- Tests for all 16 events, schedule availability, progression order, non-romantic effects, save compatibility and in-home UI access.

No parent-centric story has been substituted for the four younger residents' own arcs. No new art was inspected, generated or integrated. No APK packaging has started.

**Verification passed:** [PR verification run #51858365338](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858365338) passed **156 tests, 0 failures**, TypeScript and production build. PR #34 was squash-merged as `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`. Post-merge `main` verification is queued as run `51858447098` at the time of this update. No manual browser playthrough or Android device test is claimed.

**Next milestone:** add recurring, character-led stories for Srinivasa and Saraswathi beyond the existing Week One family scenes and callbacks. Keep both grandparents autonomous, distinct and grounded; do not reduce them to exposition or generic daily greetings. In parallel, preserve the optional youth arcs and later deepen their callbacks rather than making them mandatory.


### CI feedback — youth arc integration

The first complete test step on run [#51858130573](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858130573) passed **156 tests, 0 failures**. The subsequent TypeScript build caught two integration issues:
- The existing portrait-motion profile map was typed against the expanded `CharacterKey`; it is now deliberately scoped to the three characters with approved portrait/motion calibration.
- `NeighbourHome` content does not own a town `locationId`; the in-home story button now resolves its location through the existing `NEIGHBOUR_HOME_LOCATIONS` registry.

The portrait placeholder regression was also aligned with the safe typed portrait registry. These fixes are on the current branch; verify the latest head with a fresh full Actions run before merge.


## 11. Grandparent story milestone — merged

**Merged PR:** [#35 — Give the grandparents independent recurring stories](https://github.com/candy222006/the-neighbours-remaster/pull/35)  
**Merge commit / current main:** `abcfb83f5ba5a89d7943920761b497374f743294`  
**Work branch:** `feat/grandparent-character-arcs`.

The next content slice adds two independent four-event arcs:
- **Srinivasa (Ajja):** a lakeside walking habit, the weight of being the neighbour everyone asks for help, deciding which small responsibilities can wait, and keeping time for his own interests.
- **Saraswathi (Ajji):** a small plant-cutting exchange, sharing gardening knowledge without taking responsibility for everyone else's plants, and keeping a personal corner of the veranda.

Both use existing schedule locations (lake, home, market), character-specific saved memories and relationship records, and friendship/family-appropriate effects only. They are optional and do not replace the arrival-week story. No art assets or Android packaging are touched. **Verification passed:** [PR verification run #51858948267](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858948267) passed **163 tests, 0 failures**, TypeScript and production build. PR #35 was squash-merged as `abcfb83f5ba5a89d7943920761b497374f743294`. [Post-merge main verification #51859042476](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859042476) also succeeded. No manual browser playthrough or Android device test is claimed.

**Next milestone:** replace the generic daily-social fallback for Isha, Kabir, Rohan and Tara with character-specific, callback-aware ordinary conversations. Enrich Ajja and Ajji's everyday exchanges too, without making every interaction a major story beat. Keep the existing optional arcs, friendship-only boundaries and age-appropriate interactions.


## 12. Everyday social dialogue milestone — merged

**Merged PR:** [#36 — Add everyday social dialogue and story callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/36)  
**Merge commit / current main:** `b22db0cbec612c8d43b1da2c951940e767c2e96f`  
**Work branch:** `feat/character-social-dialogue`.

The current branch replaces the generic daily-social fallback for Isha, Kabir, Rohan, Tara, Ajja and Ajji with character-specific exchanges. Each character has multiple deterministic lines selected by day and period, plus callbacks after their story arcs complete. The existing social action still consumes time and records the exchange in the People journal. The other established neighbour exchanges remain intact.

Tests cover dialogue variety, callbacks, friendship-only boundaries for Isha/Tara, age-appropriate Kabir dialogue and integration with the existing time-costing interaction. No artwork or Android packaging is touched. **Verification passed:** [PR verification run #51859305610](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859305610) passed **169 tests, 0 failures**, TypeScript and production build. PR #36 was squash-merged as `b22db0cbec612c8d43b1da2c951940e767c2e96f`. [Post-merge main verification #51859428123](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859428123) also succeeded.


## 13. Immediate-family story milestone — merged

**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)  
**Merge commit / audited main:** eb102d58de3114d973cd4480fa4bbba8fdc576ba  
**Work branch:** story/lakshmi-nandini-long-arcs  
**PR verification:** [Verify game #51861608141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51861608141) — **177 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51861704554 succeeded. The subsequent handoff-only main update at commit 2ac1f86781455dfe1d0823f4925adb8f36dfbd45 also passed push verification run #51861873807.

The user explicitly corrected the story balance:
- **Lakshmi (Amma, 48)** and **Nandini (older sister, 24)** are the two major immediate-family story characters and must receive substantial, independent storylines.
- **Raghav (Appa, 52)** and **Arjun (older brother, 27)** remain supporting roles with a few meaningful moments, not equivalent multi-week arcs.

The implementation preserves the existing Week One screenplay and adds continuity:
- Friday individual calls for Nandini, Arjun, Lakshmi and Raghav remain intact, including the distinct optional follow-up branches for Nandini and Lakshmi.
- Sunday still offers the optional family group video call with all four members.
- Individual Friday calls now add a memory for the chosen family member; the Sunday group call records a memory for all four.
- All four immediate family members appear in the People journal with the correct **Immediate family** status. Version-nine saves gain default relationship/memory records without a schema bump.

### Lakshmi — five optional stages, Weeks Two–Six

Her arc is delivered through the family-call activity and develops her own life beyond caretaking: the evening walk she chooses for herself, the neighbour friendship that grows through ordinary repeated conversations, her cooking experiments and recipe notes, memories of the grandparents' home, and a sustainable weekly rhythm with room for her own plans. Her walking companion remains unnamed; do not invent a name without user approval.

### Nandini — five optional stages, Weeks Two–Six

Her arc follows the weekend design course she had been postponing, her small room-corner creative project, balancing interests with a busy week, finishing a useful but imperfect result, and choosing what she wants to explore next. Keep her self-directed and retain the natural teasing/sibling dynamic. Candy can listen, ask questions and offer feedback; he is not her rescuer or project manager.

### Runtime and relationship rules

- The player explicitly chooses whom to call. If an unfinished Lakshmi/Nandini stage is available, that call opens the next stage for that character; otherwise the existing short call remains available.
- Stages are gated by Weeks Two–Six, but an unfinished stage remains available later if a week is missed. Later stages cannot leapfrog unfinished earlier stages.
- Family conversations are remote calls, not physical NPC schedule entries at the grandparents' home.
- Family story effects use familiarity, trust and respect plus named memories/flags only. They never change chemistry or affection.
- Only Lakshmi and Nandini are assigned continuing multi-week family arcs. Raghav and Arjun keep the existing supporting calls and group-call presence.

### Files changed in PR #37

- src/story/arcs/family.ts — ten authored multi-stage family-call events and progression resolver.
- src/main.ts — family-call routing, People-directory entries, immediate-family labels, relationship/memory defaults and version-nine save restoration.
- src/story/types.ts — family keys added to CharacterKey.
- src/story/chapter-1.ts — Week One individual/group call memory effects; existing scene text and routes preserved.
- tests/family-arcs.test.mjs and tests/story.test.mjs — progression, optional-call continuity, memory effects, family-only relationship effects, save compatibility and character-effect validation.
- docs/CHARACTER-BIBLE.md and docs/DEVELOPMENT-ROADMAP.md — additive story direction and milestone status.

No artwork was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging or Android device validation was started. No manual browser playthrough is claimed.

**Next exact task:** use an available browser environment to play through the family-call flow from both a clean save and a migrated version-nine save. Verify: Friday branch choices, Sunday group-call memories, Week Two–Six stage order, missed-week catch-up, People-journal entries, and that Raghav/Arjun remain supporting-only. Record any actual UI issues before expanding later-week cross-character callbacks for the youth and grandparents.


## 14. Family-call routing and documentation consistency — merged

**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)  
**Merge commit:** \`43ae58e66ce5241121cd24a45eb014a729856285\`  
**Work branch:** \`test/family-call-routing-and-doc-audit\`  
**PR verification:** [Verify game #51862472345](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862472345) — **178 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification [run #51862553094](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862553094) also succeeded.

### Code and regression coverage

- Family-call choice routing now lives in \`src/story/arcs/family.ts\` as \`getFamilyCallArcEvent\`; \`src/main.ts\` delegates to that resolver rather than duplicating character selection inline.
- Only \`personal-call-lakshmi\` and \`personal-call-nandini\` resolve to multi-week arcs. Raghav, Arjun and unknown choice flags return no arc and continue through the existing short-call flow.
- Regression tests cover both first-stage routes, supporting-role fallback, unknown choices and week-gated progression.

### Documentation reconciliation

- \`README.md\` now describes map navigation as destination-based travel rather than a static directory or continuous free-roam.
- \`docs/DEVELOPMENT-ROADMAP.md\` no longer claims the Shetty/Nayak first meetings and story arcs are outstanding; it distinguishes the existing family-call activity from the future dedicated phone Calls app.
- \`docs/INTERACTIVE-WORLD-ARCHITECTURE.md\` now correctly describes schedule-gated neighbour-home integration and current phone-app capabilities versus remaining work.

No canon or master-plan material was removed. No art was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging, Android device validation or manual browser playthrough was performed.

**Next exact task:** audit the shared contextual-action engine and the Ravi Stores purchase/economy path. Implement one narrow runtime migration so the existing purchase flow uses the engine's atomic validation/effects while preserving the transaction ledger, save shape, UI feedback and existing public return reasons. Add regression tests for successful purchases, insufficient funds, invalid quantities, inventory/wallet immutability on failure and transaction history. Do not expand to other shops until this vertical slice is verified.


## 15. First shared-interaction runtime migration — merged

**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)  
**Merge commit:** \`42b7150183fd71d635d08db3ecde4360fa5c7727\`  
**Work branch:** \`feat/ravi-store-shared-interactions\`  
**PR verification:** [Verify game #51862905667](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862905667) — **184 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge push verification is queued as run #51862985797 at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`purchaseStoreItem\` now builds a typed \`buy\` interaction and delegates wallet/inventory validation and effects to \`performInteraction\`.
- The economy module continues to own the transaction ledger: IDs, item names, quantity descriptions, negative amounts, balance-after values and 100-entry retention are preserved.
- The save schema remains version 9; no new persisted state was introduced.
- \`InteractionContext.day\` and \`period\` are optional for actions that do not need calendar gating. If an action declares a day or period requirement and that context is missing, it still fails closed.
- Added tests for multi-quantity purchase, transaction sequencing, insufficient funds, invalid quantities, unknown products, malformed economy state and missing time context.

### Files changed

- \`src/story/economy.ts\`
- \`src/world/interactions.ts\`
- \`tests/interactions.test.mjs\`
- \`tests/economy-interactions.test.mjs\`
- \`tests/story.test.mjs\` (existing economy loader now links the shared interaction module correctly)

No other shop or device action was migrated in this PR. No art, canon or Android packaging was touched.

**Next exact task:** extend the same atomic action path to \`recordExpense\` and its callers. Include market and pharmacy inventory additions as interaction effects rather than applying them after the wallet transaction; preserve café, bakery and tea-stall order semantics, transaction descriptions and journal/save behavior. Add regression tests for wallet + inventory + ledger atomicity and failure immutability before migrating any more screens.


## 16. Shared service-purchase actions — merged

**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)  
**Merge commit:** \`f1c0f0521fd27d730b858f2b464d029c31c8828e\`  
**Work branch:** \`feat/shared-service-purchase-actions\`  
**PR verification:** [Verify game #51863288394](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863288394) — **187 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51863363458 was queued at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`recordExpense\` now uses the shared atomic interaction engine for all service purchase/order wallet validation and effects.
- Tea stall, Corner Café, Kavya’s Bakery, morning market and Sahana Pharmacy continue to use the same economy transaction ledger and existing order/payment/journal behavior.
- Market and pharmacy pass inventory additions into \`recordExpense\` as action effects; wallet deduction and inventory addition now succeed or fail together. The UI no longer applies a second, separate inventory mutation after payment.
- Invalid amounts, invalid inventory additions, insufficient funds and malformed state fail without mutating the original economy state.
- Save schema remains version 9; no new persistent state was introduced.

### Files changed

- \`src/story/economy.ts\` — atomic \`recordExpense\` action and optional inventory effect.
- \`src/main.ts\` — market/pharmacy inventory effects now flow through the economy action.
- \`tests/economy-interactions.test.mjs\` — atomic service purchase, quantity, insufficient-funds and no-inventory expense coverage.
- \`tests/story.test.mjs\` — existing UI integration assertions aligned to the new action boundary.

No artwork, canon, Android packaging or device testing was touched. No manual browser playthrough is claimed.

**Next exact task:** audit non-purchase service interactions (inspection, talk, seating, waiting and collection) and identify one bounded action that can use the shared engine without duplicating story flags, relationship state, order state or journal behavior. Keep connected-room navigation and clean/migrated-save manual playtesting on the roadmap; do not claim those have been completed.


## Session update — 26 December 2026

### Long-form story planning

- Created draft PR [#41 — Plan the long-form Neighbours narrative campaign](https://github.com/candy222006/the-neighbours-remaster/pull/41).
- Branch: `story/longform-campaign-architecture`.
- Added `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` (391 lines): campaign emotional spine; proposed Chapters Two–Seven; a detailed two-week Chapter Two concept; independent trajectories for the established ensemble; cross-character continuity and memory rules; honest playtime accounting; production gates and non-goals.
- This is a production proposal only. It does not add playable runtime content, lock new canon or claim a 30–100 hour game already exists.
- No assets were inspected, generated, changed or integrated. Asset-upload hold remains active. No Android packaging was started.

### Narrative measurement discrepancy found

`docs/NARRATIVE-EXPANSION-TRACKER.md` reports an older 142-beat / 7,947-total-word / 6,098-longest-route snapshot. The current `docs/CHAPTER-1-SCRIPT.md` separately reports approximately 23,170 words across branches and a 12,144-word longest route. These measurements conflict. Do not quote either as newly verified until a fresh route analysis is run against current executable story data. The tracker has been amended to preserve the historical snapshot and make reconciliation the next exact narrative task.

### Current repository state at this handoff

- Main: `16bac66ffb0e57cb30fdbbf9a808a281b30339d1`.
- Latest main verification run: [51863438531](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863438531), completed successfully.
- PR #41 is open as a draft; its CI must be refreshed after the final documentation commits.
- PR #26 (Ananya's six-room home) remains open and is reported non-mergeable against its older base; inspect/rebase/reconcile before relying on it. Do not inspect PR #1 while the asset hold is active.

### Next exact task

Inspect PR #26's full source/test diff and current CI against the latest main. Its Ananya-home work is still open and reported non-mergeable against an older base; do not merge blindly. Decide whether to rebuild the feature cleanly from main or leave it deferred. Then complete the outstanding clean-save and migrated-save family-call checks (including missed-week catch-up and journal continuity). Once those gates are clear, begin Chapter Two screenplay production using `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` as a proposal, not locked canon.


### Route-audit result — PR #41

- Added a reproducible Chapter One route-metrics test to `tests/story.test.mjs`.
- Latest corrected run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704) passed: 188 tests, story/relationship validation, TypeScript and production build.
- Source-derived metrics: 258 beats; 23,302 words across all beat text, choice labels and choice responses; shortest complete route 5,486 words; longest complete route 10,283 words.
- The earlier screenplay estimate of 23,170 total / 12,144 longest is not reproduced by the new explicit graph calculation. The tracker and screenplay now record the new definition and retain the older figures only as historical estimates.


### Final branch verification — 26 December 2026

- Final PR #41 head: `71ddc89f656cddb6354a32b4e7ac88ca35163088`.
- Final CI run [51865983608](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865983608) completed successfully: story/relationship validation, TypeScript and production build passed.
- PR #41 remains a draft and is not merged. The proposal is reviewable; no later chapter is playable yet.


## Current handoff override — 26 December 2026 (Relationship-led choice progression)

- **Active implementation branch:** design/relationship-led-choice-progression, based on main 17a31b918c0ad9444fdd6012046cf0335f6b8cfc.
- **Implemented on branch:** getAvailableChoices no longer filters dialogue options by relationship thresholds. Relationship stats now shape reactions/outcomes and still apply stat, memory and flag effects. Contextual requiresFlag choices remain conditional only when the referenced prior event is necessary for the callback to make sense.
- Added tests/relationship-led-choices.test.mjs for relationship-threshold visibility, contextual callback flags and retained relationship/memory/flag effects.
- Added the design policy to docs/GAME-DESIGN.md, a source-derived Chapter One cast/importance audit to docs/CHAPTER-1-SCRIPT.md, and status/acceptance criteria to docs/DEVELOPMENT-ROADMAP.md.
- Chapter One speaker audit: 13 human speaker roles excluding narration; 10 named characters including Candy (9 named supporting characters), plus 3 unnamed role-based speakers. The Chapter One cast importance breakdown is recorded in the script document.
- **Not yet merged or CI-verified at this handoff entry.** Run the full verification workflow, inspect the resulting test/build output, then open and merge a PR if green. Manual browser playthrough remains outstanding. Do not claim this is playtested.
- Existing open PR #48 (Chapter Two shared-space slice) remains separate. Asset-upload hold remains active; do not inspect or integrate uploaded art. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Relationship-led choice progression merged)

- **Merged PR #50:** [Make Chapter One relationship-led without hiding choices](https://github.com/candy222006/the-neighbours-remaster/pull/50). Squash merge: 499b99f01677b859c9d1ed4c5cc4225d752e1053. Latest main at this update: 499b99f01677b859c9d1ed4c5cc4225d752e1053.
- **Implementation:** relationship-score thresholds no longer hide dialogue options. Removed the obsolete requiresRelationship choice type and its six Chapter One uses. Familiarity, trust, chemistry, affection and respect continue to change through authored choices and influence scene reactions/outcomes. Contextual requiresFlag callbacks remain conditional only when the earlier event is needed for the callback to make sense.
- **Tests:** added tests/relationship-led-choices.test.mjs and updated tests/story.test.mjs to verify all relationship options remain visible, prior-event callbacks stay contextual, and relationship stats/memories/flags still persist. PR verification run [#51933395030](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933395030) succeeded, including the complete 203-test suite, TypeScript check and production build.
- **Design records:** docs/GAME-DESIGN.md defines the relationship-led/full-story-access policy; docs/DEVELOPMENT-ROADMAP.md records acceptance criteria; docs/CHAPTER-1-SCRIPT.md contains the source-derived Chapter One cast and importance audit.
- **Chapter One cast count:** 13 human speaker roles excluding narration: 10 named characters including Candy (9 named supporting characters) and 3 unnamed role-based speakers. The script audit lists each person's importance and first-week contribution.
- **Limitations:** no manual browser playthrough has been performed. Post-merge main verification run is [#51933476876](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933476876); refresh its final status. Existing open PR #48 remains separate. Asset-upload hold remains active; no art was inspected or integrated. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Finish Week One before player playthrough)

- The user has delegated creative direction and asked that the complete game be finished before their first playthrough. They do not want interim browser playtests; reserve their first playthrough for the completed Android build.
- Do not treat manual player testing as a blocker for writing or story completion. Continue automated story/relationship tests, TypeScript checks and production builds throughout development. Final device/playthrough validation belongs to the APK release milestone.
- Current active branch: story/chapter-one-full-editorial-pass, based on latest main 71cdc61a73caff596cacc346bd4441e762fd908f.
- First editorial implementation: ported the 33 scene-text changes from the earlier Chapter One Kannada-English editorial branch onto current main without restoring obsolete relationship gates. Routine parenthetical glosses are reduced to 16; all 258 scene beats and existing routes remain intact.
- Added tests/chapter-one-voice.test.mjs to guard selective gloss use and spoken Kannada presence on every day of Week One.
- Chapter One remains the immediate writing focus. Finish the Monday–Sunday story, character voice, continuity, callbacks and route outcomes before broadening into more later-week writing. Do not inflate word count for its own sake.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last, after the full game and approved assets are ready.


## Current handoff override — 26 December 2026 (Chapter One dialogue pass merged)

- **Merged PR #51:** https://github.com/candy222006/the-neighbours-remaster/pull/51
- **Merge commit / latest main at this update:** 8ac57561229f9b18342f75dbbe65e3647195a4f8.
- Ported the selective Kannada-English editorial pass onto the latest main branch. Routine parenthetical translations are reduced from 51 to 16 across the source; 33 scene text blocks were refined. All 258 scene beats, scene order, choice destinations, relationship effects, flags and save schema remain unchanged.
- Added tests/chapter-one-voice.test.mjs: selective parenthetical gloss guard, spoken Kannada presence across all seven days, full graph reachability from arrival, cycle detection, and a single Sunday terminal.
- Updated the stale legacy narrative-length assertion to the reproducible 9,500-word longest-route floor; the separate source-derived route metrics test remains authoritative. The first PR run exposed the stale 12,000-word assertion; corrected it before merge.
- Verification on final PR head bed127b73c2cc5c13824850a290dd9bbdb1d7b30 passed the full story/relationship validation, TypeScript check and production build in run 51935345605. Post-merge main verification run 51935481854 was queued at handoff update; refresh it before claiming post-merge success.
- PR #42 was closed as superseded by #51. PR #48 remains separate and is not part of the Week One editorial pass.
- User's first playthrough is reserved for the completed Android build. Do not request interim browser playtests. Continue automated tests and source-level narrative review; final device acceptance belongs to the APK milestone.
- **Next story task:** audit all first-week missed-encounter paths and Sunday follow-ups. Ensure Ananya, Meera and Devika's substantial first-week personal scenes remain discoverable without requiring one exact earlier encounter or a high relationship score. Preserve contextual callbacks only when they refer to events that actually occurred.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last.


## Current handoff override — 26 December 2026 (Missed Week One encounter recovery)

- Active branch: story/week-one-missed-encounter-recovery, based on the latest merged Chapter One dialogue polish.
- Source audit found Sunday personal visits for Ananya and Meera were hidden by met-ananya / met-meera flags. This contradicted the single-playthrough promise after a missed scheduled introduction.
- The branch removes those two gates, records meeting flags and memories on the Sunday visit, makes the visit dialogue work as a first proper conversation or a continuation, and marks all three core neighbours as encountered when Candy attends Saturday's shared gathering.
- Devika's later arc now accepts met-devika as a valid first-meeting prerequisite as well as returned-devika-folder; the Thursday folder-specific callback remains distinct and is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for no-flag Sunday availability, Saturday meeting flags and Meera/Devika later-arc entry after recovery.
- Continue auditing all missed first-meeting and arc-entry routes, especially the path where Candy skips both Saturday and Sunday. Later scheduled recovery should prevent permanent loss of a substantial arc.
- User's first playthrough remains reserved for the completed Android build. Automated verification continues; asset hold remains active; Android packaging remains last.


### Sunday route recovery extension

- The Sunday lake scene now offers a detour through the neighbourhood before heading home. Both family and solo lake routes converge there, so the Sunday personal visits are not exclusive to the stay-home choice.
- Saturday's shared-gathering text now includes a direct greeting from each of Ananya, Meera and Devika, matching the three encounter flags recorded on entry.
- The remaining recovery case is a player who skips Saturday's gathering and all Sunday neighbour visits. Later scheduled first-meeting fallbacks must cover that path; do not claim the wider missed-arc audit is complete yet.


## Current handoff override — 26 December 2026 (Week One missed-meeting recovery merged)

- **Merged PR #52:** https://github.com/candy222006/the-neighbours-remaster/pull/52
- **Merge commit / latest main at this update:** 7f0adb48b30061138966a6c7ef905de170a5e4c0.
- Sunday visits for Ananya, Meera and Devika are no longer hidden by prior-meeting flags. Choosing a visit records the relevant meeting flag and memory; the dialogue openings remain natural whether this is a first proper conversation or a continuation.
- The Saturday shared gathering now includes a direct greeting from each of the three neighbours and records all three as encountered when the scene is entered.
- The Sunday lake scene now offers a neighbourhood detour from both the family and solo outing routes; the stay-home route retains its own walk option.
- Devika's later arc accepts either the specific Thursday folder-return event or a genuine later first-meeting flag. The folder-specific callback is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for Sunday availability with no prior flags, Saturday encounter flags, Meera/Devika later-arc entry, Ananya's shared recovery flag, and lake-route access.
- Final PR-head CI passed run 51936025971: story/relationship validation, TypeScript and production build. Post-merge main CI should be refreshed before claiming a separate post-merge run.
- **Remaining recovery edge:** a player who skips the Saturday gathering and all Sunday neighbour visits still needs a later scheduled first-meeting fallback. Add this before treating the wider missed-arc audit as complete.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks)

- Active branch: story/later-first-meeting-fallbacks, based on the merged Week One missed-meeting recovery.
- This closes the remaining first-meeting edge: if Candy skips the Saturday gathering and all Sunday neighbour visits, the first scheduled Week Two arc slot offers a proper introduction rather than permanently hiding the arc.
- Ananya fallback: Tuesday morning, Week Two, at her home. It completes the garden-stage entry while recording met-ananya.
- Meera fallback: Monday morning, Week Two, on the green path. It completes the first photography-stage entry while recording met-meera.
- Devika fallback: Wednesday evening, Week Two, at the tea stall. It completes the first agreement-stage entry while recording met-devika; it does not fabricate the Thursday folder-return memory.
- The resolver now passes the current world week into Meera and Devika arc functions. Their default week remains 1 for existing direct callers.
- Added tests/later-first-meeting-fallbacks.test.mjs for the three scheduled recovery gates, first-stage completion flags, and resolver week propagation.
- Continue the broader Week One continuity and route-outcome audit after this passes CI. User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks merged)

- **Merged PR #53:** https://github.com/candy222006/the-neighbours-remaster/pull/53
- **Merge commit:** ba1b902006843128126be0e05f23d832d053d9fb.
- If a player misses all Week One opportunities to meet the three core neighbours, their first scheduled Week Two arc slot now becomes a natural first introduction rather than permanently withholding the arc.
- Ananya: Tuesday morning at her home; the fallback completes the Week Two garden-stage entry and records met-ananya.
- Meera: Monday morning on the green path; the fallback completes the first photography-stage entry and records met-meera.
- Devika: Wednesday evening at the tea stall; the fallback completes the first agreement-stage entry and records met-devika without inventing the Thursday folder-return event.
- Meera and Devika arc resolvers now receive the current world week; existing direct callers retain a default of Week One.
- Added tests/later-first-meeting-fallbacks.test.mjs and updated the arc-selector assertion to cover week propagation.
- Final PR-head verification passed run 51936582883: story/relationship tests, TypeScript and production build. Refresh post-merge main CI before claiming its result.
- Next Chapter One polish target: audit time metadata for the opening Monday scenes and the first Tuesday transition. All executable story beats should show a coherent day/period in the chapter header, save summary and scene presence system; only tag them after confirming their authored time.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Week One time metadata complete)

- Active branch: story/chapter-one-time-metadata, based on the latest merged missed-meeting recovery.
- Added explicit day/period metadata to the 28 opening and early Tuesday beats that previously lacked it. All 258 Chapter One beats now carry a day and period.
- Normalized all descriptive LATE MORNING values to the supported daily-world MORNING period; the daily world clock supports only MORNING, AFTERNOON, EVENING and NIGHT.
- Added StoryPeriod union to src/story/types.ts so unsupported period strings are rejected by TypeScript.
- Added regression coverage that every beat has a valid weekday and one of the four world-clock periods.
- This aligns chapter headers, journal timestamps, save summaries and town-presence lookups. Check CI before merging.
- Continue source-level story quality review after this metadata pass; user playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Chapter One time metadata merged)

- **Merged PR #54:** https://github.com/candy222006/the-neighbours-remaster/pull/54
- **Merge commit:** 6300220484a3efdbc2a35ba4d769936beb4b1c31.
- Added explicit day and period metadata to the 28 opening Monday and early Tuesday beats that previously lacked it. All 258 Chapter One beats now have a day and period.
- Normalized descriptive LATE MORNING values to the supported world-clock MORNING period. All 258 beat periods now use only MORNING, AFTERNOON, EVENING or NIGHT.
- Added StoryPeriod union to src/story/types.ts, so TypeScript rejects unsupported scene-period strings.
- Added regression coverage that every scene has a valid weekday and daily-world period.
- Final PR-head verification passed run 51936952666: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- This aligns scene headers, save summaries, journal timestamps and NPC-presence lookups with the daily world clock.
- Next: continue the first-week content/continuity review, focusing on route callbacks, family/neighbour voice distinction and whether optional scenes return naturally after a missed opportunity. Do not expand word count without a story reason.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Contextual callback flag audit)

- Active branch: story/chapter-one-flag-integrity, based on the merged Chapter One time-metadata pass.
- Added a regression test verifying every requiresFlag callback in Chapter One has an authored flag setter or enterFlags source. The current audit finds 21 contextual callback gates, all with setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship scores must continue shaping reactions/outcomes, never hiding dialogue choices or main story access.
- No story text or route destinations changed in this pass; this is a continuity guard against callbacks silently becoming unreachable.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest; asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback flag integrity merged)

- **Merged PR #55:** https://github.com/candy222006/the-neighbours-remaster/pull/55
- **Merge commit:** 1947d6a6b77010f6e9fe3ec66291f308a5caa0e6.
- Added regression coverage verifying every Chapter One requiresFlag callback has an authored flag setter or enterFlags source. The current audit has 21 contextual callback gates and all have setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship values remain consequence/reaction inputs, never choice-availability gates.
- No story text, scene routes, relationship effects or save data changed.
- Final PR-head verification passed run 51937205640: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue full Week One narrative/continuity polish; the first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Latest Chapter One route metrics)

- Active docs branch: docs/chapter-one-route-audit.
- The reproducible route-metrics test on PR #52 final head (run 51936025971) reports 258 beats, 23,090 words across all branches, 5,332 words on the shortest complete route, 10,503 words on the longest complete route, and 186,580,018,987,794,432,000 complete routes.
- This supersedes the previous 22,950 / 5,332 / 10,094 content measurement after the Sunday neighbour-detour recovery. The 140-word all-branch and 409-word longest-route increase is the new Sunday detour path, not filler.
- These are source-content measurements, not measured playtime. Do not claim the 2–3 hour target is proven; the user has asked to reserve their first playthrough for the completed Android build.


## Current handoff override — 26 December 2026 (Youth cast first-meeting coverage)

- Active branch: story/youth-first-meeting-coverage.
- Added tests/youth-first-meeting-fallbacks.test.mjs to verify Isha, Kabir, Rohan and Tara can each be introduced at their authored Shetty/Nayak household schedule with no prior relationship flags.
- This confirms the younger friend/household cast also has scheduled first-meeting entry points rather than requiring an earlier successful encounter. The tests preserve the established arcs and add no story text.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Meera/Devika first-meeting flags merged)

- **Merged PR #59:** https://github.com/candy222006/the-neighbours-remaster/pull/59
- **Merge commit:** 5c140a7802a715c5c725fcd90b5d8c810cc13e70.
- The Wednesday Meera introduction now sets met-meera on scene entry, including the brief-reply route that does not ask about photography.
- The Thursday Devika introduction now sets met-devika on scene entry, regardless of which reply Candy chooses. The separate returned-devika-folder callback still means the folder was actually returned.
- This prevents Week Two recovery introductions from replaying after Candy already met either neighbour.
- Final PR-head CI passed run 51938287406: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue first-week content polish and continuity review; no interim user playthrough. Asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback path reachability)

- Active branch: story/chapter-one-callback-paths.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored flag setter path, not merely have a setter somewhere in the source. This checks actual graph ordering and branch connectivity for the contextual callbacks.
- The existing callback-setter inventory has 21 unique required flags; this test checks each callback's route path after a setter.
- No story text or routes changed. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Callback route reachability merged)

- **Merged PR #60:** https://github.com/candy222006/the-neighbours-remaster/pull/60
- **Merge commit:** d7852b4062db6724c758d5048090dfd31a219985.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored setter path in the executable Chapter One graph, not merely have a setter somewhere in the source.
- This complements the flag-inventory test and the all-scenes-reachable / single-Sunday-terminal test. It protects contextual callbacks from becoming unreachable through route ordering mistakes.
- Final PR-head verification passed run 51938504446: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- The Week One structural acceptance checks now cover graph reachability, route closure, valid day/period metadata, callback setter existence and callback setter path reachability, plus no relationship-stat choice gates.
- Continue actual prose/character-voice review. Do not add filler for word-count targets. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday reflection branch continuity)

- Active branch: story/saturday-branch-continuity.
- A source review found the shared Saturday-evening family conversation implied Candy had personally attended the gathering, even when he chose the stay-home route. The follow-up choice also said the neighbour who made the strongest impression 'today', and its scene described the gathering as a direct observation.
- Rewrote the shared reflection to combine Candy's earlier-week impressions with Ajja and Ajji's account of the morning. The same prose now works whether Candy joined the activity or stayed home.
- Added regression coverage for both reflection scenes. No story route or relationship outcome changes.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday route continuity merged)

- **Merged PR #61:** https://github.com/candy222006/the-neighbours-remaster/pull/61
- **Merge commit:** 34dbddc9591716d6ca962125049b123409505d93.
- Fixed a shared Saturday-evening continuity problem: the stay-home branch previously flowed into narration that implied Candy had personally joined the gathering and returned with soil on his shoes.
- The shared Saturday ending now has Candy step out briefly before dinner, so the corner and the neighbours' wrap-up can be observed from either route.
- The family reflection now combines Candy's earlier-week impressions with Ajja and Ajji's account of the morning; it no longer assumes he attended. The neighbour-reflection choice label now matches its response.
- Added regression checks for both attendance paths. Final PR-head verification passed run 51939018727: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue checking branch convergence points for perspective/knowledge assumptions, then continue character-voice polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Ananya Friday first-meeting flag)

- Active branch: story/ananya-friday-meeting-flag.
- A follow-up first-meeting audit found Ananya's optional Friday garden encounter did not set met-ananya, despite the player speaking with her. Added enterFlags to that scene so choosing either the work question or the polite goodbye records the meeting.
- This prevents a Week Two first-meeting fallback from appearing after Candy already met Ananya on Friday. The specific ananya-work-talk flag remains tied only to the work conversation.
- Added regression coverage in tests/chapter-one-missed-encounters.test.mjs.


## Current handoff override — 26 December 2026 (Ananya Friday meeting flag merged)

- **Merged PR #62:** https://github.com/candy222006/the-neighbours-remaster/pull/62
- **Merge commit:** aca43cd72889961905a6593492273e4dc55d658d.
- The optional Friday garden encounter now sets met-ananya when entered. If Candy missed Tuesday's first introduction but speaks with Ananya on Friday, the Week Two fallback will not repeat a first meeting.
- The separate ananya-work-talk flag remains tied only to the work-focused reply; a polite goodbye still records that they met without pretending the deeper conversation happened.
- Final PR-head verification passed run 51939203984: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue the first-week branch-convergence audit and narrative polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family call access)

- Active branch: story/sunday-family-call-access.
- The Sunday family group video call was previously reachable only from the stay-home morning route. Added clear return-home call choices after the lake outing, the optional neighbourhood walk, and each of the three personal neighbour visits, so choosing to go outside or spend time with a neighbour does not silently remove the group-call scene.
- Each entry route records the same four family participants (Lakshmi, Raghav, Nandini and Arjun). The call remains optional; the player can still choose a quiet evening.
- Added regression coverage for all three entry routes and their family memory effects.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family-call access merged)

- **Merged PR #63:** https://github.com/candy222006/the-neighbours-remaster/pull/63
- **Merge commit:** 0dd41d5ced6c53a05e403b210e7b4ea0e0cacc19.
- The Sunday family group call is now reachable from the stay-home route, after the lake outing, after the neighbourhood walk, and after each of the three personal neighbour visits.
- Every entry choice records the same four family participants: Lakshmi, Raghav, Nandini and Arjun. The call remains optional.
- Updated the Sunday route and personal-scene tests for the new choices. Final PR-head CI passed run 51939728526: story/relationship validation, TypeScript and production build.
- This preserves access to the family group-call scene without forcing the player to choose between spending Sunday outdoors and speaking with family.
- Continue Week One branch/perspective audit. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Latest Sunday-call route metrics)

- Active docs branch: docs/chapter-one-route-audit-sunday-call.
- Route-metrics CI run 51939728526 reports 258 beats, 23,175 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, and 249,389,134,290,616,320,000 complete routes.
- This supersedes the previous 23,090 / 5,332 / 10,503 audit after adding Sunday group-call access from the lake, neighbourhood walk and personal neighbour visits. The 85-word total and 377-word longest-route increases are additional call choices and a newly available combination of family and neighbour content, not filler.
- These are source-derived authored-content measures, not playtime. The user's first playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Sunday call after home activities merged)

- **Merged PR #65:** https://github.com/candy222006/the-neighbours-remaster/pull/65
- **Merge commit:** be8e6812ce385022b2e4120672314503f40cf1a3.
- Sunday kitchen, radio and rest scenes now offer a choice to join the family group call or continue to the evening. The group call remains accessible after all first-level Sunday home and outing routes.
- CI run 51940093763 passed story/relationship validation, TypeScript and production build.
- Latest route audit: 258 beats, 23,229 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, 254,931,115,052,630,016,000 complete routes. The 54-word increase from the previous audit is the additional call-choice copy; shortest/longest route word counts are unchanged.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 27 December 2026 (Chapter Two shared-space close guard rebased)

- **Branch:** `story/chapter-two-close-guard-mainline`, based on current main `5d91518b07fc6caec558cfc4e19a69905b6d13c5`. This replaces stale PR #192's branch, which diverged after the Week One family-continuity merge.
- **Audit finding:** the Chapter Two shared-space opening/trial could reappear after the C2-14 date-boundary close if its stage remained unfinished.
- **Correction:** `getSharedSpaceArcEvent` now returns no event after `chapter-two-complete`. Regression tests cover unfinished opening and trial states, and confirm Isha, Tara and Rohan's separately schedule-grounded longer-form scenes remain available.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Tuesday evening family rhythm, final rebase)

- **Branch:** `story/tuesday-evening-family-rhythm-final`, based on current main `3b28c3841b40046c9e980817b894c7065a933152`; clean replacement for superseded PRs #190 and #196.
- **Addition:** after either Tuesday afternoon homecoming route, Candy can help Ajji set the table, sit with Ajja on the veranda, or take private time upstairs. All routes converge on Wednesday morning; quiet time carries no relationship penalty or hidden gate.
- **Files:** `src/story/chapter-1.ts`, `src/story/types.ts`, `src/style.css`, `tests/chapter-one-tuesday-evening.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Chapter Two callback priority test corrected)

- **Branch:** `story/chapter-two-callback-priority-test-final`, based on current main `a05ce042b7e9105959db72d84eeebc6fe817131f`.
- **CI finding:** PR #200's first integrated Kabir priority fixture omitted `kabir-arc-1-complete`, so the resolver correctly offered the earlier Kabir stage rather than the Saturday-evening show-and-tell. The fixture now represents the actual progression state: first and second Kabir stages complete, third stage pending. This tests the intended priority rather than bypassing it.
- **Scope:** test fixture and handoff only; no runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (C2-13 callback choice-knowledge coverage)

- **PR:** #203 merged to main as `30b866ef9af93bcefe33633eee66859c5ffc9730`.
- **Audit finding:** the C2-13 callback resolver already adapted follow-up text to the player's recorded approach, but direct regression coverage did not explicitly protect all Tara, Rohan and Deepa variants.
- **Tests added:** `tests/chapter-two-callback-outcomes.test.mjs` checks default and recorded-choice branches for Tara, Rohan and Deepa, excluding unselected approaches.
- **Scope:** tests only; no runtime code or dialogue changed.
- **Verification:** exact-head CI run #52080163184 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera and Devika callback knowledge audit)

- **PR:** #204 merged to main as `f1fa8667758d4cbbc03081ae0f4491770e6d74a0`.
- **Audit:** extended C2-13 choice-knowledge regression coverage to Meera's consent/sequence branches and Devika's exception/boundary-repair branches.
- **Scope:** test-only addition to `tests/chapter-two-callback-outcomes.test.mjs`; no runtime or dialogue changes.
- **Verification:** exact-head CI run #52080949996 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera callback privacy-boundary continuity, mainline rebase)

- **PR:** #207 merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`.
- **Audit finding:** C2-13's Meera callback reflected her consent and sequence choices but ignored whether Candy had crossed and repaired a personal privacy boundary in her earlier arc.
- **Correction:** the callback keeps prints angled towards Meera while a crossed boundary remains unrepaired. Only explicit apology/acceptance choices reopen access; later support or a creative alternative does not erase the breach. With no prior boundary issue, the prints remain in view without inventing conflict.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** exact-head PR CI #52081851441 passed all 451 tests, story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.


## Current handoff override — 27 December 2026 (Meera callback repair-state correction)

- **PR:** #207, branch `story/meera-callback-boundary-mainline`.
- **Review correction:** supporting Meera's later consent standard or offering a creative alternative does not by itself repair an earlier crossed privacy boundary. Only the explicit apology or acceptance choices (`meera-arc-apologised`, `meera-arc-accepted-boundary`) reopen the prints in C2-13.
- **Regression coverage:** crossed-boundary + supported-boundary and crossed-boundary + creative-alternative remain guarded in both callback windows; explicit apology/acceptance reopen access; no-conflict baseline remains unchanged.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** PR #207 exact-head CI #52081851441 passed all 451 tests, TypeScript checking and production build; merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (C2-13 personal-arc priority coverage)

- **PR:** #209 merged to main as `afa9f250022b1a534bb35141c8886473af09d270`.
- **Audit gap:** integrated-resolver tests protected Tara, Kabir and Deepa priority, but did not explicitly prove Meera's and Devika's final personal-arc scenes resolve before their same-window C2-13 callbacks.
- **Coverage added:** both residents must be scheduled and present; their final arc ending wins while incomplete, and the callback becomes available after the matching completion flag is recorded.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52082142482 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (shared-space single-lead schedule coverage)

- **PR:** #212 merged to main as `88807e77a032ee19274fd8ab176666fc14c08121`.
- **Audit gap:** shared-space tests checked the three-resident gathering and Devika's single-resident route, but did not verify Ananya-only and Meera-only lead routes against the live schedule, or assert all three residents' presence at both opening and trial windows.
- **Coverage added:** Ananya, Meera and Devika are each tested as the only met lead at the week-two opening and week-three trial; `peopleAt` must show that chosen lead as `around` at both windows.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084073817 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** verify integrated resolver coverage and continue the Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (integrated shared-space single-lead routes merged)

- **PR:** #213 merged to main as `c0c3a19f5a396df7ebed40f3ff8b651a0f58c142`.
- **Audit gap:** direct shared-space and schedule tests cover Ananya-only, Meera-only and Devika-only variants, but the integrated resolver had not been exercised with those three independent meeting states.
- **Coverage added:** the integrated resolver must return the shared-space opening and later trial with the correct single-resident lead for each configuration.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084785501 passed after correcting the relative-import matcher; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (C2-13 integrated one-shot coverage)

- **Branch:** `story/chapter-two-callback-one-shot-resolver-coverage`, based on main after PR #213 and the handoff refresh.
- **Audit gap:** direct callback tests verified one-shot completion, but the integrated character-event resolver had not explicitly proved that all six resident callbacks stay closed after their completion flags are recorded.
- **Coverage added:** Meera, Tara, Rohan, Kabir, Deepa and Devika are each tested at their authored day/location/period after the callback completion flag; the integrated resolver must return no event.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** verify CI; continue the Chapter Two route and pacing audit.

## Current handoff override — 27 December 2026 (Chapter Two shared-space ensemble writing pass)

- **Branch:** `story/chapter-two-shared-space-ensemble-dialogue`, based on current main after PR #216.
- **Narrative finding:** the shared-square opening and trial had conditional observations for Ananya, Meera and Devika, but their runtime dialogue still largely addressed Candy through one selected lead. The scene promised a resident discussion more than it staged one.
- **Change:** added conditional resident-to-resident exchanges for Ananya/Meera, Ananya/Devika and Meera/Devika in both stages. Their dialogue reflects their distinct concerns: physical access and layout, consent and documentation, and the difference between a reversible trial and a binding agreement. Exchanges appear only when both residents have been met; single-resident versions remain self-contained.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Verification:** regression coverage added for the three-person ensemble, both stages, a two-person combination and a single-resident fallback. Exact-head CI has not yet run. No manual playthrough or device test claimed.
- **Scope:** story/dialogue and tests/documentation only; no gameplay schedule, relationship effects, flags, save schema or UI changes.
- **Next:** review route-level Chapter Two content depth and expand another central character sequence without making optional scenes mandatory.

## Current handoff override — 27 December 2026 (Chapter Two scene-map/runtime reconciliation)

- **Branch:** `docs/chapter-two-scene-map-runtime-reconciliation`, based on main `4c295bfac0dbd3894a3d0c49ce7c5ebd6f8ba90d`.
- **Audit finding:** the playable-order scene map retained several original intended windows that no longer matched the implemented availability: C2-03 Kiran, C2-05 Meera, C2-06 Devika, C2-07 Kabir and C2-08 Rohan. C2-02's morning recovery window was also underspecified.
- **Change:** corrected the scene-map table to the current runtime windows. In particular, C2-07 is week three onward (not week two's first-meeting slot), and Rohan's scene is Monday/Thursday evening (not Tuesday/Thursday/Saturday).
- **Scope:** documentation-only correction to `docs/CHAPTER-2-SCRIPT.md`; no runtime story, dialogue, flags, schedules, relationship effects or save data changed.
- **Verification:** source windows were checked against the current arc selectors and the runtime implementation-status section. No new automated test or manual playthrough claimed.
- **Next:** continue the route/priority audit for optional Chapter Two scenes and verify that the script's intended order remains achievable when the player follows different household and personal-arc paths.
- **Priority nuance:** Kiran's selector accepts Monday/Wednesday/Friday evenings, but Wednesday's Shetty-home slot can be consumed by Kabir's higher-priority household arc. The map now marks Monday/Friday as the reliable windows and Wednesday as conditional on that scene being complete.

## Current handoff override — 27 December 2026 (Devika C2-11 continuity bridge)

- **Branch:** `story/devika-exception-conversation-bridge`, based on main `4f34817fa5f9f9f461088c18d4b7244b706046d3`.
- **Finding:** the resolver intentionally exposes C2-11 immediately after C2-06 when both are reached on the Week Three Thursday home window; existing tests explicitly protect this order. The original C2-11 opening read like a newly received question, making the same-visit transition feel abrupt.
- **Change:** Devika now explains that she held a second resident note aside until the basic agreement wording was in place, then brings it into the same evolving discussion. The script documents this as an intentional two-part conversation.
- **Files:** `src/story/arcs/devika.ts`, `tests/chapter-two-devika-exception.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Scope:** dialogue/test/documentation only; no schedule, flag, relationship, save-data or resolver behaviour changed.
- **Verification:** focused regression assertion added; exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue Chapter Two route and pacing review, especially whether optional household threads remain coherent when first encountered late.


## Current handoff override — 27 December 2026 (cross-chapter chronology stitching)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open and draft.
- **Narrative-only work:** reordered definite out-of-sequence manuscript sections without changing IDs or scene text: C3-18/C3-17 and C3-20/C3-19; C4-15/C4-14 and C4-20/C4-16; C6-02/C6-01; C7-11/C7-10.
- **Boundary clarity:** added explicit chapter-boundary notes to Chapters Three–Seven. The 27 July–2 August and 28–30 September intervals are ordinary free-roam, not missing mandatory events. Chapter Five's first main anchor is 3 October; Chapter Six's first main anchor is 3 December.
- **Pacing flags for next pass:** Chapter Six has a long interval between its 30 December follow-up and 29 January main anchor; Chapter Seven has a long interval between 17 March and 19 April main anchors. Decide whether these are deliberate breathing spaces or need distinct central scenes; do not add filler.
- **Audit:** appended the confirmed timeline, ordering corrections, open-calendar intervals and next pacing checks to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Mandatory-route estimates are unchanged: approx. 67,423–74,931 scene-body words across the campaign depending on Chapter One path; this is not a clean dialogue-only route count or verified playtime. Chapter Two's 5–6-hour normal-playthrough target and the overall eight-hour target remain unmet.
- **Scope:** screenplay and narrative documentation only. No feature/system review, runtime implementation, dialogue polish, tests, build, playthrough or Android-device validation.
- **Next:** inspect the long Chapter Six/Seven pacing intervals and build a true chapter-by-chapter route/knowledge matrix, then expand only distinct main-story progression. Continue to defer dialogue polish until the stories are stitched together.


## Current handoff override — 27 December 2026 (Chapter Two inventory correction and Nandini scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open and draft.
- **Chapter Four:** consolidated C4-15 to remove repeated project-explanation/choice beats. Nandini's scene now moves once from her edited summary to Candy's optional reader response and then to an independent sibling conversation. No new canon or runtime behavior.
- **Chapter Two inventory:** current master screenplay has 46 scene sections; 35 are screenplay-designated main-story units including C2-14 close, with a mechanical 43,894 scene-body words across dialogue, branches and stage directions. Eleven sections are optional/alternate. This is not a mandatory runtime route count. C2-04 is a known mismatch: screenplay says main-story anchor while runtime status says optional. C2-42–C2-56 remain screenplay-only.
- **Count correction:** the old 21,100-word Chapter Two figure and 67,423–74,931 all-chapter aggregate are obsolete. Do not repeat them. A new aggregate is withheld until the route matrix classifies mandatory, optional, alternative and recovery scenes.
- **Targets:** Chapter Two's approved 5–6-hour player-facing route and the overall eight-hour normal-playthrough target remain unmet. The 115,200-word aggregate first-draft benchmark is separate from route playtime.
- **Files:** `docs/CHAPTER-4-SCRIPT.md`, `docs/LONGFORM-NARRATIVE-CAMPAIGN.md`, `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`, this handoff.
- **Scope:** story-only screenplay/documentation work. No feature/system review, runtime changes, tests, build, playthrough or Android-device validation.
- **Next:** build Chapter Two's route/knowledge matrix first, resolving script labels against current runtime optionality and identifying alternatives/recovery paths. Then recalculate the full campaign route and expand only genuine mandatory progression.

## Current handoff override — 27 December 2026 (Chapter Two route and knowledge matrix)

- **New document:** `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md` records the intended 15–28 June route, current runtime anchors, optional encounters, screenplay-only scenes, schedule windows, knowledge ownership and missed-scene rules.
- **Classification correction:** C2-04 is optional, matching the current runtime. It is no longer counted as a main-story route beat. C2-28's morning segment is missable; C2-41 is an optional alternate; the afternoon C2-28 segment remains independently available.
- **Chapter Two inventory:** 46 sections; 34 screenplay-designated main-story units; approximately 43,894 scene-body words. Twelve sections are optional/alternate. This is not a clean route count and includes mutually exclusive branches/stage directions.
- **Targets:** 5–6-hour Chapter Two normal-route target and overall eight-hour normal-route target remain unmet.
- **Next:** verify each scene window against the resolver/schedule and remove repeated explanations before adding more content. Then calculate the shortest coherent player-facing route. Story-only; no feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Chapter Two schedule verification)

- **Schedule check:** compared the Chapter Two mainline windows against `src/world/daily-loop.ts`. Named-character windows are consistent after two corrections: C2-17 moved to Wednesday 17 June morning for Meera's green-path availability; C2-55 is Friday afternoon and now describes Ajja's afternoon lake walk rather than morning light.
- **Other confirmed windows:** Basavaraj Tuesday morning; Ananya's market/home windows; Meera Wednesday/Friday/Sunday green-path mornings; Isha Thursday afternoon; Devika Tuesday/Thursday evenings; Kiran Monday/Friday evenings; Kabir/Kiran Wednesday evening; Rohan Thursday evening; Tara Friday home and Saturday square; Kavitha/Sandeep Sunday morning; Ajji Tuesday market; Nikhil Wednesday afternoon café; Kavya Sunday afternoon bakery; Ravi Stores Tuesday evening.
- **C2-50 nuance:** Ramesh is available at the Tuesday-afternoon market; Leela is busy packing. Keep her greeting brief and do not write her as having time for a long conversation.
- **Resolver boundary:** presence windows are valid, but the first-match priority in `getCharacterArcEvent` still needs scene-by-scene collision tests during future story integration. A valid schedule does not guarantee a mainline event wins its resolver slot.
- **Files:** `docs/CHAPTER-2-SCRIPT.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, this handoff.
- **Next:** complete the Chapter Two route classification and check the scene content for duplicate beats; then continue campaign consolidation. No feature/system review or runtime implementation.


## Current handoff override — 27 December 2026 (Chapter Two optional-scene collision rules)

- **C2-04:** preferred optional window is Wednesday 17 June evening. Tuesday 16 June and Friday 19 June evenings are occupied by mainline scenes C2-56 and C2-48 respectively; the optional plant scene must not displace them.
- **C2-13:** optional callbacks cannot pre-empt C2-37 on Saturday evening or C2-32 on Sunday evening. If no independent period is available, the callback is missed.
- **Reason:** the normal route must preserve the mainline story and residents' actual plans; optional exposition is never worth breaking a schedule or inventing an extra appearance.


## Current handoff override — 27 December 2026 (Kabir scene distinction)

- **C2-20:** remains the mainline road-turn test with Kiran asking questions.
- **C2-41:** rewritten as an optional later bus-stop/waiting-path decision with Deepa and Kabir. If C2-20 was missed, it supplies a short recovery; if seen, it advances the model rather than repeating the road-width issue.
- **Route:** C2-41 remains an optional alternative to C2-28's Sunday-morning green-path segment, not an extra mandatory stop.
- **Files:** `docs/CHAPTER-2-SCRIPT.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, this handoff.


## Current handoff override — 27 December 2026 (Meera photo-essay progression)

- **C2-17:** shortened to establish the initial photographic method and consent boundary only; the caption and final editorial selection are deferred.
- **C2-47:** retains the later decision about the private print, truthful caption and working selection. The two scenes now have distinct stages rather than repeating the same caption discussion.
- **Chapter Two count:** re-counted after the edit: 34 screenplay-designated main-story units, approximately 43,894 scene-body words, 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This includes branches and stage directions, not a route count.
- **Next:** continue auditing the remaining mainline scenes for repeated beats before expanding the route toward the approved 5–6-hour target.


## Current handoff override — 27 December 2026 (Kiran report progression)

- **C2-44:** remains the general introduction to Kiran's professional boundary.
- **C2-21:** shortened and refocused as a specific report about one uneven paving stone. It now records the visible condition, distinguishes a report from an inspection, and identifies the responsible person's next step without repeating C2-44's general explanation.
- **Chapter Two count:** re-counted after both Meera and Kiran scene consolidations: 34 screenplay-designated main-story units, approximately 43,894 scene-body words, 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This includes branches and stage directions, not a route count.
- **Next:** continue checking repeated beats in the remaining mainline pairs before adding more content. Keep the 5–6-hour route target honest and unclaimed until route-level counting is complete.


## Current handoff override — 27 December 2026 (Chapter Two route-length reality check)

- **Preliminary explicit-choice estimate:** across 34 screenplay-designated main-story units, shortest branches total about 18,794 words, average branches about 22,916, and longest branches about 34,453. At 240 wpm this is roughly 1h18m / 1h35m / 2h24m.
- **Caveat:** this is not a verified route count or playtest. It still includes some conditional recovery text and stage directions, and runtime resolver collisions are not simulated. It is a diagnostic estimate and may overstate the actual player path.
- **Conclusion:** the approved 5–6-hour Chapter Two target (72,000–86,400 player-facing words) is substantially unmet. Do not disguise the gap by counting optional scenes or padding. Add distinct mainline progression with real character/relationship consequences.
- **Next:** expand the Chapter Two normal route meaningfully, then recalculate with a scene-level route resolver and actual dialogue-path selection.


## Current handoff override — 27 December 2026 (C2-57 family arc)

- **New mainline scene:** C2-57, Sunday 21 June evening, at the grandparents' home with Lakshmi and Nandini by phone. It gives the family relationship a meaningful normal-route beat without becoming a daily status report.
- **Separation:** C2-57 does not set or replace the existing optional multi-stage family-call flags. It does not promise a later visit date or require Appa to join.
- **Chapter Two inventory:** 47 scene sections; 35 screenplay-designated main-story units; approximately 45,091 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. The 35-unit count includes branch text and stage directions, not a verified route count.
- **Preliminary explicit-choice estimate:** shortest 21,241; average 25,461; longest 37,286 words (about 1h28m / 1h46m / 2h35m at 240 wpm). Not a verified route or playtest; conditional recovery text and runtime collisions remain unresolved. The 5–6-hour target is still far from met.
- **Next:** expand distinct mainline character progression, then recalculate the shortest coherent route. No feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Rohan friendship progression)

- **C2-58:** new mainline scene, Saturday 20 June evening at Nayak home. Rohan decides how to approach a future group-game invitation without managing everyone's evening.
- **C2-26:** now has a light conditional callback to C2-58; it remains self-contained if C2-58 was missed. The later game with Candy is a smaller, unhosted interaction, not a group event.
- **Chapter Two inventory:** 48 scene sections; 36 screenplay-designated main-story units; approximately 46,299 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This is not a verified route count.
- **Preliminary explicit-choice estimate:** shortest 21,802; average 26,135; longest 38,273 words (about 1h31m / 1h49m / 2h39m at 240 wpm). The approved 5–6-hour target remains unmet.
- **Next:** continue distinct mainline character progressions and keep recalculating the actual shortest route. Story-only; no feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Rohan callback state)

- **C2-58 choice outcomes:** `r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time`, `r2-invite-unsent` are mutually exclusive narrative memories.
- **C2-26:** uses only the matching short callback; it does not imply the next group event already happened. If C2-58 was missed, the later game scene remains self-contained.
- **Latest Chapter Two inventory:** 48 sections; 36 screenplay-designated main-story units; approximately 46,299 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. Preliminary explicit-choice estimate: 21,802 / 26,135 / 38,273 words (shortest / average / longest). Not a verified route or playtest; 5–6-hour target remains unmet.


## Current handoff override — 27 December 2026 (Meera freelance-work scene)

- **C2-59:** new mainline scene, Wednesday 24 June morning at the green path. Meera decides how to respond to a client who has expanded the agreed freelance scope. This is separate from the neighbourhood photo record and its consent rules; Candy does not make the professional decision for her.
- **Chapter Two inventory:** 49 scene sections; 37 screenplay-designated main-story units; approximately 47,281 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections.
- **Preliminary explicit-choice estimate:** shortest 22,162; average 26,610; longest 39,068 words (about 1h32m / 1h51m / 2h43m at 240 wpm). Still a diagnostic estimate, not a verified route or playtest. The 5–6-hour target remains unmet.
- **Next:** continue expanding distinct mainline character arcs without turning every interaction into the shared-space project.


## Current handoff override — 27 December 2026 (Meera cross-chapter continuity)

- **C2-59 → C4-04:** the June freelance-scope conversation now has a conditional callback in the later August assignment scene. Meera recalls learning to separate original scope from added requests.
- **Separate clients:** C4-04 is a new enquiry and a different client, not the continuation of the small June job. If C2-59 was missed, C4-04 does not invent a shared memory.
- **C2-17 / C2-59 schedule:** both are Wednesday-morning green-path scenes, one week apart (17 June and 24 June), not simultaneous events.


## Current handoff override — 27 December 2026 (Isha coursework scene)

- **C2-60:** new mainline scene, Saturday 27 June morning at the Shetty home. Isha works on her own visual-communication coursework, distinct from the neighbourhood notice in C2-22. Candy offers an observation but does not edit or approve the work. Kabir is not present; his schedule does not place him at home in this window.
- **Chapter Two inventory (current):** 51 scene sections; 39 screenplay-designated main-story units; 48,146 section words in the fresh boundary count; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This supersedes earlier 50/38/48,181 and 12-optional counts.
- **Preliminary explicit-choice estimate:** shortest 22,593; average 27,115; longest 39,788 words (about 1h34m / 1h53m / 2h46m at 240 wpm). The approved 5–6-hour target remains unmet.
- **Next:** continue developing distinct character progression, not padding or repeating the shared-space theme.


## Current handoff override — 27 December 2026 (Isha cross-chapter continuity)

- **C2-60 → C3-06 → C3-19:** one continuous college visual-communication project. C2-60 introduces Isha's personal page and first distance test; C3-06 tests the printed proof; C3-19 completes the usable version after group feedback.
- **C2-22:** remains a separate optional neighbourhood-notice design scene. It is not a prerequisite for the college project.
- **Agency:** Isha owns the design and group recommendation. Candy may offer observations but never becomes the editor or decision-maker.


## Current handoff override — 28 December 2026 (Chapter Four choice cadence)

- **Branch / PR:** `story/chapter-three-first-draft`, PR [#224](https://github.com/candy222006/the-neighbours-remaster/pull/224), still open/draft/unmerged at this update.
- **Change:** revised `docs/CHAPTER-4-SCRIPT.md`, scene C4-08 — “A room for one afternoon”. Removed its implied three-option dialogue list and replaced it with continuous conversation between Lakshmi, Ajji and Candy. Corrected an unsupported reference to Nandini's cooking-experiment ratings; the notebook is Lakshmi's.
- **Choice contract:** Chapter Four retains exactly three major player-facing story-choice moments as declared in its chapter map: C4-04, C4-17 and C4-19. C4-08 is not a fourth menu. No new flags or runtime behavior are proposed.
- **Audit:** appended the correction to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Files changed in this task: `docs/CHAPTER-4-SCRIPT.md`, `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`, and this handoff.
- **Verification:** PR #224 exact-head workflow run #52164433321 passed on head `e8c72f1e98629aeb5f3717e16e493a4932228987` before this documentation-only commit. No claim is made about CI on the new commit until a new exact-head run completes. No runtime build, manual playthrough, Android-device test or APK is claimed.
- **Next step for Avi:** continue the chapter-by-chapter route/choice audit, beginning with Chapter Five: compare its declared choice map against every visible `CHOICE`/option block, remove unintended routine menus, and check that each of its mainline scenes advances a distinct character or campaign thread. Then proceed through Chapters Six and Seven and update this handoff again with the next concrete task. Environment-asset ownership remains Avi's responsibility; do not let this story audit erase the separate environment-asset inventory and production workstream.
- **Creative authority:** Candy is the project owner/final authority; Avi is creative director with creative control over the game's overall direction, story, world presentation and environment art. Mira owns feature/system implementation. Do not review Mira's systems before Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Five choice-cadence audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit:** compared the Chapter Five declared two-choice map with all explicit `**CHOICE**` markers in `docs/CHAPTER-5-SCRIPT.md`. Exactly two markers are present, matching C5-11 and C5-14. No change was needed. Both choices leave responsibility and decision authority with the residents; Candy's response does not create a permanent duty or rota.
- **Documentation:** appended the audit result to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. No runtime or screenplay text changed in this check.
- **Verification:** source-text inspection only. No tests/build/CI/playthrough/device/APK claim is made for this audit.
- **Next step for Avi:** audit Chapter Six's declared major-choice map against every explicit choice marker and any implied menu-like option lists. Preserve its quiet seasonal tone and the grandparents' independent authority over their outing. After that, audit Chapter Seven and then return to the whole-campaign route/accessibility and duration gap. Environment assets remain Avi-owned creative work and must be tracked as a separate production responsibility, not forgotten or reassigned.


## Current handoff override — 28 December 2026 (Chapter Six outing choice consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Finding:** C6-12 was counted as one major choice in the chapter map, but the scene asked a second conditional question about where Candy spent the pause after joining. The actual attendance decision was only implied in the setup.
- **Change:** revised `docs/CHAPTER-6-SCRIPT.md` so C6-12 has one explicit combined attendance decision at the grandparents' home: join them or let them enjoy the outing together. The joined branch no longer has a second menu. The stay-home branch remains first-person and only includes details the grandparents later choose to share. Weather/comfort postponement remains a valid outcome without penalty.
- **Choice contract:** the chapter retains three major choice points: C6-07, C6-11 and C6-12. The change is screenplay-only; no runtime flags or behavior are claimed.
- **Documentation:** the correction is recorded in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Verification:** source-level editorial review only. No runtime tests/build/CI/playthrough/device/APK claim is made for this documentation update.
- **Next step for Avi:** audit Chapter Seven's declared choice map against its actual prompts and implied options, then perform a cross-chapter route/knowledge audit for Chapters Four–Seven. Preserve the open ending and avoid forced life decisions. After that, return to the mandatory-route duration gap and the separate environment-asset inventory/production workstream.


## Current handoff override — 28 December 2026 (Chapter Seven choice-cadence audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit:** compared the four declared Chapter Seven choice moments with all explicit `**CHOICE**` markers in `docs/CHAPTER-7-SCRIPT.md`. Exactly four markers match C7-07, C7-12, C7-18 and C7-19. Other scene prompts are labelled flowing dialogue variations, not menus. No screenplay edit was needed for choice count.
- **Creative guardrail:** the open ending remains intact; no career, education, move-out, permanent-stay or romantic decision is forced on Candy.
- **Documentation:** appended the audit result to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Source inspection only; no tests/build/CI/playthrough/device/APK claim is made.
- **Next step for Avi:** perform a cross-chapter route and knowledge audit across Chapters Four–Seven. Check that each mainline resolution has a normal-playthrough path, later callbacks only use knowledge actually acquired, and missed optional scenes do not become hidden prerequisites. Record concrete gaps and fix them in the master scripts before claiming the campaign route is consolidated. Environment-art production remains Avi-owned and must follow as a tracked workstream, not be silently dropped.


## Current handoff override — 28 December 2026 (cross-chapter audit, Chapters Four–Seven)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit completed:** compared Chapters Four–Seven against the route/knowledge matrix, checking chronology windows, missed-scene recovery, cross-chapter references, actual character knowledge and declared major-choice cadence.
- **Concrete correction:** `docs/CHAPTER-7-SCRIPT.md`, C7-17 previously assumed a lasting square-layout change from the Chapter Five open-afternoon review. That was not valid across the full set of Chapter Two trial outcomes and the Chapter Five review's reversible-improvement versus keep-the-arrangement possibilities. C7-17 now reflects a retained change only when the actual prior outcome supports it; otherwise it describes the present square neutrally. Candy does not claim knowledge of a review he missed.
- **Other reviewed protections:** C4-12 recovers Meera's enquiry if C4-04 was missed; C4-19 keeps the Deepa/Kavitha exchange asynchronous; C5-01 preserves all four Chapter Two outcomes; C5-17 handles attended/missed aftermath; C5-20 limits review knowledge; C6-13/C6-16 handle outing occurrence/postponement and Candy's knowledge; C7-02/C7-03/C7-05 gate earlier project/photo/proof callbacks.
- **Documentation:** recorded the pass and correction in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Verification:** editorial/source-text inspection only. Chapters Three–Seven remain screenplay-only; no runtime tests, build, playthrough, Android-device test or APK claim is made.
- **Next step for Avi:** build a full-campaign route inventory and shortest coherent mainline path calculation. Reconcile Chapter One's existing runtime path, Chapter Two's implemented resolver and screenplay candidates, and Chapters Three–Seven's mandatory anchors/recovery branches. Count player-facing dialogue separately from stage directions and mutually exclusive branches. Identify exactly where the eight-hour route is short and which distinct character progression can deepen it without filler or promoting optional scenes. Record the calculated route and the next expansion target here. Environment-art production remains Avi-owned creative work and will receive its own tracked inventory/production pass after the route audit; do not treat this story pass as permission to review Mira's systems/features.


## Current handoff override — 28 December 2026 (C2-61 and Ananya project bridge)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Mainline expansion:** added C2-61, “The town between showers,” Wednesday 17 June evening at Meera's home. It seeds her independent monsoon photo essay, separate from the shared-square record and C2-59 freelance decision. It contains no player-facing choice and does not make Candy the editor. C3-02 now conditionally recalls the working note only if Candy saw C2-61. Scene body: 1,272 words.
- **Ananya continuity:** C2-51 now establishes that Ananya will observe the client's room during a busier period before recommending a layout. C3-03 explicitly continues that same client-room project; if C2-51 was missed, C3-03 recovers the brief without false shared knowledge. C3-11 and C3-17 continue the client decision/handoff. This is separate from Ananya's shared-square layout scenes C2-19/C2-46.
- **Counts/docs:** Chapter Two screenplay inventory is approximately 48,146 scene-body words across 39 designated mainline units, plus 9 integrated legacy source sections and 3 genuinely optional/alternate sections. The previous 22,593 shortest explicit-choice estimate has not been recalculated after C2-61. Updated `docs/CAMPAIGN-ROUTE-INVENTORY.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, `docs/LONGFORM-NARRATIVE-CAMPAIGN.md`, `docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md`, and `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Runtime status:** no runtime scene key, resolver, schedule, flag, save data or tests were changed. C2-61 is screenplay-only and must be reconciled with the legacy optional C2-05 Meera event at the same Wednesday-evening home availability before runtime implementation.
- **Verification:** editorial/source-text review only. No CI/build/playthrough/device/APK claim is made for these screenplay/documentation commits.
- **Next step for Avi:** perform a fresh parser-based Chapter Two route calculation including C2-61, classifying the 39 mainline units by actual route accessibility and separating player-visible narration/dialogue from stage directions, author notes, conditional recovery and mutually exclusive responses. Then continue deepening the mainline where the shortest coherent route is still thin. Environment-art production remains Avi-owned and must be tracked as a separate workstream; do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Two parser correction)

- **Correction:** the earlier 49,453-word Chapter Two mainline inventory was an additive estimate and is superseded. A fresh section-boundary parser counts **48,146 words across 39 designated mainline sections**, including C2-61. This includes mutually exclusive branches, stage directions, metadata and continuity notes; it is not a player-facing route count. The previous 22,593-word shortest explicit-choice estimate predates C2-61 and remains provisional.
- **Next step for Avi:** calculate a fresh Chapter Two shortest coherent route with the new C2-61 conditional scene, using the 39-unit classification and separating player-visible narration/dialogue from author notes, stage directions and exclusive responses. Then identify the next distinct mainline expansion rather than expanding scenes merely because they are short. Continue story-only; environment-art production remains Avi-owned and Mira's systems/features remain outside review until Candy authorizes it.


## Current handoff override — 28 December 2026 (provisional route estimate after C2-61)

- **Provisional Chapter Two route:** the earlier mechanical pass was 22,593 shortest / 27,115 average / 39,788 longest. Adding C2-61's full 1,272 section words gives 23,865 / 28,387 / 41,060 (about 1 h 39 min / 1 h 58 min / 2 h 51 min at 240 wpm). This is additive only, not a fresh parser run; the section includes continuity text and its conditional availability/missed-scene path still needs modelling.
- **Next step for Avi:** build and run a fresh Chapter Two route parser that isolates player-visible narration/dialogue, excludes author notes and continuity metadata, chooses one branch per explicit choice, and respects mutually exclusive outcomes, first-meeting recovery and the C2-61 Meera-introduction condition. Report shortest, representative and longest coherent routes separately. Then choose the next mainline expansion based on the actual thin point. Keep environment art on Avi's responsibility list; do not review Mira's feature/system work before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Two first-pass route and hidden-choice corrections)

- **Choice cadence:** Chapter Two retains seven major player-facing choices: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. C2-48/C2-37 no longer make Tara's rehearsal decision depend on Candy's unselected dialogue response; Tara independently brings both versions to rehearsal. C2-59 leaves Meera's freelance decision to Meera. C2-53 leaves Devika's work boundary to Devika. No extra menus or hidden player-choice flags are introduced.
- **First-pass route parser:** 24,405 shortest / 25,280 average / 27,799 longest section words (about 1 h 42 min / 1 h 45 min / 1 h 56 min at 240 wpm). It selects one option per seven choices, excludes non-prompt flowing variations, counts only C2-28 afternoon and uses C2-14's completed-C2-12 close. It still includes unresolved conditional/recovery text and stage directions; it is not a verified route or player-facing word count.
- **Next step for Avi:** refine the Chapter Two parser to model the conditional branches scene by scene: first-meeting recovery, C2-26's mutually exclusive Rohan callback, C2-28's outcome-specific close, C2-47's Meera/Isha callbacks, and all attended/missed paths. Report a true shortest coherent route separately from the current explicit-choice-only estimate. Then expand the most important mandatory arc where the route remains thin. Environment-art direction/production remains Avi-owned; do not review Mira's systems/features before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (refined route count and next expansion)

- **PR / branch:** PR #224, `story/chapter-three-first-draft`, open/draft/unmerged. The exact-head workflow for the prior head `e2f9c46deedd368d31ea4264fdbc0136ada47796` completed successfully. New commits after that head require their own exact-head verification.
- **C2-28:** expanded the Sunday 28 June afternoon busy-view segment by 566 words. It adds a grounded noticeboard exchange and observations of the occupied bench, a child using the open patch and the route when two people pass. No new named character, major choice, permanent layout or Candy responsibility was added.
- **Refined route parser:** previous 24,405 / 25,280 / 27,799 figures are superseded due to parser errors with numbered choices and conditional sections. Current estimates across all 39 designated mainline units: **37,397 shortest / 37,770 representative / 38,140 longest** route-text words (about 2 h 36 min / 2 h 37 min / 2 h 39 min at 240 wpm). Method: one branch at each of seven major choices; one selected response per non-menu flowing-dialogue variation; prior-scene callback states applied; completed C2-12 and C2-14 path included; optional C2-04/C2-13/C2-41 and C2-28 morning segment excluded. Assumes all three core shared-space residents are introduced/available for C2-01/C2-12 and that all 39 designated mainline units are experienced. This is a screenplay route-text estimate, not runtime simulation or measured playtime; rendered narration is not perfectly separable from action-style prose.
- **Duration gap:** the approved Chapter Two minimum is 72,000 words. The shortest route-text estimate is still **34,603 words short**. The 5–6-hour target is not complete.
- **Next step for Avi:** deepen C2-36, “The day before the trial,” only where it can add a distinct Candy-perspective observation and emotional understanding without turning him into an organiser or repeating C2-29/C2-23/C2-28. Then audit the next thinnest mainline scenes and continue route expansion toward the 72,000-word minimum. Environment-art direction and production remain Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** source-text/parser review and screenplay edit only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Latest Chapter Two route update — 28 December 2026

Two unbranched mainline additions increased the refined route baseline by 697 words: C2-36 gained a 301-word noticeboard encounter that keeps Candy an ordinary passer-by, and C2-48 gained a 396-word rehearsal-process beat that deepens Tara's distinction between listening alone and playing with the group. Current selected-branch route-text estimates are **38,094 shortest / 38,467 representative / 38,837 longest** (about **2 h 39 min / 2 h 40 min / 2 h 42 min** at 240 wpm). The full screenplay-section inventory is **49,388 words** across 39 designated mainline units, including all branches and author-facing text.

The 72,000-word Chapter Two minimum remains **33,906 words above the shortest estimate**. These are screenplay estimates, not runtime simulation or timed playthrough results. Continue meaningful mainline development; do not count optional content or add repetitive filler.


## Current handoff override — 28 December 2026 (C2-36 and C2-48 expansions)

- **Story edits:** C2-28 afternoon gained 566 words; C2-36 gained 301 words with a brief passer-by exchange about the temporary notice (Candy explains only what is written and does not become a spokesperson); C2-48 gained 396 words clarifying Tara's creative problem and why the transition must be heard with the group. These additions create no extra major choices, flags, named residents, duties or permanent decisions.
- **Current route estimate:** baseline 37,397 / 37,770 / 38,140 plus 697 unbranched words = **38,094 shortest / 38,467 representative / 38,837 longest** selected-branch route text (about 2 h 39 min / 2 h 40 min / 2 h 42 min at 240 wpm). Full-section inventory: **49,388 words** across 39 designated mainline units. The route count assumes the full 39-unit route and the documented introduction/callback states; it is not a runtime simulation or timed playthrough.
- **Duration gap:** shortest route-text estimate remains **33,906 words below** the 72,000-word minimum for Chapter Two. The 5–6-hour target is still unmet.
- **Next step for Avi:** deepen C2-23, “The rain changes the route,” by adding a distinct rainy-day perspective on how the square and approach are used, without turning a wet-surface observation into a technical diagnosis or repeating C2-29's shade observation, C2-36's notice encounter or C2-28's busy-hour review. Then continue through the remaining short mainline scenes where a genuine new observation or character consequence can be added. Environment-art direction and production remain Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-23 rainy-route addition)

- **C2-23:** added a 136-word exchange with an unnamed passer-by who asks whether the wet patch is deep. Candy does not guess or give a safety assessment; he says what he can and cannot see, and the passer-by chooses the wider approach. No repair diagnosis, report duty, named NPC or persistent flag is added.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396) and C2-23 (+136), selected-branch route text is **38,230 shortest / 38,603 representative / 38,973 longest** (about 2 h 39 min / 2 h 41 min / 2 h 42 min at 240 wpm). Full-section inventory: **49,524 words**. The shortest route-text estimate remains **33,770 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-29, “The edge of the shade,” only if a distinct observation or small interaction adds to Candy's understanding of brief pauses and non-seat uses of the square. Keep it distinct from C2-23's rain route, C2-36's notice exchange and C2-28's busy-hour review. Then continue the shortest mainline gaps without adding repeated observations or extra menus. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-29 shade observation)

- **C2-29:** added a 192-word quiet interaction in which two unnamed passers-by use the tree-side shade for brief pauses without taking the bench. It reinforces the distinct point that the square supports short pauses as well as sitting. No new named NPC, designated waiting area, relationship flag or permanent layout is created.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136) and C2-29 (+192), selected-branch route text is **38,422 shortest / 38,795 representative / 39,165 longest** (about 2 h 40 min / 2 h 42 min / 2 h 43 min at 240 wpm). Full-section inventory: **49,716 words**. The shortest estimate remains **33,578 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** expand C2-25, “The message for people who are busy,” by deepening the human meaning of Kavitha and Sandeep's written availability note without repeating C2-45's conversation about their schedules or C2-43's agreement wording. Keep the note self-contained, do not invent a contact channel, and preserve the principle that absence is not consent. Then continue the mainline expansion where a distinct story consequence is missing. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (Chapter Two route parser correction and story expansion)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged at last check. Exact-head CI must be refreshed before any merge claim.
- **Corrected content sweep:** 38,576 shortest / 38,760 representative / 38,832 longest words across all 39 designated mainline Chapter Two scene units (about 2 h 41 min / 2 h 42 min / 2 h 42 min at 240 wpm). This assumes all 39 scenes are attended, both C2-28 periods are visited, one branch is selected at each of seven major choices, one conditional callback path is used, and the full authored cast is present at C2-01/C2-12. It excludes writer-only flowing-dialogue variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy source sections. **It is a full-attendance content sweep, not a mandatory/typical route or measured playtime.** Actual play can be shorter. The earlier 24,405 / 25,280 / 27,799 first-pass result was undercounted because the parser skipped later scene content after some variation blocks; it is superseded.
- **Choice/knowledge corrections:** seven major choices remain unchanged. C2-14 distinguishes not completing C2-12 from missing the entire shared-space thread. Meera recovery: C2-17 → C2-28 reuse → C2-47 final fallback. Rohan: C2-58 intro → C2-26 reuse and one invitation callback. Tara: C2-48 intro → C2-37 reuse and one rehearsal recap. Isha: C2-49 intro → C2-60 reuse; C2-22 callback requires an actual conversation, not notice-only attendance. C2-47 selects one consent recap and one Isha callback; C2-21 selects one C2-44 callback. C2-28 has one selected outcome matching the four actual options.
- **Recent mainline writing:** expanded C2-26's shared game activity, C2-48's rehearsal reasoning, C2-45's Kavitha/Sandeep routines, C2-57's family call, C2-59's Meera work boundary and C2-60's Isha design test. No new major choice menus were added.
- **Target status:** Chapter Two's documented 5–6-hour content target remains unmet by approximately 33,400–47,800 words. Do not pad with repeated square discussions, promote duplicate optional material or present the full-attendance sweep as a guaranteed playthrough.
- **Next step for Avi:** deepen Meera's independent photo-essay progression from C2-61, then extend Ananya's client-room progression without conflating it with her shared-square design work. Continue the family and younger-resident arcs only where a distinct character decision or consequence is missing. Re-run the same parser after each meaningful batch. Avi remains creative director and owns environment-art direction/production; the repo's production gate for environment art still applies. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-25 note and C2-57 family depth)

- **C2-25:** the noticeboard scene now reproduces Kavitha and Sandeep's short availability note verbatim in the story, making it independently understandable without inventing a contact channel or new meeting.
- **C2-57:** added 575 words showing Nandini's independent room-corner/course exploration and Amma's own evening walk and neighbourly friendship. Nandini owns her design decision; Candy is not asked to design or motivate her. Amma's walk is a personal moment, not a new obligation or scheduled recurring flag.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136), C2-29 (+192), C2-25 (+44) and C2-57 (+575), selected-branch route text is **39,041 shortest / 39,414 representative / 39,784 longest** (about 2 h 46 min / 2 h 44 min / 2 h 46 min at 240 wpm). Full-section inventory: **50,335 words**. The shortest estimate remains **32,959 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-60, “A page that belongs to her,” by making Isha's design problem and her own decision-making more legible while preserving the boundary that Candy is a sounding board, not her editor. Keep it distinct from C2-22's optional neighbourhood noticeboard exercise; Isha's college coursework must remain hers and should continue into C3-06/C3-19. Then continue the route's remaining character-arc gaps. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-60 design-process expansion)

- **C2-60:** added 222 words showing Isha's own thumbnail/doorway design tests, separating visual hierarchy from legibility. Removed the implied second question asking Candy to choose which version to remember; the scene keeps its one declared major choice. Isha owns the coursework and final design; Candy is a sounding board, not her editor.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136), C2-29 (+192), C2-25 (+44), C2-57 (+575) and C2-60 (+222), selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-59, “The work she hasn't agreed to,” by showing Meera's professional boundary and independent creative life with more specificity, without repeating C2-61's personal monsoon essay or the shared-space photo record. Keep the client's identity, fee and future contract unspecified; Meera decides for herself and Candy does not become her business adviser.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, but the repository's uploaded-art hold still applies until Candy explicitly lifts it. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (latest Chapter Two expansion)

- **Current content sweep:** 40,045 shortest / 40,229 representative / 40,301 longest words across all 39 designated mainline units (about 2 h 47 min / 2 h 48 min / 2 h 48 min at 240 wpm). Full-attendance content sweep only: all scenes attended, both C2-28 periods, one branch per seven major choices, one applicable callback per state, full authored cast at C2-01/C2-12. Excludes writer-only flowing variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy material. Not a mandatory/typical route or measured playtime. This supersedes 38,576 / 38,760 / 38,832.
- **Recent story expansions:** C2-19 Ananya's lived-in family home; C2-26 Rohan/Candy cooperative game; C2-45 Kavitha/Sandeep work/family rhythms; C2-48 Tara's musical reasoning; C2-51 Ananya's sample/light evaluation; C2-57 family call; C2-59 Meera's work boundary; C2-60 Isha's design test; C2-61 Meera's first photo-essay sequence. No new major choice menus.
- **Target status:** Chapter Two remains approximately 31,955–46,099 words short of its documented 5–6-hour content target. Continue meaningful expansion; no padding or repeated square debates.
- **Next step for Avi:** expand C2-53 Devika's work-boundary arc and C2-42 Deepa's plant/routine arc only where a distinct personal consequence can be added; then recalculate with the same parser. After those, reassess remaining Chapter Two arcs and route accessibility. Environment-art direction/production remains Avi-owned, subject to the repo's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-53 outcome alignment)

- **C2-53:** corrected four non-menu dialogue variations so all lead to Devika's independent decision to acknowledge the client's message and review the actual question tomorrow. The variations no longer create conflicting outcomes; Candy's response changes tone only.
- **C2-42:** reviewed. Deepa's school-folder perspective and plant-care boundary already provide a distinct personal consequence; no extra expansion was added because further shade/plant discussion would repeat the square thread.
- **Current route estimate:** the C2-53 variation correction adds five net manuscript words. Selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-59, “The work she hasn't agreed to,” only where it can add a distinct professional or personal consequence. Keep it separate from C2-61's monsoon photo essay and the shared-square photography. Meera owns the decision; Candy is not her business adviser. Then continue route expansion through remaining mainline character arcs. Environment-art direction/production remains Avi-owned, subject to the repository's uploaded-art hold. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay and documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-59 review and next target)

- **C2-53:** its four writer-only dialogue variations now converge on Devika's independent action: she acknowledges the message and reviews the substantive question tomorrow. Candy's response changes tone only.
- **C2-42:** reviewed and left unchanged; Deepa's school-work perspective and plant-care boundary already have a distinct consequence, and further expansion would repeat the square's shade/plant discussion.
- **C2-59:** reviewed and left unchanged for now. Meera's professional boundary, unchanged original delivery, separate scope for extra work and return to her own personal photography are already clear. This remains distinct from the shared-space photo record and C2-61's monsoon essay. Do not inflate it with another restatement of the same boundary.
- **Current route estimate:** 39,333 shortest / 39,657 representative / 40,012 longest selected-branch route-text words (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: 50,571 words. The shortest estimate remains 32,667 words below the 72,000-word Chapter Two minimum. This is a screenplay estimate, not a runtime simulation or timed playthrough.
- **Next step for Avi:** audit C2-54, “The last tray isn't the last batch,” for whether Kavya's decision to make a smaller second batch is independently legible even if Candy does not ask about it. If the outcome currently depends on an optional conversational prompt, make the decision visible without adding a player menu or making Candy responsible for bakery operations. Then continue with the next mainline character arc that has a genuine missing consequence.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, subject to the repository's uploaded-art hold. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** narrative review and documentation only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (selected-path parser and prologue priority)

- **Current Chapter Two parser:** 40,710 shortest / 41,016 representative / 41,252 longest words (about 2 h 50 min / 2 h 51 min / 2 h 52 min at 240 wpm). The parser selects one response from each of 28 `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT` blocks, one branch at each of seven major choices, and one attended callback per state. It includes all 39 designated mainline units, C2-28 afternoon only; excludes first-meeting recovery alternatives, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy material.
- **Caveat:** this is a full scheduled-mainline selected-path estimate, not a guaranteed/typical route or measured playtime. It assumes all 39 scenes are attended and full cast availability at C2-01/C2-12. It supersedes the 40,045 alternative count and older 39,333/39,657/40,012 baseline. Chapter Two's 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away; missed scenes increase the gap.
- **Recent expansions:** C2-19, C2-26, C2-45, C2-48, C2-51, C2-57, C2-59, C2-60 and C2-61. No new major choice menus. C2-53 and C2-42 were reviewed; their current content is already distinct and should not be padded.
- **Next step for Avi:** audit and revise `docs/PROLOGUE-INTRO-AUDIT.md` and the Chapter One opening so the reason Candy came to his grandparents' home is specific, clear and emotionally grounded before the first major conversation. Preserve Candy's agency and the family's own lives; do not default to a generic “needs a break” explanation without support from the established canon. Then return to Chapter Two mainline expansion. Avi remains creative director and owns environment-art direction/production, subject to the repo's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-54 and C2-55)

- **C2-54:** Kavya's smaller-second-batch decision is now explicit in the mainline scene, independent of whether Candy asks an optional follow-up. It remains her business decision, based on afternoon demand and avoiding waste; Candy's purchase does not determine it.
- **C2-55:** corrected Ajja's continuity note to his Monday/Wednesday/Friday afternoon lake-walk routine, with Sunday when the week allows. The Friday-afternoon scene now matches the established routine.
- **Current route estimate:** the C2-54 change adds 60 words to the shortest path and 16 to representative/longer paths. Selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or timed playthrough.
- **Next step for Avi:** reconcile the five unintegrated Chapter Two candidates C2-M01 through C2-M05 in `docs/CAMPAIGN-MAINLINE-EXPANSION-DRAFT.md` against the current master script and schedule. Reject or hold duplicate/ineligible material rather than stacking it: C2-M01 has a five-resident cast with no confirmed shared window; C2-M02/M03 overlap the existing square-use and busy-hour scenes; C2-M04 risks creating an unapproved contact channel and overlaps C2-22; C2-M05 introduces a new exception process that needs a distinct, schedule-valid trigger. Record which material is genuinely worth adapting before adding any new scene.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, subject to the repository's uploaded-art hold. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay and documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (Chapter One prologue draft)

- **Completed:** drafted P01–P04 in `docs/CHAPTER-1-SCRIPT.md`. The reason for the stay is now explicit and canon-safe: the grandparents invited Candy to stay for several weeks, he accepted willingly, and Amma/Nandini support it. The opening motivation anchor records one of three lenses (unhurried time with grandparents, seeing the neighbourhood as it is now, or a different everyday rhythm); it is not a fifth major choice or a route gate.
- **Arrival revision:** rewrote M01–M05 to carry the longer-stay context, give Ajja/Ajji specific family familiarity, prepare the room for an extended stay, and remove low-information arrival/greeting/coffee/town-question menus. The four central Chapter One choices remain unchanged.
- **Runtime boundary:** no runtime code, scene keys, flags, save data or tests changed. The executable story still starts at `arrival`. `stay_motivation` is a screenplay placeholder only. Do not claim the prologue is playable.
- **Next step for Avi:** audit the new prologue and Monday opening against the Chapter One Sunday reflection and Chapter Two callbacks. Ensure the motivation is acknowledged once, naturally, with no hidden branch or repetitive callback; check that no later scene assumes the player selected one motivation. Then continue the campaign's mainline expansion and route-length work. Keep dialogue polish and Kannada proofreading deferred until the stories are stitched. Environment art remains Avi-owned under the current production gate; do not review Mira's systems/features before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (prologue continuity audit complete)

- **Prologue continuity:** P02's `stay_motivation` is acknowledged once at M02 gate. Chapter One U04/U05 and Chapters Two–Seven do not assume or repeat it. It is a framing memory only, not a route gate or personality label. P04 ends before the residential turn; M01 shows the turn once.
- **Next step for Avi:** return to Chapter Two mainline expansion. Prioritize genuine missing character progression, not length padding; C2-53 and C2-42 were reviewed and should remain unchanged. Re-run the selected-path parser after each meaningful batch and keep the 5–6-hour normal-playthrough target visible. The Chapter One prologue remains screenplay-only; runtime reconciliation and dialogue polish stay deferred until the campaign is stitched.
- **Creative responsibilities:** Avi remains creative director and owns environment-art direction/production under the repository's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (companion-scene disposition)

- **Chapter Two companion review:** C2-N01 duplicates the existing Ananya/Devika wording arc; C2-N02 is not schedule-grounded; C2-N03 is a useful but optional Kiran/Rohan path encounter with no verified shared availability window; C2-N04 is a Week Three follow-up to C2-20; C2-N05 is a small household preference without a new mainline consequence. All remain optional source material. Do not promote them merely to inflate duration.
- **Next step for Avi:** continue Chapter Two mainline expansion only where a distinct character decision, relationship shift or consequence is missing. Preserve the 5–6-hour normal-playthrough target and keep the route parser current. The Chapter One prologue screenplay and its one-time motivation callback are drafted and audited; runtime remains unchanged. Dialogue polish remains deferred until campaign stitching.


## Current handoff override — 28 December 2026 (Chapter One prologue drafted)

- **Prologue screenplay:** P01–P03 are now written into docs/CHAPTER-1-SCRIPT.md; P04 hands off to existing M01. P01 establishes the agreed several-week invitation from Ajja/Ajji, Candy's willing acceptance and the absence of any crisis or care-taking premise. One motivation choice (grandparents / neighbourhood / different everyday rhythm) is central story choice #1 of the four-choice Chapter One target. P02 is a flowing Amma/Nandini family exchange with no menu; P03 is a calm departure with no menu.
- **Payoff:** M02 gate callback and U04 first-week close each acknowledge the P01 motivation with one short line. The motivation is a memory lens only, not a relationship score or route gate.
- **Runtime boundary:** src/story/chapter-1.ts remains unchanged and still begins at arrival. The screenplay's stay_motivation marker is not a runtime flag. No runtime keys, progression, save data, tests, build or playthrough changes are claimed. The prologue is not playable yet.
- **Choice cadence:** Chapter One's four central story choices are now prologue motivation, Saturday contribution, Saturday support response and Sunday closing reflection. Friday/Saturday gathering participation and Sunday family/solo/home remain activity/social decisions, not extra major dialogue choices.
- **Next step for Avi:** perform a narrow cross-chapter knowledge/continuity check for the new P01 motivation: verify the M02 and U04 callbacks are consistent with the three motivation routes, do not imply experiences Candy has not had, and do not add a second motivation menu. Then continue stitching the remaining chapter stories. Full dialogue voice polish and Kannada proofreading remain deferred until the campaign is stitched. Environment-art direction/production remains Avi-owned, subject to the uploaded-art hold; do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay/documentation edits only. No runtime implementation, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-44 professional-boundary refinement)

- **Completed:** C2-44 in `docs/CHAPTER-2-SCRIPT.md` now shows Kiran replying to a client who asks for a remote assurance from a photograph. He removes speculative wording and sends a careful answer distinguishing what is visible from what requires inspection. Removed a repeated explanatory sentence. This reinforces, rather than duplicates, the later C2-21 application.
- **Boundaries:** no new choice, flag, client identity, appointment, inspection, repair, promise or runtime change. Documentation/screenplay only. Selected-path parser was not rerun; do not update the prior route estimate from this edit alone.
- **Next step for Avi:** continue Chapter Two mainline expansion by checking whether Ananya's independent interior-design client arc has a meaningful follow-through after C2-51's daylight sample comparison. Only add a follow-up if a distinct client decision can be shown without inventing a named client, schedule presence or outcome. Otherwise choose the next genuine character progression gap. Keep route-duration math separate from raw scene inventory. Environment-art direction/production remains Avi-owned under the current asset hold/production gate; do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** PR #224 remains open and unmerged at the last check; exact-head CI passed before this commit, but must be refreshed for the new head. No build, playthrough, device or APK claim.


## Current handoff override — 28 December 2026 (Ananya follow-through and C1 choice-count reconciliation)

- **Ananya arc audit:** no additional Chapter Two scene is needed after C2-51. Its client-room thread already continues in C3-03, reaches a meaningful framing choice in C3-11 and completes the practical handoff in C3-17. C3-03 includes a missed-C2-51 recap. A new C2 follow-up would duplicate or prematurely resolve the next chapter's progression.
- **Chapter One choice count:** prologue motivation is central story choice 1 of the four-choice editorial target; the remaining three are Saturday contribution, Saturday support response and Sunday closing reflection. It is not a fifth choice. Earlier handoff phrasing that said the four existing choices remained unchanged was imprecise; the narrative audit now records the resolved interpretation.
- **Next step for Avi:** continue Chapter Two mainline expansion by finding another real character or Candy progression gap, not by adding a redundant Ananya scene. Keep the 72,000-word minimum as a selected-route target, not an aggregate file target; don't claim the route parser has been rerun after the C2-44 addition. Environment art remains Avi-owned under the current production gate; do not review Mira's systems/features until Candy authorizes that phase.


## Current handoff override — 28 December 2026 (Mira Phase 1 home/navigation integration candidate)

- **Story phase:** paused at Candy's instruction to review Mira's work.
- **Merged:** PR #256 (seven-room grandparents' home) merged to main as `52dce6f92dbd75f24c3495c99b6ab5daaa1534a0`; exact-head Verify run #52126462129 passed.
- **Merged:** Avi's story PR #224 merged to main as `ed99dbcc33578974e9b68f17c48e04a4066906b7`; exact-head Verify run #52179283086 passed. This is screenplay/documentation integration, not runtime implementation of every drafted scene.
- **Mira review:** PR #267 was reviewed at head `95934cc3571b01e685034541434ee0e4679a611e`. Its scope covers shared room-navigation resolution, guest/family access checks, resident-presence and named-resident requirements, save/restore of active home visits, daily action limits, visit numbering and lifecycle cleanup. No blocking design defect was identified in the source review. It was not merged directly because it had been stacked on #256 and had no exact-head CI; after retargeting it to main, GitHub reported a dirty merge state because #256 had been squash-merged.
- **Integration candidate:** branch `integration/mira-home-navigation-mainline`, created from main after #224/#256 integration. The 14 source/test files from #267 were transplanted onto current main without copying the old stacked base history. This candidate now needs exact-head CI and conflict/status verification before any merge.
- **Next step:** open a main-based PR from `integration/mira-home-navigation-mainline`, inspect its exact diff, run Verify, fix any failures, then merge only if the exact head is green and GitHub reports clean/mergeable. Do not claim manual playthrough, Android-device test or APK.
- **Creative scope:** Mira owns feature implementation; Avi retains creative direction. Environment-art production remains Avi-owned but is not part of this systems PR. No Mira features beyond the authorised review were assessed.


### Phase 1 mainline integration candidate — 28 December 2026

- Opened PR #268 from `integration/mira-home-navigation-mainline` to `main`: https://github.com/candy222006/the-neighbours-remaster/pull/268
- Exact head: `497a41e67c7a207f802f45e6f7cb313e0b99f0c8`; based on main `ed99dbcc33578974e9b68f17c48e04a4066906b7`; 12 changed files (11 implementation/test files plus this handoff).
- GitHub Actions Verify run #52180714573 is running on this exact head. At the latest check, story/relationship validation was in progress; type-check/build had not started.
- The original stacked PR #267 was closed as superseded, with a link to #268. Its source branch remains available.
- **Next step:** wait for exact-head Verify; inspect any failure and fix it on this candidate. Merge only if the exact head passes and the PR is clean/mergeable. No playthrough/device/APK claim.


## Current handoff override — 28 December 2026 (Mira Phase 3 staff availability and Green Path loop)

- **Merged PR #349:** schedule-gated staff interactions for pharmacy, bakery, café and market vendors. Merged to main as `98af61c2c6b5f0f4996440dd2833c1adf6c5c4b4` after exact-head Verify passed. Staff status is displayed and unavailable/busy staff questions are guarded; existing purchase and order flows are unchanged.
- **Merged PR #350:** repeatable Green Path outdoor activity loop. Merged to main as `242d600ec9f762155adf1f70a84204f1153e1fbf` after exact-head Verify run #52347061122 (run #2990) passed. The loop offers three distinct optional choices (water channel, tree canopy, footbridge), contextualizes the outing by daypart/weather and residents actually around, and uses existing personal-activity presentation/history/journal/time/save paths. Its three choice flags are retained by the existing personal-activity save retention path.
- **Verification boundary:** automated exact-head CI passed. No manual browser playthrough, Android-device test, APK or release claim.
- **Next step for Mira:** continue Phase 3 feature development with the next genuinely distinct outdoor/public-place activity loop or economy interaction. Inspect existing town-square, lane, lakeside, shop, bakery, café and market flows first; avoid duplicating the Green Path loop, generic walk activities, boathouse birdwatching, existing stock/order/eat-in/takeaway/customer-presence/opening-hours/staff-schedule/weather/observation/crowd systems. Keep narrative/dialogue and assets within Avi's ownership. Implement a coherent vertical slice, add focused tests, verify exact head and merge when green, then update this handoff with the next concrete task.

## Current handoff override — 29 December 2026 (Tidebound Trail and next Phase 3 slice)

- **Merged PR #361:** Tidebound Trail is integrated into the computer Arcade alongside Last Stand. Main merge commit: `bad0f09ca2beb6c0d3a386b5d5b6405d9925a104`. Exact-head Verify run #52359881327 (run #3039) passed story/relationship validation, all automated tests, TypeScript checking and production build. The initial verification caught a collision-test setup error and two TypeScript literal-narrowing errors; each was corrected and the final exact-head run passed.
- **Feature:** four coastal stages, top-down movement and wall collision, keyboard/touch controls, dash cooldown, health, tide hazards, medkits, signal-marker objectives, beacon exits, stage unlock/replay, best times and save-backed progress. Existing Last Stand and Harbour Days remain available. No manual gameplay or Android-device testing is claimed.
- **Next step for Mira:** resume Phase 3 with a market basket/checkout vertical slice. Inspect the existing market stock and economy/inventory flow, then let the player assemble a multi-item basket across the two stalls and complete one wallet-checked checkout that updates stock, inventory, transactions, history and journal atomically. Preserve existing daily stock limits, vendor schedule gates and single-item compatibility where appropriate. Add focused domain/UI tests, exact-head Verify and merge when green. Continue to the next planned feature automatically after completion.
- **Boundaries:** no narrative/dialogue, character art, audio, puzzle, board or card-game work. Keep Android packaging last and do not claim manual/device validation.

## Current handoff override — 29 December 2026 (market basket integrated)

- **Merged PR #362:** cross-stall market basket checkout is integrated into main as `2d17bb559b35707b338b9580dfc0f2de14f75f3d`. Exact-head Verify run #52361185949 (run #3046) passed the complete automated test suite, story/relationship validation, TypeScript checking and production build.
- **Feature:** players can add/remove quantities from Ramesh's produce and Leela's greens/spices stalls, switch between stalls without losing the visit basket, review combined item count/total and check out once. Checkout atomically validates daily stock and wallet, updates all inventory quantities, stock flags and one transaction, and records one journal/history summary. Failed checkouts do not partially apply. Unsaved baskets are cleared when switching, loading or starting save slots.
- **Next step for Mira:** continue Phase 3 by implementing a distinct, repeatable Neighbourhood Lane activity loop. The existing `walk-lane` is generic and the lane has only a one-time rain-tree-root observation plus the authored Saturday clean-up event. Build an ordinary, non-story lane activity around shared-space details and daily rhythms (not another generic walk or a replacement for the authored clean-up), contextualized by daypart/weather and residents actually present. Reuse personal-activity time, history, journal and save handling; add stable choice flags, focused context/dispatch/save-retention tests, exact-head Verify and merge when green. Keep the authored Saturday clean-up and all narrative/dialogue unchanged.
- **Boundaries:** no authored dialogue/story, character art, audio, puzzle, board or card-game work. Preserve offline operation and Android-last sequencing. No manual gameplay or Android-device testing is claimed.

## Current handoff override — 29 December 2026 (Neighbourhood Lane activity integrated)

- **Merged PR #363:** contextual Neighbourhood Lane activity loop is integrated into main as `e985dcd8184670c7eee6cd51837bb71208c2bfe6`. Exact-head Verify run #52361724531 (run #3049) passed all automated tests, story/relationship validation, TypeScript checking and production build.
- **Feature:** the existing generic `walk-lane` action now offers three repeatable, non-story choices focused on doorstep gardens, rain-tree shade and the lane's everyday rhythm. Context reflects daypart, weather, weekday/weekend and residents actually present. Outcome flags survive save restoration. The authored Saturday lane clean-up remains unchanged.
- **Previous Phase 3 slice:** PR #362 market basket checkout is merged as `2d17bb559b35707b338b9580dfc0f2de14f75f3d`; exact-head Verify run #52361185949 (run #3046) passed. It adds one atomic cross-stall checkout with daily stock validation, inventory, one ledger transaction, history/journal and save-slot basket isolation.
- **Next step for Mira:** inspect Phase 6 living-world continuity against current code, especially independent off-screen resident activity and consistency between schedules, location presence, social memories and the journal. Choose one concrete, missing system slice only after checking existing `resident-autonomy`, `social-memory`, time-finalization and off-screen social code; avoid duplicate schedule/presence/observation systems. Keep authored narrative/dialogue and character assets Avi-owned. Implement, test, verify exact head and merge when green, then continue automatically.
- **Boundaries:** no story/dialogue authorship, character art, audio, puzzle, board or card-game work. Android packaging remains last. No manual gameplay or Android-device testing is claimed.

## Current handoff override — 29 December 2026 (outdoor loops complete; daily market pricing next)

- **Merged PR #363:** the contextual Neighbourhood Lane loop is integrated as `e985dcd8184670c7eee6cd51837bb71208c2bfe6`. Exact-head Verify run #52361724531 (run #3049) passed all automated tests, story/relationship validation, TypeScript checking and production build.
- **Phase 3 reconciliation:** Green Path, town square, lakeside and neighbourhood lane now each have distinct repeatable outdoor activity loops. The generic lane walk was replaced with a three-choice shared-space activity while the authored Saturday clean-up remains unchanged. The Phase 3 roadmap was updated to mark outdoor navigation/activity loops complete and public-place time responsiveness partially complete.
- **Next step for Mira:** finish the remaining Phase 3 public-place pricing gap. Add deterministic, small daily/period-based market price variation with the current price visible on each item and the exact same price used by basket checkout. Keep fluctuations modest (about ₹1 either way), preserve daily stock, wallet checks and atomic basket behaviour, and avoid any save-schema change. Add domain/UI tests for determinism, day/period changes, displayed-versus-charged price consistency and checkout rollback; exact-head Verify and merge when green. Continue automatically to the next roadmap task.
- **Boundaries:** no authored dialogue/story, character art, audio, puzzle, board or card-game work. No manual gameplay or Android-device testing; Android packaging remains last.

## Current handoff override — 29 December 2026 (Phase 3 pricing integrated)

- **Merged PR #364:** deterministic day/period-based market prices are integrated into main as `1d8fe2b9fa36c6b9837423e0e06940ae872067ed`. Exact-head Verify run #52362580854 (run #3054) passed the full automated suite, story/relationship validation, TypeScript checking and production build.
- **Feature:** market prices vary deterministically by at most ₹1 from catalogue price based on in-game day and morning/afternoon. The product card, basket total and atomic checkout all use the same helper, so the displayed price is the charged price. No new save state or randomness.
- **Phase 3:** destination-specific activity loops and the bakery/pharmacy/café improvements are now marked complete. Public-place time responsiveness remains partial because other catalogues keep stable prices by design.
- **Next step for Mira:** move to the remaining Phase 6 living-world deliverable: a bounded, save-backed off-screen resident activity ledger that materializes the existing authored schedule activities for all residents at each world-window transition, regardless of Candy's current scene. It must be deterministic and idempotent, exclude ambiguous multi-location residents, preserve busy-versus-around status, and never invent dialogue or story consequences. First inspect save version/migration and current state serialization, then integrate with the existing time-finalization path. Surface only grounded recent routine context when the resident is actually encountered; do not expose private/off-screen details as omniscient gossip. Add migration, duplicate-window, schedule, retention and integration tests, exact-head Verify and merge when green. Continue automatically.
- **Boundaries:** Avi retains authored dialogue, story beats and character assets. No audio, puzzle, board or card-game work. No manual gameplay or Android-device testing; Android packaging remains last.


## Current handoff override — 29 December 2026 (Chapter One visible-choice and flag-aware audit)

- **Active priority:** finish Chapter One completely before continuing Chapter Two. Do not start Chapter Three, gameplay integration or Mira-system review during this story pass.
- **PR #371:** `avi/chapter-one-dialogue-flow-roman-kannada`, open/draft/unmerged. Latest branch head: `38489dcca276347faf7e34d1bdf7cf0a55b4ae0e`. Keep it draft until Chapter One's editorial and continuity gates are complete.
- **Verified code checkpoint:** Verify game run [#52381852989](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52381852989) passed story/relationship validation, the full automated test command, TypeScript checking and production build on `5f13ac40fdde3e756390554cfd1d9b40d900c211`.
- **Important correction after that pass:** the original 25-beat choice collapse was too broad. Twenty-two alternatives led to distinct dialogue, information or activity branches despite having no relationship/flag effects; those choices were restored. The three remaining low-stakes Saturday neighbour exchanges were rewritten as first-person narrated scenes that keep Candy's selected response visible and use the standard CONTINUE button. The temporary `autoChoice` field and renderer behaviour were removed completely.
- **Route-audit correction:** graph reachability, termination and route metrics now follow the actual player-visible choices, apply positive/negative story-flag gates, respect entry flags, and use `beat.next` only as the renderer's fallback when no player-visible choice is available. Automatic beats count the visible CONTINUE label, not their hidden source labels.
- **Current static source checks:** 259 story beats; zero Kannada Unicode characters; no autoChoice metadata; three Saturday task choices and six Sunday callbacks. Static scanning found no missing declared targets. Tests assert required speaker/text/background fields, flag-valid reachability and a setter for every story gate.
- **Latest-head validation:** the current PR head is `adce83b765f56b077998adf64f4713b48a186f70`; no pull_request or push Actions run is available for it. The earlier run #52381852989 does not verify these follow-on edits. Do not claim latest-head tests/build or route metrics passed until a new exact-head run is observed.
- **Remaining Chapter One gates:** finish chronology and knowledge/attendance callbacks, missed-encounter recovery, route accessibility, meaningful-choice cadence, full character-specific Romanised Kannada voice review, repetition/pacing, and runtime-to-screenplay reconciliation. The mechanical spelling normalization is in place, but that is not a substitute for the full editorial voice pass. A static graph audit is not a manual playthrough or measured playtime.
- **Next action:** continue the Chapter One audit against the current branch and tests; fix demonstrated story issues, update the screenplay and handoff, and keep the PR draft. Move to Chapter Two only after Chapter One is genuinely complete.



## Current handoff override — 29 December 2026 (visible response and flag-valid route audit)

- **PR #371 latest head:** `adce83b765f56b077998adf64f4713b48a186f70`. PR remains open, draft and currently not mergeable; do not merge or rebase during the active story audit.
- **Choice handling:** the broad 25-beat conversion was reversed. Twenty-two distinct-content alternatives are interactive again. Three low-stakes Saturday neighbour exchanges are now first-person narrated scenes containing Candy's response; they use the ordinary next-beat CONTINUE action. No `autoChoice` field remains in the source, Beat type, renderer or tests.
- **Romanised Kannada:** the earlier 109 conservative readability replacements were followed by a second normalization pass (`ii` to `ee`, `aaytu` to `aytu`, `aaytaa` to `ayta`, `hoogoona` to `hogona`, `beeda` to `beda`, `saasive` to `sasive`, `kaanuttide` to `kanstide`) and standard English spelling for `gloves`, `biscuit`, `sorry` and `Hi`. Tests reject the old forms. No Kannada Unicode remains in Chapter One runtime source.
- **Route validation:** tests now follow player-visible choices, apply story entry flags and positive/negative choice gates, and use the same next-beat fallback as the renderer. A gate-setter assertion prevents orphaned story requirements. Longest-route word counts now include only the selected visible choice label on a given path.
- **Current static checks:** 259 story beats; all declared next/choice destinations resolve in the static scan; tests assert speaker, text and background on every beat. No Kannada Unicode or automatic-choice metadata remains.
- **CI status:** Verify game run #52381852989 passed on earlier code/test head `5f13ac40fdde3e756390554cfd1d9b40d900c211`. No new Actions run has been observed for the current PR head `adce83b765f56b077998adf64f4713b48a186f70`; do not claim these follow-on edits are tested or built.
- **Next:** continue the full Chapter One editorial/continuity audit. Do not begin Chapter Two until Chapter One's chronology, knowledge gates, missed-encounter recovery, route accessibility, choice cadence, Romanised voice and runtime-to-screenplay reconciliation all pass. Then complete Chapter Two before returning to gameplay integration.


## Chapter One callback consolidation override — 29 December 2026

- The Saturday task selector now contains exactly three actual tasks: Ananya's sapling work, Meera's photography task and Devika's sign-up-table task. Four non-task follow-up options have been removed from this selector.
- The Sunday veranda hub now contains six optional one-shot callbacks at most: the three general neighbour callbacks (each gated by its `met-*` flag), one community callback (gated by `attended-saturday-gathering`), and the two grandparents' memory callbacks (gated by their exact earlier conversation flags). Every callback returns to `sunday-evening-followup`; the three close choices remain independent.
- Twelve detailed Sunday callbacks and the four Saturday follow-up scenes have been preserved verbatim in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions, Chapter Two continuity or the People journal. Do not restore them as a 17-option veranda menu or as extra Saturday tasks.
- The `attended-saturday-gathering` flag is added only on entry to `saturday-arrival`; the stay-home route does not receive it.
- Updated tests cover the six-callback one-shot hub, three-task selector, earned community callback, exact flag-aware route reachability and retained family-memory callbacks.


## Historical handoff override — 29 December 2026 (259-beat snapshot; superseded by the Wednesday continuity and source re-count below)

- **Active scope:** finish Chapter One completely before beginning Chapter Two. No Chapter Three, gameplay integration, APK work or review of Mira-owned systems during this story pass. Keep PR #371 open and draft; do not merge/rebase while the editorial audit is active.
- **PR status before this handoff update:** PR #371 was open/draft/unmerged, not mergeable, with observed branch head `b5490483da28814e39dc86dcfa25c352bb898bb8`. The current code/test head is `c70ff21985c445091aaece0f97f3ff943c11406c`; later commits in this sequence update documentation and this handoff.
- **Fresh source-derived route scan:** 259 beats; all 259 reachable from `prologue`; no missing declared destinations and no backward day/period transitions. The same flag-aware traversal used by the route test calculates **23,356 all-branch player-visible words**, **5,965 shortest-route words**, **11,965 longest-route words**, and **27,261,005,131,377,819,648,000 structural flag-valid paths**. These are static source calculations, not a test run or measured playtime.
- **Prologue reconciliation:** fresh games start at `prologue`, pass through one of three motivation branches and `prologue-departure`, then reach `arrival`. Existing saves retain their saved beat. The three `stay-motivation-*` flags are recorded; no later current-runtime callback reads them. The screenplay now marks the old callback lines as future material only.
- **Choice policy:** retain the 22 distinct-content alternatives that were restored after the overly broad 25-beat conversion. Only the three low-stakes Saturday neighbour exchanges remain narrated CONTINUE beats. The Saturday task selector has three real tasks; the Sunday hub has six earned one-shot callbacks plus three closing choices. Four Saturday follow-ups and twelve detailed Sunday callbacks remain in the deferred reserve.
- **Continuity corrections:** Wednesday's back-gate branch now asks whether the gate needs oiling and no longer promises an unimplemented Thursday repair. Thursday's batter conversation expresses interest in learning sometime, not a next-day activity. The Sunday community callback describes Devika's rota as a draft whose days still need confirmation; it does not claim Candy heard the optional Tuesday tea-stall conversation or promise unimplemented follow-up work.
- **Language and test corrections:** runtime source has zero Kannada Unicode and the second Romanised-spelling normalization is guarded by tests. Fixed the broken word-boundary regex in the voice test, renamed the Sunday callback test to match its assertions, corrected the save-test title to version twelve, and added regression assertions for the homecoming promises and provisional rota.
- **Validation caveat:** no `pull_request` or `push` Actions run exists for the latest observed PR head. Verify run #52381852989 passed only on the earlier head `5f13ac40fdde3e756390554cfd1d9b40d900c211`. Do not claim the latest changes passed tests, typecheck or build. No Android playthrough or measured playtime is claimed.
- **Next:** continue the full Chapter One editorial pass: route-specific knowledge, missed-encounter recovery, character voice, Romanised Kannada naturalness, pacing/repetition, and a fresh runtime-to-screenplay crosswalk. Keep the branch draft. Move to Chapter Two only after those Chapter One gates are genuinely satisfied.

## Current handoff override — 29 December 2026 (Wednesday continuity and source re-count)

- **Active priority:** finish Chapter One completely, then Chapter Two. No Chapter Three, gameplay integration, or Mira-system review during this story pass.
- **PR #371:** open, draft and unmerged on `avi/chapter-one-dialogue-flow-roman-kannada`. The latest source/test checkpoint is `630b79d3` (Sunday ending and its regression test); the subsequent commits in this handoff refresh are documentation-only. GitHub reports the branch diverged from its base and not mergeable. Consult PR #371 for the live head SHA. Do not rebase or merge while the editorial pass is active; revisit branch synchronization only after the story gates are complete.
- **Nandini course continuity:** Chapter One now says she is considering a weekend course but has not enrolled; both follow-up routes leave the decision open. This matches the later C2-57 family call, where she is still exploring ideas and has not enrolled. Regression coverage guards against falsely claiming registration or attendance.
- **Chapter boundary:** the Sunday-night close now clearly marks the end of the first week, not the end of Candy's extended stay.
- **Wednesday correction:** the Meera-specific and route-neutral evening recaps now converge on one shared bakery conversation. The duplicate bakery description/invitation was removed; the Meera route identifies her through Candy's description before Srinivasa responds, and the route-neutral route no longer ends on an unanswered question. The shared Wednesday end-of-day summary no longer mentions the optional square when that route was skipped.
- **Shortest-route read-through:** the 89-beat, 5,978-word shortest flag-valid route was read in sequence. It declines the tea stall, misses Meera's first encounter, stays home on Saturday and chooses a quiet Sunday. Four mismatches were corrected and regression-tested: both Tuesday Ananya replies now give her Candy's name; Wednesday's shared summary no longer assumes the square; Friday's Appa option matches the regards he actually sends; and Sunday's close now makes clear that only the week has ended, not Candy's extended stay. The quiet Saturday garden-memory route no longer promises an unimplemented Sunday morning tour.
- **Other continuity:** Wednesday's gate branch and Thursday's dosa-batter conversation no longer promise unimplemented next-day activities. Devika shares the watering rota as a draft with swaps open through Monday; Saturday and Sunday text preserve its provisional status. Nandini's course remains at the interest/decision stage and does not claim enrollment or attendance, matching C2-57.
- **Independent static source audit:** 260 beats, all reachable from `prologue`; no unresolved declared destinations, backward day/period transitions, Kannada Unicode characters, temporary `autoChoice` metadata or exact repeated long sentences. Flag-valid source calculation: 23,412 all-branch words; 5,978 shortest route words; 12,036 longest route words; 27,261,005,131,377,819,648,000 complete graph routes. These are static source-derived figures, not a test run or measured playtime.
- **CI:** no `pull_request` or `push` Actions run and no status checks were available for the source/test checkpoint or the documentation-only refresh. The earlier successful run on `5f13ac40fdde3e756390554cfd1d9b40d900c211` does not verify the later source/test state. Do not claim latest-head tests/build passed.
- **Remaining Chapter One gates:** complete a final re-read of the shortest route after its local fixes; read a representative attended route end-to-end; finish the character-specific Romanised Kannada voice review; review pacing/repetition beyond exact duplicates; and finish chronology/knowledge/attendance/missed-encounter/accessibility reconciliation. No Android playthrough or timed duration is claimed.
- **Next:** continue Chapter One's editorial pass and correct demonstrated issues; keep PR #371 draft. Move to Chapter Two only after Chapter One is genuinely complete. Then finish Chapter Two before returning to point-and-click integration.

## Current handoff override — 29 December 2026 (Chapter One route continuation)

- **Active scope remains unchanged:** finish Chapter One, then Chapter Two. Do not start Chapter Three, point-and-click integration, or Mira-owned system review during this story pass.
- **PR #371** remains open and draft on `avi/chapter-one-dialogue-flow-roman-kannada`. Consult the live PR for the exact head SHA. The branch is diverged and GitHub reports it not mergeable; do not rebase or merge during the editorial pass.
- **Latest Chapter One source audit:** 262 beats; all reachable from `prologue`; no missing declared destinations, backward day/period transitions, Kannada Unicode characters, or exact repeated long sentences. Flag-valid source calculation: 23,618 words across all visible branches, 5,978 words on the shortest route, and 12,043 words on the longest route. These are static source measurements, not a test run or measured playtime.
- **Shortest-route read-through:** the 89-beat, 5,978-word route was read in sequence. It declines the tea stall, misses Meera's first encounter, stays home on Saturday and takes a quiet Sunday. Four continuity mismatches were corrected and regression-tested; the quiet Saturday garden-memory promise was also removed. A final re-read after the latest local corrections remains due. The attended Saturday rota now explicitly identifies the mistaken Tuesday entry beside Ananya's name before she corrects it to Wednesday, matching her earlier availability and school-pickup constraint; a regression assertion guards the correction. The Saturday arrival test now also guards all three principal first-meeting flags against the visible introductions in that shared gathering, so the recovery is explicit rather than inferred.
- **Nandini continuity:** Friday's call now makes clear she is considering a short course and has not enrolled. Both dialogue branches preserve that uncertainty; she will decide after checking the timing rather than promising to attend. This avoids claiming a first session before her later family callback.
- **Verification:** no `pull_request` or `push` Actions run and no status checks are available for the current head. Do not claim latest-head tests/build passed. Earlier successful CI is on an older head and does not verify this branch state.
- **Remaining Chapter One gates:** final re-read of the shortest route after its four fixes; a representative attended-route read-through; full chronology/knowledge/attendance/missed-encounter/accessibility reconciliation; character-specific Romanised Kannada voice review; pacing and prose repetition review; runtime-to-screenplay reconciliation. Keep PR #371 draft until all are genuinely complete.

## Latest Chapter One editorial checkpoint — 29 December 2026

- **Version 1 boundary:** exactly Chapter One and Chapter Two. Finish and polish Chapter One, then Chapter Two; only after both pass their story gates return to free-roam and other Version 1 activities. No Chapter Three or gameplay integration during this story phase.
- **PR #371:** open, draft and unmerged on `avi/chapter-one-dialogue-flow-roman-kannada`. GitHub currently reports it non-mergeable and diverged from `main`; consult the live PR for the current head and comparison. Do not merge or rebase during the editorial pass.
- **Current source shape:** 267 Chapter One scene keys. Static source scan found no unresolved `next` destinations, no Kannada Unicode, no known disallowed Romanised/loanword spellings and no generic `Regular 1`/`Regular 2` labels. All 267 scene keys retain day/period metadata. A source-only voice scan of all 87 Narration beats found no second-person address or narrator-name violations, and each of the seven days retains at least one Romanised Kannada dialogue beat. These are static checks, not an executed test suite or proof of all flag-gated reachability.
- **Choice cadence:** five duplicate-destination reply menus were consolidated without removing meaningful route, activity or relationship outcomes. Four Candy-speaker response beats cover the Meera greeting, Devika folder return, Devika introduction and Appa call; one Shopkeeper-speaker beat carries the tea-stall directions. Devika's +2 familiarity total and distinct trust-versus-respect outcomes are preserved. A fresh source scan finds only three remaining same-destination menus, all Sunday personal follow-ups with distinct familiarity/trust versus respect effects; keep those interactive.
- **Character voice:** Shankar (retired bus conductor) and Basavaraj (auto-rickshaw driver) are named and differentiated through their route/notice-board versus passenger/traffic perspectives. Canonical `Rao` and `Devika Menon` spellings and standard English loanwords (`file`, `phone`, `tension`) are restored. Nine Saturday neighbourhood group beats and seven Saturday-evening/Sunday family group beats now use Candy's first-person narration where multiple characters share the exchange; regression tests guard speaker attribution and point of view.
- **Continuity:** the Tuesday shop-to-tea route is explicitly tested from Ravi Stores through the Shopkeeper directions and tea-stall choice to Ananya's garden. Candy no longer appears to leave the tea stall before the follow-up conversation. Declining tea still joins Ananya directly. Thursday mustard-seed directions are given once and the follow-up returns to the Devika encounter. Saturday evening scene clock metadata, living-room backgrounds and Sunday handoffs are restored and guarded by a dedicated regression test. A representative 125-beat attended route covering Meera, Devika, Nandini, the Saturday gathering and Sunday family outing has been read in sequence; it exposed the repeated Thursday mustard-shop direction, which was removed and regression-tested. The Saturday rota narration preserves Devika's draft-sharing and pre-Monday swap instructions.
- **Regression-test corrections:** the voice test now permits guide-approved `aytu` and rejects `aaytu`; the daily Kannada-presence test no longer counts English `phone` as Kannada. New tests check speaker attribution, response text, route chains and the named tea-stall regulars.
- **Verification:** no pull_request or push Actions run exists for the latest code/test head. The earlier successful Verify run #52381852989 covers only its older commit. Do not claim latest-head tests, typecheck or production build passed.
- **Remaining Chapter One gates:** fresh flag-aware route/word recount; final re-read of the shortest route after the latest speaker/continuity edits; full chronology, knowledge, attendance, missed-encounter and route-accessibility reconciliation; pacing/repetition review; runtime-to-screenplay reconciliation. The current source-level count is 23,866 all-branch words across scene text and choice labels; one representative 125-beat attended route contains 9,338 player-visible words. A fresh flag-aware shortest/longest route recount remains pending.
- **Next:** continue Chapter One only until genuinely complete. Then finish Chapter Two. No interim user playtest or APK build is required during this writing phase.


## Latest focused Chapter One correction — 29 December 2026

- Compared the two Monday veranda branches and found the “town changes” and “people living nearby” choices contained identical narration. Rewrote only the neighbours branch to discuss practical neighbourly help and how newcomers are included; the town-changes branch remains about household history and visible changes. Both still converge on dinner.
- Added a focused regression in `tests/chapter-one-missed-encounters.test.mjs` to prevent the duplicate exposition returning.
- Commits: story `c254a9d2eba37e1e0dacd0c326d720f938d59c78`; regression `370b200b6d8026874606c13bbe6fe2ba89c053ef`; audit `b92e2690f3461af818bd187f10f0b788a39fe75c`.
- Latest head: `b92e2690f3461af818bd187f10f0b788a39fe75c` after audit documentation update. Static scan: 267 unique scene keys, no missing destinations, no Kannada Unicode, no same-destination choice menus. No Actions run is attached to the current head; this is not a test/build pass.
- Next: continue the attended-route read-through and runtime/screenplay reconciliation, then fresh flag-aware route recount and exact-head verification. Chapter One remains the only active chapter until its gates pass.


## Friday family-call branch differentiation — 29 December 2026

A focused read-through of all four Friday call routes found that Arjun's two responses overlapped: the “settling in” response repeated his work/deadline and household-cupboard update from the separate “what have you been busy with?” response. The settled-in branch now stays with Candy's slower routine and Arjun's reassurance that a longer stay need not become a checklist; the busy branch retains the concrete work/deadline and cupboard update. Both still end the call and continue to Saturday morning. A regression checks the distinct subjects and unchanged destinations. Source commit: `a09496173acba42d14823241f439104442f08c96`; test commit: `e7a1a58518379d36e8eb61defd9bea1098440f0b`.

The rest of the Friday family-call chain was checked for first-session/course continuity, route endings and speaker attribution. Nandini's course remains undecided; no enrolment or attendance is assumed. Amma's two branches retain separate conversations about her evening walk and the familiar guest room; Appa's call retains its distinct practical check-in. This is an editorial/source review, not a test or build result.

## Deferred runtime integration note

The Chapter One story's `sunday-end` beat is intentionally terminal. The current renderer's `advance()` fallback displays the generic toast “You have reached the end of this opening scene.” During the later Chapter One + Chapter Two integration phase, replace that generic message with a proper Chapter One completion state/transition. This is a deferred presentation task, not a story-source blocker, and must not pull renderer work forward during the current story-only hold.

## Latest Chapter One editorial checkpoint — 29 December 2026 (attended-route continuity and test audit)

- **Scope:** Chapter One remains the only active story task. Finish it before moving to Chapter Two; finish both chapters before free-roam, activities or point-and-click integration. Do not start Chapters Three–Seven in Version 1.
- **PR #371:** open, draft and unmerged on `avi/chapter-one-dialogue-flow-roman-kannada`. The latest source/test checkpoint is `28e1443835eee804d4c9276d34ecfbdda4286a5a`; later commits update documentation only. GitHub reports the branch diverged from its base and not mergeable. Do not rebase or merge during the editorial pass; consult the live PR for its current head.
- **Current source audit:** 270 unique scene keys; all 270 reachable through valid flag states; no duplicate IDs, unresolved destinations, orphan scenes, missing day/period metadata, cycles or backward calendar edges. All seven days contain Romanised Kannada in authored dialogue. All 205 narration beats pass the quote-aware first-person scan. No Kannada Unicode, flagged Romanised spellings or parenthetical English glosses remain. The flag-aware route traversal memoizes 1,927 relevant states. Three remaining same-destination Sunday personal menus retain distinct relationship outcomes.
- **Current static route metrics:** 23,290 all-branch player-visible words; shortest valid route 5,720 words / 91 beats; longest valid route 11,800 words / 158 beats; 2,771,278,344,478,457,856,000 complete flag-valid routes. The attended anchor route is 110 beats / 8,127 words and covers Ananya, Meera and Devika's introductions, Nandini's course conversation, Saturday's gathering/task and Sunday's family lake outing. These are source-derived measurements, not test output or measured playtime.
- **Latest continuity fixes:** Ananya no longer repeats her self-introduction. Meera's shared close no longer assumes Candy gave his name; the branch where he introduces himself acknowledges it, and her first meeting no longer repeats the stay-duration exchange or stacks multiple farewells. Nandini's course conversation separates the initial interest, specific hesitation, reasons for wanting the course and the later one-session advice choice; she remains unenrolled. Wednesday's evening recap is route-neutral after either the green-path or town-square route, and homecoming no longer repeats earlier road-learning details. The shopkeeper clarifies Candy's Kannada naturally; Sunday's opening reflection asks a distinct question rather than restating the Kannada in English. Saturday dinner remains accurate whether Candy attended or stayed home, with Ajja's replies explicitly attributed.
- **Focused editorial verification:** thirteen source-level assertions pass for these corrections, alongside the static graph, chronology, voice and spelling scans. These are not a substitute for the automated suite.
- **CI caveat:** no `pull_request` or `push` Actions run exists for source/test checkpoint `28e1443835eee804d4c9276d34ecfbdda4286a5a`. The Verify workflow has no manual-dispatch trigger; a normal GitHub push to the PR branch is needed to produce exact-head verification. Automated tests, TypeScript check and production build remain unverified. Do not claim they passed. No Android playthrough or measured duration is claimed.
- **Deferred runtime integration:** the terminal `sunday-end` beat currently triggers the renderer's generic “You have reached the end of this opening scene” toast. Replace it with a proper Chapter One completion state during the later Chapter One + Chapter Two integration phase; do not pull renderer work into the current story-only hold.
- **Remaining gates:** exact-head automated tests/typecheck/build, final runtime-to-screenplay crosswalk and any failures they expose. Keep PR #371 draft until the story gates are genuinely satisfied.


## Latest Chapter One source/test checkpoint — 29 December 2026

- Current branch/PR #371 head: `1366d06fadbffb45603a678267653554bb696cb2`. PR remains open, draft and unmerged; GitHub reports non-mergeable. Keep the existing branch intact during the story pass.
- Three further mixed speaker-panel beats were corrected after the earlier nine-beat pass: `arrival-help`, `arrival-rest` and `friday-gloves` now use Candy-POV narration. The two arrival exchanges explicitly quote the character lines embedded in narration. Regression assertions were added to `tests/chapter-one-voice.test.mjs`.
- The Friday noticeboard quick-read route no longer claims Candy read the notice twice. The detailed branch carries the additional event description and Ananya's plant list, and `friday-neighbour-note` now uses the correct afternoon environment. Regression coverage guards both.
- Current source inventory: 270 unique beats, all reachable through valid flag states; no duplicate IDs, unresolved destinations, missing day/period metadata, cycles or backward calendar transitions. All 208 narration beats pass the quote-aware first-person scan with no second-person address or narrator-name violations outside direct dialogue. No mixed action/dialogue beats remain under named-character speakers. No Kannada Unicode, flagged Romanised spellings or parenthetical English glosses remain.
- Current static route metrics: 23,294 all-branch player-visible words; shortest valid route 5,722 words / 91 beats; longest valid route 11,804 words / 158 beats; 2,771,278,344,478,457,856,000 complete flag-valid routes. The attended anchor route is 110 beats / 8,129 words. These are source-derived calculations, not test output or measured playtime.
- The latest exact-head `pull_request` and `push` Actions queries returned no runs. Automated tests, TypeScript check and production build remain unverified. The previous successful workflow applies only to its older commit and does not verify this head.
- Deferred runtime issue remains: `sunday-end` currently triggers the renderer's generic “You have reached the end of this opening scene” toast. Replace it with a proper Chapter One completion state during the later Chapter One + Chapter Two integration phase, not during the current story-only hold.
- Chapter One remains the only active story task. Finish its full quality gates before moving to Chapter Two; do not begin free-roam, activities or Chapters Three–Seven in Version 1.
