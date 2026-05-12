import Link from "next/link";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";

const products = palaDB.products as Product[];
const featuredProducts = products.slice(0, 8);

export default function FeaturedProducts() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-center tracking-widest uppercase mb-12">
          Our Products
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-[#F5F0EB]">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105
                             transition-transform duration-500"
                />
              </div>

              <div className="pt-3 flex flex-col gap-1">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#C41E3A]">
                  {product.tags[0]}
                </span>
                <h3 className="text-sm font-medium text-[#111111] line-clamp-2 leading-snug">
                  {product.name}
                </h3>
                <p className="text-sm font-semibold text-[#111111] mt-1">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <Link
            href="/products"
            className="flex items-center gap-2 text-sm font-bold tracking-widest
                       uppercase border-b-2 border-[#111111] pb-1
                       hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
          >
            See More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
