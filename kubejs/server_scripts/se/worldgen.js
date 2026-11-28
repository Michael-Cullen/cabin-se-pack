// SE world gen, Batch 1 (vault: Design/tracks/worldgen.md, design directions).
// Everything here is frozen with the world: changing it after the world-gen freeze is world-risk.
// Uses CABIN's removeFeature() from _helper.js, which replaces a configured feature with a no-op.

ServerEvents.lowPriorityData(event => {
    // Ore trims (2026-11-24): oil is TFMG only; players make niter from sandstone.
    // Thermal's sulfur ore stays (2026-11-28).
    removeFeature(event, "thermal:oil_sand")
    removeFeature(event, "thermal:niter_ore")

    // TFMG's ores and striated layers (2026-11-23): lead and nickel come from Thermal;
    // lithium and bauxite only feed parts SE cuts.
    removeFeature(event, "tfmg:lead_ore")
    removeFeature(event, "tfmg:nickel_ore")
    removeFeature(event, "tfmg:lithium_ore")
    removeFeature(event, "tfmg:tfmg_striated_ores_overworld")
    removeFeature(event, "tfmg:tfmg_striated_ores_nether")

    // TFMG oil deposits (2026-11-23, 28): TFMG's own rate (1 in 4 chunks, Y -64), but only in
    // oceans, badlands and deserts. A 1.20.1 biome modifier can't list several tags, so they go in
    // one tag. TFMG's surface oil wells (desert only, about 1 in 750 chunks) stay as shipped.
    event.addJson("cabin:tags/worldgen/biome/has_oil", {
        "replace": false,
        "values": ["#minecraft:is_ocean", "#minecraft:is_badlands", "#forge:is_desert"]
    })
    event.addJson("tfmg:forge/biome_modifier/oil_deposit", {
        "type": "forge:add_features",
        "biomes": "#cabin:has_oil",
        "features": "tfmg:oil_deposit",
        "step": "underground_ores"
    })

    // Ad Astra's overworld oil well is a structure, so removeFeature can't reach it.
    // Emptying its biome tag stops it placing anywhere.
    event.addJson("ad_astra:tags/worldgen/biome/has_structure/oil_well", {
        "replace": true,
        "values": []
    })
})
