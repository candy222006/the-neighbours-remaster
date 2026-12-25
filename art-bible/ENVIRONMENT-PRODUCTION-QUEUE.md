# Environment Production Queue

Status: active working queue. This is a record of evidence and dependencies, not a promise of background work.
Scope: environment artwork, location continuity and art-bible records. Character portrait production remains user-owned.

## Current evidence review

The user has explicitly confirmed that the latest upload batch is complete. The upload hold is lifted for that batch. Character artwork remains user-owned and is not part of the environment review.

| Source | Current status | Next action |
|---|---|---|
| `bg01_grandparents_house_exterior.png` | Present; visual inspection still pending | Inspect and reconcile before locking exterior orientation or floor count |
| `bg02_grandparents_living_room.png` | Visually inspected; reference/review pending | Reconcile the rear-right opening with the eventual floor plan |
| `bg03_grandparents_kitchen.png` | Visually inspected; reference/review pending | Reconcile the right-side covered exterior opening |
| `bg05_provision_shop.png` | Visually inspected; reference/review pending | Build approach/reverse views only after street context is established |
| `bg06_tea_stall.png` | Visually inspected; reference/review pending | Establish junction geography before connected views |
| `bg07_green_walking_path.png` | Present; visual inspection still pending | Compare its visible landscape and path with the Chapter One green-edge route |
| `bg08_town_square.png` | Present; visual inspection still pending | Record only visible town-scale and architectural anchors; do not assume it is the Saturday gathering venue |
| `bg09_market_street.png` | Present; visual inspection still pending | Compare visible street character with the Chapter One market description |
| `bg10_lakeside.png` | Visually inspected; reference/review pending | Lake identity is supported; name, map position and route remain open |

A binary-image retrieval attempt for the remaining four references failed in the current session, so none of those images is claimed as visually reviewed. Retry them individually through a working image retrieval path before recording visual observations.

## Completed documentation and consistency work

- Added an evidence-based first-week town route framework from the world bible and Chapter One story bible.
- Added individual continuity records for the provision shop, tea stall and lakeside.
- Recorded observed anchors for the existing grandparents' living room and kitchen.
- Reconciled the Chapter One shared-corner description with the entrance-only notice-board rule.
- Corrected the Rao home record so the upper floor and Candy's guest-room floor are not treated as established.
- Aligned `docs/CHARACTER-BIBLE.md` ages with the current Chapter One story bible: Ananya 34, Meera 28, Devika 34.
- Refreshed the asset register after the latest upload batch: family and Nandini artwork are accounted for, Devika/Meera legacy references are retained pending their proper sets, and Ananya's duplicate expression index was corrected without changing image blobs.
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

1. Retry visual inspection of the Rao exterior, green path, town square and market street individually; if image retrieval remains unavailable, keep their visual facts unresolved.
2. Reconcile the Rao house exterior with the observed living-room and kitchen anchors before generating connected views.
3. Confirm the green-path image's relationship to the Chapter One green-edge route before producing its reverse/approach views.
4. Establish the town square and market street as distinct locations; do not assume the square is the Saturday gathering venue.
5. Once each base view has an approved reference, produce physically connected camera angles and weather/time variants.
6. Keep the two reserved household properties unnamed and visually distinct without assigning residents.
7. Resume runtime asset integration only when coding is explicitly restarted.

## Hard stop conditions

Do not create a canonical image when its camera position, fixed anchors, destination connection or location identity is unknown. Do not make up missing plot residents, business names, street names, floor plans, house adjacency, exact distances, or lake routes. If a detail cannot be supported by the source documents or a reviewed reference, leave it unresolved.
