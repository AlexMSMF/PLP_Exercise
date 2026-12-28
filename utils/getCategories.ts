import type { Product } from "@/types/product";

export function getCategories(products: Product[]): string[] {
  const categories = products.map((product) => product.category);

  // A Set keeps only one of each category.
  return [...new Set(categories)];
}
