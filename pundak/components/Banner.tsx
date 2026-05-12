import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden bg-black">
      {/* Background image */}
      <img
        src="https://palanusantara.com/wp-content/uploads/2026/04/PALA-MAWA-LIPAT-B_1-600x600.jpg"
        alt="PALA Banner"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* Overlay gradient bawah */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Text di pojok kiri bawah */}
      <div className="absolute bottom-16 left-10 text-white flex flex-col gap-4 max-w-lg">
        <p className="text-xs uppercase tracking-[0.4em] text-stone-300">
          New Collection
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-none uppercase">
          #UNSURMULA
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

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${i === 0 ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
