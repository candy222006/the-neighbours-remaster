# Android WebView wrapper
The repository includes a lightweight native Android WebView host for the Vite game.

## Development APK
The **Build Android debug APK** GitHub Actions workflow builds the web game, packages its production files as local Android assets, and assembles an installable debug APK. It runs for relevant pull requests and pushes to main, or can be started manually from Actions.

Download the **the-neighbours-debug-apk** artifact from a successful workflow run. This is a debug-signed development build, not a Play Store release or a claim of device acceptance.

## Wrapper behaviour
- Landscape-only activity orientation.
- Offline local assets served through AndroidX WebViewAssetLoader at the appassets origin.
- JavaScript and DOM storage enabled for the existing game runtime and local saves.
- File/content URL access disabled; no network permission is requested.
- System-bar insets are applied to the WebView.
- Android Back sends Escape to an active game modal/cutscene before exiting.
- WebView timers pause and resume with the Activity lifecycle.

## Build locally
From the repository root:
```bash
npm install
npm run build
gradle -p android assembleDebug
```
Requires Android SDK platform 35, JDK 17 and Gradle 8.9.

## Acceptance status
The workflow verifies compilation and packages the offline web build. It does **not** replace the manual Android WebView smoke test in WEBVIEW-SMOKE-TEST.md. Install and test the APK on the Realme P4 Pro before claiming physical-device acceptance or release readiness.
