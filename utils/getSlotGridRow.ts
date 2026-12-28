import type { RichContentSlot } from "@/types/richContent";

// Each slot takes up a grid row of its own, so slots placed earlier push this one down.
export function getSlotGridRow(
  slots: RichContentSlot[],
  slot: RichContentSlot,
): number {
  const sortedSlots = slots.toSorted((a, b) => a.afterRow - b.afterRow);

  return slot.afterRow + sortedSlots.indexOf(slot) + 1;
}
