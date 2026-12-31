# Android WebView smoke-test checklist
**Status: prepared, not executed.** The native landscape WebView wrapper and debug APK workflow are part of the repository. A successful CI artifact proves that the APK assembled; it does not prove installation, rendering or lifecycle behaviour on a physical device.

## Test identity
Record before testing:
- Repository commit SHA and APK version/build number.
- Device or emulator model.
- Android version and Android System WebView / Chrome version.
- Screen resolution, density and orientation.
- Tester, date, pass/fail, issue links and evidence paths.

## Required smoke tests
| Area | Procedure | Pass condition |
|---|---|---|
| Install / launch | Install a clean build and launch from the Android launcher. | App opens without a blank screen, crash or browser chrome. |
| Landscape lock | Rotate the device and relaunch. | Game remains landscape; layout does not rotate into portrait or clip critical controls. |
| Safe areas | Check devices/emulators with cut-outs and gesture navigation. | Top/bottom controls and modal actions remain clear of system insets. |
| WebView rendering | Open title screen, story dialogue, choices, map, phone, computer and modal panels. | Text, images, scroll areas and touch targets render without clipping or missing assets. |
| Touch input | Tap all major controls; test repeated taps and modal close areas. | One action per tap; no accidental double purchase, duplicate choice or stuck overlay. |
| System Back | Press Android Back with a modal open, then on gameplay, then at the title screen. | Back closes the topmost modal first; gameplay does not silently reset or exit unexpectedly. |
| Offline cold start | Disable network, force-stop, then relaunch. | Local game and assets load without network access. |
| Pause / resume | Background the app during dialogue and free-roam; return after a short pause. | State remains coherent; no duplicated time advancement or lost active save. |
| Save slots | Create, overwrite, load and switch among all five slots. | Each slot restores its own story/world/relationship state without cross-slot leakage. |
| Save migration | Load representative legacy saves from each supported prior schema. | Migration succeeds without overwriting current saves or losing retained flags. |
| Storage failure | Simulate unavailable/near-full storage where practical. | Save failure is surfaced; the game does not claim a successful save. |
| Repeated launch | Force-stop and relaunch after saving in story and free-roam modes. | Correct slot and latest committed state are restored. |

## Release gate
- [ ] Every row above has a recorded result.
- [ ] All critical/high-severity defects are fixed and retested.
- [ ] Save-slot and migration tests pass on the exact APK build.
- [ ] No browser-only result is substituted for Android WebView evidence.
- [ ] APK SHA/build identity matches the tested commit.
- [ ] Device/emulator evidence is attached to the release PR.

A successful GitHub Actions APK build is not an Android smoke test. Do not mark Android delivery complete until an APK is installed and the checklist passes on an Android emulator or physical device.
