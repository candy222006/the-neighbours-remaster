# Active project handoff — 1 January 2027

## Read first
- `AGENTS.md`
- `docs/PROJECT-MASTER-PLAN-AND-CONTINUITY-2027-01-01.md` — current consolidated project plan and canon/production authority.
- `docs/DEVELOPMENT-WORKFLOW.md`
- Relevant owning specs and current source/tests.

## Current state
- Repo: `candy222006/the-neighbours-remaster`; default branch: `main`.
- Main snapshot: `cd291a35ef42a31ec2497ff017a740ec66dc22c9`.
- Chapters One and Two are integrated; do not start Chapter Three as a substitute for the current approved work.
- Phase 4 phone ecosystem is accepted within its documented authored scope. Phase 5 work is active; Last Stand's first tactical/visual foundation merged via PR #475 and awaits human gameplay feedback.
- Current game Verify #53145451475 passed. Pages deploy #53145451418 failed on the same main commit; inspect before claiming deployment success.
- No APK, physical Android/WebView acceptance, human timed campaign run or complete audio system is claimed.

## Current creative production order — Candy confirmed 1 Jan 2027
1. Six individual house exteriors: grandparents, Ananya, Devika, Meera, Shetty, Nayak.
2. After all six exteriors, produce interiors for all six houses, one house at a time.
3. After all six house interiors, produce loading screen and main menu.
4. Produce remaining required locations.
5. Character asset production follows the environment/location phase.
- This supersedes older title/menu-first and single-house-first sequences. Do not use Blender as a required pipeline; target finished 2D illustrated scene art.
- Distinguish the six house designs. Do not reuse one template for all.

## Product and creative invariants
- Android-first, landscape-first, offline-capable 2D visual novel/life simulation; first-person Candy POV; no third-person Candy avatar or 3D free-roam.
- Vite + TypeScript + DOM/CSS + Anime.js; Android WebView intended, not yet accepted on a physical device.
- Bespoke artistic game-fitting UI icons; no Lucide/generic icon library. PR #483 is open/draft, not merged.
- English primary; Kannada in natural context and Romanised in player-facing text.
- Ananya (34), Meera (28), Devika (34) are core neighbour relationship leads. Isha (19) and Tara (18) are friendship-only; Rohan is a gradual friendship arc. Candy stays at paternal grandparents' existing home.
- No unapproved generated/sourced art in runtime. Candy retains final art/canon approval.

## Roles and working rules
- Candy: project owner, final authority on consequential canon/creative decisions and art approval.
- Avi: end-to-end delivery, narrative/creative/environment direction and coordination.
- Mira: technical systems, UI mechanics, persistence, tests and implementation; no silent story/canon changes.
- Research first; inspect main/PRs/source; one bounded task/branch/PR; exact-head verification; no workflow floods. After three genuine failed attempts on one blocker, stop and record evidence.
- Keep this handoff at 50 lines or fewer. Archive snapshots rather than append history here.

## Relevant open PRs (refresh before action)
- #483 bespoke gameplay icon controls/quick menu — draft; exact-head Verify pending.
- #470 grandparents' house environment specification — open, unmerged proposal.
- #399 older master execution plan — draft and conflicts with current environment-first sequence.
- #257 older execution-order draft — stale; use the current master plan instead.

## Active documentation task
- Branch: `avi/project-continuity-reset-2027-01-01` (this PR's exact head is recorded in the PR).
- Add the consolidated plan, update the handoff and startup pointers, and align the asset plan with the six-house sequence.
- Next after documentation integration: audit existing Art Bible/runtime assets and six-house location/room registries; produce the exterior specification set before generating any candidate.
