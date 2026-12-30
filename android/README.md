# Android planning build

This directory contains the native Android wrapper for THE NEIGHBOURS. It packages the existing Vite production build as local assets and opens it in Android System WebView. No remote game hosting or network permission is required.

## App behaviour

- Landscape launcher with an in-app Orientation & Layout Editor: automatic two-sided landscape, forced left/right landscape, live UI/text scaling, edge insets, navigation sizing and optional debug outlines.
- Local production assets served through AndroidX WebKit's `WebViewAssetLoader` using a local HTTPS origin, so Vite's ES modules load correctly without relying on `file://` module behaviour.
- JavaScript and DOM storage enabled for the existing game runtime and save slots; file access and mixed-content loading are disabled.
- Android system-bar and display-cutout insets are applied to the WebView container. A floating **EDIT LAYOUT** control opens the native editor without leaving the game.
- Android Back follows a layered screen stack: close the current overlay or app first, return from phone/computer apps to their device home, and only background the app from the title screen.
- Mini-game simulations pause behind native overlays and when the app loses focus. The draggable layout editor remembers its position and layout settings across restarts.

## Orientation & Layout Editor\n\nOpen **EDIT LAYOUT** from the in-game floating control. Choose auto landscape (both directions), landscape left or landscape right; adjust overall UI scale, text size, side inset and navigation sizing; and toggle diagnostic outlines. Changes preview immediately and save automatically.\n\nUse **SAVE PROFILE & SHARE FILE** to create `neighbours-layout-profile.json` and send it through Android's share sheet (for example, attach it in a ChatGPT conversation). The profile is also kept in the app's Documents folder. Use **IMPORT A SAVED PROFILE** to load a previously exported JSON profile on this or another install. The editor includes a reset control.\n\n## Build an installable planning APK

The **Android planning build** workflow builds the web game, stages its production files under `app/src/main/assets/www`, assembles the `planning` variant and uploads `app-planning.apk` as the `the-neighbours-planning-build` artifact. This is an experimental feature-planning build for hands-on evaluation, not a release candidate.

1. Open the Android planning build workflow run for the branch or pull request.
2. Download the `the-neighbours-planning-build` artifact and extract the ZIP.
3. Install the APK on an Android device with:
   ```sh
   adb install -r app-planning.apk
   ```

The planning application ID is `com.theneighbours.remaster.planning`. It installs alongside the earlier prototype so both can be compared. It uses development signing and is not a release package.

### Local build

Requirements: Node.js 22, JDK 17, Android SDK platform 35/build-tools 35.0.0, and Gradle 8.13.

From the repository root:

```sh
npm install
npm run lint:story-graph
npm test
npm run build
mkdir -p app/src/main/assets/www
cp -R dist/. app/src/main/assets/www/
gradle --no-daemon :app:assemblePlanning
```

The APK is written to `app/build/outputs/apk/planning/app-planning.apk`.

## Delivery boundary

A successful CI build proves that the planning APK can be assembled. It does **not** prove installation, touch behaviour, orientation, safe-area layout, offline cold start, lifecycle handling or save persistence on a real device. Complete the checklist in [WEBVIEW-SMOKE-TEST.md](WEBVIEW-SMOKE-TEST.md) against the exact APK before calling Android delivery accepted.

No release signing credentials, Play Store publishing or production release configuration are included in this task.
