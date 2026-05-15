import Link from "next/link";
import AddWishlistButton from "./AddWishListButton";
import { Product } from "@/types";

type Props = {
  products: Product[];
};

export default function ListProduct({ products }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((p) => (
        <div key={p.slug} className="group flex flex-col">
          <div className="relative aspect-square overflow-hidden bg-[#F5F0EB]">
            <Link href={`/products/${p.slug}`}>
              <img
                src={p.thumbnail}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105
                               transition-transform duration-500"
              />
            </Link>

            <div
              className="absolute bottom-0 left-0 right-0 translate-y-full
                                group-hover:translate-y-0 transition-transform duration-300"
            >
              <AddWishlistButton productId={p._id as string} />
            </div>
          </div>

          <div className="pt-3 flex flex-col gap-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#C41E3A]">
              {p.tags[0]}
            </span>
            <Link href={`/products/${p.slug}`}>
              <h3
                className="text-sm font-medium text-[#111111] line-clamp-2
                                 leading-snug hover:text-[#C41E3A] transition-colors"
              >
                {p.name}
              </h3>
            </Link>
            <p className="text-sm font-semibold text-[#111111] mt-1">
              Rp {p.price.toLocaleString("id-ID")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
