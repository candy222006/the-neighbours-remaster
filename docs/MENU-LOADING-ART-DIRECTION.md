# Main Menu & Loading Screen — Art Direction and Production Plan

Updated: 1 January 2027
Status: production direction approved internally; environment artwork not yet approved or integrated.

## Canon and non-negotiables

- Fictional inland coastal-Karnataka town between Udupi and Mangaluru; spacious, low-rise homes and greenery gaps.
- Grandparents' existing house is the menu's world anchor, not a generic mansion, resort, apartment or newly invented property.
- Visual identity: realistic photographic or cinematic 3D-rendered environments presented as 2D scene plates. The game remains a 2D illustrated/VN experience; the backgrounds must read as believable real places, not hand-painted art, anime, low-poly scenery or flat geometric illustration.
- No third-person Candy portrait. No Ananya/Meera/Devika portrait as title or loading wallpaper.
- No geometric SVG landscape, CSS gradient landscape, unrelated stock collage, or AI-looking substitute.
- Menu controls remain live DOM controls. Do not bake words, button shapes, progress or percentages into artwork.
- Loading progress reflects real essential-asset readiness; minimum visible time 6 seconds, ordinary target 6–9 seconds, hard ceiling 10 seconds. Reduced motion must be respected.

## Research and design decisions

### Main menu composition

The final layout is not locked until the environment proof is reviewed. A restrained folio layout remains one option, but must not force a paper/ink illustration treatment onto realistic scene art. Test the realistic house plate first against a clean, integrated menu composition:

- The environment panel uses an authored realistic 3D render of the grandparents' house and grounds, with a coherent camera and physically plausible materials. It must read as the actual property and establish the town's material/vegetation language.
- The facing page is a deliberately composed navigation surface with a strong title hierarchy, restrained menu options, clear selected state, and subtle tactile transitions.
- The menu typography, controls and scene share one restrained visual language without obscuring the environment. Do not impose paper/ink styling or a thick opaque rectangle over the render.
- Keep the button count limited to New Game, Continue (only when a save exists), Load, Settings and Credits. Do not invent Gallery/Extras features.
- Ambient movement should be sparse and scene-specific (e.g. distant foliage or rain), not looping motion on every element.

This is informed by the open-page/comic composition documented in the Dark Coffee menu/UI devlog, where the artwork and menu occupy separate pages and the interface maintains one visual language across screens. It is also consistent with the production case study for Best Served Cold, which treats logo, menu, icons and in-game interface as one designed family:
- https://gamedev.net/blogs/entry/2298427-making-the-interface-part-of-the-comic-ui-design-i
- https://gamedev.net/blogs/entry/2298703-making-a-comic-book-menu-in-unity-page-turns-interactive-cats-and-save-system-problems
- https://majgat-world.artstation.com/projects/L4lOer

A menu should preview the game's identity and respond clearly to input; hover/touch feedback and restrained background motion are useful only when they serve the scene:
- https://www.gamedeveloper.com/design/how-to-create-immersive-game-intros

### Loading composition

The loading screen is a separate environmental composition, not the menu artwork cropped or recoloured. It should show a quiet, wider view of the same region at a distinct time/atmosphere, with the title, one short line of story tone and an honest progress treatment in a quiet central/safe area. No character portraits. The progress bar and status are runtime controls/data, never painted into the art.

### Regional architecture and materials

The grandparents' property must be a contemporary, spacious family home with a believable coastal-Karnataka vocabulary: Mangalore-tile roof, shaded veranda, deep eaves, timber, laterite/stone accents, planted setbacks, a lived-in entrance and regional tropical vegetation. It should not be a heritage mansion or a generic European/Japanese villa.

Reference studies:
- Beeri Residence / Mangalore tile, laterite, Karkala stone and verandah: https://www.architectandinteriorsindia.com/projects/live-in-true-mangalore-style-at-this-humble-abode
- Raja's Cottage, Mangalore, with local tiled roof and facade detailing: https://www.birlaopus.com/content/dam/grasimsbirlaopusconsumerwebsite/in/en/qr-code/exterior-colour-guide-desktop.pdf#page=30
- Mallige, Yermal, coastal Karnataka, with high sloping Mangalore-tile roof, courtyard, shaded veranda and locally grounded material palette: https://www.buildofy.com/blog/this-introverted-coastal-home-in-karnataka-is-rooted-in-childhood-memories/

These are visual references only; their photographs are not runtime assets and must not be traced or redistributed.

## Candidate asset evaluation

| Candidate | Evidence | Decision |
|---|---|---|
| Potat0Master House Exterior Mini Pack | Creator states 24 day/evening/night variants, 1080p/4K, no generative AI, royalty-free commercial use, edits permitted, standalone redistribution prohibited. Preview inspected: a two-storey yellow suburban house behind a high block perimeter wall. https://potat0master.itch.io/free-visual-novel-backgrounds-house-exterior-mini-pack | Rejected for the Rao home: the generic suburban facade, high wall and compound-first framing do not match the grandparents' spacious coastal-Karnataka property. |
| __ess__ VN Assets — House Entrance | Creator states digitally hand-painted, 2560×1440, commercial use and edits permitted, no standalone redistribution. Preview inspected: brick wall, blue panel door, clipped flowering shrubs and low iron fence. https://ess-vn-assets.itch.io/visual-novel-background-house-entrance | Rejected for the Rao home: attractive hand-painted work, but clearly non-regional brick-and-iron-gate architecture. |
| Spiral Atlas — Contemporary VN Backgrounds | Creator states consistent filtered/painted treatment, 1920×1080, CC BY with credit and link required, commercial edits permitted. https://spiralatlas.itch.io/contemporary-vn-backgrounds | Rejected for runtime: its described base-house/downtown/subway subjects do not establish coastal-Karnataka architecture or the grandparents' home. Useful as a study of style consistency only. |
| Cacophony's Project — Modern Japanese House | Creator states 1920×1080 anime-style Japanese house; no generative AI; terms file must be checked. https://cacophonysproject.itch.io/modern-japanese-house-vn-background-pack | Rejected for runtime because its architecture and cultural setting conflict with canon. |
| Florassence — Garden VN Backgrounds | Creator states edited Pexels source imagery, 1920×1080 and personal/commercial use. https://florassence.itch.io/garden-backgrounds | Rejected for runtime: photo/filter construction and generic garden locations do not satisfy the authored regional environment requirement. |
| heartpunch! — Hand Painted Nature Backgrounds | Creator states six backgrounds hand-painted from scratch at 1920×1080, CC0 1.0, commercial use and edits permitted. https://heartpunchstudio.itch.io/hand-painted-nature-backgrounds-pack | Rejected: the user explicitly prefers realistic environments, not hand-painted backgrounds. |

| Thighlight — Modern Home Background Pack | 30+ modern-home scenes, 1920×1080, commercial use and modification allowed; listing declares AI-assisted graphics. https://thighlight.itch.io/modern-home-background-pack-full | Rejected: AI-assisted source is outside the established no-surprise-generation/art provenance standard, and its generic home design is not the Rao property. |
| Rachel Chen — Tropical Town by the Sea | Tropical VN backgrounds; listing declares AI-assisted graphics and a single-user licence. https://rachelchen.itch.io/tropical-town-by-the-sea-pack | Rejected: AI-assisted source, beach/coastal framing and licence constraints do not suit the inland town or the bespoke grandparents' property. |


No third-party background is approved for runtime by this document. Free availability is not an art-direction pass. A listing description or preview collage is not a substitute for inspecting the exact full-resolution files and included licence/readme.

## Scene asset production breakdown

The title environment must be authored as a real 3D scene and rendered to individually addressable 2D layers where useful, not one flat collage:

1. Far atmosphere: sky, cloud bands, distant Western Ghats ridge and mist.
2. Mid-ground: areca/coconut grove groupings, local tree silhouettes and neighbouring greenery with spacing that supports the canon.
3. Hero architecture: roof planes and tile detail, veranda, columns, wall finish, windows, doors, steps and boundary.
4. Foreground: laterite/stone path edges, driveway, garden beds, selected tropical plants, tree branches and ground cover.
5. Light/weather: one authored time-of-day lighting pass, wet-surface response only if rainy, subtle leaf/rain/bird animation layers as appropriate.
6. Loading view: a separately composed valley/lane/house context with its own framing and atmosphere.

Each source item requires creator/source, exact licence, original dimensions, modifications, intended layer, stable asset ID and status in `art-bible/ASSET-REGISTER.md`.

## Runtime and acceptance

- Keep all current button IDs and working save/settings/credits actions intact while replacing presentation.
- Continue is hidden when no valid save exists.
- Landscape master composition must remain legible at 787×360 and 20:9 landscape; verify touch targets and title safe areas.
- The scene art is a separate asset layer; controls are accessible HTML/DOM.
- Loading status must count every essential local art asset, handle failures honestly and never display fabricated percentages.
- Minimum visible duration: 6 seconds. Normal maximum target: 9 seconds; hard ceiling 10 seconds except a genuine slow device/load failure, which must show a truthful waiting state rather than falsely claim completion.
- Respect prefers-reduced-motion.
- Run typecheck, unit tests, production build and APK build. Do not claim physical Android acceptance without hardware testing.

## Current state

- Main branch has no approved environment artwork in `public/assets`; the only environment reference is an old SVG candidate and is not acceptable as final art.
- Character PNGs remain identity/scene references only and are not menu wallpaper.
- The title currently uses CSS-built scene geometry and the boot screen only preloads the animated logo. Both need replacement/integration after suitable authored environmental art is available.
- The first production gate is now an editable Blender scene for the grandparents' property. The first procedural scene source is tracked at `art-bible/blender/build_rao_house.py`; it is not an approved render and must be run and visually reviewed before runtime use. Poly Haven CC0 models/textures are candidates only after individual inspection. No hand-painted or generated-image fallback is authorised by this document. The final menu layout and separate loading composition must be designed against an approved realistic render, not empty placeholders.


## First production artifact — GH-EXT-PROOF-001

The initial editable Blender scene source and its provenance/acceptance notes are in `art-bible/blender/`. It builds the grandparents' existing property from original procedural 3D geometry: the contemporary house shell, Mangalore-tile roof, shaded veranda, timber entrance, laterite details, open boundary, tropical planting and distant ridge. The source currently has syntax validation only; no `.blend` or PNG render is claimed until Blender actually executes it. The asset register remains unchanged until the render is reviewed and approved.
