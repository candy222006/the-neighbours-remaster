# Technical Decisions

Record meaningful architecture and tooling choices here so the project does not drift.

## Confirmed

### Independent implementation
THE NEIGHBOURS REMASTER is a standalone project. Its code, story implementation, systems, art direction and assets are created specifically for this repository. No existing project implementation or assets are carried into it.

### Target platform
Android first, using a web technology stack suitable for packaging inside an Android WebView. Requirements: portrait-friendly, offline-capable, responsive and testable in a desktop browser.

### Perspective
First-person player perspective. Do not render a third-person Candy avatar.

## Pending
- Application framework and build tool.
- JavaScript versus TypeScript.
- 2D, 2.5D or 3D rendering approach.
- State management and save schema.
- Android wrapper and Gradle integration.
- Automated checks and build workflow.
- Asset formats, resolution tiers and loading strategy.

## Decision process
For each significant choice, record the problem, options considered, chosen approach and rationale, trade-offs, migration implications, date and status.
