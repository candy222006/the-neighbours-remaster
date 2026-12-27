# Neighbourhood expansion research — wardrobe, clothing stores, gym and hotel

**Status:** Research/design proposal only. Nothing in this document changes canon or authorises implementation.  
**Research baseline:** `main` at `15310dd9f8b1df1003b62ceb8141c4ebba77fa51` (27 December 2026).  
**Latest baseline verification:** GitHub Actions workflow `Verify game`, run [#52069098462](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52069098462), completed successfully for that exact main SHA.  
**Scope:** One persistent home feature (wardrobe) and four proposed enterable town destinations (two clothing shops, gym, hotel).  
**Canon rule:** Names, owners, staff, brands, merchandise, prices, fitness rules, hotel ownership and guest/story premises remain proposals until explicitly approved.

---

## 1. Executive recommendation

Treat this as one connected player-facing feature family, not four unrelated map pins:

1. Build a small, persistent **wardrobe domain** in Candy's bedroom first.
2. Add an **everyday clothing shop** that sells affordable, useful pieces directly into the wardrobe.
3. Add a **premium boutique** using the same wardrobe and purchase pipeline, differentiated by curation, presentation and price tier—not by exclusive progression or stat advantages.
4. Add a **gym** with a compact set of genuinely usable activities. Keep fitness progression optional and non-punitive; it should not become a second RPG grind.
5. Add a **hotel lobby/reception** as a believable public amenity. Start without room booking or an overnight-stay simulation; decide on those only if a later story or economy need justifies the extra state.

The wardrobe is the dependency for both clothing stores. The two shops should share a purchase/ownership contract but retain distinct catalogues and identities. Gym and hotel can be developed independently after the shared location/time conventions are clear.

**Do not** create four decorative screens, add a generic clothing category to the current consumable inventory and call that a wardrobe, introduce a large fitness-stat system, or make Candy's home depend on hotel accommodation.

## 2. Current repository baseline

### 2.1 Location count and town fit

At the research baseline, `src/world/places.ts` exports 16 registered town locations:

- **11 enterable:** five neighbour homes (`ananya`, `meera-home`, `devika-home`, `shetty-home`, `nayak-home`) plus Ravi Stores, the tea stall, bakery, pharmacy, market and Corner Café.
- **4 open areas:** neighbourhood lane, green walking path, town square and lakeside.
- **1 scene-only home destination:** the grandparents' home, whose four-room explorer is separate from the town-place entry model.

This matches the six principal homes described in `docs/WORLD-BIBLE.md` and `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`. The proposed two clothing shops, gym and hotel would take the registry to **20 locations**, of which **15 would be enterable**, if all four are approved as distinct destinations. The wardrobe itself is a feature inside Candy's existing bedroom and does not add a town location.

The world bible describes a quiet, contemporary coastal-Karnataka town with schools, colleges, hospitals, clinics, groceries, cafés, restaurants, public amenities and practical services. A modest gym, two differentiated clothing retailers and a small-town hotel can fit that wider town. Place them in the broader town/commercial area rather than squeezing them into the six-home residential cluster. The exact map coordinates, street names, owners and architecture are not established and should remain open.

Avoid a resort-like hotel, luxury compound or dense-city shopping mall. Keep the town's low-rise, green, lived-in character.

### 2.2 Reusable systems already present

| Existing source | What it provides | Relevance |
|---|---|---|
| `src/story/types.ts` — `LocationId`, `BackgroundKey`, `EconomyState`, `StoreItem`, `EconomyTransaction` | Typed location/background IDs and the current wallet, inventory and transaction shapes | New destinations need typed IDs/background keys. Clothing ownership needs a separate domain decision. |
| `src/world/places.ts` — `townLocations`, `getEnterableTownLocations()` | Single town-location registry with access classification and map coordinates | Add approved shop/gym/hotel entries here; do not create a parallel map registry. |
| `src/world/daily-loop.ts` — `WORLD_ACTIVITIES`, `activitiesAt()`, `performDailyActivity()`, `advanceWorldTime()`, `WEEKLY_SCHEDULE`, `peopleAt()`, `isPublicPlaceOpen()` | Four daily periods, time-costed activities, authored availability and business opening windows | New destinations should reuse the same period and schedule rules. |
| `src/world/interactions.ts` — `canPerformInteraction()`, `performInteraction()` | Pure validation and atomic wallet/time/inventory/flag effects | Reuse for purchases and gym activities where the action fits its current contract. |
| `src/story/economy.ts` — `createEconomyState()`, `purchaseStoreItem()`, `recordExpense()`, `normalizeEconomyState()` | Wallet validation, transaction history and atomic expense/purchase helpers | Extend carefully; the present product/normalisation assumptions are Ravi-specific. |
| `src/world/home-rooms.ts` — `HOME_ROOMS`, `getHomeRoom()` | Four-room grandparents' home and Candy's bedroom hotspots | The bedroom already has a wardrobe hotspot that currently only offers inspection. |
| `src/world/neighbour-homes.ts` and `src/world/neighbour-home-visits.ts` | Authored room/hotspot vocabulary, access checks and visit lifecycle for the five neighbour homes | Useful design precedent for room-level interactions, but do not merge the new public businesses into the neighbour-home model. |
| `src/world/public-place-visits.ts` | Per-place/day/period visit tracking and one-shot return-callback markers | Candidate for revisit hooks once each destination has authored content worth returning for. |
| `docs/INTERACTIVE-WORLD-ARCHITECTURE.md` | Intended shared Place/Room/Hotspot/Action model and atomic-action contract | Use as the architecture target; do not build a duplicate interaction engine. |

### 2.3 Important gaps and constraints

**Wardrobe and appearance**
- `src/world/home-rooms.ts` already defines `bedroom-wardrobe` in Candy's bedroom. It currently exposes only `inspect` with the label “OPEN THE WARDROBE”; there is no wardrobe state, owned-clothing catalogue, equip action or appearance persistence.
- The game is first-person. `AGENTS.md` and `docs/GAME-DESIGN.md` prohibit a third-person player avatar/portrait. Outfit presentation must respect that: do not solve wardrobe preview by introducing a third-person Candy character portrait.
- `docs/CHARACTER-BIBLE.md` says detailed wardrobes are still to be developed. No outfit names, item catalogue, brands or prices are canon.

**Economy**
- `EconomyState` currently contains `wallet`, `inventory` and `transactions`.
- `StoreItem.category` currently supports only `snack`, `household` and `stationery`.
- `purchaseStoreItem()` looks up only `raviStoreItems`.
- More importantly, `normalizeEconomyState()` currently preserves inventory IDs and transaction `itemId` values only when they match `raviStoreItems`. Simply adding clothing IDs to the current inventory would cause those items to be dropped during save restoration.
- Clothing is not a consumable bag item. Ownership and the currently equipped outfit should be modelled separately from ordinary groceries/essentials. The existing transaction ledger can still record clothing purchases, but its validation rules need a deliberate multi-catalogue strategy if it is expected to retain typed clothing item IDs.

**Time and schedule**
- The world has exactly four periods: morning, afternoon, evening and night.
- `performDailyActivity()` validates an activity for the current location/period and advances one whole period. `travelToPlace()` changes location without advancing time.
- Current business opening windows are derived from their corresponding `WORLD_ACTIVITIES`; this is preferable to maintaining a second independent hours table.
- There is no minute-level workout timer, job/income loop or full lodging/sleep reservation system. Do not imply otherwise.

**Persistence**
- `SaveData` in `src/main.ts` is version 10. Slot keys use the v10 prefix and copy-forward currently recognises v9 and v8.
- A persistent wardrobe therefore needs a versioned save migration when implemented. A save should never lose existing v10 slots or reset wallet, inventory, story, relationships, journal or social memories.
- No current `fitness`, `hotelBooking` or `wardrobe` domain exists in the save model.

**Current parallel work**
- PR #178, “Add the grandparents' dog and cat,” is open on `world/grandparents-pets-v1`. This research branch must not touch that branch/PR, `src/main.ts` or `src/style.css` while it is active. This brief is documentation-only and does not assume any pet implementation details.

## 3. Wardrobe and clothing management

### 3.1 Player experience

Candy should be able to open the existing bedroom wardrobe and:

- See the outfits he currently owns.
- Preview an outfit in a way compatible with first-person presentation.
- Equip an owned outfit and immediately see the selected state reflected in the wardrobe.
- Return later and find the same owned/equipped choices after save/load.
- Distinguish owned items from catalogue items he has not purchased.
- Change clothes without spending an in-game period or money.

The first version should favour a small, readable catalogue of **complete outfit sets**. This avoids prematurely designing a complex slot/compatibility system and lets the game establish its visual language. A later phase may add separate tops, bottoms, footwear and accessories if the approved art pipeline and actual player experience justify that complexity.

### 3.2 Proposed data boundary

Introduce a dedicated wardrobe domain, conceptually:

- A catalogue of stable outfit IDs and display metadata.
- An owned-outfit ID collection.
- One equipped-outfit ID.
- A safe default outfit for new games and legacy saves.
- Optional store/source metadata only if it is needed for collection browsing.

Do not store derived display data (full product descriptions, shop copy, rendered thumbnails) in every save. Resolve those from the authored catalogue by stable ID. Reject unknown IDs and duplicates during normalization. If the equipped outfit is not owned or no longer exists, fall back to the safe default rather than leaving the save unusable.

Keep wardrobe ownership separate from `EconomyState.inventory`. The purchase operation should validate funds and ownership, then update wallet/transaction history and wardrobe ownership as one logical transaction. A failed purchase must change none of them. Repeated taps or reloads must not charge twice or duplicate ownership.

### 3.3 First vertical slice

1. Make the existing bedroom wardrobe hotspot open a real wardrobe screen/panel.
2. Show the default outfit and a small authored set of owned/catalogue entries; exact item designs and names require later approval.
3. Allow selecting an already-owned outfit and persist the equipped ID.
4. Add one purchase path from the everyday shop, which adds the purchased outfit to ownership and the transaction ledger.
5. Return to the bedroom and verify the newly purchased outfit is available and remains equipped after save/load.

The first wardrobe does not need dyeing, tailoring, outfit presets, random loot, rarity, stats, durability, laundry, weather insulation or a character creator.

### 3.4 Appearance and first-person consistency

The current player promise is first-person Candy POV, not a visible avatar. The wardrobe can use authored garment cards, flat-lay illustrations or another approved non-avatar preview. Do not create a third-person body render or fixed player portrait.

Outfit state should be available to scene presentation so that future authored scenes can reflect it when clothing is actually visible (for example, a first-person sleeve/hand composition, a mirror moment or a photograph). Such variations are optional and require appropriate approved assets. Do not add outfit-dependent dialogue to every scene or claim that all backgrounds dynamically render clothing if they do not.

### 3.5 Acceptance and tests

- New game receives one valid default outfit; legacy saves migrate to the same safe fallback without overwriting existing progress.
- Owned outfits are unique and every equipped outfit is owned and present in the catalogue.
- Equipping an owned outfit is free and does not advance world time.
- Equipping an unowned/unknown outfit is rejected without changing state.
- A successful shop purchase deducts the correct amount once, records a transaction and adds exactly one owned outfit.
- Insufficient funds, unknown IDs, malformed quantities and duplicate purchase attempts do not partially mutate wallet or wardrobe.
- Save/load preserves ownership and equipped outfit across all five slots.
- Existing v8/v9/v10 save migration and all existing economy tests remain green.
- UI supports landscape Android touch targets, text scaling, keyboard/focus order and reduced-motion preferences.

## 4. Everyday clothing shop

### 4.1 Identity and role

**Proposal:** a practical, affordable neighbourhood clothing shop for everyday wear. It should feel like a local retailer, not a tiny version of the premium boutique. The exact shop name, owner, staff, brands, inventory and prices are deliberately unspecified.

Possible catalogue areas (proposal, not canon): casual shirts, T-shirts, trousers, shorts, simple footwear and a small number of weather-appropriate layers. Keep the initial range selective rather than hundreds of near-identical products.

### 4.2 Reusable loop

- Enter during authored opening periods.
- Browse a small, clearly grouped catalogue.
- Inspect garment details and price before purchase.
- Buy a complete outfit or item through the shared economy validation.
- Add the owned piece/outfit to the wardrobe, not to consumable inventory.
- Leave and return later to browse a refreshed or expanded authored selection.

Browsing and inspecting should be free. A purchase should not automatically consume a full period unless the game later adopts a consistent shopping time cost across all stores. The current model has no minute-level time accounting, so do not invent a five-minute or ten-minute cost for one shop only.

### 4.3 What makes it worth revisiting

- A small curated rotation or staged catalogue unlocks, rather than random stock simulation.
- New purchases expand the player's wardrobe in a visible, permanent way.
- A repeat-visit exchange with the shopkeeper can be added only after an owner/staff character and voice are approved.
- Avoid daily stock churn that pressures the player to check repeatedly or creates a fear of missing out.

### 4.4 Smallest convincing slice

A distinct enterable shop, an authored catalogue with several clear options, item detail, wallet-checked purchase, wardrobe ownership update, a basic staff interaction (only after staff canon is approved), and a revisit reason. A background plus a purchase button is not sufficient.

## 5. Premium clothing boutique

### 5.1 Identity and differentiation

**Proposal:** a separate, more curated boutique with higher-end garments and a noticeably higher price tier. It should feel selective through design, fabric, tailoring, presentation and service—not simply by making every item arbitrarily expensive.

Do not assume luxury brands, imported labels, a named owner or a specific store name. All require approval. Keep the boutique plausible for a comfortable small town: a well-designed independent retailer or a branch serving nearby towns is more grounded than a luxury mall.

### 5.2 Reuse without duplication

Use the same wardrobe ownership model, purchase validation, transaction history and outfit selection UI as the everyday shop. The boutique owns a separate catalogue and presentation layer. Stable product IDs must remain globally unique across both shops.

The premium catalogue should offer distinct visual choices, not better gameplay statistics. Avoid pay-to-win effects, charisma boosts, relationship bonuses or hidden story gates attached to expensive clothes. A cheaper outfit must never be treated as socially inferior.

### 5.3 Smallest convincing slice

A distinct enterable location, curated catalogue, garment detail, higher but authored prices, wallet-checked purchase into the same wardrobe, and at least one non-purchase reason to revisit (for example, browsing a later curated collection or a fitting/alteration service if that is eventually approved). No tailoring mini-game is required for the first slice.

## 6. Gym

### 6.1 Purpose and tone

**Proposal:** a modest, well-maintained local gym with a few recognisable facilities. It should broaden everyday life, not turn Candy into a fitness-management avatar or add body-image pressure. The exact gym name, operator, staff, membership rules, equipment, prices and NPC attendance are not canon.

Possible first activities: treadmill/walking, stationary cycling, basic resistance training and stretching/mobility. Use clear descriptions and distinct outcomes; do not add a large equipment catalogue merely to inflate interaction count.

### 6.2 Time and progression recommendation

The existing daily loop advances in whole periods. For the first gym slice, make a workout session a single optional time-costed activity (one world period), with inspection and simple orientation dialogue free. This is consistent with `performDailyActivity()`; do not add a separate minute clock or background timer.

**Fitness progression should be deferred from the first slice.** First prove the gym is enjoyable as an activity location. If gradual progression is later approved, use a small, bounded, transparent milestone model based on varied completed sessions. It should:

- Have no decay, injury punishment, missed-day penalty or daily streak pressure.
- Avoid weight, calories, body measurements, attractiveness or appearance ratings.
- Avoid relationship/romance bonuses and story gates.
- Not require repetitive grinding; a few different activities should be enough to reach authored milestones.
- Be optional and useful only if it creates meaningful new activity choices or subtle authored acknowledgement.

A hidden numeric stat that only increases and changes nothing is not worth saving. If progression does not unlock a genuinely useful new interaction, omit it.

### 6.3 NPC presence

The shared schedule can place an approved trainer or resident at the gym during authored windows. Do not invent a new named character or copy an existing character into a gym routine without a canon and schedule decision. First slice can work with no named gym NPC; staff presence is a later authored layer.

### 6.4 Smallest convincing slice

A distinct enterable gym, a clear orientation/inspection, three or four genuinely different workout choices, one-period time cost per session, understandable result feedback and schedule-aware availability if an approved person is added. Save state only if the player has a meaningful persistent outcome; do not persist derived occupancy.

## 7. Hotel

### 7.1 Does it belong in this town?

**Recommendation: yes, conditionally, as a modest town hotel—not a resort.** The world bible establishes a town with practical amenities, education, healthcare, commerce and nearby regional travel. A small hotel can plausibly serve visitors, business travellers, families attending events and people using nearby services.

It should sit in the broader town centre/commercial area, not among the six principal homes. Do not invent a new story premise, owner, brand, exact location or reason Candy must move there. Candy already lives at his paternal grandparents' home; the hotel is a public destination, not a replacement residence.

### 7.2 Start with lobby and reception only

A first hotel slice can be convincing without a room-booking simulator:

- A readable lobby with reception desk and seating.
- A reception interaction for general enquiries and local directions/information.
- A visible, authored indication of ordinary hotel activity (without inventing named guests).
- A clear exit and a reason to return when an authored visitor, event or story context makes it relevant.

A hotel that only contains a static reception menu will feel thin. Its revisit value should come from contextual arrivals, guest-related scenes or a useful service loop only when those are supported by actual story/world content. Do not fabricate a permanent stream of random guests just to make it look busy.

### 7.3 Room bookings and overnight stays

**Do not include room bookings in the first slice.** Candy has an established home, and the current world loop has four broad periods rather than check-in/check-out times or overnight reservations. A credible booking system would need additional decisions and persistent state:

- Room inventory and availability by date.
- Guest/occupancy records and booking identity.
- Check-in/check-out boundaries tied to the in-game calendar.
- Pricing, deposits, cancellations and refunds.
- Save/load, time-boundary and duplicate-booking protection.
- A reason for Candy to book a room that does not contradict his home premise.

Only add bookings if a later approved story or gameplay requirement genuinely needs them. A reception/lobby experience can exist independently.

### 7.4 Smallest convincing slice

A distinct enterable hotel location, one lobby scene, a reception interaction with authored information, seating/inspection, a clear exit, and a schedule/context hook for later story use. No room keys, room inventory, reservations, overnight sleep or hotel ownership system in the first implementation.

## 8. Recommended implementation order and dependencies

| Order | Slice | Depends on | Why this order |
|---:|---|---|---|
| 1 | Wardrobe data + bedroom UI | Stable outfit catalogue and safe default | Both clothing stores need a real destination for purchases; prevents clothing being mis-modelled as consumable inventory. |
| 2 | Everyday clothing shop | Wardrobe ownership and atomic purchase contract | Proves browse → inspect → buy → own → equip → save/load with an accessible price tier. |
| 3 | Premium boutique | Same shared contract; separate catalogue | Adds choice and a distinct retail experience without creating a second wardrobe system. |
| 4 | Gym | Location/activity/schedule integration | Independent of clothing; tests a new time-costed leisure loop. Fitness progression, if any, follows only after the basic loop is worthwhile. |
| 5 | Hotel lobby/reception | Location/room interaction conventions; later story/context hook | Lowest dependency but highest risk of feeling like a decorative location without authored reasons to revisit. Keep room booking deferred. |

The sequence is a recommendation, not a requirement to implement all five slices consecutively. Avi may choose a different order after reviewing scope and active work.

## 9. Cross-cutting implementation guidance

### 9.1 Location and activity integration

For each approved destination:

- Add one stable `LocationId` and a distinct `TownLocation` entry in `src/story/types.ts` and `src/world/places.ts`.
- Add the required background key only when the scene asset/presentation is ready; do not reuse an unrelated shop background and imply final art.
- Add one or more authored `DailyActivity` entries in `src/world/daily-loop.ts` with explicit day/period windows.
- Derive public opening status from those same activity windows through `isPublicPlaceOpen()`; avoid duplicate hours tables.
- Add staff/NPC schedule entries only after their identities, roles and schedules are approved.
- Use `src/world/public-place-visits.ts` for deduplicated visit counts and callbacks only when the content has real repeat value.
- Reuse the existing map and destination access model. Travel currently changes location without a time cost; do not silently add travel time to only these new places.

### 9.2 Economy and atomicity

- Keep all purchases wallet-checked and atomic.
- Introduce a deliberate cross-catalogue product identity/transaction approach rather than extending the Ravi-only whitelist ad hoc.
- Clothing purchases should add ownership to wardrobe state, not consumable inventory.
- Gym fees or hotel services, if later approved, should use the same validated expense path and leave no partial charge when an action is rejected.
- Prices and income balance are proposals until the economy has an approved broader job/income loop. Avoid expensive sinks that assume an income system the game does not yet have.

### 9.3 Save migration

A wardrobe is the only feature in this brief that clearly requires persistent state in its first slice. When implemented, bump the save schema and slot-key namespace from v10 to v11, include v10 in the previous-prefix copy-forward list (retaining v9/v8 support), and normalize a missing/invalid wardrobe to the safe default. Test all five slots, fresh saves, existing v10 saves, older supported saves, malformed wardrobe values, and preservation of unrelated data.

Gym progression and hotel bookings should not be added to the save schema until their scope is approved. Derived schedules, opening status, current NPC presence and static catalogues should not be saved.

### 9.4 Android, offline and accessibility

- All catalogues, descriptions, outfit metadata and interaction rules must ship locally; core gameplay must not require a network connection.
- Keep UI and images modest in size for Android WebView and lower-memory devices. Avoid loading a large catalogue of full-resolution outfit previews at once.
- Landscape is canonical. Test horizontal phone layouts, short-height landscape screens, text scaling and large touch targets.
- Every panel needs a clear back/close path. Do not rely on hover, drag precision or colour alone.
- Respect reduced-motion settings. Do not add automatic carousel motion or flashing sale effects.
- Provide accessible names and focus order for outfit selection, purchase confirmation, workout choices and reception actions.
- If no approved garment art exists, use a restrained text/metadata presentation until the asset is approved; do not generate or integrate replacement character art as part of this research task.

## 10. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Clothing IDs are lost on save restoration because the economy normalizer only recognises Ravi items | Keep wardrobe ownership separate and define an explicit catalogue/transaction contract before implementation. |
| Outfit selection implies a third-person avatar | Use a first-person-compatible garment preview; keep Candy's POV and no-player-portrait invariant. |
| Two shops feel like duplicated menus | Give each a distinct catalogue, service tone and reason to revisit while sharing the same purchase/wardrobe engine. |
| Premium shop creates a wealth/stat advantage | Make premium pieces aesthetic choices only; no relationship, charisma or story bonuses. |
| Gym becomes a grind or body-image system | Start with optional one-period activities; defer progression; no decay, streaks, calorie or weight tracking. |
| Hotel becomes a shallow map pin or forces a new story premise | Start with a lobby/reception loop and only add guest/story context when authored; defer bookings. |
| Economy balance assumes jobs/income that do not exist | Use conservative proposed prices and keep balance open until income design is approved. |
| New schedules conflict with existing residents or story arcs | Add only approved staff/guest identities and test schedule overlap/availability against the shared resolver. |
| Save migration damages existing progress | Versioned migration tests must prove existing slots, relationships, journal, inventory, wallet and flags survive. |
| Android UI becomes crowded or asset-heavy | Keep catalogues small, touch-first, offline and landscape-tested. |

## 11. Test plan and acceptance criteria

### Shared location tests
- All new location IDs are unique and registered.
- All new activities and schedule entries reference registered locations.
- Opening windows match the daily-activity windows.
- Entry, unavailable/closed states and return navigation behave consistently.
- Existing map, six-home directory and all current destinations remain unchanged.

### Wardrobe/economy tests
- Fresh and migrated saves always have a valid equipped outfit.
- Owned IDs are unique and catalogue-backed.
- Only owned outfits can be equipped.
- Purchase is atomic across wallet, transaction history and wardrobe ownership.
- Insufficient funds and invalid IDs leave the original state unchanged.
- Clothing IDs survive normalization without being admitted to consumable inventory.
- Existing Ravi Stores, tea, café, bakery, pharmacy and market economy tests remain green.

### Gym tests
- Each workout is available only at the gym and at its authored periods.
- A successful workout advances exactly one period; inspection does not.
- Insufficient time or invalid activity leaves world state unchanged.
- Optional progression, if later approved, is deterministic, bounded and has no decay or missed-day penalty.
- NPC presence follows the shared schedule; no duplicate or unscheduled residents appear.

### Hotel tests
- Lobby/reception is enterable only during authored opening periods.
- Reception actions are contextual and do not create a booking unless booking is explicitly implemented later.
- No hotel room, booking or guest state is silently persisted in the first slice.
- Any later booking model must test date boundaries, duplicate reservations, cancellation/refund and save/load before release.

### Delivery verification
- Run targeted tests for each slice, then the full `npm test`, `npm run typecheck` and `npm run build` workflow.
- Verify the exact PR head CI. Do not claim manual playthrough or Android-device validation without performing it.
- Keep Android packaging deferred to the final milestone.

## 12. Open decisions for the creative/technical lead

These are deliberately left open for Avi/Candy's later decision; none blocks the research brief:

1. Should the wardrobe's first catalogue consist only of complete outfits, or should the initial implementation include mix-and-match clothing slots?
2. What is the approved visual preview approach that preserves first-person Candy POV?
3. What are the names, staff/owners, catalogue contents and price bands for the two clothing shops?
4. Should the gym remain activity-only initially, or is there a concrete gameplay benefit that justifies a small fitness progression model?
5. What authored revisit purpose should the hotel serve before any room-booking feature is considered?
6. Where should the four proposed destinations sit on the town map once the wider commercial layout is approved?

**Bottom line:** build the wardrobe before selling clothes; share one safe purchase/ownership system across both shops; make the gym an optional, time-consistent activity rather than a grind; and let the hotel begin as a modest public lobby/reception without forcing room bookings into a game whose player already has an established home.
