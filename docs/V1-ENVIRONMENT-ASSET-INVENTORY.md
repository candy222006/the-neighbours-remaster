# Version 1 Environment Asset Inventory — First Production Pass

**Date:** 30 December 2026  
**Status:** Creative inventory / production specification; no artwork generated, inspected, approved or integrated.  
**Owner:** Avi — environment-art direction and production.  
**Scope:** Chapter One and Chapter Two only. This inventory describes the reusable environment work needed to support their authored scenes and the existing first-person, scene-based 2D world. It is not a runtime implementation request.

## 1. Production constraints

- The game is landscape-first, first-person Candy POV. Never show a third-person Candy avatar.
- The visual target is grounded, cinematic semi-realism: contemporary inland coastal Karnataka, humid tropical greenery, laterite, shaded verandas, practical sloped roofs, lived-in homes and natural light.
- The world is a spacious modern small-town neighbourhood beside tropical greenery, not a congested lane, luxury compound, resort or generic metropolitan skyline.
- A background is the visual foundation of an explorable scene, not a static slideshow panel. It must leave room for layered foreground objects, hotspots, characters and connected transitions.
- Compose environment masters in landscape 16:9. Keep the lower central region comparatively calm for dialogue UI; do not place essential interactive objects under that overlay.
- Prefer a reusable base image plus restrained lighting/weather overlays over a separate full-resolution image for every time and weather state.
- The asset-upload hold remains active. **Do not inspect, review, modify, generate, replace, optimise or integrate any user-uploaded artwork.** This document uses written canon and source-code registries only. Actual asset production and asset comparison wait until Candy explicitly lifts the hold.

## 2. Evidence and route basis

This inventory is based on:
- `docs/WORLD-BIBLE.md` on `main` at `973dd4ccb005f84ddb4eb9048e0f192420af852a`.
- `src/world/home-rooms.ts` and `src/world/neighbour-homes.ts` on the same `main` baseline.
- Chapter One screenplay on PR #371 head `7cfd4c18a1096bdd556bff64a4e8459b5af8163d`.
- Chapter Two route/location matrix and screenplay on PR #283 head `96f0cbfeeb1a5214aa0c06e9d3c0450d4e189ab1`.

The exact-head Verify run #52796806307 on the Chapter Two head reports a selected full-attendance route estimate of **70,878 shortest / 70,957 representative / 71,071 longest words**. This is an editorial parser result under its declared full-attendance/full-cast assumptions, not a timed playthrough. It is 1,122 words below the approved 72,000-word lower target on the shortest calculated path. The route work remains separate from this visual inventory; this document does not add scenes, change route eligibility or alter narrative content.

## 3. Reusable environment families

### A. Neighbourhood and town exteriors

| Proposed asset key | Environment master | Required visual identity / use |
|---|---|---|
| `env_town_approach` | Road approaching the fictional town | Transition from the wider road into the town; low hills and tropical tree cover, no identifiable real-world signage. |
| `env_residential_lane` | Main residential lane | Spacious setbacks, six distinct properties, boundary walls, gardens, mature trees and readable sightlines. |
| `env_green_path` | Green walking path | A quiet pedestrian route with layered foliage, a clear path edge and changing canopy light; used for Meera encounters and reflective walks. |
| `env_shared_square` | Shared neighbourhood corner / town square | Open, flexible shared space. Keep the arrangement reversible; do not bake a permanent bench, rota or fixed use into the background. |
| `env_noticeboard` | Noticeboard edge / approach | Board, posts and surrounding path as separate visual elements so paper content can change in runtime. |
| `env_market_street` | Morning market street | Stall fronts, awnings and pedestrian circulation; distinguish the ordinary market from the authored Monsoon Welcome Market through state and dressing, not a second unrelated location. |
| `env_rain_route` | Rain-affected town route | Reuse the relevant lane/path composition with wet-surface, puddle and overcast overlays; never imply damage or danger not established by the scene. |
| `env_lake_path` | Lakeside / riverside path | Waterline, path, vegetation and distant hills; separate ordinary walk from Lake Lights evening through lighting and removable event dressing. |

### B. Public interiors and service locations

| Proposed asset key | Environment master | Required visual identity / interactive layers |
|---|---|---|
| `env_old_junction_tea_stall` | Old Junction tea stall | Counter, kettle/tea preparation zone, newspaper/regulars' seating and roadside opening. |
| `env_ravi_stores` | Ravi Stores | Compact family-run provision shop; counter, shelves and entrance should be independently addressable. |
| `env_corner_cafe` | Corner Café | Counter, menu area, tables and street-facing windows; keep the social atmosphere modest and local. |
| `env_kavya_bakery` | Kavya's Bakery | Display counter, preparation/service boundary and seating/takeaway route. |
| `env_sahana_pharmacy` | Sahana Pharmacy | Shelves, counter and consultation space; avoid clinical diagnostic imagery or medical claims. |
| `env_morning_market_stalls` | Market stall cluster | Modular stall fronts, produce surfaces, awnings and vendor-side counter layers. |
| `env_stationery_shop_exterior` | Unnamed practical town business exterior | Chapter One uses an outside-of-shop scene without locking a new named business. Keep this generic and do not invent a permanent shop identity. |

### C. Principal homes

The six-house canon is fixed. Each house needs a recognisable exterior identity and a coherent interior family. Individual room backgrounds should be composed from the exact room registry; do not invent a seventh household or duplicate a generic villa.

| Home | Required environment family | Source-backed room/view coverage |
|---|---|---|
| Grandparents' home | Exterior, front gate, entrance, veranda, garden and interior | Seven registered rooms in `HOME_ROOMS`: living room, kitchen, veranda, bedroom, entrance, dining room and garden. Preserve the familiar wooden cabinet, radio, family photograph, steel containers, dining table, umbrella stand and plant details already authored in the room descriptions. |
| Ananya's home | Exterior and complete interior family | Use the registered rooms in `NEIGHBOUR_HOMES`; keep the home warm, family-oriented and practical, with the established design-work context. |
| Devika's home | Exterior and complete interior family | Registered living room/library, dining area, kitchen, study and balcony garden; refined, organised and understated. |
| Meera's home | Exterior and complete interior family | Registered living room, workroom, kitchen and balcony; the workroom must support her private photographic work without implying publication or consent. |
| Shetty family home | Exterior and complete interior family | Registered front veranda, living room, kitchen, family room and back garden; preserve privacy around the children's work and family spaces. |
| Nayak family home | Exterior and complete interior family | Registered front veranda, living room, study, kitchen and back garden; keep the family home distinct from the Shetty home while sharing the town's architectural language. |

## 4. Layering and state-variant rules

For each master where spatial interaction requires it, plan these optional deliverables:

1. **Base plate:** clean environment with no UI, no prominent character and no baked-in hotspot markers.
2. **Depth layers:** foreground / mid-ground / background only where parallax or subtle camera motion will materially improve spatial reading.
3. **Interactive foreground elements:** doors, gates, cupboard doors, shelves, counters, noticeboard papers, plant pots, books, phones or other objects that need independent state.
4. **Lighting variants:** morning, late afternoon, evening and night only where the story or persistent location experience requires a visibly different light state.
5. **Weather overlays:** rain, wet ground, overcast and post-rain light as reusable layers where appropriate. Do not make every location carry every variant.
6. **Event dressing:** temporary festival stalls, lights or market decorations as separable elements that can be removed after the event.

Do not split an object into a separate asset merely because it exists in a scene. Split it when the player or world state needs to move, open, highlight, hide or otherwise change it.

## 5. First production order after the asset hold is lifted

1. Grandparents' home exterior and the seven registered room views — the player's primary spatial anchor.
2. Residential lane, front gate, green path and shared square — the connective neighbourhood geography.
3. The five neighbour-home exteriors, followed by their registered story-critical rooms.
4. Old Junction tea stall, Ravi Stores and morning market — recurring Chapter One/Two public destinations.
5. Corner Café, Kavya's Bakery and Sahana Pharmacy — Chapter Two service destinations.
6. Lakeside, noticeboard and rain-route variants — scene-specific environments and event dressing.
7. Unnamed practical-business exterior and any remaining one-off Chapter One transition views.

This order prioritises reusable spaces and the player's home before one-off scenic assets. It does not imply that any image has been approved or integrated.

## 6. Asset naming and delivery contract (proposed)

- Use stable keys from this document as the logical identity; final filenames and runtime paths are assigned only after the approved asset batch and manifest workflow are available.
- Keep source art separate from optimised runtime exports. Never overwrite source files during conversion.
- Do not bake UI, dialogue boxes, buttons, labels, character nameplates, hotspot rings, readable signage or watermarks into environment art.
- Character art is a separate asset family and remains outside this environment inventory.
- Every approved runtime image must later be represented in the generated asset manifest with its exact path, dimensions, format and use.
- Record approval, adaptation and integration status independently. Presence in a folder is not approval.

## 7. Not established yet

The following remain proposals or need a later source-backed composition pass:
- Final town and street names.
- Exact street map, property orientation, distances and camera-facing direction for each house.
- Final exterior differences for the five neighbour homes beyond their established character/home descriptions.
- Which room views can safely share a base composition and which need separate camera positions.
- Final asset dimensions, compression budgets and whether a given object needs a separate transparent layer.
- Exact weather/time variants for each scene.
- Any user-uploaded asset's suitability, approval or adaptation potential. These cannot be determined while the asset hold is active.

## 8. Acceptance gate

This inventory is ready for a later art-production pass only when Candy explicitly lifts the asset-upload hold. At that point, work location by location: create one environment master, compare it against the written visual bible and approved references, get approval before deriving variants, then prepare separated layers and a manifest entry. Do not batch-generate a large set of unreviewed backgrounds.
