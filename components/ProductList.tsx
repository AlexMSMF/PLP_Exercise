import { FilterableProducts } from "@/components/FilterableProducts";
import { getProducts } from "@/lib/getProducts";

export async function ProductList() {
  const products = await getProducts();

  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return <FilterableProducts products={products} />;
}
