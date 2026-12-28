import "server-only";
import { cacheLife } from "next/cache";
import type { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch("https://fakestoreapi.com/products");

  // fetch doesn't throw on 404 or 500 responses, so check for them here.
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
}
