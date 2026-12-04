"use client";

import api from "@/lib/api";
import { useEffect, useState } from "react";
import ProductCard from "@/components/products/ProductCard"

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await api.get("products/");
        setProducts(response.data.results ?? response.data);
      } catch (error) {
        setError("Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) && product.in_stock
  );

  return (
    <main className="min-h-screen bg-[#FAF7F2]">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#C96B3B]">
              Discover Something New
            </span>

            <h1 className="text-4xl font-semibold tracking-tight text-[#28231F] sm:text-5xl">
              Our Collection
              <span className="text-[#C96B3B]">.</span>
            </h1>

            <p className="mt-4 text-base text-[#858077]">
              Find something you'll love.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:max-w-sm">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A49A8E]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" strokeWidth="1.7" />
              <path d="m16 16 4 4" strokeWidth="1.7" />
            </svg>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-[#EDE4D9] bg-white py-3.5 pl-12 pr-5 text-sm text-[#28231F] outline-none transition placeholder:text-[#A49A8E] focus:border-[#C96B3B] focus:ring-4 focus:ring-[#C96B3B]/10"
            />
          </div>
        </div>

        {/* Results */}
        <div className="mb-8 flex items-center justify-between border-b border-[#EDE4D9] pb-5">
          <p className="text-sm font-medium text-[#625950]">
            {filteredProducts.length} Products
          </p>

          <span className="text-xs uppercase tracking-wider text-[#A49A8E]">
            Explore our selection
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-28 text-center">
            <div className="mx-auto mb-5 h-8 w-8 animate-spin rounded-full border-2 border-[#EDE4D9] border-t-[#C96B3B]" />

            <p className="text-sm text-[#858077]">
              Loading our collection...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#DED3C7] bg-white py-24 text-center">
            <h2 className="text-xl font-semibold text-[#28231F]">
              No products found
            </h2>

            <p className="mt-3 text-sm text-[#858077]">
              Try searching with a different name.
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
