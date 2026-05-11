import Link from "next/link";
import { notFound } from "next/navigation";
import palaDB from "@/data/palaDB.json";
import { Product } from "@/types";
import AddWishlistButton from "@/components/AddWishListButton";

const allProducts = palaDB.products as Product[];

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex-1 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <nav className="text-xs text-stone-400 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-stone-600 transition-colors">
            Home
          </Link>
          <span>›</span>
          <Link
            href="/products"
            className="hover:text-stone-600 transition-colors"
          >
            Shop
          </Link>
          <span>›</span>
          <span className="text-stone-600">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-4">
            <div className="aspect-square bg-stone-100 rounded-md overflow-hidden border border-stone-200">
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
                    className="w-20 h-20 bg-stone-100 rounded border border-stone-200
                               overflow-hidden flex-shrink-0"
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

          <div className="flex flex-col gap-5">
            <span className="text-xs uppercase tracking-widest text-stone-400">
              {product.tags[0]}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-stone-800 leading-tight">
              {product.name}
            </h1>

            <p className="text-2xl font-bold text-stone-600">
              Rp {product.price.toLocaleString("id-ID")}
            </p>

            <p className="text-sm text-stone-500 leading-relaxed">
              {product.description}
            </p>

            <hr className="border-stone-200" />

            <AddWishlistButton productId={product.slug} />

            <Link
              href="/products"
              className="text-center text-sm text-stone-400 hover:text-stone-600 transition-colors"
            >
              ← Kembali ke toko
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
