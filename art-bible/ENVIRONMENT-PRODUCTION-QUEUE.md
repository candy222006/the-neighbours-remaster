# Environment Production Queue

Status: active working queue. This is a record of evidence and dependencies, not a promise of background work.
Scope: environment artwork, location continuity and art-bible records. Character portrait production remains user-owned.

## Current evidence review

| Source | Current status | Next action |
|---|---|---|
| `bg01_grandparents_house_exterior.png` | Present; not yet visually verified in this pass | Inspect only after the user confirms the current upload batch is complete; reconcile before locking exterior/floor count |
| `bg02_grandparents_living_room.png` | Visually inspected; reference/review pending | Reconcile the rear-right opening with the eventual floor plan |
| `bg03_grandparents_kitchen.png` | Visually inspected; reference/review pending | Reconcile the right-side covered exterior opening |
| `bg05_provision_shop.png` | Visually inspected; reference/review pending | Build approach/reverse views only after street context is established |
| `bg06_tea_stall.png` | Visually inspected; reference/review pending | Establish junction geography before connected views |
| `bg07_green_walking_path.png` | Present; not yet visually verified in this pass | Inspect only after the user confirms the current upload batch is complete; compare with the Chapter One green-edge route |
| `bg08_town_square.png` | Present; not yet visually verified in this pass | Inspect only after upload completion; do not assume it is the Saturday gathering venue |
| `bg09_market_street.png` | Present; not yet visually verified in this pass | Inspect only after upload completion; compare with the Chapter One market description |
| `bg10_lakeside.png` | Visually inspected; reference/review pending | Lake identity is supported; name, map position and route remain open |

Newly uploaded files are hands-off until the user explicitly says the upload batch is complete. Do not inspect, edit, rename, move, replace or reorganize them before that signal.

## Completed documentation and consistency work

- Added an evidence-based first-week town route framework from the world bible and Chapter One story bible.
- Added individual continuity records for the provision shop, tea stall and lakeside.
- Recorded observed anchors for the existing grandparents' living room and kitchen.
- Reconciled the Chapter One shared-corner description with the entrance-only notice-board rule.
- Corrected the Rao home record so the upper floor and Candy's guest-room floor are not treated as established.
- Aligned `docs/CHARACTER-BIBLE.md` ages with the current Chapter One story bible: Ananya 34, Meera 28, Devika 34.
- Clarified the character-art handoff: Ananya is complete; only Meera and Devika remain in the user's portrait-generation batch. Existing Meera/Devika files are retained as references until the new versions arrive.
- Added the canon/evidence hierarchy so observed, proposed, unresolved and approved details are not confused.
- Separated Android UI orientation from environment-source composition: the UI may be portrait-friendly while environment source plates remain horizontal 16:9, following the user's later direction.
- Audited the neighbourhood spatial records and withdrew unsupported exact inter-house distance bands.
- Corrected the Rao plot description so its floor count remains unresolved, matching the dedicated Rao home record.
- Rewrote the shared green-space record to distinguish Chapter One's established entrance corner and green-edge path from unverified loop, central-swale and footbridge proposals.
- Removed an unsupported central-swale requirement from the rejected-overview guidance; future overviews must show only the broad green tract, separated homes and gently curving local road, with the green-edge drainage feature visible only when justified by camera geography.
- Removed unverified south-west/south-east connector assumptions and replaced compass-bearing scene labels with neutral residential-entry/road IDs.
- Updated the town evidence register to reflect the actually inspected provision-shop, tea-stall and lakeside images while keeping their geography unresolved.

## Visual-study status

- One entrance-side shared-corner study was generated. It is 1672 × 941, approximately 16:9, and remains review pending. It is not in the repository and is not runtime-ready.
- Neighbourhood-overview experiments were rejected because they drifted into a compact subdivision/central park presentation. Do not reuse them. No overview asset is approved.

## Next production order

1. Wait for the user's explicit upload-complete signal before inspecting any newly uploaded files.
2. After that signal, review the remaining environment references, especially the Rao exterior, green path, town square and market street, recording only directly observed details.
3. Reconcile the Rao house exterior with the observed living-room and kitchen anchors before generating connected views.
4. Confirm the green-path image's relationship to the Chapter One green-edge route before producing its reverse/approach views.
5. Establish the town square and market street as distinct locations; do not assume the square is the Saturday gathering venue.
6. Once each base view has an approved reference, produce physically connected camera angles and weather/time variants.
7. Keep the two reserved household properties unnamed and visually distinct without assigning residents.
8. Resume runtime asset integration only when coding is explicitly restarted.

## Hard stop conditions

Do not create a canonical image when its camera position, fixed anchors, destination connection or location identity is unknown. Do not make up missing plot residents, business names, street names, floor plans, house adjacency, exact distances, or lake routes. If a detail cannot be supported by the source documents or a reviewed reference, leave it unresolved.
