# Android

Android packaging will be integrated after the browser-based game foundation is stable.

Target: a lightweight Android WebView wrapper with offline local assets, **landscape-only screen orientation**, predictable back-button behaviour, safe-area handling and reliable save persistence.

The game is landscape-first. When the native Android project is introduced, configure the main activity for landscape orientation (and ensure configuration changes do not silently rotate the game into portrait). Verify the lock on a physical device before calling Android orientation complete.

The APK build workflow will be documented and verified separately. A workflow file existing in the repository does not count as a verified build until a successful build artifact has been installed and tested on a device.

## Smoke testing

The required Android WebView acceptance checklist is maintained in [`WEBVIEW-SMOKE-TEST.md`](WEBVIEW-SMOKE-TEST.md). It is a prepared gate only; no Android wrapper, APK install or device test is currently claimed.
