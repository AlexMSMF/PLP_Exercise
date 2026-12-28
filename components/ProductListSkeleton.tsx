import { ProductCardSkeleton } from "@/components/ProductCardSkeleton";
import { PRODUCTS_PER_BATCH } from "@/utils/productsPerBatch";

export function ProductListSkeleton() {
  return (
    <div role="status" className="w-full max-w-7xl">
      <span className="sr-only">Loading products…</span>
      <div
        aria-hidden="true"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: PRODUCTS_PER_BATCH }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
