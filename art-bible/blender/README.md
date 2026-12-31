# Grandparents' House — Blender Environment Workbench

**Asset ID:** `GH-EXT-PROOF-001`  
**Status:** first editable procedural 3D construction pass; not art-approved and not integrated into runtime.

## What this pass builds

`build_rao_house.py` creates an editable Blender scene for the existing Srinivasa and Saraswathi Rao property:

- spacious contemporary family-home massing with a Mangalore-tile gable roof;
- individual overlapping terracotta roof tiles, exposed rafters and deep eaves;
- shaded veranda, stone-based columns, timber entrance and broad windows;
- restrained laterite boundary, open gate, stone arrival path and front steps;
- custom procedural coconut/areca palms, banana plants, mango canopy and garden shrubs;
- layered green ridge behind the property;
- 16:9 architectural camera, tropical daylight and editable procedural materials.

This is 3D geometry rendered into a 2D background. It is not a painted background, generated image, stock collage or CSS illustration. The current scene is a first construction pass; proportions, camera, materials and botanical forms need a proper render review and revision.

## Build

Use Blender 4.5 LTS or newer:

```bash
blender -b --python build_rao_house.py
```

The script saves `rao_house_exterior_proof.blend` and renders `rao_house_exterior_proof.png` beside itself. Output is 2560×1440 with Cycles denoising. For a fast preview, temporarily lower `scene.cycles.samples` to 16; final review should use at least 64 samples and inspect roof repetition, plant silhouettes, contact shadows, facade scale and crop safety.

## Asset provenance and licence plan

The authored house geometry remains procedural, but the next render pass now fetches two individually identified Poly Haven CC0 sources into the temporary render workspace: a 2K sky-only HDRI and a 1K scanned Pachira tree. The downloader writes `assets/polyhaven_sources.json` with source, authors, resolution and intended use. These source files are not copied into the game runtime. No generated images or unrelated stock photos are used.

Researched CC0 candidates for a later, individually reviewed realism pass:

| Candidate | Creator / evidence | Licence | Proposed use / decision |
|---|---|---|---|
| [Pachira Aquatica 01](https://polyhaven.com/a/pachira_aquatica_01) | Rico Cilliers (modeling), Rob Tuytel (scanning); 77K tris, 6.9m wide | CC0 per Poly Haven | Tropical broadleaf candidate for a garden specimen/background silhouette. Inspect downloaded model and scale before use; not yet downloaded or integrated. |
| [Island Tree 03](https://polyhaven.com/a/island_tree_03) | Rico Cilliers / Rob Tuytel; coastal tree, 5M tris, 8.5m wide | CC0 per Poly Haven | Possible distant greenery source only; high polygon count means LOD/decimation is required. Not a coconut-palm substitute. |
| [Palm Tree Bark](https://polyhaven.com/a/palm_tree_bark) | Dimitrios Savva (photography), Rico Cilliers (processing) | CC0 per Poly Haven | PBR bark texture candidate for custom palm trunks. Test 2K/4K scale and colour before integration. |
| [Shrub 03](https://polyhaven.com/a/shrub_03) | Poly Haven model library | CC0 per Poly Haven | Small planted-bed candidate only after botanical review; do not assume regional fit from the listing. |

Poly Haven states that its HDRIs, textures and 3D models are CC0 and may be used commercially without attribution: https://polyhaven.com/en/license. Every selected file still needs its own downloaded-file record, source URL, creator, resolution/format, modifications and intended layer in the asset register. A library listing is not proof that a specific model suits the Rao property.

## Current second-pass changes

- Download Poly Haven's `Overcast Soil (Pure Sky)` 2K HDRI (Jarod Guest sky edits; original by Sergej Majboroda). Its current Blender world mapping produced a magenta cast, so the reviewed render deliberately uses Blender's Nishita sky until the HDRI mapping is corrected.
- Import one scanned `Pachira Aquatica 01` specimen (Rico Cilliers modeling; Rob Tuytel scanning; 77K tris; 6.9m wide) as a broadleaf garden tree.
- Use convex overlapping roof-tile profiles and a lower human-eye architectural camera.
- Lower direct and bounce illumination to reduce the washed-out first second-pass render.

The Pachira is a broadleaf tropical specimen, not a coconut or areca substitute; retain it as one garden tree only. Native coconut/areca forms still need proper regional plant assets. The current render is still a low-detail blockout: the house shell, ground, boundary and much of the vegetation are visibly primitive. It is **not art-approved**, not runtime-ready, and does not yet meet the requested realistic/cinematic quality.

## Acceptance gates before runtime use

1. Run the script in Blender and inspect the actual 2560×1440 render at full resolution.
2. Replace weak or obviously procedural-looking plant forms with individually inspected high-quality CC0 assets or improved authored meshes.
3. Check the architecture against coastal-Karnataka references: contemporary family home, Mangalore tiles, shaded veranda, deep eaves, timber, restrained laterite/stone and planted setbacks. It must not read as a mansion, resort, apartment or generic villa.
4. Test crops at 787×360 and 20:9 landscape; keep the full roofline and veranda legible.
5. Create a separate loading-camera composition only after the house scene passes review.
6. Keep this proof out of runtime until visual review and asset-register approval.

## Execution limitation

The authoring container has no Blender executable. The dedicated GitHub Actions workflow downloads the named Poly Haven CC0 sources, runs Blender 4.5 headlessly, and uploads the editable scene plus review render. Inspect the actual render before making any quality or runtime-readiness claim.
