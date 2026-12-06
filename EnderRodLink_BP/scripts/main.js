import { world, system, ItemStack } from "@minecraft/server";
import { CONVERSION } from "./config.js";

// The plain vanilla fishing rod used to "catch" the custom rods.
const ORIGIN_ROD = "minecraft:fishing_rod";

function getHeldItem(player) {
  const equipment = player.getComponent("minecraft:equippable");
  if (!equipment) return undefined;
  return equipment.getEquipment("Mainhand");
}

function setHeldItem(player, itemStack) {
  const equipment = player.getComponent("minecraft:equippable");
  if (!equipment) return;
  equipment.setEquipment("Mainhand", itemStack);
}

function consumeOnePearl(player) {
  const inventory = player.getComponent("minecraft:inventory");
  if (!inventory) return false;
  const container = inventory.container;
  for (let i = 0; i < container.size; i++) {
    const slot = container.getItem(i);
    if (slot && slot.typeId === CONVERSION.pearlTypeId) {
      if (slot.amount > 1) {
        slot.amount -= 1;
        container.setItem(i, slot);
      } else {
        container.setItem(i, undefined);
      }
      return true;
    }
  }
  return false;
}

function buildLinkedRods(originRodName) {
  // Build all custom rod stacks in one pass; the player must have room for them.
  const stacks = [];
  for (const rod of CONVERSION.rodsPerPearl) {
    const stack = new ItemStack(rod.typeId, rod.quantity);
    const lore = [
      `${CONVERSION.linkLorePrefix}${originRodName}`,
      `Type: ${rod.displayName}`
    ];
    stack.setLore(lore);
    stacks.push(stack);
  }
  return stacks;
}

function tryConvert(player) {
  // The player must hold a fishing rod: it becomes the origin rod.
  const held = getHeldItem(player);
  if (!held || held.typeId !== ORIGIN_ROD) {
    player.sendMessage("Hold a fishing rod to catch custom rods from ender pearls.");
    return;
  }

  const originRodName = held.nameTag || "Fishing Rod";

  if (!consumeOnePearl(player)) {
    player.sendMessage("You need an ender pearl in your inventory.");
    return;
  }

  const stacks = buildLinkedRods(originRodName);
  const inventory = player.getComponent("minecraft:inventory");
  const container = inventory.container;

  let spaceNeeded = 0;
  for (const stack of stacks) spaceNeeded += 1;
  let freeSlots = 0;
  for (let i = 0; i < container.size; i++) {
    if (!container.getItem(i)) freeSlots += 1;
  }
  if (freeSlots < spaceNeeded) {
    player.sendMessage("Not enough inventory space. Ender pearl not consumed.");
    return;
  }

  for (const stack of stacks) {
    container.addItem(stack);
  }

  player.sendMessage(
    `Caught custom fishing rods linked to "${originRodName}" using one ender pearl.`
  );
}

world.beforeEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player || player.typeId !== "minecraft:player") return;
  if (event.itemStack.typeId !== CONVERSION.pearlTypeId) return;

  // World changes must run after the event tick
  system.run(() => tryConvert(player));
});
