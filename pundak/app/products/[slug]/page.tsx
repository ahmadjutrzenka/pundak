import Link from "next/link";
import { notFound } from "next/navigation";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";
import AddWishlistButton from "@/components/AddWishListButton";
import { Metadata } from "next";

const allProducts = palaDB.products as Product[];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex-1 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs text-stone-400 uppercase tracking-widest mb-10">
          <Link href="/" className="hover:text-[#C41E3A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="hover:text-[#C41E3A] transition-colors"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="flex flex-col gap-4">
            <div className="aspect-square bg-[#F5F0EB] overflow-hidden">
              <img
                src={product.images[0] ?? product.thumbnail}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className="w-20 h-20 bg-[#F5F0EB] overflow-hidden flex-shrink-0
                               cursor-pointer border-2 border-transparent
                               hover:border-[#C41E3A] transition-colors"
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#C41E3A]">
              {product.tags[0]}
            </span>

            <h1 className="text-3xl font-bold text-[#111111] leading-tight uppercase">
              {product.name}
            </h1>

            <p className="text-xl font-bold text-[#111111]">
              Rp {product.price.toLocaleString("id-ID")}
            </p>

            <div className="w-full h-px bg-stone-100" />

            <p className="text-sm text-stone-500 leading-relaxed">
              {product.description}
            </p>

            <div className="w-full h-px bg-stone-100" />

            <div className="flex items-center gap-2 flex-wrap">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold tracking-widest uppercase
                             border border-stone-200 px-3 py-1 text-stone-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-2">
              <AddWishlistButton productId={product.slug} />
            </div>

            <Link
              href="/products"
              className="text-xs text-stone-400 tracking-widest uppercase
                         hover:text-[#C41E3A] transition-colors self-start mt-2"
            >
              ← Kembali ke Shop
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
