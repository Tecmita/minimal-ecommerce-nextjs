"use client";

import { useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";

interface ProductFilterProps {
  initialQuery?: string;
}

export default function ProductFilter({
  initialQuery = "",
}: ProductFilterProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSearch = () => {
    const searchQuery = query.trim();

    router.push(
      searchQuery
        ? `/products?q=${encodeURIComponent(searchQuery)}`
        : "/products",
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="w-full">
      <div className="flex w-full gap-2">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
        />

        <button
          type="button"
          onClick={handleSearch}
          className="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          Buscar
        </button>
      </div>
    </div>
  );
}
