# THE NEIGHBOURS REMASTER — Current Master Plan & Continuity Record

**Status:** Current working source of truth; documentation reset  
**Updated:** 1 January 2027  
**Repository:** [candy222006/the-neighbours-remaster](https://github.com/candy222006/the-neighbours-remaster)  
**Owner:** Candy  
**Delivery and creative lead:** Avi  
**Technical implementation lead:** Mira  
**Current main snapshot:** `4caee6574d01419aa1e621c1a7b928e6532bbb09` (documentation-only revert after the inspected code baseline)

> This document consolidates the current project direction and the most recent decisions recovered from the repository and available conversation history. It supersedes older exported master-plan/handoff documents and conflicting draft execution orders **where this document records a newer decision**. It does not silently turn proposals into canon or unmerged work into completed work.

## 1. Authority and how to use this document

Use the following hierarchy when continuing work:

1. **Candy's latest explicit direction** for consequential creative decisions and priority changes.
2. **This document** for consolidated product direction, production order, ownership and continuity.
3. **Owning design documents** for detailed canon and system contracts: `GAME-DESIGN.md`, `WORLD-BIBLE.md`, `CHARACTER-BIBLE.md`, story specifications, UI/interaction specifications and asset-production documents.
4. **Current `main` code and tests** for what is actually implemented.
5. **Open PRs/branches** as proposals or implementation candidates only; they are not integrated until merged.
6. Older exported Word documents, old handoffs and chat summaries are historical references, not current implementation truth.

When sources disagree, label the disagreement as canon, implementation, proposal or stale status. Do not invent a reconciliation. Record unresolved details as unresolved until Candy or an authoritative source settles them.

The repository remains the durable project record. Refresh `main`, open PRs and Actions before each new task. This document is a living plan, not a substitute for checking current code.

## 2. Product identity

THE NEIGHBOURS is an **Android-first, landscape-first, offline-capable 2D neighbourhood life simulation with visual-novel storytelling, relationship drama and spatial point-and-click interaction**.

The intended experience is to inhabit a believable neighbourhood: move between illustrated places, notice objects and people, interact with the environment, manage everyday time, and build relationships through conversations and remembered events.

### Non-negotiable presentation and technical direction

- **2D illustrated environment and character presentation.** The earlier 3D/Three.js direction was deliberately abandoned.
- **No continuous 3D free-roaming, fake 3D movement controls or third-person player avatar.** Candy is experienced in first person.
- **No Blender requirement or agreed Blender-first production pipeline.** Environment production is aimed at finished 2D scene/background artwork. A 3D/PBR source may be considered selectively as raw material only when it can be coherently converted/composited into the established 2D art direction; it is not the target output.
- Vite + TypeScript + lightweight DOM/CSS rendering, with Anime.js for authored scene choreography. Browser-first development; Android WebView is the intended host.
- Landscape is canonical. Realme P4 Pro is the first named physical-device target. Browser viewport tests do not count as handset acceptance.
- Offline play and local save integrity are core requirements. Do not add a permanent network dependency to core play.
- The game must not feel like a static slideshow or a generic web dashboard. Artwork, meaningful spatial navigation, hotspots, resident presence, object state and authored animation should make locations feel inhabited.
- No placeholder-only screens, decorative controls that do nothing, or feature-count inflation.

### Minimum spatial-scene quality

A finished location should, where appropriate, have connected first-person views, contextual object/door/exit/person interactions, consistent room geography, time- and state-aware availability, persistent consequences, staged character presence and purposeful movement/transition. Hotspots should not be permanently cluttered over the artwork; touch feedback should be restrained and contextual.

## 3. Story and narrative canon

### Player and family

- Candy is a 20-year-old man, 5'9", presented through first-person POV. Do not show a third-person Candy portrait/avatar.
- Candy comes from a wealthy, comfortable family with good relationships. This is not a poverty/abuse/escape-home premise.
- Candy is staying at the existing home of his paternal grandparents, **Srinivasa Rao (Ajja, 76)** and **Saraswathi Rao (Ajji, 71)**. The property belongs to the grandparents, not Candy or his parents.
- Immediate family: **Raghav Rao (Appa, 52)**, **Lakshmi Rao (Amma, 48)**, **Arjun Rao (27)** and **Nandini Rao (24)**. Amma and Nandini are present from the beginning through family contact and have important parallel relationships; Raghav and Arjun remain meaningful supporting presences.

### Principal neighbour homes and cast

The six principal neighbourhood properties are exactly:

1. **Grandparents' existing home** — Srinivasa Rao and Saraswathi Rao; Candy stays here.
2. **Ananya Rao's home** — Ananya, 34.
3. **Devika Menon's home** — Devika, 34.
4. **Meera Iyer's home** — Meera, 28.
5. **Shetty family home** — Kiran (46), Deepa (43), Isha (19), Kabir (7).
6. **Nayak family home** — Sandeep (48), Kavitha (45), Rohan (20), Tara (18).

The six houses must be recognisably different properties, not six copies of one villa. Their architecture, silhouette, proportions, facade/material treatment, roofline, garden, boundary treatment and entrance should distinguish them while keeping them within the same neighbourhood.

### Relationship boundaries and hierarchy

- Ananya, Meera and Devika are the three core neighbour relationship/romance leads. Preserve their distinct personalities, histories, boundaries and gradual development; do not make instant intimacy the default.
- Ajja and Ajji are household anchors with their own lives and arcs, not exposition devices.
- Amma and Nandini are important family relationships.
- Rohan's friendship with Candy develops gradually through reciprocal encounters.
- Isha and Tara are friendship-only in the current build. Do not add romance routes, flirtation systems or romantic flags for them.
- Kabir is seven; keep his interactions age-appropriate.
- Supporting adults have their own work, routines and boundaries. Do not promote every supporting resident into an equal campaign lead.

### Choice and dialogue style

- Dialogue is primarily English. Kannada should appear naturally and contextually, especially with grandparents and local shopkeepers/tea-stall regulars.
- Player-facing Kannada is **Romanised Kannada**, not Kannada script. Keep it natural, readable and character-specific; do not sprinkle Kannada into every line.
- Avoid repetitive greetings, generic flirtation, exposition dumps and unnecessary dialogue menus.
- Aim for roughly one meaningful choice every 6–8 scenes as a pacing heuristic, while respecting the authored chapter choice maps. Ordinary small talk should flow without constant prompts.
- Choices should affect relationship dimensions, memories, flags, callbacks, tone or concrete outcomes. Do not hide substantial character arcs behind high relationship thresholds or make ordinary choices permanently remove major content. Respect boundaries and missed-encounter recovery.
- Preserve the intended relationship dimensions where used: familiarity, trust, chemistry, affection, respect and specific memories.

### Version 1 narrative scope

- Chapters One and Two are integrated on current `main`.
- Chapters Three–Seven are future expansion material and are not to be started as a substitute for the current approved production sequence.
- Chapter One covers the arrival week, 8–14 June 2026. The daily-life layer begins 15 June 2026. Chapter Two's integrated runtime is delivered through the daily-life/resolver layer; it is not simply a separate linear screenplay file.
- Do not claim full campaign completion, a specific timed playthrough or total playtime without current route-level evidence and actual playtesting.

## 4. World and neighbourhood

- Fictional contemporary town in coastal Karnataka, inland between the Udupi and Mangaluru regions; nearby beaches are roughly 30–45 minutes away.
- Western Ghats-influenced green ridges, lakes/rivers/streams, humid tropical vegetation, plantation roads and quiet public spaces.
- Spacious modern low-rise neighbourhood with meaningful gardens and gaps between detached homes. Not dense Bengaluru, not a remote-village caricature, not a luxury gated resort and no skyscrapers.
- Contemporary tropical architecture: practical rain protection, sloped roofs where appropriate, shaded verandas/balconies, laterite/plaster/stone/timber/tile used with restraint, cross-ventilation and lived-in modern interiors.
- The town name is not final. “Niravara” remains an exploratory name only. Do not put unapproved town/street names into art or dialogue.
- Local culture, food, plants, transport and language should be regionally specific rather than generic “South Indian” shorthand.

### Grandparents' home — established anchors

This is an existing, comfortable, cared-for, lived-in multigenerational family home, not a mansion or a new build. The current home explorer has seven connected spaces: living room, kitchen, veranda, Candy's bedroom, entrance hall, dining room and back garden. Preserve the authored object anchors and room connections in `src/world/home-rooms.ts`.

Known set-dressing anchors include the old wooden cabinet, ceiling fan, family photograph, old radio, lane-facing view through rain-tree branches, Ajji's labelled steel containers, kettle and cups, veranda plant pots/jasmine/wooden chair, Candy's desk/computer/phone/wardrobe, shoes and umbrella stand, dining table/sideboard/steel jug/tumblers, and garden tulsi/pots/bench/watering can.

Do not invent a precise floor plan, property orientation, gate, driveway or facade as established canon. The existing house prompt/reference material may guide a visual candidate, but architectural specifics remain subject to review and approval. The unmerged PR #470 house audit is a proposal until merged.

## 5. Environment and visual asset production — current approved order

**This is the current creative production sequence, confirmed by Candy on 1 January 2027. It supersedes older menu-first, title-first or single-house-proof sequencing.**

### Stage A — all six house exteriors

Create six individual exterior environment artworks, one for each principal home:

1. Grandparents' house.
2. Ananya's house.
3. Devika's house.
4. Meera's house.
5. Shetty family house.
6. Nayak family house.

Complete the six exterior designs before starting the six-house interior batch. Each house needs its own visual identity while sharing the same town climate, lighting logic, camera language and overall art direction. Neighbourhood reference images are mood/spatial references; they must not make all six houses look alike.

### Stage B — all six house interiors

Only after the six exteriors are complete, produce the interiors for each of the six houses, one house at a time. Use current story, room registries, hotspot definitions, character canon and any approved house references to determine which rooms are actually needed. Preserve room adjacency and object continuity. Do not invent rooms merely to fill a checklist.

For the grandparents' home, the seven existing connected spaces are the known starting inventory. Other homes' exact room lists must be source-audited before production.

### Stage C — loading screen and main menu

After all six house exteriors and interiors are complete, produce the loading-screen and main-menu artwork/presentation. The menu should be a polished visual-novel experience, not a browser dashboard. Use canon-checked environment art, cohesive bespoke controls and protected landscape compositions. Existing menu layout foundations or research documents do not mean the final menu artwork is complete.

### Stage D — remaining locations

After the six homes and menu/loading work, produce the remaining required public, commercial, community and outdoor locations. Derive the list from current story/runtime location registries and the approved narrative roadmap. Do not invent new locations to pad the asset list.

### Stage E — character production

Character production follows the environment/location phase. Existing character reference assets remain identity anchors and may be audited for continuity, but do not jump ahead into new character asset batches while the agreed environment/location sequence is active. When character work resumes, use approved identity references and the relevant expression/pose/rigging requirements.

### Art production rules

- Target finished **2D illustrated environment plates**, generally landscape 16:9 masters with responsive landscape-safe composition. Keep dialogue-safe negative space where the scene needs it.
- Environment backgrounds should not contain baked-in dialogue, UI, labels, watermarks, hotspot circles or unnecessary people/vehicles. Character art and UI remain separate layers unless a specific authored composition requires otherwise.
- Mature, semi-realistic, cinematic, richly detailed illustration with coherent perspective, natural lighting, believable materials and regionally plausible planting. Avoid generic anime, childish styling, plastic 3D-render appearance, obvious stock-photo collage and mismatched asset-pack aesthetics.
- Research and inspect suitable references before each production task. Audit repository art, scene code, room registries and existing prompts before creating anything.
- Library-first sourcing applies to generic props/materials where a suitable free source exists. Verify the exact item licence, creator, redistribution/modification rights and attribution. “Free download” does not automatically mean safe for commercial game distribution.
- No paid subscription or fixed free-tier quota is assumed. Generated/sourced assets remain review candidates until Candy approves them. Do not place unapproved candidates in runtime `public/` or register them as approved runtime assets.
- No bulk generation. Work one location/asset at a time, compare it against the visual bible and approved references, then proceed.
- No audio/runtime expansion before its planned later phase. No audio work is pulled into the environment batch.

## 6. UI, iconography, animation and presentation

- Gameplay surface should remain artwork/dialogue-led and visually quiet. Phone and Map are separate in-world entry points. Personal stats belong inside their relevant phone apps, not a persistent stat HUD.
- Game UI should feel authored for THE NEIGHBOURS. **Do not use Lucide or generic stock icon libraries.** Use bespoke, artistic, fitting iconography with a consistent visual language.
- A current open draft PR #483 proposes original hand-authored inline SVG icons and an in-world quick menu. It is not merged as of this snapshot; do not claim its implementation is on `main`.
- The visual-novel menu research/specification remains useful for quality, composition, accessibility and screen-family consistency, but the current production order places final menu/loading artwork after all six house interiors.
- Character art must not be treated as a slideshow. Use expressive staged poses, scene entrances/exits, facial/body motion, authored frame sequences or proper layered rigs where appropriate. A flattened portrait wobble is not a substitute for real character animation.
- Animation and audio are separate production concerns. Do not claim full Live2D rigs or a complete audio system unless they exist and are verified in the repository.

## 7. Current implemented systems — summary, not a completion claim

The README and current handoff record the following foundations on `main`:

- Data-driven branching dialogue, relationship dimensions, memories, flags and authored story events.
- Four daily periods (morning, afternoon, evening, night), time-cost activities, NPC availability/schedules and destination-based travel.
- Five independent local save slots, autosave, save migration and per-slot read tracking.
- Calendar, deterministic in-game seasonal weather, recurring festivals and journal.
- Personal activities including computer use, gaming, cooking, walks and family calls.
- Phone foundations: contacts, private/group messages, neighbourhood feed, resident profiles, calendar, alerts/reminders, My Plans and illustrated Camera/Gallery memories.
- Computer foundations: local offline web ecosystem, email/local productivity tools and existing games/projects.
- Town map/LIFE panel, six-home foundations, room exploration and seven enterable public/commercial destinations.
- Wallet, inventory, transactions and a first wardrobe/shop loop.
- Character presentation metadata, portrait motion and authored scene entrances.
- Last Stand received a tactical gameplay/visual foundation merged through PR #475. It is awaiting human gameplay feedback and any balance/polish follow-up; browser automation is not a human playtest.

The project is still a developing game, not a finished life simulator. Destination-based travel is not continuous free-walking; authored availability is not a fully simulated world; business loops and economy are not necessarily complete; visual assets and character animation need further production. Verify each claim against current source before expanding it.

## 8. Roles and collaboration

### Candy — project owner

Candy owns the project and final authority over consequential creative/canon decisions and final approval of generated/sourced art. Candy should not have to relay routine coordination between assistants or repeat established requirements.

### Avi — delivery and creative lead

Avi owns end-to-end project coherence and delivery coordination, including narrative/story canon, dialogue and character arcs, world/environment design, visual direction, environment asset production, cross-system experience requirements and project-level acceptance. Avi makes routine creative and production decisions independently and escalates only genuine canon conflicts, major trade-offs or authority boundaries.

### Mira — technical implementation lead

Mira owns technical implementation within the agreed requirements: systems, UI mechanics, persistence, renderer behaviour, tests, performance, technical integration and technical documentation. Mira does not rewrite authored story, dialogue, character arcs or visual canon, and does not create replacement environment/character artwork. Technical constraints that affect canon or player experience return to Avi.

### Coordination rules

- GitHub is the durable coordination surface. Candy is not the messenger.
- One bounded deliverable per implementation pass/branch/PR. Avoid workflow floods and simultaneous overlapping changes.
- Research relevant professional references and technical best practices before implementation. Inspect the repository and owning docs before editing.
- For more than two files, write a short 4–5 point plan naming files, dependencies, behaviour and edge cases.
- Run focused tests and exact-head full verification as appropriate. Never claim tests, builds, device checks or playtests without evidence.
- After three genuine failed attempts on the same blocker, stop and record exact evidence; do not loop.
- Do not directly commit to `main`; use a bounded branch and PR. Routine bounded PRs may merge only under the standing authorization and after exact-head required verification passes.
- Preserve unrelated user work. Do not force-push, merge or rebase stale/diverged branches wholesale.
- Keep active handoff at 50 lines or fewer; archive older snapshots.

## 9. Current repository snapshot — 1 January 2027

### Main and verification

- Current `main` snapshot: `4caee6574d01419aa1e621c1a7b928e6532bbb09` (documentation-only revert after the code baseline inspected for this reset).
- On the preceding code baseline `cd291a35ef42a31ec2497ff017a740ec66dc22c9`, game Verify **#53145451475** passed and Pages deploy **#53145451418** failed.
- Verify **#53177472168** for the current main snapshot was still in progress and Pages deploy **#53177472140** was pending at the time of this update. Do not claim deployment is green until a successful run is observed.
- Browser/desktop/narrow-viewport checks are not physical Android acceptance. No verified APK or physical Realme P4 Pro acceptance is claimed by this snapshot.

### Relevant open PRs — proposals only

- **#483** — bespoke gameplay icon controls and quick menu; draft, exact-head verification pending.
- **#470** — grandparents' house environment audit/specification; open, not merged.
- **#399** — older unified master execution plan; draft, contains a menu/title-first sequence now superseded by the six-house environment-first order.
- **#257** — older feature-completion execution order; draft and stale relative to current Phase 4/5 status and the new production sequence.
- Other open/stacked branches should be inspected individually before use. Their presence is not evidence of integration.

### Current priority

The immediate creative production priority is the six-house environment sequence in Section 5. This priority supersedes older conflicting creative/menu-first sequencing. It does not authorise unrelated runtime changes or new story scope. Technical work may continue in its own bounded lane when it does not conflict with the approved production order.

## 10. Immediate next actions

1. Merge this documentation reset only after exact-head verification; then refresh `main` and the active handoff.
2. Reconcile useful information from open PR #470 into the owning environment specification without treating unmerged proposals as canon.
3. Audit the repository's existing art, image manifest, story/location registries, room definitions and approved neighbourhood reference material.
4. Build the six-house exterior visual-specification set, with distinct identities and a consistent neighbourhood-wide visual language.
5. Produce exterior candidates one at a time, keeping them review-only until Candy approves them. Do not begin interiors until all six exteriors are complete.
6. Follow the remaining sequence exactly: six interiors → loading screen/main menu → remaining locations → character production.

## 11. Explicitly unresolved / do not invent

- Final town name, street names and exact neighbourhood map geometry.
- Final architectural details for each of the six homes where no approved reference or canon exists.
- Exact room inventories and floor plans for the five neighbour homes.
- Final exterior camera positions, exact facade materials/colours, property boundaries and gates unless supported by approved references.
- Final remaining-location asset list until reconciled against current story/runtime registries.
- Final character rig/animation method and complete audio production plan.
- Current Pages deployment failure cause until its logs are inspected.
- Human playtest feedback and physical Android/WebView acceptance.

When a detail is not supported, say it is unknown. Do not fill the gap with plausible-sounding invention.
