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
      <div className="max-w-7xl mx-auto">
        {/* Page title */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-widest uppercase">Shop</h1>
          <div className="w-12 h-0.5 bg-[#C41E3A] mx-auto mt-3" />
        </div>

        <div className="flex justify-center mb-10">
          <SearchBar onSearch={setQuery} />
        </div>

        <p className="text-xs text-stone-400 tracking-widest uppercase mb-6">
          {filteredProducts.length} Produk
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map((product) => (
            <div key={product.slug} className="group flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-[#F5F0EB]">
                <Link href={`/products/${product.slug}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105
                               transition-transform duration-500"
                  />
                </Link>

                <div
                  className="absolute bottom-0 left-0 right-0 translate-y-full
                                group-hover:translate-y-0 transition-transform duration-300"
                >
                  <AddWishlistButton productId={product.slug} />
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-1">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#C41E3A]">
                  {product.tags[0]}
                </span>
                <Link href={`/products/${product.slug}`}>
                  <h3
                    className="text-sm font-medium text-[#111111] line-clamp-2
                                 leading-snug hover:text-[#C41E3A] transition-colors"
                  >
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm font-semibold text-[#111111] mt-1">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-stone-400 text-sm tracking-widest uppercase">
              Produk tidak ditemukan
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
