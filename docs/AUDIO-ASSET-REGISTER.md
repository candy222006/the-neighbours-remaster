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

These are research candidates only. None has been downloaded, auditioned, edited or approved for runtime use. The selection brief is peaceful and nature-led: no horns, traffic, engines, scooters, cars or road-noise recordings.

| Candidate | Intended use | Licence evidence | Review still required |
|---|---|---|---|
| [Jungle Morning - Peacock](https://freesound.org/people/kajoo/sounds/507152/) by kajoo | Peacock in a morning jungle-cottage soundscape recorded in Chikmagalur, Karnataka. 2:03.888, stereo WAV, 44.1 kHz, 16-bit, 20.8 MB. | CC0. | Best regional peacock-context candidate. Must audition for loudness, other animals/background and loop points; do not assume every call is soft. |
| [Bird, Peacock Call](https://freesound.org/people/Kinoton/sounds/688203/) by Kinoton | Isolated male Indian peafowl call, denoised/EQ/reverb. 5.854 seconds, stereo WAV, 44.1 kHz, 24-bit, 1.5 MB. | CC0. | Clean isolated call candidate; use rarely and at a distance, not as a repeated alarm. Audition the tone before approval. |
| [Morning Birds in a Quiet Urban Garden](https://freesound.org/people/WhisperingEarth/sounds/798842/) by WhisperingEarth | Short sweet-sounding bird-song bed candidate. 40.298 seconds, stereo MP3, 48 kHz, 320 kbps, 1.5 MB. Recorded in Ukraine. | CC0. | Generic songbird-layer reference only; not geographically local. Audition to ensure it is gentle and not dominated by harsh calls. |
| [Birds singing, Dawn chorus](https://freesound.org/people/SamsterBirdies/sounds/578523/) by SamsterBirdies | Longer layered dawn chorus candidate. 4:01 FLAC, 48 kHz stereo, 23.2 MB. Recorded in Washington, USA. | CC0 (creator states almost all uploads are CC0; confirm the individual page licence before use). | Generic layered birdsong reference; geographically non-local. Human audition and trimming required. |
| [River side ambience in India, water flowing, birds, breeze](https://freesound.org/people/seventhsamurai/sounds/332419/) by seventhsamurai | Candidate river/stream bed: steady Chalakudy River flow with birds, recorded in Aluva, Kerala. 1:57, stereo WAV, 48 kHz, 32-bit, 43 MB. | Freesound page identifies the recording as CC0. | Large source; audition for water loudness, bird character and any unwanted background. Trim/compress/re-encode for Android if selected. The recording is from Kerala, not the fictional town. |
| [Lakeshore Birds](https://freesound.org/people/pwerrell/sounds/368807/) by pwerrell | Candidate quiet lakeside birds/water texture. 36.65 seconds, mono MP3, 48 kHz, 574 KB. | Freesound page identifies the recording as CC0. | Small, practical file; audition for species/ambience fit and loop seam. |
| [Forest Sounds Stereo.wav](https://freesound.org/people/deadmanswill/sounds/568214/) by deadmanswill | Candidate Western Ghats forest/bird bed recorded in the Nilgiris. 36.5 seconds, stereo WAV, 48 kHz, 16-bit, 6.7 MB. | Freesound page identifies the recording as CC BY 4.0. Required credit: "Forest Sounds Stereo.wav" by deadmanswill — Freesound — CC BY 4.0. | Creator notes one close fly buzz. Audition and decide whether it can be retained or cleanly edited without damaging ambience; include exact credit if used. |
| [Gentle Rain on leaves, babbling stream & Birds (Loopable)](https://freesound.org/people/thinkingfish/sounds/693699/) by thinkingfish | Candidate gentle rain/stream/birds layer; creator says the recording loops cleanly. Recorded in a garden in New York. 6:54, stereo WAV, 48 kHz, 16-bit, 76 MB. | Freesound page identifies the recording as CC0. | Large source and not locally recorded. Audition for a calm balance, trim/compress and use only if it fits the fictional town's weather and scene. |
| [Light rain](https://freesound.org/people/jankooiker/sounds/237935/) by jankooiker | Possible soft exterior rain layer for a small-town evening. | Freesound page identifies the recording as CC0. | Must audition, check noise/loop seam and ensure it is not too busy or geographically incongruous. |
| [Old Noisy Ceiling Fan + RoomTone](https://freesound.org/people/seventhsamurai/sounds/327449/) by seventhsamurai | Possible living-room fan texture. The creator notes that the middle section can be looped; the recording also includes the fan switching on/off and room-tone hiss. | Freesound page identifies the recording as CC0. | Must audition the middle loop for tonal fatigue, hiss, low-frequency rumble and fit with the grandparents' fan description; trim out switch-on/off if used. |
| [Early morning Interior room tone + exterior natural ambience](https://freesound.org/people/seventhsamurai/sounds/644990/) by seventhsamurai | Possible quiet indoor bed with post-rain crickets/frogs heard from outside; recorded in Heggadadevankote, Karnataka. | Freesound page identifies the recording as CC0. | Must audition for geographic fit, insect density and loop seam. Use only if the game scene's weather/time makes those sounds plausible. |
| [Ceiling Fan in silent room](https://freesound.org/people/Valerie-Vivegnis/sounds/803447/) by Valerie-Vivegnis | Possible dedicated fan layer; 30.7 seconds, stereo M4A, 48 kHz. | Freesound page identifies the recording as CC0. | Must audition for hum/rattle and loop seam; M4A compatibility and conversion need verification before bundling. |
| [Kenney UI Audio](https://kenney.nl/assets/ui-audio) | Candidate source for restrained menu, confirm/back and toggle effects. Use sparingly and select individual files rather than importing the whole pack. | Official Kenney page lists Creative Commons CC0 and 50 audio files. | Download and audition individual files; select only cues that fit the game's understated interface. Record exact filenames and hashes before integration. |

A CC0 label is a permission check, not an artistic approval. Candidate URLs must not be treated as shipped assets.

**Rejected for this project:** both Bangalore residential recordings and the Mumbai room-tone recording have been removed from the shortlist. Their passing-vehicle/urban context does not match the requested peaceful natural soundscape. Do not reintroduce them.

## Attribution text for game credits

To be populated only after specific assets requiring attribution are approved.


| [foleykit procedural sounds](https://github.com/rudqlsdla/foleykit) | Possible restrained UI taps/toggles and synthetic ambience prototypes. | Source code MIT; rendered audio dedicated under CC0 1.0 Universal. Exact output terms are documented in [LICENSE-SOUNDS.md](https://github.com/rudqlsdla/foleykit/blob/main/LICENSE-SOUNDS.md). | Human audition required. These are synthesized impressions, not recordings; in particular, generated birds/insects are generic and must not be presented as locally accurate field recordings. Render selected IDs/seeds offline only after approval; no runtime Python dependency.

## Procedural runtime prototype (not a recorded asset)

The first ambience sketch is implemented as TypeScript/Web Audio synthesis in `src/audio/procedural-ambience.ts`; it creates no third-party audio file and introduces no runtime dependency. It covers the grandparents' indoor rooms, veranda and the residential lane. The fan/room-tone, gentle leaf/breeze textures and bird chirps are synthetic impressions, not field recordings or geographically authenticated sound. They are controlled by the existing master and ambience levels and are gesture-gated/offline. This is a prototype implementation record, not an entry in the approved external asset list. No third-party recording has been approved or bundled.


## Code review note — 27 December 2026

The first exact-head CI run for the procedural prototype passed. A follow-up review found and fixed an ordering bug that prevented scheduled bird chirps from starting before a scene became active. The scheduler now arms the first timeout before activation and checks the active graph when the timeout fires. Completed one-shot chirp nodes are disconnected/released, and each scene keeps only one pending chirp timer. A follow-up CI run is queued for the fix. This remains a synthetic prototype; the new recordings above are candidate-only and have not been listened to or bundled.
