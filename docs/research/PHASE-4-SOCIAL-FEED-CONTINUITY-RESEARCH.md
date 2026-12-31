# Research Brief — Phase 4 Social Feed Continuity and Profile Layer

**Owner:** Avi — narrative design and authored copy  
**Technical owner:** Mira — schema, UI, persistence, notifications and tests  
**Date:** 31 December 2026  
**Baseline:** `0d111152adc9c81916c161cb571be33c660cd2ec`  
**Status:** Research and candidate profile copy only. No runtime integration, assets or new story beats.

## 1. Task boundary

This work supports the authorised Phase 4 goal of turning the existing neighbourhood feed into a believable, evolving social space. It deliberately stays on the authored-content side of the boundary: no TypeScript/runtime changes, no new characters, no new story scenes, jobs, schedules, locations, events or relationship routes. It does not claim that the current feed already supports profiles, follows, comments or notification deep-links.

The companion candidate copy is in `docs/PHASE-4-SOCIAL-PROFILE-COPY-PACK-01.md`. It is not runtime-ready until Mira confirms the actual profile/contact schema and existing author IDs.

## 2. Research inspected

### A. Back by Morning — authored social feed and notification behaviour
Source: https://backbymorning.com/visual-novel-with-texting-and-social-media/

The developer describes a fictional network where characters have distinct posting voices, posts arrive on the game's clock, the player can like/comment, and notifications open the exact conversation or post they refer to. The design explicitly treats off-screen activity as a way to show that the cast has lives outside the protagonist's immediate presence.

**Adopt for our design**
- Posts should be character-specific enough that swapping author names makes the copy feel wrong.
- Feed entries should be dated by the game's timeline, not wall-clock timers.
- A notification should deep-link to the exact post/thread that generated it.
- The feed should reveal ordinary off-screen life, not function only as a plot-delivery channel.

**Adapt**
- The player should be able to browse at their own pace. Do not punish a player for not checking the phone at a particular real-world time.
- Temporary/expiring posts are not required for the first useful version; they add missable-content pressure and need explicit chronology/recovery rules.

### B. Social Media System V1.1 / project retrospective
Sources:
- https://skyewinters16.wixsite.com/skye-winters/post/down-the-rabbit-hole
- https://skyewinters16.wixsite.com/skye-winters/post/wrapping-up
- https://skyewinters16.wixsite.com/skye-winters/post/reflection

This student project experimented with NPC knowledge tags, anti-tags, authored post templates, character-to-character replies and a gossip/knowledge model. Its retrospective reports that a visible social feed made NPC information-sharing easier for players to notice, but also raised the problem of making players care. The reflection discusses cast legibility, readable author/reply attribution, repetition, and difficulty tracking storylines when posts are presented chronologically.

**Adopt**
- Treat knowledge provenance as a hard eligibility rule: a character can only post or reply about something they know.
- Make author identity and reply attribution unambiguous.
- Keep the cast legible; do not flood the feed with every character on every time advance.
- Review repetition across an entire playthrough, not only one isolated post.

**Reject**
- Do not generate gossip by randomly assigning characters to events or filling Mad-Lib templates in runtime. Our story is authored and continuity-sensitive; generated combinations can imply encounters or knowledge that never happened.
- Do not introduce a generic gossip system as a substitute for actual character voice.

### C. Stories Engine — open-source phone narrative reference
Source: https://github.com/AlexisVedrenne/storie-engine  
Architecture: https://github.com/AlexisVedrenne/storie-engine/blob/master/docs/architecture.md  
Licence: MIT (as recorded in the project's earlier source inspection; re-check before any code reuse).

The project separates story data (contacts, threads, posts and timeline entries) from the phone's UI and uses explicit conditions/effects. This supports a data-first authored-content approach. Its Quasar/Vue/Pinia/Electron stack is not our stack.

**Adopt**
- Stable content IDs and explicit eligibility conditions.
- Separate narrative/world state from transient UI state.
- Validate references between authors, posts, comments and notifications before integration.

**Reject**
- Do not port its framework, state store or UI architecture. No source/assets are copied.

### D. PocketLife — commercial Ren'Py phone-system reference
Source: https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy  
Licence/status: commercial asset pack, not open source.

The feature overview demonstrates how a feed, contacts, branching messages, calls, gallery and unified notifications can connect to story flags. It is useful as a feature-combination reference only.

**Adopt as a product-level observation:** separate phone surfaces should share coherent story state and notification routing.

**Reject:** no code, visuals, assets, or proprietary implementation details are reused.

### E. Social interaction and narrative burden
Sources:
- https://petrilankoski.com/2007/11/19/gameplay-design-patterns-for-social-networks-and-conflicts/
- https://shijbey.dev/static/publications/BuildingVisualNovels.pdf

The social-game design-pattern discussion stresses that social interactions become meaningful when characters have understandable relationships and when player actions have legible consequences. The 2025 storylets paper describes the tension between authored branching and simulation: fully hand-authored branching can become expensive, while unconstrained simulation can weaken authorial control.

**Decision for THE NEIGHBOURS:** use small authored interaction moments over one canonical world state. Avoid both extremes: a static feed that never reacts, and an unbounded simulated social network that invents off-screen events.

## 3. Resulting content contract

Every post/profile/comment/reply candidate should carry, or be mapped to:

1. **Stable identity:** immutable content ID and existing canonical author/contact ID.
2. **Provenance:** the existing story event, knowledge record or safe baseline fact that permits the content.
3. **In-game timing:** a date/period or a clearly timeless profile field. No real-time timer.
4. **Voice:** a distinctive diction/attitude; no interchangeable generic captions.
5. **Visibility:** explicit conditions; no post before the player or author can reasonably know its context.
6. **Interaction contract:** a like/comment/reply must have a defined result, or remain cosmetic by deliberate design. Do not imply a reply will arrive if none is authored.
7. **Privacy:** no private client, family, health, address, intimacy or third-party information exposed through a public post.
8. **Save behaviour:** any player interaction and read/unread state belongs to the active save slot; switching slots must not leak activity.
9. **Notification routing:** notification opens the exact post/thread, not merely the feed home.
10. **No pressure:** no wall-clock expiry, fake background typing or punishment for not checking.

## 4. Recommended build order for the authored layer

1. Confirm the current profile/contact IDs and existing feed records from main.
2. Add a concise profile identity layer for the existing adult residents only.
3. Integrate the already-authored Pack 01 posts only after each exact gate and reply dependency is mapped.
4. Add a small number of player comment intents with authored, context-specific responses; avoid free-text semantic claims.
5. Add follow-up posts only when a real story event or character-life update justifies them.
6. Review the full timeline for repeated voices, contradictory knowledge, over-notification and cast overload.

The accompanying profile copy is a candidate editorial pack, not permission to create new routes or infer unapproved relationship states.

## 5. Technical handoff to Mira

Please confirm before implementation:
- actual contact/profile identifiers and whether profile copy is currently supported;
- whether the feed has an in-game timestamp/period and a canonical ordering rule;
- how post visibility and comment/reply knowledge gates are represented;
- whether notification records can deep-link to a stable post/thread ID;
- which interaction types are genuinely implemented (like, comment, reply, follow, save) and their persistence behaviour;
- how profile/feed state is isolated by save slot.

Do not invent a parallel schema or add a profile UI merely to consume this copy. If the existing UI cannot represent a field, omit it or report it as a later product gap.

## 6. Acceptance checks for the eventual player-facing social loop

- Existing three feed records remain intact; new IDs do not overwrite them.
- No content appears before its exact story/knowledge gate.
- Replies are not shown without their triggering comment.
- A post's author and each reply author are visually unambiguous.
- Feed order remains stable across save/load and time advancement.
- A notification opens the exact post or thread.
- Repeated visits do not duplicate posts or notifications.
- Save-slot switching does not leak likes, comments, read state or profile activity.
- No real-world timer, expiring content or unearned story/relationship consequence.
- Browser interaction tests cover the actual feed loop, not only source strings.

## 7. Sources and licence notes

- Back by Morning, “A visual novel with texting and social media”: https://backbymorning.com/visual-novel-with-texting-and-social-media/
- Skye Winters, “Social Media System V1.1”: https://skyewinters16.wixsite.com/skye-winters/post/down-the-rabbit-hole
- Skye Winters, “Wrapping Up”: https://skyewinters16.wixsite.com/skye-winters/post/wrapping-up
- Skye Winters, “Reflection”: https://skyewinters16.wixsite.com/skye-winters/post/reflection
- Stories Engine repository and architecture: https://github.com/AlexisVedrenne/storie-engine ; https://github.com/AlexisVedrenne/storie-engine/blob/master/docs/architecture.md
- PocketLife commercial feature overview: https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy
- Petri Lankoski, “Gameplay Design Patterns for Social Networks and Conflicts”: https://petrilankoski.com/2007/11/19/gameplay-design-patterns-for-social-networks-and-conflicts/
- Shijbey et al., “Building Visual Novels with Social Simulation and Storylets” (ICIDS 2024 proceedings, published 2025): https://shijbey.dev/static/publications/BuildingVisualNovels.pdf
- Project's existing Phase 4 phone research: `docs/research/PHASE-4-PHONE-ECOSYSTEM.md`
- Mandatory research-led protocol: `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`
