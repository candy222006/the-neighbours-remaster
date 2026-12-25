# Canon Evidence and Decision Log — THE NEIGHBOURS

Status: active production guardrail.
Purpose: prevent visual/environment work from turning missing information into invented canon.

## Source authority

Use the following order when making production decisions:

1. **The user's latest explicit direction or correction.** A newer direct correction overrides older project notes.
2. **Established project canon** in `docs/GAME-DESIGN.md`, `docs/WORLD-BIBLE.md` and `docs/CHARACTER-BIBLE.md`. The Chapter One story bible explicitly says these documents remain authoritative for existing facts.
3. **Chapter One story bible and script.** These provide the first-week plan and detailed scene material, but are marked first-pass/proposal material where they introduce new layouts, beats or routines.
4. **Art-bible location and spatial records.** These organize production proposals and continuity requirements. A proposed floor plan, camera angle or map position does not become approved canon merely by being written down.
5. **Generated visual studies and unreviewed repository artwork.** These are references for review, not authoritative facts. Repository presence alone is not approval.

If two sources conflict, record the conflict and preserve the known facts. Do not silently choose whichever version is easier to draw.

## Confirmed corrections and constraints

- Main neighbour ages: **Ananya 34, Meera 28, Devika 34**. The Character Bible has been aligned with the Chapter One story bible on the environment branch.
- The town name is not final. “Niravara” is an exploratory working name only.
- The setting is a fictional inland town in coastal Karnataka between the Udupi and Mangaluru regions; nearby beaches are roughly 30–45 minutes away by road.
- The main residential area has approximately six detached homes with gardens and meaningful planted separation. Do not compress them into a row of houses.
- **Environment asset composition is horizontal landscape, targeting 16:9, following the user's later explicit direction.** The older `docs/GAME-DESIGN.md` description of a “portrait-friendly” presentation concerns the Android-facing game/interface and does not override the later environment-art direction. Keep these as separate decisions: horizontal scene plates may be displayed within a portrait-oriented game UI if the eventual layout requires it. Do not crop or recompose source artwork without checking the scene's important anchors and dialogue-safe area.
- Character faces, portraits and expressions are user-owned. Do not generate replacement character faces or overwrite their images.
- The project is presented as a 2D illustrated visual novel with connected camera views and explicit interactions, not a 3D free-roam world.
- Coding is paused during this art/environment phase. Documentation and environment reference work must not be used as a pretext to change runtime code.

## Known open canon

- Town name and street names.
- Exact town map and exact placement of individual public locations.
- Exact relationship between the provision shop and tea stall; both are walkable, but adjacency is not established.
- Exact junction used by the tea stall.
- Exact location of the café, market street and Saturday gathering venue.
- The lakeside source depicts a lake, but its name and route from town are unknown.
- Whether the existing green-path image depicts the neighbourhood's western path or another public path.
- Exact number of floors and final room layout of the grandparents' home. The current two-storey design is a proposal; Chapter One requires a guest bedroom for Candy but does not lock its floor.
- Exact relationship between the grandparents' living-room rear-right opening and the adjoining room.
- Whether the kitchen's right-side covered opening is the rear veranda or a separate service-side covered space.
- Identities of the two reserved supporting households.

## Visual evidence ledger

| Source | What is established by direct inspection | What remains unresolved |
|---|---|---|
| `bg02_grandparents_living_room.png` | Left timber-framed window, family-photo wall, wooden seating, coffee table, display cabinet, rear-right opening | Full floor plan and destination of the opening |
| `bg03_grandparents_kitchen.png` | L-shaped counter, sink/window relationship, rear cooking counter, right-side opening to covered exterior space | Exact identity of the covered space and its relation to the veranda |
| `bg05_provision_shop.png` | Open-front shop interior, counter, shelving, entrance and visible roadside context | Full exterior, exact street and adjacency to other businesses |
| `bg06_tea_stall.png` | Open-air counter, roof, tea vessels, stools/table, roadside tree and opposite-road context | Exact junction, road direction and relation to provision shop |
| `bg10_lakeside.png` | Lake, near-shore promenade/rail, opposite-shore low-rise buildings and forested hill | Lake name, town position, route and travel time |
| First shared-corner visual study generated in this conversation | Explores a tree, bench, blank notice board and entrance-side road bend | All precise geometry and material choices; not approved |

The visual evidence ledger should be updated only after an image has actually been inspected. Do not mark uninspected images as reviewed.

## Rejected visual experiments

A set of neighbourhood-overview image experiments generated during the current art pass drifted into a compact circular subdivision with a central landscaped park/pond, tightly grouped façades, prominent labels/UI and a distant city skyline. Those features conflict with the established spatial canon and the user's preference for detached homes embedded in a broad tropical landscape.

**Do not use, upload, trace or treat those overview experiments as references.** No neighbourhood-overview artwork is approved. A future overview should communicate the broad green residential tract, generous separation between detached homes, and a gently curving local road; only two or three homes should be clearly visible, with the remaining plots implied by landscape and road continuity rather than compressed into one frame. The green-edge drainage feature should appear only if the chosen camera position genuinely reveals it; a central swale is not established. The image must contain no title, labels, map panels, compass, city skyline, central plaza, playground or resort-style park.

## Required decision record format

For a new visual decision, label it as one of:
- **Established:** explicitly supported by authoritative source material or the user's direct correction.
- **Observed:** visible in a source image, but not necessarily approved for canon.
- **Proposed:** a deliberate production solution awaiting review.
- **Unresolved:** evidence is insufficient; do not generate a canonical view from it.
- **Approved:** the user has accepted the relevant source/layout.
- **Superseded:** an older decision replaced by a documented newer one.

Every location record should distinguish observed image anchors from proposed room plans, camera directions and map positions.

## Working rule

When the project history does not establish a detail, leave it open. A plausible guess is still a guess.
