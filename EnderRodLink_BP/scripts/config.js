// Configuration for the ender pearl -> custom rod conversion.
// Each entry is one custom rod stack granted per ender pearl used.

export const CONVERSION = {
  // Item consumed by one conversion use
  pearlTypeId: "minecraft:ender_pearl",

  // Custom rod types and quantities granted per ender pearl.
  // typeId can be any item; here custom rod types use the "enderrod" namespace.
  // displayName shows up in the item's lore so each rod type is visible.
  rodsPerPearl: [
    {
      typeId: "enderrod:wooden_fishing_rod",
      quantity: 1,
      displayName: "Wooden Fishing Rod"
    },
    {
      typeId: "enderrod:iron_fishing_rod",
      quantity: 1,
      displayName: "Iron Fishing Rod"
    },
    {
      typeId: "enderrod:golden_fishing_rod",
      quantity: 2,
      displayName: "Golden Fishing Rod"
    }
  ],

  // Lore prefix used to record the origin rod link
  linkLorePrefix: "Caught by: "
};
