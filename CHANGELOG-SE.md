# CABIN: Saluki Edition changelog

Versions are `SE vMAJOR.MINOR.PATCH`, tagged `se-vX.Y.Z`. Before 1.0, `0.0.x` is an untested candidate and `0.x.0` is a batch that passed its checks. `CHANGELOG.md` is upstream CABIN's.

## [0.2.0] (2026-12-03): Batch 1 passed

Release of candidate 0.0.4, unchanged: Batch 1 (0.0.3) and the biome pass (0.0.4). Tested in a new world on 2026-12-02. World generation changed, so it needs a new world.

- **Known issue:** spruce trees are sometimes cut off flat at a biome border. The fix comes before the world-gen freeze.

## [0.1.0] (2026-12-03): Batch 0 passed

Release of candidate 0.0.2, unchanged. Its contents are listed under 0.0.2 and 0.0.1 below.

## [0.0.4] (unreleased): biome pass

World generation (biomes only). Needs a new world: existing chunks keep their old biomes.

- **Added:** Geophilic 3.7 (reworks 29 vanilla biomes in place, birch and dark forest among them), Pufferfish's Biome Dither 1.0.0 (ground cover frays across biome borders). Both pinned.
- **Configs:** `config/biomesoplenty/biome_toggles.json` (wasteland and ominous woods off: they fall back to desert, mangrove swamp, river and stony shore, and to coniferous forest), `config/terrablender.toml` (`overworld_region_size` 5 → 6).
- Builds on 0.0.3 with the YUNG's mineshaft redstone fix.

## [0.0.3] (unreleased): Batch 1, the land

World generation. Needs a new world.

- **Added:** Tectonic 3.0.17 (terrain), Streams Reflowing 2.17.5 (flowing rivers), Create: The Factory Must Grow 1.0.2f (world-gen side only: its recipes come in Batch 3), Create: Rock & Stone 1.3.1 (ore deposits; the miner comes in Batch 3). All four pinned.
- **Configs:** `config/tectonic.json` (biome scales 0.125, erosion 0.2, vertical scale 1.5, height up to Y 640), `config/streamsreflowing.properties` (terrain accuracy HIGH, watersheds 1,536 blocks, no river-biome strips), `config/tfmg-common.toml` (infinite oil deposits).
- **World gen** (`kubejs/server_scripts/se/worldgen.js`): Thermal's oil sand and niter ore off; TFMG's ores and striated layers off; TFMG oil only in oceans, badlands and deserts; Ad Astra's overworld oil wells off.
- **Deposits** (`kubejs/startup_scripts/se/rock_and_stone.js`): coal, iron, copper, zinc, gold, lapis, lead and nickel in the overworld; cobalt, gold and quartz in the Nether. Silver, redstone and tin off.
- **Shortcuts closed with the jars** (`kubejs/server_scripts/se/batch1_recipes_tags.js`): the Miner Bearing's day-one recipe, Thermal's crude-oil refinery recipe, and every fuel but CABIN's own in `ad_astra:fuel`.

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
