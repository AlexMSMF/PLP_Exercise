import type { Product } from "@/types/product";
import { ALL_CATEGORIES } from "@/utils/allCategories";

export function filterByCategory(
  products: Product[],
  category: string,
): Product[] {
  if (category === ALL_CATEGORIES) {
    return products;
  }

  return products.filter((product) => product.category === category);
}
