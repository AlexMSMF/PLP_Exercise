"use client";

import { useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { InfiniteScrollTrigger } from "@/components/InfiniteScrollTrigger";
import { ProductGrid } from "@/components/ProductGrid";
import { RICH_CONTENT_SLOTS } from "@/config/richContentSlots";
import type { Product } from "@/types/product";
import { ALL_CATEGORIES } from "@/utils/allCategories";
import { filterByCategory } from "@/utils/filterByCategory";
import { getCategories } from "@/utils/getCategories";
import { PRODUCTS_PER_BATCH } from "@/utils/productsPerBatch";

type FilterableProductsProps = {
  products: Product[];
};

export function FilterableProducts({ products }: FilterableProductsProps) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_BATCH);

  const matchingProducts = filterByCategory(products, category);
  const visibleProducts = matchingProducts.slice(0, visibleCount);
  const hasMore = visibleCount < matchingProducts.length;

  function changeCategory(newCategory: string) {
    setCategory(newCategory);
    setVisibleCount(PRODUCTS_PER_BATCH);
  }

  function showMore() {
    setVisibleCount((count) => count + PRODUCTS_PER_BATCH);
  }

  return (
    <div className="flex w-full max-w-7xl flex-col gap-6">
      <CategoryFilter
        categories={getCategories(products)}
        selected={category}
        onChange={changeCategory}
      />
      <ProductGrid products={visibleProducts} slots={RICH_CONTENT_SLOTS} />
      {/* The key makes a new trigger per batch. Without it, a trigger that stays
          on screen (tall screens) might not fire again. */}
      {hasMore && (
        <InfiniteScrollTrigger key={visibleCount} onVisible={showMore} />
      )}
    </div>
  );
}
