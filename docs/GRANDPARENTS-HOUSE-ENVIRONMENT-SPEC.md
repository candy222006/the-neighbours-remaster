# Grandparents' House — Environment Audit and Title Composition Sheet

**Status:** canon-led visual specification; proposal only, not approved architecture or final artwork  
**Date:** 1 January 2027  
**First use:** title-screen background and the first reusable home environment set  
**Primary display:** landscape Android; Realme P4 Pro is the first physical-device target

## 1. Canon anchors

- The house belongs to Candy's paternal grandparents, Srinivasa Rao and Saraswathi Rao. It is their existing home and property. It is not Candy's parents' house, not a newly purchased home and not Candy's property.
- Candy has visited roughly once or twice a year, mostly during childhood. He has incomplete childhood memories, so the house should feel familiar in fragments but newly understood through daily life.
- The home is the residential hub for Chapter 1 and later everyday play.
- The current world is a spacious, low-rise inland coastal-Karnataka town between the Udupi and Mangaluru regions, with nearby beaches around 30–45 minutes away.
- The wider setting is green, humid and shaped by low forested ridges, streams, lakes and tropical vegetation. The neighbourhood is not dense urban Bengaluru, a remote village, a resort compound or a luxury gated enclave.
- The world-bible architectural language permits contemporary tropical construction, practical rain protection, shaded verandas, laterite/plaster/stone/timber/tile used with restraint, large openings and cross-ventilation, and lived-in modern interiors.
- The town name and exact street/property layout remain open canon. Do not add a town name or street sign to artwork.

## 2. What the current implementation actually describes

The home explorer currently contains seven connected spaces:
1. Living room — old wooden cabinet, ceiling fan, family photograph, old radio and a view towards the lane through rain-tree branches.
2. Kitchen — steel containers with Ajji's labels, kettle, cups and a practical cooking counter.
3. Veranda — shaded transition to the lane, plant pots, a well-used wooden chair and jasmine.
4. Candy's bedroom — bed, desk/computer, phone and wardrobe; his own private space within the grandparents' household.
5. Entrance hall — shoes, crowded umbrella stand and front door facing the lane.
6. Dining room — family-sized table, sideboard, serving items, steel jug and tumblers.
7. Back garden — tulsi, hardy pots, bench and watering can.

Existing interaction hotspots and their details are authored in `src/world/home-rooms.ts`. These descriptions are the strongest current source for the room set dressing. Preserve their object identities and connections; do not add a new room or make the house grander than canon supports.

The town registry describes the property as a familiar house with a shaded veranda, lived-in kitchen and garden, and places it beside a lane shaded by rain trees.

## 3. Asset audit

- Repository raster artwork currently consists of character references/portraits; no production-ready house exterior or room-background image set is present in the Art Bible.
- Runtime `public/assets` currently contains the animated coastal title/loading SVGs and logo, not a coherent home environment set.
- `art-bible/environment-reference/grandparents-house-title-candidate.svg` is an early vector exploration. It is not an approved architectural reference and must not be used as a factual blueprint or runtime background.
- Existing story/background keys include `arrival`, `bedroom`, `veranda` and `living-room`, but their existence in code does not prove that finished environment art exists.
- Status distinction: canon description exists; visual reference absent; candidate concept exists; approval pending; runtime integration absent.

## 4. Title-screen hero composition — proposed

### Camera and framing
- Wide, eye-level establishing view from the garden/approach looking towards the grandparents' house and its shaded veranda.
- The house should be the unmistakable subject, but the image should also communicate the humid, green neighbourhood beyond it.
- Keep architecture plausible and domestic: one recognisable home, not a mansion or resort villa.
- The camera must show a welcoming threshold and enough garden/foreground to establish depth without hiding the house.
- No people or character portraits are required in the first hero image. The first impression should be the place itself.

### Layout and negative space
- Compose a 16:9 master, but protect a centre-safe composition that can crop responsively to wider/taller landscape phone viewports.
- Reserve the left third as the preferred low-detail title/menu zone, subject to final UI prototype. Keep the doorway, veranda and important house features readable in the remaining area.
- Do not paint text, logo, UI buttons, labels or fake signage into the artwork.
- Avoid putting essential architectural features at extreme edges; mobile cropping must not remove the veranda or make the house feel cut off.
- Prepare a second crop/positioning guide for short landscape height. Do not stretch the artwork.

### Light and atmosphere
- Initial title variant: warm late-afternoon light after a humid day, with soft leaf shadows and natural contrast.
- The scene should feel calm and inhabited, not abandoned, overly golden, fantasy-like or artificially dramatic.
- Weather variants can be produced later from the same camera/layout: bright morning, overcast/rain, post-rain evening and blue hour. Do not make these separate architectural designs.

### Style
- Mature semi-realistic illustrated environment with natural material texture, restrained painterly detail and consistent perspective.
- Use the art direction in `docs/VISUAL-NOVEL-MENU-ART-DIRECTION.md`.
- No generic anime, plastic 3D render, photo collage, stock-photo look or asset-pack mash-up.
- Keep foliage regionally plausible and varied; avoid an anonymous tropical-resort palm forest.

## 5. Room production list

Each room needs one clean master background, then lighting/weather/time variants only where they add meaningful reuse. Keep hotspot object positions consistent with `src/world/home-rooms.ts`.

| Room | Required visual anchors | Priority |
|---|---|---|
| Living room | Old wooden cabinet, radio, family photograph, ceiling fan, lane-facing window | High |
| Veranda | Shade, pots/jasmine, wooden chair, visible lane/threshold | High |
| Kitchen | Steel containers, kettle/cups, practical counter, lived-in modern kitchen | High |
| Entrance hall | Shoe rack, umbrella stand, front door, transition to veranda/lane | Medium |
| Dining room | Family table, sideboard, steel jug/tumblers | Medium |
| Candy's bedroom | Desk/computer, bed, phone, wardrobe; personal but not extravagant | Medium |
| Back garden | Tulsi, hardy pots, bench, watering can; connect visually to veranda | Medium |

### Continuity rules
- Establish one house-wide material and colour palette before room production.
- Keep windows, doors, wall thickness, floor levels and garden/veranda connections consistent between views.
- The living-room window must plausibly face the rain-tree lane; veranda must plausibly lead towards the lane; garden connects from veranda; kitchen connects to dining room; living room connects to kitchen, veranda, bedroom and entrance.
- Do not invent a floor plan from one illustration. Produce a simple top-down room adjacency/blocking sketch before final interiors.
- Keep normal household clutter: practical objects and signs of two older residents' routines, not staged showroom perfection.
- The grandparents' home is not the same design as the other five principal houses. Its lived-in character should distinguish it.

## 6. Camera and interaction preparation

- The title hero image is an establishing/menu image, not automatically a gameplay room background.
- For first-person room scenes, establish a consistent camera height and perspective. The room explorer's hotspot coordinates are normalized composition anchors; map them to visible objects only after each background is approved.
- Do not bake hotspot markers into the image. Interaction feedback is rendered by the game.
- Deliver clean backgrounds without characters, UI, text, logos or hotspot circles. Character portraits/poses remain separate layers and use the existing identity references.
- If parallax layers are useful, split foreground foliage, midground veranda/house and distant greenery only when this does not damage the painted composition or performance.

## 7. Production gates

1. Candy reviews this text composition direction; the current vector concept is not a substitute.
2. Audit the house-related story scenes and existing image/background rendering pipeline.
3. Prepare a simple room adjacency and exterior sightline sketch.
4. Produce one title hero environment candidate at a time, with no text or characters.
5. Check it against this sheet and the canonical room/object descriptions.
6. Candy approves or requests changes before the art becomes canon.
7. Only then create the seven room backgrounds and integrate them with touch hotspots.
8. Optimise for the Realme P4 Pro landscape viewport and verify physically once the Android wrapper is available.

## 8. Do not infer

The sources do not yet establish the exact roof profile, facade design, number of storeys, wall colour, boundary-wall design, gate position, driveway, exact garden dimensions, exact orientation of the property or the complete floor plan. These remain visual proposals until an existing reference or explicit approval settles them. Keep the first concept restrained and avoid locking unsupported details into the canon.
