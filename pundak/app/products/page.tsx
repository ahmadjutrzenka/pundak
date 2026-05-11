"use client";

import { useState } from "react";
import Link from "next/link";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";
import SearchBar from "@/components/SearchBar";
import AddWishlistButton from "@/components/AddWishListButton";

const allProducts = palaDB.products as Product[];

export default function ProductsPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="flex-1 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
            Koleksi
          </p>
          <h1 className="text-3xl font-bold text-stone-800">Semua Produk</h1>
        </div>

        <SearchBar onSearch={setQuery} />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.slug}
              className="group flex flex-col border border-stone-200 rounded-md
                         overflow-hidden bg-white hover:shadow-md transition-shadow"
            >
              <Link
                href={`/products/${product.slug}`}
                className="block overflow-hidden bg-stone-100 aspect-square"
              >
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105
                             transition-transform duration-300"
                />
              </Link>
              <div className="flex flex-col flex-1 p-4 gap-2">
                <p className="text-xs text-stone-400">{product.tags[0]}</p>
                <Link href={`/products/${product.slug}`}>
                  <h3
                    className="text-sm font-medium text-stone-800 line-clamp-2
                                 hover:text-stone-500 transition-colors"
                  >
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm font-semibold text-stone-600 mt-auto">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>

                <AddWishlistButton productId={product.slug} />
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-stone-400 text-sm mt-20">
            Produk tidak ditemukan.
          </p>
        )}
      </div>
    </main>
  );
}
