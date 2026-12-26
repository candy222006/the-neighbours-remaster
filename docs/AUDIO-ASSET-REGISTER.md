# Audio Asset Register

This register is the rights and production ledger for every audio asset shipped with THE NEIGHBOURS.

**Current status:** No third-party recorded audio assets have been approved or bundled. A small procedural Web Audio ambience prototype is implemented in code; it is synthetic, not a recorded asset, and is documented separately below.

## Rules

- Every runtime file must have one stable asset ID and one entry here.
- Record the exact licence for the individual file, not merely the website's general terms.
- Include attribution text and source URL for CC BY or other attribution-required material.
- Record edits, trims, loop points and any restrictions.
- Do not ship non-commercial-only material unless the project owner explicitly approves that restriction.
- Prefer original composition/recording for signature music and distinctive location sounds.
- Runtime audio must be stored locally and remain available offline.
- Unreviewed uploads, ripped soundtrack material and assets with unclear provenance are not eligible.

## Asset record template

| Field | Required information |
|---|---|
| Asset ID | Stable semantic ID used by the manifest |
| Runtime path | Exact path under `public/audio/` |
| Description | What the listener hears |
| Category | Music, ambience, SFX or story |
| Context | Location, weather, time period or story cue |
| Format | File format, sample rate, channel count |
| Loop | One-shot or loop; loop seam/trim notes |
| Source | Original, recorded, commissioned or third-party |
| Creator | Legal/credited creator name |
| Source URL | Exact asset page or project record |
| Licence | Exact licence and version |
| Attribution | Exact text required in credits, if any |
| Modifications | Trim, edit, layering, processing |
| Review | Loudness, peak, loop seam and device test |
| Status | Proposed, reviewed, approved, rejected or retired |

## Approved assets

None yet.

## Candidate / proposed assets

These are research candidates only. None has been downloaded, auditioned, edited or approved for runtime use.

| Candidate | Intended use | Licence evidence | Review still required |
|---|---|---|---|
| [Exterior Residential Area Ambiance — Bangalore India](https://freesound.org/people/seventhsamurai/sounds/404900/) by seventhsamurai | Possible distant residential morning bed: birds, light passing vehicles and a vendor heard at a distance. Mono, 48 kHz, about 1:51. | Freesound page identifies the recording as CC0. | Download currently requires Freesound login. Must audition for town density, vendor intelligibility, clipping, loop seam and fit with the quieter fictional town before any use. |
| [Light rain](https://freesound.org/people/jankooiker/sounds/237935/) by jankooiker | Possible soft exterior rain layer for a small-town evening. | Freesound page identifies the recording as CC0. | Must audition, check noise/loop seam and ensure it is not too busy or geographically incongruous. |
| [Old Noisy Ceiling Fan + RoomTone](https://freesound.org/people/seventhsamurai/sounds/327449/) by seventhsamurai | Possible living-room fan texture. The creator notes that the middle section can be looped; the recording also includes the fan switching on/off and room-tone hiss. | Freesound page identifies the recording as CC0. | Must audition the middle loop for tonal fatigue, hiss, low-frequency rumble and fit with the grandparents' fan description; trim out switch-on/off if used. |
| [Early morning Interior room tone + exterior natural ambience](https://freesound.org/people/seventhsamurai/sounds/644990/) by seventhsamurai | Possible quiet indoor bed with post-rain crickets/frogs heard from outside; recorded in Heggadadevankote, Karnataka. | Freesound page identifies the recording as CC0. | Must audition for geographic fit, insect density and loop seam. Use only if the game scene's weather/time makes those sounds plausible. |
| [Interior Residential Area Ambiance & Room Tone — Bangalore India](https://freesound.org/people/seventhsamurai/sounds/404899/) by seventhsamurai | Possible grandparents' home interior bed: quiet empty-apartment room tone with distant birds and light passing vehicles. 1:59, mono, 48 kHz, 16-bit, 10.9 MB. | Freesound page identifies the recording as CC0. | Must audition for indoor perspective, background traffic level, voice/noise contamination and loop seam. This is a useful setting match, not yet an approved asset. |
| [Calm Room Tone — India](https://freesound.org/people/om.satalkar/sounds/739159/) by om.satalkar | Alternate interior bed recorded in Mumbai; 10:23, stereo, 48 kHz, 24-bit, 171.3 MB. Community comments mention fan noise. | Freesound page identifies the recording as CC0. | Very large source; audition and trim only if it offers a more natural room perspective than the Bangalore recording. Confirm no prominent events before looping. |
| [Ceiling Fan in silent room](https://freesound.org/people/Valerie-Vivegnis/sounds/803447/) by Valerie-Vivegnis | Possible dedicated fan layer; 30.7 seconds, stereo M4A, 48 kHz. | Freesound page identifies the recording as CC0. | Must audition for hum/rattle and loop seam; M4A compatibility and conversion need verification before bundling. |
| [Kenney UI Audio](https://kenney.nl/assets/ui-audio) | Candidate source for restrained menu, confirm/back and toggle effects. Use sparingly and select individual files rather than importing the whole pack. | Official Kenney page lists Creative Commons CC0 and 50 audio files. | Download and audition individual files; select only cues that fit the game's understated interface. Record exact filenames and hashes before integration. |

A CC0 label is a permission check, not an artistic approval. Candidate URLs must not be treated as shipped assets.

## Attribution text for game credits

To be populated only after specific assets requiring attribution are approved.


| [foleykit procedural sounds](https://github.com/rudqlsdla/foleykit) | Possible restrained UI taps/toggles and synthetic ambience prototypes. | Source code MIT; rendered audio dedicated under CC0 1.0 Universal. Exact output terms are documented in [LICENSE-SOUNDS.md](https://github.com/rudqlsdla/foleykit/blob/main/LICENSE-SOUNDS.md). | Human audition required. These are synthesized impressions, not recordings; in particular, generated birds/insects are generic and must not be presented as locally accurate field recordings. Render selected IDs/seeds offline only after approval; no runtime Python dependency.

## Procedural runtime prototype (not a recorded asset)

The first ambience sketch is implemented as TypeScript/Web Audio synthesis in `src/audio/procedural-ambience.ts`; it creates no third-party audio file and introduces no runtime dependency. It covers the grandparents' indoor rooms, veranda and the residential lane. The fan/room-tone, distant-road/leaf textures and bird chirps are synthetic impressions, not field recordings or geographically authenticated sound. They are controlled by the existing master and ambience levels and are gesture-gated/offline. This is a prototype implementation record, not an entry in the approved external asset list. No third-party recording has been approved or bundled.


## Code review note — 27 December 2026

The first exact-head CI run for the procedural prototype passed. A follow-up review found and fixed an ordering bug that prevented scheduled bird chirps from starting before a scene became active. The scheduler now arms the first timeout before activation and checks the active graph when the timeout fires. Completed one-shot chirp nodes are disconnected/released, and each scene keeps only one pending chirp timer. A follow-up CI run is queued for the fix. This remains a synthetic prototype; the new recordings above are candidate-only and have not been listened to or bundled.
