# Chapter One Environment Interaction Candidates

Status: evidence-led production aid. These are candidate interaction targets, not a declaration that every item is already implemented or approved.

Purpose: translate the existing Chapter One and game-design descriptions into a restrained set of environment interactions. The art should make supported targets readable; runtime work can bind them to stable IDs when coding resumes.

## Interaction principles

- The player sees an illustrated first-person environment, not permanent hotspot icons.
- A tap on a supported target gives restrained feedback (a soft tint or brief highlight) before its contextual interaction opens.
- Decorative detail is not automatically interactive. Do not add a hotspot merely because an object is visible.
- Each implemented target needs a stable ID, accessible label, action/result, preconditions, state change, time cost where relevant, repeatability and destination view if it transitions.
- A target can remain visual-only until a scene gives the player a believable reason to interact with it.
- Re-entering a location must preserve meaningful object state. Do not reset a moved, opened, switched-on or collected object simply because the camera changed.

## Evidence-backed candidate register

| Scene/location | Candidate target | Evidence in current story/design material | Candidate interaction | Status / caution |
|---|---|---|---|---|
| Rao home — guest bedroom | Old family photograph | Monday arrival explicitly allows Candy to inspect an old family photograph | Look / recall; optionally record a named memory if the authored scene supports it | Candidate supported. Exact photograph, wall and placement are not established. |
| Rao home — guest bedroom | Familiar object or changed furniture | Monday arrival explicitly allows inspection of a familiar object or changed piece of furniture | Look / contextual observation | Candidate supported. Do not invent the object or its history before scripting. |
| Rao home — living room | Family photographs | The living-room reference visibly contains framed family photos | Visual inspection only unless a chapter scene explicitly connects one to a memory | Observed prop, not automatically a hotspot. |
| Rao home — kitchen | Cooking area / household activity | The kitchen is described as Saraswathi's practical working space; family routines are part of the chapter | Contextual observation or scene-specific conversation | No generic “use every utensil” interactions. |
| Neighbourhood shared corner | Notice board | The Chapter One layout and Monday scene establish a notice board at the entrance-side shared corner | Read a posted notice when a specific authored notice exists | Candidate supported. Board content and posting state must come from a scene, not generated filler. |
| Provision shop | Shelves, counter and goods | The location is a practical shop; Chapter One supports a grocery visit and purchases | Inspect / purchase only for authored items and prices | Shop layout is observed; inventory, owner and prices remain unestablished. |
| Tea stall | Kettle, tea vessels, stools and table | The existing tea-stall image visibly contains these objects; Chapter One supports visiting and staying or leaving | Order / sit only when a scene defines availability and outcome | Objects are observed, but do not make every vessel independently clickable. |
| Town market street | Produce, flowers and household goods | Chapter One explicitly describes these goods and vendors | Inspect / purchase only when the scene provides a concrete item and price | General interaction category supported; exact stalls and inventory are open. |
| Green walking path | Trees, watercourse and surroundings | Chapter One supports a walk and environmental observation | Look / walk / continue along a defined route | Avoid arbitrary collectible wildlife or hidden-object tasks. |
| Community gathering | A small practical task | Saturday outline allows Candy to help with a small task or observe | Help / decline / observe, with authored consequences | The final event, venue and task are not selected; no specific prop should be designed yet. |
| Lakeside | Lake and promenade | Sunday outline supports a deliberate outing; existing image depicts a lake and promenade | Look / walk / sit only if a scene establishes the exact target | Lake identity and route remain unresolved. |

## Do not promote these to interactions without scene evidence

- Every family photo, shelf item, jar, utensil, plant, book or decorative object.
- Unspecified doors, gates, lights, appliances or storage containers.
- Unnamed shop goods, arbitrary collectible items or generic repeat-purchase loops.
- A bus stop, shelter, playground, central plaza or second notice board not established by the spatial canon.
- Any object whose use would imply a room connection, route, floor plan or property feature that has not been verified.

## Art implications

1. Keep the known candidate targets legible in the composition without adding glowing markers, labels or embedded UI.
2. Preserve a clean area for dialogue and choice overlays, but do not hide the primary target behind them.
3. For a connected camera view, retain the same target's position and appearance unless its state has deliberately changed.
4. When a scene requires an interaction close-up, treat it as another camera view of the same location and preserve the parent scene's geometry.
5. Do not generate a close-up solely because a candidate appears in this register. Wait until the authored scene actually uses it.

## Implementation handoff

When coding resumes, promote a candidate only after the scene script specifies:
- what Candy can do;
- why the action is available now;
- what the player sees or learns;
- whether time advances;
- what persistent state or memory changes;
- whether the action can be repeated;
- what happens if Candy declines or leaves.

Use the location's stable ID plus a unique interaction ID. Keep art-facing names descriptive and runtime IDs stable; do not derive IDs from mutable display text.

## Source authority

This register is derived from `docs/GAME-DESIGN.md`, `docs/CHAPTER-1-STORY-BIBLE.md`, the inspected existing environment references recorded in `world/CANON-EVIDENCE-AND-DECISION-LOG.md`, and the current location records. Where a detail is not specified there, it remains unresolved.
