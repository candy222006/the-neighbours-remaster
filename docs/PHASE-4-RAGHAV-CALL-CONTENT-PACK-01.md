# Phase 4 — Raghav Family-Call Content Pack 01

**Owner:** Avi — authored content  
**Technical owner:** Mira — runtime integration and verification  
**Date:** 31 December 2026  
**Baseline:** `735322070d19b088dcfb3859290da880a2223d1f`  
**Status:** One text-only candidate for an existing phone interaction. Not yet integrated into runtime.

## 1. Scope

This pack improves only the existing optional voice call with Raghav (Appa). It is designed to fit the current `PersonalActivityChoice` contract:

- existing activity: `family-call`
- existing choice label: `Call Appa — Raghav.`
- existing choice flag: `personal-call-raghav`
- existing Recent Calls title: `A call with Appa`

No new activity, content ID, flag, story event, family-arc stage, relationship effect, schedule, notification, character, asset or audio is introduced.

## 2. Candidate replacement

**Target:** the `response` value of the existing Raghav choice only.

**Current response (for replacement):**

> He asks how the grandparents are doing and whether the town is treating you well. The conversation moves from practical details to a small story about something that happened at home. He says to call again when you have time.

**Proposed response:**

> He asks how Ajja and Ajji are finding the house with you there every day, and whether the town is beginning to feel familiar. You tell him that the place is familiar in pieces—the veranda, the upstairs room, the sounds from the kitchen—but living there is different from visiting for a few days. You notice things you would never have paid attention to during a short stay. He listens, then says, “You don't have to learn the whole place in a week. Let Ajja and Ajji show you what has changed, and find your own rhythm there.” The conversation settles into ordinary family talk for a little longer. Before you hang up, he says to call whenever you feel like talking. There is no timetable attached.

## 3. Voice and continuity rationale

- **Raghav:** practical and caring, without becoming overbearing. He asks about the grandparents and Candy's adjustment, then gives grounded advice rather than a lecture.
- **Candy:** observant and reserved. The response acknowledges that he knows the house from previous visits but is still learning its daily rhythm.
- **Family context:** Candy lives in his paternal grandparents' existing home; it is their property and household. The text does not call it Candy's parents' house or imply that Candy owns it.
- **Tone:** a small, ordinary family call. No family conflict, crisis, financial pressure, business drama or emotional revelation is invented.
- **Player agency:** Raghav does not demand a promise or create a future appointment. The call remains optional.

## 4. Integration notes

If accepted for runtime integration, change only the existing Raghav choice's `response` string. Keep its `label` and `flag` exactly as they are. Keep the shared activity intro and Lakshmi, Nandini and Arjun choices unchanged.

The current flow already handles the completed call and journal record. Raghav has no family-arc continuation; do not attach one. The call is not an incoming/ringing call and the player is not answering or declining a simulated incoming call.

## 5. Explicit non-goals

- No new choice branch or multi-turn dialogue engine.
- No incoming call, ringing, answer/decline, missed-call record, pause/resume or persisted active-call session.
- No schedule or availability gate.
- No call notification or deep-link.
- No new Recent Calls storage or call-session identifier.
- No relationship-stat change or new story flag.
- No live audio/video, artwork or other media.

## 6. Verification boundary

This is authored text only. It has not been inserted into the game's runtime and has not been browser-playtested. When integrated, Mira should verify the existing Calls → Raghav voice-call path, the displayed response, CONTINUE completion, the existing **A call with Appa** Recent Calls entry and save-slot isolation under the existing contract.
