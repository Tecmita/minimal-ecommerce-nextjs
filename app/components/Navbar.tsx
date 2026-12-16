"use client";

import Link from "next/link";
import CartIcon from "./CartIcon";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-gray-900"
        >
          CheapDotCom
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            Inicio
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            Productos
          </Link>
          <Link
            href="/orders"
            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            Mis pedidos
          </Link>
          <Link
            href="/cart"
            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            Carrito
          </Link>
          <CartIcon />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
