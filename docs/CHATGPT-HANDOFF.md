# Current handoff — 30 December 2026

## Active task
Prepare the first installable Android WebView debug app on `mira/android-webview-installable-app-2026-12-30`.

## Exact repository state
- Base `main`: `973dd4ccb005f84ddb4eb9048e0f192420af852a`.
- Draft PR #414: https://github.com/candy222006/the-neighbours-remaster/pull/414
- Current branch head is recorded by PR #414; do not merge this PR.

## Implemented
- Native Android Gradle app module: Android 35, Java 17, min SDK 23, landscape-only launcher Activity.
- WebViewAssetLoader serves the Vite production build from bundled local assets; JavaScript/DOM storage preserve the existing game runtime and local save slots.
- Android Back forwards Escape to existing game handling; system-bar/display-cutout insets and Activity pause/resume handling are included.
- Android debug APK workflow runs story lint, tests and web build, stages `dist/`, assembles `app-debug.apk` and uploads a 14-day artifact.
- `android/README.md` documents build/install steps and the device acceptance boundary.

## Verification
- Android workflow for PR #414: pending/not yet observed at this handoff update.
- No APK assembly, emulator install or physical-device smoke test is claimed until CI/device evidence is available.
- No release signing, Play Store publishing, story/dialogue, artwork or save-schema changes.

## Boundaries and next action
- PR #414 is draft/open/unmerged by explicit user instruction. Keep all changes off `main`.
- Chapter One #371 and Chapter Two #283 remain separate and untouched.
- Once exact-head CI completes, inspect its result and correct any build failures; then report the artifact location and remaining device-only smoke tests.
