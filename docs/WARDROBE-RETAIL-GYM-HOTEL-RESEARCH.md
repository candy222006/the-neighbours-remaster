# Wardrobe, Retail, Gym and Hotel — Architecture & Feature Roadmap

**Status:** Research/design brief only; no runtime changes proposed as part of this document  
**Audit baseline:** `main` at `30b866ef9af93bcefe33633eee66859c5ffc9730` (27 December 2026)  
**Scope:** Existing wardrobe/clothing retail, a possible gym, and a possible hotel  
**Ownership:** Mira — feature research; Avi retains story/narrative decisions

> This document separates what is implemented on the audited `main` baseline from proposals. Names, prices, ownership, staff, schedules, story reasons and fitness rules below are not canon unless explicitly marked as already present or approved elsewhere.

## 1. Executive recommendation

The project already has a useful first-person wardrobe and an everyday clothing shop. The next clothing-related step should be to **finish and review the separate premium-boutique work already in progress**, not create a third clothing system or expand the catalogue indiscriminately. The boutique branch is a separate draft PR (#186), not part of the audited `main` baseline; it must be reviewed and reconciled by its owner before it is treated as an available destination.

A gym could fit only as a small, optional neighbourhood amenity with a clear social or experiential purpose. The current game has no fitness stat, stamina progression, training skill or employment loop to support a conventional gym economy. A gym should therefore not introduce mandatory exercise, daily streaks, decay, membership pressure or repeatable stat grinding. It is a lower-priority candidate than finishing the clothing foundation.

A hotel is the weakest fit at present. The game is centred on an established neighbourhood and already has a home/guest-room model. There is no travel, room-booking, lodging or visitor-demand system. A hotel should remain deferred unless Avi identifies a story or world reason that makes temporary accommodation matter. Adding a hotel merely to increase the destination count would create a large new surface with little demonstrated gameplay value.

**Recommended order**
1. Review and integrate the existing wardrobe / Mitra Garments / premium-boutique sequence as separate, verified slices.
2. If more wardrobe depth is desired, add lightweight outfit organisation or context tags without changing the save model or requiring a player avatar.
3. Reassess a small optional gym only after defining a non-grindy purpose and its place in the town.
4. Defer hotel design until a real visitor/travel need exists in story and world design.

## 2. Existing wardrobe and clothing foundation on main

### 2.1 Wardrobe domain

`src/world/wardrobe.ts` defines:
- `OutfitId`, a closed set of outfit identifiers.
- `WardrobeOutfit`, with a name, description, piece list, palette and mood.
- `WardrobeState`, currently just `ownedOutfitIds` and `equippedOutfitId`.
- `createWardrobeState()`, which grants three starter sets.
- `normalizeWardrobeState()`, which removes unknown IDs and duplicates, ensures the default outfit exists, and prevents equipping an unowned outfit.
- `equipOwnedOutfit()`, which returns a new immutable state and rejects unknown or unowned IDs.

Source: `src/world/wardrobe.ts` lines 1–111; especially `WardrobeState` (12–18), catalogue (21–73), `createWardrobeState` (75–80), `normalizeWardrobeState` (82–98), and `equipOwnedOutfit` (100–108).

The wardrobe is deliberately **complete-outfit based**, not a clothing-piece inventory. Its descriptions list garment components, but the runtime does not let the player mix individual shirts, trousers or shoes. This is a sensible first slice: ownership and equipping stay small, deterministic and easy to validate.

### 2.2 Player-facing access and presentation

The bedroom wardrobe hotspot is part of `HOME_ROOMS` in `src/world/home-rooms.ts` (lines 26–80). In `src/main.ts`, `performHomeAction()` routes the bedroom wardrobe hotspot to `openWardrobe()`; `renderWardrobe()` builds the outfit list and `equipOwnedOutfit()` updates the equipped ID. The panel restores focus to its trigger when closed.

Source: `src/main.ts` `renderWardrobe()` (around line 3011), `openWardrobe()` / `closeWardrobe()` (around line 3060), and the `bedroom-wardrobe` hotspot in `src/world/home-rooms.ts`.

Important limitation: this is a **first-person text/catalogue presentation**, not a visual avatar or paper-doll system. The equipped ID persists, but the project does not currently render Candy wearing the selected outfit. Avoid promising visible appearance changes, outfit previews on a body, layering or fit simulation until a player-avatar renderer is explicitly designed and approved. Do not add an avatar renderer as a hidden dependency of retail work.

### 2.3 Everyday retail: Mitra Garments

On audited main, `src/world/clothing-store.ts` contains `MITRA_GARMENTS_CATALOGUE` with three complete sets priced at ₹299, ₹449 and ₹599. `purchaseClothingOutfit()`:
- rejects unknown and non-store IDs;
- rejects duplicate ownership;
- charges the existing wallet through `recordExpense()`;
- adds the outfit to wardrobe ownership;
- does not add clothing to consumable bag inventory;
- does not equip the outfit automatically.

Source: `src/world/clothing-store.ts` lines 1–59; `purchaseClothingOutfit()` starts at line 26.

The shop is registered as `clothing-store` in `src/world/places.ts` (lines 16–39) and has a `visit-clothing-store` activity in `src/world/daily-loop.ts` (around line 65). The existing public-place flow provides opening-hour checks, first-discovery activity and map re-entry. `renderClothingStore()` handles the shop UI and records the purchase in history/journal before saving (`src/main.ts`, around line 1234).

### 2.4 Economy constraints

The starting wallet is ₹500 (`STARTING_CASH`, `src/story/economy.ts` line 13). `recordExpense()` is the shared validated spending path (around line 97); `normalizeEconomyState()` sanitises persisted wallet, inventory and transaction data (around line 158). There is an income-recording helper, but there is no general job/employment/income loop that would make recurring fees or expensive optional destinations sustainable.

This matters for premium retail, gym memberships and hotel rooms. Do not add a recurring fee or imply that the player can afford a premium catalogue from the starting wallet. The current Mitra catalogue already has one item above starting cash; the UI handles this by disabling purchases until the wallet is sufficient.

## 3. Premium boutique — existing parallel work, not yet mainline

Avi has a separate draft PR #186, branch `feature/premium-boutique`, which proposes:
- a separate enterable `boutique` destination;
- a distinct premium catalogue, not sold by Mitra Garments;
- three complete outfit sets at proposed prices ₹699, ₹899 and ₹1,199;
- the same wallet/transaction/wardrobe ownership contract;
- no auto-equipping, no bag inventory, no stat bonuses, no named shopkeeper and no new clothing art.

This work is **not present on the audited main baseline**. The PR is a draft and is based on an earlier main commit; it should be treated as Avi-owned work. Mira must not edit or rebase that branch. The intended separation is sound: Mitra remains the accessible everyday shop, while the boutique is a small curated premium destination. Its premium prices also make clear that it is aspirational rather than a mandatory progression gate.

Review questions for the owner:
1. Does the boutique's map placement make sense relative to the existing low-rise town map, without turning the town into a dense commercial district?
2. Is the difference in fabric/fit/curation sufficiently clear without relying on brands, named staff or visual garment assets?
3. Are premium purchases still optional and safely disabled when funds are insufficient?
4. Does the exact branch pass CI against the current base after reconciliation?

No additional retail location is recommended until this pair has settled.

## 4. Time, schedules, map and context foundations

### 4.1 World time and activities

`src/world/daily-loop.ts` defines a compact `WorldState` with `dayIndex`, `week`, `periodIndex`, `locationId` and `started` (lines 8–14). The game uses four periods: morning, afternoon, evening and night. `WORLD_ACTIVITIES` (starting around line 53) is the authored activity catalogue. `performDailyActivity()` validates that an activity is available at the current location and period, then advances exactly one period (around line 245). `advanceWorldTime()` is the common period/day transition (around line 177).

`isPublicPlaceOpen()` (around line 202) derives a public place's opening state from the activity's authored periods. This is a useful, low-cost contract for a gym if one is eventually approved: one optional visit activity, explicit opening periods, and a small number of meaningful interactions. It is not a continuous simulation.

### 4.2 Map and location registry

`LocationId` in `src/story/types.ts` (line 1) is a closed union. `townLocations` in `src/world/places.ts` (line 16) is the map registry; `getEnterableTownLocations()` (line 40) filters destinations that can be entered. On the audited baseline there is no `gym` or `hotel` location ID or map entry.

A new destination would require coordinated changes to the location union, registry, activity catalogue, discovery/re-entry path, opening hours, UI and regression tests. Existing business visit tracking is in `src/world/public-place-visits.ts`; it records one visit per place per in-game day/period and prevents map re-entry from inflating counts. Do not create a second, destination-specific visit counter.

### 4.3 Weather, calendar and festivals

`src/world/calendar.ts` defines the start date (`WORLD_START_DATE`, line 5), maps `dayIndex` to a date with `getWorldDate()` (around line 139), and derives a deterministic weather profile with `getWeatherForDate()` (around line 156). Festivals are authored and retrieved by `getFestivalsForDate()` (around line 180).

These foundations can support optional outfit suggestions or a gym activity description that changes with the weather. They do **not** currently provide a clothing season/occasion rules engine, weather penalties, a fitness calendar or a hotel booking calendar. Any context-aware clothing should be advisory, never a hidden dress-code check.

### 4.4 Home and guest-room model

The grandparents' home uses the four-room `HOME_ROOMS` registry in `src/world/home-rooms.ts` (line 26). Neighbour homes have their own room/connection/hotspot registry in `src/world/neighbour-homes.ts` (types near line 27; household registry near line 474), with room access levels such as guest, invitation and family-only. `beginNeighbourHomeVisit()`, `moveWithinNeighbourHome()` and `performNeighbourHomeAction()` in `src/world/neighbour-home-visits.ts` enforce a bounded room-visit flow.

This is already a meaningful accommodation/guest-access model for the neighbourhood's homes. It is not a hotel room reservation system, but it means a hotel must offer a distinct use case rather than simply another bed and room panel.

## 5. Wardrobe and clothing proposals

### Keep the current simple contract

For the next small clothing step:
- keep complete outfit ownership as the stable unit;
- keep equipping free and time-free;
- keep purchases as one wallet transaction and one wardrobe ownership change;
- never auto-equip a purchase;
- keep outfit ownership separate from consumable inventory;
- do not introduce clothing stats, durability, laundry chores, social penalties or mandatory outfit changes.

The current `WardrobeState` is intentionally small. If future catalogue growth is the only change, new catalogue IDs can continue to use the existing ownership/equipped-ID shape, provided `normalizeWardrobeState()` recognises them and migration tests cover older saves.

### Optional next slice: saved outfit groups / context labels

If players need more utility than a longer catalogue, consider:
- a small set of player-named saved outfit groups only after individual garment combinations exist;
- optional descriptive tags such as `everyday`, `warm-weather`, `rain-friendly`, `neat` or `occasion`;
- a weather/calendar hint in the wardrobe panel, with no forced change and no penalty for ignoring it.

Do not add saved outfit presets while outfits are still fixed complete sets: the current equipped outfit ID already acts as a single saved selection, so a preset feature would mostly duplicate the existing model.

### Individual clothing pieces: defer

A mix-and-match system would require a new model for garment slots, ownership per piece, compatibility, saved combinations, defaults for legacy saves and an actual way to present the result. It should be considered only alongside an approved avatar/appearance presentation plan. It is a larger feature than adding more catalogue cards.

## 6. Gym — fit, risks and a safe possible slice

### Current fit

A modest gym could plausibly exist as a small local amenity, but no gym is present in the audited map or activity catalogue. The project has no fitness/stamina stat, workout progression, training skill, body simulation, membership state or exercise schedule. Walking already exists as an optional activity on the neighbourhood lane, green path and lakeside.

### If approved, what would make it worthwhile?

A gym should add a different experience from walking: perhaps a short, guided, beginner-friendly session or a quiet indoor exercise space. It should not be a treadmill menu that repeats forever. A first slice could be:
- one small enterable location with a single, optional discovery visit;
- one or two authored session choices that consume one world period;
- a free look-around option that does not charge money;
- a modest one-off result in the activity history/journal, not a permanent stat bonus;
- no named trainer, class schedule or character dialogue until Avi approves the narrative touchpoint.

Any proposed price, location, name, staff, timetable and activity text must be treated as placeholders pending world/story review. Do not introduce memberships, subscriptions, streaks, fatigue, body-weight tracking, fitness decay or penalties for skipping. Given the absence of a general income loop, recurring gym fees are especially unsuitable.

**Recommendation:** low priority; only proceed if Candy/Avi can identify a distinctive optional experience that walking does not already provide.

## 7. Hotel — fit, risks and why it should wait

### Current fit

No hotel, lodging destination, booking calendar, room inventory, reservation flow, check-in/check-out process or travel system exists on the audited main baseline. The neighbourhood already has a strong home base and multiple authored household interiors/guest-access rules.

### What would justify one?

A hotel would need a concrete purpose such as an established stream of out-of-town visitors, a travel-related chapter, a meaningful event that brings people into town, or a gameplay loop that genuinely requires temporary lodging. Those are story/world decisions, not assumptions for a feature implementation to invent.

If that need is approved later, the first design question is not “how many rooms?” but “what does a hotel let the player do that the grandparents' home and neighbour guest spaces cannot?” A possible bounded first slice would be a single public lobby and a non-bookable information interaction, followed by a booking/stay loop only if there is an approved use case. Even this would need story approval before adding staff, guests, room availability or narrative callbacks.

Risks include a redundant destination, a booking UI with no meaningful consequences, recurring costs without income, and a new save domain for reservations/occupancy. Avoid building room inventory, check-in/out timers or hotel guests just to populate the map.

**Recommendation:** defer. Do not add a hotel location, staff, room prices or booking system until Avi identifies the narrative/world need.

## 8. Save, persistence and compatibility

The current `SaveData` in `src/main.ts` (around line 65) includes `economy` and `wardrobe`. Save version is 11; the active slot prefix is `neighbours-remaster-slot-v11-` and previous slot namespaces include v10, v9 and v8 (around line 85). `save()` serialises the current state to local storage (around line 1626); `restoreSave()` normalises the saved economy and wardrobe (around line 1641 onward). `copyForwardSaveSlots()` in `src/world/save-slots.ts` (line 10) copies older slot keys forward without overwriting an existing current-version slot.

Implications:
- Adding new outfit catalogue IDs while retaining the same `WardrobeState` shape should not require a new save schema by itself, but the normalizer and older-save tests must be updated.
- Adding individual garment ownership, saved multi-piece combinations, memberships, room bookings or hotel occupancy would change persisted state and needs an explicit schema/migration plan.
- Do not change the save version for a research proposal. If a future implementation needs a schema change, add forward migration tests for v11 and all supported older slot prefixes, preserving existing saves.
- Prefer not to persist transient UI selections, open panels, temporary workout screens or browsing state.

Relevant tests on main:
- `tests/wardrobe.test.mjs` covers starter wardrobe, equipping, invalid IDs, normalization, v11 migration expectations and first-person presentation.
- `tests/clothing-store.test.mjs` covers catalogue separation, atomic spending, duplicates, insufficient funds, persistence wiring, discovery and opening hours.
- `tests/save-slots.test.mjs` covers slot copy-forward behaviour.

## 9. Comparative scope and recommendation

| Feature | Existing foundation | Main missing pieces | Relative scope | Recommendation |
|---|---|---|---|---|
| Wardrobe | Dedicated state, six complete outfits, free equipping, home access, save support | More organisation only if needed; no visual avatar | Low for metadata; high for mix-and-match/avatar | Keep simple; avoid duplicate preset UI |
| Everyday clothing shop | Mitra Garments, three purchasable sets, ledger and visit flow | More stock only if useful | Low | Already implemented |
| Premium boutique | Separate draft PR #186 with distinct catalogue and destination | Current-main reconciliation, CI/review | Medium | Finish/review Avi's existing slice first |
| Gym | Four-period activity/time model, map and wallet | Location, activity, interactions, purpose; no fitness model | Medium | Optional and low priority |
| Hotel | Home interiors and guest access | Entire booking/lodging/travel purpose and save domain | High | Defer until story/world need |

## 10. Acceptance criteria for any future implementation

### Clothing / wardrobe
- Older saves load with the same owned/equipped outfits.
- Unknown IDs and duplicate purchases are rejected without partial wallet or wardrobe mutation.
- Buying an outfit never auto-equips it and never inserts clothing into consumable inventory.
- Equipping remains free and does not advance world time.
- No visual-avatar claim is made unless a renderer exists and is approved.

### Gym, if approved
- First discovery and map re-entry follow the existing public-place contract.
- Opening periods are explicit and consistent with the activity catalogue.
- A session consumes exactly one period; unaffordable choices do not consume time.
- No repeatable stat grind, mandatory meter, decay, streak or punishment is introduced.
- Any named staff, recurring schedule or story-facing result is approved by Avi before implementation.

### Hotel, if approved later
- A written use case distinguishes it from existing household guest rooms.
- Booking and occupancy rules are bounded, deterministic and tested across save/restore.
- No reservation cost or recurring fee is added without a viable economy/income rationale.
- Guest identities, staff, schedules and story events are approved by Avi.

## 11. Ownership and open decisions

Avi owns narrative canon, character dialogue, staff identities, guest/visitor story roles and any character schedule or callback. Mira can own the non-story destination, activity, economy and UI implementation once the feature is selected and a safe work area is confirmed.

Open decisions that must not be invented by this brief:
- whether a gym belongs in this particular town at all;
- its location, name, operator, staff, hours, prices or activity list;
- whether a hotel belongs in the town and what story/world need it serves;
- hotel ownership, staff, guest identities, room count, rates and booking rules;
- any fitness, stamina, body, health or appearance progression;
- any brands, clothing art, avatar renderer or visual fit system.

## 12. Source index (audited main baseline)

All line references below are from `30b866ef9af93bcefe33633eee66859c5ffc9730` and may shift as main evolves.

- `src/story/types.ts`: `LocationId` (1), `EconomyState` (34).
- `src/world/wardrobe.ts`: state/catalogue/normalisation/equipping (1–111).
- `src/world/clothing-store.ts`: Mitra catalogue and purchase contract (1–59).
- `src/story/economy.ts`: starting wallet, expense and normalisation (13–190).
- `src/world/daily-loop.ts`: world state (8), activities (53), weekly schedule (81), opening hours (202), time advancement (177), activity completion (245).
- `src/world/places.ts`: town location registry and enterable filter (16–43).
- `src/world/calendar.ts`: world date and deterministic weather/festival lookups (5, 139–180).
- `src/world/home-rooms.ts`: grandparents' home rooms and bedroom wardrobe hotspot (26–80).
- `src/world/neighbour-homes.ts`: household/room/access model (27–668).
- `src/world/neighbour-home-visits.ts`: begin/move/action flow (28–115).
- `src/world/save-slots.ts`: safe slot copy-forward (10–24).
- `src/main.ts`: save shape and version (65–90), save/restore (1626–1641 onward), clothing shop UI (1234), map (2314), daily-life UI (2471), wardrobe UI (3011) and open/close (3060).
- `tests/wardrobe.test.mjs`, `tests/clothing-store.test.mjs`, `tests/save-slots.test.mjs`: existing regression coverage.

---

**Conclusion:** The clothing foundation is already real and should be completed without inflating it. A gym is a possible small optional destination, not a progression system. A hotel is not justified by current mechanics or established world needs and should remain deferred.
