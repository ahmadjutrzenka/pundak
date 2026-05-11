"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";

// Dummy data sementara — nanti W2D3 diganti fetch dari API
const dummyWishlist: { _id: string; product: Product }[] = [
  {
    _id: "wish-1",
    product: {
      name: "PALA Gawai Charm Maple",
      slug: "pala-charm-gawai-kayu",
      description: "Aksesori handcraft dari kayu maple pilihan.",
      excerpt: "Charm kayu maple handcraft khas PALA.",
      price: 350000,
      tags: ["Accessories"],
      thumbnail:
        "https://palanusantara.com/wp-content/uploads/2023/08/WhatsApp-Image-2026-04-15-at-11.41.44-600x600.jpeg",
      images: [],
      createdAt: "",
      updatedAt: "",
    },
  },
  {
    _id: "wish-2",
    product: {
      name: "PALA Mawa Lipat Camel",
      slug: "pala-mawa-lipat-camel",
      description: "Dompet lipat dari kulit asli warna camel.",
      excerpt: "Dompet kulit lipat warna camel.",
      price: 249000,
      tags: ["Accessories"],
      thumbnail:
        "https://palanusantara.com/wp-content/uploads/2026/04/PALA-MAWA-LIPAT-B_1-600x600.jpg",
      images: [],
      createdAt: "",
      updatedAt: "",
    },
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(dummyWishlist);

  function handleRemove(id: string) {
    setWishlist((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <main className="flex-1 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
            Koleksi Favorit
          </p>
          <h1 className="text-3xl font-bold text-stone-800">Wishlist Kamu</h1>
        </div>

        {wishlist.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center gap-4">
            <span className="text-5xl">♡</span>
            <p className="text-stone-400 text-sm">
              Wishlist kamu masih kosong.
            </p>
            <Link
              href="/products"
              className="bg-stone-800 text-white px-8 py-2.5 rounded text-sm
                         font-medium hover:bg-stone-700 transition-colors"
            >
              Mulai belanja
            </Link>
          </div>
        )}

        {wishlist.length > 0 && (
          <div className="flex flex-col gap-4">
            {wishlist.map(({ _id, product }) => (
              <div
                key={_id}
                className="flex items-center gap-6 bg-white border border-stone-200
                           rounded-md p-4 hover:shadow-sm transition-shadow"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="flex-shrink-0"
                >
                  <div className="w-20 h-20 bg-stone-100 rounded overflow-hidden">
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-stone-400">{product.tags[0]}</p>
                  <Link href={`/products/${product.slug}`}>
                    <h3
                      className="text-sm font-medium text-stone-800
                                   hover:text-stone-500 transition-colors line-clamp-1 mt-0.5"
                    >
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(_id)}
                  className="flex-shrink-0 text-xs text-red-400 border border-red-200
                             px-4 py-2 rounded hover:bg-red-50 hover:border-red-400
                             transition-colors"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}

        {wishlist.length > 0 && (
          <div className="mt-10">
            <Link
              href="/products"
              className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
            >
              ← Lanjut belanja
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
