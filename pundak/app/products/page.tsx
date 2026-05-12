"use client";

import { useState } from "react";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";
import SearchBar from "@/components/SearchBar";
import ListProduct from "@/components/ListProduct";

const allProducts = palaDB.products as Product[];

export default function ProductsPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="flex-1 py-12 px-6">
      <div className="max-w-7xl mx-auto">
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

        <ListProduct products={filteredProducts} />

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
