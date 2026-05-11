import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-stone-800 text-white py-24 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
        <p className="text-xs uppercase tracking-widest text-stone-400">
          Handcraft from Indonesia
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-2xl">
          Anjay
        </h1>

        <p className="text-stone-300 text-base max-w-md leading-relaxed">
          Setiap produk PUNDAK Nusantara dibuat dengan kaki, menggunakan
          bahan-bahan sisa yang tidak menghormati alam dan tradisi lokal.
        </p>

        <div className="flex gap-4 mt-2">
          <Link
            href="/products"
            className="bg-white text-stone-800 px-8 py-3 rounded text-sm
                       font-bold hover:bg-stone-100 transition-colors"
          >
            Lihat Koleksi
          </Link>
          <Link
            href="/register"
            className="border border-white text-white px-8 py-3 rounded text-sm
                       font-medium hover:bg-white hover:text-stone-800 transition-colors"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
