# Free Asset Curation — First Pass

**Status:** research shortlist; no candidate approved or integrated  
**Date checked:** 1 January 2027  
**Target:** 2D illustrated life-simulation / visual novel, landscape-first, Realme P4 Pro as first Android device target.

## Decision

Use free libraries to reduce the amount of bespoke production, but do not let their default art style dictate the game. The current Art Bible asks for mature, grounded, semi-realistic illustrated environments. Several readily available free game packs are pixel-art or low-poly; they are useful for blockouts, generic props or map symbols, but are not automatically suitable as finished backgrounds beside the existing character art.

The first curation pass therefore identifies candidate sources and explicitly separates:
- **usable source material** (textures, generic props, icons);
- **prototype-only material** (pixel/low-poly kits whose style does not match);
- **custom-composition needs** (signature house, street and menu backgrounds).

## Repository inventory finding

A recursive audit of the current `main` tree found:
- character references under `art-bible/characters/`;
- one SVG title/environment exploration at `art-bible/environment-reference/grandparents-house-title-candidate.svg`;
- existing animated coastal title/loading SVGs and the logo under `public/assets/`;
- **no environment PNG/JPG/WebP files** in the current repository tree outside the character-reference folder.

The older `docs/MAIN-MENU-VISUAL-DIRECTION.md` mentioned five environment PNGs (`bg01_grandparents_house_exterior.png`, `bg07_green_walking_path.png`, `bg08_town_square.png`, `bg09_market_street.png`, `bg10_lakeside.png`) under `art-bible/`, but those files are not present in the current tree. Treat that list as stale until the actual files are recovered and verified; do not build runtime references to them.

## Shortlist

| Source / candidate | What it offers | Licence evidence | Fit for this project | Decision |
|---|---|---|---|---|
| Kenney Furniture Kit — https://kenney.nl/assets/furniture-kit | 140 3D interior props (tables, chairs, beds and similar) | Pack listing identifies CC0; verify the licence file inside the exact downloaded archive before use. | Useful generic room dressing if rendered consistently into 2D. Low-poly style is not a finished-background match. | Shortlist for a small interior-prop test only. |
| Kenney Nature Kit — https://kenney.nl/assets/nature-kit | 330 3D trees, rocks and foliage props | Pack listing identifies CC0; verify the exact downloaded archive. | Useful foliage silhouettes / scene dressing; miniature low-poly look requires consistent rendering and scale. | Shortlist for a small foliage test only. |
| Kenney Roguelike/RPG Pack — https://kenney.nl/assets/roguelike-rpg-pack | 1,700 16×16 tiles for town, interiors, furniture and UI | Pack listing identifies CC0. | Pixel-art, 3/4-view tiles are a substantial mismatch for the project's semi-realistic illustrated VN backgrounds. | Blockout/map-prototype only; do not use in final scenes. |
| OpenGameArt “Modern Houses” — https://opengameart.org/ (search exact title and creator Ritpop) | 2D top-down / 16-bit house and interior tileset | Listing metadata reports CC0; retrieve the original item page and bundled licence before use. | Pixel-art and top-down presentation do not match the first-person illustrated scenes. | Research/reference or map prototype only. |
| OpenGameArt “Indoors Tileset 2D” — https://opengameart.org/ (search exact title and creator kangaru111) | Simple room, kitchen, window, wall and floor tiles | Listing metadata reports CC0; retrieve original item page and bundled licence before use. | Could help rough layout/blockout, but visual finish is not at the target quality. | Blockout only pending direct inspection. |
| ambientCG — https://ambientcg.com/ | PBR materials, surfaces, HDRIs and some 3D assets | Official licence documentation states all downloadable assets are CC0 1.0, including commercial use and redistribution. | Strong source for timber, plaster, laterite/stone-like surfaces, paving and ground material inputs; requires a controlled 2D render/compositing pipeline. | Preferred source for material tests. |
| Poly Haven — https://polyhaven.com/ | 3D models, PBR materials and HDRIs | Official licence page states all assets are CC0 and can be used commercially and redistributed. | Useful for selected generic models, vegetation, furniture and lighting references; raw photorealistic renders may clash with character art. | Preferred source for selective scene-building tests. |

## Licence and provenance rules

- The official ambientCG licence page: https://docs.ambientcg.com/license/
- The official Poly Haven licence page: https://polyhaven.com/license
- Kenney and OpenGameArt licences must be checked per pack/item and against the downloaded archive/readme. Do not rely on a third-party catalogue as the final legal record.
- For every selected file, store its exact item URL, creator, licence/version, downloaded archive/readme, date checked, modifications and intended use.
- CC0 simplifies copyright permissions but does not grant rights to trademarks, identifiable people, or unrelated material bundled into a pack.
- No paid bundle, account or subscription is required or assumed. The paid Kenney all-in-one bundle is explicitly not part of this free-first shortlist.

## Recommended visual pipeline

1. Use existing character art as the identity/style anchor, not as a reason to force unrelated asset packs into the scene.
2. Source CC0 materials from ambientCG and selected CC0 models from Poly Haven / Kenney.
3. Assemble a single camera-consistent scene using a reproducible local 3D render/compositing workflow; output flattened or layered 2D plates for the existing game.
4. Apply one established palette, lens/perspective, light direction, atmospheric depth, shadow softness and painterly finish across all plates.
5. Keep interaction hotspots separate from the background image so doors, objects, map markers and contextual actions remain accessible.
6. Optimise the final 2D exports for landscape phone display; use responsive crops rather than stretching.
7. Keep candidates in the Art Bible review area. Only Candy-approved, rights-checked and optimised files may enter `public/` and the runtime asset manifest.

## First proof of concept

Build one low-cost, non-runtime exterior study of the grandparents' house:
- start from the existing SVG title exploration only as a composition placeholder, not final architecture;
- follow `docs/WORLD-BIBLE.md` for contemporary tropical architecture, generous greenery, sloped/rain-protected roof forms, shaded veranda, restrained laterite/plaster/stone/timber and garden;
- do not add architectural features not established by canon or the dedicated house reference;
- test a small selection of free foliage/material assets rather than downloading entire libraries;
- make the composition landscape-first and reserve quiet negative space for the title/menu;
- compare it at 16:9, wider phone-landscape and shorter landscape crops;
- present one candidate for Candy's review before any runtime integration.

If the 3D render/compositing workflow cannot produce a convincing match without excessive work, stop and reassess rather than spending time dressing a mismatched asset pack.

## Scope boundary

This is a research and curation record only. It does not approve any source asset, add any runtime media, change story canon, introduce a new location, or authorise a 3D gameplay transition. The game remains a 2D illustrated visual novel/life simulation.
