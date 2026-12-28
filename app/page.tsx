import { Suspense } from "react";
import { ProductList } from "@/components/ProductList";
import { ProductListSkeleton } from "@/components/ProductListSkeleton";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 p-8 font-sans dark:bg-black">
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList />
      </Suspense>
    </main>
  );
}
