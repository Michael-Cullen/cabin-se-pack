# CABIN: Saluki Edition

A private fork of [CABIN](https://github.com/ThePansmith/CABIN) (Create: Above and Beyond In Newer) by Pansmith, for one long-lived shared world on a private server. Forge 1.20.1, Create 6.0.8.

**This is not CABIN, and it isn't supported by its authors.** Please report CABIN's own bugs upstream only if they also happen in CABIN itself.

## Licence and distribution

CABIN's code and assets are All Rights Reserved by their authors ([LICENSE.md](LICENSE.md)). This fork exists on GitHub under GitHub's terms for forks; it is **not** published on CurseForge, Modrinth or anywhere else. Releases here carry only the pack manifest and overrides. No mod jars are redistributed: the launcher downloads each mod from its own source, and a server pack is never attached to a release.

## Installing (players of our server)

The pack is built with [Pakku](https://github.com/juraj-hrivnak/pakku) 1.5.0 (`pakku.jar` in this repo).

1. In Prism Launcher, create a Forge 1.20.1 instance.
2. Put `pakku.jar` in the instance's `minecraft` folder, and run `java -jar pakku.jar remote https://github.com/Michael-Cullen/cabin-se-pack.git` there once.
3. Set the instance's pre-launch command to `java -jar pakku.jar remote update`, so every launch picks up the current version.

## Credits

- **CABIN** by Pansmith and its contributors: everything this pack is built on.
- **Create: Above and Beyond** by simibubi.
- Acey (CABIN's mascot) by [Mutso](https://bsky.app/profile/did:plc:pgazjc76vpn6mr7rldk56ugq).
