# Research Before Implementation — THE NEIGHBOURS

**Status:** Required production practice  
**Applies to:** Avi and Mira, every substantial feature, enhancement, refactor, audiovisual task and delivery-stage task  
**Project:** `candy222006/the-neighbours-remaster`

## Purpose

Before building a substantial task, understand how the same problem has been solved in established visual novels, adult-oriented visual novels where relevant, official engine documentation and suitable open-source projects. Use the findings to make a better version that fits THE NEIGHBOURS. Research is a short engineering/design gate, not an excuse for endless planning.

## Required research pass for each task

1. **Reconcile the task.** Refresh current `main`, open PRs, exact branch heads, existing source, tests, save contracts and the acceptance gap. Do not research or build a feature that already exists without identifying a real defect or depth gap.
2. **Read primary technical sources.** Consult the relevant official engine/browser/platform documentation, standards and API guidance for the specific task.
3. **Inspect open-source implementations.** Prefer at least two relevant projects when available. Read actual source, tests, schemas or architecture docs—not only repository descriptions. Record each project's license and version/revision where practical. If only one suitable implementation exists, say so.
4. **Study the VN design problem.** For narrative-facing tasks, inspect relevant public developer notes, feature descriptions, postmortems or game examples from established visual novels. Include adult-VN references when the task touches romance, relationships, intimate scenes, scene unlocks, CGs, replay, phone/journal/gallery systems or adult presentation. Distinguish directly observed player-facing features from speculation about proprietary internals.
5. **Translate findings into this project.** Record what to adopt, adapt or reject; map it to the current architecture and canon; identify performance, accessibility, offline, persistence, asset and licensing implications.
6. **Define the smallest justified slice.** Add acceptance criteria and regression tests before implementation. Avoid technology additions or framework migrations unless the research demonstrates a concrete benefit that outweighs complexity.
7. **Implement and verify.** Work from fresh current `main`, keep one owner per slice, test the exact PR head, and record what remains untested.

For small isolated fixes, use a proportionate targeted research check rather than a large report. A substantial task must have a durable research note under `docs/research/` before or alongside its implementation PR. No substantial implementation begins until that task's research note identifies the problem, evidence, applicability and acceptance criteria.

## Required research-note format

- Task, owner, date, current-main SHA and acceptance gap.
- Relevant current files/tests and what already exists.
- Primary technical sources.
- Open-source repositories inspected, exact files inspected, licenses and useful patterns.
- VN/adult-VN references where relevant; label public observation, developer statement and technical fact separately.
- Adopt / adapt / reject decisions with reasons.
- Proposed implementation and technology, including why it fits the existing Vite + TypeScript + DOM/CSS architecture.
- Acceptance criteria, tests, risks, accessibility/offline/save implications and known unknowns.
- Attribution/licensing notes. Never copy third-party assets or code without confirming compatible terms and attribution obligations.

## Visual-novel and adult-VN research lens

Apply the parts relevant to the task; do not force every item into every feature.

- **Character-led routes:** distinct character motivations and voices; route progression should emerge from accumulated interactions and meaningful decisions, not a single affection counter.
- **State modelling:** separate relationship dimensions, knowledge/memory, route commitment, explicit scene consent, scene completion and gallery unlock state. A numeric relationship value must not silently imply permission or unlock intimacy.
- **Choice craft:** choices should occur where player input matters and should produce proportionate near-term consequences. Prefer conditional scenes and thoughtful recombination over exponential branching or filler.
- **Adult intimacy:** all participants must be adults; mutual interest is not blanket consent. Use a clear opt-in at the scene boundary, ongoing check-ins, a genuine stop/defer path, meaningful aftermath and later continuity. Friendship-only routes must remain coherent and rewarding. Respect each character's agency and boundaries; no coercion, leverage or impaired consent.
- **Presentation:** research layered character/background composition, expression and pose changes, framing, transitions, pacing, scene-specific CGs and cinematic staging. Keep first-person Candy POV and established visual canon.
- **Player conveniences:** evaluate history/backlog, save/load, rollback where safe, skip-read, auto, replay, gallery/unlock logic, spoiler handling and robust save migration.
- **Audiovisual craft:** evaluate separate music/ambience/SFX/voice controls, scene-aware transitions, lifecycle cleanup, interruption handling, reduced-motion options and missing-media fallbacks.
- **Life-sim integration:** a VN feature should connect to world time, schedules, locations, phone/computer, journal, memory and save slots only where that connection adds believable player value.

## Technology policy

- Learn from engines such as Ren'Py and web-native projects such as Monogatari, but do not assume their runtime or language should replace ours.
- Prefer typed data contracts, deterministic state transitions, data-driven content, reusable presentation primitives, explicit asset manifests and automated structural audits where they solve a demonstrated problem.
- Keep offline-first operation, Android landscape/touch constraints, existing save-slot isolation and migration compatibility central.
- Profile or measure before introducing expensive rendering, animation, storage or dependency machinery.
- Never add a placeholder screen, superficial meter, generic feature or dependency merely to make the technology stack look more advanced.

## Research quality and safety

- A source's marketing page is not proof of its internal implementation. Inspect code/tests/docs when claiming technical behaviour.
- Commercial adult games are useful for studying player-facing design and developer commentary, but their proprietary source code is not assumed available or copied.
- Open-source licenses differ. Treat MIT/GPL/other licenses as legal constraints, not as blanket permission to transplant assets or code into this project.
- Research must not override Candy's canon, scope decisions, character boundaries, asset-upload hold or release sequence.
- Keep research concise and actionable; after the pass, start the work rather than repeatedly reopening settled decisions.
