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

## 7. First production sequence

1. Audit the existing Art Bible, repository image inventory and runtime asset manifest; distinguish character references from environment/runtime art.
2. Build a location-by-location environment gap list and check whether any older concepts can be adapted.
3. Produce a small environment visual-specification pack, beginning with the grandparents' house and its essential connected spaces; no large batch generation.
4. Generate or source one review candidate at a time using the best available no-cost method, then check perspective, style, setting and continuity.
5. Obtain Candy's approval before promoting candidates to canon/runtime status.
6. Only after the environment foundation is coherent, expand character variants and social-photo content.
7. Plan video production separately and only when a suitable no-cost workflow and rights path are verified.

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


## Grandparents' house environment audit — 1 January 2027
- Added `docs/GRANDPARENTS-HOUSE-ENVIRONMENT-SPEC.md` using the current master plan, World Bible, Game Design, town registry and `src/world/home-rooms.ts`.
- The existing home explorer describes seven spaces: living room, kitchen, veranda, Candy's bedroom, entrance hall, dining room and back garden. Its named objects and room connections are recorded in the spec.
- The repository image inventory contains character artwork and the early unapproved house SVG candidate, but no production-ready house exterior/interior image set. Runtime assets are currently animated coastal title/loading SVGs and logo.
- Exact exterior architecture, floor plan, roof/facade and property orientation are not established by available canon. These remain proposals rather than invented facts.
- The title hero composition is proposed as a wide garden/approach establishing view, with responsive negative space for the integrated title menu. No text, logo, characters or hotspots should be baked into the image.
- Next: audit the current background rendering pipeline and room scene implementation, then prepare a room adjacency/sightline sketch before creating a single review candidate. No new art has been approved or added to runtime.
