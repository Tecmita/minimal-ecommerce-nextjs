"use client";

import Link from "next/link";
import { useCart } from "@/app/features/cart/cart.context";
import { calculateOrderTotal } from "@/app/features/orders/order.utils";

export default function OrderSummary() {
  const { state } = useCart();

  const isEmpty = state.items.length === 0;
  const total = calculateOrderTotal(state.items);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-gray-900">Resumen de tu compra</h2>

      {isEmpty ? (
        <div className="py-8 text-center">
          <p className="text-gray-500">Tu carrito está vacío.</p>

          <Link
            href="/products"
            className="mt-5 inline-block rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Explorar productos
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 divide-y divide-gray-200">
            {state.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-gray-50 p-2">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 font-medium text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>

                <p className="shrink-0 font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-5">
            <span className="font-semibold text-gray-900">Total</span>

            <span className="text-xl font-bold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>
        </>
      )}
    </section>
  );
}
