# Premium boutique expansion — research and implementation brief

**Status:** Research/design proposal only. This document does not establish canon or authorize runtime implementation.  
**Research baseline:** `main` at `7e3274736a718bda108d596d59305c0aa8365825` (27 December 2026), after wardrobe PR #183 and Mitra Garments PR #184 merged.  
**Scope:** One proposed enterable premium clothing boutique that shares the existing wardrobe and purchase contract with Mitra Garments.  
**Work boundary:** Documentation only. No runtime code, tests, art, audio, save changes, shared handoff or roadmap edits.

## 1. Executive recommendation

Add the premium boutique as a **second, deliberately curated clothing destination**, not as a more expensive copy of Mitra Garments.

- **Mitra Garments remains the everyday option:** practical, breathable, affordable complete sets for ordinary neighbourhood life.
- **The boutique should specialise in considered, occasion-aware and more refined clothing:** stronger fabric/finish descriptions, more deliberate colour coordination, distinctive silhouettes and a smaller edited collection.
- Both shops should unlock outfits into the **same save-backed wardrobe**, use the **same wallet/transaction validation**, and display owned outfits through the existing wardrobe UI.
- Premium clothing should be an aesthetic and self-expression choice only. It must not grant charisma, relationship, social-status, story-access or other gameplay bonuses.
- Keep the first boutique slice compact: one new map destination, a small catalogue of complete outfits, inspect-before-buy cards, one shared purchase pipeline and a simple reason to return.
- Do not add a second wardrobe, a separate clothing inventory, a tailoring simulation, a fashion-rating system or a new income loop just to support this shop.

**Recommendation:** implement the boutique only after its catalogue and price tier have been balanced against the current economy. The present starting wallet is ₹500, Mitra's catalogue is ₹299/₹449/₹599, and the project does not yet have a complete job/income loop. A premium shop can be browsed before every item is affordable, but its first release should not be designed around prices that make the entire feature permanently unreachable.

## 2. Current repository baseline

### 2.1 Existing clothing and wardrobe implementation

The following is implemented on the research baseline:

| Source | Current implementation | Consequence for the boutique |
|---|---|---|
| `src/world/wardrobe.ts` | Six stable outfit IDs, complete outfit descriptions, owned-outfit IDs and one equipped-outfit ID. Three outfits are starter-owned; three are shop unlocks. | Add new globally unique outfit IDs to the existing catalogue. Do not create a second ownership model. |
| `src/world/clothing-store.ts` | `MITRA_GARMENTS_CATALOGUE` and `purchaseClothingOutfit()`. The helper validates shop catalogue membership, rejects owned outfits, charges through `recordExpense()`, then returns updated economy and wardrobe state. | Generalise this helper carefully so both catalogues use one purchase contract. Keep Mitra's existing behaviour and tests intact. |
| `src/story/economy.ts` | `recordExpense()` updates the wallet and appends a purchase transaction without adding a consumable item when no inventory addition is supplied. | Reuse this exact ledger path; make the transaction description identify the boutique. |
| `src/main.ts` | Mitra's UI renders complete outfit cards, current wallet, owned state and purchase buttons. Successful purchase updates economy and wardrobe together, saves, and rerenders. | Share the renderer and purchase callback rather than cloning a second shop implementation. |
| `src/world/public-place-visits.ts` | Per-business visit count and last-visit key are stored in existing save flags, deduplicated per in-game day/period. | Reuse this for boutique discovery and repeat-visit callbacks. |
| `src/world/daily-loop.ts` | Four periods; Mitra is available morning, afternoon and evening, closed at night. | Give the boutique authored hours using the same daily-activity/open-hours relationship. |
| `src/world/places.ts` | One typed town-location registry and destination map. | Register one new location there; do not create a separate boutique map system. |
| `tests/clothing-store.test.mjs`, `tests/wardrobe.test.mjs`, `tests/public-place-visits.test.mjs` | Purchase, ownership, normalization, visit tracking, save integration and first-person constraints have regression coverage. | Extend these tests for the second catalogue and its map/time entry path. |

The wardrobe is first-person and descriptive. It contains no third-person Candy avatar or rendered player model. The current wardrobe catalogue stores stable IDs and authored descriptions; the save stores ownership/equipped IDs rather than duplicated product copy.

### 2.2 Current world and location count

At this baseline, `src/world/places.ts` registers **17 town locations**:

- **12 enterable destinations:** five neighbour homes plus seven business/market destinations — Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, Mitra Garments, The Corner Café and the Morning Market.
- **4 open areas:** neighbourhood lane, green walking path, town square and lakeside.
- **1 scene-only destination:** the grandparents' home, whose four-room explorer is separate from the town-place entry model.

One additional boutique would make **18 registered locations and 13 enterable destinations**, if approved. The wardrobe itself remains inside Candy's existing bedroom and adds no map location.

The world bible describes a quiet, low-rise contemporary town in coastal Karnataka with practical shops and services. A carefully scaled independent boutique can fit the wider commercial area. It should not be placed conceptually inside the six-home residential cluster or presented as a luxury mall, resort or dense-city department store. Exact map coordinates, street names, store name, ownership and architecture remain unapproved.

## 3. Identity and differentiation

### 3.1 Distinct retail roles

| Dimension | Mitra Garments — implemented | Premium boutique — proposal |
|---|---|---|
| Core purpose | Everyday clothing at accessible prices | A smaller, more curated range for occasions and personal style |
| Merchandise | Practical complete sets, breathable fabrics, straightforward combinations | More distinctive cuts, refined finishing, richer textures and coordinated palettes |
| Presentation | Modest neighbourhood shop; practical racks and clear ready-to-wear sets | Calm, edited showroom; fewer options with more detail per garment |
| Shopping tone | Friendly, unhurried, no-pressure everyday browsing | Consultative and considered, without snobbery or pressure |
| Catalogue size | Three complete sets in the current first slice | Start with two or three complete sets; expand only when each adds a genuinely different look |
| Price position | ₹299, ₹449 and ₹599 | Noticeably higher, but calibrated against actual wallet sources and future economy balance |
| Gameplay effects | Wardrobe ownership only | Wardrobe ownership only; no hidden stats or social advantage |

The boutique should feel premium through **quality of curation**, not through exaggerated wealth signalling. It can offer restrained formal-casual combinations, elevated occasion wear or carefully finished smart-casual sets, but the exact style direction and all catalogue entries remain proposals until approved.

### 3.2 What it should not become

- Not a luxury-brand storefront, imported-label showcase or shopping mall without explicit world/canon decisions.
- Not a place where expensive clothing makes NPCs respect, like or pursue Candy more.
- Not a progression gate for story scenes, relationships, jobs or social access.
- Not a daily limited-stock/FOMO system that pressures the player to check repeatedly.
- Not a separate fashion inventory with item rarity, durability, laundry, tailoring levels or outfit stats.
- Not a clone of Mitra with the same cards and descriptions but larger prices.

### 3.3 Store identity and staff

No store name, owner, employee name, brand, biography or portrait is established. Keep these as open decisions.

The first implementation can use environmental copy and an unnamed staff presence, as Mitra currently does. If a named shopkeeper or stylist is later approved, give that character an independent purpose and schedule rather than making them a generic purchase button. Do not create new relationship progression solely because Candy spends money there.

## 4. Catalogue and price strategy

### 4.1 Catalogue shape

Use **complete outfit sets** for the first release. This matches the current wardrobe model and avoids introducing mix-and-match slots, item compatibility, separate footwear/accessory ownership or partial outfit assembly.

A convincing first catalogue would contain two or three sets with clearly different uses and silhouettes, for example:

- A refined smart-casual combination for a dinner, gathering or a more polished café visit.
- A versatile occasion-ready combination that remains believable in a small coastal town.
- Optionally, a distinctive but understated set with a different fabric/colour character rather than another near-identical shirt-and-trouser recolour.

These are catalogue directions, not approved outfit names, designs, fabrics, prices or canon. Avoid designing the catalogue around a specific story event until a real use case exists.

### 4.2 Price calibration

Do not lock prices in this research brief. Mitra's current range is ₹299–₹599 and a new game begins with ₹500. The project README and roadmap also state that a complete job/income loop is not yet implemented.

Before implementation, answer:

1. What legitimate sources can increase the wallet in the playable economy at the time the boutique ships?
2. Should a player be able to buy an entry-level premium outfit early, or should the boutique primarily be a later discretionary purchase?
3. Does the proposed price ladder leave enough cash for ordinary activities and purchases?
4. Are the differences in material, construction and presentation clear enough to justify the higher prices without making lower-cost clothing feel inferior?

A reasonable *balancing hypothesis* is to make premium sets materially more expensive than Mitra's closest equivalents, while keeping at least one purchase attainable once the economy provides a fair route to that amount. This is a test target, not a price commitment. Do not silently grant extra money, invent a job, add a family allowance or change the starting wallet just to make the boutique catalogue work.

If the current economy cannot support premium purchases, the correct response is to keep browsing available and defer the purchase slice or coordinate it with a separately approved income feature—not to create a hidden wallet bypass.

### 4.3 Browse and inspect

- Browsing and inspecting are free.
- Show the complete outfit description, included pieces, palette/mood and price before purchase.
- Display the current wallet clearly.
- Disable purchase for already-owned or unaffordable outfits and explain the state plainly.
- Do not charge money until the player explicitly confirms the purchase.
- A successful purchase unlocks the complete outfit in the existing wardrobe; it does not auto-equip.
- Do not consume another world period for the purchase. Mitra's current shopping model does not add a second time cost after the initial visit.

## 5. Shared architecture — extend, do not duplicate

### 5.1 Wardrobe ownership

Extend `OutfitId` and `WARDROBE_OUTFITS` in `src/world/wardrobe.ts` with globally unique stable IDs for the boutique's outfits.

Preserve these invariants:

- Owned outfit IDs are unique.
- The equipped outfit must exist and be owned.
- Unknown or malformed IDs are discarded by normalization.
- A missing or invalid equipped outfit falls back to the existing safe default.
- Equipping is free and does not advance time.
- The boutique does not write clothing into `EconomyState.inventory`.

Adding static catalogue entries should not require a new save domain. The current wardrobe save already persists owned IDs and equipped ID. A separate save migration should only be considered if implementation adds genuinely new persistent data, such as a saved customisation choice or store-specific collection state. Prefer not to add such state in the first slice.

### 5.2 One purchase pipeline for both shops

Current `purchaseClothingOutfit()` is tied to `MITRA_GARMENTS_CATALOGUE` and writes “at Mitra Garments” into the ledger description. A second shop should not copy/paste that function.

Recommended design:

- Introduce a shared catalogue-aware purchase operation that receives the selected store's catalogue and a validated store label/identifier.
- Keep a thin Mitra wrapper or preserve the existing public function signature if needed to avoid breaking current callers/tests.
- Add a separate premium catalogue constant; do not mix the two shops' merchandise into one unfiltered catalogue.
- Use the same checks: catalogue membership, outfit existence, not already owned, valid expense and sufficient funds.
- Call `recordExpense()` exactly once on success.
- Return the new economy and wardrobe as one result; on failure return the original states unchanged.
- Record a clear store-specific transaction description, e.g. “{outfit} at {approved boutique name}”. The example is a format only, not a store-name decision.
- Apply both returned states in the UI only after the purchase succeeds, then save and rerender.

Stable outfit IDs must be globally unique across Mitra and the boutique. The same outfit should not be purchasable from both shops under two catalogue labels unless that duplication is an intentional, approved sale policy.

### 5.3 Location, time and map integration

Use the existing systems:

- Add one new `LocationId` to `src/story/types.ts`.
- Register the boutique once in `src/world/places.ts` with a grounded description and proposed map placement.
- Add one authored `WORLD_ACTIVITIES` entry in `src/world/daily-loop.ts` and include it in the shared public-business opening-hours resolver.
- Add the new ID to `PublicPlaceId` in `src/world/public-place-visits.ts`.
- Reuse the discovered-place flag, first-visit time cost, map re-entry, current-period opening check and per-day/period visit deduplication pattern used by Mitra.
- Keep business hours consistent between the map label, daily activity list and enter action. Morning, afternoon and evening with night closed is a sensible starting proposal, not established canon.
- Ensure map entry while already at the boutique does not create another visit record. A later distinct period may count as a new visit under the existing visit model.

Travel should remain free; the first authored visit activity can consume one period, consistent with the existing business pattern. Browsing/purchasing should not consume an additional period.

### 5.4 Shared UI

Prefer a data-driven shop renderer/configuration over a second large block of duplicated DOM and event logic.

The store-specific configuration should supply only:
- Display name and short identity copy.
- Catalogue.
- Visual presentation class/theme.
- Store identifier used in transaction descriptions and visit tracking.

The shared renderer should supply:
- Outfit cards and included-piece descriptions.
- Owned/unowned state.
- Wallet display.
- Disabled/affordable purchase state.
- Purchase validation, save and rerender behaviour.
- Accessible labels, button states and keyboard focus handling.

The boutique needs a distinct presentation layer, but not a separate economy or wardrobe interface. Keep the existing first-person boundary: text, garment details or approved flat-lay presentation are acceptable; no third-person Candy avatar or player portrait.

## 6. Revisit value without grind

The boutique needs at least one meaningful reason to return, but the first slice should not invent a complex retail simulator.

Preferred low-state options:

1. **A later curated collection:** add one small, authored set after a clear in-game week or existing story milestone. Use a deterministic availability rule, not random stock churn or a real-time countdown.
2. **A considered browse/compare interaction:** a free lookbook or outfit comparison that helps the player understand the catalogue without adding a fashion-stat system.
3. **A simple optional styling exchange:** only if an unnamed or approved staff presence is authored. Keep it descriptive and no-pressure; do not change relationship stats or impose a purchase.

The existing `public-place-visits.ts` helper can support one-shot return callbacks once the boutique has actual repeat-visit dialogue. Do not add callback flags that have no authored content behind them.

No tailoring minigame, appointment calendar, loyalty points, discounts, stock timer, daily challenge or limited-time purchase event is needed for the first version.

## 7. Smallest convincing vertical slice

A boutique is ready for implementation when the following can be delivered together:

1. One new, discoverable and enterable boutique destination with a clear identity distinct from Mitra.
2. Two or three authored complete outfit sets with globally unique IDs and a visibly different style direction.
3. A separate curated catalogue rendered through the shared shop UI.
4. Detail-before-purchase and wallet display.
5. Successful purchase through the same shared wallet/transaction/wardrobe operation used by Mitra.
6. Duplicate, unknown, unaffordable and invalid purchases rejected without partial mutation.
7. No auto-equip, consumable-inventory entry or extra time charge on purchase.
8. Ownership visible in the existing bedroom wardrobe and preserved after save/load.
9. Consistent opening hours, discovery flag, map entry and visit tracking.
10. A modest non-purchase revisit reason, or a clearly staged follow-up if it is not ready.
11. Touch-friendly, keyboard-usable and reduced-motion-compatible presentation.

A map pin plus an expensive buy button is not a complete slice.

## 8. Tests and acceptance criteria

### Purchase and catalogue tests

- Every boutique catalogue ID resolves to exactly one outfit in `WARDROBE_OUTFITS`.
- Boutique IDs are globally unique and do not overlap Mitra's IDs.
- Mitra cannot sell boutique-only IDs; the boutique cannot sell Mitra-only IDs unless deliberately configured.
- A successful purchase deducts the correct amount once, adds one transaction with the boutique identity and adds exactly one owned outfit.
- Purchase does not change the equipped outfit or consumable inventory.
- Duplicate, unknown, unowned-catalogue, malformed-state and insufficient-funds attempts leave wallet, ledger and wardrobe unchanged.
- Buying from both stores in sequence preserves both purchases and unique ownership.
- The existing Mitra purchase tests remain green after the shared helper is generalised.

### Save and wardrobe tests

- A purchased boutique outfit appears in the existing wardrobe and can be equipped.
- Save/load across all five slots preserves ownership and equipped outfit.
- Normalization still rejects unknown IDs and duplicates and keeps a valid equipped outfit.
- Existing v11 saves without boutique purchases continue to load without migration or reset.
- No new save version is introduced unless new persistent data genuinely requires it.

### World and visit tests

- Boutique discovery and first entry use the daily activity and consume exactly one period.
- Map access is unavailable before discovery.
- Map and daily activity opening status agree for every period.
- Night access is blocked consistently.
- Map re-entry does not consume another period.
- Reopening while already at the destination or reopening in the same day/period does not inflate visit count.
- A later valid period records a later visit according to the shared helper.
- A revisit callback, if implemented, is one-shot per visit and does not repeat on rerender.

### UI and accessibility checks

- Purchase controls clearly announce owned/disabled states.
- Buttons have accessible names and comfortable touch targets.
- The catalogue remains readable at narrow phone widths and landscape phone heights.
- Keyboard focus enters the boutique dialog, remains usable and returns to the triggering control on close.
- Reduced-motion settings are respected.
- The screen remains first-person and contains no player avatar.

## 9. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Boutique feels like Mitra with higher prices | Give it a genuinely different curation, garment language and browsing tone; keep catalogue small and intentional. |
| Premium purchases are unreachable because no income loop exists | Balance prices against real wallet sources before shipping; do not invent a wallet grant or income mechanic inside the shop. |
| Two purchase helpers drift apart | Use one catalogue-aware purchase operation and keep store-specific data declarative. |
| Duplicate or overlapping outfit IDs corrupt ownership semantics | Enforce global stable-ID uniqueness and cross-catalogue rejection tests. |
| Save normalization discards new outfit IDs | Add IDs to the central wardrobe catalogue and test v11 round trips; avoid a second ownership store. |
| Expensive clothing becomes a social/status advantage | Keep all clothing cosmetic; no relationship, charisma, story or access bonuses. |
| Store becomes a shallow decorative screen | Require detail-before-buy, a real purchase loop, wardrobe persistence, opening hours and a revisit reason. |
| New staff or brand details accidentally become canon | Leave names, ownership, labels and biographies as proposals until approved. |
| Art requirements block implementation | First slice can use the current text-based wardrobe descriptions and CSS presentation; no new art is required. |

## 10. Proposed implementation order

1. **Approve the boutique's identity and catalogue direction.** Confirm the style distinction and decide whether the initial release should be complete outfit sets only.
2. **Resolve price/economy feasibility.** List current wallet sources and agree a price ladder that does not depend on an unimplemented job system.
3. **Extend the central wardrobe catalogue.** Add globally unique outfit IDs and authored descriptions; no separate wardrobe state.
4. **Generalise the clothing purchase helper.** Preserve Mitra's existing wrapper and tests; add a catalogue-aware operation with explicit store identity.
5. **Register the boutique as one town destination.** Add typed location, place entry, daily activity, opening hours and visit tracking using existing patterns.
6. **Build the curated boutique UI on the shared renderer.** Keep its presentation distinct while sharing card, wallet and purchase behaviour.
7. **Add tests for cross-catalogue boundaries, purchases, saves, time, map and revisit behaviour.**
8. **Run exact-head CI and review the merged result.** Manual Android/device verification remains a separate later milestone; no browser CI result should be described as a device test.

## 11. Decisions still open — proposals, not canon

- Boutique name, owner, staff and any character biography.
- Exact location and map coordinates.
- Visual identity and whether the store is an independent local retailer or a branch serving nearby towns.
- The first two or three outfit designs, names, descriptions and included pieces.
- Price bands and the wallet/income assumptions that make them attainable.
- Whether the first revisit reason is a later curated collection, lookbook or optional styling exchange.
- Whether a named staff character is worth introducing later.

## Bottom line

The premium boutique should broaden Candy's wardrobe through a more refined, carefully edited catalogue—not create a second fashion game. Reuse the existing save-backed wardrobe, wallet, transaction ledger, visit tracking, map and four-period day. Keep purchases cosmetic, prices economically attainable, and all unapproved world details explicitly provisional. The first release should be small but complete: browse, inspect, buy, own, equip, save and have a reason to return.
