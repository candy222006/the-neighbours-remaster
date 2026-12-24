# Technical Decisions

Record meaningful architecture and tooling choices here so the project does not drift.

## Confirmed

### Repository separation
The remaster lives in `candy222006/the-neighbours-remaster`. The original `candy222006/the-neighbours` repository remains untouched as a legacy reference. Useful systems and assets may be reviewed and selectively reused.

### Target platform
Android first, using a web technology stack suitable for packaging inside an Android WebView. Requirements: portrait-friendly, offline-capable, responsive and testable in a desktop browser.

### Perspective
First-person player perspective. Do not render a third-person Candy avatar.

## Pending
- Application framework and build tool.
- JavaScript versus TypeScript.
- Rendering approach for locations and character scenes.
- State management and save schema.
- Android wrapper and Gradle integration.
- Automated checks and build workflow.
- Asset formats, resolution tiers and loading strategy.

## Decision process
For each significant choice, record the problem, options considered, chosen approach and rationale, trade-offs, migration implications, date and status.