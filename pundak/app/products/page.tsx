"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types";
import SearchBar from "@/components/SearchBar";
import ListProduct from "@/components/ListProduct";
import InfiniteScroll from "react-infinite-scroll-component";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setProducts([]);

    async function fetchProducts() {
      setLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SITE_URL}/api/products?search=${query}&page=1`,
      );
      const data = await res.json();

      setProducts(data);
      setLoading(false);
    }
    fetchProducts();
  }, [query]);

  async function fetchMore() {
    const nextPage = page + 1;
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL}/api/products?search=${query}&page=${nextPage}`,
    );
    const data = await res.json();

    if (data.length === 0) {
      setHasMore(false);
      return;
    }

    setProducts((prev) => [...prev, ...data]);
    setPage(nextPage);
  }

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
          {products.length} Produk
        </p>

        {loading && (
          <p className="text-center text-xs text-stone-400 tracking-widest uppercase py-24">
            Loading...
          </p>
        )}

        {!loading && products.length > 0 && (
          <InfiniteScroll
            dataLength={products.length}
            next={fetchMore}
            hasMore={hasMore}
            loader={
              <p className="text-center text-xs text-stone-400 tracking-widest uppercase py-4">
                Loading...
              </p>
            }
            endMessage={
              <p className="text-center text-xs text-stone-400 tracking-widest uppercase py-4">
                No more products
              </p>
            }
          >
            <ListProduct products={products} />
          </InfiniteScroll>
        )}

        {!loading && products.length === 0 && (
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
