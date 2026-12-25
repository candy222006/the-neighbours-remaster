# Main Neighbourhood — Spatial Canon

Status: proposed spatial canon for environment production; not yet approved by artwork.
Stable area ID: `main-neighbourhood`
Setting: fictional inland coastal-Karnataka town, between Udupi and Mangaluru.

## Design intent

A small modern residential community embedded in a broad, lush tropical landscape. The homes sit on separate, generously planted plots with meaningful open space between them. This is not a gated luxury estate, a row-house lane, a dense Bengaluru suburb or an isolated village.

The neighbourhood should feel lived in and connected to the town. Residents can walk between homes, reach a small local road and continue toward ordinary town facilities. The surrounding vegetation is part of the neighbourhood's identity, not decorative strips squeezed between buildings.

## Fixed spatial principles

- Six principal detached residential properties, each with a distinct house, private garden and outdoor space.
- Target roughly 20–35 metres of visible planted separation between neighbouring building footprints where the terrain allows. Plot boundaries may be closer than the buildings; use trees, hedges, lawns and changes in ground level to preserve privacy.
- Avoid long uninterrupted rows of façades. Houses should be staggered, turned slightly toward their own gardens and screened by vegetation.
- No single street-level camera should reveal all six houses. Most views should show one property and perhaps a distant glimpse of another.
- The neighbourhood road is a quiet, narrow two-way local road, not a broad boulevard. It bends gently around the terrain rather than forming a straight housing corridor.
- A short shared walking path links the residential plots to a green public path. It is a pedestrian connection, not a shortcut through private gardens.
- Keep mature trees, a small drainage swale/seasonal watercourse and planted buffers as recurring geographical anchors.
- No imposing perimeter wall or resort-style gatehouse. Individual properties have their own boundaries; the wider neighbourhood remains open and connected.
- The road surface, drainage, utility poles and lighting should feel like a maintained modern town edge in coastal Karnataka.

## Spatial arrangement

Use a loose crescent/loop arrangement around a central green swale. The local access road enters from the south-west, bends north along the western side, then curves east and south-east before reconnecting to the town connector road. It should read as one coherent route, not a cul-de-sac that traps the neighbourhood.

The six plots are staggered on both sides of this bend and are separated by planted buffers. They are not directly opposite one another in a continuous line.

### Plot identities and resident allocation

| Plot ID | Canonical household | Placement | Character of property |
|---|---|---|---|
| `plot-rao` | Srinivasa Rao, Saraswathi Rao and Candy | South-west inner bend, set back from the road | Established two-storey family home; the first fully developed location |
| `plot-ananya` | Ananya Rao and her family | A short walk north-east of the Rao home, across a planted buffer | Warm, welcoming family property with a generous garden and outdoor family space |
| `plot-devika` | Devika Menon | North-east side, more screened by mature trees | Refined, private home with a quieter garden and balcony planting |
| `plot-meera` | Meera Iyer | West/north-west side, near the pedestrian green path but not directly on the road | Relaxed creative home with a garden suited to plants and outdoor work |
| `plot-four` | Supporting household — resident identity reserved | South/east outer curve | Distinct detached home; do not assign a named character until the supporting cast is final |
| `plot-five` | Supporting household — resident identity reserved | North/central edge beyond the swale | Distinct detached home; do not assign a named character until the supporting cast is final |

The supporting plots are intentional world capacity, not empty placeholder buildings. Their households can be introduced when the supporting cast and user-created portraits are ready. Do not invent a major resident or relationship merely to fill a slot.

## Approximate walking relationships

Distances below are planning bands between plot entrances, not survey measurements. Preserve the relative sense of closeness and separation in scene design.

- Rao home ↔ Ananya home: approximately 90–130 m; a comfortable short walk, close enough for casual visits without looking like adjoining properties.
- Rao home ↔ Meera home: approximately 140–190 m; reached by the western bend or the green pedestrian path.
- Ananya home ↔ Devika home: approximately 130–180 m; connected by the eastern curve, with vegetation screening direct views.
- Rao home ↔ Devika home: approximately 220–280 m; a noticeable but ordinary neighbourhood walk.
- Meera home ↔ Devika home: approximately 250–330 m; opposite sides of the green swale/loop.
- The two supporting plots should be reachable from the same local loop without passing through another property's land.

The neighbourhood should feel walkable. These distances are not intended to make the player spend several minutes crossing a tiny residential area.

## Road and path topology

1. **South-west town connector:** the approach from the wider town; modest roadside planting and ordinary utility infrastructure.
2. **Neighbourhood entry bend:** the local road leaves the connector and curves into the residential pocket. No grand entrance feature.
3. **Rao home spur/approach:** a short private driveway branches from the road to the grandparents' gate.
4. **Western green path:** a pedestrian route runs through planted land toward Meera's side and a public walking path. It does not cross private yards.
5. **Central swale crossing:** a small practical footbridge or culvert crossing connects the two sides. The swale may carry water during/after rain and be partly dry in hotter periods.
6. **Eastern residential curve:** the road bends past the Ananya and Devika approaches, with the homes staggered behind trees and garden boundaries.
7. **South-east reconnection:** the road returns toward the town connector and ordinary local facilities.

The loop gives the player more than one way to walk between familiar places while keeping navigation legible. The road is continuous; the pedestrian path is a secondary shortcut.

## Shared corner placement

The Chapter One story bible specifies a shared corner with a shade tree, bench and notice board. Reconcile this with the entrance-only notice-board rule by placing the shared corner at or just inside the south-west town connector, where the residential road begins. It is an entrance-side pause point, not a formal park and not a second central-green plaza.

Use `neighbourhood-shared-corner` as its scene ID. Keep its exact camera bearing and the identity of its shade tree provisional until a visual reference is approved. The western rain-tree cluster and central swale remain separate fixed anchors unless later evidence establishes otherwise.

## Shared environmental anchors

These anchors must recur consistently whenever the same area is shown:

- The broad central green swale with seasonal water and dense bankside planting.
- A distinctive cluster of mature rain trees on the western side.
- A gentle rise toward the north/north-east, with distant Western Ghats-inspired green ridgelines visible only through selected openings.
- A low, practical roadside drain and culverts at road crossings.
- A small timber/stone pedestrian crossing over the swale.
- A modest local notice board or bus-stop shelter only at the south-west connector, not inside the quiet residential core. Any readable text is added in-game, not baked into background art.
- Tropical planting appropriate to a humid coastal-Karnataka climate: areca and coconut palms in suitable plots, rain trees, flowering shrubs, broad-leaf plants, hedges and natural grass.

Do not place every anchor in every image. Each camera view should reveal only the landmarks that its position could physically see.

## Camera geography and scene IDs

Use stable scene IDs so future images can be commissioned as connected views:

| Scene ID | Camera position | Continuity requirements |
|---|---|---|
| `neighbourhood-entry-southwest` | From the town connector looking into the bend | Road curvature, roadside drain, western tree cluster; only one or two distant roofs at most |
| `neighbourhood-loop-west` | Walking north along western road | Meera-side green path junction; swale vegetation visible through gaps |
| `neighbourhood-green-path` | On pedestrian path | Path surface, tree cluster, swale and footbridge direction remain fixed |
| `neighbourhood-swale-crossing` | At the small crossing | Same swale banks, crossing design and approach paths from both directions |
| `neighbourhood-loop-east` | Along eastern road curve | Staggered garden boundaries; Ananya/Devika plots remain screened from one another |
| `neighbourhood-town-exit` | At south-east reconnection | Road continues naturally toward town; no sudden change in road width or terrain |
| `neighbourhood-overview` | Elevated oblique establishing view | Show the broad green tract and separated plots; do not compress homes into a neat cluster or reveal all façades equally |

## Property approach scenes

Each property gets its own approach view derived from the same road geometry:

- `rao-home-road-approach` — defined in the Rao grandparents' home record.
- `ananya-home-road-approach` — approach from the eastern curve; family garden and warm domestic character.
- `devika-home-road-approach` — more screened approach from the north-east; restrained planting and privacy.
- `meera-home-road-approach` — approach from the western side near the green path; creative, relaxed garden character.
- `plot-four-road-approach` and `plot-five-road-approach` — keep resident identity flexible until those households are authored.

A home's façade, gate, driveway and garden must not be visible from an impossible angle in another property's approach view. Use distance, vegetation and road bends to control sightlines.

## Scene and gameplay use

- The neighbourhood map should represent the loop, six plot entrances, green path and swale as distinct navigable nodes.
- Walking from one plot to another follows the road or pedestrian path; never teleport through a private garden.
- Travel time can be short and context-sensitive. The approximate distances are for spatial believability, not a demand for slow walking simulation.
- Ambient life is sparse on ordinary days: occasional residents, distant traffic, birds, garden activity and weather. Avoid crowds in residential views.
- The green path can support walks, chance encounters and optional events without becoming a theme-park attraction.
- Rain changes puddles, swale level, foliage and road sheen, not the underlying layout.
- Time-of-day variants preserve all fixed geometry, house silhouettes, tree locations and road connections.

## Artwork acceptance rules

Reject a neighbourhood image if it:
- Places detached homes close together like row houses.
- Shows a continuous line of façades across a narrow road.
- Makes the area look like a luxury resort, gated compound or dense city suburb.
- Moves the swale, road bend, bridge or tree cluster between connected views.
- Shows all six houses as equally prominent in a street-level composition.
- Uses generic dry inland vegetation or a mismatched climate.
- Adds people, character portraits, logos or baked-in signage to an environment-only plate.

This record establishes spatial relationships, not final architectural designs for every household. Each property receives its own location record before its interiors and connected views are produced.
