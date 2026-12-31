# Environment Visual Standard

Status: production standard for new environment references.
Applies to all neighbourhood, town, exterior and interior environment artwork. Character portraits and character expression assets are outside this document's scope.

## Format and framing

- Default environment canvas: landscape 16:9.
- Compose for a horizontal game scene, with the main architectural or landscape read remaining visible when dialogue UI occupies part of the frame.
- Keep essential doors, interaction targets and continuity anchors clear of likely dialogue-panel and choice-overlay zones.
- Prefer eye-level or modestly elevated human viewpoints. Avoid drone-like overview angles except for a dedicated geography reference.
- Use consistent perspective within a location set. A connected camera angle must feel like a person has turned or walked, not teleported to a redesigned set.
- No vertical portrait composition for environment backgrounds.

## Regional identity

The setting is a fictional inland town between Udupi and Mangaluru in coastal Karnataka. It is modern and low-rise, with Western Ghats-inspired green ridgelines and a humid tropical landscape. It is not a generic Southeast Asian resort, North Indian city, Bengaluru high-density suburb or remote village.

Use plausible regional cues: laterite or natural stone in restrained applications, terracotta/Mangalore-tile roof forms, deep rain overhangs, tropical broadleaf trees, areca and coconut palms where appropriate, banana plants, monsoon drains, red-brown earth, moss and rain-darkened surfaces. Do not force every cue into every frame.

## Architecture and atmosphere

- Modern, comfortable, low-rise buildings; detached homes with gardens and real side setbacks.
- Natural materials, practical construction, shaded outdoor transitions and generous windows.
- Lived-in imperfections: rain marks, fallen leaves, slightly uneven garden edges, ordinary household objects.
- Natural light and believable weather. Avoid glossy showroom lighting, excessive HDR, artificial teal-orange grading and plastic-looking surfaces.
- Wealth can be shown through space, maintenance and quality materials, not giant mansions or luxury-resort tropes.
- Keep the environment visually mature and grounded; no anime styling, fantasy architecture or generic AI concept-art excess.

## Continuity requirements

Before generating a view, identify its stable location ID, camera ID, facing direction, visible fixed anchors, connected destination and any state/weather variation. Use approved references when available. If a reference has not been approved, treat generated output as a visual study, not canon.

Within one location:
- Architecture, room dimensions, door/window positions, furniture layout and major vegetation remain fixed.
- Time of day changes light direction/intensity, not the layout.
- Weather changes wetness, cloud, rain, puddles and vegetation response, not the building.
- Movable props may change only when a defined interaction or story event changes their state.
- Never fabricate a new doorway to make a transition convenient.

## Negative constraints

No characters or human silhouettes in environment-only artwork. No readable text, logos, watermarks, fake signage or legible license plates. No vertical framing. No dense rows of homes, houses pressed against one another, oversized roads, skyscrapers, resort compounds or generic suburban cul-de-sacs.

## Asset status vocabulary

- **Reference / review pending:** available for study, not approved.
- **Approved source:** visually reviewed and accepted as the location's canonical source.
- **Runtime ready:** approved, correctly cropped/optimized, named and integrated into the runtime asset pipeline.
- **Superseded:** retained for traceability but no longer used as the current source.

A generated file does not become approved merely because it exists in a repository. Do not mark an asset runtime-ready until technical integration and visual checks are complete.
