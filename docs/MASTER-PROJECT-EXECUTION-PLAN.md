# THE NEIGHBOURS — Master Project Execution Plan

**Document status:** Draft for coordinated execution  
**Prepared:** 29 December 2026  
**Repository baseline inspected:** main at d7bab6e959948b33e51046a4e3594e498b07b05b  
**Project:** candy222006/the-neighbours-remaster  
**Coordination thread:** GitHub Issue #160  
**Project owner:** Candy  
**Project delivery lead:** Avi  
**Technical implementation lead:** Mira

This document consolidates the current product direction, repository-backed implementation status, active narrative work, visual production responsibilities, technical work order, and the operating workflow for Avi and Mira. It supersedes older execution-order assumptions only where this document explicitly records a newer decision. It does not silently rewrite historical work or declare unmerged work complete.

---

## 1. Authority, ownership and accountability

### Candy — project owner and final authority
Candy owns the project and has final say over major direction and any consequential canon change. Candy does not want to coordinate day-to-day implementation, relay messages, or approve routine decisions. Avi and Mira should resolve ordinary work directly through GitHub.

### Avi — overall project delivery lead
Avi is accountable for directing and delivering the complete game as one coherent experience. This is broader than story authorship or art direction. Avi owns:
- Overall product vision, experience quality, production priorities and milestone sequencing.
- Narrative canon, all authored story, dialogue, character arcs, choices, continuity, route accessibility and story integration decisions.
- World identity, spatial/environment design, visual direction and production of environment assets.
- Character visual direction and the creation/preparation of the visual assets assigned to Avi, including expression/pose art and animation source frames where required.
- Cross-system design requirements and acceptance criteria, ensuring features support the intended game rather than becoming disconnected menus.
- Coordination between story, systems, environments, presentation and release work.
- Final project-level acceptance of integrated milestones and decisions where a technical change affects authored story or the intended player experience.

Avi must make routine creative and production decisions independently. Escalate to Candy only for material canon conflicts, a major scope trade-off, or a consequential decision not resolved by existing direction.

### Mira — technical implementation specialist
Mira carries out the gameplay, simulation, application, persistence, UI and technical feature work assigned in the repository execution plan. She owns technical implementation decisions within the agreed product requirements, including architecture, renderer behaviour, interaction logic, save safety, tests, performance and technical documentation.

Mira does not own authored narrative or visual-art production. She must not rewrite dialogue, change beat IDs or choice meaning, decide character arcs, create replacement environment/character artwork, or silently change canon. If a technical constraint requires a narrative or art decision, she records the concrete constraint in the relevant GitHub thread and waits for Avi's direction.

Mira may merge isolated technical PRs within her assigned scope after exact-head verification and no unresolved blockers, as allowed by the current technical handoff. Cross-cutting changes that affect story meaning, environment/art contracts or overall product acceptance require Avi's coordination and approval. No one should merge stale or heavily diverged branches merely to clear a queue.

### Communication
- GitHub is the durable coordination surface. Issue #160 is the team-level coordination thread; task-specific decisions belong in the relevant PR or owning document.
- Candy is not the messenger.
- Each handoff must state the exact branch/head, files changed, intended behaviour, dependencies, tests and results, remaining limitations, and the next owner/action.
- Do not imply private live coordination or background work.

---

## 2. Product identity and non-negotiable experience

THE NEIGHBOURS is an Android-first, offline-capable, landscape-first, first-person 2D neighbourhood life simulator with visual-novel storytelling and spatial point-and-click interaction.

It is **not**:
- A static slideshow VN where the main interaction is repeatedly pressing Continue.
- A generic menu-driven checklist or chore simulator.
- A continuous 3D free-walking game. The former Three.js/3D direction was abandoned and must not return.
- A third-person avatar game. Candy is experienced through first-person POV; do not show a third-person Candy portrait/avatar.

The intended presentation is illustrated 2D scenes connected through meaningful spaces. The artwork supplies the visual world; interaction, spatial navigation, resident presence, world state and animation make it behave like a place.

### Minimum non-slideshow requirements
A representative location must support more than a background swap:
1. Spatially understandable first-person views and connected room/location transitions.
2. Contextual hotspots for meaningful objects, entrances, exits and people, with restrained touch feedback rather than permanent hotspot clutter.
3. Multiple useful interactions per location where appropriate: inspect, approach, open, use, purchase, speak, sit, leave or enter another space.
4. State-aware availability: time, weather, opening hours, resident schedules, access rules, stock and previously changed objects must be reflected consistently.
5. Persistent consequences where an interaction is intended to change the world, inventory, journal, plan or later location description.
6. Characters staged in the environment, not only detached portraits: position, expression, pose, entrance/exit and listening/speaking states.
7. Purposeful movement: character micro-animation, object action frames and ambient motion where assets support it; camera drift/pans and transitions for authored moments.
8. Clear navigation and feedback so the player knows where Candy is, what can be interacted with and how to move onward.

A single illustrated background can be part of a scene, but it cannot be the entire gameplay loop. The goal is a convincing first-person, scene-to-scene 2D world, not simulated 3D movement.

---

## 3. Version 1 scope and story-first gate

**Version 1's authored campaign scope is exactly Chapter One and Chapter Two.** Chapters Three through Seven are future-expansion material. Their existing drafts must be preserved, but they are not to be expanded, counted as V1 content, or used to delay V1 completion.

The immediate order is fixed:
1. Finish Chapter One completely.
2. Finish Chapter Two completely.
3. Only after both chapters pass their story gates, resume story/free-roam integration and the remaining V1 gameplay/presentation work.

Do not switch between chapters, add new chapter scope, or restart broad feature development while either of these two chapters is unfinished. Existing mainline systems remain preserved; this gate controls new integration/expansion work, not maintenance or critical fixes.

### Chapter One — active Avi work
PR #371, branch avi/chapter-one-dialogue-flow-roman-kannada, current head 33b712aea9aef3e05fd8d5afe134a61c0ab5349e.
- The branch contains the Romanised Kannada correction and dialogue-flow work, first-person narration corrections, route and missed-encounter protections, and associated story tests/documentation.
- Current comparison against main: 357 commits ahead and 48 behind; GitHub currently reports the PR non-mergeable.
- No pull_request or push workflow run is attached to the current exact head. Earlier passing runs apply only to earlier commits.
- Keep the PR draft and unmerged during the editorial pass. Do not rebase or merge the branch wholesale while it is diverged.

Chapter One completion gates:
- Complete seven-day chronology, cause/effect, scene order, prerequisites and ending continuity.
- Confirm all first-meeting and missed-encounter recovery paths, route destinations and knowledge/attendance gates.
- Complete character-specific voice and Romanised Kannada review using the current voice guide; player-facing Kannada must use readable Roman letters.
- Ensure named-character dialogue contains that character's spoken words; use Candy first-person narration for actions and multi-speaker exchanges.
- Preserve meaningful choices and distinct outcomes; remove only genuinely redundant low-stakes prompts. Do not erase meaningful information/activity branches to reduce menu count.
- Audit repeated exposition, repeated directions, unanswered questions, unnatural dialogue, pacing and scene transitions.
- Reconcile screenplay, runtime source, route matrix and tests.
- Produce fresh flag-aware shortest/representative/longest selected-route counts with documented assumptions. Static all-branch counts are not playtime.
- Run story validation, the full test suite, typecheck and production build on the exact final head. Resolve the route-metric memory/performance issue and verify its regression on that exact head.
- Keep the PR draft until all gates pass. No chapter-complete, playable, tested or timed claim without evidence.

### Chapter Two — next Avi work after Chapter One
PR #283, branch avi/chapter-two-mainline-expansion-1, current head 8c767e5fd7d2d67099fa140e4a0e3287230e26d3.
- This is the three-week story spanning Monday 15 June to Monday 6 July 2026; do not revert older two-week descriptions.
- It has seven major player-facing choice moments. Preserve their distinct purpose and consequences; C2-62 remains the family midpoint without an extra major choice; the close must only reference what Candy actually experienced.
- Existing work includes resident/family arcs, first-meeting recovery, knowledge gates, resident-owned shared-space decisions, the Ananya client-room thread, Meera's photography/consent work, Devika's agreement/boundaries, Isha's design exercise, Kabir's model town, Rohan's invitation, Tara's rehearsal, Kavitha's teaching and Sandeep's logistics.
- Current comparison against main: 995 commits ahead and 246 behind; GitHub currently reports the PR non-mergeable. No pull_request or push workflow run is attached to the current exact head.
- Earlier route parser figures in the branch history are historical and must not be treated as current. Re-run the parser on the final screenplay head and independently inspect representative branches. The approved player-facing target is 72,000–86,400 words (5–6 hours at 240 WPM); only route-level evidence and a timed story-only run can establish completion. Do not pad or repeat content to reach the target.
- Keep the PR draft/unmerged until story, route accessibility, chronology, knowledge, voice, pacing and exact-head verification gates pass.

### Story integration boundary
Mira's Phase 7 technical readiness checklist is already merged through PR #382. Mira must not edit the authored Chapter One or Chapter Two files, dialogue, beat IDs, choice meaning, character arcs or campaign decisions. When Avi declares both chapters ready and supplies an integration window, Mira can build a clean technical integration branch from current main, transplant only explicitly approved content/technical changes, and implement necessary runtime connections. Any conflict that could alter authored meaning returns to Avi.

---

## 4. Current repository baseline — what is already present

**Inspected main head:** d7bab6e959948b33e51046a4e3594e498b07b05b.  
**Latest main Verify runs found:** #52409127931 and #52409128108 completed successfully on that exact head. This verifies the configured automated workflow for that commit; it does not establish Android readiness, a complete story playthrough or device performance.

The repository is the implementation source of truth. The following is a status summary, not a claim that every subsystem is release-complete.

### Story and relationship foundations
- Data-driven story runtime with branching dialogue, conditions, flags, relationship dimensions, memories and authored daily periods.
- Chapter One runtime content is on main; PR #371 contains a substantial unmerged editorial/prologue branch.
- Chapter Two has a playable first slice on main and a much larger unmerged screenplay/route expansion in PR #283.
- Principal adult relationship arcs and supporting family/youth arcs exist in varying degrees. Meera's romance/intimacy work is merged; do not claim equivalent completed intimate scenes for Ananya or Devika without source evidence.
- Isha and Tara remain friendship-only in the current build. Kabir is a child. No minors or family members in adult content.

### World, homes and exploration
- Four daily periods, time-cost activities, calendar, authored resident schedules, deterministic seasonal weather and recurring events.
- Town map and LIFE panel use shared location/presence data. The map is a destination directory, not continuous free-walking.
- Five neighbour homes and the grandparents' home have home-exploration foundations; connected room navigation, schedule-aware resident presence, access rules, persistent visit/inspection state and room-specific household presence have received technical work.
- Seven enterable public/commercial destinations are recorded in the current README: Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, Mitra Garments, morning market and Corner Café.
- Existing home and public-place interactions are not proof that the complete point-and-click environment experience is finished. The spatial interaction and visual layers still need a coherent art/runtime pass.

### Life-simulation systems
- Five independent local save slots, autosave, save migration, read-text tracking, dialogue-speed and skip-read settings.
- Wallet, inventory/bag and transaction history; wardrobe and clothing-shop foundations.
- Phone foundations include contacts, messages, calls, notifications, calendar/reminders, camera/gallery and My Plans.
- Computer foundations include local browser, email, files/workspace, learning and substantial offline game/project loops such as Harbour Days and Last Stand.
- Journal/history, family calls, resident schedules, off-screen routine ledger, social memories, pets, daily activities and festival activity outcomes.
- Existing Phase 6 implementation was accepted and its technical handoff recorded through PR #381. Phase 6 follow-through includes later visible feedback for lane clean-up, cooking, computer/gaming, outdoor activities, plant care and family-call history. PR #383 added inventory-aware kitchen feedback.
- Do not add generic RPG XP/attributes or duplicate invitation/objective systems. PRs #378 and #379 were closed unmerged for those reasons.
- A complete salary/job income loop and fully simulated businesses are not established by the README baseline. Treat those as gaps only if a current code audit confirms they remain missing and they are still in V1 scope.

### Presentation and assets
- Cinematic title and loading-screen work and animated coastal/logo assets were merged through PRs #387–#390.
- An arrival cinematic foundation exists: deterministic, skippable, captioned, with ambient presentation, camera drift and reduced-motion handling.
- Character presentation metadata, portrait entrance motion, blinking and procedural speaking overlays exist. These are foundations, not a complete character-animation system.
- The character animation pipeline document says proper independent facial/body animation requires layered source art or authored expression frames. OpenBone is a candidate, not an adopted runtime dependency; no complete authored rig is claimed.
- The repository contains 134 files under art-bible/characters. Presence in the Art Bible does not prove every file is reviewed, approved for a specific scene, exported or runtime-integrated.
- The current main tree has no production environment image files under public/images and no populated environment-art family in the Art Bible; the environment reference directory is present but no approved environment package is registered there. Title/loading SVG assets are not a substitute for playable location art.
- The older environment-continuity PR #1 is a stale documentation-only branch (55 commits ahead and 831 behind current main at this comparison). Preserve useful notes for selective salvage; do not merge it wholesale or treat its asset-review claims as current.
- Character-art upload is user-confirmed, but uploaded, inspected, approved, prepared and runtime-integrated remain separate statuses. Follow the current AGENTS.md hold rule unless Candy explicitly confirms that the inspection/integration hold is lifted. Do not re-upload or silently declare the art approved.

### Audio and Android
- Audio PR #153 is parked and substantially diverged. Its peaceful nature ambience prototype and research are not current-main integration. If resumed later, retain the explicit no-traffic/no-vehicle/no-horn rule and verify all source/licence and playback details.
- No verified installable Android APK/AAB or real-device acceptance is recorded. Android packaging, offline interruption tests, native landscape orientation and performance profiling remain final-phase work.

---

## 5. Active branches and disposition

| Work | Current state | Required handling |
|---|---|---|
| PR #371 — Chapter One | Draft; head 33b712a; 357 ahead / 48 behind; no exact-head workflow | Avi completes editorial/story gates. Preserve branch; controlled integration later. |
| PR #283 — Chapter Two | Draft; head 8c767e5; 995 ahead / 246 behind; no exact-head workflow | Do not expand until Chapter One passes. Then complete Chapter Two and route gates. |
| PR #382 — Phase 7 technical checklist | Merged | Use as the existing technical contract; do not recreate it. |
| PR #381 — Phase 6 acceptance/handoff | Merged | Phase 6 is accepted on main; do not reopen broad Phase 6 work without a demonstrated blocker. |
| PR #383 — kitchen inventory feedback | Merged | Preserve and reuse existing inventory-aware room feedback. |
| PR #387–#390 — title/loading presentation | Merged | Preserve current title/loading work; do not revive superseded menu branches. |
| PR #391 — reusable multi-character cutscene staging | Closed unmerged | Treat as a prior candidate, not integrated functionality. Reassess only during presentation phase. |
| PR #257 — Mira feature execution order | Draft and heavily diverged | Use its ordered-phase concept, but current-main handoff and this plan supersede stale progress numbers. |
| PR #1 — environment continuity register | Draft and heavily diverged | Reference only; selectively rebuild useful material on current main when art production starts. |
| PR #220/#225 — older menu/settings branches | Open/stacked and diverged; title/loading work has since merged through #387–#390 | Reconcile for unique useful changes before closing; do not merge stale branches wholesale. |
| PR #153 — audio foundation | Draft, parked and diverged | Keep parked until the later presentation/audio phase; no audio integration now. |

The above comparisons are against the inspected main baseline and are snapshots. Refresh before any branch operation. Never rebase, force-push, merge or transplant a diverged story branch without a file/commit-level integration plan.

---

## 6. Joint execution workflow

Every work item follows this sequence:

1. **Select one deliverable.** The earliest incomplete item in the active phase takes priority. New ideas go into a backlog unless they fix a critical blocker or Candy changes the order.
2. **Inspect current main and related branches.** Identify existing code, tests, assets, dependencies and overlapping PRs before creating a branch.
3. **Write a short contract.** State player-visible behaviour, owner, scope, inputs/outputs, persistence, failure states, accessibility/performance expectations and acceptance tests.
4. **Assign one accountable owner.** Avi owns narrative/art/design; Mira owns technical implementation. Shared work has one owner per layer and an explicit handoff.
5. **Implement one vertical slice.** Avoid broad speculative audits, duplicated systems, placeholder-only screens and unrelated refactors.
6. **Verify the exact head.** Run relevant focused tests, full story/relationship validation, full test suite, typecheck and production build as applicable. Check the workflow against the exact SHA.
7. **Review against acceptance.** Avi checks product/story/art coherence and confirms whether the player-facing requirement is met. Mira records technical evidence and limitations. No claim of runtime integration based on file presence alone.
8. **Integrate safely.** Keep narrative and technical commits separable. Use clean branches from current main; transplant only approved content and mechanical changes. Resolve narrative conflicts with Avi, not by guessing.
9. **Update records.** Update the owning spec, asset register, roadmap and CHATGPT-HANDOFF.md as applicable. Record merged versus unmerged status accurately.
10. **Move to the next item.** Do not ask Candy for permission after every ordinary task. Send concise updates only at meaningful milestones.

### Required task card
Each PR or handoff should state:
- Deliverable and player-facing result.
- Accountable owner and supporting owner.
- In-scope and out-of-scope files/systems.
- Dependencies and current-main base SHA.
- Acceptance criteria and regression coverage.
- Exact branch/head and workflow evidence.
- Known limitations and next handoff.

---

## 7. Sequenced project roadmap

### Gate A — Chapter One completion (Avi)
Only Chapter One story work. Finish the gates in Section 3. Mira does not start new gameplay feature work or touch authored story files. Critical production/CI infrastructure fixes may be made only when they unblock the story gate and remain isolated.

### Gate B — Chapter Two completion (Avi)
Only Chapter Two story work after Gate A. Finish the route length, chronology, knowledge, continuity, resident ownership, voice, pacing and verification gates. Preserve the seven-choice structure and no-filler rule.

### Gate C — Controlled story integration (Avi + Mira)
After both chapters pass:
- Avi supplies approved story heads and a content-to-runtime integration map.
- Mira creates clean integration branches from current main and handles mechanical/runtime adaptation, route resolver wiring, schedules, location/presence, objective lifecycle, save/load, journal and regression coverage.
- Avi decides any conflict involving authored meaning, scene order, choices, flags, character knowledge or canon.
- Run exact-head story validation, full tests, typecheck and production build. Verify Chapter One and Chapter Two content is actually reachable in the game, not merely present in docs or a branch.
- Keep the user’s first full playthrough reserved for the complete Android build.

### Gate D — Non-slideshow spatial environment vertical slice (Avi + Mira)
Begin after the story gates and integration window, using the existing systems rather than replacing them.

**First slice:** grandparents' home. Avi prepares a production-ready environment package and Mira integrates the interaction/navigation layer. The slice should include a coherent first-person arrival/exterior-to-veranda transition and a small connected interior route (living/dining/kitchen or other spaces selected from the existing home registry), with several meaningful hotspots and at least one stateful object interaction.

Avi's asset package should contain:
- A base first-person environment composition with stable location/scene IDs.
- Separate foreground/midground/background layers where they provide useful depth or camera movement.
- Transparent object/prop assets for interactive items, doors, cupboards, counters and state changes.
- Only necessary lighting/weather/time variants; prefer runtime overlays/tints when appropriate.
- Character cut-outs, expressions/poses and prop/hand layers where a scene needs them.
- Animation frame sequences or sprite sheets for specific authored actions; include frame order, frame timing, canvas size, anchor/pivot and loop/one-shot intent.
- A manifest: asset ID, filename, dimensions, format, transparency, layer order, anchors, location/scene, hotspot ID/bounds, destination, state conditions, visual references, status and intended use.

Mira's integration should provide:
- A scene/layer contract and local asset loading with offline fallback.
- Hotspot hit-testing and contextual interaction feedback.
- Room/doorway/location transitions with orientation and camera framing.
- State-driven object visibility and environment variants.
- Character placement, expression/pose selection and animation playback.
- Save-backed state only when a real persistent consequence is intended.
- Reduced-motion and low-performance fallbacks, touch-safe targets and mobile performance checks.

**Acceptance:** the player can move between connected views, interact with multiple objects/people, observe meaningful state changes, and return to see persistence where intended. It must not be one image plus Continue. Only after this slice works should the same conventions scale to the other five homes and public locations.

### Gate E — Complete environment and character presentation (Avi + Mira)
- Avi produces environment families location by location, maintaining the town's shared architecture, scale, materials, vegetation, lighting and weather continuity.
- Avi prepares character visual assets from approved identity references. The principal adult cast can receive scene-appropriate expression/pose sets; the eight newer household residents retain the current scope of one master portrait each unless Candy later approves more.
- For animation, begin with one character proof of concept. Use properly separated source layers or clean expression-frame swaps; do not distort a flattened portrait and call it a rig. Evaluate OpenBone only after a real layered rig can be authored and rendered. Do not add a runtime dependency without a working asset and measured mobile benefit.
- Build purposeful ambient loops (rain, foliage, steam, light, water only where geographically appropriate) and authored actions (door, hand/prop, posture, gestures). Avoid decorative motion on everything.
- Avi supplies visual frames and timing/anchor notes; Mira implements playback and performance-safe transitions.
- Adult CGs/intimate visuals are separate, adult-only, first-person and character-specific. No third-person Candy avatar, no minors, no family members and no coercive situations.

### Gate F — Remaining feature acceptance and audiovisual polish (Mira technical / Avi product direction)
Use the current main implementation and PR history as the baseline. Do not restart Mira's old Phase 0–6 work or duplicate completed systems. Audit only concrete gaps against the V1 product requirements and the newly integrated story/environment slice. Keep audio parked until this gate; then resume only the necessary, approved peaceful nature/home ambience work. No vehicle, traffic, horn or road-noise beds.

### Gate G — Whole-game acceptance (Avi + Mira)
- Full automated suite, story/relationship validation, typecheck and production build on the final integrated main candidate.
- Route and scene reachability, first-meeting recovery, save-slot migration, time advancement, schedules, objective/calendar/map, wallet/inventory, journal, home visits, phone/computer and activity integration.
- All visible controls work; no dead ends, broken navigation or misleading affordances.
- Representative landscape phone/tablet viewport checks, reduced motion, audio mute, offline operation and missing-asset fallbacks.
- A documented known-issues list; resolve critical blockers.
- No interim playtest request to Candy.

### Gate H — Android delivery (last)
Only after all previous gates:
- Reconcile the Android wrapper with final main.
- Landscape orientation, offline local assets, WebView lifecycle/back behaviour, safe areas and touch targets.
- Profile startup, memory, rendering and animation on real Android hardware.
- Test interruptions, backgrounding, app termination, low storage and save recovery.
- Produce and install a release APK/AAB and verify a complete playthrough.
- Candy's first full playthrough is at this final delivery stage.

---

## 8. Asset and animation production rules

- Art Bible sources and runtime exports are separate. Approved source art stays in art-bible; optimized, correctly sized local exports belong in the runtime asset tree.
- A generated image is not canon until reviewed/approved; an uploaded image is not automatically approved; an approved image is not integrated until the runtime demonstrably references it.
- Track statuses separately: proposed → generated/received → reviewed → approved → prepared/exported → committed → runtime-integrated → verified.
- Maintain consistent character identity, proportions, wardrobe, perspective, lighting and scale.
- No generic repeated stock-like backgrounds, inconsistent architecture, implausible props or clutter.
- Do not bake dialogue text or interface labels into artwork.
- Keep Candy in first-person POV.
- Use image sequences only where a real authored action needs them. Prefer efficient loops and reusable variants.
- Respect landscape-first Android composition, responsive crop/safe areas, local/offline loading, reduced motion and performance budgets.
- Environment assets must be tied to canonical locations and actual interactions, not produced as an unprioritised gallery.

---

## 9. Scope and backlog controls

- Version 1 story = Chapters One and Two only. Chapters Three–Seven remain preserved future expansion.
- Isha and Tara are friendship-only in this build; Kabir is a child.
- No puzzle, board-game or card-game mini-game additions.
- Do not add generic RPG XP/attributes or redundant objective/invitation systems.
- No audio work before the presentation/audio gate; peaceful nature/home sound only, never traffic/vehicles/horns.
- Do not restart, duplicate or merge stale branches wholesale.
- Do not add new systems merely to make progress look larger. Prefer finishing existing vertical slices.
- Any new feature request is appended to the backlog and does not interrupt the active gate unless it is a critical blocker or Candy explicitly changes priority.
- The aspirational “100 times better” target is judged by the finished experience, not by claims, word counts or checklist size.

---

## 10. Reporting and definition of done

Every milestone report distinguishes:
- Authored versus runtime-integrated.
- Uploaded versus reviewed/approved/prepared.
- Present in repository versus used by runtime.
- Implemented candidate versus exact-head verified.
- Merged versus open/unmerged.
- Automated verification versus manual/device verification.
- Estimated route words versus measured playtime.

A deliverable is done only when:
1. The player-facing behaviour matches the approved requirement.
2. The relevant content/assets are reachable through the actual runtime.
3. State, persistence and failure/recovery behaviour are correct where applicable.
4. Tests cover the important paths and pass on the exact commit.
5. Typecheck and production build pass where relevant.
6. Documentation/handoff and PR status are current.
7. Known limitations are stated honestly.

No background progress is implied. No milestone is declared complete without evidence.

---

## 11. Immediate assignments

### Avi
1. Continue Chapter One on PR #371 only; do not start Chapter Two until Chapter One passes its story gates.
2. Complete the full voice/presentation, continuity, route-accessibility, pacing and choice audit; repair the route-metric test performance and regenerate exact-head route counts.
3. Reconcile the current branch against main using a controlled integration plan only after the story gates pass. Do not merge/rebase the diverged branch wholesale.
4. Then finish Chapter Two on PR #283, preserving the seven major choices and measuring the current selected route.
5. After both chapters pass, lead the approved technical integration and begin the grandparents' home environment vertical slice.

### Mira
1. Treat PR #382's Phase 7 technical checklist and the current technical handoff as the completed readiness baseline; do not recreate them.
2. Do not edit or rebase Avi's active story branches, story source, dialogue, beat IDs, choices or narrative documents.
3. Do not start new feature expansion, point-and-click integration, environment rendering, character-art processing or audio while the two story gates are active. Preserve existing main functionality and handle only critical technical blockers that are isolated and necessary.
4. Keep the technical integration contracts ready. When Avi posts the approved Chapter One/Two integration handoff, create a clean branch from the then-current main, transplant only approved content/technical commits, implement runtime integration and regression tests, and report exact-head evidence.
5. After story integration, take the technical side of the grandparents' home spatial vertical slice: renderer/layers, hotspots, transitions, state changes, animation playback and Android-safe performance. Avi supplies the art packages and scene manifests.
6. Continue the remaining technical phases only in the order and scope defined above. Do not revive closed/redundant PRs or parked audio/menu branches without a current-main reconciliation.

### First joint checkpoint
The first handoff after this plan is accepted is not a new feature. It is a short confirmation from Mira that she has read the plan, understands the story-first V1 boundary and will hold new feature/integration work until Avi's Chapter One/Two gates and integration handoff. Any concrete technical blocker should be listed with the exact file/interface and evidence, not used to reopen a broad audit.

---

**End of draft.** This plan is intended to reduce coordination overhead and turn the existing work into a sequence of finished, verifiable player-facing milestones.


## 12. Visual quality and ownership override — 29 December 2026

Candy's two supplied game-menu references establish a higher presentation target. They are references for composition, polish, character presence and animation only; do not copy their characters, logos, artwork, UI identity or proprietary assets.

**The current title/loading screenshots are not accepted as the final quality level.** They show a web-page-like menu treatment and broken image placeholders. HTML/CSS may remain implementation technology, but the rendered game viewport must read as a deliberately art-directed commercial game, not a responsive website or dashboard.

### Main-menu quality target
- Canonical composition is landscape 16:9, then adapted deliberately to narrow landscape Android screens. Portrait browser screenshots are not the design target.
- Use a full-bleed, original, richly detailed coastal-Karnataka environment with believable materials, props, lighting, depth and atmosphere.
- Feature one established adult character as a major visual focal point, integrated into the environment at deliberate scale. A row of small profile cards is not a substitute.
- The character should have genuine Live2D-style 2D animation or an equivalent properly authored layered rig/frame system: subtle breathing, natural blinking, small head/eye movement and hair/accessory response where the source art supports it. A flattened portrait wobble, procedural stickers or CSS scale loop is not completed character animation.
- The menu controls should feel designed into the game composition, with a distinctive readable panel/group and clear hierarchy. Avoid generic web cards, dashboard tabs, oversized landing-page buttons and browser-like headers.
- The title, character, environment and menu must form one coherent composition. Loading/boot presentation must share that visual identity.
- Broken-image icons, missing logos, blank placeholders and unresolved asset paths are release-blocking visual defects. Do not conceal missing art with arbitrary stock images or more CSS decoration.
- Preserve actual menu actions and save safety. Do not add fake Gallery/Extra/Wiki/online actions merely because a reference game has them.

### Visual acceptance gate
1. Review the complete menu in a true 16:9 game viewport and a narrow landscape-phone viewport.
2. Verify every image, font and animation asset loads from the built/deployed runtime path, with no broken images or asset errors.
3. Review focal character, face, silhouette, environment detail, typography, hierarchy, contrast and safe areas at actual game scale.
4. Verify genuine authored animation and reduced-motion/low-performance fallbacks. A still image or whole-image wobble does not satisfy the rig requirement.
5. Verify all existing menu actions, save/continue conditions, touch/focus states and offline loading.
6. Include before/after screenshots and a short animation proof in the implementation PR. Automated tests are necessary but do not replace visual review.

### Revised sequence after story completion
Add a **title/loading visual proof** after Chapter One, Chapter Two and controlled story integration, before scaling the grandparents' home environment slice. Avi creates the original environment key art, featured-character source layers/expressions, animation source material, title/logo artwork and manifest. Mira integrates only the approved package into the existing runtime: local asset loading, composition, existing menu-state wiring, authored animation playback, responsive landscape handling, reduced-motion fallback and performance checks. Start with one character proof; OpenBone remains a candidate only until a real rig is rendered and mobile performance measured.

### Immediate assignments and workload limit
**Avi:** continue Chapter One on PR #371, then Chapter Two on PR #283. After both pass and are integrated, produce the title/loading art package and first character animation source to the quality gate above, then continue environment production. Avi owns all creative direction and visual assets.

**Mira:** one small immediate technical task only — inspect the existing title/loading asset references and the build/deployment output implicated by the broken-image placeholders in Candy's screenshots. Identify and fix only a concrete path, bundling or deployment-root defect in existing local assets. Preserve current menu design and behaviour. Do not redesign UI, create/source artwork, start a renderer project or add an animation dependency. Add a focused regression check, run exact-head verification and report the cause and evidence. If no repository-side defect is reproducible, report the finding and stop. Then return to the story-first hold: no feature expansion or environment integration while Avi completes Chapters One and Two.

After story integration and Avi's art handoff, Mira owns technical integration of the approved title/loading package. Then she takes the technical side of the grandparents' home spatial vertical slice. She is not being assigned visual production or an oversized parallel feature list.

This override updates the menu quality standard and the immediate technical assignment; it does not change Version 1's Chapter One → Chapter Two story boundary or revive 3D free-roam.
