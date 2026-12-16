"use client";

import { useCart } from "../features/cart/cart.context";
import Link from "next/link";

const CartPage = () => {
  const { state, dispatch } = useCart();

  const total = state.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  if (state.items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-xl border border-gray-200 bg-white p-10 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Tu carrito está vacío
          </h1>

          <p className="mt-2 text-gray-500">
            Agrega algunos productos para comenzar tu compra.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Explorar productos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mi carrito</h1>

            <p className="mt-2 text-gray-600">
              Revisa los productos que agregaste.
            </p>
          </div>

          <button
            onClick={() => dispatch({ type: "CLEAR" })}
            className="w-fit rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Vaciar carrito
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-4 lg:col-span-2">
            {state.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-28 w-full rounded-lg bg-gray-100 object-contain sm:w-28"
                />

                <div className="flex-1">
                  <h2 className="font-semibold text-gray-900">{item.title}</h2>

                  <p className="mt-1 text-sm text-gray-500">
                    ${item.price.toFixed(2)} por unidad
                  </p>

                  <p className="mt-2 font-semibold text-gray-900">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        dispatch({ type: "DECREMENT", payload: item.id })
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 transition hover:bg-gray-100"
                      aria-label={`Disminuir cantidad de ${item.title}`}
                    >
                      -
                    </button>

                    <span className="min-w-5 text-center font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => dispatch({ type: "ADD", payload: item })}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 transition hover:bg-gray-100"
                      aria-label={`Aumentar cantidad de ${item.title}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      dispatch({ type: "REMOVE", payload: item.id })
                    }
                    className="text-sm font-medium text-red-600 transition hover:text-red-800"
                  >
                    Quitar
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Resumen del pedido
            </h2>

            <div className="mt-5 flex justify-between text-sm text-gray-600">
              <span>Productos</span>
              <span>
                {state.items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>

            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
              <span className="font-semibold text-gray-900">Total</span>

              <span className="text-xl font-bold text-gray-900">
                ${total.toFixed(2)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="mt-6 block rounded-lg bg-black px-6 py-3 text-center font-medium text-white transition hover:bg-gray-800"
            >
              Proceder al pago
            </Link>

            <Link
              href="/products"
              className="mt-3 block text-center text-sm text-gray-500 transition hover:text-gray-900"
            >
              Seguir comprando
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
