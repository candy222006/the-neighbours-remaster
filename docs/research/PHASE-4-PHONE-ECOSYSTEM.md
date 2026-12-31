# Research Note — Phase 4 Phone Ecosystem

**Owners:** Mira (implementation/audit); Avi (independent design/review)  
**Date:** 31 December 2026  
**Main baseline:** `7119342548be09d9b5493bf0a4447f68628e692f`  
**Status:** Research pass complete; Phase 4 acceptance remains in progress. This note does not declare the phase complete.

## 1. Task and acceptance gap

Phase 4 requires a current-main audit of the phone ecosystem before any new implementation. The acceptance areas are message threads/replies/read state, call history, calendar/reminders, notification routing, invitation-to-event-to-journal continuity, offline/save-slot consistency and truthful controls.

Initial source review finds substantial existing coverage. No replacement phone screen or new calling feature is justified by the evidence gathered so far. Mira must complete the six-point acceptance matrix and confirm exact-main verification before closing the phase.

## 2. Existing project evidence inspected

- `tests/phone-outbox.test.mjs`: group/private composers, stable IDs, player comments linked to source posts, save restoration and the intentional absence of fabricated NPC replies/unread counts for player-authored posts.
- `tests/phone-calls.test.mjs` and `tests/video-calls.test.mjs`: family call history, navigation/read state, invitation gating and clearly illustrated/authored interactions rather than live audio/video.
- `tests/phone-reminders.test.mjs`: reminder create/edit/complete/reopen/delete, date/period validation, due behaviour, save retention and calendar/notification wiring.
- `tests/objectives-ui.test.mjs` and `tests/objectives.test.mjs`: Ananya invitation → accept/decline → My Plans → calendar → destination/activity → journal completion, plus lifecycle and persistence.
- `tests/phone-notification-badges.test.mjs`, `tests/phone-contacts.test.mjs` and `tests/phone-computer-cross-system.test.mjs`: state-derived indicators, exact-item routing, read state, handoffs, save restoration, landscape scrolling, reduced-motion and world-clock consistency.
- `docs/DEVELOPMENT-ROADMAP.md` and `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`: existing phone scope includes group/private threads, authored reply choices, feed/reactions, contacts, notifications, calendar/reminders, camera/gallery memories, family call history and exact-item routing.

The automated tests combine functional tests of pure state modules with source-wiring assertions. That is useful regression coverage, but it is not equivalent to a browser or physical-device interaction test. The later Test APK stage remains responsible for real Android touch/lifecycle acceptance; no device test is claimed here.

Existing design boundary: no fabricated NPC replies; no live video/audio call claim; no call audio before Phase 8. The current-week calendar view with an all-date reminder list is a possible Refining & Enhancing item, not an automatic Phase 4 blocker.

## 3. Official technical references

| Reference | What it demonstrates | Project application |
|---|---|---|
| [Ren'Py screens](https://www.renpy.org/doc/html/screens.html) | Reusable UI screens and actions; visual story layers can remain distinct from interaction UI. | Keep phone presentation separate from canonical state transitions and shared world logic. |
| [Ren'Py save/load/rollback](https://www.renpy.org/doc/html/save_load_rollback.html) | Runtime state, shown screens/displayables and playback state interact with save/load/rollback boundaries. | Phone actions and UI state must restore consistently with the active save slot. |
| [Ren'Py persistent data](https://www.renpy.org/doc/html/persistent.html) | Cross-run persistent unlocks are separate from a particular playthrough's save position. | Future CG/replay unlocks may need a deliberately separate profile-level store; do not leak campaign progress between slots. |
| [Ren'Py gallery and replay](https://www.renpy.org/doc/html/rooms.html) | Explicit conditions unlock images; gallery/replay can be exposed as a separate extras surface. | Later scene gallery/replay should use explicit earned unlocks and must not mutate the live campaign. |
| [Ren'Py audio](https://www.renpy.org/doc/html/audio.html) | Separate channels/mixers, queue/fade behaviour and independent volume controls. | Phase 8 should keep ambience/music/SFX/voice separable, independently controllable and lifecycle-safe. |
| [Monogatari](https://github.com/Monogatari/Monogatari) | MIT-licensed TypeScript/browser VN engine; its public project documentation describes responsive web/mobile delivery, offline/PWA support, save/load, rollback, history, auto/skip and media handling. | Strong web-native reference for reader conveniences and asset lifecycle. No engine migration is justified. |
| [Galgame Web Engine](https://github.com/bettercallcaleb/galgame-web-engine) | MIT-licensed static browser VN; inspected `docs/ARCHITECTURE.md`, `docs/STORY_SCHEMA.md`, `js/engine-state2.js`, `js/engine-story.js` and `js/engine-ui.js`. It separates HTML/CSS presentation, JSON story data and JavaScript runtime state; uses explicit node/variable state, history/rollback, gallery unlocks and separate BGM/SFX controls. | Reuse the principles of explicit state and presentation/runtime separation. Do not copy its simple localStorage model or replace our multi-slot, versioned save system. |
| [Stories Engine](https://github.com/AlexisVedrenne/storie-engine) | MIT-licensed simulated-smartphone narrative editor; README describes Quasar/Vue 3 + Pinia, Electron editor, browser SPA mode and a separately vendored game shell for Android export. Bundled default assets have separate attribution terms. | Useful example of separating authoring tools from shipped runtime. Its architecture is larger and different; study, do not port wholesale. |
| [Ink](https://github.com/inkle/ink) | MIT-licensed interactive narrative language with a JavaScript runtime option. | Possible future fit if data-driven branching complexity becomes a measured maintenance problem; not an automatic dependency. |
| [Monogatari project](https://monogatari.io/) | Browser-first VN engine with choices, music, save/rollback, history, localisation and text effects. | Confirms that reader controls and localization are core VN infrastructure; retain current implementation unless a task proves a concrete gap. |

Additional public projects were inspected as design references:
- [campanellaaa/renpy_phone](https://github.com/campanellaaa/renpy_phone) reuses Ren'Py's NVL dialogue/history structure for phone chat. Its README says the code may be used freely, but no standard LICENSE file was visible in the repository listing during this pass; do not copy code until terms are rechecked.
- [shawna-p/mysterious-messenger](https://github.com/shawna-p/mysterious-messenger) demonstrates a phone-centred messenger VN with calls, texts, chatrooms and email. Its reuse licence was not verified; reference only.
- [PocketLife](https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy) is a commercial source-code product whose public feature list includes messages, feed, calls, contacts, gallery, notifications and story effects. It is not open-source; do not copy proprietary code, visuals or assets.
- [Pixi'VN](https://pixi-vn.com/) is a modular web VN reference with Ink, TypeScript and JSON story options. Its exact licence and production maturity were not established in this pass; reference only until verified.

## 4. Adult-VN design and developer references

These sources are public-facing game descriptions or developer commentary, not access to proprietary game code:

- [Jury AVN — Game Mechanics](https://www.jury-avn.com/game-mechanics): the developer describes layered decisions and prior relationship progression changing later scene/interaction variation. The developer also describes the cost of multiplying rendered variants. Lesson: let prior choices matter, but reserve expensive permutations for scenes where they add real character or narrative value.
- [Bound by Night — developer note](https://boundbynight.itch.io/bbn-vn/devlog/226444/bts-sex-and-violence-in-bound-by-night): the developer discusses setting clear boundaries and treating consent/power dynamics as part of character relationships. Lesson: communicate content boundaries honestly and make intimate scenes character-led rather than detached rewards.
- [Amai Works — Choices Part 2: Exploration](https://amai-works.itch.io/complex-relations/devlog/210011/choices-part-2-exploration): the developer discusses player agency, exploration and the frustration caused by obtuse choices or tedious reward-gated content. Lesson: make choices understandable and consequential, and make optional exploration worthwhile on its own.
- [Love vs Lust feature overview](https://www.macgaming.com/news/love-vs-lust-the-story-of-a-gigolo-on-mac): secondary coverage describes a phone, journal, replay theatre and gallery/unlock features. Treat this as a player-facing feature observation, not proof of internal architecture.

## 5. Findings — adopt / adapt / reject

### Adopt
- Keep player-authored messages distinct from authored NPC communication. Do not invent social responses to make the phone appear busy.
- Treat message/read state, calls, reminders, plans, calendar entries and journal outcomes as explicit state transitions with stable identifiers and save restoration.
- Preserve truthful labels for illustrated calls; do not imply real-time voice/video functionality.
- Keep notification badges derived from underlying unread/due state rather than separately mutable counters.
- Test the phone in landscape/touch, offline and after save-slot restoration.

### Adapt
- Use diegetic phone interactions to make the world feel inhabited, but ground them in established NPC knowledge, schedules and authored communication.
- Consider richer calendar browsing later only if it improves access to existing reminders/plans without duplicating the all-date reminder list.
- Apply VN replay/gallery patterns later to appropriate authored scenes and adult-only CG unlocks, with explicit unlock state, spoiler-safe presentation and no mutation of the active campaign.
- If future route variation uses relationship history, favour a few meaningful scene variants over multiplying every pose/animation combination. Keep render/asset production cost visible.

### Reject
- No fake NPC chat feed or fabricated replies.
- No live video/voice call feature or call audio in Phase 4.
- No duplicated reminder/calendar/objective engine.
- No arbitrary affection threshold that implies consent or grants intimate access.
- No extra romance routes or sexual framing for Isha/Tara.
- No new framework or VN engine migration.

## 6. Relationship and adult-scene design implications

For future Avi-authored adult relationship work, preserve the current master-plan scope and character canon. Relationship progress, familiarity, trust, knowledge, route commitment, explicit scene opt-in, scene completion and gallery unlocks are different concepts; do not collapse them into one affection score.

Each intimate scene must be limited to clearly adult characters, character-led, separately and explicitly opted into, and include a genuine stop/defer path. Consent is specific to the scene and cannot be inferred from affection, prior intimacy, gifts, money, leverage or a route flag. Give the scene meaningful emotional context and aftermath; keep friendship paths complete and worthwhile. Do not sexualise minors or put minors in adult situations. This is a design/continuity guardrail, not authorization to add new story content now.

## 7. Recommended Phase 4 verification

Mira's six acceptance bullets remain controlling. In addition, verify:
- Every visible phone action has a real outcome or a clear unavailable state.
- No app badge becomes stale after opening, reading or completing the source item.
- Reminder edits and objective transitions remain correct after load, slot switch and day/period advancement.
- Invitation lifecycle cannot be completed twice or resurrected after decline/expiry.
- Player-authored outbox records never generate invented NPC replies.
- All phone apps remain usable at target landscape/touch dimensions and offline.

## 8. Research conclusion

The current phone foundation already follows several strong VN and mobile-game practices: explicit state, stable IDs, derived badges, journal-linked history, persistent reminders/objectives and cross-system handoffs. The next step is evidence-led acceptance, not another feature invented from reference games.

No new implementation is authorized by this research note alone. If the acceptance matrix passes, Mira should document no-code Phase 4 acceptance and proceed to Phase 5. If a criterion fails, implement only the smallest vertical slice that closes that proven gap, with its own task-specific research note if the gap materially changes scope.
