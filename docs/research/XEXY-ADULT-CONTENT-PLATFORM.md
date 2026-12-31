# Research Brief — Xexy Adult-Content Platform

**Owner:** Avi — product direction, narrative/content contract and review  
**Technical owner:** Mira — architecture, state, persistence, UI and tests  
**Date:** 31 December 2026  
**Baseline:** `481322f303010060792f3b3976bda799692d2ee2`  
**Tracking issue:** #439  
**Status:** Research/design brief only. No runtime implementation or media assets are included.

## 1. Player-facing outcome

Candy has authorized **Xexy**, an adult-only fictional media platform accessible from both the in-game phone and computer. It must feel like a coherent media product rather than an app icon, static menu, fake stream or collection of external links.

The intended repeatable loop is:

1. Enter the clearly labelled 18+ area.
2. Browse a curated catalogue of adult erotic/sexually arousing fictional media by category, tags, format and search.
3. Open a content detail page with title, synopsis, content labels and media format.
4. View an actual approved local image/gallery or play an actual approved local video.
5. Save/favourite, bookmark a point where appropriate, or add to a private list.
6. Return later through search, saved items, history or resume playback.

Phone and computer must use one canonical catalogue and one source of player state. They may have different layouts and controls, but a bookmark, favourite, read/view state or playback position created on one device must be visible on the other.

This brief does not authorize new story chapters, romance routes, named NPCs, creator characters, artwork, video, audio or a change to the existing adult-romance canon.

## 2. Existing project and phase boundary

Current project stack is Vite + TypeScript + DOM/CSS + browser APIs + Anime.js, with a local/offline game and versioned multi-slot saves. The existing phone is a set of app surfaces sharing game state; the computer is currently a much thinner icon launcher and static-site surface. The current player-value audit says the computer/social/video ecosystem is not yet a complete platform.

**Phase order:**
- The phone entry point is part of active/reopened Phase 4. Mira must include Xexy in the Phase 4 matrix and identify the smallest conflict-free phone slice.
- The computer entry point belongs to Phase 5. Its runtime implementation stays queued until Phase 4 is accepted. The shared data contract can be designed now so the two surfaces do not diverge later.
- Asset-upload hold remains active. No media should be generated, sourced, reviewed or integrated until Candy explicitly lifts it.
- Audio remains Phase 8. Do not add audio playback or sound assets now.
- No Android packaging or device acceptance now.

## 3. Relevant genre and product research

### Adult visual-novel phone and optional-content patterns

- **Overexposed (developer's public product/devlog):** describes a VN whose story is presented through phone apps such as messages, bookings, social posts, ephemeral media, photos, calendar and mail. Its optional relationship content is explicitly opt-in and can be disabled in settings. The developer states its cast is fictional adults and its content is 18+. This is a public product description, not source-code evidence. Lesson: optional adult material should be clearly separated from the main story, opt-in, and controllable. Source: https://www.patreon.com/notmyphonegames/posts/hello-meet-171618597
- **Affair Phone developer log:** describes a Godot 4 phone-centred adult VN, with character-specific chat UI, branching choices and image/dialogue variants. This is a small development log, not proof of a complete production system. Lesson: the phone can be a diegetic interface, but content/state should remain explicit and authored rather than pretending a static chat mockup is a full social platform. Source: https://skollrage.itch.io/affair-phone/devlog/1141170/devlog-001-chat-app-gui-game-logic-and-emily-character-design
- The merged research protocol and Phase 4 phone note already document adult-VN lessons: earned and separate intimacy opt-in; scene availability from explicit story flags; galleries/replay not mutating the live campaign; no sexual content for minors or friendship-only characters.

### Open-source source inspection

**Stash — https://github.com/stashapp/stash**
- Licence verified from repository `LICENSE`: GNU Affero General Public License v3 (AGPL-3.0). This is copyleft; do not copy code into this repository or adopt it as a dependency without a separate licence review and approval.
- Inspected `ui/v2.5/src/components/Scenes/SceneList.tsx`. The scene browser builds a filter model, separates grid/table display, uses a scene queue for playback, supports selected and random playback, and has sidebar filters for performers, studios, tags, rating, age, duration and markers. The product also documents images, galleries, scene metadata, bookmarks/markers and browser playback.
- Lessons to adopt at the product level: meaningful metadata, filters that narrow a real catalogue, a detail-to-player transition, queues, saved markers, and a library that can be rediscovered. Do not reproduce its adult performer database, scraper ecosystem, local-server architecture or UI.
- Source references: https://github.com/stashapp/stash/blob/develop/ui/v2.5/src/components/Scenes/SceneList.tsx ; https://github.com/stashapp/stash/blob/develop/LICENSE ; https://stashapp.cc/

**PeerTube — https://github.com/Chocobozzz/PeerTube**
- Licence verified from repository `LICENSE`: GNU Affero General Public License v3 (AGPL-3.0). Do not reuse code or incorporate its server stack without a separate copyleft and architecture decision.
- Inspected `client/src/app/+video-watch/video-watch.component.ts`. The watch view composes a lazily loaded player with playlist, action, metadata, comments, recommendations, captions/transcriptions and privacy components. Official architecture docs describe a TypeScript/Express server, REST API, database, cache/job queue, transcoding and client SPA. That is a full hosted/federated platform, not a fit for this offline single-player game.
- Lessons to adopt: lazy-load heavy playback code, separate the player from catalogue/detail UI, preserve playlist/queue context, make resume/history/recommendations explicit, and keep privacy/metadata controls visible.
- Reject: network federation, user uploads, server/database/Redis/FFmpeg infrastructure, analytics, remote account services and P2P for this game.
- Source references: https://github.com/Chocobozzz/PeerTube/blob/develop/client/src/app/+video-watch/video-watch.component.ts ; https://github.com/Chocobozzz/PeerTube/blob/develop/LICENSE ; https://docs.joinpeertube.org/contribute/architecture ; https://joinpeertube.org/faq

### Privacy and age-gate research

- OWASP MASVS storage guidance notes that mobile apps can expose sensitive data through public storage, backups, logs and caches. MASVS controls require sensitive data to be protected and leakage prevented. Xexy history, favourites and viewing position are sensitive game state: keep them in the active save slot, avoid public media folders and logs, and provide a deliberate clear-history control. Sources: https://mas.owasp.org/MASVS/05-MASVS-STORAGE/ ; https://mas.owasp.org/MASVS/controls/MASVS-STORAGE-2/ ; https://mas.owasp.org/MASWE/MASVS-STORAGE/MASWE-0001/
- The Australian OAIC's March 2026 age-assurance privacy guidance recommends privacy-by-design, necessity/proportionality and escalating to more intrusive methods only where necessary. This is not Indian legal advice and does not determine release obligations. For this offline fictional game, use a clear adult-content gate and do not collect identity documents, biometrics or real-world identity data. Any public/commercial release requires a separate legal review for each target jurisdiction and distribution channel. Source: https://www.oaic.gov.au/__data/assets/pdf_file/0017/262043/OAIC-privacy-guidance-on-age-assurance-technologies.pdf

## 4. Proposed Xexy product contract

### Catalogue and content model
Use typed, stable content IDs and a curated local manifest. Each item should declare:
- stable ID, title, short synopsis and format (image, gallery, video, or interactive scene);
- adult-content rating/labels and content warnings;
- category and searchable tags;
- local asset reference(s), dimensions/duration where relevant, and a poster/preview reference;
- availability condition if a specific item is legitimately gated;
- optional series/collection ordering.

No remote scraping, arbitrary URLs, creator uploads or user-generated content. Do not present fake cards as real media. If approved media is not available, the item is not in the catalogue.

### Viewer experience
- Library home with featured items drawn from real catalogue data, recent additions only when a real unlock exists, and continue-watching/viewing.
- Category/tag filters, text search, sorting and clear empty states.
- Content detail with synopsis, tags, warnings, format and a clear View/Play action.
- Image/gallery viewer with next/previous and zoom where useful.
- Video player with play/pause, seek, volume/mute, fullscreen where supported, playback position and resume. Load player code only when needed; do not load a large player bundle on the phone home screen.
- Favourites, saved-for-later, private lists, history and resume. All state must be deterministic and recover correctly after save/load.
- Phone UI prioritises touch targets, vertical browsing and a focused viewer. Computer UI can use a wider grid, side filters and a larger player, but must call the same state helpers and manifest.

### Privacy and control
- Xexy should have an adult-content gate and an obvious exit/back path.
- Offer discreet presentation (for example, a neutral app tile/notification label), private browsing that does not add to normal history, clear-history and notification suppression.
- Never surface Xexy item names or previews in general Alerts, the journal, public social feed, shared documents or unrelated phone badges.
- Do not claim screenshot prevention in a browser/WebView; offer honest privacy controls only.
- Keep catalogue progress, favourites and history scoped to the active save slot. No global localStorage or cross-slot leakage.

### Content and canon boundaries
The master plan's adult-content rules remain controlling:
- Every depicted participant must be unambiguously adult, fictional, consenting, alert and able to stop.
- Never include minors, family members, Kabir, Isha, Tara or any friendship-only character in sexual content.
- Ananya (34), Devika (34) and Meera (28) may appear in adult romance content only within their own separately earned, explicitly opted-in routes. Their private intimate scenes must not be repackaged as public platform uploads; in-world consent to intimacy is not consent to distribution.
- No intoxication, coercion, financial/professional leverage, threats or manipulation.
- No third-person Candy portrait; preserve first-person POV in story scenes.
- Do not add new named creator NPCs without Candy's separate approval. Any independent catalogue media must be clearly fictional and its participants unambiguously adult.
- The Xexy platform must not unlock essential story progression or punish a player for never opening it.

## 5. Technology decision

**Recommendation:** implement Xexy as a small feature module in the existing TypeScript/Vite application, with:
- a typed local catalogue manifest;
- pure selectors for search/filter/sort and derived library sections;
- a single versioned Xexy state resolver integrated into the active save-slot contract;
- shared actions for favourite, save-for-later, private mode, history, progress and resume;
- separate phone and computer presentation components over the same model;
- native HTML media elements for local assets initially, with feature detection and a poster/fallback state.

Do not add Stash, PeerTube, a server, a database, a third-party player framework or a narrative engine. Both open-source platforms are AGPL-3.0 and their hosted architectures are far beyond this game's needs. Native browser media and existing DOM/CSS are adequate until real media compatibility/performance testing proves otherwise.

### Ideas adopted
- Stash: filters, metadata, queues, markers/bookmarks, gallery/scene distinction and rediscovery.
- PeerTube: lazy player loading, watch/detail separation, playlists, history/resume and clear privacy controls.
- Adult VN references: optional adult material, clear gate, authored availability, no forced exposure, no leakage into unrelated story state.
- OWASP/OAIC: minimize sensitive data, isolate it, protect it from accidental surfaces and use proportionate age gating.

### Ideas rejected or deferred
- AGPL code reuse; no licence obligations are accepted.
- Hosted/federated platform, real accounts, comments, likes, creator uploads, DMs or public creator social network.
- External adult-site embeds or links.
- Algorithmic recommendation based on sensitive viewing profiles; initial recommendations should be deterministic and transparent.
- New creator NPCs, new story routes or repackaging private romance scenes.
- Real media assets, video/audio sourcing and artwork until the asset hold is lifted.
- Computer runtime implementation until Phase 5 is reached.

## 6. Smallest implementation sequence and acceptance

1. **Mira's architecture check:** inspect current phone/computer registries and save-slot retention, then report a shared Xexy state contract and conflicts. Do not edit the same shared files without coordination.
2. **Phone slice (Phase 4):** after a real content set is approved and available, implement the phone Xexy entry, adult gate, catalogue browse/detail/view loop, private-mode controls and active-slot persistence. If the asset hold means no real media can be included, do not ship an empty shell and do not call the slice complete.
3. **Computer slice (Phase 5):** expose the same catalogue and state through a desktop layout, with parity for saved items, history and resume. Do not fork the catalogue or progress state.
4. **Verification:** unit tests for filters, stable IDs, malformed state, history bounds, private mode and slot isolation; browser interactions for gate, search, filters, open/view, resume, favourite, clear-history and phone/computer parity; verify media playback with approved local test assets; separately report any untested physical-device behaviour.

**Exit criterion:** a player can repeatedly browse, actually view/play approved content, save or resume it, and find it again on either device, without state leakage, false UI claims, story-canon violations or placeholder content.

## 7. Open decisions for later content approval

The following are intentionally not guessed in this brief:
- the first approved content formats and catalogue size;
- whether the first library is still-image/gallery-led, video-led or mixed;
- the final content categories, erotic-content range and visual identity;
- whether any independent fictional creator identities are needed (default: no named creator NPCs);
- the actual media assets and their provenance/licences.

These decisions should be resolved when Candy lifts the asset hold and before content cards are authored as real catalogue entries.

## 8. References
- Project master plan and story continuity/execution handoff supplied by Candy (28 Dec 2026), especially the adult-romance/NSFW production rules.
- `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`
- `docs/research/PHASE-4-PHONE-ECOSYSTEM.md`
- `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`
- Stash README, inspected SceneList source and AGPL-3.0 LICENSE.
- PeerTube architecture docs, inspected video-watch component and AGPL-3.0 LICENSE.
- OWASP MASVS storage controls and OAIC age-assurance privacy guidance.
