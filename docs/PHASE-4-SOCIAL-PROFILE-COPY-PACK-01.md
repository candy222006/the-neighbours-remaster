# Phase 4 — Social Profile Copy Pack 01 (Candidate)

**Owner:** Avi — authored copy  
**Technical owner:** Mira — profile schema, rendering, visibility and persistence  
**Date:** 31 December 2026  
**Baseline:** `0d111152adc9c81916c161cb571be33c660cd2ec`  
**Status:** Editorial candidates only. Do not integrate until existing contact/profile IDs and supported fields are confirmed.

## 1. Purpose and limits

These short profile descriptions are intended to make the existing adult residents feel like distinct people on a shared neighbourhood platform. They are not new characters, relationship routes, plot events or claims about unverified hobbies. The copy is deliberately modest: profiles should suggest personality without turning into biographies or dumping story exposition.

Use only the canonical IDs already mapped in `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`. If the runtime has no profile-bio field, keep this pack parked rather than inventing a new UI/schema just to display it.

Isha and Tara remain friends/neighbours only in the current build. No romantic framing is included. No minors are assigned social accounts.

## 2. Candidate profile copy

### Ananya — author ID `ananya`
**Bio:** “I like a room that knows what it is for. The rest can stay simple.”  
**Profile voice:** Direct, composed, practical. Avoid oversharing about clients or family.  
**Posting rhythm:** Infrequent, purposeful observations; dry humour when someone challenges a design principle.

### Devika — author ID `devika`
**Bio:** “Clear words. Clean margins. Fewer things left unsaid.”  
**Profile voice:** Precise, restrained and quietly witty. Avoid turning the profile into legal/professional advertising.  
**Posting rhythm:** Short observations; replies are considered rather than constant.

### Meera — author ID `meera`
**Bio:** “Usually looking twice before deciding what is worth keeping.”  
**Profile voice:** Observant, reflective and careful about what should remain private.  
**Posting rhythm:** Occasional details noticed in ordinary life. Never post a private client's image, identity or consent-sensitive material.

### Kavitha — author ID `kavitha-nayak`
**Bio:** “Still learning from the questions people ask.”  
**Profile voice:** Warm, patient and curious. A teacher's perspective without posting identifiable student information.  
**Posting rhythm:** Occasional nature/learning observations; no student names, images or private school details.

### Sandeep — author ID `sandeep-nayak`
**Bio:** “A good route is the one that gets everyone where they need to go.”  
**Profile voice:** Understated, practical, lightly self-deprecating. Not every post should be about work.  
**Posting rhythm:** Sparse updates and occasional dry replies; no customer, route or delivery-recipient details.

### Tara — author ID `tara-nayak`
**Bio:** “Keeping time, finding the pause, starting again.”  
**Profile voice:** Lively and music-minded, with a playful sense of timing. Friendship/neighbour framing only.  
**Posting rhythm:** Rehearsal-adjacent observations and light banter; do not imply a new performance or event.

### Rohan — author ID `rohan-nayak`
**Bio:** “Games, plans, and the occasional attempt to explain the rules properly.”  
**Profile voice:** Sociable, lightly self-mocking and welcoming.  
**Posting rhythm:** Occasional gaming or gathering-related observations; do not create a new invitation or schedule.

### Isha — author ID `isha-shetty`
**Bio:** “Trying to make the useful choice look like the obvious one.”  
**Profile voice:** Thoughtful, design-focused and still developing confidence in her own decisions. Friendship/neighbour framing only.  
**Posting rhythm:** Occasional design-process observations; Isha retains ownership of her work and final decisions.

## 3. Shared editorial rules

- Keep bios short enough to scan in a phone profile.
- Do not add age, relationship status, workplace, location, contact details or personal history unless the game already exposes that information intentionally.
- Do not infer follow relationships or profile privacy settings.
- Do not create follower counts, popularity rankings or engagement pressure as a substitute for character depth.
- Profiles must not leak private family/client/student information.
- A profile is identity context, not a quest board.
- Do not create new posts or notifications merely because a player opens a profile.
- If a character's story knowledge changes, update posts through explicit authored content rather than dynamically rewriting their bio.
- All stateful profile actions (if any exist) must remain save-slot scoped.

## 4. Mapping requested from Mira

Please confirm:
1. Whether each author ID maps to a current canonical contact/profile.
2. Whether a bio field exists in the present feed/profile UI.
3. Whether the platform supports profile viewing without adding follow/follower mechanics.
4. Whether any profile fields are currently authored elsewhere and must not be duplicated.

If any ID or field is unsupported, omit that entry and report the gap. These are copy candidates, not a runtime implementation request.
