# CABIN: Saluki Edition changelog

Versions are `SE vMAJOR.MINOR.PATCH`, tagged `se-vX.Y.Z`. Before 1.0, `0.0.x` is an untested candidate and `0.x.0` is a batch that passed its checks. `CHANGELOG.md` is upstream CABIN's.

## [0.1.0] (2026-12-03): Batch 0 passed

Release of candidate 0.0.2, unchanged. Its contents are listed under 0.0.2 and 0.0.1 below.

## [0.0.2] (unreleased): Batch 0, the baseline

Safety and performance bumps. No gameplay changes.

- **Added:** Neruina 3.3.5 (catches ticking-entity crashes instead of losing the world), spark 1.10.53 (profiler).
- **Updated:** Lithostitched 1.4.11 → 1.4.12 (fixes save corruption with surface-rule injections), KubeJS 2001.6.5 build.16 → build.26 and KubeJS Thermal build.2 → build.5 (needed by Rock & Stone), ModernFix 5.26.2 → 5.28.9, Entity Culling 1.9.5 → 1.12.2, ImmediatelyFast 1.5.3 → 1.5.5.
- **Removed:** Simple Discord Rich Presence. Cloth Config, its only dependant, stays.
- **Pinned:** Architectury API (KubeJS, FTB Quests and FTB Chunks need it).

## [0.0.1] (unreleased)

Based on CABIN 2.1.7. No gameplay changes yet.

- Pack renamed and versioned for SE.
- Pakku 1.5.0 committed and used everywhere; the lock file is on version 2.
- 50 projects pinned (`update_strategy: NONE`): CABIN's world-gen mods and their libraries, KubeJS and its add-ons, Create, Ad Astra and the storage mods.
- SE's own build workflow: lock diff on pull requests, a release on `se-v*` tags with the CurseForge zip only. The server pack is never published.
- README with the licence notice.
