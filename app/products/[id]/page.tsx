import { getProductById } from "@/app/services/product.services";
import BackButton from "@/app/components/BackButton";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const product = await getProductById({
    id: Number(id),
    signal: undefined,
  });

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <BackButton />

        <section className="mt-8 grid gap-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="flex min-h-80 items-center justify-center rounded-lg bg-gray-50 p-6">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-96 w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {product.title}
            </h1>

            <p className="mt-5 text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              {product.description}
            </p>

            <div className="mt-8">
              <AddToCartButton product={product} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
