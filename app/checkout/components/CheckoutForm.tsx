"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/app/features/cart/cart.context";
import {
  generateOrderId,
  calculateOrderTotal,
} from "@/app/features/orders/order.utils";
import type { CustomerInfo, Order } from "@/app/features/orders/order.type";
import { saveOrder } from "@/app/features/orders/order.storage";

export default function CheckoutForm() {
  const router = useRouter();
  const { state, dispatch } = useCart();

  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (state.items.length === 0) {
      return;
    }

    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      customer,
      items: state.items.map((item) => ({ ...item })),
      total: calculateOrderTotal(state.items),
      status: "confirmed",
    };

    saveOrder(order);
    dispatch({ type: "CLEAR" });
    router.push(`/checkout/success/${order.id}`);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Información de envío
          </h1>

          <p className="mt-2 text-gray-500">
            Completa tus datos para finalizar tu compra.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Nombre completo
              </label>

              <input
                required
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={customer.fullName}
                onChange={(event) =>
                  setCustomer({ ...customer, fullName: event.target.value })
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                placeholder="Tu nombre completo"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Correo electrónico
              </label>

              <input
                required
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={customer.email}
                onChange={(event) =>
                  setCustomer({ ...customer, email: event.target.value })
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Teléfono
              </label>

              <input
                required
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={customer.phone}
                onChange={(event) =>
                  setCustomer({ ...customer, phone: event.target.value })
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                placeholder="Tu número de teléfono"
              />
            </div>

            <div>
              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Dirección
              </label>

              <input
                required
                id="address"
                name="address"
                type="text"
                autoComplete="street-address"
                value={customer.address}
                onChange={(event) =>
                  setCustomer({ ...customer, address: event.target.value })
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                placeholder="Calle, avenida, número..."
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Ciudad
                </label>

                <input
                  required
                  id="city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  value={customer.city}
                  onChange={(event) =>
                    setCustomer({ ...customer, city: event.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                  placeholder="Tu ciudad"
                />
              </div>

              <div>
                <label
                  htmlFor="postalCode"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Código postal
                </label>

                <input
                  required
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  autoComplete="postal-code"
                  value={customer.postalCode}
                  onChange={(event) =>
                    setCustomer({ ...customer, postalCode: event.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                  placeholder="Código postal"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
            <Link
              href="/checkout"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Volver al resumen
            </Link>

            <button
              type="submit"
              disabled={state.items.length === 0}
              className="flex-1 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirmar compra
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
