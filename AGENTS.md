# Agent instructions — THE NEIGHBOURS

This repository is the source of truth for the game. Do not rely on chat history, saved memory, or an old exported master-plan document as a substitute for inspecting the current repository.

## Required startup procedure

Before planning or changing anything in a new chat/session:

1. Read this file.
2. Read `README.md`.
3. Read `docs/PROJECT-MASTER-PLAN-AND-CONTINUITY-2027-01-01.md` as the consolidated current project plan.
4. Read `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md`.
5. Read the relevant design/canon documents before touching story, characters, world, dialogue or visuals:
   - `docs/GAME-DESIGN.md`
   - `docs/WORLD-BIBLE.md`
   - `docs/CHARACTER-BIBLE.md`
   - `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`
   - the relevant chapter/story and interaction specifications.
6. Inspect the latest `main` commit, current open pull requests, and the latest GitHub Actions result. Handoff notes are a starting point, not proof that status has not changed.
7. Inspect the actual source and tests related to the task. Never infer implementation from a roadmap checkbox alone.

If any document conflicts with current code or another document, do not silently choose. Establish whether it is canon, implementation, a proposal, or stale status; then reconcile the documentation additively and explain the discrepancy.

## Product and design invariants

- Android-first, landscape-first, offline-capable 2D visual novel/life simulation. Landscape is the canonical target orientation; do not revert to portrait.
- First-person Candy POV. Candy is a 20-year-old man, 5'9". Never add a third-person player avatar/portrait.
- The earlier 3D/Three.js direction was abandoned. Do not reintroduce 3D free-roam or fake movement controls.
- Contemporary fictional coastal Karnataka town; English is primary, with natural character-specific Kannada-English code-switching.
- Preserve established character ages, relationships, household details, story continuity and the user's approved canon. Do not invent a replacement canon to make implementation easier.
- The six principal neighbourhood homes are exactly: the paternal grandparents' existing home, Ananya's, Devika's, Meera's, the Shetty family's and the Nayak family's. Candy lives in his paternal grandparents' property; he does not own it.
- Isha Shetty and Tara Nayak are friendship-only in the current build. Do not add romance routes/flags for them.
- Asset-upload hold was explicitly lifted by Candy on 31 December 2026. Character reference images are available; no dedicated environment/location library has been supplied. Preserve uploaded references and treat all new generated/sourced artwork as review-only until Candy explicitly approves it.
- Android packaging/release is the final milestone. Do not start APK packaging during current gameplay/system work.

## Working and collaboration rules

- Follow [`docs/DEVELOPMENT-WORKFLOW.md`](docs/DEVELOPMENT-WORKFLOW.md): one bounded task per implementation pass/commit; write a 4–5 point plan before editing more than two files; after three genuine failed attempts on the same blocker, stop and document the exact evidence in the active handoff.
- Keep the active handoff at 50 lines or fewer; move historical snapshots into a dated archive. Record exact branch/head/PR and exact-head verification.
- Use the development-only reversible Dev Drawer for temporary inspection; it must not persist sandbox edits or exist in production builds.
- Run `npm run lint:story-graph` with story tests. Resolve broken destinations and unreachable/orphaned scenes, accounting for externally-entered resolver scenes.
- Keep Android WebView smoke testing separate from browser CI. Do not claim it has run until an actual Android wrapper/device is tested.
- Runtime assets must have a current generated manifest; optimise approved runtime images to WebP only after visual comparison, never bulk-convert art-bible sources.

- The user is the creative director but expects the assistant to make sensible implementation decisions independently. Avoid repeatedly asking for approval on small details.
- Do not restart or replace the project when the task is to continue it. Reconcile with current code and preserve working systems.
- Prefer coherent, tested systems and meaningful gameplay over shallow placeholder screens or inflated feature counts.
- Do not claim a feature is complete because a button or mock screen exists. Verify interaction, persistence, consequences and tests.
- Never claim CI, build, playtest, APK, device performance or playtime success without direct evidence from the current run.
- Do not modify, remove or overwrite unrelated user work. Do not erase existing master-plan material when updating it; add dated status and correct only what is demonstrably outdated.
- Keep code, design canon, implementation status and future proposals distinct.

## Required close-out / handoff update

After each meaningful implementation task:

1. Run the relevant tests and the full repository verification workflow where possible.
2. Record the exact commit/PR, files changed, tests run and results in `docs/CHATGPT-HANDOFF.md`.
3. Update the current task and next action there. Do not leave a completed task listed as pending.
4. Record any new canon or technical decisions in their owning documentation as well as the handoff.
5. State what is merged versus only on a branch/open PR.
6. Leave the repository in a state where another assistant can continue without needing the previous chat.

The handoff must stay concise enough to scan but specific enough to resume work. Always refresh it from the repository before trusting it.
