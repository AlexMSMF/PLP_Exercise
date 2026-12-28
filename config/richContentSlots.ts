import type { RichContentSlot } from "@/types/richContent";

// What shows between the products, and after which row.
// This is the only place to change it.
export const RICH_CONTENT_SLOTS: RichContentSlot[] = [
  {
    id: "promo",
    afterRow: 3,
    content: {
      type: "promoBanner",
      title: "Find something you love",
      text: "Browse clothing, jewelry and electronics, all in one place.",
    },
  },
];
