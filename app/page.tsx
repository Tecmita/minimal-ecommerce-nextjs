import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="px-4 py-28 text-center sm:py-36">
        <div className="mx-auto max-w-4xl">
          <span className="inline-block rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-600 shadow-sm">
            Tu tienda online
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Todo lo que necesitas,
            <span className="block">en un solo lugar.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">
            Descubre nuestro catálogo, encuentra tus productos favoritos y
            disfruta de una experiencia de compra sencilla.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="rounded-lg bg-black px-8 py-3 font-medium text-white transition hover:bg-gray-800"
            >
              Explorar productos
            </Link>

            <Link
              href="/orders"
              className="rounded-lg border border-gray-300 bg-white px-8 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Mis pedidos
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white px-4 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Encuentra lo que estás buscando
          </h2>

          <p className="mt-4 text-gray-500">
            Explora todos los productos disponibles y encuentra algo que te
            guste.
          </p>

          <Link
            href="/products"
            className="mt-7 inline-block rounded-lg bg-black px-8 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Ver catálogo
          </Link>
        </div>
      </section>
    </main>
  );
}
