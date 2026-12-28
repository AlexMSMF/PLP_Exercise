import { ProductImage } from "@/components/ProductImage";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/formatPrice";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 text-zinc-900">
      <ProductImage src={product.image} />
      <p className="text-sm text-zinc-600 capitalize">{product.category}</p>
      <h2 className="font-semibold">{product.title}</h2>
      <p className="text-sm text-zinc-600">{product.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <p className="font-semibold">{formatPrice(product.price)}</p>
        <p className="text-sm text-zinc-600">
          {product.rating.rate} / 5 ({product.rating.count} reviews)
        </p>
      </div>
    </li>
  );
}
