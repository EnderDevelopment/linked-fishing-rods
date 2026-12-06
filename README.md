# Ender Rod Link (Minecraft Bedrock Fishing Rod Add-on)

Ender Rod Link is a Minecraft Bedrock Edition behavior pack add-on built on the Script API that converts ender pearls into custom, linked fishing rods. While holding a fishing rod, using an ender pearl consumes the pearl and grants you custom fishing rod types in configured quantities, with lore that records which fishing rod "caught" them. Renaming the origin rod on an anvil records that name in the link, so each custom rod is tied to the specific rod used during the conversion. Rod types, quantities, and display names are fully configurable in a single config file.

## Install
1. Copy the `EnderRodLink_BP` folder into your world's `behavior_packs` folder, or import the pack as a `.mcaddon` file on a device running Minecraft Bedrock Edition (minimum version 1.26.40).
2. Open your world settings and activate the "Ender Rod Link" behavior pack for the world.
3. The world must allow behavior packs. Cheats and experimental toggles are not required.

## Use
1. Craft or obtain a vanilla fishing rod. Optionally rename it on an anvil (for example "Stasis Rod") so its name appears in the link lore.
2. Hold the fishing rod in your main hand.
3. Use (right-click / long-press) an ender pearl. The pearl is consumed and you receive the configured custom rods, each with lore such as `Caught by: Stasis Rod` and `Type: Golden Fishing Rod`.
4. Make sure you have enough free inventory slots before using the pearl; if there is not enough space, nothing is consumed and you get a message.
5. To change which rods are granted and how many, edit `scripts/config.js` (`rodsPerPearl` list: `typeId`, `quantity`, `displayName`) and adjust the `linkLorePrefix` if desired.

## Notes
- This is a Bedrock add-on, not a Java data pack; it will not load in Java Edition.
- The custom rod identifiers (`enderrod:wooden_fishing_rod`, `enderrod:iron_fishing_rod`, `enderrod:golden_fishing_rod`) are used as item types. For these items to exist in-game, corresponding custom items must be defined; the conversion and linking logic is fully implemented in `scripts/main.js`.
- Verified by static build checks only; in-game behavior was not tested.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/2d22d98e-6057-492c-827e-8c8b4158ac3e?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=2d22d98e-6057-492c-827e-8c8b4158ac3e
