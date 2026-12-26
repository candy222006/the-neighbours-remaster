# THE NEIGHBOURS — Peaceful Bird Palette

**Status:** Research and audition shortlist only. No recording in this document is approved, downloaded, processed or bundled.
**Owner direction:** Sweet, peaceful birdsong and occasional peacock calls. No horns, traffic, engines, scooters, cars or road-noise beds. Do not use Bengaluru recordings.

## Artistic target

The neighbourhood should feel green, calm and gently alive. Birds are individual natural voices with space between them, not a loud continuous chorus. Keep foliage and quiet air underneath. Avoid harsh alarm calls, crow-dominated beds, repeated identical chirps and dense jungle-wall ambience.

- **Grandparents' veranda / garden:** a small number of sweet songbird phrases, soft leaves and air. A peacock may call very distantly and only occasionally if the scene supports it.
- **Neighbourhood lane:** sparse garden birds and leaves; keep it quieter than the green path.
- **Green path / wooded edge:** more variety and a wider stereo field, with songbirds and subtle insects only when the time/weather supports them.
- **Pond / lakeside:** gentle water and occasional birds; avoid a permanent loud waterfowl chorus.
- **Dawn:** richest songbird activity, still restrained.
- **Afternoon:** fewer calls and longer gaps.
- **Evening / night:** reduce songbird activity; use only regionally plausible dusk or nocturnal calls.

## Species palette

Prioritise regionally plausible species and musical character rather than forcing every species into every scene:

- Red-whiskered bulbul — melodic, varied phrases; a strong signature garden voice.
- Common tailorbird — delicate, higher-pitched short calls; use sparingly so it does not become repetitive.
- Oriental magpie-robin — clear, varied song; suitable as an occasional foreground singer.
- Purple sunbird and other small garden songbirds — light, delicate background details.
- Asian koel — recognisable, but use seasonally and at a distance; it can become repetitive.
- Indian peafowl — rare distant accent, never a constant loop. The male's territorial call is naturally loud and trumpet-like, so it should be carefully selected, softened and spaced. Do not turn it into a cute chirp or misrepresent its real call.

## Candidate recordings

All are **candidate-only**. Check the individual source page and licence again before downloading or shipping. Human audition is mandatory: listen for harshness, unwanted background sounds, clipping, loop seams and whether the recording suits the intended distance.

| Candidate | Location / content | Licence | Notes |
|---|---|---|---|
| [Jungle Morning — Peacock](https://freesound.org/people/kajoo/sounds/507152/) | Chikmagalur, Karnataka; morning jungle-cottage ambience, 2:03.888, stereo WAV, 44.1 kHz / 16-bit, 20.8 MB. | CC0 | Best regional peafowl-context candidate. Audition for call loudness and any other animal/background sounds. |
| [Bird, Peacock Call](https://freesound.org/people/Kinoton/sounds/688203/) | Isolated male Indian peafowl call, 5.854 s, stereo WAV, 44.1 kHz / 24-bit, 1.5 MB. | CC0 | Useful isolated accent candidate. It is processed with denoising, EQ and reverb; audition before deciding whether it sounds natural. |
| [Red-whiskered bulbul](https://freesound.org/people/genghisattenborough/sounds/27869/) | Bulbul singing at dawn near Munnar, Kerala; 1:05.754, stereo WAV, 44.1 kHz / 16-bit, 11.1 MB. | CC BY 4.0 | Regionally relevant and described as a dawn song. Attribution required; audition and verify the individual page's current terms. |
| [Common Tailorbird and Red-whiskered Bulbul calling](https://freesound.org/people/psubhashish/sounds/513872/) | Bengaluru recording; 1:21.565, stereo WAV, 44.1 kHz / 16-bit, 13.8 MB. | CC BY 4.0 | **Do not use.** Listed only as a species/reference lead; excluded because the user explicitly ruled out Bengaluru recordings. |
| [Magpie Robin Singing](https://soundspool.com/sounds/magpie-robin-singing) | Oriental magpie-robin morning song; SoundSpool mirror reports 2:50 WAV, mono 16 kHz. | Reported CC0 | SoundSpool mirror links to the original Freesound upload and reports CC0. Verify the original asset URL and individual licence before any use. |
| [Indian Peafowl — several calls](https://freesound.org/people/TheKingOfGeeks360/sounds/849987/) | Several peafowl squawks, 4.919 s, stereo WAV, 48 kHz / 16-bit, 922.5 KB. | CC0 | Newer candidate; likely stronger/louder than the desired distant accent. Audition before considering. |

## Exclusions and cautions

- No Bengaluru recordings, including otherwise attractive bulbul/tailorbird clips.
- No crow-led or harsh alarm-call ambience.
- No non-commercial-only recordings for a potentially commercial game release.
- No licence inferred from a search snippet or a creator's general profile; verify the individual asset page.
- Do not ship unreviewed recordings simply because they are CC0.
- Peacock calls can be piercing. Their presence should be occasional and distant, not a constant foreground loop.

## Implementation plan

1. Audition the Chikmagalur peacock recording and the isolated peafowl call against the veranda ambience.
2. Audition the Munnar bulbul recording and find additional permissively licensed South Indian songbird recordings.
3. Choose a small number of short phrases, trim cleanly and create varied non-repetitive call scheduling.
4. Keep recorded calls as local offline assets with stable IDs, exact source/licence/attribution records, loop/one-shot notes and device-level mix checks.
5. Only after approval, replace generic synthetic chirps in the procedural prototype with the selected recordings. Until then, synthetic chirps remain clearly labelled placeholders and must not be presented as authentic species recordings.
6. Test in Android WebView with the master/ambience controls, mute, background suspension and offline launch.

## Research references

- Cornell Lab of Ornithology describes the male Indian peafowl's territorial call as a loud, repeated, trumpet-like call: https://www.allaboutbirds.org/guide/Indian_Peafowl/sounds
- Freesound individual pages are linked in the candidate table; re-check licence metadata at download time.


## Runtime timing direction — 27 December 2026

The user approved adding bird ambience even before authentic recordings can be auditioned. The procedural prototype now varies its synthetic placeholder activity by the game's world period:

- **Morning (early through late morning):** sweet, short two-note songbird-like motifs begin after a brief pause and recur at roughly 11–16 seconds, with small timing variation. Keep the overall gain gentle and retain gaps.
- **Afternoon:** occasional bird motifs roughly every 42–84 seconds.
- **Evening:** more widely spaced accents roughly every 55–120 seconds.
- **Night:** very rare soft accents, roughly every 2–4 minutes; no peafowl accent.
- **Peafowl-like accent:** a deliberately rare, lower descending three-note synthetic placeholder. It is not an authentic peacock call and must be replaced by an approved recording before the game presents it as a real species sound. It is less likely in the morning and occasional in daytime/evening.

The current runtime prototype still synthesizes tones rather than playing real field recordings. Timing is based on in-game period, not the real-world clock. A period change reschedules the next call. Do not create a continuous dense chorus or play peacock calls repeatedly.
