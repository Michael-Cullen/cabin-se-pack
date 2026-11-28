# CABIN: Saluki Edition changelog

Versions are `SE vMAJOR.MINOR.PATCH`, tagged `se-vX.Y.Z`. Before 1.0, `0.0.x` is an untested candidate and `0.x.0` is a batch that passed its checks. `CHANGELOG.md` is upstream CABIN's.

## [0.0.1] (unreleased)

Based on CABIN 2.1.7. No gameplay changes yet.

- Pack renamed and versioned for SE.
- Pakku 1.5.0 committed and used everywhere; the lock file is on version 2.
- 50 projects pinned (`update_strategy: NONE`): CABIN's world-gen mods and their libraries, KubeJS and its add-ons, Create, Ad Astra and the storage mods.
- SE's own build workflow: lock diff on pull requests, a release on `se-v*` tags with the CurseForge zip only. The server pack is never published.
- README with the licence notice.
