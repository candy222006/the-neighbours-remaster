# Development workflow

This document turns the agreed Gemini workflow recommendations into repository practice. It applies to technical work and authored story work without changing the project's creative ownership or chapter scope.

## 1. One bounded task at a time

- Select one independently verifiable task per implementation pass and commit. Do not combine story writing, engine/UI work, asset conversion and Android packaging in one change.
- Work can continue directly to the next sensible task after a successful verification; this is not an approval checkpoint.
- Before editing more than two files, write a short 4–5 point plan naming the files, dependencies, expected behaviour and edge cases. Keep the plan in the active handoff or PR.
- Do not touch unrelated story, character, save, art or gameplay files to make a task easier.

## 2. Three-strike stop rule

A strike is one genuine, distinct attempt to fix the same blocker followed by a fresh relevant verification. Re-running unchanged CI, repeating the same edit, or changing wording without addressing the failure is not a new attempt.

After three consecutive failed genuine attempts on the same blocker:
1. Stop editing that area.
2. Record the exact command/workflow, commit SHA, failure output, and the three attempted remedies in `docs/CHATGPT-HANDOFF.md`.
3. Preserve the branch and current working state.
4. Do not make further attempts on that blocker until the user gives direction. Independent work may continue only when it does not depend on or alter the blocked area; do not silently loop or widen scope.

## 3. Story and source safety

- Version 1 authored story scope on `main` is Chapters One and Two. Both are integrated; Chapter Two runs through the daily-life/resolver layer after Chapter One. Chapters Three–Seven remain drafts, not integrated runtime content, and require their own approved story pass. The current authorized technical workstream is the Phase 4 phone-ecosystem audit; do not divert it into Android packaging, which remains the final delivery gate.
- Story branches remain separate from technical-tooling branches. Do not rebase, cherry-pick, merge, retarget or mark a story PR ready without the user's explicit authorization.
- A scene reference is not proof of reachability. Run the story-graph linter and preserve explicit external-entry roots for scenes entered by event resolvers.
- Before a major story merge, create a dated backup tag for the current `main` head. Then verify save-slot compatibility/migrations, scene references, route reachability and the complete CI suite on the exact candidate commit.
- Never count a terminal scene as a dead end merely because it has no outgoing edge; intentional endings must remain distinct from orphaned or unreachable scenes.

## 4. Developer drawer

- The developer drawer is available only in Vite development builds.
- It runs in a reversible in-memory sandbox: opening it snapshots the active state, developer changes do not write to localStorage, and closing it restores the exact prior state.
- It may jump to a known runtime scene, set the in-game day/period, inspect/toggle flags and inspect/edit relationship dimensions.
- It must not create a third-person Candy avatar, add production UI, alter save schemas or leak into production bundles.

## 5. Story graph validation

`npm run lint:story-graph` checks the currently integrated runtime chapter for:
- Missing `next` and choice destinations.
- Orphaned scene nodes after accounting for the chapter opening and explicitly configured external resolver entry points.
- Contradictory or unresolved required-flag gates.
- A summary of intentional terminal scenes (which are not automatically errors).

The current graph linter inspects the `chapterOneStory` beat graph; its latest mainline result is 273/273 scenes reachable. Chapter Two is integrated on `main`, but its authored moments are delivered through resolver/event modules and the daily-life layer rather than one contiguous `Beat` graph. Do not describe it as screenplay-only. Its trigger conditions, date windows, choice outcomes, activity links, journal/memory consequences and save restoration are covered by Chapter Two-specific and cross-system tests. When adding resolver-based story moments, add focused tests for availability, prerequisites, expiry/recovery, one-time completion, destination access and save/load; extend the graph linter only if the runtime architecture gains a graph representation for those resolvers.

## 6. Android WebView smoke-test gate

The repository currently contains Android delivery notes but no Capacitor project or installable wrapper. Do not claim a WebView test has run until that wrapper exists.

When Android integration is authorised after both story gates:
- Keep Android work on a separate `android-webview-smoke` branch.
- Test the production build in the actual Android WebView, landscape lock, safe-area insets, system back behaviour, offline cold start, interrupted/resumed app state, all five save slots and migrated saves.
- Record emulator/device model, Android/WebView versions, build SHA, test results and any screenshots/logs.
- A browser preview or CI build is not an Android device test. APK delivery is not complete until an install and smoke test succeeds.

## 7. Asset manifest and WebP pipeline

- The manifest includes `public/assets` plus files explicitly imported by runtime source (currently the three character portraits in `art-bible/characters`). The rest of `art-bible` remains reference/authoring material.
- Missing runtime imports fail validation unless they are intentionally recorded in `scripts/asset-deferred-references.json` with a reason. The current allowlist is empty: the stale title-environment image reference was removed because the file is absent, and the generated manifest now has no deferred references. Do not reintroduce a dead image URL or substitute unrelated animated art for approved environment artwork.
- Keep a generated asset manifest with path, file type and byte size. Regenerate it when runtime assets change; CI should detect a stale manifest.
- New photographic/illustrated raster assets should use WebP when visual quality and transparency requirements permit. Keep SVG for vector art and PNG only where alpha fidelity or source requirements justify it.
- Optimise only approved runtime assets. Never bulk-convert or overwrite source/reference art. Preserve originals in the art-bible/source workflow and compare visual quality before promoting an optimised file.
- The conversion command must fail clearly when `cwebp` is unavailable; it must never silently copy or relabel a file as WebP.

## 8. Handoff format

Keep the active `docs/CHATGPT-HANDOFF.md` to 50 lines or fewer. It must state:
- Active task and branch.
- Exact base/head commit and PR, if any.
- Completed work and files changed.
- Exact tests/CI run and result, or explicitly say pending/not run.
- Blockers and the next bounded task.

Move completed historical handoff snapshots to a dated archive rather than allowing the active handoff to grow indefinitely. Never claim a background task continued while the conversation was inactive.
