# Ananya expression asset register

**Purpose:** inventory the approved expression portraits available for Ananya's dialogue presentation and define what they can safely drive in the animation pipeline.

**Visual review:** [Ananya expression atlas](../../public/dev/ananya-expression-atlas.html)

## Source-of-truth assets

All source images are existing approved files under `art-bible/characters/`. Do not overwrite, crop destructively, or replace these originals as part of rig preparation.

| State ID | Source filename | Intended presentation state |
|---|---|---|
| 00 | `ananya_exp_00_neutral.png` | Neutral / default |
| 01 | `ananya_exp_01_warm_greeting.png` | Warm greeting |
| 02 | `ananya_exp_02_amused.png` | Amused |
| 03 | `ananya_exp_03_laugh.png` | Laughing |
| 04 | `ananya_exp_04_smile.png` | Smile |
| 05 | `ananya_exp_05_listening.png` | Listening |
| 06 | `ananya_exp_06_thoughtful.png` | Thoughtful |
| 07 | `ananya_exp_07_concerned.png` | Concerned |
| 08 | `ananya_exp_08_practical_explanation.png` | Practical explanation |
| 09 | `ananya_exp_09_mild_exasperation.png` | Mild exasperation |
| 10 | `ananya_exp_10_firm_resolve.png` | Firm resolve |
| 11 | `ananya_exp_11_quiet_vulnerability.png` | Quiet vulnerability |
| 12 | `ananya_exp_12_pleased_approval.png` | Pleased approval |

## Supported now

- Choose an expression portrait as a discrete dialogue state.
- Crossfade between complete approved expression portraits.
- Use the existing portraits as visual references for a future authored face rig.
- Keep a static expression fallback and respect reduced-motion preferences.

## Not supported by these files alone

These are complete portraits, not layered facial components. They do **not** provide independent eye-open/eye-closed artwork, eyelids, iris/pupil layers, mouth phonemes/visemes, or clean facial-part masks. A crossfade between two portraits is an expression change, not a blink or lip-sync.

The flattened body artwork is also not a skeletal rig. Do not rotate or warp the complete portrait and describe that as character body animation.

## Required authored art before true facial animation

1. A clean head/face base layer with consistent canvas dimensions and pivot.
2. Eye-open and eye-closed artwork (plus any needed intermediate blink state), with hidden pixels reconstructed behind lids.
3. Mouth rest and a small authored viseme set for speech; keep the shape set consistent with the character's approved design.
4. Separate brows only if the artist can provide clean masks and reconstructed pixels.
5. A layer map recording canvas size, pivot, z-order, source provenance, and overlap.
6. A visual review showing the parts recombine without seams at neutral and representative expressions.

## Required authored art before body rigging

Head, neck, torso, upper arms, forearms, and hands need independently usable layers with overlap/hidden-area reconstruction. The current turnaround and flattened body image are references, not those layers. Do not invent missing anatomy by stretching the source image.

## Runtime acceptance gate

- Expression state changes use only the approved portraits above until layered facial artwork exists.
- Real blink and lip-sync claims remain disabled until the corresponding authored assets exist.
- No whole-image drifting/bobbing is presented as skeletal or facial animation.
- Keep reduced-motion and static fallbacks.
- Preserve offline loading and test/build requirements before integrating a runtime dependency.

**Current status:** expression inventory and review atlas are in place. A true facial rig is not complete; it is blocked on authored facial-part layers and hidden-area reconstruction.
