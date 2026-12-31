# Environment Asset Production Workflow

Status: production procedure; no generated environment image is approved by this document.
Owner: environment artwork production.
Out of scope: character portraits, expressions, wardrobe and character pose sheets.

## Before each generation

Complete this short scene card before requesting an image:

- Stable location ID:
- Camera/view ID:
- Camera position and approximate eye height:
- Camera facing direction:
- Destination or adjacent view:
- Fixed architecture/landscape anchors visible:
- Fixed doors, windows, furniture or paths visible:
- Current time/weather:
- Temporary state changes, if any:
- Dialogue/choice UI safe area:
- Approved reference images to preserve:

If the stable location ID, camera ID, facing direction or anchors are unknown, do not generate a supposedly canonical view. Resolve the scene card from the location record first.

## Prompt construction order

1. **Identity:** name the exact location and its established architectural/landscape identity.
2. **Camera:** describe where the viewer stands, eye height, facing direction and framing.
3. **Fixed anchors:** list the roofline, doors, windows, trees, paths, boundary edges and furniture that must match.
4. **Regional material:** use only relevant coastal-Karnataka cues from the visual standard.
5. **Lighting/weather:** describe the current conditions without changing the set.
6. **Composition:** specify horizontal 16:9 framing and preserve important scene content outside the dialogue overlay zone.
7. **Exclusions:** no characters, silhouettes, text, logos, watermarks, invented doors, changed architecture or neighbouring houses compressed into the same frame.

## Connected-view generation

Generate one canonical establishing view first. Review it against the location record before generating adjacent angles. Use that approved image as a visual reference for the next view where the image tool supports references.

Do not generate ten unrelated interpretations of one house and then attempt to reconcile them. Work outward from a single stable design:
1. Establishing exterior.
2. Gate/approach.
3. Porch/entrance.
4. First interior junction.
5. Main room.
6. Connected adjacent room.
7. Garden/veranda or upper-floor room.
8. Secondary angles and time/weather variants.

A later view may reveal details not visible in the establishing image, but it must not contradict its layout.

## Review checklist

Reject or revise an image when any answer below is "no":

- Is the image landscape 16:9?
- Does it depict the correct stable location?
- Is the camera position physically possible?
- Do all visible fixed anchors match the location record and approved source?
- Are room connections and outdoor access physically plausible?
- Does the image preserve the correct regional identity?
- Is the scene free of characters and readable text?
- Is the composition useful behind the game's UI?
- Does it avoid the known failure modes: dense house rows, houses directly opposite across a narrow road, oversized roads, resort architecture and generic AI polish?
- Can the player recognise this as the same place when returning from another view?

## File and approval lifecycle

Use stable IDs in filenames and keep original source-quality artwork separate from optimized runtime copies. Do not overwrite a previously approved source with a new generation; create a revision and record why it supersedes the prior version.

Record:
- Stable asset ID and filename.
- Location ID and camera/view ID.
- Generation method and source reference.
- Revision/date.
- Approval state.
- Runtime dimensions and optimization status, once relevant.
- Any known continuity limitations.

Approval states are defined in `world/ENVIRONMENT-VISUAL-STANDARD.md`. A generated image remains **Reference / review pending** until it has been checked against the location record. It is not runtime-ready until integrated and tested in the actual game scene.

## Current production boundary

The written environment canon is in place for the six-house neighbourhood, shared green spaces, and the four developed homes. Supporting household identities remain reserved. Character art remains user-owned. Do not substitute assistant-generated character portraits or invent missing residents.

No generated concept image is automatically uploaded to GitHub. Only add binary artwork after it has been deliberately selected as a useful source asset and the repository upload method is verified.
