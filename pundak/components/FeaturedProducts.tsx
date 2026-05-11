import Link from "next/link";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";

const products = palaDB.products as Product[];
const featuredProducts = products.slice(0, 6);

export default function FeaturedProducts() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
              Pilihan Kami
            </p>
            <h2 className="text-2xl font-bold text-stone-100">
              Produk Unggulan
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group border border-stone-200 rounded-md overflow-hidden bg-white
                         hover:shadow-md transition-shadow"
            >
              <div className="aspect-square overflow-hidden bg-stone-100">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105
                             transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-stone-400 mb-1">{product.tags[0]}</p>
                <h3 className="text-sm font-medium text-stone-800 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm font-semibold text-stone-600 mt-2">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
