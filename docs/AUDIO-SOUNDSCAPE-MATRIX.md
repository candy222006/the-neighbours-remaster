# The Neighbours — Audio Soundscape Matrix

**Status:** Creative direction plus a limited procedural runtime prototype for grandparents' home and residential lane. No recorded ambience assets are approved or bundled.
**Scope:** Existing first-week town locations, four authored day periods and deterministic weather model.
**Rule:** A matrix entry is an editorial target, not permission to play a loop continuously. Layers should be sparse, short, low in the mix and varied enough not to expose repetition.

## Global mix rules

- Silence is a valid state. Do not fill every scene with music or an ambience bed.
- Treat the town as a quiet inland settlement in coastal Karnataka, around 30–45 minutes from the Arabian Sea. No surf in the residential lane or homes.
- **Peaceful nature-only outdoor ambience:** birds, soft wind, leaves, rain, streams and gentle pond/lake water where the authored location supports them.
- **Never add horns, traffic, engines, scooters, cars or road-noise beds** to any location. Do not use passing-vehicle ambience as background texture.
- Keep distant human activity intelligible only as texture; no constant fake crowd wall.
- A location change should replace its acoustic identity, not stack another loop on top.
- Rain is surface-specific: veranda/roof rain is not the same recording as rain heard through a closed room.
- Music is authored and event-driven. Do not use generic loops as a substitute for location ambience.
- Sound should not imply NPC presence that contradicts the schedule or scene.

## Core location palette

| Location | Base acoustic identity | Optional authored details | Avoid |
|---|---|---|---|
| Grandparents' home — living room | Soft ceiling fan, quiet indoor room tone, soft garden birds and leaves filtered through windows | Low radio only when explicitly turned on; occasional vessel or household movement when an activity calls for it | Constant radio, busy household loops, music as default |
| Grandparents' home — kitchen | Indoor room tone, fan/ventilation, faint utensil handling | Kettle, steel vessels, pressure cooker only when the scene/activity establishes it | Repeating cooker whistle; generic restaurant kitchen |
| Grandparents' home — veranda | Leaf movement, a few birds, soft wind through the garden | Gate latch, distant household activity when authored, occasional neighbour greeting | Heavy traffic, surf, loud bird chorus |
| Candy's bedroom | Quieter room tone, soft fan/air movement | Phone notification only for an actual notification; computer sounds only during authored computer activity | Generic typing loop, constant phone buzz |
| Neighbourhood lane | Rain-tree leaves, sparse birds and a gentle breeze | Gate opening, occasional footsteps, leaves and birds; a vendor only when a specific scene establishes one | Busy city traffic, looping crowd chatter |
| Ravi Stores | Small indoor room tone, ceiling fan, restrained shop activity | Counter bell, weighing scale, paper/plastic rustle, low radio only if established | Loud supermarket ambience, music bed |
| Tea stall | Open roadside air, low conversational murmur | Kettle hiss, steel tumbler ring, tea pouring, short vendor call | Dense crowd wall, loud restaurant kitchen |
| Kavya's Bakery | Quiet shop interior, fan and subdued workroom activity | Tray set down, oven door, paper bag, counter exchange | Constant oven fan, exaggerated bakery bells |
| Sahana Pharmacy | Calm indoor room tone, quiet ventilation | Drawer, paper packet, soft counter exchange | Hospital monitor, clinical machine loops |
| Corner Café | Low indoor room tone, light cup movement | Coffee machine/filter coffee pour, chair movement, distant road through open front | Busy chain-café crowd, constant jazz |
| Morning market | Open-air morning bed, birds in nearby trees, scattered voices and crate movement | Individual vendor calls, weighing, bags, awning movement; density scales to authored event | One continuous loud crowd loop |
| Green walking path | Leaves, sparse birds, light wind, distant water channel | Footsteps on stone/gravel, insects in appropriate period/weather | Jungle wall, tropical island birds |
| Lakeside | Soft open air, reeds, restrained birds, occasional water movement | Light breeze; festival activity only during the authored Lake Lights event | Strong surf, dramatic waves, constant frogs |
| Town square | Open public-space room tone, sparse local movement | Gathering voices and local music only during a scheduled event | Permanent festival crowd |

## Day-period variation

| Period | General direction | Do not do |
|---|---|---|
| Morning | More birds, leaves and a soft breeze. Market/tea stall can have restrained local activity when open. | Make every morning loud or add an artificial rooster call. |
| Afternoon | Reduce distant movement; let the fan, room tone and occasional activity carry interiors. | Force a musical bed to cover quieter scenes. |
| Evening | Softer outdoor movement, a few more human traces around homes and public places. | Add generic crickets before the world is actually in night. |
| Night | Lower overall activity; interiors become close and quiet, lane recedes. A few insects may remain outdoors. | Use a continuous insect chorus or spooky night ambience. |

## Weather modifiers

The current weather model uses `clear`, `partly-cloudy`, `cloudy`, `humid`, `drizzle`, `rain`, `showers` and `overcast`. Apply only the relevant change to the current location:

- **Clear / partly cloudy:** no added weather loop by default. Let the location bed stand.
- **Cloudy / overcast:** no automatic sound effect. Slightly calmer exterior texture is enough.
- **Humid:** no literal humidity sound. Preserve quieter air and existing room tone.
- **Drizzle:** very light surface-specific patter, only where rain can be heard.
- **Rain / showers:** use the correct roof, veranda, street or interior-filtered recording. Avoid one universal rain loop.
- **After rain:** where supported by a specific recording, use sparse drips/runoff and post-rain wildlife; do not infer it from the weather label alone.

## Story and event exceptions

- **Arrival cutscene:** use gentle natural ambience (birds, leaves and weather-appropriate rain) only if the visual weather supports it; no road or vehicle sound. Let the caption about the pressure cooker remain a distant single detail, not a permanent loop.
- **Ananya first meeting:** keep the environment present but subordinate. No romantic music cue until the scene earns one.
- **Old radio hotspot:** radio remains off until the player explicitly chooses “TURN ON THE RADIO”. Any future radio content must be original or appropriately licensed.
- **Market festivals / town gatherings:** temporary localised activity can rise during the scheduled event and fall away when the player leaves.
- **Lake Lights Evening:** event music is localised to the lakeside and not a new permanent town theme.
- **Karnataka Rajyotsava:** local Kannada music may be appropriate, but it must be original/commissioned or properly licensed and should not be a generic stock "Indian" cue.

## First production target

Build a small reference set before broad coverage:
1. One clean residential-lane morning bed.
2. One quiet home interior tone.
3. One ceiling-fan loop suitable for the living room.
4. One gentle veranda / leaf-and-bird layer.
5. One restrained rain layer with clear surface identity.
6. Two or three very short UI cues.

Every asset must be locally bundled, loop-reviewed, level-matched, rights-checked and listed in `docs/AUDIO-ASSET-REGISTER.md`. The first test should cover only the grandparents' home and adjacent lane; do not build all town locations at once.


## First runtime prototype — 27 December 2026

A procedural, offline Web Audio sketch is wired to the grandparents' home, residential lane, green walking path and lakeside. Indoor rooms use a soft ceiling-fan/room-tone texture; the veranda and lane use quiet leaf/breeze texture with sparse synthetic chirps; the green path and lakeside add a very soft synthetic water texture alongside leaves and birds. Water is location-specific and does not play around the homes. These sounds are explicitly synthetic placeholders, not recordings and not a claim of locally accurate bird calls. The home-room navigation switches the interior/veranda mix, leaving the home returns to the lane mix, the green path and lake receive their own nature-only scenes, and unrelated destinations remain silent. The prototype respects the existing master/ambience controls, waits for a user gesture, and suspends on backgrounding. Time/weather variation, neighbour homes, public businesses, human audition and Android WebView verification remain future work.


## Bird character direction — user refinement, 27 December 2026

The bird bed should be sweet, varied and peaceful rather than crow-led. Favour gentle songbird phrases (bulbul, tailorbird, sunbird, magpie-robin and koel character where regionally appropriate), spaced naturally with plenty of gaps. Peacock calls are a special occasional distant accent, not a constant loop: real peafowl calls can be loud/trumpet-like, so keep them low in the mix, sparse and scene-appropriate. Do not use Bengaluru recordings. Human audition is required to reject harsh, repetitive, alarm-like or crow-dominated clips. Silence and soft foliage remain the foundation.
