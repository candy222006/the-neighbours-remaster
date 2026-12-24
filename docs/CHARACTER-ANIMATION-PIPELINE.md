# Character Animation Pipeline — OpenBone Evaluation

Status: technical evaluation complete; character rig production is gated on animation-ready source layers.

## Decision

Use [OpenBone](https://github.com/UXCentury/open-bone) as the first candidate for character skeletal animation, with its MIT-licensed browser player (`@openbone/player`) as the likely runtime for this Vite/TypeScript game.

Do not add the runtime dependency to the game until a real character rig has been authored and rendered successfully. A player with no authored `.obone` assets would add bundle weight without providing an in-game benefit.

OpenBone provides:
- 2D bones, weighted meshes, inverse kinematics and constraints.
- Keyframed animation, animation blending and state machines.
- Slot attachments that can switch between facial artwork variants.
- Lip-sync timelines and WAV-driven mouth-shape generation.
- PNG/GIF/frame rendering and state-machine simulation for verification.
- An MCP server that exposes project, rigging, animation, rendering and export operations to an AI agent.
- A browser player with WebGL2 and Canvas 2D fallback.

Reference: [OpenBone repository](https://github.com/UXCentury/open-bone), [web player package](https://github.com/UXCentury/open-bone/tree/main/packages/player), [MCP package](https://github.com/UXCentury/open-bone/tree/main/packages/mcp).

## What the current portraits can and cannot do

The three current master portraits are high-resolution PNG files:
- `art-bible/characters/ananya.png`
- `art-bible/characters/meera.png`
- `art-bible/characters/devika.png`

A complete portrait can be imported as a single image region. That is enough to test loading, framing, a small whole-image idle motion and a basic rig attachment.

A single flattened image is **not** enough for convincing independent facial or body animation:
- Moving an eye, eyelid or mouth independently requires separate artwork/slots, or carefully prepared replacement frames.
- Turning the head independently requires the head to be separated from the neck/torso, with the hidden areas reconstructed.
- Moving an arm independently requires a separate arm layer and clean pixels underneath it.
- A full-body walk cycle requires full-body artwork and separated limbs; the current portrait assets are not a substitute.

OpenBone's mesh deformation can bend a single image, but bending the whole flattened portrait to imitate separate anatomy would distort facial features and clothing. We will not use that as a shortcut and call it character animation.

## Production scope for this visual novel

The first useful target is an expressive, waist-up dialogue character, not a full-body platform-game rig.

Each character rig should support:
1. Idle: subtle torso breathing, slight head motion and occasional natural blink.
2. Dialogue: controlled speaking state, with mouth-shape changes when suitable mouth artwork is available.
3. Listening: stillness with small eye/head attention shifts.
4. Expression variants: neutral, warm, amused, focused, thoughtful and concerned.
5. Upper-body gestures: only where the supplied layers support them (for example, a small hand/arm gesture).
6. Reduced-motion and low-performance fallbacks.

Walking, full turns, seated poses and complex object handling are later work and require additional source artwork.

## First in-game animation experiment

A portrait-motion layer has now been implemented for the three approved master images. It is deliberately a lightweight proof of concept rather than a claim of full skeletal animation.

- Each portrait has its own calibrated eye and mouth anchor coordinates.
- Blinks are scheduled at irregular intervals, pause while the page is hidden, and respect the system reduced-motion preference.
- The eyelid overlays close over the existing eyes; the speaking overlay animates only while a character is delivering a line. Characters with visible choices enter a listening state.
- The portrait image has a very small breathing-scale/position cycle. This remains whole-image motion, not a separated torso rig.
- All artwork and animation logic are local, so the feature does not require a network connection.

The eyelid and mouth shapes are procedural overlays, not replacement facial artwork. They must be visually reviewed at the actual dialogue size. If an overlay looks misaligned or artificial on any portrait, adjust that character's profile or disable the relevant overlay; do not force a bad effect into production. Proper facial deformation, expressive mouth shapes, independent head/arm movement and skeletal posing still require separated layers or purpose-made expression frames. OpenBone remains the candidate for that later rigging stage.

## Required source-art structure

Keep the approved master face as the identity reference. Generate or prepare transparent PNG layers from that exact identity; do not redesign the characters during rig production.

Minimum useful layered set per character:
- Head/face base, with hair and ears handled consistently.
- Neck and upper torso.
- Left and right upper arms and forearms/hands where visible.
- Eye-open and eye-closed artwork (or a blink sequence).
- Mouth-rest plus a small set of mouth shapes if dialogue lip-sync is desired.
- Optional expression variants where a real expression cannot be produced cleanly by rigging.

All pieces must align to one shared canvas and anchor/pivot guide. Transparent edges should be clean, with overlap/hidden-area coverage at joints. Do not bake backgrounds, labels or dialogue text into the character artwork.

A set of complete expression portraits can be used as a fallback sprite-swap pipeline if clean separated layers are unavailable. That is preferable to distorting a flattened face.

## Integration plan

1. Build one proof-of-concept rig for one character before duplicating the process.
2. Import the approved source layers into OpenBone and create a small head/torso rig.
3. Author idle, blink and speaking/listening states.
4. Render still frames and a short looping GIF; inspect facial proportions and seams at the actual in-game portrait size.
5. Run OpenBone validation/state-machine simulation.
6. Integrate the resulting local `.obone` file with `@openbone/player`; keep all art local for offline play.
7. Measure bundle size, frame rate and memory on a mobile-sized viewport before adopting the runtime for all three characters.
8. Add the remaining character rigs only after the first one passes visual review.

## Tooling and current limitation

OpenBone's repository documents an MCP server (`@openbone/mcp`) that lets a connected agent create projects, import images, rig bones/meshes, author animation states, render frames and export files. The repository and its public authoring/runtime documentation have been inspected.

This development environment currently has GitHub repository access but does not expose a live OpenBone editor/MCP session. Therefore no claim is made that a rig has already been created or that the MCP editor has been operated. The first rig must be produced through an available local/editor workflow or a future connected MCP session, then checked into this repository.

## Acceptance criteria

The animation foundation is not complete until:
- At least one approved character is visibly animated in the game using an authored rig or prepared animation frames.
- Idle motion is subtle and does not deform the face.
- Blink and speaking states use actual facial artwork, not a filter or a whole-image wobble.
- The animation can be paused or reduced for accessibility/performance.
- The project builds, tests pass, and the animation works without a network connection.
- The first rig has been visually reviewed before the workflow is repeated for the other two characters.

## Asset count

The original first-pass target remains 30 images. The repository currently has 9 environment backgrounds and 3 master character portraits (12/30); 18 more images remain. This animation pipeline does not silently change that target or count generated rig files as replacement background artwork.
