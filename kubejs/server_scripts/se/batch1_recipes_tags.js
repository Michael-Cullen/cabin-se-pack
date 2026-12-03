// SE Batch 1: the recipe and tag fixes that must ship with the TFMG and Rock & Stone jars,
// so neither jar opens a shortcut before its own batch (vault: Testing/playtest-plan.md, Batch 1).

ServerEvents.recipes(event => {
    // Rock & Stone's Miner Bearing: the default day-one recipe never ships. Its Steel Machine
    // recipe comes in Batch 3, where kubejs:steel_machine is registered.
    event.remove({ id: "create_rns:miner_bearing" })

    // Thermal's crude refinery takes #forge:crude_oil, which TFMG's crude carries (energy §5.2).
    event.remove({ id: "thermal:machines/refinery/refinery_crude_oil" })
})

ServerEvents.tags("fluid", event => {
    // Ad Astra's fuel tag pulls in #forge:fuel and #forge:diesel, which TFMG fills, so any TFMG fuel
    // would launch a rocket and skip Chapter 5's fuel chain (energy §5.2). Only CABIN's own fuel stays.
    event.removeAll("ad_astra:fuel")
    event.add("ad_astra:fuel", "ad_astra:fuel")
})
