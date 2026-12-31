# Visual Asset Research & Production Standard

Updated: 1 January 2027

## Purpose

Rebuild THE NEIGHBOURS' visual presentation around authored, scene-specific artwork and individually tracked source assets. This is a 2D illustrated visual novel/life simulation. Do not convert gameplay to 3D, and do not substitute a collage of unrelated stock art for a coherent location.

The canonical setting is a quiet, modern, low-rise inland town between Udupi and Mangaluru: spacious tropical homes, Western Ghats ridgelines, areca/coconut groves, laterite/stone, warm timber, monsoon light, lakes/rivers and generous greenery. It is not a generic village, resort, dense Bengaluru street, Japanese suburb or fantasy forest.

## Research findings and source assessment

| Source | What it offers | Licence evidence | Project decision |
|---|---|---|---|
| [Poly Haven](https://polyhaven.com/) | Curated HDRIs, photogrammetry/PBR materials and 3D models | All listed assets CC0; commercial use and redistribution permitted without attribution. [Licence](https://polyhaven.com/en/license) | Approved source for individually selected materials, environment lighting references and suitable prop models. Not a drop-in 2D background library; a model/HDRI still needs an intentional 2D production/render step. |
| [ambientCG](https://ambientcg.com/) | PBR surfaces, decals, HDRIs and some models | CC0 1.0; can be modified and included in games, including commercial projects. [Licence](https://docs.ambientcg.com/license/) | Approved for individual material maps and surface detail. Never use a texture preview as finished environment art. |
| [Potat0Master — House Exterior Mini Pack](https://potat0master.itch.io/free-visual-novel-backgrounds-house-exterior-mini-pack) | 24 house-exterior lighting variants, 1920×1080 and 3840×2160 PNG/WebP; creator states no generative AI | Royalty-free personal/commercial use, editing allowed; do not redistribute the images as a standalone pack. [Listing and terms](https://potat0master.itch.io/free-visual-novel-backgrounds-house-exterior-mini-pack) | Candidate for visual study only until individual scenes are inspected for Karnataka architecture and style fit. Not automatically approved for shipping. |
| [Potat0Master — Mansion Pack](https://potat0master.itch.io/free-visual-novel-backgrounds-mansion-pack) | 77 free interior/exterior variants including kitchen, living room, bedrooms, hallways and pond; 1080p/4K | Royalty-free personal/commercial use and edits; standalone redistribution prohibited. Creator confirms no generative AI and permits 18+/M-rated projects. [Listing and terms](https://potat0master.itch.io/free-visual-novel-backgrounds-mansion-pack) | Candidate reference for room coverage and lighting variants. Architecture/style must be checked scene by scene; do not adopt a foreign mansion as the Rao home. |
| [Delphinium Interactive — Outdoor VN Backgrounds](https://tidalblossoms.itch.io/) | 20 softened oil-painting outdoor backgrounds | CC BY 4.0; commercial edits allowed with creator credit and licence link. [Asset listing and terms](https://getassetpack.com/asset/free-outdoor-visual-novel-backgrounds) | Not approved for in-game use: source depicts North American seasonal parks/rivers/beaches, which conflicts with the established Karnataka setting. Useful only as a composition/lighting reference. |
| [Wenrexa — Nature Decoration Trees](https://wenrexa.itch.io/pack-natural-decoration-trees) | 27 individual PNG tree/bush sprites | Creator's listing states commercial/free-project use; devlog identifies CC0. [Listing](https://wenrexa.itch.io/pack-natural-decoration-trees) | Rejected for runtime: sprite style is not compatible with the mature semi-realistic art direction. Demonstrates the availability of individually separable nature elements, but style fit takes priority over price. |
| [OpenGameArt](https://opengameart.org/) | Community-contributed 2D/3D art, textures, audio and UI | Per-item licences vary (CC0, CC BY, CC BY-SA, GPL and others); inspect each asset's own terms. | Approved discovery source, not a blanket licence. Record exact creator, file, licence and attribution before use. |
| [itch.io free visual-novel/environment assets](https://itch.io/game-assets/free/genre-visual-novel/tag-environment) | Individual creator packs and backgrounds, with varying quality and licences | Per-pack terms vary; free does not mean CC0 or unrestricted. | Approved discovery source. Audit each pack and inspect full-size samples before accepting it. |

## Visual production rules

### 1. Individual asset policy

A scene must not be one flat SVG assembled from circles, polygons and gradients. Each meaningful visible object is a separately identifiable source asset or separately authored layer, with its own stable ID and record.

For an exterior scene, track separately:
- distant sky, cloud/mist and mountain layers;
- plantation/forest ridges and mid-ground tree groups;
- each hero tree species/group (coconut, areca, banana, mango, flowering shrubs);
- house architecture: roof, wall planes, columns, windows, doors, veranda, steps and boundary;
- garden beds, grass/soil, stones, laterite edging, path and driveway;
- foreground leaves/branches and small environmental details;
- light shafts, rain, wet-surface reflections, fireflies and other effects as independent effects/layers.

For an interior, track separately:
- room shell, wall finish, floor material, ceiling and window/exterior view;
- each major furniture piece (sofa, table, chairs, bed, wardrobe, shelves);
- curtains, lamps, rugs, plants, books, photographs, crockery and personal clutter;
- practical light sources and their light/shadow passes.

Do not use one sprite sheet as the only source record. Individual objects must remain independently addressable in the runtime scene graph.

### 2. Composition and scene staging

Use a coherent 16:9 master composition, with a landscape mobile safe frame that also tolerates the phone's wider aspect ratio. Build at least three depth planes (far, middle, foreground). Ground characters with correct scale, perspective, contact shadows, occlusion and shared light direction. Character art belongs inside authored scenes, with intentional staging and room for dialogue—not floating over scenery as a slideshow.

Subtle movement should come from environmental elements (leaves, rain, distant birds, water, curtain movement, light) and deliberate camera motion. Do not animate every object merely to make a static scene appear alive. Preserve stillness when appropriate.

### 3. Character reference handling

The existing Ananya, Meera and Devika images are character reference/identity material. They are not title-screen or loading-screen wallpaper. Do not place a character portrait in the title background or use a row of portraits as a substitute for loading art. Use character art only in a scene where that character is present and properly staged.

Candy remains first-person POV and must not receive a third-person player portrait.

### 4. Style gate

Reject an asset if it is:
- generic anime when the scene requires grounded contemporary Karnataka;
- pixel art, low-poly or toy-like where the scene needs mature semi-realism;
- a crude geometric/vector approximation of a house, tree or person;
- from an incompatible climate, architecture, season or cultural setting;
- visibly AI-garbled, watermarked, low-resolution or compositionally unusable;
- legally unclear or missing a stable source/creator/licence record.

A free asset is not automatically a good asset. A cohesive original scene assembled from carefully selected individual components is preferable to a large mismatched pack.

## Asset register requirements

Every accepted asset gets a row in `art-bible/ASSET-REGISTER.md` with:
- stable asset ID and runtime filename;
- subject/category and intended scene/location;
- source URL, creator and exact licence;
- original dimensions, format and file size;
- modifications/optimisation performed;
- attribution text where required;
- art-direction and continuity notes;
- status: research / candidate / approved / integrated / rejected.

Do not place a candidate in runtime until it passes the style and licence gates. Keep reference/source artwork in `art-bible/`; only approved optimised runtime files belong in `public/assets/`.

## First production slice

The first authored environment set is the title/loading presentation and the grandparents' house exterior/arrival view. It must establish the actual visual language before multiplying rooms and locations. Build one polished scene from individual assets, then reuse its material/lighting rules—not the same background image—for related views.

Acceptance requires:
1. no Ananya/Meera/Devika reference portrait used as title/loading wallpaper;
2. no hand-drawn geometric placeholder SVG presented as finished environment art;
3. individually recorded scene assets and licence evidence;
4. layered scene depth and coherent lighting;
5. reduced-motion support and a meaningful, honest loading sequence that remains visible for at least 6 seconds and normally transitions within 9 seconds (never less than 5 or more than 10 seconds under ordinary asset loading);
6. screenshot review at 787×360 and a wider 20:9 landscape viewport;
7. no claim of Android device acceptance until installed and checked on hardware.
