# Art and Media Asset Production Plan

**Status:** production planning; no new artwork or media is approved by this document  
**Updated:** 1 January 2027  
**Baseline:** main `442733e5c2047703deaa9df17c6b19135bb76a0a` plus the open Phase 5 research branch

## 1. Current asset availability

- Candy has lifted the asset-upload hold.
- The currently supplied visual inputs are character reference images only. No separate environment/location library, social-photo library or video library has been supplied.
- Existing repository character references remain identity anchors, not blanket approval for generated variants.
- Existing older environment concepts must be inventoried and visually assessed for compatibility with the current Western Ghats/coastal Karnataka setting. Do not assume they are reusable or discard them without review.
- Generated, downloaded or adapted material is a **review candidate** until Candy approves it. Repository presence is not approval.

## 2. Visual target and priority

The target is mature, semi-realistic, cinematic, richly illustrated first-person scene artwork with natural lighting, consistent character identities, detailed interiors/exteriors and coherent camera perspective. Avoid generic AI faces, repetitive backgrounds, childish/anime styling and mismatched asset-pack aesthetics.

Preserve the master-plan priority: **environment artwork before additional character portrait production**, unless Candy changes it.

Initial environment inventory:
1. Grandparents' house — exterior, veranda, living room, kitchen, dining and garden.
2. Shared neighbourhood roads, greenery and six-home spatial relationships.
3. Ananya's house and relevant work/interior-design spaces.
4. Meera's home and photography-related spaces.
5. Devika's house/building and work-related spaces.
6. Shetty and Nayak family homes.
7. Existing public places needed by the current story and free-roam systems: café, park/square, shops and community spaces.

These are needs to assess, not permission to invent new locations or story events. Use current world/location canon and inspect existing code/story references before producing each item.

## 3. Source strategy — no paid dependency

Use a hybrid pipeline, choosing the source per asset:

1. **Project-original generation:** use available image-generation tools when available, with repository references and written visual specifications. Treat free quotas, model access and commercial terms as variable; check current terms before relying on a service. Never make a paid plan a project dependency.
2. **Original repository artwork:** create suitable SVG/CSS/UI assets directly in the project where that is more reliable than image generation.
3. **Free external assets:** use only when their visual style fits and the individual file's licence permits the intended game distribution. Record the exact source URL, creator, licence/version, attribution, modifications and date checked. Prefer CC0 or similarly clear permissive terms; do not infer a whole site's licence from its name.
4. **Adaptation:** older project concepts may be adapted only after checking current canon, source provenance, quality and rights. Do not use unrelated stock photography as a substitute for named fictional characters.

Candidate discovery sources (not pre-approved assets):
- Kenney — https://kenney.nl/assets
- OpenGameArt — https://opengameart.org/
- ambientCG — https://ambientcg.com/
- Poly Haven — https://polyhaven.com/

These libraries are not automatically style-compatible. Poly Haven and ambientCG primarily provide 3D/material resources; use them only where a 2D illustrated result can be produced coherently. Check each item's licence and suitability.

## 4. Free-tier and tool policy

- Do not promise a fixed number of free credits, daily generations, video duration, watermark policy or commercial rights without checking the provider's current official terms at the time of use.
- Keep the production plan provider-agnostic. ImageGen, Leonardo, Flow or other tools may be used only when actually accessible and appropriate; no external account connection or paid upgrade is assumed.
- Spend scarce generation opportunities on high-value, difficult-to-source original art: signature environments and character-identity-sensitive media. Avoid repetitive variants and low-value decorative filler.
- If generation is unavailable or quota-limited, continue with inventory, visual specifications, asset validation, original vector/UI work and licence research. Do not silently substitute mismatched art.

## 5. Asset records and approval gates

Every candidate receives a stable ID and record containing:
- filename/path, category, subject and intended runtime use;
- reference inputs and provenance/source URL;
- creator/tool/model or production method and generation date;
- visual specification, continuity notes, camera/perspective and target dimensions/aspect ratio;
- licence/version and attribution obligations for external material;
- status: `needed`, `candidate`, `rights-checked`, `review-ready`, `approved`, `optimised`, `integrated`, `runtime-verified` or `rejected`.

Approval is explicit and separate from technical readiness. Do not place review-only candidates in `public/` as runtime assets. Approved runtime files must be optimised and referenced by a validated manifest. Keep original sources in the Art Bible where appropriate.

## 6. Social photos and video

- Reuse existing resident identities and canon-supported interests only. Do not invent new characters, creator channels, relationships, story events or private details to fill a feed.
- Each fictional photo needs a clear in-world reason, author, caption, alt text, chronology/story gate, consent basis, provenance and approval record.
- Respect Meera's established photography/consent arc: declined/private photographs remain unpublished. Do not publish intimate moments, minors, identifiable bystanders or private interiors without explicit story justification and consent.
- Video is a separate production track. The current image-generation capability may produce still images/GIFs but is not a substitute for a proper video-generation/editing workflow. Use video tools only if accessible on a free tier with acceptable rights, watermark and export terms; otherwise defer clips and continue with storyboards/posters/transcripts.
- No fabricated view counts, follower counts, automatic NPC replies or remote/social network dependencies. Media playback must remain offline and user-initiated as defined in the Phase 5 media plan.

## 7. First production sequence — updated 1 January 2027

The following sequence is the current user-confirmed production order and supersedes earlier single-house-first or menu-first wording in this document. See `docs/PROJECT-MASTER-PLAN-AND-CONTINUITY-2027-01-01.md` for the complete production contract.

1. Audit the existing Art Bible, repository image inventory, runtime asset manifest, story/location registries and six-home room definitions.
2. Produce six distinct house exteriors first: grandparents, Ananya, Devika, Meera, Shetty and Nayak. Complete all six exteriors before starting any of the six house interiors.
3. Produce the interiors for all six houses, one house at a time, using existing room/interaction canon. Do not invent unsupported rooms or floor plans.
4. After all six house interiors are complete, produce the loading screen and main menu.
5. Produce the remaining required locations from the current story/runtime registries.
6. Character asset production follows the environment/location phase.
7. For each asset, research and inspect suitable free libraries/references first, then create or adapt one review candidate at a time. Obtain Candy's approval before promotion to canon/runtime status.
8. Plan video production separately and only when a suitable no-cost workflow and rights path are verified.

The target output is finished 2D illustrated environment artwork. Blender is not a required or agreed pipeline. Any 3D/PBR material source is optional and must be coherently converted/composited into the established 2D look.

## 8. Non-goals

- No subscription purchase, paid-credit assumption or mass-generation run.
- No unapproved assets in runtime builds.
- No arbitrary stock/asset-pack collage.
- No audio work before Phase 8.
- No Android packaging as part of this asset-planning slice.


## Title-screen exploration — 1 January 2027
- The first grandparents' house title illustration is stored as an Art Bible review candidate at `art-bible/environment-reference/grandparents-house-title-candidate.svg`.
- It is not approved, is not part of the runtime asset manifest and must not be treated as final architectural canon.
- The title-screen layout work uses the existing coastal title artwork until an environment candidate is reviewed and approved. A final cinematic menu background still requires a higher-fidelity environment asset aligned with the approved grandparents' home design.


## 9. Library-first production policy — 1 January 2027

Candy approved changing the default production method to **library-first**. Search suitable free libraries before commissioning, generating or hand-authoring each environment prop. This is a production-efficiency decision, not blanket approval to import arbitrary packs.

### 9.1 Source roles and best-fit use

| Source | Best-fit role | Use in this 2D project |
|---|---|---|
| Kenney — https://kenney.nl/assets | Game-ready 2D/3D props, UI, icons and modular environment pieces | First stop for generic props, interface ornaments, vegetation/building pieces where the visual style fits. Check the specific pack's licence/readme and source files. |
| OpenGameArt — https://opengameart.org/ | Community-made 2D backgrounds, sprites, tilesets, props and audio | First stop for directly usable 2D artwork. Check the individual asset's licence, attribution, share-alike and commercial-use conditions; licences vary by upload. |
| ambientCG — https://ambientcg.com/ | PBR materials and surface textures | Use as source material for walls, timber, stone, floors, roads and terrain. It is not a ready-made illustrated background; convert through a consistent 2D rendering/compositing workflow. |
| Poly Haven — https://polyhaven.com/ | 3D models, materials and HDRIs | Use selectively for generic models, vegetation, furniture, rocks and lighting references; render/composite into the established 2D look. Avoid exposing raw photorealistic 3D beside painterly characters. |

The source roles above are production guidance, not a claim that every item on a site shares the same terms. Re-check the exact item page, bundled licence/readme and current terms when acquiring each file. Prefer CC0 or clearly permissive assets when quality permits. Preserve required attribution and notices.

### 9.2 Asset selection rules

Before downloading or adapting an item, record:
- exact asset title and direct item/download page (not only the library homepage);
- creator/uploader and source site;
- licence name/version and the actual licence text or bundled readme;
- attribution, modification, redistribution, share-alike and commercial-use obligations;
- date checked and a local copy/hash of the source licence/readme where practical;
- intended location/use, dimensions, format, dependencies and any restrictions.

Reject assets when provenance or rights are unclear, when redistribution in a downloadable game is prohibited, when attribution cannot be met, or when the visual style cannot be reconciled without excessive rework. Do not assume “free download” means free commercial redistribution.

### 9.3 Cohesion pipeline

1. **Search before making:** search the four approved discovery libraries for each required generic asset category.
2. **Curate, don't dump:** shortlist only a few candidates per need; inspect the actual files at target resolution.
3. **Style-match:** compare line quality, perspective, lighting, saturation, scale and material response against the Art Bible and approved character references.
4. **Unify:** use a consistent palette, camera/perspective, light direction, contrast, colour grade, shadow treatment and edge/detail level. For 3D/PBR sources, render to 2D plates or extract material/prop layers before integration.
5. **Compose:** assemble a coherent scene with foreground/midground/background depth and clear navigation/readability. Avoid visible seams, repeated props and obvious pack collisions.
6. **Optimise:** create suitable landscape crops and responsive framing; compress textures/images and avoid unnecessarily large runtime payloads.
7. **Review:** keep the assembled result outside runtime until Candy approves the visual candidate.
8. **Integrate:** only rights-checked and approved assets may be copied into runtime paths and registered in the asset manifest; then run asset validation and relevant visual/browser checks.

### 9.4 First proof of concept

Build the first candidate for the grandparents' house exterior as the first item in the six-exterior batch (not as a title-screen-first shortcut):
- use only canon-supported house/property details from the world bible and the dedicated house audit;
- search free libraries for generic foliage, ground, fence/gate, exterior props and material textures only where those features are actually established by canon;
- do not invent a gate, roof profile, facade, property orientation, floor plan or other unresolved architecture to accommodate a downloaded asset;
- make the composition landscape-first and check 16:9 plus wider/narrower phone-landscape crops and safe areas; reserve menu negative space only if it remains compositionally natural, because final menu artwork follows all six house interiors;
- keep character placement optional and use only approved character art;
- present the assembled study as a review candidate, not a finished/approved background.

If a library cannot supply a canon-compatible signature element, leave that element for later custom artwork rather than forcing a poor match. This keeps custom work focused on the few elements that make the setting distinctive.

### 9.5 Scope and approval boundary

- Library-first applies to generic environment props, materials, UI decoration and map symbols across the project.
- It does not authorise copying another game's distinctive art, interface, logos or compositions.
- It does not authorise unreviewed asset-pack imports, bulk downloads or adding unapproved files to runtime `public/`.
- Signature environments, story-specific objects, named-character imagery and any major composition remain subject to Candy's visual approval.
- No paid subscriptions or fixed free-tier quotas are assumed.
