// SE: Create: Rock & Stone deposit set (vault: Mods/create-rns.md, Design/tracks/worldgen.md 2026-11-28).
// Deposits are structures placed when chunks generate, so this set is frozen with the world.
// Listing deposits for a dimension enables only those. Lapis is off by default, so it is listed.
// Off: silver, redstone and tin (CABIN's silver comes from coins, redstone from cinnabar, tin is cut).
// Osmium, platinum, uranium, thorium and Nether wolframite stay off on their own: no matching ore in the pack.
// Deposit ids (from the 1.3.1 structure registry): create_rns:deposit_<name>, and create_rns:deposit_nether_<name> in the Nether.

StartupEvents.rnsEnableDeposits(event => {
    event.overworld()
        .deposit("create_rns:deposit_coal")
        .deposit("create_rns:deposit_iron")
        .deposit("create_rns:deposit_copper")
        .deposit("create_rns:deposit_zinc")
        .deposit("create_rns:deposit_gold")
        .deposit("create_rns:deposit_lapis")
        .deposit("create_rns:deposit_lead")
        .deposit("create_rns:deposit_nickel")

    event.nether()
        .deposit("create_rns:deposit_nether_cobalt")
        .deposit("create_rns:deposit_nether_gold")
        .deposit("create_rns:deposit_nether_quartz")
})
