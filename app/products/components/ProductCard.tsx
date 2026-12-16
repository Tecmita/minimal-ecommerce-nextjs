import type { Product } from "@/app/types/Product";
import Link from "next/link";
import AddToCartButton from "../[id]/AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="flex h-full w-full flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="flex h-48 w-full items-center justify-center rounded-lg bg-gray-50 p-3"
      >
        <img
          className="h-full w-full object-contain"
          src={product.thumbnail}
          alt={product.title}
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <Link href={`/products/${product.id}`}>
          <h2 className="line-clamp-1 text-lg font-semibold text-gray-900 transition hover:text-gray-600">
            {product.title}
          </h2>
        </Link>

        <p className="mt-2 text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
