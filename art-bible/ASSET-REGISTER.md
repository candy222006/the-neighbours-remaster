# Environment & Character Asset Register

This register tracks files currently present in `art-bible/`. Presence in the repository does not automatically mean an image is approved for runtime use.

## Existing environment artwork

| Current file | Intended subject from filename | Review status | Notes |
|---|---|---|---|
| `bg01_grandparents_house_exterior.png` | Grandparents' house exterior | Continuity review pending | Treat as a source/reference image until its property layout is checked against the location record. |
| `bg02_grandparents_living_room.png` | Grandparents' living room | Continuity review pending | Visually inspected: left timber-framed window, family-photo wall, wooden seating, coffee table, display cabinet and rear-right opening. See Rao home location record. |
| `bg03_grandparents_kitchen.png` | Grandparents' kitchen | Continuity review pending | Visually inspected: L-shaped counter, sink/window side, rear cooking counter and right-side covered exterior opening. Formal connection remains unresolved; see Rao home location record. |
| `bg05_provision_shop.png` | Provision shop | Continuity review pending | Existing playable location; retain as source art while checking its relationship to the town. |
| `bg06_tea_stall.png` | Tea stall | Continuity review pending | Visually inspected: open-air metal counter, simple roof, roadside tree, stools/table and opposite-road view. See `town/TEA-STALL-LOCATION.md`. |
| `bg07_green_walking_path.png` | Green walking path | Continuity review pending | Check landscape and path geography against the neighbourhood/town map. |
| `bg08_town_square.png` | Town square | Continuity review pending | Check town scale, architecture and regional identity. |
| `bg09_market_street.png` | Market street | Continuity review pending | Check low-rise town scale and street character. |
| `bg10_lakeside.png` | Lakeside | Continuity review pending | Visually inspected: lake, near-shore promenade/rail, opposite-shore low-rise buildings and forested hill. Map placement remains open; see `town/LAKESIDE-LOCATION.md`. |

The numbering gap at `bg04` is intentional until the missing subject is identified. Do not renumber existing files or assume a missing asset should be generated.

## Existing character artwork

| Current file | Character | Owner | Status |
|---|---|---|---|
| `characters/ananya.png` | Ananya | User-created | Preserve identity; user owns portrait/expression production. |
| `characters/devika.png` | Devika | User-created | Preserve identity; user owns portrait/expression production. |
| `characters/meera.png` | Meera | User-created | Preserve identity; user owns portrait/expression production. |

### Current character-production handoff

- Ananya: portrait work complete for the current production pass.
- Meera: user is generating the remaining portrait set.
- Devika: user is generating the remaining portrait set.
- No other neighbour portraits are currently outstanding in this handoff.
- The existing `meera.png` and `devika.png` files remain identity/reference material until the user's new versions are uploaded. Do not overwrite, delete or treat them as superseded automatically.

The user owns all character portrait and expression generation. Do not generate substitute character portraits or overwrite the user's images.

## Upload conventions

- Keep original source-quality images in `art-bible/` or the appropriate `art-bible/characters/` subfolder.
- Use descriptive, stable filenames. Preserve existing filenames unless there is a deliberate migration.
- Character portraits and expressions belong under `art-bible/characters/`; environment references belong under the relevant environment/location category.
- Upload completed work in batches; do not wait for every pending portrait to be finished.
- Runtime-ready, optimized copies belong under `public/images/` only after approval and optimization.
- Keep environment source art separate from runtime exports.
- Do not silently replace an existing image. A revision should be a new version or a deliberate reviewed replacement with its own record.

## Approval states

- **Reference / review pending:** present in the repository but not yet checked for continuity and final use.
- **Approved source:** visually reviewed and accepted as canon for the named location or character.
- **Runtime ready:** approved, optimized, dimension-checked and suitable for the Android/WebView build.
- **Superseded:** retained for history/reference but no longer used as the current canonical asset.

No environment image is marked approved or runtime-ready by this register alone.
