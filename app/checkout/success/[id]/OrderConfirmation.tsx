"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getOrderById } from "@/app/features/orders/order.storage";
import type { Order } from "@/app/features/orders/order.type";

interface OrderConfirmationProps {
  orderId: string;
}

export default function OrderConfirmation({ orderId }: OrderConfirmationProps) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const storedOrder = getOrderById(orderId);
    setOrder(storedOrder ?? null);
  }, [orderId]);

  if (order === undefined) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
        <p className="text-gray-500">Cargando información de tu compra...</p>
      </main>
    );
  }

  if (order === null) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Orden no encontrada
          </h1>

          <p className="mt-3 text-gray-500">
            No pudimos encontrar la información de esta compra.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Volver a la tienda
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <section className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl text-green-600">
            ✓
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl">
            ¡Compra confirmada!
          </h1>

          <p className="mt-3 text-gray-500">
            Gracias por tu compra. Tu pedido ha sido registrado correctamente.
          </p>

          <p className="mt-5 text-sm text-gray-500">Número de orden</p>

          <p className="mt-1 font-semibold text-gray-900">{order.id}</p>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-gray-900">
            Detalles de tu pedido
          </h2>

          <div className="mt-5 flex flex-col gap-2 border-b border-gray-200 pb-5 text-sm sm:flex-row sm:justify-between">
            <p className="text-gray-500">
              Cliente:{" "}
              <span className="font-medium text-gray-900">
                {order.customer.fullName}
              </span>
            </p>
            <p className="text-gray-500">
              Fecha:{" "}
              <span className="font-medium text-gray-900">
                {new Date(order.createdAt).toLocaleDateString("es-ES")}
              </span>
            </p>
          </div>

          <h3 className="mt-6 font-semibold text-gray-900">Productos</h3>

          <div className="mt-4 divide-y divide-gray-200">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Cantidad: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-5">
            <span className="font-semibold text-gray-900">
              Total de la compra
            </span>
            <span className="text-xl font-bold text-gray-900">
              ${order.total.toFixed(2)}
            </span>
          </div>
        </section>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/products"
            className="flex-1 rounded-lg bg-black px-6 py-3 text-center font-medium text-white transition hover:bg-gray-800"
          >
            Seguir comprando
          </Link>
          <Link
            href="/orders"
            className="flex-1 rounded-lg border border-gray-300 bg-white px-6 py-3 text-center font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Ver mis pedidos
          </Link>
        </div>
      </div>
    </main>
  );
}
