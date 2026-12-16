import ProductGrid from "./components/ProductGrid";
import {
  getProducts,
  getProductByCategory,
} from "../services/product.services";
import ProductFilter from "./components/ProductFilter";
import type { Product } from "../types/Product";

interface Props {
  searchParams: Promise<{
    q?: string;
    category?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;

  const query = params.q?.toLowerCase() ?? "";
  const category = params.category ?? "";

  const products: Product[] = category
    ? await getProductByCategory({ category })
    : await getProducts({});

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query),
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Productos
          </h1>

          <ProductFilter initialQuery={query} />
        </div>

        <ProductGrid products={filteredProducts} />
      </section>
    </main>
  );
}
