"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Wishlist } from "@/types";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<Wishlist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlist() {
      setLoading(true);

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SITE_URL}/api/wishlist`,
        );
        const data = await res.json();
        setWishlist(data);
        setLoading(false);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to fetch wishlist data.",
        });
      }
      setLoading(false);
    }
    fetchWishlist();
  }, []);

  async function handleRemove(id: string) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SITE_URL}/api/wishlist/${id}`,
        {
          method: "DELETE",
        },
      );

      if (res.ok) {
        setWishlist((prev) => prev.filter((item: any) => item._id !== id));
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal menghapus wishlist.",
        });
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: "Terjadi kesalahan." });
    }
  }

  return (
    <main className="flex-1 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-widest uppercase">
            Wishlist
          </h1>
          <div className="w-12 h-0.5 bg-[#C41E3A] mx-auto mt-3" />
        </div>

        {loading && (
          <p className="text-center text-xs text-stone-400 tracking-widest uppercase py-24">
            Loading...
          </p>
        )}

        {!loading && wishlist.length === 0 && (
          <div className="text-center py-24 flex flex-col items-center gap-6">
            <p className="text-4xl">♡</p>
            <p className="text-xs text-stone-400 tracking-widest uppercase">
              Wishlist kamu masih kosong
            </p>
            <Link
              href="/products"
              className="text-xs font-bold tracking-widest uppercase
                         border-b-2 border-[#111111] pb-1
                         hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
            >
              Mulai Belanja →
            </Link>
          </div>
        )}

        {!loading && wishlist.length > 0 && (
          <>
            <div
              className="grid grid-cols-12 gap-4 text-[10px] font-bold tracking-widest
                            uppercase text-stone-400 border-b border-stone-100 pb-3 mb-2"
            >
              <div className="col-span-6">Produk</div>
              <div className="col-span-3 text-right">Harga</div>
              <div className="col-span-3 text-right">Aksi</div>
            </div>

            <div className="flex flex-col divide-y divide-stone-100">
              {wishlist.map(({ _id, product }) => (
                <div
                  key={_id}
                  className="grid grid-cols-12 gap-4 items-center py-5"
                >
                  <div className="col-span-6 flex items-center gap-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex-shrink-0"
                    >
                      <div className="w-20 h-20 bg-[#F5F0EB] overflow-hidden">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105
                                     transition-transform duration-300"
                        />
                      </div>
                    </Link>
                    <div className="flex flex-col gap-1">
                      <span
                        className="text-[10px] font-bold tracking-widest
                                       uppercase text-[#C41E3A]"
                      >
                        {product.tags[0]}
                      </span>
                      <Link href={`/products/${product.slug}`}>
                        <h3
                          className="text-sm font-medium text-[#111111]
                                       hover:text-[#C41E3A] transition-colors line-clamp-2"
                        >
                          {product.name}
                        </h3>
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-3 text-right">
                    <p className="text-sm font-bold text-[#111111]">
                      Rp {product.price.toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="col-span-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleRemove(_id)}
                      className="text-[10px] font-bold tracking-widest uppercase
                                 text-stone-400 border border-stone-200 px-4 py-2
                                 hover:border-[#C41E3A] hover:text-[#C41E3A]
                                 transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 flex justify-between items-center">
              <Link
                href="/products"
                className="text-xs text-stone-400 tracking-widest uppercase
                           hover:text-[#C41E3A] transition-colors"
              >
                ← Lanjut Belanja
              </Link>
              <p className="text-xs text-stone-400 tracking-widest uppercase">
                {wishlist.length} item
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
