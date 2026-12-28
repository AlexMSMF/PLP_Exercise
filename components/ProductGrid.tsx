import { ProductCard } from "@/components/ProductCard";
import { RichContentRenderer } from "@/components/RichContentRenderer";
import type { Product } from "@/types/product";
import type { RichContentSlot } from "@/types/richContent";
import { getSlotGridRow } from "@/utils/getSlotGridRow";

type ProductGridProps = {
  products: Product[];
  slots: RichContentSlot[];
};

export function ProductGrid({ products, slots }: ProductGridProps) {
  return (
    // Rows are spaced with a margin on each item instead of a grid gap, so rows
    // left empty by a short product list take up no space.
    <ul className="grid gap-x-6 *:mb-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {/* CSS pins each slot to its row and the products flow around it, so the
          position is right with any number of columns. */}
      {slots.map((slot) => (
        <li
          key={slot.id}
          className="col-span-full"
          style={{ gridRowStart: getSlotGridRow(slots, slot) }}
        >
          <RichContentRenderer content={slot.content} />
        </li>
      ))}
    </ul>
  );
}
