# Ananya — facial rig source-art brief

Status: **art production specification; no new facial artwork is included in this commit.**

This brief is for preparing animation-ready layers from Ananya's already-approved design. The approved master portrait and expression portraits remain the identity references. Preserve her face, hairstyle, age presentation, skin tone, proportions, clothing and illustration finish. Do not redesign her.

## Why this is needed

The current dialogue renderer has a lightweight procedural overlay prototype: eyelids are positioned over the portrait and the speaking mouth is a CSS-generated shape. It can demonstrate timing and state wiring, but it cannot reproduce Ananya's actual eyelid folds, iris occlusion, mouth anatomy, teeth, tongue, or expression-specific lip shapes. The overlay must not be treated as final-quality facial art.

The approved expression PNGs are complete portraits. They are useful as references and for discrete expression swaps, but they do not contain independent facial parts.

## Source references

- `art-bible/characters/ananya.png` — approved master portrait / identity reference.
- `art-bible/characters/ananya_bone.png` — flattened full-body reference; not an actual rig.
- `art-bible/characters/ananya-turnaround.png` — multi-view anatomy reference; not separate animation layers.
- `art-bible/characters/ananya_exp_00_neutral.png` through `ananya_exp_12_pleased_approval.png` — approved expression references.

Never paint over or replace these source files. Deliver new files in a separate directory.

## Delivery format

- Transparent PNG, lossless.
- Every layer uses the exact same canvas width and height as the chosen master portrait source.
- Keep original pixel alignment; do not trim each layer independently.
- Use descriptive filenames and a manifest with source provenance.
- No baked background, labels, drop shadows, dialogue text, or UI.
- Include one composite preview on the original portrait background and one transparent checkerboard preview.
- Deliver both the editable layered source (PSD, ORA, or Krita) and exported PNG layers.
- Keep all edits non-destructive and preserve an untouched source copy.

## Required facial layers — first pass

| Layer | Required artwork | Notes |
|---|---|---|
| face-base | Face skin with both eyes and mouth areas prepared for overlays | Reconstruct skin behind all movable parts. |
| hair-front | Forehead/fringe/side locks that overlap the face | Keep separate from face if it occludes eyelids or brows. |
| eye-left-open | Ananya's actual open left eye | Match the neutral expression exactly. |
| eye-right-open | Ananya's actual open right eye | Match the neutral expression exactly. |
| eye-left-closed | Fully closed left eyelid with natural crease | Not a flat skin-colour rectangle. |
| eye-right-closed | Fully closed right eyelid with natural crease | Match the actual eye angle. |
| brow-left | Left brow, if it moves independently | Include clean underlying skin. |
| brow-right | Right brow, if it moves independently | Include clean underlying skin. |
| mouth-rest | Closed/resting mouth | Match the neutral portrait. |
| mouth-A | Open vowel shape | Natural jaw/lip opening; not a CSS oval. |
| mouth-E | Wide vowel shape | Preserve lip volume and teeth only where visible. |
| mouth-O | Rounded vowel shape | Keep consistent with Ananya's face. |
| mouth-MBP | Closed lips for bilabial sounds | Must visibly close. |
| mouth-FV | Upper teeth/lower lip contact | Only if visually clean at dialogue size. |
| mouth-L | Tongue/teeth shape | Only if artist can draw it convincingly. |

The first deliverable may omit optional brows and FV/L visemes if time is limited. Do not omit both closed-eye layers or the core mouth states and still call the face rig complete.

## Hidden-area reconstruction

The artist must paint the pixels that will be exposed when layers move:

- Skin behind eyelids and brows.
- Face skin beneath the mouth-rest layer.
- Hair/forehead edges beneath any movable fringe.
- Any neck/cheek pixels hidden by the head/hair overlap.

No blank holes, transparent seams, doubled outlines, or smudged clone marks are acceptable at 100% zoom and at the actual in-game dialogue size.

## Facial motion target

1. **Blink:** open → closed → open, approximately 100–150 ms total, with slight natural asymmetry allowed only if it still looks like Ananya.
2. **Speaking:** cycle a small set of authored visemes while a line is active; no perpetual mouth flapping while listening.
3. **Listening:** mouth-rest, eyes open, occasional blink.
4. **Expression:** use the approved complete expression portraits as discrete fallback states until artist-authored brows/mouth variants exist.
5. **Reduced motion:** freeze blink/speaking motion cleanly and retain a readable static portrait.

Do not infer audio-driven lip sync from text timing. A timed viseme loop is only a visual speaking approximation unless synchronized to actual audio.

## Review checklist

- [ ] Neutral composite matches the approved master portrait at 100% opacity.
- [ ] Open eyes match source eye shape, direction, iris placement and highlights.
- [ ] Closed eyes read as naturally closed eyes, not painted bars.
- [ ] Mouth states retain Ananya's lip design and facial proportions.
- [ ] No exposed gaps when blinking or changing mouth shapes.
- [ ] No halo, fringe, mismatched skin colour or edge chatter.
- [ ] All layers share one canvas and documented pivot/anchor coordinates.
- [ ] Preview reviewed at desktop and narrow mobile dialogue sizes.
- [ ] Original reference files remain byte-for-byte unchanged.

## Integration boundary

Do not remove or replace the current procedural prototype until the new artwork has been imported, visually reviewed, and verified in the actual dialogue renderer. Then replace the procedural eyelid/mouth shapes with authored layer slots. Keep the expression portrait crossfade as a fallback.

**Acceptance:** this brief is complete as a specification only. The facial rig itself remains incomplete until the layered art and reconstruction pass are delivered and visually approved.
