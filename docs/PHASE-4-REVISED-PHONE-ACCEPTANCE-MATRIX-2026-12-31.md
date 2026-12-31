# Phase 4 Phone Ecosystem — Revised Acceptance Matrix

**Updated:** 31 December 2026  
**Integrated runtime baseline:** `297c8a6630b22c3c90ef4d7ebb6e86a0d21534bb`  
**Controlling references:** `docs/POST-STORY-DEVELOPMENT-PLAN.md`, `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`, `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`.

This matrix distinguishes integrated features, verified evidence and remaining product gaps. A passing PR workflow is not evidence that an unmerged feature is present in the game. Browser emulation is not physical-device acceptance.

## 1. Current implementation and remaining gap

| Area | Integrated on main | Remaining player-facing gap |
|---|---|---|
| Private messaging | Meera C2-47 and Ananya C2-46 authored continuations; existing family check-ins; Arjun's existing family-call response; save-backed read state, delayed Meera reply windows and exact Alerts routing. | Legacy arbitrary-text composer remains a local note/comment. It is not delivered to an NPC and does not create a semantic reply. Do not blur local notes, sent messages, delivered messages and NPC responses. |
| Neighbourhood social feed | Eight authored resident posts with knowledge-gated comments/reply chains, persistent publication/read/like state; text-only profiles for the eight existing identities; author/profile navigation; player-authored save-local updates capped at 20 posts and 240 characters, with deletion. | This is a bounded offline social feature, not an unrestricted social network. Player posts are not delivered to residents and create no NPC replies or relationship effects. No follow graph or invented NPC response is present. Shared computer/social state is future work. |
| Calls and video calls | #457 outgoing and #458 existing C2-72 incoming family-call flows for the four existing contacts; connected/answer/decline/end/resume states and journal-derived history. | Calls remain authored story interactions, not live voice connections. Video calls remain invitation-gated illustrated scenes, not live camera/microphone AV. |
| Plans and calendar | Typed objective lifecycle; Ananya's Saturday lane-clean-up invitation; My Plans accept/decline and status projection; phone calendar's weekly resident/place rhythm, scheduled plans and reminders; personal reminder CRUD/due alerts; exact plan notification routing. | Only one authored invitation exists. Do not invent filler events or a duplicate event engine. New invitations, NPC social replies or new schedule content require Candy's creative approval. |
| Alerts and persistence | Badges/alerts derive from underlying unread/due state; exact target routing; save-slot-backed messaging, calls, feed and reminder state. | Run combined integration acceptance for save-slot switching, offline restart, clock advancement, interruptions/resume and notification deep-links across the full phone. |
| Camera, Gallery and Shared | Camera stores an illustrated scene/place memory; Gallery displays saved moments; Shared transfers bounded notes/documents between phone and computer within the active save. | Camera does not access the device camera; Shared is not cloud/external delivery. Keep these limits explicit and verify the actual user-facing flow. |

## 2. Exact verification record

- **Integrated runtime baseline:** `297c8a6630b22c3c90ef4d7ebb6e86a0d21534bb`.
- **PR #458 — existing C2-72 incoming Appa call:** exact-head Verify #52999164388 passed 1,212/1,212 automated tests and 40/40 desktop/narrow browser tests; post-merge Main Verify #52999644097 and Pages deploy #52999644192 passed.
- **PR #461 — profile test loader:** exact-head Verify #53002092081 passed 1,215/1,215 automated tests and 40/40 browser tests; post-merge Main Verify #53002730111 and Pages deploy #53002730104 passed.
- **PR #460 — social profiles and player feed:** exact-head Verify #53004180033 passed 1,219/1,219 automated tests and 42/42 desktop/narrow browser tests; post-merge Main Verify #53004694652 and Pages deploy #53004694689 passed.
- **PR #462 — calendar/camera acceptance:** merged as `297c8a6630b22c3c90ef4d7ebb6e86a0d21534bb`. Exact-head Verify #53005882043 passed 1,219/1,219 automated tests and 46/46 desktop/narrow browser tests; post-merge Main Verify #53006451825 and Pages deploy #53006451856 passed.
- The outgoing-call slice #457 and Meera messaging slice #454 are integrated; their exact-head and post-merge verification records remain on their PRs.
- The current combined Verify covers the integrated call, messaging, social, reminder, calendar, Camera/Gallery and local handoff test suites. It does not claim physical Android WebView or offline browser-reload acceptance.

## 3. Integrated acceptance criteria

A phone area passes only when the player can enter, perform a meaningful action, receive a coherent result and leave; the action respects existing story/world knowledge and schedule; meaningful state persists in the active save slot; Alerts route to the exact source item; and the UI describes its limits honestly.

### Messaging and social

- Preserve authored character context and existing knowledge gates.
- Keep Meera's delayed C2-47 responses deterministic, schedule-aware, save-slot-safe and recoverable after closing/reopening the phone.
- Keep player free-text notes/comments distinct from authored NPC conversation.
- Player social posts remain local to the save. No NPC delivery/replies, follower graph or relationship effects are implied.
- Do not add characters, social relationships, new replies or ongoing social content without approved authored content.

### Calls

- Existing family call states must survive interruption/reload without duplicating outcomes or history.
- Incoming C2-72 uses the existing authored story event, Thursday-evening window and missed outcome.
- Never imply live device AV or call audio.

### Plans and utilities

- Preserve the canonical invitation → decision → My Plans/calendar → scheduled activity → journal/memory chain.
- Calendar is a projection of the canonical objective, reminder and resident-schedule state; it is not a second event database.
- Personal reminders remain separate from NPC-authored commitments.
- Camera stores an illustrated scene memory and does not access device camera permissions. Gallery displays saved moments. Shared transfers documents/notes only within the active save.

## 4. Remaining sequence and constraints

1. Complete the current calendar/camera browser acceptance branch and verify exact Alerts routing plus Camera/Gallery behaviour.
2. Run combined save-slot, offline-restart, notification, interruption/resume and desktop/narrow-browser regression on integrated main.
3. Decide whether the single authored invitation is sufficient for Phase 4's calendar/content requirement. Research confirms the existing objective/reminder architecture is correct; adding more invitations, events or NPC social replies is a creative-content decision and requires Candy's explicit approval. Do not fabricate filler.
4. Keep Phase 5 computer/games queued until combined Phase 4 acceptance passes.

**Unchanged constraints:** asset-upload hold remains active; no artwork inspection/generation/integration; no audio before Phase 8; no Xexy runtime/media without approved assets; no new story chapter or unapproved character/route/event; no Android packaging/device acceptance before the final delivery phase. Human timed playthrough and separate Kannada-fluency review remain waived, but are not claimed as performed.

## 5. Ownership and handoff

Avi owns research, implementation, review and routine coordination. Candy retains approval for consequential creative decisions. Do not require Candy to relay routine instructions between assistants.

After each meaningful task, refresh `docs/CHATGPT-HANDOFF.md` with the exact main SHA, branch/PR/head, files, verification evidence, merged-versus-unmerged status and the next action.
