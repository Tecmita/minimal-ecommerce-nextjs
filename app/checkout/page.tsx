import CheckoutSummary from "./components/CheckoutSummary";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Finalizar compra
          </h1>

          <p className="mt-2 text-gray-500">
            Revisa los productos de tu pedido antes de continuar.
          </p>
        </div>

        <CheckoutSummary />

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Link
            href="/cart"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Volver al carrito
          </Link>

          <Link
            href="/checkout/information"
            className="rounded-lg bg-black px-6 py-3 text-center font-medium text-white transition hover:bg-gray-800"
          >
            Continuar a dirección de envío
          </Link>
        </div>
      </div>
    </main>
  );
}
