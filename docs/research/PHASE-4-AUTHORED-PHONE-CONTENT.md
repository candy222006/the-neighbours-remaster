# Research Brief — Phase 4 Authored Phone Content and Contextual Messaging

**Owner:** Avi (authored content/design); Mira (technical contract and implementation)  
**Date:** 31 December 2026  
**Baseline:** `481322f303010060792f3b3976bda799692d2ee2`  
**Status:** Research complete; content pack is a candidate authored deliverable. This is not runtime implementation or Phase 4 acceptance.

## 1. Task boundary

Prepare authored material that can support meaningful phone messaging and a social feed without writing Mira-owned runtime code. The current implementation stores player-written messages in a save-backed outbox; that is not NPC delivery. The feed contains three authored posts with likes and local comments; that is not yet a full social loop. The current product-value audit remains authoritative.

This brief covers content structure and narrative behaviour only. It does not authorize new story chapters, major choice moments, characters, jobs, schedules, artwork, audio, live calling or Android work.

## 2. Research inspected

### Stories Engine — open-source simulated-phone VN
- Repository: https://github.com/AlexisVedrenne/storie-engine
- Licence: **MIT**, verified from the repository's LICENSE link and README.
- Inspected: README and `docs/architecture.md` (including the timeline engine, project data layout, state stores, event/effect system and save behaviour).
- Findings: story content is kept as project data (chapters, contacts, threads and seeded messages/DMs/posts); the runtime interprets typed timeline entries; story state is separate from phone navigation/UI state; conditions/effects and event triggers are explicit; transient typing/notification/UI state is distinguished from persisted campaign state.
- Application: author content as data with stable IDs, explicit conditions and deliberate effects. Keep the phone's visible UI separate from canonical world/story state.
- Reject: its Quasar/Vue/Pinia/Electron architecture is much larger and different from our Vite/TypeScript app. No migration or code/assets copied. Bundled assets have separate licence/attribution terms and are not used.

### Phone Narrative Game — data-driven phone narrative
- Repository: https://github.com/luannsr12/phone-narrative-game
- Licence: GitHub identifies the repository's licence as **MIT**; verify the exact LICENSE text again before any code reuse.
- Inspected: README, project layout and story-editor/export workflow.
- Findings: the narrative is authored in a central story JSON; screens are described as holding no story logic; a pure story engine interprets data; state/persistence is separate from screens; the editor validates references before export.
- Application: keep authored messages/posts in a clear content layer and validate every author, recipient, branch and reference before runtime integration.
- Reject: it uses React Native/Expo and its own save/version model. Do not port its architecture or replace our versioned multi-slot save contract.

### Existing project-specific research retained
- `docs/research/PHASE-4-PHONE-ECOSYSTEM.md` already records source inspection of Monogatari (MIT), Galgame Web Engine (MIT), Stories Engine (MIT), and the Ren'Py phone reference. Its 31 December supplementary section covers persistent vs per-run state, replay/gallery separation, authored communication and adult-VN design references.
- `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md` is the mandatory process source. This brief supplements rather than replaces it.

### Additional narrative-design references
- Emily Short, “Conversation”: https://emshort.blog/how-to-play/writing-if/my-articles/conversation/ — contrasts strict branching dialogue trees with scene-based exchanges and explains the challenge of combining player freedom with context. Application: bounded, authored intent choices with world-aware responses; avoid pretending arbitrary free text is understood.
- Stories Engine public release description: https://hexavoid.itch.io/stories-engine/devlog/1641223/introducing-stories-engine — describes texts, DMs, social feed, calls, photos and journal as distinct narrative surfaces in one phone.
- PocketLife feature overview: https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy — commercial product, **not open source**. Used only to observe the feature combination (branching messages, feed, calls, contacts, notifications, gallery and story effects); no code, visuals or assets may be copied.
- PhantasyPhone: https://github.com/NConley9/PhantasyPhone — public JavaScript phone-message game with character-specific storylines, in-game clock, notification and delayed-reply patterns. No reuse licence was verified in the repository view; reference only, no copying.

## 3. What the research changes in our design

1. **One canonical world/story state.** A message, post, reaction, call or notification must be a view/action over the same save-slot-backed state, not a parallel social simulation.
2. **Authored response, not fake intelligence.** Free text can be stored and delivered to the selected recipient, but the game must not pretend it semantically understands arbitrary prose. A response is valid only when it matches an authored intent/topic and current context. Otherwise show delivered/pending/unavailable honestly.
3. **Intent is explicit.** Prefer a small, context-specific set of authored reply intents (e.g. checking in, following up on a known event, asking about an existing plan) over keyword guessing or fabricated generic replies. The player's own text remains visible in the thread.
4. **Schedule-aware, not real-time theatre.** Replies can be queued until an authored availability window or later in-game period. Do not use fake wall-clock timers or typing indicators that imply real NPC activity while the game is closed.
5. **Social content has continuity.** Posts have an author, stable identity, in-game timestamp/availability, visibility conditions, comments/replies and explicit interaction outcomes. Feed order and notifications derive from those records.
6. **Do not multiply branches needlessly.** Use a small number of meaningful response variants and recombine where outcomes converge. A reply should not create a new major story choice or arbitrary relationship stat change.
7. **Presentation is not content.** No image attachment is required for the first content slice; keep it text-only while the asset-upload hold is active.

## 4. Technology and content-contract decisions

| Option | Decision | Reason |
|---|---|---|
| Existing TypeScript modules + save-backed flags/state | **Adopt** | Fits current app, offline behaviour and save-slot contract; no dependency. |
| Authored, typed content records with stable IDs, explicit eligibility and effects | **Adopt** | Makes message/post provenance, branching and validation inspectable. |
| Small authored intent/reply mapping for free-text messages | **Adapt** | Preserves free text without claiming unrestricted natural-language understanding. |
| Delayed response queue tied to in-game day/period and character availability | **Adapt** | Believable without fake real-time timers or background services. |
| Separate social-feed state shared by phone and future computer site | **Adopt as a design constraint** | One source of truth; Phase 5 computer UI waits until Phase 4 acceptance. |
| Stories Engine/Phone Narrative Game runtime or UI | **Reject for adoption** | Different stacks and save models; study principles only. |
| PocketLife code/assets | **Reject** | Commercial/proprietary, not open source. |
| PhantasyPhone code/assets | **Reject** | No verified reuse licence. |
| New framework, LLM/network dependency, remote backend | **Reject for this phase** | Offline-first game; adds cost, complexity and unverifiable behaviour. |

## 5. Authored content acceptance

- Every item uses an existing canonical character and respects their established voice, knowledge, work and boundaries.
- No resident knows something they have not seen/heard in the integrated story or earned through a prior message.
- No new major choice, chapter beat, job, schedule, location or relationship route is created.
- Character posts are not generic exposition dumps; each should sound like something that person would choose to share.
- Comments should create a small social exchange, not a scripted roll-call of the whole cast.
- Private replies must be conditional on the relevant prior event/relationship context and may remain pending or unavailable.
- No minor is used as a social-media account or placed in adult framing.
- No artwork, image, audio or video asset is required or sourced.

## 6. Implementation handoff to Mira

Mira owns the runtime schema, UI, persistence, delivery queue, schedule integration, notifications and tests. Before implementation, she should:
1. Confirm the actual current-main social-feed data and existing IDs/flags; do not duplicate or overwrite existing posts.
2. Propose the smallest schema that can represent authored posts/comments/replies and context-gated message response nodes.
3. Specify how a typed intent is associated with a free-text message without pretending to parse arbitrary prose.
4. Keep all state in the active save slot and verify slot switching/restoration, malformed-data handling and bounded history.
5. Add pure state tests and real browser interaction coverage; source-wiring assertions alone do not prove the player loop.
6. Link this brief and the core Phase 4 research note in the implementation PR.

Avi will provide/maintain the authored content and narrative consequence contract. No implementation should hardcode sample prose from this document before the actual content contract is agreed in PR #257.

## 7. Sources

- Stories Engine repository/README and MIT licence: https://github.com/AlexisVedrenne/storie-engine
- Stories Engine architecture source: https://github.com/AlexisVedrenne/storie-engine/blob/master/docs/architecture.md
- Phone Narrative Game repository/README: https://github.com/luannsr12/phone-narrative-game
- Emily Short, Conversation: https://emshort.blog/how-to-play/writing-if/my-articles/conversation/
- Stories Engine introduction: https://hexavoid.itch.io/stories-engine/devlog/1641223/introducing-stories-engine
- PocketLife commercial feature overview: https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy
- PhantasyPhone public reference: https://github.com/NConley9/PhantasyPhone
- Project research protocol: ../RESEARCH-LED-DEVELOPMENT-PROTOCOL.md
- Project Phase 4 research: PHASE-4-PHONE-ECOSYSTEM.md
