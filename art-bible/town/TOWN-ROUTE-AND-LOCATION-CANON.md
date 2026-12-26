# Town Route and Location Canon — First Week

Status: evidence-based route framework; exact town map remains open.
Stable area ID: `town-first-week`
Authority: `docs/WORLD-BIBLE.md`, `docs/GAME-DESIGN.md`, and the location/day plan in `docs/CHAPTER-1-STORY-BIBLE.md`. This record organizes established information; it does not lock unapproved street names, business names or exact coordinates.

## 1. Town identity that must remain stable

The setting is a fictional contemporary town in coastal Karnataka, inland between the Udupi and Mangaluru regions. Nearby beaches are roughly 30–45 minutes away by road. The town is modern and low-rise, with tropical greenery, low Western Ghats-inspired hills, forested ridgelines, lakes, rivers, streams, green valleys, plantations and ordinary civic facilities.

It must feel like a functioning town, not a remote village, a resort settlement, a dense Bengaluru imitation or a collection of scenic tourist spots. Schools, colleges, hospitals, clinics, groceries, cafés, restaurants, bus stops, practical transport and community spaces exist even when they are not all represented as playable locations in Chapter One.

The town name is not final. “Niravara” is an exploratory working name only and must not appear as locked signage, map text or canon.

## 2. First-week destination network

Chapter One introduces places gradually. The following is the established destination set and relative travel character. It is a scene-routing framework, not a surveyed street map.

| Stable planning ID | Established destination | First-week use | Relative travel character | Evidence status |
|---|---|---|---|---|
| `town-residential-entrance` | Ordinary town road and entrance to the residential lane | Monday arrival | Immediate threshold between town road and quiet residential pocket | Established in Chapter One layout/script |
| `neighbourhood-shared-corner` | Shade tree, bench and notice board | Monday onward | Inside the residential pocket | Established in Chapter One layout proposal |
| `rao-grandparents-home` | Existing Rao family home | Monday onward | Within the residential pocket | Established |
| `town-provision-shop` | Provision shop | Tuesday | Walkable from the grandparents' home | Established; exact street position open |
| `town-tea-stall` | Tea stall near a junction | Tuesday | Walkable from the grandparents' home; the junction is established, exact junction identity open | Established in script |
| `town-local-cafe` | Modest contemporary café | Wednesday | Farther into town than the walkable grocery/tea-stop pair | Established in Chapter One plan |
| `town-market-street` | Market street with produce, flowers, household goods, vendors and autos | Thursday | Farther into town | Established |
| `neighbourhood-green-edge` | Pedestrian route beside green drainage channel/seasonal stream | Friday | Accessible from residential edge | Established |
| `town-community-gathering-space` | Community hall or covered public space | Saturday | Town/community destination; exact venue and position open | Established as an either/or planning identity |
| `town-lakeside-route` | Lake or riverside path | Sunday optional outing or later | Deliberate outing, not an immediate neighbourhood walk | Established as lake-or-riverside option; exact waterbody open |
| `regional-beach-outing` | Nearby Arabian Sea beach | Outside the first-week local loop unless deliberately authored | Roughly 30–45 minutes by road | Established regional relationship |

Do not add travel times beyond the explicit beach range. “Walkable”, “farther into town” and “deliberate outing” are the only currently supported distance bands for these destinations.

## 3. Neighbourhood-to-town connection

The six-home residential pocket sits off an ordinary town road. Its internal road is short, gently curving and quiet, with a readable entrance, residential bend, shared corner, green edge and a route back toward the town road.

The exact road topology is still unresolved. The art-bible spatial record contains a crescent/loop arrangement and possible road reconnections as blocking proposals only. Do not treat a loop, a second connector, a particular compass direction or a return-to-town connection as established until a reviewed reference or later user decision supports it.

### Route hierarchy

1. **Town road:** everyday traffic, scooters, occasional auto-rickshaws, pedestrians and shopfronts.
2. **Residential entrance:** traffic and built frontage soften as the road enters the quieter pocket.
3. **Residential bend and homes:** six detached properties are staggered within generous planted plots.
4. **Shared corner:** shade tree, bench and notice board provide a natural pause point.
5. **Green edge:** footpath and seasonal watercourse connect the residential area to a larger tree-lined walking route.
6. **Town-road connection:** residents can continue toward ordinary shops and town destinations; the exact route and connector count remain unresolved.

The exact placement of the provision shop, tea stall, café, market street, gathering space and lakeside relative to the residential entrance and internal road remains unresolved. Do not place them on a map until the master project references or approved environment views establish their relationship.

## 4. Relationship constraints between destinations

These constraints are safe to use in route writing and scene planning:

- The provision shop and tea stall are both easy to reach on foot from the grandparents' home. Their exact adjacency to each other is not established.
- The tea stall is described as being beside a junction. Do not assume that junction is the residential entrance, market junction or a neighbourhood-road crossing.
- The grandparents mention the provision shop on the main road and warn Candy not to mistake a narrow road behind the tea stall for the main road. This establishes a nearby road distinction, but not the exact direction or distance.
- The café and market are farther into town than the immediate grocery/tea-stall walk.
- The green walking path is accessible from the residential edge. It is connected to the neighbourhood's green route, but whether the legacy `bg07_green_walking_path.png` depicts the exact same path still requires visual comparison.
- The lake/riverside is a deliberate outing. It is not a five-minute detour from the residential lane.
- The beach is a separate regional trip, roughly 30–45 minutes by road.

## 5. Existing background review — observations, not approval

### `bg05_provision_shop.png`

Visual observations from the repository source image:
- The camera is inside a compact, open-front provision shop, looking outward through the entrance.
- Shelves, hanging packaged goods, jars, a front counter, produce crates and sacks define the shop interior.
- The open entrance reveals a narrow paved road and a low-rise tiled-roof property across or beside the road, with a parked scooter.
- The scene reads as a practical neighbourhood shop, not a supermarket.
- The exact exterior frontage, street name, surrounding business adjacency and compass direction are not visible/established.

Continuity implications:
- A future exterior/approach view must preserve the open-front shop identity, counter-to-entrance relationship and low-rise roadside context.
- Do not invent a second shop entrance or place a major landmark in the visible street unless a matching reference supports it.
- This existing image remains review pending; it has not been approved as final/runtime-ready.

### `bg06_tea_stall.png`

Visual observations from the repository source image:
- The camera is at an open-air tea counter under a simple roof.
- A metal counter, kettle, tea vessels, glass tumblers, jars, stools and a small table define the stall.
- The stall opens directly toward a modest road shaded by a large tree.
- A scooter and a low-rise residential-looking building are visible across the road; palms and dense tropical planting frame the scene.
- The image has no visible crowd or character. It is a usable environment plate for adding characters as separate layers.
- The exact junction, street name and relationship to the provision shop remain unestablished.

Continuity implications:
- Keep the tea counter, roof supports, large roadside tree, table/stool arrangement and opposite-road sightline fixed in matching views.
- A reverse angle must be physically consistent with the road and opposite property visible from this camera.
- Do not assume the provision shop is next door merely because both are walkable.
- This existing image remains review pending; it has not been approved as final/runtime-ready.

### Other legacy town/landscape files

#### `bg10_lakeside.png` — visually inspected

Observed source composition:
- A broad, calm lake occupies the middle and right of the frame.
- A paved pedestrian promenade runs along the near shoreline, with low stone posts and dark horizontal rails.
- A large shade tree frames the left foreground.
- Several low-rise, pale buildings with terracotta roofs sit among palms and greenery on the opposite shore.
- A substantial forested hill rises behind the far shore.
- The light is warm late-afternoon/sunset, with reflections across the water.

This source depicts a lake, not a river. It is consistent with the Chapter One option of a deliberate lakeside outing. It does not establish the lake's name, exact location, route from town, or whether the houses across the water are part of a settlement or a separate property cluster.

Continuity anchors for any matching view: same lake waterline, near-shore promenade and rail, left-foreground tree, opposite-shore low-rise buildings, and the forested hill behind them. Do not reverse or move the hill/buildings casually.

The image remains **Reference / review pending**. It has been visually inspected but not approved by the user or integrated into runtime.

#### Not yet visually verified

The following files are present, but their visual content has not yet been verified in this record:
- `bg07_green_walking_path.png`
- `bg08_town_square.png`
- `bg09_market_street.png`

Do not claim that these files have been visually reviewed or approved until an actual image review is recorded.

## 6. Stable scene IDs for the first-week destination set

These IDs are planning identifiers for future location records. They do not imply that all camera views or assets already exist.

### Provision shop
- `provision-shop-road-approach`
- `provision-shop-front`
- `provision-shop-interior` — existing source candidate: `bg05_provision_shop.png`

### Tea stall
- `tea-stall-road-approach`
- `tea-stall-counter` — existing source candidate: `bg06_tea_stall.png`
- `tea-stall-road-reverse`

### Market and café
- `market-street-entry`
- `market-street-walk`
- `local-cafe-front`
- `local-cafe-interior`

### Green route and community
- `green-path-residential-entry`
- `green-path-main-view`
- `community-gathering-approach`
- `community-gathering-interior-or-covered-space`

### Lakeside
- `lakeside-arrival`
- `lakeside-path-view`

Create detailed location records only after the corresponding existing image or authoritative written reference has been reviewed. Keep the lake/riverside distinction open until the source establishes which one is intended.

## 7. Visual continuity rules across the town

- Use the same low-rise coastal-Karnataka architectural language without making every building identical.
- Road widths, drainage, vegetation, roof forms and roadside setbacks must remain consistent across connected views.
- Keep the town lived-in: scooters, occasional autos, pedestrians, practical shopfronts, ordinary utilities, modest public infrastructure and seasonal wear.
- Avoid tourist-resort staging, oversized plazas, empty fantasy streets and dense high-rise skylines.
- Character portraits and NPC sprites remain separate layers; do not bake people into environment backgrounds.
- Keep readable shop names and street signs out of generated artwork until names are canonically chosen and added as controlled in-game text.
- Never create a map connector solely because two locations both exist.

## 8. Open decisions that must stay open

- Town name and street names.
- Exact location of the town road junction used by the tea stall.
- Whether the provision shop and tea stall share a street or are simply both nearby.
- Exact café location and architecture.
- Exact shape and orientation of the market street.
- Whether the Saturday venue is a community hall or another covered public space.
- Whether the Sunday destination is a lake or riverside path.
- Exact identity, shoreline and route of the waterbody.
- Whether the existing green-path image is the neighbourhood's western path or another public route.
- Exact route distances and travel times between town destinations.
- Exact map orientation and relation of the town locations to the residential road and entrance.

These are intentionally unresolved. Do not silently turn a convenient composition into a canon fact.
