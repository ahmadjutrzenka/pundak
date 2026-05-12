import Link from "next/link";

type Category = {
  icon: string;
  label: string;
  href: string;
};

const categories: Category[] = [
  { icon: "🏷️", label: "SALE", href: "/products" },
  { icon: "✨", label: "NEW ARRIVAL", href: "/products" },
  { icon: "⌚", label: "WATCH", href: "/products" },
  { icon: "👜", label: "GAWAI", href: "/products" },
  { icon: "🤝", label: "COLLABORATION", href: "/products" },
];

export default function StoreInfo() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-[#111111] mb-12 tracking-widest uppercase">
          Highlight
        </h2>

        <div className="flex justify-center items-start gap-8 md:gap-16 flex-wrap">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="flex flex-col items-center gap-3 group"
            >
              <div
                className="w-20 h-20 rounded-full bg-[#F5F0EB] flex items-center justify-center
                              text-3xl group-hover:bg-[#C41E3A] transition-colors duration-300"
              >
                <span className="group-hover:scale-110 transition-transform duration-300 inline-block">
                  {cat.icon}
                </span>
              </div>

              <span
                className="text-xs font-bold tracking-widest uppercase text-[#111111]
                               group-hover:text-[#C41E3A] transition-colors"
              >
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
