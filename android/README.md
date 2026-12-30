# Android WebView app

This directory contains the native Android wrapper for THE NEIGHBOURS. It packages the existing Vite production build as local assets and opens it in Android System WebView. No remote game hosting or network permission is required.

## App behaviour

- Landscape-only launcher activity.
- Local production assets served through AndroidX WebKit's `WebViewAssetLoader` using a local HTTPS origin, so Vite's ES modules load correctly without relying on `file://` module behaviour.
- JavaScript and DOM storage enabled for the existing game runtime and save slots; file access and mixed-content loading are disabled.
- Android system-bar and display-cutout insets are applied to the WebView container.
- Android Back dispatches Escape to the game, allowing its existing modal/menu handling to run. At the title screen, Back sends the task to the background.
- WebView timers are paused and resumed with the Activity lifecycle.

## Build an installable debug APK

The **Android debug APK** GitHub Actions workflow builds the web game, stages its production files under `app/src/main/assets/www`, assembles the Android app and uploads `app-debug.apk` as the `the-neighbours-android-debug` artifact.

1. Open the Android debug APK workflow run for the branch or pull request.
2. Download the `the-neighbours-android-debug` artifact and extract the ZIP.
3. Install the APK on an Android device with:
   ```sh
   adb install -r app-debug.apk
   ```

The debug application ID is `com.theneighbours.remaster.debug`. It is a development/test build, not a signed release package.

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
gradle --no-daemon :app:assembleDebug
```

The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Delivery boundary

A successful CI build proves that the debug APK can be assembled. It does **not** prove installation, touch behaviour, orientation, safe-area layout, offline cold start, lifecycle handling or save persistence on a real device. Complete the checklist in [WEBVIEW-SMOKE-TEST.md](WEBVIEW-SMOKE-TEST.md) against the exact APK before calling Android delivery accepted.

No release signing credentials, Play Store publishing or production release configuration are included in this task.
