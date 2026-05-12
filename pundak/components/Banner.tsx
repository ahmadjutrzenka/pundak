import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden bg-black">
      <img
        src="https://palanusantara.com/wp-content/uploads/2026/02/WEBSITE_UROENATURAL_IT_020226.jpg"
        alt="PUNDAK Nusantara Banner"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="absolute bottom-16 left-10 text-white flex flex-col gap-4 max-w-lg">
        <p className="text-xs uppercase tracking-[0.4em] text-stone-300">
          New Collection
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-none uppercase">
          PUNDAK Nusantara
        </h1>
        <Link
          href="/products"
          className="mt-2 self-start bg-white text-black text-xs font-bold
                     tracking-widest uppercase px-8 py-3
                     hover:bg-[#C41E3A] hover:text-white transition-colors"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
