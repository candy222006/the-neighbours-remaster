# Research Brief — Phase 4 Meera Contextual Messaging Slice

**Owner:** Mira (runtime, state, UI, persistence and tests); Avi (authored words and narrative consequences)  
**Date:** 31 December 2026  
**Current-main baseline:** `0d111152adc9c81916c161cb571be33c660cd2ec`  
**Implementation branch:** `mira/phase4-meera-contextual-messaging-2026-12-31`  
**Status:** Task-specific research complete; first bounded implementation slice.

## 1. Player-facing problem and scope

The current Private app shows one authored prompt and fixed reply choices for Meera. The free-text composer stores a local outbox entry only: it is not delivered into Meera's simulation, does not produce an authored reply, and explicitly promises no response. This is truthful but does not yet provide a meaningful two-way messaging loop.

The first vertical slice is one context-gated Meera follow-up tied to the already-integrated C2-47 photography/consent scene. The player receives a character-authored message, chooses one of two explicit authored response intents, and receives Meera's corresponding follow-up. The interaction is persisted in the active save slot, is offline, and creates no relationship/stat/journal effect. It is not natural-language understanding and does not turn arbitrary free text into a fabricated NPC response.

**Acceptance**
- The message appears only when Meera is known and C2-47 was actually completed with its shared consent-respected outcome.
- A missed C2-47 scene does not unlock it.
- The player can choose one of the two authored intents exactly once.
- The chosen player response and Meera's authored follow-up remain visible after save restoration.
- The Private app unread indicator and Alerts route derive from the same eligibility/read state and target this exact conversation.
- No new character, story scene, schedule, location, relationship effect, audio, image or dependency is introduced.
- Pure state tests and real Chromium browser interactions cover the loop; the mobile project emulates the Realme P4 Pro logical viewport at 360×787 CSS px with 3× scale and touch input. This is viewport emulation, not a physical-device test.

## 2. Current implementation inspected

- `src/main.ts`: `phoneThreads` uses stable thread IDs `ananya`, `meera`, `devika`; Meera's existing thread is unlocked by `met-meera`. `renderPrivatePhoneThreads()` currently renders one prompt and fixed replies. `appendPlayerPhoneComposer()` stores arbitrary text through the outbox but does not route it to NPC logic. Notification badges and Alerts are derived in `getPhoneAppIndicatorCounts()` and `renderPhoneNotifications()`.
- `src/world/phone-outbox.ts`: bounded 100-entry, save-flag-backed player outbox. It deliberately has no response semantics.
- `src/story/arcs/meera.ts`: C2-47 is `c2-47-meera-photo-consent`, completion flag `c2-47-complete`; all four attended choices set `c2-47-consent-respected`. The four mutually exclusive outcome flags are `c2-47-private-folder`, `c2-47-crop-review`, `c2-47-ask-if-natural`, and `c2-47-hold-unpublished`. The missed-scene path sets `c2-47-missed` and does not set the shared attended consent flag.
- `tests/phone-outbox.test.mjs`: proves current player messages remain local outbox entries and no automatic NPC reply is created.
- `tests/chapter-two-meera-photo-essay.test.mjs`: verifies the C2-47 completion contract and all four distinct consent outcomes.
- `tests/save-slots.test.mjs` and the `restoreSave()` retention path in `src/main.ts`: existing versioned multi-slot persistence and explicit retained-flag handling. New conversation state must follow this contract, not global localStorage.

## 3. Authored content mapping (PR #437 candidate pack)

The first slice uses only Avi's supplied `DM-MEERA-C2-47` candidate:
- Recipient/contact/thread ID: `meera` (existing Private thread and contact).
- Canonical character ID: `meera`.
- Required flags: `met-meera`, `c2-47-complete`, `c2-47-consent-respected`, plus exactly one recorded outcome from `c2-47-private-folder`, `c2-47-crop-review`, `c2-47-ask-if-natural`, or `c2-47-hold-unpublished`.
- Outcome safety: the common `c2-47-consent-respected` flag is set by each of the four attended choices; `c2-47-missed` does not satisfy it. No single outcome is assumed, and no missed scene is treated as knowledge.
- Response intents: `reassure` and `support-time` (technical stable IDs for Avi's two exact supplied labels); both lead to Avi's single supplied follow-up.
- `DM-ANANYA-C2-46` maps to canonical/contact/thread `ananya`; require `met-ananya` and `c2-46-complete` (the existing client-room follow-up completion). No separate outcome flag is needed for the authored callback.
- `DM-ROHAN-C2-58` maps to canonical character `rohan-nayak`; no current Private contact/thread exists, so do not invent one as part of this slice. Require `met-rohan`, `c2-58-complete`, and one of the exact sent outcomes `r2-invite-one-game`, `r2-invite-delegate`, or `r2-invite-open-time`. Exclude `r2-invite-unsent`, because Avi's candidate message explicitly says the invitation was sent.
- Effects: no relationship/stat changes; no new journal or social-memory entry. Conversation state and the player's chosen response are local to the active save slot.

Candidate mapping for later authored pack items (not included in this first code slice). Proposed IDs below are new and distinct from the current `ananya-plants`, `meera-light`, and `devika-notice` records:
- POST-MEERA-01 → canonical/current contact `meera`, proposed post ID `meera-rain-line-01`; require `met-meera` + `c2-47-complete` + `c2-47-consent-respected`. Do not attach an image. The Ananya comment and Meera's reply must be gated on `met-ananya` so an unknown commenter is not surfaced as known.
- POST-ANANYA-01 → canonical/current contact `ananya`, proposed post ID `ananya-room-principle-01`; require `met-ananya`. Devika's comment/reply is gated on `returned-devika-folder`.
- POST-DEVIKA-01 → canonical/current contact `devika`, proposed post ID `devika-plain-language-01`; require `returned-devika-folder`. Isha's comment/reply is gated on `met-isha` + `c2-60-complete`.
- POST-KAVITHA-01 → canonical resident `kavitha-nayak`, proposed post ID `kavitha-field-note-01`; require `c2-45-complete` and the existing `kavitha-nayak` acquaintance record (C2-45's first-meeting handling); never invent `met-kavitha-nayak`. Sandeep's comment/reply is gated on `c2-81-complete`.
- POST-SANDEEP-01 → canonical resident `sandeep-nayak`, proposed post ID `sandeep-rain-route-01`; require `c2-81-complete` for the existing delivery-window/work context. Kavitha's comment/reply is gated on `c2-45-complete` and the `kavitha-nayak` acquaintance record.
- POST-TARA-01 → canonical resident `tara-nayak`, proposed post ID `tara-rehearsal-note-01`; require `met-tara` + `c2-48-complete` so the actual rehearsal context has occurred. Rohan's comment/reply is gated on `met-rohan` + `c2-26-complete`. Character Bible age is 18; friendship-only canon.
- POST-ROHAN-01 → canonical resident `rohan-nayak`, proposed post ID `rohan-game-night-01`; require `met-rohan` + `c2-26-complete` so the hosting/game-night context has actually occurred. Tara's comment/reply is gated on `met-tara` + `c2-48-complete`.
- POST-ISHA-01 → canonical resident `isha-shetty`, proposed post ID `isha-layout-note-01`; require `met-isha` + `c2-60-complete` (the existing Isha coursework/design-exercise event). Devika's comment/reply is gated on `returned-devika-folder`. Character Bible age is 19; friendship-only canon.
- Comment visibility must be independently gated on the commenter's established identity/knowledge, not merely the post author's eligibility. An author's reply must not appear if the initiating comment is still hidden. No candidate creates a new phone contact or private thread for the non-contact residents.

Private-message callback mapping:
- `DM-MEERA-C2-47` → existing contact/thread `meera`; require `met-meera` + `c2-47-complete` + `c2-47-consent-respected`. All four attended C2-47 outcomes set the common consent-respected flag; the missed path does not.
- `DM-ANANYA-C2-46` → existing contact/thread `ananya`; require `met-ananya` + `c2-46-complete`, the existing C2-46 client-room follow-up. The scene has no separate mutually exclusive outcome flag.
- `DM-ROHAN-C2-58` → canonical resident `rohan-nayak`; no current Private contact/thread exists, so do not invent one in the Meera slice. Require `met-rohan` + `c2-58-complete` + one of the exact sent outcomes `r2-invite-one-game`, `r2-invite-delegate`, or `r2-invite-open-time`. Exclude `r2-invite-unsent`, because the authored message explicitly says he sent the invitation.
All candidate prose remains Avi-owned.
## 4. Phase 4 matrix update — Xexy phone platform

Avi's merged Xexy product brief adds a separate Phase 4 phone requirement. This is recorded in the acceptance matrix now, but it is **not** part of the Meera messaging code slice.

| Surface | Current state | Required player-facing outcome | Current decision |
|---|---|---|---|
| Xexy on phone | No Xexy app, real catalogue, or approved local media set exists in the runtime. | Clearly labelled 18+ entry; curated catalogue/search/filter; detail pages; actual approved local image/video viewing; favourites/save-for-later/private lists; bounded history and resume; private-mode and clear-history controls; active-slot persistence. | Do not ship a hollow shell, fake catalogue cards, fake streaming, or placeholder player. Asset-upload hold prevents a meaningful media loop today. The first phone slice is blocked on Candy lifting the hold and approving a real local content set. |
| Xexy on computer | Existing computer is a thinner app/static-site surface; no Xexy player exists. | Wider presentation using the exact same catalogue manifest and player-state helpers as the phone. | Phase 5 runtime only; remains queued until Phase 4 is accepted. Shared contract may be designed now, but no computer runtime code. |

**Shared data/state contract proposed by Avi's merged brief**
- One typed local catalogue manifest with stable item IDs, metadata, local asset references, and media dimensions/duration where relevant. No scraping, arbitrary URLs, remote server, creator uploads, or user-generated content.
- One versioned, active-save-slot state resolver for favourites, saved-for-later, private lists, view history, playback position/resume, private mode, and clear-history. Phone and computer presentation components consume the same helpers; they must not fork state.
- Suggested future module boundary: `src/world/xexy-catalogue.ts` for approved manifest data and `src/world/xexy-state.ts` for bounded state transitions/retention. These are proposed names only; no files are created in this slice.
- Keep Xexy state under its own `xexy-state:v1:` prefix and active slot. Never put viewing history in general Alerts, journal, public social feed, shared documents, unrelated phone badges, global localStorage, or debug logs.
- Use a clear adult-content gate without collecting identity documents, biometrics, or real-world identity data. Only fictional, unambiguously adult participants; no minors, family members, Isha, Tara, or Kabir; no real-person likenesses. Existing romance characters only in their own earned, opt-in route and approved assets.
- No image/video/audio sourcing, generation, review, or integration while the asset hold is active. Audio remains Phase 8.

**Shared-file and integration conflicts identified before implementation**
- `src/main.ts` is the phone app registry, tab renderer, badge/Alerts router, and `restoreSave()` integration point. PR #438 currently changes this file for the Meera thread, unread count, exact-item routing, and save-flag retention. Xexy must not edit the same integration points concurrently; add its phone entry and state-retention call only after PR #438 is reviewed/merged.
- `src/style.css` owns shared phone modal/tab/responsive styles. PR #438 adds a scoped `.phone-authored-conversation` block. Future Xexy styles should use an isolated `.xexy-*` namespace and be integrated after the messaging slice.
- `package.json` and `.github/workflows/verify.yml` now provide the shared Playwright browser-test command/job. Xexy should reuse this test infrastructure rather than adding a second browser dependency or workflow.
- The save-restore chain is already long and order-sensitive. Xexy must add a dedicated `retainXexyStateFlags` helper after the Meera integration is stable; it must not reuse `phone-conversation:v1:` flags or weaken existing multi-slot isolation.
- The Meera slice remains first because it has an existing authored content candidate and no asset dependency. Xexy becomes a separate phone vertical slice only after real media content is approved and available. No Xexy runtime implementation is included here.

## 5. Genre and open-source research

### Visual-novel and conversation design
- Avi's merged `docs/research/PHASE-4-PHONE-ECOSYSTEM.md` documents inspected Monogatari and Galgame Web Engine source, official Ren'Py persistence/rollback/gallery docs, and mature-VN developer commentary.
- Avi's PR #437 research brief and authored-content pack are now merged to main as `0d111152adc9c81916c161cb571be33c660cd2ec`; they additionally inspected Stories Engine (MIT) and Phone Narrative Game (MIT). Both separate authored content/state from presentation; their framework/save architectures are not adopted.
- Emily Short's public article on conversation supports the design choice of bounded, authored response intent rather than pretending arbitrary free text has unrestricted semantic understanding: https://emshort.blog/how-to-play/writing-if/my-articles/conversation/
- Stories Engine describes messages, DMs, feed, calls, photos and journal as separate narrative surfaces sharing story state: https://hexavoid.itch.io/stories-engine/devlog/1641223/introducing-stories-engine

### Browser interaction test technology
- **Playwright Test 1.66.1 — adopt for CI browser interaction only.** Official docs describe Chromium/WebKit/Firefox support, real locator actions with actionability waits, web-first assertions and GitHub Actions setup. Package is Apache-2.0; use a pinned version and Chromium only for this initial focused suite. Sources: https://playwright.dev/docs/intro ; https://playwright.dev/docs/best-practices ; https://github.com/microsoft/playwright
- **WebdriverIO — reject for this slice.** MIT-licensed and capable of browser/mobile automation, but its WebDriver/BiDi/Appium breadth and setup are unnecessary for one browser-only desktop/mobile-viewport smoke suite. Source: https://webdriver.io/docs/why-webdriverio ; https://github.com/webdriverio/webdriverio
- **Source-string tests or DOM mocks alone — reject as sufficient UI evidence.** They cannot prove actual browser clicks, focus/visibility, route transitions or responsive layout.
- **No runtime dependency or engine migration.** Playwright is a test-only tool; it does not enter the shipped Vite bundle. The initial workflow can install a pinned Playwright version in CI without changing runtime dependencies.

## 6. Technology and state decisions

- Keep Vite + TypeScript + DOM/CSS + browser APIs + Anime.js.
- Keep the existing `state.flags` and active save-slot retention model; no save schema bump and no global storage.
- Add a small typed conversation resolver/state helper with stable conversation/intent IDs, eligibility gates and one-time response state.
- The UI renders authored content and explicit intent buttons. It does not infer intent from arbitrary typed prose.
- Derive unread state and exact-item notification routing from the same conversation definition and persisted read flag.
- Do not add relationship, journal or social-memory effects for this acknowledgement.
- Keep the authored text in a separate content data module so Avi's words remain distinguishable from Mira's technical state transitions.

## 7. Smallest implementation slice and verification

1. Add the typed Meera C2-47 conversation data and pure state resolver.
2. Integrate the conversation into the existing Meera Private thread, including unread badge/Alerts routing and save-slot retention.
3. Add pure tests for eligibility, missed-scene exclusion, one-time intent, malformed flags, retained state and slot isolation.
4. Add a Playwright Chromium test using the existing development-only F2 sandbox to seed only the three prerequisite flags; then use real browser clicks to open the phone, open Private, choose an intent and verify the outgoing response/follow-up. Also exercise a Realme P4 Pro-sized 360×787 CSS-pixel touch viewport for visible/tappable controls; do not describe this as testing a physical handset.
5. Run existing full Verify, production build and the browser workflow on the exact PR head. Report browser test evidence separately from physical-device testing.

## 8. Explicitly rejected/deferred

- No arbitrary NLP, LLM/network backend, real-time background delivery, fake typing indicator or invented response.
- No generic response to arbitrary free text.
- No new story beat or relationship/stat changes.
- No social-feed batch integration in this first slice; it follows after the message contract is proven.
- No calls, video, audio, artwork, Android packaging or physical-device test.
- No merge; Avi reviews and merges the exact PR head.

## 9. Sources
- Xexy research brief: `docs/research/XEXY-ADULT-CONTENT-PLATFORM.md` (merged to main as `7b30ae0a1b22973c3a86b0ac1e5c09bebf4759c8`)
- Research protocol: `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`
- Phone ecosystem research: `docs/research/PHASE-4-PHONE-ECOSYSTEM.md`
- Player-value audit: `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`
- Avi-authored content research: `docs/research/PHASE-4-AUTHORED-PHONE-CONTENT.md`
- Avi-authored content pack (PR #437, merged to main as `0d111152adc9c81916c161cb571be33c660cd2ec`): `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`
- Playwright: https://playwright.dev/docs/intro ; https://playwright.dev/docs/best-practices
- WebdriverIO: https://webdriver.io/docs/why-webdriverio
