# Neighbourhood Environment Continuity & Scene Map

Status: working production specification. No environment image in this document is approved canon yet.

## Core rule

A location is one persistent physical place, not a collection of unrelated generated backgrounds. Every camera view of a location must depict the same architecture, geography, furnishing, objects and landscaping. A transition may change camera position, time, weather, lighting or the state of an interactable object; it must not silently redesign the place.

This specification follows the repository's 2D visual-novel presentation: connected illustrated scene views and explicit interactions, not a 3D free-roam controller.

## Location identity

Every location receives a stable ID (for example, `rao-grandparents-home`) and a location record containing:

- Canonical exterior and interior layout.
- A written floor plan and room adjacency list.
- Fixed architectural features: roofline, doors, windows, stairs, columns, flooring, wall finishes and built-ins.
- Fixed prop positions and movable prop state.
- Garden, boundary, gate, driveway, road and neighbouring sightlines.
- Camera/view IDs and the exact position each view observes.
- Approved visual references and rejected/obsolete references.
- Lighting/weather variants and continuity exceptions.

Do not generate a new angle from a vague text prompt alone. Each new view must be derived from the approved location reference set and the location record.

## Transition model

Transitions are authored links between views of the same location. Examples:

- Street approach → front gate → driveway → porch → foyer.
- Foyer → living room → dining area → kitchen.
- Foyer / main hall → guest bedroom for Candy's stay / grandparents' bedroom / bathroom (the guest bedroom's exact floor and doorway remain unresolved until the existing home sources are reconciled).
- An upper landing, storage room, flexible room or balcony is optional; do not assume an upper floor or place Candy's guest room upstairs.
- Living room → veranda / garden.

The destination view must preserve the source location's known geometry. Doors and passages must connect plausibly; windows must face the same direction; outdoor views through a window must match the exterior geography.

A transition should preserve game state. Opening a gate, switching on a light, moving a chair or taking an object changes that object's state and remains changed when the player returns, unless a deliberate reset or story event says otherwise.

## Interaction contract

Every interactive scene should define explicit hotspots or choices with:

- Stable interaction ID.
- Visible target and accessible label.
- Action/result (inspect, open, close, use, collect, purchase, sit, enter, leave, talk).
- Preconditions and resulting state changes.
- Time cost, if any.
- Whether the interaction is repeatable.
- Destination view or scene, if it causes a transition.

Do not make decorative objects falsely clickable. Do not reduce an explorable shop or home to a generic dialogue pop-up: use a dedicated illustrated interior and meaningful object interactions where the story supports them.

## Camera and composition rules

- Maintain a coherent first-person camera height and direction within a location.
- Use landscape scene art as the source composition; crop responsively for the phone UI without changing the implied geography.
- Keep important doors, paths, counters and interactable objects clear of dialogue and choice overlays.
- Reuse the same environmental landmarks and prop silhouettes across adjacent angles.
- Avoid changing focal length or scale dramatically between connected views.
- No characters or embedded text in environment-only plates unless a specific authored scene requires them; character portraits and UI are layered separately.

## Main neighbourhood geography

The neighbourhood is approximately six detached properties distributed through a broad, quiet, green tract. It is not a row of houses along one narrow street and not a luxury gated resort.

- Each house has a distinct, generous private plot and garden.
- Several metres of open planted space separate properties; use trees, shrubs, lawns and natural ground to establish real distance.
- The road network bends through the landscape and should not force all six homes into one camera frame.
- A neighbourhood overview may show only two or three homes clearly; other properties can be located through the map and their own approach scenes.
- Preserve consistent road bends, boundary walls, large trees, slopes and distant ridgelines between overview and street-level views.
- The wider town remains inland in coastal Karnataka, with Western Ghats-inspired green hills and tropical vegetation. It is a modern low-rise town, not a village, resort or dense Bengaluru-like layout.

## Grandparents' home — first location record

Provisional stable ID: `rao-grandparents-home`.

The house belongs to Srinivasa Rao and Saraswathi Rao. Candy stays with them in their existing family home; this is not a newly purchased or rented property. The Chapter One story bible establishes a guest bedroom for Candy's stay but does not lock its floor. An upper floor is conditional, not mandatory.

The first generated exterior is only a visual study, not approved canon. Before it becomes a runtime asset, establish and approve:
1. A single canonical front/approach view.
2. A top-down or written floor plan with room connections.
3. Gate, driveway, porch and entrance relationships.
4. Living/dining/kitchen/hallway/bedroom camera views.
5. Exterior-to-interior sightlines (especially windows and veranda).
6. Matching day, evening, night, rain and post-rain variants.

Do not independently redesign the house for each view. The same roof, facade, window rhythm, materials, garden boundaries and major trees must recur.

## Asset approval checklist

An image is not approved for runtime use until all are true:

- Correct setting, climate, scale and architectural language.
- Correct property spacing and geography.
- Matches the location's written layout and other approved views.
- No impossible doors, windows, stairs, paths or sightlines.
- No accidental duplicate house designs or inconsistent landmarks.
- Composition leaves room for the phone UI and dialogue overlays.
- Correct aspect ratio, resolution and compression for Android.
- Stable asset ID, filename, source and continuity notes recorded.
- User has had a chance to reject or correct major canon-defining artwork.

## Production sequence

1. Lock the six-property neighbourhood layout and shared geography.
2. Establish the grandparents' house as the first complete location set.
3. Create connected exterior and interior camera views from that same design.
4. Create lighting/weather variants only after the base views match.
5. Apply the same location-record process to the other five homes and public locations.
6. Only then integrate approved files into runtime scenes and wire interactions to their stable IDs.
