# Phase 5 — Social and Video Platform Media Plan

**Status:** research and content-architecture proposal; no runtime media player or media assets added  
**Prepared by:** Avi  
**Date:** 31 December 2026  
**Current main baseline:** `442733e5c2047703deaa9df17c6b19135bb76a0a` (Townline merge)  
**Scope:** prepare the approved social/photo/video experience without violating the active asset or audio holds.

## 1. Player outcome

The computer should eventually feel like a small, believable local web ecosystem rather than a collection of empty app shells. Townline is now the shared text-social surface on phone and computer. The next media experience should add visual posts and a creator/video catalogue while preserving the same resident identities, authored knowledge gates, save-slot boundaries and offline behaviour.

This brief is not evidence that photo posts, video playback, creator channels or media assets already exist. Townline currently shares text posts, profiles, likes, read markers, player-local updates and comments. PR #466 explicitly excluded media playback and media assets.

## 2. Current implementation inspected

Baseline `442733e5` contains:

- `src/world/phone-social-feed.ts`: typed authored posts and comments; post/comment visibility is gated by story flags and optional familiarity; publication stamps are save-backed flags; player posts are encoded in bounded save-local flags.
- `src/world/phone-social-profiles.ts`: eight existing resident profiles plus the player's local profile.
- `src/world/computer-web.ts`: offline Harbour Web catalogue, static authored pages and local keyword search; Townline is registered as a fifth site.
- `src/main.ts`: phone feed, profile, likes/read state, player updates/comments and Townline share the same save-backed social state.
- `e2e/computer-social.spec.ts` and `e2e/phone-social-feed.spec.ts`: browser acceptance coverage for the current text-social experience.

Existing authored profiles establish useful content anchors without inventing new people: Ananya (interior designer), Devika (legal consultant), Meera (photographer), Kavitha (biology teacher), Sandeep (logistics manager), Tara (college student), Rohan (college student) and Isha (visual communication student). Isha and Tara remain friendship-only; Kabir must not be introduced into adult creator/romance framing.

## 3. Player-facing gap and acceptance target

The future media layer should support:

1. Photo-bearing resident posts in the shared social feed, with captions, author identity, story eligibility and visible context.
2. A separate fictional video site with a real catalogue, channel/profile pages, searchable titles, categories, watch history and saved videos.
3. Real local video playback, not a decorative thumbnail or fake play button.
4. Likes, comments and replies that are authored or player-entered, persisted in the active save and visible consistently wherever the same post/video appears.
5. A small initial library with a clear reason to browse, then later additions through story-eligible content rather than endless generic filler.
6. A complete offline experience: no external streaming dependency, remote login, remote uploads, cloud delivery or network-required player controls.
7. Honest media provenance: every image/video has a recorded origin, rights basis, attribution requirements and integration status.

No player-facing media shell should ship until the first approved, playable content set exists.

## 4. Content principles

### 4.1 Existing cast only

Use the eight existing social profiles and other already-authored story participants. Do not create creator NPCs, followers, channels owned by unknown people, or new character relationships merely to make a catalogue look busy.

A resident's post must be supported by established character knowledge and chronology. Use existing interests and story material as the source of content; for example, Meera's photography work and consent decisions, Ananya's interior-design work, Devika's professional clarity, Isha's visual-communication studies, Tara's music-group responsibility and Rohan's gaming/hosting thread. These are content anchors, not permission to invent new story events or unapproved personal details.

### 4.2 Photos

A photo should have a purpose beyond decoration: a place memory, an object/detail, a completed creative task, a story moment the character has chosen to share, or a visual record whose consent is established.

Do not assume every scene should become a public post. Meera's existing consent theme is especially important: a photograph that a person chooses not to publish must remain unpublished. Do not use private/intimate moments, minors' images, identifiable bystanders or private home interiors as public content without explicit story justification and consent.

Photo metadata should be authored alongside the media: stable ID, author/profile ID, caption, alt text, story visibility requirements, in-world publication date/period, media path, aspect ratio, provenance and approval/integration state.

### 4.3 Videos

Begin with short, deliberately authored clips that have a reason to exist in the town: a creator's practical demonstration, a place/season feature, a hobby process, or a story-linked recording. A video entry needs a title, creator, description, duration, category, poster image, local media path, captions/transcript, story visibility gate and provenance record.

Do not pad the library with generic stock footage. Do not imply live uploads, real-time creator activity, remote comments or an internet connection. All content is part of the authored game world.

### 4.4 Comments and likes

Keep three sources distinct:

- **Authored resident comments/replies:** written by us, attached to a specific post/video and gated by the author's story knowledge/availability where needed.
- **Player comments and likes:** entered by the player and persisted locally in the active save.
- **Unwritten NPC responses:** do not exist. A player comment must not trigger a fabricated NPC reply, notification, relationship change or off-screen event.

Likes are reversible state, not a popularity simulation. Counts must be derived from known authored/player interactions, never invented as social proof. No follow graph or automatic reply engine is required for the first release.

## 5. Media architecture recommendation

### 5.1 Shared content model

Extend the existing typed social content model rather than create a second social backend. Keep text-only posts valid. Add optional media attachments only when the exact approved asset exists and its manifest entry passes validation.

A media attachment should be a discriminated type (for example, image or video) with stable media ID, local asset path, MIME type, alt text/caption, aspect/duration metadata, provenance and an authored visibility gate. The video catalogue can reference the same resident/profile IDs and the same save-backed interaction model.

Do not place large binary media in save data or encode file bytes into flags/localStorage. Save only stable IDs and player interaction state. Resolve media files from a checked-in manifest.

### 5.2 Playback

For the first offline release, prefer the browser's native HTML `<video controls playsinline preload="none"` with a poster, captions/transcript and a clear fallback. Use local files packaged with the game. User-initiated playback avoids surprise autoplay and reduces unnecessary downloads.

Do not add Video.js or Shaka Player by default. Video.js is a capable Apache-2.0 player framework, while Shaka Player is an Apache-2.0 adaptive streaming player with more complex streaming/offline-storage capabilities. Those are useful references if a demonstrated cross-browser control requirement or adaptive streaming requirement emerges; neither solves our current local-library problem better than the native element. No streaming, DRM, HLS/DASH or IndexedDB media cache is justified for a small fixed offline catalogue.

The media player must report loading, ready, playing, paused, ended and error states honestly. Handle missing files, unsupported formats, interrupted navigation and returning to the catalogue without orphaned playback. Persist watch progress only if it can be restored reliably without writing large or unstable media state to saves.

### 5.3 Save and slot isolation

Store likes, comments, read markers, saved-video IDs and watch progress in the active save slot using the existing normalisation/migration conventions. Media assets and authored content remain immutable game resources. Switching slots must not leak interactions, watch history or player comments between saves.

### 5.4 Performance and Android

Use lazy media loading and `preload="none"` for catalogue entries. Avoid downloading video data until the player explicitly chooses a clip. Keep posters small and optimised only after approval. Provide responsive landscape-first layouts and narrow/touch browser coverage.

The Android WebView wrapper is not yet accepted for device playback. The official WebView API exposes a user-gesture media-playback setting; retain explicit user-initiated playback and verify the actual wrapper/device behaviour later. Browser CI is not a substitute for Android WebView smoke testing.

## 6. Media rights and provenance

Prefer original project-created media after the asset hold is lifted. If external media is ever considered, record the exact source, creator, source URL, licence/version, required attribution, modifications, date checked and approval. A Creative Commons label alone is not sufficient: CC BY permits sharing/adaptation, including commercial use, subject to attribution and other licence conditions; CC BY-NC is not appropriate for a game that may be distributed commercially. Check the specific work's licence and rights-holder authority, not just the hosting website.

Maintain separate statuses: proposed, sourced, rights-checked, approved, created, reviewed, prepared, integrated and runtime-verified. A file existing in the repository does not prove it is approved or displayed.

## 7. Research comparison and decision

| Option | Strength | Cost / limitation | Decision |
|---|---|---|---|
| Native HTML video | Built into the current web stack; local sources; captions; poster; user controls; no new dependency | Browser controls vary; codec and WebView behaviour need later device verification | **Adopt for the first local-media slice** |
| Video.js | Mature, customisable HTML5 player; Apache-2.0 | Extra dependency, styling/integration and bundle cost; unnecessary for a small local catalogue | Keep as a future fallback if native controls fail acceptance |
| Shaka Player | Adaptive streaming and offline storage support; Apache-2.0 | Designed for DASH/HLS/MSE/EME streaming complexity we do not need | Reject for current scope |
| Remote embeds/streaming | Large catalogue without packaging assets | Violates offline-first/no-network requirement; licensing and availability risks | Reject |

### Adopt

- One shared social identity/content layer for phone and computer.
- Optional approved media attachments on existing posts.
- A separate video catalogue that references the same profile IDs and save-slot interaction model.
- Local, user-initiated native playback with captions, posters, fallback and explicit error states.
- A provenance manifest and asset acceptance gate.

### Reject or defer

- Duplicate social backend, remote services, real account login, remote uploads, cloud comments or fabricated NPC replies.
- Autoplay, infinite feed, invented view counts, follower counts or engagement pressure.
- Streaming/CDN, HLS/DASH/DRM, Video.js/Shaka dependency, or custom player controls before a demonstrated need.
- Video/audio production or playback integration while the current asset/audio holds remain active.
- Any use of unapproved user artwork or media.

## 8. Asset availability and next execution gates

Candy explicitly lifted the asset-upload hold on 31 December 2026. The currently supplied visual inputs are character reference images only; no separate environment/location, social-photo or video library has been supplied. Character references may be used as identity anchors, but neither they nor generated variants are automatically approved for canon/runtime use.

The asset sourcing, no-cost production, provenance and approval workflow is defined in [Art and Media Asset Production Plan](../ART-ASSET-PRODUCTION-PLAN.md). In summary:
- Audit the Art Bible and repository inventory before generating or sourcing assets.
- Preserve the master-plan priority of environment artwork before additional character portrait production.
- Evaluate older environment concepts for adaptation to the current setting rather than assuming reuse or discarding them.
- Use provider-agnostic free-tier generation selectively; quotas, watermarks, export rights and commercial terms must be checked against current official provider terms. Do not assume a paid subscription.
- External assets require per-file rights/provenance checks. A library's general reputation is not a licence.
- Generated/sourced assets remain review candidates until Candy explicitly approves them. Do not place review-only candidates in runtime `public/` or claim integration.

### Next bounded production sequence

1. Audit existing Art Bible, repository character references, environment concepts and runtime manifest.
2. Create a location-by-location environment gap inventory, beginning with the grandparents' house and connected spaces.
3. Produce a small visual specification and one review candidate at a time using the best available no-cost source.
4. After the environment foundation is coherent and approved, expand character variants and canon-supported social photographs.
5. Keep video production separate; do not claim image/GIF generation is a complete video workflow. Verify any free video tool's current access, watermark, export and rights terms before use.
6. Keep audio work deferred until Phase 8 and preserve offline, user-initiated media playback requirements.

## 9. Sources

- MDN, [HTML `<video>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video): native playback, controls, source fallback, poster, preload and inline playback.
- MDN, [HTML video and audio](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_video_and_audio): source selection and format support.
- MDN, [HTML performance optimization](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/HTML): lazy loading and `preload="none"`.
- Android Developers, [WebSettings](https://developer.android.com/reference/android/webkit/WebSettings): WebView media playback gesture setting.
- Video.js, [repository](https://github.com/videojs/video.js) and [Apache-2.0 licence](https://github.com/videojs/video.js/blob/main/LICENSE): comparison only; not adopted.
- Shaka Player, [repository](https://github.com/shaka-project/shaka-player) and [Apache-2.0 licence](https://github.com/shaka-project/shaka-player/blob/main/LICENSE): adaptive streaming/offline-storage comparison only; not adopted.
- Creative Commons, [CC BY 4.0 deed](https://creativecommons.org/licenses/by/4.0/) and [licence chooser](https://creativecommons.org/chooser/): attribution and licence-selection guidance.

---

**Decision:** prepare the shared content model and authored copy while the hold remains active; do not integrate images or playable videos until the asset hold is explicitly lifted and the approved content set is ready.
